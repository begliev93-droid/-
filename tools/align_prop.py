#!/usr/bin/env python3
"""Выравнивание «пропорционально + привязка к паузам» для голоса без пауз между репликами.
python3 tools/align_prop.py <ep> <voice> [id=сек ...]  — якоря: реплика id начинается в сек (проверено по рисунку пауз).
Между якорями границы ставятся пропорционально числу символов и притягиваются к ближайшей паузе (±1.5 с, длинная пауза важнее)."""
import json,sys,wave,numpy as np
TH,MINF=-30,5
ep,V=sys.argv[1],sys.argv[2]; anchors={a.split('=')[0]:float(a.split('=')[1]) for a in sys.argv[3:]}
p=f'{ep}/audio/segments.json'; d=json.load(open(p)); ids=sorted(k for k,v in d.items() if v['voice']==V)
w=wave.open(f'{ep}/audio/lin/{V}.wav'); sr=w.getframerate(); ch=w.getnchannels()
x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float).reshape(-1,ch)[:,0]/32768
fr=int(sr*0.01); n=len(x)//fr; E=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-6)
E=np.convolve(E,np.ones(5)/5,'same'); sp=np.where(E>-38)[0]; t0,t1=sp[0]*0.01,(sp[-1]+1)*0.01
# паузы: (центр, длина)
# адаптивный порог: локальный «пол» (10-й перцентиль в окне 10 с) + 7 дБ, но не выше TH
fl=np.array([np.percentile(E[max(0,i-500):i+500],10) for i in range(0,n,50)]); fl=np.repeat(fl,50)[:n]
q=E<np.minimum(fl+7,TH); gaps=[]; i=0
while i<n:
    if q[i]:
        j=i
        while j<n and q[j]: j+=1
        if (j-i)>=MINF: gaps.append(((i+j)/2*0.01,(j-i)*0.01,i*0.01,j*0.01))
        i=j
    else: i+=1
L=[len(d[k]['text']) for k in ids]
A=[(0,t0)]+[(ids.index(k),s) for k,s in sorted(anchors.items(),key=lambda z:z[1])]+[(len(ids),t1)]
B=[None]*(len(ids)+1)
# DP по паузам (≥0.2 с) в окне ±2.5 с от пропорциональной позиции; цена: длительность реплики ≈ символы/темп (σ 12%), + бонус длинной паузы
for (ia,sa),(ib,sb) in zip(A,A[1:]):
    B[ia]=sa; tot=sum(L[ia:ib]); rate=tot/(sb-sa); c=0; E_=[]
    for k in range(ia+1,ib): c+=L[k-1]; E_.append(sa+(sb-sa)*c/tot)
    if not E_: continue
    C=[[g for g in gaps if abs(g[0]-e)<2.5 and sa<g[0]<sb and g[1]>=0.2] or [(e,0,e,e)] for e in E_]
    def dur(du,ch): ex=ch/rate; return ((du-ex)/(0.12*ex+0.3))**2
    def node(k,g): return 0.15*((g[0]-E_[k]))**2-2.0*min(g[1],0.7)+(30 if g[1]==0 else 0)
    back=[[(node(0,g)+dur(g[0]-sa,L[ia]),None) for g in C[0]]]
    for k in range(1,len(E_)):
        cur=[]
        for g in C[k]:
            opts=[(back[-1][j][0]+dur(g[0]-gp[0],L[ia+k]),j) for j,gp in enumerate(C[k-1]) if gp[0]<g[0]-0.5]
            cur.append((min(opts)[0]+node(k,g),min(opts)[1]) if opts else (1e9,None))
        back.append(cur)
    last=min(range(len(C[-1])),key=lambda j:back[-1][j][0]+dur(sb-C[-1][j][0],L[ib-1]))
    for k in range(len(E_)-1,-1,-1):
        B[ia+1+k]=C[k][last]
        if C[k][last][1]==0: print('⚠ нет паузы у границы', ids[ia+1+k])
        last=back[k][last][1]
B[len(ids)]=t1
for k,i in enumerate(ids):
    a=B[k]; b=B[k+1]
    st=a[3]-0.12 if isinstance(a,tuple) else a; en=b[2]+0.15 if isinstance(b,tuple) else b
    d[i].update(src=round(max(0,st),3),end=round(en,3))
    du=en-st; c=L[k]/du; print(i,round(st,2),round(du,2),round(c,1),'⚠' if c<9 or c>17 else '',d[i]['text'][:40])
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
