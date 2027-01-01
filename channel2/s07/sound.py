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
# лёгкий комичный марш: бас на долю, пиццикато на слабую
def march(b,e,ch,st,g,m=True):
    k=0;x=b
    while x<e-.05:
        c=ch[(k//8)%len(ch)]
        if k%2==0:add(mus,tone(n(c[0]-24+(7 if k%4==2 else 0)),.28,.005,9,(1,.5,.25,.1)),x,g*1.7)
        else:[add(mus,pluck(n(q)),x,g*.55) for q in c[1:3]]
        if m and k%4==0:add(mus,pluck(n(c[(k//4)%3]+12)),x,g*.7)
        x+=st;k+=1
P2=[UP[0],UP[3],UP[1],UP[0]]
pd([48,55,60],0,2.8,.2);march(.1,2.6,[MI[0]],.24,.11);[add(mus,pluck(n(m)),2.9+.09*i,.18) for i,m in enumerate((72,71,70,69))]
march(4.05,11.3,P2,.24,.11);pd([45,52,57],11.4,14,.3);march(11.4,13.9,[MI[0]],.20,.12)
march(14.1,21.3,[UP[0],UP[1],UP[3],UP[1]],.24,.12);pd([45,52,57],21.5,25.8,.34);puls(21.6,25.7,45,.5,.22)
march(28.3,35.9,[MI[0],MI[3],MI[1],MI[3]],.17,.11);pd([43,50,58],36.1,37.7,.28);[add(mus,pluck(n(m)),36.2+.3*i,.16) for i,m in enumerate((62,65,68))]
march(37.8,45.6,P2,.24,.10);march(45.9,48.3,[MI[0],MI[3]],.16,.12);pd([48,55,64],48.5,51.4,.26);march(48.5,51.3,[MI[1],UP[1]],.28,.09)
march(51.55,54.4,[UP[0],UP[3]],.24,.13);[add(mus,pluck(n(m)),54.75+.05*i,.2) for i,m in enumerate((60,67,72,76))]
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
def thud(f=95):q=np.arange(int(.14*sr))/sr;return np.sin(2*np.pi*f*q)*np.exp(-q*38)+.5*bp(nz(.14),300,1800)*np.exp(-q*45)
def run(a,b,g,r=9,):
    x=a
    while x<b:add(fx,thud(80+30*R.random()),x,g*(.6+.5*R.random()));x+=1/r*(.6+.8*R.random())
def boom(f=78):  # низкий «барабанный» голос эму
    q=np.arange(int(.38*sr))/sr;return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*2*f*q)+.2*np.sin(2*np.pi*3*f*q))*np.sin(np.pi*np.minimum(1,q/.38))**1.5
def motor(d,f=38):
    q=np.arange(int(d*sr))/sr;p=2*np.pi*f*q+.6*np.sin(2*np.pi*2.3*q);return sum(np.sin(k*p)/k for k in(1,2,3,4,5))*(.7+.3*np.sign(np.sin(p/2)))+.5*bp(nz(d),200,1500)*(.6+.4*np.sin(p))
def rustle(d):x=nz(d);q=np.arange(len(x))/sr;return bp(x,2200,8000)*(.5+.5*np.sin(2*np.pi*2.6*q)**2)
def crack():x=nz(.22);q=np.arange(len(x))/sr;return bp(x,500,5000)*(np.exp(-q*40)+.6*np.exp(-np.maximum(0,q-.06)*60)*(q>.06))*1.6+np.sin(2*np.pi*190*q)*np.exp(-q*30)
for a_,b_ in((0,11.35),(14.02,29.6),(36.02,45.7),(48.4,56)):lay(wind(b_-a_),a_,.006,.3,.3)
add(fx,thud(),.45,.12);add(fx,thud(),.85,.12);add(fx,boom(),1.55,.16);add(fx,boom(88),3.0,.20)
run(7.0,9.6,.07,10);run(9.65,11.35,.14,34);lay(rumble(1.75),9.62,.030,.15,.2);lay(rustle(1.55),11.38,.020,.1,.15);run(11.4,12.9,.08,9)
add(fx,crack(),13.34,.55);add(fx,crack(),13.46,.35);run(12.95,14.0,.15,16)
lay(motor(1.5),15.78,.050,.1,.35);add(fx,creak(),17.0,.08)
add(fx,click(),18.95,.25);add(fx,click(),19.25,.25);add(fx,clink(1900),20.3,.06);add(fx,clink(2300),20.5,.05)
run(21.5,23.2,.05,18);add(fx,boom(70),22.3,.08);add(fx,click(),24.1,.18)
for x in np.arange(25.90,26.54,.105):add(fx,shot(),x,.42)
add(fx,click(),26.62,.45);add(fx,click(),26.80,.35)
for x in(27.15,27.50,27.84,28.18):add(fx,clink(820),x,.14);add(fx,thud(140),x,.14)
run(28.3,29.6,.16,34);add(fx,clink(900),30.35,.14);lay(motor(1.9,26),29.7,.030,.15,.2);lay(motor(1.45,52),31.7,.055,.1,.1);run(31.7,33.1,.10,14);lay(motor(2.9,46),33.1,.045,.1,.3)
for x in np.arange(33.2,35.9,.21):add(fx,thud(70),x,.18);add(fx,creak(),x+.05,.05);add(fx,clink(1300+400*R.random()),x+.03,.03)
run(37.9,39.4,.10,26);add(fx,boom(74),41.9,.12)
for x in(40.3,40.9,41.5,43.6,44.1,44.7,45.2):add(fx,paper(),x,.035)
add(fx,boom(95),45.95,.24);run(46.9,48.4,.15,26);lay(motor(1.75,34),48.43,.040,.1,.5)
for x in(52.37,52.77,53.17):add(fx,clink(1250),x,.13);add(fx,thud(160),x,.10)
add(fx,boom(82),54.75,.14)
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
