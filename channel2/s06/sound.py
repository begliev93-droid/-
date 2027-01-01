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
# ночь → отказы → тишина → попытки → запуск → мутное стекло → посадка → вулкан
pd([38,45,53],0,6.0,.42);arp(.7,5.8,[MI[0],MI[2]],.36,.08);pd([41,48,57],6.0,10.9,.34);arp(6.0,10.8,MI,.30,.09)
pd([36,43,51],10.95,15.5,.44);puls(11,15.3,36,.55,.28)
pd([45,52],16.5,19.2,.26);pd(MI[0][:3],19.3,22.2,.24);pd([38,45,51],22.2,26,.36);puls(23.8,25.9,38,.6,.2)
puls(26.0,29.3,38,.45,.28);pd([38,45,50],26,29.5,.34);pd([37,44,52],30.4,32.0,.42);puls(30.5,31.8,37,.32,.30)
for k in range(2):pd(UP[k*3][:3],32.1+2.1*k,34.2+2.1*k,.36)
arp(32.1,36.4,[UP[0],UP[3]],.24,.13);pd([38,45,53],37.4,41.8,.36);puls(38.5,41.6,38,.5,.24);pd([37,44,51],41.8,45.0,.36)
for k in range(2):pd(MI[k%4][:3],45.0+2*k,47.0+2*k,.32)
arp(45,49,MI,.30,.10);pd([38,45,53],49,51.3,.36);puls(49.1,51.3,38,.33,.28)
pd(UP[0][:3],51.9,53.5,.40);arp(51.9,53.3,[UP[0]],.22,.15);pd([36,43,50],54.2,57.8,.42);puls(54.3,57.5,36,.55,.24)
for k in range(2):pd(UP[k*3][:3],57.8+1.6*k,59.4+1.6*k,.34)
arp(57.8,59.5,[UP[0]],.26,.13);[add(mus,pluck(n(m)),59.7+.05*i,.2) for i,m in enumerate((60,67,72,76))]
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
# двигатели: есть звук — только пока работают
for a_,b_,g_ in((0,2.95,.050),(5.86,8.35,.050),(33.84,36.45,.050),(38.42,39.8,.046),(51.3,52.1,.06),(55.1,57.66,.050)):lay(jet(b_-a_),a_,g_,.15,.15)
for a_,b_,g_ in((2.9,5.86,.020),(8.32,10.94,.022),(36.42,38.42,.020),(39.8,51.3,.022),(57.66,61,.014)):lay(jet(b_-a_,70,.1),a_,g_,.2,.25)
for a_,b_ in((15.5,19.2),(30.38,31.86)):lay(wind(b_-a_),a_,.024,.3,.3)
for a_,b_ in((19.2,27.92),(27.92,30.38)):lay(wind(b_-a_),a_,.010,.3,.3)
lay(spark(2.6),3.2,.011,.2,.3);lay(spark(2.3),5.95,.011,.1,.2);lay(spark(2.4),55.15,.011,.1,.2)
add(fx,chime(),8.45,.05)
lay(spool(1.5,420,90),11.35,.045,.05,.4);add(fx,pop(),11.32,.35)
for i,x in enumerate((12.98,13.82,14.63)):add(fx,pop(),x,.30);lay(spool(.9,380-30*i,90),x,.034,.03,.4)
add(fx,chime(),22.1,.05);add(fx,click(),19.75,.14)
for x in(26.31,26.71,27.11,27.51):add(fx,click(),x,.34)
for x in(28.06,28.42,28.87):add(fx,pop(),x,.20);lay(spool(.35,120,210),x,.026,.03,.2)
for x in np.arange(26.0,27.9,.333):add(fx,beep(1180,.09),x,.022)
lay(spool(2.0,90,520),31.9,.040,.25,.25);lay(jet(1.5),32.35,.045,.7,.1);add(fx,pop(),32.55,.30)
for i,x in enumerate((34.06,34.76,35.39)):add(fx,pop(),x,.24);lay(spool(1.0,140,430+40*i),x,.028,.05,.4)
lay(bp(nz(3.1),2800,8500),41.8,.016,.3,.4)
for i in range(16):add(fx,bp(nz(.16),2500,8000)*np.hanning(int(.16*sr)),41.95+.17*i,.05)
add(fx,clink(2350),45.6,.05);add(fx,whoosh(.5),46.0,.05)
for x in(51.44,51.52):add(fx,screech(),x,.20)
add(fx,pop(),51.45,.4);add(fx,hit(),53.3,.25);add(fx,thunder(),54.35,.35);lay(rumble(2.2),53.3,.075,.3,.3)
add(fx,clink(3136),59.75,.08)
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
