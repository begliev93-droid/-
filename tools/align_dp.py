#!/usr/bin/env python3
"""align_dp.py <ep_dir> <voice> — нарезка голоса, где фразы почти без пауз: DP по тихим точкам (локальные минимумы громкости).
Цена = отклонение длительности от ожидаемой (по символам) + громкость в точке разреза. Перезаписывает реплики голоса в segments.json."""
import json,sys,wave,numpy as np,csv
E,V=sys.argv[1],sys.argv[2]
# необязательно: 3-й арг — список id через запятую (для файла-исправления), 4-й — 'skip' = исключить эти id из голоса V
ALL=list(csv.DictReader(open(f'{E}/voice/lines.tsv'),delimiter='\t'))
IDS=sys.argv[3].split(',') if len(sys.argv)>3 else None; SKIP=len(sys.argv)>4 and sys.argv[4]=='skip'
if IDS and not SKIP: rows=[r for r in ALL if r['id'] in IDS]
else: rows=[r for r in ALL if r['file'].split('_',1)[1][:-4]==V and not (IDS and r['id'] in IDS)]
w=wave.open(f'{E}/audio/lin/{V}.wav');sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
FR=0.01;h=int(FR*sr);n=len(a)//h;r=20*np.log10(np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))+1e-9);sm=np.convolve(r,np.ones(6)/6,'same')
sp=np.where(r>-40)[0];s0,s1=sp[0]*FR,sp[-1]*FR
C=[j for j in range(2,n-2) if sm[j]<=sm[j-1] and sm[j]<=sm[j+1] and sm[j]<-28 and s0<j*FR<s1]
# слить близкие
cand=[];
for j in C:
    if cand and j-cand[-1]<15:
        if sm[j]<sm[cand[-1]]: cand[-1]=j
    else: cand.append(j)
T=[s0]+[j*FR for j in cand]+[s1]; Ec=[-60]+[sm[j] for j in cand]+[-60]
ch=np.array([len(x['text']) for x in rows],float); rate=ch.sum()/(s1-s0-0.25*(len(rows)-1)); exp=ch/rate
K=len(rows);M=len(T);INF=1e18
D=np.full((K+1,M),INF);P=np.zeros((K+1,M),int);D[0][0]=0
for k in range(1,K+1):
    for m in range(1,M):
        best=INF;bi=0
        for p in range(m-1,-1,-1):
            d=T[m]-T[p]
            if d>exp[k-1]*2.2+1: break
            if D[k-1][p]>=INF: continue
            c=D[k-1][p]+6*((d-exp[k-1]-0.2)/max(exp[k-1],0.6))**2+(Ec[m]+45)/6
            if c<best: best=c;bi=p
        D[k][m]=best;P[k][m]=bi
m=M-1;bounds=[]
for k in range(K,0,-1): p=P[k][m];bounds.append((T[p],T[m]));m=p
bounds=bounds[::-1]
seg=json.load(open(f'{E}/audio/segments.json'))
for x,(st,en) in zip(rows,bounds):
    seg[x['id']].update(src=round(st,3),end=round(en,3),voice=V)
    cps=len(x['text'])/(en-st)
    if not 9<cps<21: print(f"⚠ {x['id']} {cps:.1f} {x['text'][:50]}")
json.dump(seg,open(f'{E}/audio/segments.json','w'),ensure_ascii=False,indent=1)
print('кандидатов',len(cand),'реплик',K,'cost',round(D[K][M-1],1))
