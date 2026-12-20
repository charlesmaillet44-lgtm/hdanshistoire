import json,re
w=json.load(open('public/auerstaedt/voix.json'))['word_segments']
idx=[i for i,x in enumerate(w) if x['word'].startswith('changé')][0]
COUP=w[idx]['end']+0.25
V=lambda t:0.6+t+(4.5 if t>=COUP else 0)
def fmt(t):
    ms=int(round(t*1000));h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000);return f"{h:02}:{m:02}:{s:02},{ms:03}"
REP=[("Hyéna","Iéna"),("d'Iena","d'Iéna"),("Kauzen","Kösen"),("la salle","la Saale"),("des Carlsbergas","d'Eckartsberga"),("Blutcher","Blücher"),("d'Asenhausen","d'Hassenhausen"),("d'Ausen-Ausen","d'Hassenhausen"),("d'Asen-Ausen","d'Hassenhausen"),("Friand","Friant"),("Schmetto","Schmettau"),("Davoulé","Davout"),("Auerstadt","Auerstaedt"),("voix double","voit double !"),("obstinée","obstiné"),("de cela","de ceux-là"),("d'Hectares Berga","d'Eckartsberga"),("maréchaux nés et grouchis","maréchaux Ney et Grouchy"),("trois lieux","trois lieues"),("petites noblesses","petite noblesse"),("ne l'aime.","ne l'aiment."),("puis grimpe","puis grimpent"),("10h","10 h"),("11h","11 h"),("baïonnette.","baïonnettes."),("en flamme.","en flammes."),("ils ne seront pas","ils ne le seront pas"),("Privé de ses chefs","Privée de ses chefs"),("les plus disciplinés","les plus disciplinés"),("soutenir Davout","soutenir Davout"),("Il répond «","Il répond : «"),("redoutable","redoutable")]
def fix(s):
    s=s.replace(" '","'").replace(" -","-")
    for a,b in REP: s=s.replace(a,b)
    return s
cues=[];cur=[]
def flush():
    if cur: cues.append((cur[0]['start'],cur[-1]['end'],fix(' '.join(x['word'] for x in cur))))
for i,x in enumerate(w):
    cur.append(x)
    txt=fix(' '.join(y['word'] for y in cur))
    fin_phrase=x['word'].rstrip().endswith(('.','?','!',','))
    nxt=w[i+1] if i+1<len(w) else None
    if (fin_phrase and len(txt)>30) or len(txt)>70 or nxt is None or (nxt and nxt['start']-x['end']>0.7) or (x['end']<=COUP<=(nxt['start'] if nxt else 1e9)):
        flush();cur=[]
out=[]
for n,(a,b,t) in enumerate(cues,1):
    if len(t)>42:
        mots=t.split();best=None
        for k in range(1,len(mots)):
            l1=' '.join(mots[:k]);d=abs(len(l1)-len(t)/2)
            if best is None or d<best[0]: best=(d,k)
        t=' '.join(mots[:best[1]])+'\n'+' '.join(mots[best[1]:])
    out.append(f"{n}\n{fmt(V(a))} --> {fmt(V(b)+0.15)}\n{t}\n")
open('auerstaedt/auerstaedt-sous-titres.srt','w').write('\n'.join(out))
print(len(out));print(''.join(o for o in out[:6]))
