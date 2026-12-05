#!/usr/bin/env python3
"""refine_bounds.py <ep_dir> — уточняет границы реплик (segments.json) по громкости, чтобы НЕ обрезать слова.
Граница между соседними репликами одного голоса ставится в самый тихий участок рядом с оценкой (±0.5 с);
конец реплики тянется вперёд, пока звук громче −45 дБ (до 0.45 с), начало — назад. Пишет audio/overrides.json."""
import json,sys,wave,numpy as np,collections
E=sys.argv[1]; seg=json.load(open(f'{E}/audio/segments.json'))
by=collections.defaultdict(list)
for k,s in sorted(seg.items()): by[s['voice']].append(k)
ov={}; FR=0.01
for v,ks in by.items():
    w=wave.open(f'{E}/audio/lin/{v}.wav'); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    h=int(FR*sr); n=len(a)//h; r=20*np.log10(np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))+1e-9)
    sm=np.convolve(r,np.ones(5)/5,'same')
    S=[seg[k]['src'] for k in ks]; Ee=[seg[k]['end'] for k in ks]
    for i in range(len(ks)-1):
        t=(Ee[i]+S[i+1])/2; c=int(t/FR); lo=max(1,c-50); hi=min(n-1,c+50)
        best=None
        if sm[c]<-40 and Ee[i]<S[i+1]: continue  # граница уже в тишине — не трогаем
        for j in range(lo,hi):
            if sm[j]<=sm[j-1] and sm[j]<=sm[j+1]:
                L=j; R=j
                while L>lo and sm[L-1]<sm[j]+4: L-=1
                while R<hi and sm[R+1]<sm[j]+4: R+=1
                wdt=(R-L)*FR; sc=sm[j]+20*abs(j-c)*FR-25*min(wdt,0.25)
                if best is None or sc<best[0]: best=(sc,L,R)
        _,L,R=best; Ee[i]=L*FR; S[i+1]=R*FR
    for i in range(len(ks)):
        lim_hi=S[i+1]-0.02 if i+1<len(ks) else n*FR; lim_lo=Ee[i-1]+0.02 if i>0 else 0
        e=Ee[i]; j=int(e/FR)
        while j<n-1 and r[j]>-45 and (j*FR-Ee[i])<0.45 and j*FR<lim_hi: j+=1
        Ee[i]=min(lim_hi,j*FR+0.03)
        j=int(S[i]/FR)
        while j>0 and r[j]>-45 and (S[i]-j*FR)<0.3 and j*FR>lim_lo: j-=1
        S[i]=max(lim_lo,j*FR-0.02)
    for i,k in enumerate(ks):
        ov[k]=[round(S[i],3),round(Ee[i],3)]
        cps=len(seg[k]['text'])/max(0.1,Ee[i]-S[i])
        if not 8<cps<22: print(f'⚠ {k} {v} {cps:.1f} симв/с {seg[k]["text"][:50]}')
json.dump(ov,open(f'{E}/audio/overrides.json','w'),indent=0)
# контроль: громкость сразу за концом/перед началом
bad=0
for v,ks in by.items():
    w=wave.open(f'{E}/audio/lin/{v}.wav'); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    for k in ks:
        s0,e0=ov[k]; x=a[int(e0*sr):int((e0+0.05)*sr)]; y=a[max(0,int((s0-0.05)*sr)):int(s0*sr)]
        ee=20*np.log10(np.sqrt((x**2).mean())+1e-9) if len(x) else -99; es=20*np.log10(np.sqrt((y**2).mean())+1e-9) if len(y) else -99
        if ee>-40 or es>-40: bad+=1; print(f'  край громкий: {k} {v} до {es:.0f} дБ, после {ee:.0f} дБ')
print('готово, громких краёв:',bad)
