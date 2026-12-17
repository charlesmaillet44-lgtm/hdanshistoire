"""Prépare un short : extrait les morceaux de la v3 et les mots calés.
Usage : python3 short.py <id> <debut1>-<fin1> [<debut2>-<fin2> ...]   (temps vidéo en secondes)"""
import json, subprocess, sys
ROOT='/home/user/hdanshistoire'
sid=sys.argv[1]; segs=[tuple(map(float,a.split('-'))) for a in sys.argv[2:]]
w=json.load(open(f'{ROOT}/public/auerstaedt/voix.json'))['word_segments']
i=[k for k,x in enumerate(w) if x['word'].startswith('changé')][0]; COUP=w[i]['end']+0.25
V=lambda t:0.6+t+(4.5 if t>=COUP else 0)
FIX={"Blutcher":"Blücher","Kauzen":"Kösen","Hyéna":"Iéna","Davoulé":"Davout","Friand":"Friant","Schmetto":"Schmettau","obstinée":"obstinés","Auerstadt":"Auerstaedt","d'Asenhausen":"d'Hassenhausen"}
PAD=0.25
MOTS={'salle,':'Saale.','baïonnette.':'baïonnettes.','salle':'Saale','voix':'voit','lieux,':'lieues,'}
out=[];t0=0;mots=[]
for n,(a,b) in enumerate(segs):
    src=f'auerstaedt/shorts/{sid}-{n}.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a-PAD:.3f}','-i',f'{ROOT}/rendus/auerstaedt-v3.mp4','-t',f'{b-a+2*PAD:.3f}','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','192k',f'{ROOT}/public/{src}'],check=True)
    out.append({'src':src,'debut':t0,'duree':b-a+2*PAD})
    for x in w:
        s=V(x['start']); e=V(x['end'])
        if e>a+0.05 and s<b and e<=b+0.05:
            m=x['word']
            for k,v in FIX.items(): m=m.replace(k,v)
            m=MOTS.get(m,m)
            if (m.startswith("'") or m.startswith('-') or not any(c.isalnum() for c in m)) and mots:
                mots[-1]['m']+=m; mots[-1]['f']=round(t0+PAD+e-a,3); continue
            mots.append({'m':m,'d':round(max(t0,t0+PAD+s-a),3),'f':round(t0+PAD+e-a,3)})
    t0+=b-a+2*PAD-0.3   # 0,3 s de chevauchement pour le fondu
for k in range(1,len(mots)):
    if mots[k-1]['m'].endswith('«'):
        mots[k-1]['m']=mots[k-1]['m'][:-1].rstrip()+' :'; mots[k]['m']='« '+mots[k]['m']
    if mots[k-1]['m']=='grande' and mots[k]['m'].startswith('armée'):
        mots[k-1]['m']='Grande'; mots[k]['m']='A'+mots[k]['m'][1:]
    if mots[k]['m'].startswith('double') and '»' in mots[k]['m']:
        mots[k]['m']='double ! »'
total=t0+0.3
open(f'{ROOT}/src/auerstaedt/shorts/{sid}.ts','w').write(
 f'// Généré par short.py\nexport const segments = {json.dumps(out)};\nexport const mots = {json.dumps(mots,ensure_ascii=False)};\nexport const duree = {total:.3f};\n')
print(sid,len(mots),'mots',round(total,1),'s')
