import json, subprocess, numpy as np, sys
SR=48000
R='/home/user/hdanshistoire/public/auerstaedt/'
def lire(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
voix=lire(R+'voix.wav'); N=len(voix)+int(8*SR)
mots=json.load(open(R+'voix.json'))['word_segments']
t=np.arange(N)/SR
parle=np.zeros(N)
for m in mots:
    a=int(max(0,m['start']-0.15)*SR); b=int((m['end']+0.5)*SR); parle[a:b]=1
k=int(0.8*SR); parle=np.convolve(parle,np.ones(k)/k,'same')
g=lambda lufs,c: 10**((c-lufs)/20)
# nom, debut, fin, depuis, fondu entree, fondu sortie, lufs
P=[('1-frigate-of-the-empire',0,98.5,0,1.5,3,-14.6),
   ('2-war-documentary',96.0,164.8,0,2.5,2,-12.4),
   ('3-emotional-inspiring',164.5,215.0,0,2.5,1.5,-12.3),
   ('4a-heroic-military-trailer',220.0,288.0,0,2.0,2.5,-9.4),
   ('4-heroic-glory',285.5,386.0,0,1.5,1.5,-11.0),
   ('5-dreams-from-st-helena',380.0,N/SR,15,3,4,-16.5)]
mix=np.zeros((N,2),np.float32)
for nom,d,f,dep,fe,fs,l in P:
    x=lire(R+'musique/'+nom+'.mp3')[int(dep*SR):]
    a=int(d*SR); n=min(int((f-d)*SR),len(x),N-a); x=x[:n]
    tt=np.arange(n)/SR; dur=n/SR
    env=np.clip(tt/fe,0,1)*np.clip((dur-tt)/fs,0,1)
    v=parle[a:a+n]; vol=env*(g(l,-18)+(g(l,-31)-g(l,-18))*v)
    mix[a:a+n]+=x*vol[:,None]
    print(nom, f'{d:.1f}->{d+dur:.1f}')
mix[:len(voix)]+=voix
open(sys.argv[1],'wb').write(mix.astype(np.float32).tobytes())
