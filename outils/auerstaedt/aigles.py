import numpy as np
from PIL import Image
from scipy import ndimage
R='/home/user/hdanshistoire/public/auerstaedt/'
def or_(a):
    r,g,b=[a[...,i].astype(int) for i in range(3)]
    return (r>140)&(g>100)&(b<120)&(r-b>55)
def traiter(src,dst,zones,mode):
    im=np.array(Image.open(R+src).convert('RGB')); out=im.copy()
    for (x0,y0,x1,y1) in zones:
        z=im[y0:y1,x0:x1]; m=or_(z)
        lab,n=ndimage.label(ndimage.binary_closing(m,iterations=2))
        for k in range(1,n+1):
            c=lab==k; s=c.sum()
            if s<40: continue
            plein=ndimage.binary_fill_holes(ndimage.binary_closing(c,iterations=3))
            if mode=='shako':
                zone=ndimage.binary_dilation(plein,iterations=2)
                out[y0:y1,x0:x1][zone]=np.median(z[ndimage.binary_dilation(zone,iterations=4)&~zone&(z.mean(axis=2)<70)],axis=0) if (ndimage.binary_dilation(zone,iterations=4)&~zone&(z.mean(axis=2)<70)).any() else [30,30,34]
            else:
                coul=np.median(z[c],axis=0)
                inner=ndimage.binary_erosion(plein,iterations=2)
                out[y0:y1,x0:x1][inner]=coul
            print(src,(x0,y0),'composante',s)
    Image.fromarray(out).save(R+dst,quality=95)
traiter('D16-davout-chapeau.jpg','D16-davout-chapeau-retouche.jpg',[(1080,246,1344,284)],'shako')
traiter('D20-brunswick.jpg','D20-brunswick-retouche.jpg',[(120,200,300,320),(980,232,1260,330)],'mitre')
