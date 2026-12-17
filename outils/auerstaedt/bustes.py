import sys; sys.path.insert(0,'/home/user/hdanshistoire/outils')
import numpy as np
from PIL import Image
from detourer import detourer, recadrer
R='/home/user/hdanshistoire/public/auerstaedt/'
O=R+'bustes/'
import os; os.makedirs(O,exist_ok=True)
B={ # fichier, nom, (x0,y0,x1,y1)
 'P2-davout-expressions':[('davout-calme',(0,0,672,378)),('davout-crie',(672,0,1344,378)),('davout-tete-nue',(0,378,672,756)),('davout-determine',(672,378,1344,756))],
 'P4-napoleon-expressions':[('napoleon-calme',(0,0,672,756)),('napoleon-doute',(672,0,1344,756))],
 'P5-bernadotte':[('bernadotte-1',(640,0,1344,378)),('bernadotte-2',(640,378,1344,756))],
 'P6-blucher':[('blucher-crie',(740,0,1344,378)),('blucher-sombre',(740,398,1344,756))],
 'P7-brunswick-roi':[('brunswick',(0,0,672,756)),('roi',(672,0,1344,756))],
 'P8-generaux':[('gudin',(0,0,448,756)),('friant',(464,0,890,756)),('morand',(896,0,1344,756))],
}
for f,l in B.items():
    im=np.array(Image.open(R+f+'.jpg').convert('RGB'))
    for nom,(a,b,c,d) in l:
        x=recadrer(detourer(im[b:d,a:c],ombres=False,enfermes_aussi=False))
        Image.fromarray(x).save(O+nom+'.png'); print(nom,x.shape[1],x.shape[0])
