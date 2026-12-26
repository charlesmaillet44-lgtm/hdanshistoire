import json,re,sys
sys.path.insert(0,'.')
S='liberation-paris/sous-titres/travail/'
O='liberation-paris/sous-titres/'
cues=json.load(open(S+'cues-fr.json'))
DG=set(range(143,153))  # discours de De Gaulle (déjà sous-titré en français dans l'image)
def deux_lignes(t,lim=42):
    if len(t)<=lim: return t
    m=t.split(' ');best=None
    for j in range(1,len(m)):
        a=' '.join(m[:j]);b=' '.join(m[j:])
        sc=max(0,max(len(a),len(b))-lim)*10+abs(len(a)-len(b))-(14 if re.search(r"[,.:;!?»“\"]$",a) else 0)
        if best is None or sc<best[0]: best=(sc,a,b)
    return best[1]+'\n'+best[2]
def hms(t):
    ms=round(t*1000);h,ms=divmod(ms,3600000);mi,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f"{h:02}:{mi:02}:{s:02},{ms:03}"
fr=[l.split(' ',1)[1] for l in open(S+'liste-fr.txt').read().strip().split('\n')]
langues={'fr':fr}
for l in ['en','es','de','pt-BR','it']:
    langues[l]=open(S+l+'.txt').read().strip().split('\n')
for l,textes in langues.items():
    assert len(textes)==len(cues),(l,len(textes))
    n=0
    with open(O+f'liberation-paris-{l}.srt','w') as f:
        for k,(c,t) in enumerate(zip(cues,textes),1):
            if l=='fr' and k in DG: continue
            t=deux_lignes(t)
            if k in DG: t='\n'.join('<i>'+x+'</i>' for x in t.split('\n'))
            n+=1
            f.write(f"{n}\n{hms(c['debut'])} --> {hms(c['fin'])}\n{t}\n\n")
    print(l,n,'sous-titres')
