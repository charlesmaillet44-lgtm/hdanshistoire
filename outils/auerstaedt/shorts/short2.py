"""Monte les morceaux d'un short à partir d'une liste : extraits de la v3 ou phrases nouvelles.
Usage : python3 short2.py spec.json"""
import json, subprocess, sys, re
ROOT='/home/user/hdanshistoire'; SCR='/tmp/claude-0/s/022016930347/scratchpad'
spec=json.load(open(sys.argv[1])); sid=spec['id']
w=json.load(open(f'{ROOT}/public/auerstaedt/voix.json'))['word_segments']
i=[k for k,x in enumerate(w) if x['word'].startswith('changé')][0]; COUP=w[i]['end']+0.25
V=lambda t:0.6+t+(4.5 if t>=COUP else 0)
FIX={"Blutcher":"Blücher","Kauzen":"Kösen","Hyéna":"Iéna","Davoulé":"Davout","Friand":"Friant","Schmetto":"Schmettau","obstinée":"obstinés","Auerstadt":"Auerstaedt","d'Asenhausen":"d'Hassenhausen","nombreuses":"nombreuse"}
MOTS={'salle,':'Saale.','baïonnette.':'baïonnettes.','salle':'Saale','voix':'voit','lieux,':'lieues,'}
PAD=0.25
def sh(*a): subprocess.run(list(a),check=True)
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'Input Integrated:\s+(-?[\d.]+)',o).group(1))
out=[];t0=0;mots=[]
def ajouter(m,d,f):
    m=MOTS.get(m,m)
    for k,v in FIX.items(): m=m.replace(k,v)
    if (m.startswith("'") or m.startswith('-') or not any(c.isalnum() for c in m)) and mots:
        mots[-1]['m']+=m; mots[-1]['f']=f; return
    mots.append({'m':m,'d':round(d,3),'f':round(f,3)})
for n,it in enumerate(spec['morceaux']):
    src=f'auerstaedt/shorts/{sid}-{n}.mp4'; dst=f'{ROOT}/public/{src}'
    if 'v3' in it:
        a,b=it['v3']
        if 'image_des' in it:
            ti=it['image_des']; V3=f'{ROOT}/rendus/auerstaedt-v3.mp4'
            sh('ffmpeg','-v','error','-y','-ss',f'{ti:.3f}','-i',V3,'-ss',f'{a-PAD:.3f}','-i',V3,'-filter_complex',f'[0:v]tpad=start_mode=clone:start_duration={ti-(a-PAD):.3f}[v]','-map','[v]','-map','1:a','-t',f'{b-a+2*PAD:.3f}','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','192k',dst)
        else:
            sh('ffmpeg','-v','error','-y','-ss',f'{a-PAD:.3f}','-i',f'{ROOT}/rendus/auerstaedt-v3.mp4','-t',f'{b-a+2*PAD:.3f}','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','192k',dst)
        dur=b-a+2*PAD
        if 'musique' in it:  # remplace la musique de la v3 : voix seule + autre piste
            mu=it['musique']; g=-31-mu['lufs']; va=(a-PAD)-0.6-4.5
            mix=f'{SCR}/{sid}-{n}-mix.wav'; mix2=f'{SCR}/{sid}-{n}-mix2.wav'; tmp=f'{SCR}/{sid}-{n}-tmp.mp4'
            sh('ffmpeg','-v','error','-y','-ss',f'{va:.3f}','-t',f'{dur:.3f}','-i',f'{ROOT}/public/auerstaedt/voix.wav','-ss',str(mu['depuis']),'-i',f"{ROOT}/public/auerstaedt/musique/{mu['src']}",'-filter_complex',
               f'[0]aresample=48000,aformat=channel_layouts=stereo[v];[1]aresample=48000,volume={g}dB,atrim=0:{dur}[m];[v][m]amix=inputs=2:normalize=0:duration=longest,atrim=0:{dur}[o]','-map','[o]','-ar','48000',mix)
            L0=lufs(dst); L=lufs(mix)
            sh('ffmpeg','-v','error','-y','-i',mix,'-af',f'volume={L0-L}dB,alimiter=limit=0.89',mix2)
            sh('ffmpeg','-v','error','-y','-i',dst,'-i',mix2,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-t',f'{dur:.3f}',tmp)
            sh('mv',tmp,dst)
        for x in w:
            s=V(x['start']); e=V(x['end'])
            if e>a+0.05 and s<b and e<=b+0.05: ajouter(x['word'],max(t0,t0+PAD+s-a),t0+PAD+e-a)
    else:
        v=it['voix']; d0,d1=it['coupe']
        wav=f'{SCR}/{sid}-{n}-voix.wav'
        sh('ffmpeg','-v','error','-y','-i',f'{ROOT}/auerstaedt/voix/brut/{v}.wav','-af',f'atrim={d0}:{d1},asetpts=N/SR/TB,afade=t=in:d=0.02,areverse,afade=t=in:d=0.08,areverse,loudnorm=I=-14.7:TP=-2:LRA=11,alimiter=limit=0.8','-ar','48000','-ac','2',wav)
        voixdur=d1-d0; dur=voixdur+2*PAD
        mu=it['musique']; g=-31-mu['lufs']
        mix=f'{SCR}/{sid}-{n}-mix.wav'
        sh('ffmpeg','-v','error','-y','-i',wav,'-ss',str(mu['depuis']),'-i',f"{ROOT}/public/auerstaedt/musique/{mu['src']}",'-filter_complex',
           f'[0]adelay={int(PAD*1000)}|{int(PAD*1000)},apad[v];[1]volume={g}dB,atrim=0:{dur}[m];[v][m]amix=inputs=2:normalize=0:duration=shortest,atrim=0:{dur}[o]','-map','[o]','-ar','48000',mix)
        cible=spec.get('lufs_cible',-14.0); L=lufs(mix)
        mix2=f'{SCR}/{sid}-{n}-mix2.wav'
        sh('ffmpeg','-v','error','-y','-i',mix,'-af',f'volume={cible-L}dB,alimiter=limit=0.89',mix2)
        f=it['fond']
        if 'clip' in f:
            sh('ffmpeg','-v','error','-y','-ss',str(f.get('depuis',0)),'-i',f"{ROOT}/public/auerstaedt/clips/{f['clip']}.mp4",'-i',mix2,'-filter_complex',
               f"[0:v]setpts=PTS/{f.get('vitesse',1)},scale=1920:1080,fps=24,tpad=stop_mode=clone:stop_duration=10[v]",'-map','[v]','-map','1:a','-t',f'{dur:.3f}','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','192k',dst)
        else:
            nb=int(dur*24)+2
            sh('ffmpeg','-v','error','-y','-loop','1','-i',f"{ROOT}/public/auerstaedt/{f['image']}.jpg",'-i',mix2,'-filter_complex',
               f"[0:v]scale=3840:-2,zoompan=z='1.04+0.10*on/{nb}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=24[v]",'-map','[v]','-map','1:a','-frames:v',str(nb),'-t',f'{dur:.3f}','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','192k',dst)
        tw=json.load(open(f'{SCR}/trs/{v}.json'))['word_segments']
        for x in tw:
            if x['end']<=d0 or x['start']>=d1: continue
            ajouter(x['word'],t0+PAD+max(0,x['start']-d0),t0+PAD+min(voixdur,x['end']-d0))
    seg={'src':src,'debut':round(t0,3),'duree':round(dur,3)}
    if it.get('rapport'):
        st=lambda m:[x['start'] for x in tw if x['word'].startswith(m)][0]
        seg['rapport']={'t26':round(PAD+st('26')-d0,3),'t60':round(PAD+st('60')-d0,3)}
    out.append(seg)
    t0+=dur-0.3
for k in range(1,len(mots)):
    if mots[k-1]['m'].endswith('«'):
        mots[k-1]['m']=mots[k-1]['m'][:-1].rstrip()+' :'; mots[k]['m']='« '+mots[k]['m']
    if mots[k-1]['m']=='grande' and mots[k]['m'].startswith('armée'):
        mots[k-1]['m']='Grande'; mots[k]['m']='A'+mots[k]['m'][1:]
    if mots[k]['m'].startswith('double') and '»' in mots[k]['m']:
        mots[k]['m']='double ! »'
REMPL=[("10h,","10\u00a0h,"),("d'Asenhausen,","d'Hassenhausen,"),("en flamme.","en flammes."),("leur lance.","leur lance\u00a0:"),("Le grand Frédéric","« Le grand Frédéric"),("a menti. La","a menti\u00a0: la"),("au plus obstinés.","aux plus obstinés."),("de cela.","de ceux-là.\u00a0»"),("cèderont","céderont"),
 ("hommes tombent. Seuls sur","hommes tombent, seuls, sur"),("prussienne, 60","prussienne\u00a0: 60"),("mais quand le","Mais quand le"),("pas. Bernadotte ne","pas\u00a0: Bernadotte ne"),("nulle part et","nulle part, et"),("est seul à","est seul, à"),("Bernadotte?","Bernadotte\u00a0?"),("de Suède et","de Suède, et"),
 ("petites noblesses.","petite noblesse."),("qu'il ne l'aime.","qu'ils ne l'aiment."),("maréchaux nés et grouchis","maréchaux Ney et Grouchy,"),("de la guerre.","de la Guerre."),("rare. C'est","rare\u00a0: c'est")]
for a,b in REMPL:
    A=a.split(' '); B=b.split(' ')
    for k in range(len(mots)-len(A)+1):
        if [x['m'] for x in mots[k:k+len(A)]]==A:
            if len(A)==len(B):
                for j in range(len(A)): mots[k+j]['m']=B[j]
            else:
                mots[k]['m']=B[0]+' '+mots[k]['m'] if B[1:]==A else mots[k]['m']
total=t0+0.3
open(f'{ROOT}/src/auerstaedt/shorts/{sid}.ts','w').write(
 f'// Généré par short2.py\nexport const segments = {json.dumps(out)};\nexport const mots = {json.dumps(mots,ensure_ascii=False)};\nexport const duree = {total:.3f};\n')
print(sid,len(mots),'mots',round(total,1),'s')
print(' '.join(x['m'] for x in mots))
