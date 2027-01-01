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
def sw(a,b,ch,st,g):  # лёгкий свинг 40-х: шагающий бас + слабая доля
    k=0;x=a
    while x<b-.05:
        c=ch[(k//4)%len(ch)];add(mus,tone(n(c[k%3]-24+(12 if k%4==3 else 0)),.34,.005,7,(1,.5,.25,.1)),x,g*1.6)
        if k%2:[add(mus,pluck(n(q)),x,g*.5) for q in c[1:]];add(mus,pluck(n(c[0]+12)),x+st*.66,g*.45)
        x+=st;k+=1
S2=[UP[0],UP[2],UP[3],UP[1]]
pd([48,55,60],0,2.5,.26);[add(mus,pluck(n(m)),.1+.26*i,.17) for i,m in enumerate((60,64,67,70,67,64,61,60))];sw(2.6,5.1,[UP[0],UP[1]],.30,.10)
sw(5.3,10.3,S2,.34,.10);pd([45,52,57],10.4,15.2,.28);puls(10.5,15.1,45,.56,.20);sw(15.4,19.0,[MI[0],MI[3]],.34,.09);sw(19.2,23.6,S2,.34,.10)
pd([45,52,57],23.7,25,.26);sw(26.45,28.5,[UP[0],UP[3]],.24,.14);pd([45,51,57],28.6,32.0,.32);puls(29.9,32.0,45,.28,.26)
pd([48,55,64],33.4,37.4,.34);arp(33.5,37.3,[UP[0],UP[1],UP[2]],.30,.11);pd([53,60,69],37.5,41.9,.30);arp(37.6,41.8,[UP[3],UP[1],UP[0]],.28,.12)
sw(42.0,46.1,S2,.34,.11);sw(46.3,48.8,[UP[0],UP[1]],.30,.11);pd([45,52,60],48.9,51.1,.28);sw(51.2,55.9,[UP[0],UP[3],UP[1],UP[0]],.30,.12);[add(mus,pluck(n(m)),55.4+.05*i,.18) for i,m in enumerate((60,64,67,72))]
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
def splat():x=nz(.35);q=np.arange(len(x))/sr;return bp(x,150,1400)*np.exp(-q*14)*1.4+np.sin(2*np.pi*(160-180*q)*q)*np.exp(-q*16)
def squish():x=nz(.22);q=np.arange(len(x))/sr;return bp(x,300,1800)*np.sin(np.pi*np.minimum(1,q/.22))**2*(.6+.4*np.sin(2*np.pi*24*q))
def pp():q=np.arange(int(.06*sr))/sr;f=R.uniform(420,900);return np.sin(2*np.pi*f*q*(1+4*q))*np.exp(-q*70)+.6*bp(nz(.06),1500,6000)*np.exp(-q*120)
def oven(d):q=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*100*q)+.5*np.sin(2*np.pi*200*q)+.25*np.sin(2*np.pi*300*q)+.35*bp(nz(d),200,1200)
for a_,b_ in((5.2,17.4),(23.7,26.5),(29.8,33.3),(37.5,39.2)):lay(hum(b_-a_),a_,.012,.3,.3)
add(fx,squish(),.25,.22);[add(fx,drip(),x,.10) for x in(1.0,1.5,2.0)];lay(oven(2.7),2.48,.014,.15,.15);add(fx,beep(1560),4.75,.07)
for x in(8.9,9.4):add(fx,click(),x,.22)
for x in np.arange(10.6,15.2,.55):add(fx,hum(.4)*np.hanning(int(.4*sr))[:len(hum(.4))],x,.02)
add(fx,squish(),13.2,.20);add(fx,squish(),13.9,.24);add(fx,squish(),14.5,.20);[add(fx,drip(),x,.14) for x in(15.7,16.3,16.9)];add(fx,chime(),18.0,.05)
[add(fx,paper(),x,.045) for x in np.arange(19.3,21.1,.285)];[add(fx,step(),x,.13) for x in np.arange(21.4,23.3,.39)];[add(fx,clink(2600+200*i),22.3+.1*i,.02) for i in range(5)]
add(fx,clink(900),24.2,.14);[add(fx,clink(2400),24.25+.05*i,.03) for i in range(5)]
for x in(.10,.50,.78,.92,1.02,1.1,1.16,1.22,1.26,1.3,1.34,1.38,1.42,1.45):add(fx,pp(),24.96+x,.34)
for i in range(70):add(fx,pp(),26.4+1.95*(i/70)**.9+.02*R.random(),.20*(.5+.5*R.random()))
add(fx,pop(),28.85,.12);j=30.0
while j<32.0:add(fx,clink(1500+300*R.random()),j,.03+.05*(j-30)/2);j+=.075-.02*(j-30)/2
for x in(30.65,31.05,31.4):add(fx,click(),x,.22)
add(fx,splat(),32.08,.75);add(fx,hit(),32.08,.35);add(fx,drip(),32.9,.12);add(fx,chime(),34.3,.15)
lay(oven(2.1),35.4,.016,.2,.2);[add(fx,chime(),x,.03) for x in(36.0,36.5)];add(fx,creak(),38.95,.07);add(fx,clink(520),39.32,.25);add(fx,hit(),39.32,.15)
lay(oven(4.2),39.9,.014,.2,.2);add(fx,chime(),40.1,.10)
for x in np.arange(44.2,46.1,.33):add(fx,creak(),x,.05);add(fx,step(),x+.1,.12)
lay(oven(2.0),46.25,.012,.1,.1);add(fx,beep(1560),47.6,.08);add(fx,beep(1560),47.85,.08);add(fx,squish(),49.4,.24);[add(fx,drip(),x,.12) for x in(50.1,50.6)];add(fx,pop(),51.4,.12);add(fx,pop(),53.35,.10)
[add(fx,paper(),55.1+.16*i,.03) for i in range(3)]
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
