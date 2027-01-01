# Пословная разметка: эталон espeak-ng (с метками слов) ↔ запись диктора через DTW по MFCC; границы фраз — по паузам
import ctypes as ct,numpy as np,subprocess,re,json
T=open('voice_diktor.txt').read().strip(); P=[p for p in T.split('\n\n')]
L=ct.CDLL('libespeak-ng.so.1')
class EV(ct.Structure): _fields_=[('type',ct.c_int),('uid',ct.c_uint),('text_position',ct.c_int),('length',ct.c_int),('audio_position',ct.c_int),('sample',ct.c_int),('user',ct.c_void_p),('id',ct.c_int64)]
pcm=[];ev=[]
CB=ct.CFUNCTYPE(ct.c_int,ct.POINTER(ct.c_short),ct.c_int,ct.POINTER(EV))
def cb(w,n,e):
    if n>0: pcm.append(np.ctypeslib.as_array(w,(n,)).copy())
    i=0
    while e[i].type: 
        if e[i].type==1: ev.append((e[i].text_position,e[i].audio_position/1000))
        i+=1
    return 0
c=CB(cb); SR=L.espeak_Initialize(1,0,None,0); L.espeak_SetSynthCallback(c); assert L.espeak_SetVoiceByName(b'ru')==0; L.espeak_SetParameter(1,135,0)
b=T.encode(); L.espeak_Synth(b,len(b)+1,0,1,0,1,None,None); L.espeak_Synchronize()
ref=np.concatenate(pcm)/32768; 
def load(f,sr): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
rec=load('audio/diktor.mp3',SR); H=int(SR*.02); N=1024
mel=lambda f:2595*np.log10(1+f/700)
def feat(x):
    n=(len(x)-N)//H; F=np.stack([x[i*H:i*H+N] for i in range(n)])*np.hanning(N); S=np.abs(np.fft.rfft(F))**2; fr=np.fft.rfftfreq(N,1/SR); pts=np.linspace(mel(100),mel(7000),28); m=mel(fr)
    B=np.stack([np.clip(np.minimum((m-a)/(b-a),(c-m)/(c-b)),0,None) for a,b,c in zip(pts,pts[1:],pts[2:])]); E=np.log(S@B.T+1e-7); D=np.cos(np.pi/26*(np.arange(26)+.5)[None]*np.arange(1,14)[:,None]); M=E@D.T; M=(M-M.mean(0))/M.std(0)
    e=E.mean(1); e=(e-e.mean())/e.std(); return np.c_[M,e*2.5,np.gradient(M[:,:6],axis=0)]
A,Bf=feat(ref),feat(rec); n,m=len(A),len(Bf)
C=np.sqrt(np.maximum(0,(A**2).sum(1)[:,None]+(Bf**2).sum(1)[None]-2*A@Bf.T)).astype(np.float32)
D=np.full((n+1,m+1),np.inf,np.float32); D[0,0]=0
for k in range(2,n+m+1):
    i=np.arange(max(1,k-m),min(n,k-1)+1); j=k-i; j_=abs(i/n-j/m)<.12; i,j=i[j_],j[j_]; c0=C[i-1,j-1]
    D[i,j]=np.minimum(D[i-1,j-1]+c0,np.minimum(D[i-1,j],D[i,j-1])+c0*1.15)
i,j=n,m; mp={}
while i>0 and j>0:
    mp.setdefault(i-1,j-1); mp[i-1]=j-1
    k=np.argmin([D[i-1,j-1],D[i-1,j],D[i,j-1]]); i,j=(i-1,j-1) if k==0 else (i-1,j) if k==1 else (i,j-1)
ts=lambda t:mp.get(min(n-1,max(0,int(t/.02))),0)*.02
# слова текста по позициям символов
words=[(x.start(),x.group()) for x in re.finditer(r'\S+',T) if re.search(r'\w',x.group())]
pos={p-1:t for p,t in ev}; W=[]
for s,w in words: W.append([w,ts(pos[s]) if s in pos else None])
miss=[w for w,t in W if t is None]
# паузы записи
rms=np.array([np.sqrt((rec[i:i+H]**2).mean()) for i in range(0,len(rec)-H,H)]); q=20*np.log10(rms+1e-6)<-40; G=[];s=None
for i,v in enumerate(list(q)+[False]):
    if v and s is None: s=i
    if not v and s is not None:
        if i-s>=7: G.append((s*.02,i*.02))
        s=None
for i,x in enumerate(W):
    if x[1] is None: x[1]=(W[i-1][1]+.25) if i else 0
ends=[i for i,(w,_) in enumerate(W) if re.search(r'[.?!:,]$',w)]
bad=[]
for e in ends:
    if e+1>=len(W): break
    t=W[e+1][1]; strong=W[e][0][-1] in '.?!'; g=min(G,key=lambda g:abs(g[1]-t)); d=g[1]-t
    if abs(d)<(.6 if strong else .3): W[e+1][1]=round(g[1],2)
    if strong: bad.append((W[e][0],W[e+1][0],round(t,2),round(g[1],2),round(d,2)))
for i in range(1,len(W)): W[i][1]=max(W[i][1],W[i-1][1]+.06)
print('espeak',round(len(ref)/SR,1),'rec',round(len(rec)/SR,1),'слов',len(W),'без метки',miss)
for x in bad: print('⚠' if abs(x[4])>.35 else ' ',*x)
k=0;o=[]
for p in P:
    c_=len([w for w in p.split() if re.search(r'\w',w)]); o.append(dict(t0=W[k][1],words=W[k:k+c_])); k+=c_
json.dump(dict(par=o,gaps=G,dur=len(rec)/SR),open('audio/words.json','w'),ensure_ascii=False)
for i,p in enumerate(o,1): print(i,round(p['t0'],2),' '.join(f'{w}@{t:.1f}' for w,t in p['words']))
