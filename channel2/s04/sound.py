"""Свои звуки и музыка (numpy) + голос → mix.wav. Без чужих прав."""
import json,wave,numpy as np,subprocess
sr=44100;J=json.load(open('timing.json'));T={l['id']:l for l in json.load(open('timing.json'))['lines']};N=int((J['total'])*sr);R=np.random.default_rng(3);t=np.arange(N)/sr
def noise(n):return R.standard_normal(n)
def lp(x,f,k=1):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(F/(1+(q/f)**(2*k)),len(x))
def bp(x,a,b):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(F*(1/(1+(q/b)**4))*(1-1/(1+(q/a)**4)),len(x))
mus=np.zeros(N);fx=np.zeros(N)
def add(b,x,at,g):
    i=int(at*sr);x=x[:max(0,N-i)]
    if i>=0:b[i:i+len(x)]+=g*x
def tone(f,d,a=.01,rel=1.,h=(1,.35,.12,.05)):
    q=np.arange(int(d*sr))/sr;return sum(w*np.sin(2*np.pi*f*(k+1)*q) for k,w in enumerate(h))*np.minimum(1,q/a)*np.exp(-q*rel)*np.minimum(1,(d-q)/.05)
def pluck(f):return tone(f,1.6,.004,3.2,(1,.5,.3,.12,.06))
def pad(fs,d):
    q=np.arange(int(d*sr))/sr;e=np.minimum(1,q/1.0)*np.minimum(1,(d-q)/1.0);return sum(np.sin(2*np.pi*f*q+.3*np.sin(2*np.pi*.23*q+i))+.4*np.sin(2*np.pi*f*1.004*q) for i,f in enumerate(fs))*e/len(fs)
n=lambda m:440*2**((m-69)/12)
s=lambda i:T[i]['start']
# музыка: таинственный «космический» пульс → тревога → тишина → светлая тема с фломастером
def arp(b,e,ch,st,g):
    k=0;x=b
    while x<e-.05:c=ch[int((x-b)/(st*8))%len(ch)];add(mus,pluck(n(c[[0,1,2,3,2,1,2,1][k%8]%len(c)])),x,g);x+=st;k+=1
def puls(b,e,m,st,g):
    x=b
    while x<e-.05:add(mus,tone(n(m),.30,.006,8,(1,.5,.25)),x,g);x+=st
def pd(c,b,e,g):add(mus,pad([n(m) for m in c],e-b+.8),b,g)
pd([40,47,55],0,4.8,.45);puls(.1,4.7,40,.50,.28)
CH=[[60,64,67,71],[57,60,64,69],[65,69,72,76],[67,71,74,79]]
for k in range(5):pd(CH[k%4][:3],4.9+2.3*k,7.2+2.3*k,.30)
arp(4.9,16.3,CH,.2875,.12)
pd([40,47,52],16.5,22.4,.35);puls(16.6,22.4,40,.60,.22);pd([39,46,51],22.5,27.4,.5);puls(22.6,27.3,39,.38,.38);pd([40,47,55],27.4,30.6,.30)
for k,c in enumerate(([45,52,60],[43,50,58])):pd(c,30.6+1.3*k,31.9+1.3*k,.32)
for x in np.arange(30.7,33.1,.5):add(mus,pluck(n(69)),x,.07)
pd([40,46,52],34.1,40.8,.38);puls(34.3,40.7,40,.55,.25)
arp(41.1,46.0,[CH[0],CH[2]],.30,.11);pd(CH[0][:3],41.0,43.4,.25);pd(CH[2][:3],43.4,46.0,.25)
puls(46.05,48.7,43,.32,.28);pd([43,50,59],46.05,48.8,.35)
for k in range(5):pd(CH[(k+2)%4][:3],49.7+2.1*k,51.8+2.1*k,.36)
arp(49.7,59.9,[CH[2],CH[3],CH[0],CH[1]],.2625,.15);pd(CH[3][:3],60.1,61.7,.3);[add(mus,pluck(n(m)),61.8+.05*i,.2) for i,m in enumerate((60,67,72,76))]
# звуки
def whoosh(d=.45):q=np.linspace(0,1,int(d*sr));return bp(noise(len(q)),300,3500)*np.sin(np.pi*q)**2*3
def hit():return tone(55,.9,.003,6,(1,.4,.2))+.3*lp(noise(int(.9*sr)),500)*np.exp(-np.arange(int(.9*sr))/sr*22)
def tick(f=2600):q=np.arange(int(.05*sr))/sr;return np.sin(2*np.pi*f*q)*np.exp(-q*130)+.4*noise(len(q))*np.exp(-q*400)
def clink(f=3900):q=np.arange(int(.5*sr))/sr;return sum(np.sin(2*np.pi*f*m*q)*np.exp(-q*(11+4*m))/m for m in(1,1.51,2.27))
def env(x,a,r):
    q=np.arange(len(x))/sr;return x*np.minimum(1,q/a)*np.minimum(1,np.maximum(0,(len(x)/sr-q))/r)
def nz(d):return noise(int(d*sr))
def wind(d):x=nz(d);q=np.arange(len(x))/sr;return bp(x,180,1100)*(.7+.3*np.sin(2*np.pi*.9*q)+.15*np.sin(2*np.pi*2.3*q))
def engine(d,f=92):q=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*k*q+.5*np.sin(2*np.pi*3.1*q))/k for k in(1,2,3,4))*(.75+.25*np.sin(2*np.pi*13*q))*.25+.25*lp(nz(d),300)
def thunder(d=2.4):x=nz(d);q=np.arange(len(x))/sr;return lp(x,160,2)*np.exp(-q*1.5)*4+bp(x,300,3500)*np.exp(-q*12)*.9
def step():x=nz(.16);q=np.arange(len(x))/sr;return bp(x,200,1500)*np.exp(-q*30)
def splash():x=nz(.35);q=np.arange(len(x))/sr;return bp(x,400,2600)*np.exp(-q*11)*np.minimum(1,q/.02)
def norm(x):return x/(np.sqrt(np.mean(x**2))+1e-9)
def lay(x,at,g,a=.25,r=.3):add(fx,env(norm(x),a,r),at,g)
def beep(f=2475,d=.18):q=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*f*q)*np.minimum(1,q/.005)*np.minimum(1,(d-q)/.01)
def hum(d):q=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*60*q)+.5*np.sin(2*np.pi*120*q)+.25*lp(nz(d),500)*3
def click():x=nz(.05);q=np.arange(len(x))/sr;return bp(x,900,6000)*np.exp(-q*160)*1.5+np.sin(2*np.pi*210*q)*np.exp(-q*70)
def zap():x=nz(.5);q=np.arange(len(x))/sr;return bp(x,1500,9000)*(np.sin(2*np.pi*50*q)>0)*np.exp(-q*3)
def paper():return bp(nz(.25),2000,7000)*np.hanning(int(.25*sr))
for a_,b_ in((1.94,4.85),(13.72,30.6),(34.06,50.6),(61.7,63.2)):lay(hum(b_-a_),a_,.010,.15,.2)
for x in(2.25,2.95):add(fx,click(),x,.18)
add(fx,beep(),5.0,.05);lay(engine(2.3,60),4.9,.012)
for x in(7.6,8.9,10.2):add(fx,step(),x,.18)
add(fx,step(),11.35,.45);add(fx,hit(),11.35,.18)
for x in(12.5,13.1):add(fx,clink(700),x,.06)
for x in(14.2,15.1,15.9):add(fx,bp(nz(.2),200,1500)*np.hanning(int(.2*sr)),x,.25)
add(fx,clink(2600),18.5,.12);add(fx,hit(),21.65,.35);add(fx,hit(),24.4,.35);lay(wind(1.6),27.45,.012)
add(fx,beep(2525),29.1,.07);add(fx,beep(2475),30.45,.07)
for x in(30.9,31.5,32.2,32.7):add(fx,paper(),x,.14)
for x in np.arange(30.7,33.0,.11):add(fx,tick(1800+300*np.sin(x*40)),x,.07)
for x in(37.5,37.75,38.0):add(fx,step(),x,.16)
add(fx,zap(),39.66,.20);add(fx,whoosh(.3),39.75,.12);add(fx,clink(1318),41.35,.14);add(fx,paper(),42.5,.15);add(fx,whoosh(.35),43.2,.12);add(fx,clink(1976),43.6,.11)
add(fx,click(),47.25,.18);add(fx,click(),48.78,.55);add(fx,clink(1568),48.86,.20);add(fx,clink(2093),49.0,.16)
q=noise(int(2.9*sr));lay(lp(q,420)+.3*bp(q,400,1800),50.7,.085,.08,1.2);add(fx,hit(),50.72,.45)
add(fx,clink(1760),54.3,.09);add(fx,clink(2349),55.4,.09)
for x in(58.15,58.35):add(fx,hit(),x,.35);add(fx,click(),x,.35)
for i in range(16):add(fx,clink(2600+140*(i*7%11)),58.5+.09*i,.05)
add(fx,clink(2093),60.2,.10);add(fx,clink(3136),61.85,.11)
a=np.frombuffer(wave.open('voice.wav').readframes(10**9),'<i2')/32768;vs=wave.open('voice.wav').getframerate()
v=np.interp(t,np.arange(len(a))/vs,a);env=lp(np.abs(v),3);env=np.clip(env/np.percentile(env,80),0,1);duck=1-.62*env
rms=lambda x:np.sqrt(np.mean(x**2));V=rms(v[np.abs(v)>.02]);mus*=V*10**(-18/20)/rms(mus);fx*=.30
print('voice/music dB',20*np.log10(V/rms(mus*duck)),'fx peak',np.abs(fx).max())
fade=np.minimum(1,(J['total']-t)/.5);y=v+(mus*duck+fx)*fade;y/=np.abs(y).max()*1.05
w=wave.open('mix_raw.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
import re
def loud(f,af):return float(re.search(r'Input Integrated:\s+(-?[\d.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',af+'loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr).group(1))
H='highpass=f=60,acompressor=threshold=0.18:ratio=2.5:attack=8:release=140,';g=-14-loud('mix_raw.wav',H)
for _ in range(3):
    af=H+f'volume={g:.2f}dB,alimiter=limit=0.82:level=false:attack=4:release=60,';l=loud('mix_raw.wav',af);g+=-14-l
print('LUFS',l);subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af',af.rstrip(','),'-ar','48000','-ac','2','mix.wav'],check=True);__import__('os').remove('mix_raw.wav')
