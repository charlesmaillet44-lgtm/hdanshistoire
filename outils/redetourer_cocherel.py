"""Re-détourage des planches Cocherel : zones de fond enfermées retirées,
morceaux des cases voisines supprimés, recadrage serré."""
import sys
sys.path.insert(0, "/home/user/hdanshistoire/outils")
import numpy as np
from PIL import Image
from scipy import ndimage
from detourer import detourer

BASE = "/home/user/hdanshistoire/public/cocherel/personnages"
PLANCHES = {"P1": ("P1-duguesclin-fiche", 3, 1), "P2": ("P2-duguesclin-expressions", 2, 2),
            "P3": ("P3-bertrand-enfant", 3, 1), "P4": ("P4-bertrand-17ans", 2, 1),
            "P5": ("P5-charles-v-fiche", 3, 1), "P6": ("P6-captal-fiche", 3, 1),
            "P7": ("P7-captal-jouel", 2, 1), "P8": ("P8-rois", 2, 1), "P9": ("P9-jeanne-arc", 2, 1)}

def nettoyer(rgba):
    a = rgba[..., 3] > 40
    lab, n = ndimage.label(a)
    if n == 0:
        return rgba
    tailles = ndimage.sum(a, lab, index=np.arange(1, n + 1))
    grand = tailles.max()
    h, w = a.shape
    garder = np.zeros(n + 1, bool)
    for k in range(1, n + 1):
        ys, xs = np.nonzero(lab == k) if tailles[k-1] < grand else (None, None)
        if tailles[k - 1] == grand:
            garder[k] = True
            continue
        touche_cote = xs.min() <= 2 or xs.max() >= w - 3
        if tailles[k - 1] > 0.03 * grand and not touche_cote:
            garder[k] = True
    masque = garder[lab]
    masque = ndimage.binary_dilation(masque, iterations=2)
    out = rgba.copy()
    out[..., 3] = np.where(masque, out[..., 3], 0)
    ys, xs = np.nonzero(out[..., 3] > 40)
    return out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]

if __name__ == "__main__":
    for p, (f, c, l) in PLANCHES.items():
        rgb = np.array(Image.open(f"{BASE}/{f}.png").convert("RGB"))
        h, w, _ = rgb.shape
        ch, cw = h // l, w // c
        n = 0
        for j in range(l):
            for i in range(c):
                n += 1
                case = rgb[j * ch:(j + 1) * ch, i * cw:(i + 1) * cw]
                r = nettoyer(detourer(case, ombres=False, enfermes_aussi=True))
                # Petits trous de fond enfermés (entre les doigts, sous les bras) : retirés
                # partout sous la tête, où il n'y a pas de blanc des yeux à protéger.
                bordc = np.concatenate([case[0], case[-1], case[:, 0], case[:, -1]]).astype(float)
                fondc = np.median(bordc, axis=0)
                ec = np.linalg.norm(r[..., :3].astype(float) - fondc, axis=2)
                debut = {"P1": 0.2, "P3": 0.3, "P5": 0.2, "P6": 0.2, "P7": 0.55, "P2": 0.6, "P4": 0.6, "P8": 0.6, "P9": 0.6}[p]
                zone = np.zeros(ec.shape, bool)
                if p == "P3":  # pas d armure : aucun reflet blanc à protéger
                    zone[int(r.shape[0] * debut):] = True
                cand = (ec < 32) & zone & (r[..., 3] > 0)
                lab, nb = ndimage.label(cand)
                if nb:
                    tailles = ndimage.sum(cand, lab, index=np.arange(1, nb + 1))
                    trous = np.isin(lab, np.arange(1, nb + 1)[tailles >= 4])
                    trous = ndimage.binary_dilation(trous, iterations=1)
                    r = r.copy(); r[..., 3][trous] = 0
                if p in ("P5", "P8"):
                    # Couronnes : petits trous de fond entre les fleurons et les cheveux.
                    bord = np.concatenate([case[0], case[-1], case[:, 0], case[:, -1]]).astype(float)
                    fond = np.median(bord, axis=0)
                    ecart = np.linalg.norm(r[..., :3].astype(float) - fond, axis=2)
                    zone = np.zeros(ecart.shape, bool); zone[: int(r.shape[0] * (0.085 if p == "P5" else 0.22))] = True
                    trou = ndimage.binary_dilation((ecart < 26) & zone, iterations=1)
                    r = r.copy(); r[..., 3][trou] = 0
                Image.fromarray(r).save(f"{sys.argv[1]}/{p}-{n}.png")
                print(p, n, r.shape)
