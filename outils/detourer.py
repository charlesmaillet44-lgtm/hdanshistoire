"""Détourage des illustrations « ligne claire » générées sur fond uni.

Le fond (gris uni) est retiré par remplissage depuis les bords de l'image :
seules les zones de fond reliées au bord deviennent transparentes, donc les
zones grises à l'intérieur des contours noirs (casques, ombres internes) restent.
Les ombres portées au sol sont gardées comme ombres semi-transparentes.

Usage :
  python detourer.py entree.jpg sortie.png
  python detourer.py --grille 4x2 entree.jpg dossier_sortie/   (planche d'expressions)
  python detourer.py --grille 2x1 --sans-alignement entree.jpg dossier/   (personnages différents)
En mode grille, les zones grises enfermées (tee-shirt, verres) ne sont pas retirées.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

COULEUR_OMBRE = np.array([28, 26, 35], dtype=np.float32)  # charbon bleuté (charte)


def detourer(rgb: np.ndarray, ombres: bool = True, enfermes_aussi: bool = True) -> np.ndarray:
    """Renvoie une image RGBA (uint8) avec le fond retiré."""
    img = rgb.astype(np.float32)
    h, w, _ = img.shape
    bord = np.concatenate([img[0], img[-1], img[:, 0], img[:, -1]])
    fond = np.median(bord, axis=0)

    lum = img.mean(axis=2)
    lum_fond = fond.mean()
    ratio = lum / max(lum_fond, 1)
    # Teinte : couleur normalisée, pour reconnaître le fond même assombri (ombres).
    teinte = img / np.maximum(lum[..., None], 1)
    teinte_fond = fond / max(lum_fond, 1)
    ecart_teinte = np.linalg.norm(teinte - teinte_fond, axis=2)
    ecart_couleur = np.linalg.norm(img - fond, axis=2)

    est_fond = ecart_couleur < 22
    est_ombre = (ecart_teinte < 0.12) & (ratio > 0.5) & (ratio <= 1.02) & ~est_fond
    # Les ombres portées sont au sol : on ne les cherche que dans la moitié basse,
    # pour ne pas confondre un casque ou un vêtement gris-bleu avec une ombre.
    est_ombre[: int(h * 0.55)] = False
    if not ombres:
        est_ombre[:] = False

    # Seules les zones reliées au bord de l'image comptent comme fond ou ombre.
    etiquettes, _ = ndimage.label(est_fond | est_ombre)
    touche_bord = np.unique(np.concatenate([
        etiquettes[0], etiquettes[-1], etiquettes[:, 0], etiquettes[:, -1]]))
    touche_bord = touche_bord[touche_bord != 0]
    region = np.isin(etiquettes, touche_bord)
    # Zones de fond enfermées (entre des jambes, sous un bras) : retirées si assez grandes.
    enfermes, n = ndimage.label(est_fond & ~region)
    if n and enfermes_aussi:
        tailles = ndimage.sum(np.ones_like(enfermes), enfermes, index=np.arange(1, n + 1))
        grandes = np.arange(1, n + 1)[tailles > 150]
        region |= np.isin(enfermes, grandes)

    alpha = np.ones((h, w), dtype=np.float32)
    couleur = img.copy()

    # Ombres portées : noir bleuté semi-transparent, proportionnel à l'assombrissement.
    ombre = region & est_ombre
    force = np.clip((1 - ratio) / 0.5, 0, 1)
    alpha[ombre] = np.clip(force[ombre] * 1.4, 0, 0.75)
    couleur[ombre] = COULEUR_OMBRE

    # Fond pur : transparent, en grignotant 1 px pour supprimer le liseré gris.
    fond_masque = region & ~est_ombre
    fond_masque = ndimage.binary_dilation(fond_masque, iterations=1) & ~ombre
    alpha[fond_masque] = 0

    # Adoucir légèrement le bord pour éviter l'effet « escalier ».
    alpha = ndimage.gaussian_filter(alpha, 0.6)
    alpha[fond_masque & (alpha < 0.5)] = 0

    rgba = np.dstack([couleur, alpha * 255]).clip(0, 255).astype(np.uint8)
    return rgba


def recadrer(rgba: np.ndarray, marge: int = 4) -> np.ndarray:
    ys, xs = np.nonzero(rgba[..., 3] > 8)
    y0, y1 = max(ys.min() - marge, 0), min(ys.max() + marge, rgba.shape[0])
    x0, x1 = max(xs.min() - marge, 0), min(xs.max() + marge, rgba.shape[1])
    return rgba[y0:y1, x0:x1]


def aligner(reference: np.ndarray, autre: np.ndarray) -> tuple[int, int]:
    """Décalage (dy, dx) qui superpose `autre` sur `reference` (corrélation de phase)."""
    a = reference[..., 3].astype(np.float32)
    b = autre[..., 3].astype(np.float32)
    f = np.fft.fft2(a) * np.conj(np.fft.fft2(b))
    r = np.fft.ifft2(f / np.maximum(np.abs(f), 1e-6)).real
    dy, dx = np.unravel_index(np.argmax(r), r.shape)
    h, w = a.shape
    if dy > h // 2:
        dy -= h
    if dx > w // 2:
        dx -= w
    return int(dy), int(dx)


def planche(chemin: Path, sortie: Path, colonnes: int, lignes: int, alignement: bool = True) -> None:
    rgb = np.array(Image.open(chemin).convert("RGB"))
    h, w, _ = rgb.shape
    ch, cw = h // lignes, w // colonnes
    cases = []
    for j in range(lignes):
        for i in range(colonnes):
            cases.append(detourer(rgb[j * ch:(j + 1) * ch, i * cw:(i + 1) * cw], ombres=False, enfermes_aussi=False))
    sortie.mkdir(parents=True, exist_ok=True)
    ref = cases[0]
    for n, case in enumerate(cases, start=1):
        dy, dx = aligner(ref, case) if (n > 1 and alignement) else (0, 0)
        alignee = np.roll(case, (dy, dx), axis=(0, 1))
        Image.fromarray(alignee).save(sortie / f"{n}.png")
        print(f"case {n} : décalage {dy:+d}, {dx:+d}")


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--grille":
        alignement = "--sans-alignement" not in args
        args = [a for a in args if a != "--sans-alignement"]
        c, l = (int(x) for x in args[1].split("x"))
        planche(Path(args[2]), Path(args[3]), c, l, alignement)
    else:
        rgba = recadrer(detourer(np.array(Image.open(args[0]).convert("RGB"))))
        Image.fromarray(rgba).save(args[1])
        print(f"{args[1]} : {rgba.shape[1]}×{rgba.shape[0]}")
