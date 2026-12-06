#!/usr/bin/env python3
"""Свои SFX для футбол-фильма (без чужих прав): stadium, cheer, ooh, applause, whistle, whistle_long, kick, net, ocean, plane, beep, heart, camera, whoosh.
python3 tools/synth_sfx_cr7.py <outdir>"""
import numpy as np, subprocess, sys, os, wave
SR = 44100; R = np.random.default_rng(7)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def lp(x, a):  # однополюсный ФНЧ, a=0..1 (меньше — темнее)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, fc):  # быстрый ФНЧ через FFT
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(x))
def bp(x, lo, hi): return hpf(lpf(x, hi), lo)
def env(n, a, d):  # атака/спад в секундах
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def save(name, x, stereo=None):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    if stereo is None: st = np.stack([x, x], 1)
    else: st = np.stack([x, stereo / (np.max(np.abs(stereo)) + 1e-9) * 0.89], 1)
    raw = (st * 32767).astype('<i2').tobytes(); wav = f'{out}/{name}.wav'
    with wave.open(wav, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(raw)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-b:a', '192k', f'{out}/{name}.mp3'], check=True); os.remove(wav); print(name, round(len(x) / SR, 1), 's')
def n(sec): return R.standard_normal(int(round(sec * SR)))

def crowd(L, seed):
    r=np.random.default_rng(seed); x=np.zeros(int(L*SR))
    for _ in range(60):  # «голоса»: полосовой шум с медленной огибающей
        lo=r.uniform(250,700); hi=lo*r.uniform(1.8,3.2); v=bp(r.standard_normal(len(x)),lo,hi)
        e=lpf(r.standard_normal(len(x)),0.6); e=(e-e.min())/(e.max()-e.min()+1e-9); x+=v*(0.3+e)
    x+=lpf(r.standard_normal(len(x)),180)*2.0
    t=np.arange(len(x))/SR; x*=1+0.25*np.sin(2*np.pi*t/7)
    f=int(SR*1.0); x[:f]=x[:f]*np.linspace(0,1,f)+x[-f:]*np.linspace(1,0,f); return x[:-f]
save('stadium',crowd(21,1),crowd(21,2))
def roar(L,a,d,seed,bright=1.0):
    r=np.random.default_rng(seed); n_=int(L*SR); t=np.arange(n_)/SR
    x=sum(bp(r.standard_normal(n_),300*k,900*k*bright)*(1/k) for k in (1,1.6,2.5))+lpf(r.standard_normal(n_),200)*1.5
    return x*np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)/d)
save('cheer',roar(5,0.35,1.6,3,1.4),roar(5,0.35,1.6,4,1.4))
t=np.arange(int(round(2.2*SR)))/SR; oo=bp(n(2.2),250,900)*np.sin(np.pi*np.minimum(1,t/2.2))**0.8; oo=oo*(1-0.4*t/2.2)
save('ooh',oo)
def claps(L,rate,seed):
    r=np.random.default_rng(seed); x=np.zeros(int(L*SR))
    for _ in range(int(L*rate)):
        p=r.integers(0,len(x)-800); x[p:p+800]+=bp(r.standard_normal(800),900,5000)*np.exp(-np.arange(800)/90)*r.uniform(0.3,1)
    return x
save('applause',claps(6,260,5),claps(6,260,6))
def whistle(L):
    t=np.arange(int(round(L*SR)))/SR; f=3100+60*np.sign(np.sin(2*np.pi*24*t)); ph=2*np.pi*np.cumsum(f)/SR
    w=np.sin(ph)*(0.7+0.3*np.sin(2*np.pi*24*t))+bp(n(L),2500,4500)*0.15
    return w*np.minimum(1,t/0.01)*np.minimum(1,(L-t)/0.03)
save('whistle',np.concatenate([whistle(0.35),np.zeros(int(0.12*SR)),whistle(0.35)]))
save('whistle_long',whistle(1.4))
t=np.arange(int(round(0.5*SR)))/SR; kk=np.sin(2*np.pi*(120-60*t)*t)*np.exp(-t/0.07)*1.2+hpf(n(0.5),2000)*np.exp(-t/0.006)
save('kick',kk)
t=np.arange(int(round(1.0*SR)))/SR; ne=bp(n(1.0),1500,8000)*np.exp(-t/0.25)*np.minimum(1,t/0.02)
save('net',ne)
def ocean(L,seed):
    r=np.random.default_rng(seed); n_=int(L*SR); t=np.arange(n_)/SR
    e=(np.sin(2*np.pi*t/5.3)+1)/2; e=e**2; x=bp(r.standard_normal(n_),200,3000)*(0.15+e)+lpf(r.standard_normal(n_),150)*0.4
    f=int(SR*1.0); x[:f]=x[:f]*np.linspace(0,1,f)+x[-f:]*np.linspace(1,0,f); return x[:-f]
save('ocean',ocean(17,7),ocean(17,8))
t=np.arange(6*SR)/SR; pl=lpf(n(6),500+400*np.sin(np.pi*t/6).mean())*np.sin(np.pi*t/6)**1.5+bp(n(6),900,2200)*np.sin(np.pi*t/6)**3*0.4
save('plane',pl)
t=np.arange(int(round(0.35*SR)))/SR; be=np.sin(2*np.pi*1000*t)*np.minimum(1,t/0.005)*np.minimum(1,(0.18-t)/0.01).clip(0)
save('beep',be)
def thump(d): tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*55*tt)*np.exp(-tt/0.05)
hb=np.zeros(int(0.9*SR)); a=thump(0.25); hb[:len(a)]+=a; hb[int(0.18*SR):int(0.18*SR)+len(a)]+=a*0.7
save('heart',hb)
cam=np.zeros(int(1.5*SR)); r=np.random.default_rng(9)
for _ in range(9):
    p=r.integers(0,len(cam)-1500); cam[p:p+1500]+=hpf(r.standard_normal(1500),2500)*np.exp(-np.arange(1500)/120)
save('camera',cam)
t=np.arange(int(round(0.7*SR)))/SR; wh=bp(n(0.7),400,2500)*np.sin(np.pi*t/0.7)**2
save('whoosh',wh)
