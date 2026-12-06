"""Crée des calques « yeux fermés » pour une marionnette buste.

Au lieu de remplacer tout le visage pendant un clignement (le visage « saute »,
car le générateur d'images ne redessine jamais exactement le même), on découpe
seulement la zone des yeux de l'expression « yeux fermés » et on la pose sur
l'expression en cours, alignée localement et avec un bord fondu.

Usage :
  python paupieres.py dossier_marionnette YEUX_FERMES BASE [BASE ...]
  ex. : python paupieres.py public/bir-hakeim/koenig 5 1 2 3 4
Produit : dossier/paupieres-<BASE>.png (même taille que les expressions).
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage


def charger(p: Path) -> np.ndarray:
    return np.array(Image.open(p).convert("RGBA")).astype(np.float32)


def zone_des_yeux(ouverts: np.ndarray, fermes: np.ndarray) -> tuple[slice, slice]:
    """Repère la zone qui change le plus entre yeux ouverts et fermés (le haut du visage)."""
    diff = np.abs(ouverts[..., :3] - fermes[..., :3]).mean(axis=2)
    diff *= (ouverts[..., 3] > 200) & (fermes[..., 3] > 200)
    diff = ndimage.gaussian_filter(diff, 4)
    # Les yeux d'un buste sont dans la bande 30-50 % de la hauteur : on ignore le reste
    # (épaules, col, képi), qui varie aussi d'une expression à l'autre.
    h = diff.shape[0]
    haut, bas = int(h * 0.30), int(h * 0.50)
    diff[:haut] = 0
    diff[bas:] = 0
    # On cherche le pic de différence, puis une boîte autour.
    y, x = np.unravel_index(np.argmax(diff), diff.shape)
    masque = diff > diff[y, x] * 0.35
    etiquettes, _ = ndimage.label(masque)
    ys, xs = np.nonzero(etiquettes == etiquettes[y, x])
    marge = 10
    return (
        slice(max(ys.min() - marge, haut - marge), min(ys.max() + marge, bas + marge)),
        slice(max(xs.min() - marge, 0), xs.max() + marge),
    )


def decalage_local(a: np.ndarray, b: np.ndarray) -> tuple[int, int]:
    """Décalage entier (dy, dx) qui superpose b sur a, par recherche exhaustive ±8 px."""
    ga, gb = a[..., :3].mean(axis=2), b[..., :3].mean(axis=2)
    meilleur, best = None, (0, 0)
    for dy in range(-8, 9):
        for dx in range(-8, 9):
            e = np.abs(ga - np.roll(gb, (dy, dx), axis=(0, 1)))[10:-10, 10:-10].mean()
            if meilleur is None or e < meilleur:
                meilleur, best = e, (dy, dx)
    return best


def main() -> None:
    dossier = Path(sys.argv[1])
    fermes_nom, bases = sys.argv[2], sys.argv[3:]
    fermes = charger(dossier / f"{fermes_nom}.png")
    # La zone des yeux est mesurée sur la première base, puis réutilisée pour toutes :
    # le cadrage des bustes est le même, et une expression très différente
    # (sourcils froncés) fausserait la détection.
    zone = None
    for base_nom in bases:
        base = charger(dossier / f"{base_nom}.png")
        if zone is None:
            zone = zone_des_yeux(base, fermes)
        zy, zx = zone
        dy, dx = decalage_local(base[zy, zx], fermes[zy, zx])
        decale = np.roll(fermes, (dy, dx), axis=(0, 1))

        # Masque elliptique au bord fondu, limité à la zone des yeux.
        h, w = base.shape[:2]
        yy, xx = np.mgrid[0:h, 0:w]
        cy, cx = (zy.start + zy.stop) / 2, (zx.start + zx.stop) / 2
        ry, rx = (zy.stop - zy.start) / 2, (zx.stop - zx.start) / 2
        d = ((yy - cy) / ry) ** 2 + ((xx - cx) / rx) ** 2
        masque = np.clip((1.15 - d) / 0.45, 0, 1)
        masque = ndimage.gaussian_filter(masque, 2)

        calque = decale.copy()
        calque[..., 3] = decale[..., 3] * masque * (base[..., 3] > 0)
        Image.fromarray(calque.clip(0, 255).astype(np.uint8)).save(
            dossier / f"paupieres-{base_nom}.png")
        print(f"base {base_nom} : zone y={zy.start}-{zy.stop} x={zx.start}-{zx.stop}, "
              f"décalage {dy:+d},{dx:+d}")


if __name__ == "__main__":
    main()
