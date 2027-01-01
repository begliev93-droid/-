# из папки ролика: python3 ../sound.py (события — sfx.py). Звук: голос (паузы вставлены только в тишину) + свои синтезированные звуки + тихая подложка → audio/mix.wav
import numpy as np,subprocess,wave
import sys,os,re; sys.path[:0]=[os.getcwd()]
from timing import *
SR=48000; rng=np.random.default_rng(5); n=int(DUR*SR)+SR
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/diktor.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
VL=float(re.findall(r'I:\s+(-[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','audio/diktor.mp3','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1]); voice=np.zeros(n); e=[0]+[int(c*SR) for c in CUTS]+[len(v)]
for i,(a,b) in enumerate(zip(e,e[1:])):
    x=v[a:b].copy(); f=min(480,len(x)//4); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); p=int((HEAD+ADD*i)*SR)+a; voice[p:p+len(x)]+=x
voice*=10**((-19-VL)/20)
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
def wind(d): x=rng.normal(size=int(d*SR)); m=.6+.4*np.sin(2*np.pi*.23*T(d)+1); return band(x,120,700)*m*env(d,.6,.8)
def jet(d): x=rng.normal(size=int(d*SR)); t=T(d); return (band(x,80,900)+.12*np.sin(2*np.pi*310*t)*(.8+.2*np.sin(2*np.pi*3*t)))*env(d,.5,.7)
def engine(d,f0=52,f1=74): t=T(d); p=2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)); return (sum(np.sin(p*k)/k for k in(1,2,3,4,6))*.4+.25*band(rng.normal(size=len(t)),150,900))*env(d,.3,.5)
def rainy(d):
    y=band(rng.normal(size=int(d*SR)),1500,8000)*.45
    for t in np.arange(0,d-.1,.045): k=T(.03); p=int(rng.uniform(0,d-.05)*SR); z=np.sin(2*np.pi*rng.uniform(1800,4200)*k)*np.exp(-k*220)*rng.uniform(.2,.8); y[p:p+len(z)]+=z
    return y*env(d,.5,.6)
def creak(d=.7): t=T(d); f=170+60*np.sin(2*np.pi*1.3*t); ph=2*np.pi*np.cumsum(f)/SR; return band(np.sign(np.sin(ph))*(.5+.5*rng.random(len(t))),250,2400)*env(d,.08,.25)
def crackle(d=.5): # трещина
    y=np.zeros(int(d*SR)+SR//4)
    for _ in range(int(d*40)): p=int(rng.random()**1.5*d*SR); k=T(.02); y[p:p+len(k)]+=rng.normal(size=len(k))*np.exp(-k*260)*rng.uniform(.3,1)
    return band(y,700,7000)
def crumble(d=1.2):
    y=np.zeros(int(d*SR)+SR//2)
    for _ in range(int(d*26)): p=int(rng.random()*d*SR); k=T(.07); y[p:p+len(k)]+=(rng.normal(size=len(k))*.6+np.sin(2*np.pi*rng.uniform(160,500)*k))*np.exp(-k*70)*rng.uniform(.2,1)
    return band(y,140,3500)
def ding(f=880): t=T(.9); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*5)
def brushy(d): x=rng.normal(size=int(d*SR)); return band(x,1500,6500)*np.abs(np.sin(2*np.pi*1.05*T(d)))**1.5*env(d,.05,.1)
exec(open('sfx.py').read())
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
raw=os.path.abspath('audio/raw.wav')
with wave.open(raw,'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix*.9,-1,1)*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','audio/mix.wav'],check=True); os.remove(raw)
