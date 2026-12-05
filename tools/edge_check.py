#!/usr/bin/env python3
"""Проверка краёв реплик: снаружи края (40 мс) не должно быть речи — иначе слово обрезано. Порог — локальный «пол» шума + 10 дБ.
python3 tools/edge_check.py <ep>  → список подозрительных краёв (id, голос, край, дБ над полом)"""
import json,sys,wave,numpy as np
ep=sys.argv[1]; d=json.load(open(f'{ep}/audio/segments.json')); ov={}
try: ov=json.load(open(f'{ep}/audio/overrides.json'))
except Exception: pass
cache={}
def load(v):
    if v in cache: return cache[v]
    w=wave.open(f'{ep}/audio/lin/{v}.wav'); sr=w.getframerate(); ch=w.getnchannels()
    x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float).reshape(-1,ch)[:,0]/32768
    fr=int(sr*0.01); n=len(x)//fr; E=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-6)
    fl=np.array([np.percentile(E[max(0,i-500):i+500],8) for i in range(0,n,50)]); fl=np.repeat(fl,50)[:n]
    cache[v]=(E,fl); return cache[v]
bad=0
for k,s in sorted(d.items()):
    a,b=ov.get(k,[s['src'],s['end']]); E,fl=load(s['voice'])
    for name,i in (('начало',int(a*100)),('конец',int(b*100)-1)):
        seg=E[max(0,i-4):i] if name=='начало' else E[i+1:i+5]; f0=max(fl[min(i,len(fl)-1)],-45)  # 40 мс СНАРУЖИ края
        if len(seg) and seg.max()>f0+10: bad+=1; print(k,s['voice'],name,round(a if name=='начало' else b,2),f'+{seg.max()-f0:.0f}дБ',s['text'][:50])
print('подозрительных краёв:',bad)
