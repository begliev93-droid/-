# Звук: голос (паузы вставлены только в тишину) + свои синтезированные звуки + тихая подложка → audio/mix.wav
import numpy as np,subprocess,wave
from timing import *
SR=48000; rng=np.random.default_rng(5); n=int(DUR*SR)+SR
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/diktor.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
voice=np.zeros(n); e=[0]+[int(c*SR) for c in CUTS]+[len(v)]
for i,(a,b) in enumerate(zip(e,e[1:])):
    x=v[a:b].copy(); f=min(480,len(x)//4); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); p=int((HEAD+ADD*i)*SR)+a; voice[p:p+len(x)]+=x
voice*=10**((-19-(-24.2))/20)
fx=np.zeros(n)
def put(t,x,g): p=int(t*SR); x=x[:max(0,n-p)]; fx[p:p+len(x)]+=x*g
def band(x,lo,hi): F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); y=np.fft.irfft(F,len(x)); return y/(np.abs(y).max()+1e-9)
T=lambda d: np.arange(int(d*SR))/SR
def env(d,a=.05,r=.2): t=T(d); return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
def rustle(d): # шорох плёнки
    x=rng.normal(size=int(d*SR)); m=np.interp(T(d),np.linspace(0,d,int(d*14)+2),rng.random(int(d*14)+2)**2.5); return band(x,1800,7500)*m*env(d)
def pour(d): x=rng.normal(size=int(d*SR)); m=.6+.4*np.interp(T(d),np.linspace(0,d,int(d*9)+2),rng.random(int(d*9)+2)); return band(x,90,900)*m*env(d,.3,.4)
def plip(f=900): t=T(.16); return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*32)
def thud(f=75): t=T(.35); return np.sin(2*np.pi*f*t*(1+.5*np.exp(-t*30)))*np.exp(-t*14)+.25*band(rng.normal(size=len(t)),200,1500)*np.exp(-t*40)
def whoosh(d=.5): x=rng.normal(size=int(d*SR)); return band(x,300,2200)*np.sin(np.pi*T(d)/d)**2
def tape(d): x=rng.normal(size=int(d*SR)); t=T(d); return band(x,1200,5200)*(.5+.5*np.sign(np.sin(2*np.pi*85*t)))*env(d,.03,.05)
def rise(d): t=T(d); return np.sin(2*np.pi*(130*t+55*t*t/d))*env(d,.4,.4)+.3*np.sin(2*np.pi*(260*t+110*t*t/d))*env(d,.4,.4)
def knock(): t=T(.12); return (np.sin(2*np.pi*210*t)+.5*np.sin(2*np.pi*480*t))*np.exp(-t*45)
put(.05,rustle(4.6),.20); put(o(4.7),rustle(1.5),.14); put(o(8.5),rustle(3.1),.13); put(o(11.6),pour(3.0),.30)
put(o(13.9)+.5,thud(),.35); put(o(15)+.45,thud(110),.22); put(o(15)+.5,thud(120),.16); put(o(20.1),rustle(1.0),.2); put(o(22.1),whoosh(1.2),.10)
for t in np.arange(28.4,32.2,.3): put(o(t),plip(rng.uniform(700,1300)),.05)
for t in np.arange(32.6,40.2,.42): put(o(t)+rng.uniform(0,.15),plip(rng.uniform(500,900)),.06)
put(o(37.9),band(rng.normal(size=SR),400,2500)*np.exp(-T(1)*4)*rng.random(SR)**3,.18)
for i in range(4): put(o(40.6)+i*.33,plip(1000+90*i),.07)
put(o(44.3),whoosh(1.5),.08); put(o(58.4),whoosh(1.2),.09); put(o(51.7),rise(2.9),.045); put(o(55.1),rise(3),.04)
put(o(60.3),thud(95),.16)
for t in np.arange(61.9,63.7,.34): put(o(t),plip(rng.uniform(800,1200)),.10)
put(o(66.2),rise(1.4),.06); put(o(69.7),rise(1.3),.05); put(o(71.1),thud(140),.18); put(o(73.2),rise(1.6),.045)
put(o(76.8),rustle(1.3),.2); put(o(78.55),tape(1.7),.11)
for i in range(4): put(o(83.5)+i*.475,tape(.42),.09)
put(o(85.3),whoosh(1.5),.08)
for t in np.arange(87,89.6,.26): put(o(t),plip(rng.uniform(900,1500)),.05)
put(o(90.3),rise(1.2),.05); put(o(92),rustle(2.6),.11); put(o(97.3),plip(620),.12); put(o(97.3)+.13,plip(930),.12)
# подложка: мягкие щипки, свой мотив
bed=np.zeros(n); beat=60/84; ch=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]
for b in range(int(DUR/beat)+1):
    c=ch[(b//4)%4]
    for k,m in enumerate((c[b%4],c[(b+2)%4]+12) if b%2==0 else (c[b%4],)):
        f=440*2**((m-69)/12); t=T(1.6); x=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*5))*np.exp(-t*3.2)*np.clip(t/.008,0,1); p=int((b+.5*k)*beat*SR); x=x[:max(0,n-p)]; bed[p:p+len(x)]+=x
w=int(.25*SR); cs=np.cumsum(np.pad(np.abs(voice),(w//2+1,w-w//2-1))); cs=np.pad(cs,(0,1),'edge'); pw=(cs[w:w+n]-cs[:n])/w; duck=1/(1+(pw/.012)**1.5)
fade=np.clip((DUR-np.arange(n)/SR)/1.5,0,1)
bedm=bed*(.010+.020*duck); fxm=fx*(.55+.45*duck)*.7; mix=(voice+fxm+bedm)*fade; mix=mix[:int(DUR*SR)]
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); sp=pw>.02
print('голос',round(db(voice[sp]),1),'эффекты под речью',round(db(fxm[sp]),1),'музыка под речью',round(db(bedm[sp]),1),'музыка в паузах',round(db(bedm[~sp]),1),'пик',round(abs(mix).max(),2))
with wave.open('/tmp/claude-0/s/184456966886/scratchpad/raw.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix*.8,-1,1)*32767).astype('<i2').tobytes())
