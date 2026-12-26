import json,re
S='liberation-paris/sous-titres/travail/'
m=json.load(open(S+'mots-alignes.json'))
# Coupure du générique : fin de « alliés. » (après « propres »)
i=[k for k,x in enumerate(m) if x[0].startswith('propres')][0]
COUPURE=m[i+1][2]+0.35
video=lambda t:0.6+t+(4.5 if t>=COUPURE else 0)
# remplacements de lisibilité
rempl={("cent","soixante"):"160",("cent","quarante-six"):"146",("dix","mille"):"10 000",("trente-cinq",):"35"}
mots=[]
k=0
while k<len(m):
    fait=False
    for cle,val in rempl.items():
        n=len(cle)
        if tuple(re.sub(r"[^\w-]","",x[0]) for x in m[k:k+n])==cle:
            suffixe=m[k+n-1][0][len(cle[-1]):]
            mots.append([val+suffixe,m[k][1],m[k+n-1][2]]);k+=n;fait=True;break
    if not fait: mots.append(list(m[k]));k+=1
DG0=[x[1] for x in mots if x[0].startswith('«') and x[0].endswith('Paris')][0] if False else None
# bornes du discours (pour l'italique)
deb=[x for x in mots if 'outragé' in x[0]][0][1]-1.5
fin_=[x for x in mots if x[0].startswith('éternelle')][0][2]+0.5
cues=[];cur=[]
def longueur(c): return len(' '.join(x[0] for x in c))
for k,w in enumerate(mots):
    if cur:
        gap=w[1]-cur[-1][2]
        dur=w[2]-cur[0][1]
        L=longueur(cur+[w])
        prev=cur[-1][0]
        fin_phrase=re.search(r"[.!?…»]$",prev) is not None
        virgule=re.search(r"[,:;]$",prev) is not None
        dur_obl=(cur[-1][1]<COUPURE<=w[1]) or ((cur[-1][1]<deb)!=(w[1]<deb)) or ((cur[-1][1]<fin_)!=(w[1]<fin_))
        if dur_obl or (gap>0.7 and longueur(cur)>=20) or gap>1.3 or (fin_phrase and longueur(cur)>=12) or (virgule and longueur(cur)>=48):
            cues.append(cur);cur=[]
        elif L>84 or dur>6.0:
            # revenir à la dernière virgule ou fin de phrase
            j=max([i for i in range(len(cur)-1) if re.search(r"[,:;.!?»]$",cur[i][0]) and longueur(cur[:i+1])>=22]+[-1])
            if j>=0: cues.append(cur[:j+1]);cur=cur[j+1:]
            else: cues.append(cur);cur=[]
    cur.append(w)
cues.append(cur)
def deux_lignes(t):
    if len(t)<=42: return t
    mots_=t.split(' ');best=None
    for j in range(1,len(mots_)):
        a=' '.join(mots_[:j]);b=' '.join(mots_[j:])
        trop=max(0,max(len(a),len(b))-42)*10
        sc=trop+abs(len(a)-len(b))-(14 if re.search(r"[,.:;!?»]$",a) else 0)
        if best is None or sc<best[0]: best=(sc,a,b)
    return best[1]+'\n'+best[2]
res=[]
for n,c in enumerate(cues):
    t0=video(c[0][1]);t1=video(c[-1][2])+0.35
    if n+1<len(cues): t1=min(t1,video(cues[n+1][0][1])-0.04)
    t1=max(t1,t0+1.0)
    texte=' '.join(x[0] for x in c).replace(' \u202f','\u202f').replace('de De Gaulle, sont','de De Gaulle sont')
    texte=re.sub(r'([.!?] )([a-zé])',lambda g:g.group(1)+g.group(2).upper(),texte)
    if n==0 or re.search(r'[.!?](\s*»)?$',' '.join(x[0] for x in cues[n-1])): texte=texte[0].upper()+texte[1:]
    dg=deb<=c[0][1]<=fin_
    res.append(dict(debut=round(t0,3),fin=round(t1,3),texte=texte,dg=dg))
json.dump(res,open(S+'cues-fr.json','w'),ensure_ascii=False,indent=0)
def hms(t):
    ms=round(t*1000);h,ms=divmod(ms,3600000);mi,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f"{h:02}:{mi:02}:{s:02},{ms:03}"
def srt(cues,textes,chemin):
    with open(chemin,'w') as f:
        for n,(c,t) in enumerate(zip(cues,textes),1):
            t=deux_lignes(t)
            if c['dg']: t='\n'.join('<i>'+l+'</i>' for l in t.split('\n'))
            f.write(f"{n}\n{hms(c['debut'])} --> {hms(c['fin'])}\n{t}\n\n")
srt(res,[c['texte'] for c in res],'liberation-paris/sous-titres/liberation-paris-fr.srt')
print(len(res),'sous-titres, coupure',round(COUPURE,2))
for n,c in enumerate(res): print(n+1,f"{c['debut']:.1f}",c['texte'])
