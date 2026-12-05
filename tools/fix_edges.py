#!/usr/bin/env python3
"""Чинит края, которые задевают речь соседней фразы: начало ставим за 60 мс до начала звука,
конец — через 60 мс после последнего звука своей фразы (если снаружи края сразу начинается чужой звук).
python3 tools/fix_edges.py <ep>  → правит audio/overrides.json"""
import json,sys,wave,numpy as np
ep=sys.argv[1]; d=json.load(open(f'{ep}/audio/segments.json')); op=f'{ep}/audio/overrides.json'
try: ov=json.load(open(op))
except Exception: ov={}
C={}
def load(v):
    if v not in C:
        w=wave.open(f'{ep}/audio/lin/{v}.wav'); sr=w.getframerate(); ch=w.getnchannels()
        x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float).reshape(-1,ch)[:,0]/32768
        fr=int(sr*0.01); n=len(x)//fr; E=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-6)
        fl=np.array([np.percentile(E[max(0,i-500):i+500],8) for i in range(0,n,50)]); fl=np.maximum(np.repeat(fl,50)[:n],-45)
        C[v]=(E,fl)
    return C[v]
fixed=0
for k,s in sorted(d.items()):
    a,b=ov.get(k,[s['src'],s['end']]); E,fl=load(s['voice']); i=int(a*100); j=int(b*100)-1
    if i>=4 and E[i-4:i].max()>fl[i]+10:   # звук сразу перед началом → ищем, где он начался (≤0.3 с назад)
        m=i
        while m>i-30 and m>0 and E[m-1]>fl[m]+6: m-=1
        a=max(0,m*0.01-0.06); fixed+=1
    if j+5<len(E) and E[j+1:j+5].max()>fl[j]+10:  # сразу после конца звучит что-то
        o=j-10
        while o<j+5 and E[o]<=fl[o]+10: o+=1          # o — начало этого звука
        if E[max(0,o-12):o-6].max()<fl[o]+9:           # перед ним пауза → это чужое начало, отступаем
            b=o*0.01-0.06
        else:                                          # конец внутри своей речи → продлеваем до тишины (≤0.5 с)
            m=j
            while m<j+50 and m<len(E) and E[m]>fl[m]+6: m+=1
            b=m*0.01+0.06
        fixed+=1
    if [a,b]!=ov.get(k,[s['src'],s['end']]): ov[k]=[round(a,3),round(b,3)]
json.dump(ov,open(op,'w'),indent=1); print('исправлено краёв:',fixed)
