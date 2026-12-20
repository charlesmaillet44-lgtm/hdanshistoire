import sys; sys.path.insert(0,'/home/user/hdanshistoire/outils')
import numpy as np
from PIL import Image
from scipy import ndimage
from detourer import detourer, recadrer
R='/home/user/hdanshistoire/public/auerstaedt/'
def propre(src, box, dst, seuil=55, bande=4):
    im=np.array(Image.open(R+src).convert('RGB'))[box[1]:box[3],box[0]:box[2]]
    rgba=detourer(im,ombres=False,enfermes_aussi=False).astype(np.float32)
    a=rgba[...,3]>8
    # garder la plus grande pièce (le personnage)
    lab,n=ndimage.label(a); tailles=ndimage.sum(a,lab,range(1,n+1)); a=lab==(np.argmax(tailles)+1)
    a=ndimage.binary_fill_holes(a)
    img=im.astype(np.float32); bord=np.concatenate([img[0],img[-1],img[:,0],img[:,-1]]); fond=np.median(bord,axis=0)
    ecart=np.linalg.norm(img-fond,axis=2)
    # bande de bord : pixels clairs proches du fond -> retirés (halo)
    for _ in range(bande):
        edge=a & ~ndimage.binary_erosion(a)
        a[edge & (ecart<seuil)]=False
    alpha=ndimage.gaussian_filter(a.astype(np.float32),0.7)*255
    out=np.dstack([im,alpha]).clip(0,255).astype(np.uint8)
    out=recadrer(out); Image.fromarray(out).save(R+'bustes/'+dst+'.png'); print(dst,out.shape[1],out.shape[0])
for f,box,nom in [('P2-davout-expressions',(0,390,672,756),'davout-tete-nue'),('P2-davout-expressions',(0,0,672,378),'davout-calme'),('P2-davout-expressions',(672,0,1344,378),'davout-crie'),('P2-davout-expressions',(672,390,1344,756),'davout-determine')]:
    propre(f+'.jpg',box,nom)
