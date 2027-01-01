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
def arp(b,e,ch,st,g):
    k=0;x=b
    while x<e-.05:c=ch[int((x-b)/(st*8))%len(ch)];add(mus,pluck(n(c[[0,1,2,3,2,1,2,1][k%8]%len(c)])),x,g);x+=st;k+=1
def puls(b,e,m,st,g):
    x=b
    while x<e-.05:add(mus,tone(n(m),.30,.006,8,(1,.5,.25)),x,g);x+=st
def pd(c,b,e,g):add(mus,pad([n(m) for m in c],e-b+.8),b,g)
MI=[[57,60,64,69],[53,57,60,65],[55,58,62,67],[52,56,59,64]];UP=[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]]
def tick(a,b,st,g):
    k=0;x=a
    while x<b:add(mus,pluck(n((57,64)[k%2])),x,g);x+=st;k+=1
puls(.05,4.9,45,.5,.34);pd([45,52,60],0,5,.34)
pd([45,52,57],5.1,9.9,.30);arp(5.2,9.8,[MI[0],MI[1]],.48,.08);pd([41,48,57],9.9,14,.28);arp(10.0,13.9,[MI[1],MI[2]],.40,.09)
puls(14.0,21.3,45,.44,.40);pd([45,51,57],14.0,21.3,.30);puls(21.4,30.1,43,.5,.34);pd([43,50,58],21.4,26,.32);pd([41,48,56],26,30.1,.34);tick(23.7,26.0,.5,.10)
pd([45,52],30.2,33.3,.24);arp(30.3,33.2,[MI[0]],.48,.07);tick(33.4,37.4,.34,.12);pd([45,52,57],33.4,37.4,.32);puls(36.1,37.4,45,.34,.34)
pd([41,48,57],37.5,40.6,.30);puls(37.6,40.6,41,.6,.28);pd([45,52],40.7,45.6,.30);tick(40.8,45.5,.5,.10)
pd([48,55,64],45.7,49,.34);arp(45.8,48.9,[UP[0],UP[1]],.34,.11);pd([53,60,69],49.0,52,.36);arp(49.0,51.8,[UP[3],UP[0]],.30,.12);pd([45,52,57],51.9,53.5,.28);pd([48,55,64],53.5,57.4,.38);arp(53.6,56.8,[UP[0],UP[1],UP[2],UP[0]],.30,.13)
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
def shot(g=1):
    q=np.arange(int(1.6*sr))/sr;x=noise(len(q));return g*(bp(x,500,7000)*np.exp(-q*55)*1.6+lp(x,700)*np.exp(-q*14)*1.8+np.sin(2*np.pi*(62-14*q)*q)*np.exp(-q*9)*.8+bp(noise(len(q)),200,1400)*np.exp(-q*3.2)*.16)
def drip(f=1150):q=np.arange(int(.35*sr))/sr;return np.sin(2*np.pi*(f*q+900*q*q))*np.exp(-q*22)+.45*np.sin(2*np.pi*(f*1.9*q+1500*q*q))*np.exp(-q*34)
def crick(d):q=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*4100*q)*(np.sin(2*np.pi*26*q)>.2)*(np.sin(2*np.pi*1.1*q)>.35)
def sea(d):q=np.arange(int(d*sr))/sr;return bp(nz(d),150,1500)*(.45+.55*np.sin(2*np.pi*.33*q-1)**2)
def creak():q=np.arange(int(.4*sr))/sr;return np.sin(2*np.pi*(170+60*q)*q+2*np.sin(2*np.pi*23*q))*np.hanning(len(q))
def soft():x=nz(.2);q=np.arange(len(x))/sr;return lp(x,420)*np.exp(-q*24)*2
def jet(d,lo=70,g=.5):
    q=np.arange(int(d*sr))/sr;return lp(nz(d),420,1)*1.5+g*bp(nz(d),1500,3600)*.5+.10*sum(np.sin(2*np.pi*lo*k*q) for k in(1,2,3))
def spool(d,f0,f1,nl=.6):
    q=np.arange(int(d*sr))/sr;f=f0+(f1-f0)*(1-np.exp(-q*3/d));p=2*np.pi*np.cumsum(f)/sr;return np.sin(p)+.45*np.sin(2.01*p)+nl*bp(nz(d),200,1400)
def spark(d):x=nz(d);r=np.repeat(R.random(int(d*40)+1)>.55,sr//40)[:len(x)];return bp(x,2200,9000)*r
def rumble(d):x=nz(d);q=np.arange(len(x))/sr;return lp(x,110,2)*(.7+.3*np.sin(2*np.pi*1.7*q))
def chime():return tone(740,1.1,.005,3,(1,.2,.1))+np.pad(tone(587,.8,.005,3,(1,.2,.1)),(int(.3*sr),0))[:int(1.1*sr)]
def pop():x=nz(.5);q=np.arange(len(x))/sr;return lp(x,300)*np.exp(-q*12)*3+bp(x,500,2500)*np.exp(-q*25)
def screech():x=nz(.5);q=np.arange(len(x))/sr;return (bp(x,1200,3200)*.7+.5*np.sin(2*np.pi*(1250-300*q)*q))*np.exp(-q*7)*np.minimum(1,q/.02)
def siren(d,lo=420,hi=780,p=1.1):
    q=np.arange(int(d*sr))/sr;f=lo+(hi-lo)*(.5-.5*np.cos(2*np.pi*q/p));ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)+.35*np.sin(2*ph)+.15*np.sin(3*ph)
def buzz():q=np.arange(int(.30*sr))/sr;return (np.sin(2*np.pi*196*q)+.6*np.sin(2*np.pi*392*q)+.3*np.sin(2*np.pi*588*q))*np.minimum(1,q*200)*np.minimum(1,(.30-q)*25)
def ring(x):[add(fx,clink(1100+k*300),x+.03*k,.05) for k in range(3)]
for a_,b_,g in((0,5.05,.010),(9.9,12.45,.010),(14.0,47.2,.008),(51.9,57.4,.008)):lay(hum(b_-a_),a_,g,.2,.3)
lay(siren(3.3),0,.040,.05,.3);lay(siren(1.5,420,780,.9),14.0,.085,.05,.25);lay(siren(6.0),15.5,.026,.2,.4);lay(siren(4.4),21.5,.016,.2,.5)
add(fx,buzz(),1.2,.16);add(fx,hit(),.02,.30)
lay(wind(2.5),5.05,.014,.2,.3);lay(hum(2.4),7.5,.012,.2,.2);[add(fx,step(),x,.10) for x in np.arange(7.6,9.8,.42)];add(fx,creak(),9.2,.05)
for x in(10.5,10.9,11.3,11.5,12.0):add(fx,click(),x,.12)
for x in(12.6,13.1,13.6):add(fx,beep(1180),x,.04)
add(fx,hit(),15.5,.45);add(fx,buzz(),16.95,.28)
for i,x in enumerate((18.12,19.18,19.90,20.74)):add(fx,buzz(),x,.28);add(fx,hit(),x,.22)
add(fx,hit(),21.45,.45);[add(fx,click(),x,.30) for x in np.arange(23.75,26.0,.5)]
add(fx,whoosh(.6),28.0,.10);add(fx,whoosh(.6),28.7,.08);[add(fx,rumble(1.1),x,.05) for x in(28.9,29.3)]
add(fx,chime(),31.0,.12);[add(fx,beep(880),32.0+.17*i,.05) for i in range(5)]
[add(fx,beep(700+20*i),36.15+.05*i,.03) for i in range(13)];add(fx,hit(),36.2,.3)
add(fx,clink(700),37.68,.16);add(fx,click(),37.72,.3);[add(fx,click(),x,.25) for x in np.arange(40.7,44.3,.5)]
[add(fx,beep(980),x,.05) for x in(44.45,45.3)];lay(hum(1.2),44.4,.010,.1,.1);add(fx,whoosh(.7),46.0,.06);add(fx,whoosh(.8),47.3,.07);[add(fx,chime(),x,.07) for x in(49.6,50.1,50.6)];add(fx,chime(),45.75,.10)
add(fx,buzz(),51.95,.12);[add(fx,pop(),53.9+.24*i,.14) for i in range(5)];add(fx,chime(),55.2,.12)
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
