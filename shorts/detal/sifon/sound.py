# Звук: голос (паузы вставлены только в тишину) + свои синтезированные звуки + тихая подложка → audio/mix.wav
import numpy as np,subprocess,wave
from timing import *
SR=48000; rng=np.random.default_rng(5); n=int(DUR*SR)+SR
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/diktor.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
voice=np.zeros(n); e=[0]+[int(c*SR) for c in CUTS]+[len(v)]
for i,(a,b) in enumerate(zip(e,e[1:])):
    x=v[a:b].copy(); f=min(480,len(x)//4); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); p=int((HEAD+ADD*i)*SR)+a; voice[p:p+len(x)]+=x
voice*=10**((-19-(-23.5))/20)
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
def stream(d): x=rng.normal(size=int(d*SR)); m=.75+.25*np.interp(T(d),np.linspace(0,d,int(d*18)+2),rng.random(int(d*18)+2)); return band(x,500,5200)*m*env(d,.12,.3)
def gurgle(d):
    y=np.zeros(int(d*SR)+SR)
    for t in np.arange(0,d,.09): f=rng.uniform(170,420); k=T(.13); b_=np.sin(2*np.pi*(f*k+f*1.6*k*k))*np.exp(-k*22); p=int((t+rng.uniform(0,.05))*SR); y[p:p+len(b_)]+=b_*rng.uniform(.4,1)
    return y/np.abs(y).max()
def hiss(d): x=rng.normal(size=int(d*SR)); return band(x,900,3800)*env(d,.5,.6)
def squeak(): t=T(.22); return np.sin(2*np.pi*(620*t+500*t*t))*env(.22,.03,.08)*.6
put(.3,whoosh(.6),.07); put(o(2.1),whoosh(.5),.05); put(o(5.2),plip(520),.12); put(o(6.6),plip(700),.08)
put(o(11.3),whoosh(.5),.09); put(o(12.1),plip(620),.07); put(o(13.56),whoosh(.7),.09); put(o(20.06),whoosh(.4),.07); put(o(21.82),whoosh(.4),.07)
put(o(24.2),squeak(),.06); put(o(24.35),stream(4.4),.16); put(o(28.4),squeak(),.05); put(o(28.9),gurgle(.9),.10)
for t in (29.9,30.4,30.9): put(o(t),plip(rng.uniform(800,1200)),.07)
put(o(31.9),plip(480),.11); put(o(34.7),thud(140),.13)
put(o(37.0),gurgle(4.0),.07); put(o(41.5),rise(1.9),.05); put(o(43.0),hiss(5.5),.05); put(o(47.0),whoosh(.4),.05); put(o(47.7),whoosh(.4),.05); put(o(48.4),whoosh(.4),.05)
put(o(49.94),hiss(2.4),.035); put(o(52.2),thud(110),.16); put(o(54.2),plip(900),.07); put(o(56.2),thud(150),.14)
put(o(57.3),gurgle(1.6),.04); put(o(59.9),stream(4.5),.15); put(o(62.4),gurgle(2.6),.06); put(o(65.0),plip(600),.09)
for i in range(10): put(o(66.5)+i*.5,plip(1500),.022)
put(o(70.9),hiss(1.6),.05); put(o(72.5),thud(90),.08); put(o(73.3),thud(70),.18); put(o(73.9),hiss(3.6),.045)
put(o(77.8),squeak(),.06); put(o(77.95),stream(2.8),.16); put(o(78.5),gurgle(1.6),.06); put(o(80.3),plip(560),.11)
put(o(82.2),gurgle(1.0),.13); put(o(83.0),pour(4.0),.24); put(o(83.2),gurgle(3.6),.11); put(o(87.3),whoosh(.4),.07)
put(o(88.92),whoosh(.6),.08); put(o(89.3),hiss(1.7),.035); put(o(91.3),plip(700),.08); put(o(95.3),plip(620),.12); put(o(95.3)+.13,plip(930),.12)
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
with wave.open('/tmp/claude-0/s/184456966886/scratchpad/raw.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix*.9,-1,1)*32767).astype('<i2').tobytes())
