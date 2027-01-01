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
# музыка: лёгкий «цирковой» марш (бас–аккорд), в 11 замирает, к финалу светлее
C={'I':[48,64,67,72],'IV':[53,65,69,72],'V':[43,62,67,71],'vi':[45,64,69,72],'ii':[50,65,69,74]}
def seg(b,e,pr,st=.30,g=1.):
    k=0;x=b
    while x<e-.05:
        c=C[pr[(k//4)%len(pr)]]
        if k%2==0:add(mus,tone(n(c[0] if k%4==0 else c[0]+7-(12 if c[0]>50 else 0)),.42,.008,5,(1,.5,.25,.1)),x,.50*g)
        else:
            for m in c[1:]:add(mus,pluck(n(m)),x,.085*g)
        if k%4 in(0,3):add(mus,pluck(n(c[1+(k//4+k)%3]+12)),x+.0,.12*g)
        x+=st;k+=1
seg(.2,s('07'),['I','IV','V','I','I','vi','ii','V']);seg(s('07'),s('10'),['vi','ii','vi','V']);seg(s('10'),s('11')-.05,['ii','V'],.30,.8)
add(mus,pad([n(38),n(45),n(53)],s('12')-s('11')+1.2),s('11'),.35)
seg(s('12'),s('14'),['vi','ii']);add(mus,pad([n(45),n(52),n(60)],s('18')-s('14')),s('14'),.30);seg(s('14')+.1,s('16'),['vi','ii'],.42,.6);seg(s('18'),J['total']-.5,['I','IV','V','I','I','IV','V','I'])
# звуки
def whoosh(d=.45):q=np.linspace(0,1,int(d*sr));return bp(noise(len(q)),300,3500)*np.sin(np.pi*q)**2*3
def hit():return tone(55,.9,.003,6,(1,.4,.2))+.3*lp(noise(int(.9*sr)),500)*np.exp(-np.arange(int(.9*sr))/sr*22)
def tick(f=2600):q=np.arange(int(.05*sr))/sr;return np.sin(2*np.pi*f*q)*np.exp(-q*130)+.4*noise(len(q))*np.exp(-q*400)
def clink(f=3900):q=np.arange(int(.5*sr))/sr;return sum(np.sin(2*np.pi*f*m*q)*np.exp(-q*(11+4*m))/m for m in(1,1.51,2.27))
def beat():
    x=np.zeros(int(.6*sr));a=tone(52,.22,.004,18,(1,.3));x[:len(a)]+=a;i=int(.2*sr);x[i:i+len(a)]+=.7*a;return x
def wind(d):q=np.arange(int(d*sr))/sr;w=noise(len(q));return (bp(w,250,900)*(1+.6*np.sin(2*np.pi*.31*q))+.6*bp(w,900,1700)*(1+np.sin(2*np.pi*.47*q+1))/2)*np.minimum(1,q/.2)*np.minimum(1,(d-q)/.3)
def clop():
    q=np.arange(int(.16*sr))/sr;return (np.sin(2*np.pi*(430*np.exp(-q*14)+210)*q)+.6*np.sin(2*np.pi*930*q))*np.exp(-q*48)+.5*lp(noise(len(q)),1400)*np.exp(-q*90)
def slide(f0,f1,d):
    q=np.arange(int(d*sr))/sr;f=f0+(f1-f0)*(q/d)**1.5;ph=2*np.pi*np.cumsum(f)/sr+.25*np.sin(2*np.pi*5.5*q);return sum(np.sin(ph*(k+1))/(k+1)**1.3 for k in range(6))*np.minimum(1,q/.03)*np.minimum(1,(d-q)/.12)
def roll(d):q=np.arange(int(d*sr))/sr;return bp(noise(len(q)),90,700)*(.6+.4*np.sin(2*np.pi*9*q))*np.minimum(1,q/.1)*np.minimum(1,(d-q)/.15)
H=[3.40+.345*i for i in range(7)]
for h in H:add(fx,clop(),h-.005,1.)
for a_,st,cnt,m_,g in((s('08')-.06,.30,4,.42,.55),(s('14')-.05,.3,7,.42,.30),(s('15')-.05,.30,10,.42,.5)):
    for i in range(cnt):add(fx,clop(),a_+st+m_*i,g)
for h in(49.95,50.30):add(fx,clop(),h,.8)
for h in(s('05')-.06,s('05')+.89,s('05')+1.66):add(fx,tick(900),h+.02,.5);add(fx,whoosh(.25),h-.08,.15)
add(fx,whoosh(),s('03')-.2,.2);add(fx,clink(3100),s('07')+.9,.10);add(fx,roll(1.8),s('10')+.05,1.1);add(fx,hit(),s('10')+1.8,.45)
add(fx,slide(233,139,1.15),s('11')+.25,.22)
for i in range(9):add(fx,clink(1568*2**(i/12)),s('12')-.06+1.95+i*.135,.11)
for i in(0,1):add(fx,clink(1175),s('13')-.05+1.05+i*.35,.13)
add(fx,slide(392,587,.55),s('16')+1.5,.06);add(fx,hit(),s('17')+.3,.30);add(fx,clink(2093),s('21')+.1,.12);add(fx,clink(3136),s('22')+.05,.12)
a=np.frombuffer(wave.open('voice.wav').readframes(10**9),'<i2')/32768;vs=wave.open('voice.wav').getframerate()
v=np.interp(t,np.arange(len(a))/vs,a);env=lp(np.abs(v),3);env=np.clip(env/np.percentile(env,80),0,1);duck=1-.62*env
rms=lambda x:np.sqrt(np.mean(x**2));V=rms(v[np.abs(v)>.02]);mus*=V*10**(-18/20)/rms(mus);fx*=.10
print('voice/music dB',20*np.log10(V/rms(mus*duck)),'fx peak',np.abs(fx).max())
fade=np.minimum(1,(J['total']-t)/.5);y=v+(mus*duck+fx)*fade;y/=np.abs(y).max()*1.05
w=wave.open('mix_raw.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
import re
def loud(f,af):return float(re.search(r'Input Integrated:\s+(-?[\d.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',af+'loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr).group(1))
H='highpass=f=60,acompressor=threshold=0.18:ratio=2.5:attack=8:release=140,';g=-14-loud('mix_raw.wav',H)
for _ in range(3):
    af=H+f'volume={g:.2f}dB,alimiter=limit=0.82:level=false:attack=4:release=60,';l=loud('mix_raw.wav',af);g+=-14-l
print('LUFS',l);subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af',af.rstrip(','),'-ar','48000','-ac','2','mix.wav'],check=True);__import__('os').remove('mix_raw.wav')
