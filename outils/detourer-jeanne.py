import sys
sys.path.insert(0, "/home/user/hdanshistoire/outils")
sys.path.insert(0, "/home/user/hdanshistoire/outils")
import numpy as np
from PIL import Image
from scipy import ndimage
from detourer import detourer
from redetourer_cocherel import nettoyer
rgb = np.array(Image.open("/home/user/hdanshistoire/public/cocherel/personnages/P9-jeanne-arc.png").convert("RGB"))
h, w, _ = rgb.shape
for n, case in enumerate([rgb[:, : w // 2], rgb[:, w // 2 :]], start=1):
    case = case[:, 12:-12]  # ôte la bordure blanche entre les deux cadres
    fond = np.median(np.concatenate([case[0], case[-1], case[:, 0], case[:, -1]]).astype(float), axis=0)
    if n == 2:
        # Buste coupé en bas : on ferme le bord bas pour que le surcot blanc ne soit pas pris pour du fond.
        case = np.concatenate([case, np.zeros((3, case.shape[1], 3), case.dtype)])
    r = detourer(case, ombres=False, enfermes_aussi=False)
    if n == 2:
        case, r = case[:-3], r[:-3]
    ec = np.linalg.norm(case.astype(float) - fond, axis=2)
    cand = (ec < 14) & (r[..., 3] > 0)
    lab, nb = ndimage.label(cand)
    tailles = ndimage.sum(cand, lab, index=np.arange(1, nb + 1))
    objets = ndimage.find_objects(lab)
    for k in range(1, nb + 1):
        if tailles[k - 1] > 200: print(n, k, int(tailles[k - 1]), objets[k - 1])
    r = r.copy()
    # Les vides entre les bras et le corps : zones de fond enfermées moyennes, étroites.
    for k in range(1, nb + 1):
        sl = objets[k - 1]
        hh, ww = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if 40 < tailles[k - 1] and ww < 40:
            r[..., 3][ndimage.binary_dilation(lab == k, iterations=1)] = 0
    r = nettoyer(r)
    Image.fromarray(r).save(f"/home/user/hdanshistoire/public/cocherel/personnages/rognes/P9-{n}.png")
