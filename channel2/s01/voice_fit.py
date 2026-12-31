"""Дубли Supertonic 3 (голос 7) → voice.wav под тайминги сцен. python voice_fit.py ПАПКА; начала реплик не меняются, timing.json получает реальные концы"""
import sys,json,os,subprocess,numpy as np,soundfile as sf
D=sys.argv[1];J=json.load(open('timing_film.json'));sr=44100;X=np.zeros(int(J['total']*sr));P=json.load(open('takes.json')) if os.path.exists('takes.json') else {}
SH={'01':-.08,'02':.26}
for l in J['lines']:l['start']=round(l['start']+SH.get(l['id'],0),3)
N=[l['start'] for l in J['lines'][1:]]+[J['total']-.5]
for l,nx in zip(J['lines'],N):
    f=f"{D}/{l['id']}_{P.get(l['id'],0)}.wav"
    if not os.path.exists(f):print('нет',f);continue
    x,r=sf.read(f);assert r==sr;k=np.where(abs(x)>.010)[0];x=x[max(0,k[0]-int(.02*sr)):k[-1]+int(.07*sr)]
    room=nx-l['start']-.12;d=len(x)/sr;t=1.
    if d>room:
        t=d/room;sf.write('/tmp/_a.wav',x,sr);subprocess.run(f'ffmpeg -v error -y -i /tmp/_a.wav -af atempo={t:.4f} /tmp/_b.wav',shell=True,check=True);x,_=sf.read('/tmp/_b.wav')
    m=int(.008*sr);x[:m]*=np.linspace(0,1,m);m=int(.04*sr);x[-m:]*=np.linspace(1,0,m)
    x=x*(.1/np.sqrt(np.mean(x[abs(x)>.02]**2)));i=int(l['start']*sr);X[i:i+len(x)]+=x[:len(X)-i];l['end']=round(l['start']+len(x)/sr,3)
    print(l['id'],f'{d:.2f} / место {room:.2f}'+(f'  ускорено ×{t:.2f}' if t>1 else ''))
sf.write('voice.wav',np.clip(X,-1,1),sr,subtype='PCM_16');json.dump(J,open('timing.json','w'),ensure_ascii=False,indent=0)
