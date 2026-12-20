import json, subprocess, sys, os
BRUT='brut'; TR='transcription'; OUT=sys.argv[1]; OUTJSON=sys.argv[2]
# (fichier, premier mot, dernier mot inclus, pause avant) ; None = tout le fichier
ordre=[('E1',None),('E2',None),('E3',None),('E4','vallée.'),('E5',None),('E6',None),('E7',None),('E8',None),
       ('E9',(0,82)),('E22',None,0.6),
       ('E10',(0,129)),('E23',None,0.55),('E10',(135,None),0.55),
       ('E11',None),('E12',None),('E13',None),('E14',None),('E20',None),('E16',None),('E17',None),('E18',None),('E19',None)]
debut_partie={'E2','E3','E4','E8','E9','E10','E16','E19'}
PAUSE, PAUSE_PARTIE, AVANT, APRES = 0.45, 1.0, 0.12, 0.25
tmp='/tmp/claude-0/s/022016930347/scratchpad/assemblage'; os.makedirs(tmp, exist_ok=True)
morceaux=[]; mots=[]; t=0.0
for i,entree in enumerate(ordre):
    e,fin_mot=entree[0],entree[1]; pause_forcee=entree[2] if len(entree)>2 else None
    w=[x for x in json.load(open(f'{TR}/{e}.json'))['word_segments'] if 'titrage' not in x['word'] and x['word'] not in ('Sous','–','FR','2021','Société','Radio','-Canada')]
    if isinstance(fin_mot,tuple):
        w=w[fin_mot[0]:(fin_mot[1]+1 if fin_mot[1] is not None else None)]
    elif fin_mot:
        k=[j for j,x in enumerate(w) if x['word']==fin_mot][0]; w=w[:k+1]
    a=max(0,w[0]['start']-AVANT); b=w[-1]['end']+APRES
    if i>0:
        p=pause_forcee if pause_forcee else (PAUSE_PARTIE if (e in debut_partie and not (isinstance(fin_mot,tuple) and fin_mot[0]>0)) else PAUSE)
        sil=f'{tmp}/sil{i}.wav'
        subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t',str(p),sil],check=True)
        morceaux.append(sil); t+=p
    # loudnorm 2 passes
    seg=f'{tmp}/{e}_{i}.wav'
    m=subprocess.run(['ffmpeg','-hide_banner','-i',f'{BRUT}/{e}.wav','-af',f'atrim={a}:{b},loudnorm=I=-14.7:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(m[m.rindex('{'):])
    lf=f"atrim={a}:{b},asetpts=PTS-STARTPTS,loudnorm=I=-14.7:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false,aresample=48000,afade=t=in:d=0.02,areverse,afade=t=in:d=0.02,areverse"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{BRUT}/{e}.wav','-af',lf,'-ac','1','-ar','48000',seg],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',seg],capture_output=True,text=True).stdout)
    for x in w:
        mots.append({'word':x['word'],'start':round(t+x['start']-a,3),'end':round(t+x['end']-a,3),'score':x['score'],'fichier':e})
    morceaux.append(seg); t+=d
lst=f'{tmp}/liste.txt'; open(lst,'w').write(''.join(f"file '{m}'\n" for m in morceaux))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c:a','pcm_s16le',OUT],check=True)
json.dump({'word_segments':mots},open(OUTJSON,'w'),ensure_ascii=False,indent=1)
print(f'durée {t:.1f}s, {len(mots)} mots')
