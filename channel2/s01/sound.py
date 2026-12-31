"""Свои звуки и музыка (numpy) + голос → mix.wav. Без чужих прав."""
import json,wave,numpy as np,subprocess
sr=44100;J=json.load(open('timing.json'));T={l['id']:l for l in json.load(open('timing_film.json'))['lines']};N=int((J['total'])*sr);R=np.random.default_rng(3);t=np.arange(N)/sr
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
# музыка: тревожный минор → в 17 светлеет
A=[(0,[38,45,53]),(s('03'),[34,41,50]),(s('05'),[38,45,53]),(s('07'),[36,43,51]),(s('09'),[38,45,50]),(s('12'),[33,45,52]),(s('13'),[34,46,53]),(s('15'),[37,44,52]),(s('16'),[34,41,50]),(s('17'),[41,48,57]),(s('18'),[36,48,55]),(s('19'),[41,53,60])]
for (b,c),e in zip(A,[x[0] for x in A[1:]]+[J['total']]):
    add(mus,pad([n(m) for m in c],e-b+1.0),max(0,b-.4),.5)
    st=.5;k=0;x=b
    while x<e-.1:add(mus,pluck(n([c[1]+12,c[2]+12,c[0]+24,c[2]+12][k%4])),x,.17);x+=st;k+=1
# звуки
def whoosh(d=.45):q=np.linspace(0,1,int(d*sr));return bp(noise(len(q)),300,3500)*np.sin(np.pi*q)**2*3
def hit():return tone(55,.9,.003,6,(1,.4,.2))+.3*lp(noise(int(.9*sr)),500)*np.exp(-np.arange(int(.9*sr))/sr*22)
def tick(f=2600):q=np.arange(int(.05*sr))/sr;return np.sin(2*np.pi*f*q)*np.exp(-q*130)+.4*noise(len(q))*np.exp(-q*400)
def clink(f=3900):q=np.arange(int(.5*sr))/sr;return sum(np.sin(2*np.pi*f*m*q)*np.exp(-q*(11+4*m))/m for m in(1,1.51,2.27))
def beat():
    x=np.zeros(int(.6*sr));a=tone(52,.22,.004,18,(1,.3));x[:len(a)]+=a;i=int(.2*sr);x[i:i+len(a)]+=.7*a;return x
def wind(d):q=np.arange(int(d*sr))/sr;w=noise(len(q));return (bp(w,250,900)*(1+.6*np.sin(2*np.pi*.31*q))+.6*bp(w,900,1700)*(1+np.sin(2*np.pi*.47*q+1))/2)*np.minimum(1,q/.2)*np.minimum(1,(d-q)/.3)
add(fx,hit(),0,.55);add(fx,whoosh(),s('02')-.15,.25);add(fx,hit(),s('02')+.55,.4)
add(fx,wind(T['03']['end']-s('03')+.4),s('03')-.2,.5);add(fx,wind(T['07']['end']-s('07')+.3),s('07')-.15,1.1)
x=0.
while x<s('09')-s('08')-.3:add(fx,beat(),s('08')+.2+x,.75);x+=.62
add(fx,hit(),s('09')+.1,.5);add(fx,clink(),s('09')+.35,.10);add(fx,clink(3300),s('10')+2.1,.12);add(fx,clink(4300),s('10')+2.3,.08)
add(fx,clink(4600),s('12')+2.1,.10);add(fx,whoosh(.6),s('13')+2.7,.2)
x=0.
while x<s('16')-s('15')-.4:add(fx,beat(),s('15')+x,.7);x+=.78
x=0.;d=T['16']['end']-s('16')
while x<d:add(fx,tick(),s('16')+x,.30);x+=.11
add(fx,clink(2093),s('17'),.10);add(fx,clink(2637),s('17')+.12,.10);add(fx,whoosh(),s('19')-.2,.22);add(fx,clink(2093),s('19')+1.05,.12);add(fx,clink(3136),s('19')+1.17,.12)
a=np.frombuffer(wave.open('voice.wav').readframes(10**9),'<i2')/32768;vs=wave.open('voice.wav').getframerate()
v=np.interp(t,np.arange(len(a))/vs,a);env=lp(np.abs(v),3);env=np.clip(env/np.percentile(env,80),0,1);duck=1-.62*env
rms=lambda x:np.sqrt(np.mean(x**2));V=rms(v[np.abs(v)>.02]);mus*=V*10**(-17/20)/rms(mus);fx*=.10
print('voice/music dB',20*np.log10(V/rms(mus*duck)),'fx peak',np.abs(fx).max())
fade=np.minimum(1,(J['total']-t)/.5);y=v+(mus*duck+fx)*fade;y/=np.abs(y).max()*1.05
w=wave.open('mix_raw.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
import re
def loud(f,af):return float(re.search(r'Input Integrated:\s+(-?[\d.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',af+'loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr).group(1))
H='highpass=f=60,acompressor=threshold=0.18:ratio=2.5:attack=8:release=140,';g=-14-loud('mix_raw.wav',H)
for _ in range(3):
    af=H+f'volume={g:.2f}dB,alimiter=limit=0.82:level=false:attack=4:release=60,';l=loud('mix_raw.wav',af);g+=-14-l
print('LUFS',l);subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af',af.rstrip(','),'-ar','48000','-ac','2','mix.wav'],check=True);__import__('os').remove('mix_raw.wav')
