import json,re,unicodedata,difflib,sys
R=''
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
    return re.sub(r"[^a-z0-9]","",s)
# --- mots de la voix (fusion des « 'xxx » et « -xxx »)
W=json.load(open(R+'public/liberation-paris/voix/voix.json'))['word_segments']
voix=[]
for w in W:
    t=w['word']
    if voix and (t.startswith("'") or t.startswith("-")):
        voix[-1]['word']+=t; voix[-1]['end']=w['end']
    else: voix.append(dict(word=t,start=w['start'],end=w['end']))
# --- texte du script
txt=open(R+'liberation-paris/script.md').read()
corps=txt[txt.index('## Accroche'):txt.index('## Option')]
lignes=[]
for l in corps.split('\n'):
    if l.startswith('#') or not l.strip(): continue
    l=re.sub(r"\*\*\[ARCHIVE[^\]]*\]\*\*","",l).lstrip('> ').strip()
    lignes.append(l)
texte=' '.join(lignes).replace('’',"'")
# Passages où la voix diffère volontairement du script
for a_,b_ in [("la promesse d'Alger.","la promesse faite à Alger en décembre 1943."),
              ("la France s'est libérée","la France est libérée"),
              ("Ça n'arrivera jamais","Cela n'arrivera jamais"),
              ("de la France qui se bat, de la seule France,","c'est-à-dire de la France qui se bat, c'est-à-dire de la seule France,")]:
    assert texte.count(a_)==1,a_
    texte=texte.replace(a_,b_)
brut=texte.split()
script=[]
attache=None
for x in brut:
    if re.fullmatch(r"[«»:;!?.,]+",x):
        if x=='«': attache='«\u202f'; continue
        if script: script[-1]+='\u202f'+x
        continue
    if attache: x=attache+x; attache=None
    script.append(x)
a=[norm(x) for x in script]; b=[norm(v['word']) for v in voix]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
out=[]  # (mot, debut, fin)
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':
        for k in range(i2-i1): out.append((script[i1+k],voix[j1+k]['start'],voix[j1+k]['end']))
    elif op=='replace':
        t0,t1=voix[j1]['start'],voix[j2-1]['end']; n=i2-i1
        for k in range(n): out.append((script[i1+k],t0+(t1-t0)*k/n,t0+(t1-t0)*(k+1)/n))
        print('REMPLACE',' '.join(script[i1:i2]),'|',' '.join(v['word'] for v in voix[j1:j2]),f"@{t0:.1f}",file=sys.stderr)
    elif op=='delete':
        print('ABSENT DE LA VOIX',' '.join(script[i1:i2]),file=sys.stderr)
    elif op=='insert':
        for v in voix[j1:j2]:
            if norm(v["word"]): out.append((v["word"],v["start"],v["end"]))
        print('EN PLUS DANS LA VOIX',' '.join(v['word'] for v in voix[j1:j2]),f"@{voix[j1]['start']:.1f}",file=sys.stderr)
out.sort(key=lambda x:x[1])
json.dump(out,open('liberation-paris/sous-titres/travail/mots-alignes.json','w'),ensure_ascii=False)
print(len(out),'mots',file=sys.stderr)
