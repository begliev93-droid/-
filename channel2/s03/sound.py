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
# музыка: тревожный пульс → тишина леса → с ручьём появляется светлая тема и растёт
def arp(b,e,ch,st,g):
    k=0;x=b
    while x<e-.05:c=ch[int((x-b)/(st*8))%len(ch)];add(mus,pluck(n(c[[0,1,2,3,2,1,2,1][k%8]%len(c)])),x,g);x+=st;k+=1
def puls(b,e,m,st,g):
    x=b
    while x<e-.05:add(mus,tone(n(m),.30,.006,8,(1,.5,.25)),x,g);x+=st
def pd(c,b,e,g):add(mus,pad([n(m) for m in c],e-b+.8),b,g)
pd([38,45,53],0,5.3,.55);puls(.1,5.3,38,.40,.35)
for k,c in enumerate(([53,60,65,69],[58,65,70,74],[60,64,67,72])):pd(c[:3],5.5+2.5*k,8.0+2.5*k,.30)
arp(5.5,13.0,[[65,69,72,77],[70,74,77,82],[67,72,76,79]],.3125,.13)
pd([38,45,51],13.0,15.0,.6);puls(13.1,14.85,38,.30,.45);pd([37,44,50],15.7,18.1,.45)
pd([45,52,57],18.2,24.2,.28);pd([41,48,57],24.2,29.6,.28);pd([43,50,58],29.6,32.2,.25)
CH=[[60,64,67,72],[57,64,69,72],[65,69,72,77],[67,71,74,79]]
arp(34.4,36.5,CH[:1],.26,.10)
for k in range(4):pd(CH[k][:3],36.5+2.3*k,38.8+2.3*k,.30)
arp(36.5,45.5,CH,.2875,.14)
pd([45,52,60],45.6,50.7,.30);arp(45.6,50.7,[[57,60,64,69],[53,57,60,65]],.32,.09);pd([38,45,53],50.7,52.0,.30)
for k in range(3):pd(CH[(k+2)%4][:3],53.2+1.6*k,54.8+1.6*k,.34)
arp(53.7,58.0,[CH[2],CH[3]],.27,.14);pd([45,52,57],58.0,59.6,.28)
for k in range(3):pd([CH[2],CH[3],CH[0]][k][:3],59.6+1.7*k,61.3+1.7*k,.34)
arp(59.6,64.6,[CH[2],CH[3]],.27,.14);[add(mus,pluck(n(m)),64.6+.05*i,.2) for i,m in enumerate((60,67,72,76))]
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
def brook(d):
    o=bp(nz(d),500,2600)*.30;q=np.arange(int(.09*sr))/sr
    for _ in range(int(d*17)):
        f=R.uniform(420,1300);i=int(R.uniform(0,max(.01,d-.1))*sr);b=np.sin(2*np.pi*(f*q+f*1.8*q*q))*np.exp(-q*42)*np.minimum(1,q/.004)*R.uniform(.15,.6);o[i:i+len(b)]+=b[:len(o)-i]
    return o
def forest(d):
    o=.10*bp(nz(d),2500,5200);q=np.arange(len(o))/sr;o+=.05*np.sin(2*np.pi*4300*q)*np.maximum(0,np.sin(2*np.pi*11*q))*(.5+.5*np.sin(2*np.pi*.5*q))
    for _ in range(int(d*.9)):
        f=R.uniform(1700,2900);at=R.uniform(0,d-.5);m=R.integers(2,4)
        for j in range(m):
            z=np.arange(int(.11*sr))/sr;b=np.sin(2*np.pi*(f*z+R.uniform(-2500,2500)*z*z))*np.sin(np.pi*z/.11)*.16;i=int((at+.14*j)*sr);o[i:i+len(b)]+=b[:len(o)-i]
    return o
def thunder(d=2.4):x=nz(d);q=np.arange(len(x))/sr;return lp(x,160,2)*np.exp(-q*1.5)*4+bp(x,300,3500)*np.exp(-q*12)*.9
def step():x=nz(.16);q=np.arange(len(x))/sr;return bp(x,200,1500)*np.exp(-q*30)
def splash():x=nz(.35);q=np.arange(len(x))/sr;return bp(x,400,2600)*np.exp(-q*11)*np.minimum(1,q/.02)
def norm(x):return x/(np.sqrt(np.mean(x**2))+1e-9)
def lay(x,at,g,a=.25,r=.3):add(fx,env(norm(x),a,r),at,g)
lay(wind(5.4),0,.075,.02,.15);lay(engine(2.95),5.45,.030);lay(engine(4.7,80),8.3,.012);lay(engine(1.9,88),13.0,.035);lay(wind(1.9),13.0,.035)
add(fx,thunder(),14.86,.42);add(fx,thunder(1.8),15.15,.25);add(fx,hit(),15.72,.6);lay(wind(2.3),15.7,.07,.05,.25)
lay(forest(18.5),18.1,.016,.8,.4);lay(engine(3.7,100),25.9,.020,.6,.9)
for x in(21.7,22.3,22.9):add(fx,step(),x,.35)
for x in(29.9,30.3,30.9):add(fx,bp(nz(.18),2500,7000)*np.hanning(int(.18*sr)),x,.10)
lay(brook(2.5),32.0,.007,1.2,.1);lay(brook(8.2),34.36,.030,.3,.4);add(fx,clink(1568),34.4,.10)
lay(brook(6.5),45.5,.026,.2,.4);lay(forest(12.5),45.5,.012,.4,.4)
for x in np.arange(45.8,49.1,.60):add(fx,splash(),x,.20)
for x in(51.0,51.75):add(fx,splash(),x,.16)
add(fx,bp(nz(.3),2500,7000)*np.hanning(int(.3*sr)),49.7,.12);lay(brook(6.0),51.9,.014,.3,.4);add(fx,clink(1318),54.0,.10);add(fx,clink(1568),54.68,.10)
for x in(56.15,56.4,56.65,56.9,56.28,56.55):add(fx,step(),x,.32)
lay(engine(1.7,100),57.95,.020,.1,1.2);lay(brook(6.3),59.6,.028,.2,.8);add(fx,clink(2093),62.9,.10);add(fx,clink(3136),64.5,.11)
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
