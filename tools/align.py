#!/usr/bin/env python3
"""Нарезка озвучки одного голоса на реплики по паузам (RMS 10мс, порог -38 дБ, пауза>=0.18с) + DP.
usage: align.py <wav> <n_lines> <chars_csv> -> json [{start,end}] (секунды, без тишины по краям)"""
import sys,json,numpy as np,wave
def load(p):
    w=wave.open(p); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    return a,sr
def analyze(p,thr=-38,minp=0.18):
    a,sr=load(p); hop=sr//100
    n=len(a)//hop; rms=np.sqrt(np.mean(a[:n*hop].reshape(n,hop)**2,1)+1e-12); db=20*np.log10(rms)
    sil=db<thr; pauses=[]; i=0
    while i<n:
        if sil[i]:
            j=i
            while j<n and sil[j]: j+=1
            if (j-i)/100>=minp: pauses.append((i/100,j/100))
            i=j
        else: i+=1
    # речь: первая/последняя несилентная
    nz=np.where(~sil)[0]; s0,s1=nz[0]/100,(nz[-1]+1)/100
    return pauses,s0,s1,n/100
def align(p,chars,breaks=None,W=6.0,B=1.0,SP=0.5):
    """breaks — число границ предложений внутри реплики (там тоже паузы ~SP с)"""
    N=len(chars); breaks=breaks or [0]*N
    # порог −38 дБ; если пауз не хватает (шум/реверб) — поднимаем порог, затем снижаем мин. паузу
    for thr,minp in [(-38,.18),(-35,.18),(-32,.18),(-30,.15),(-28,.12)]:
        pauses,s0,s1,T=analyze(p,thr,minp)
        inner=[q for q in pauses if q[0]>s0 and q[1]<s1]
        M=len(inner)
        if M>=N-1: break
    if M<N-1: raise SystemExit(f'{p}: пауз {M} < нужно {N-1}')
    align.used=(thr,minp)
    speech=s1-s0-sum(b-a for a,b in inner)
    # DP: выбрать N-1 пауз из M по порядку; стоимость = отклонение длительности сегмента от ожидаемой − бонус за длину паузы
    INF=1e18; mids=[(a+b)/2 for a,b in inner]; plen=[b-a for a,b in inner]
    bounds=[s0]+[None]*0
    # cost(k, j): сегмент k заканчивается на паузе j
    import functools
    tot=s1-s0; rate=(tot-SP*sum(breaks)-0.5*(N-1))/sum(chars)
    exp=[c*rate+SP*nb for c,nb in zip(chars,breaks)]
    dp=np.full((N,M+1),INF); bk=np.zeros((N,M+1),int)
    # сегмент 0 от s0 до inner[j][0]
    def seg(st,en,k): d=en-st; return W*((d-exp[k])/max(exp[k],0.5))**2
    for j in range(M): dp[0][j]=seg(s0,inner[j][0],0)-B*plen[j]
    for k in range(1,N-1):
        for j in range(k,M):
            best=INF;bi=-1
            for i in range(k-1,j):
                v=dp[k-1][i]+seg(inner[i][1],inner[j][0],k)-B*plen[j]
                if v<best: best,bi=v,i
            dp[k][j]=best; bk[k][j]=bi
    if N==1: return [(s0,s1)]
    best=INF;bj=-1
    for j in range(N-2,M):
        v=dp[N-2][j]+seg(inner[j][1],s1,N-1)
        if v<best: best,bj=v,j
    path=[bj]
    for k in range(N-2,0,-1): path.append(bk[k][path[-1]])
    path=path[::-1]; segs=[]; st=s0
    for j in path: segs.append((st,inner[j][0])); st=inner[j][1]
    segs.append((st,s1)); return segs
if __name__=='__main__':
    p=sys.argv[1]; chars=[int(x) for x in sys.argv[2].split(',')]
    print(json.dumps([[round(a,2),round(b,2)] for a,b in align(p,chars)]))

def align_dense(p,chars,breaks=None,W=8.0,B=1.0,SP=0.45):
    """Для записей, где реплики слиплись: кандидаты = паузы (−38 дБ, ≥0.18 с) + локальные минимумы громкости
    внутри длинных кусков речи. DP по ожидаемой длине реплик."""
    import numpy as np, wave
    N=len(chars); breaks=breaks or [0]*N
    w=wave.open(p); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    hop=sr//100; n=len(a)//hop; db=20*np.log10(np.sqrt(np.mean(a[:n*hop].reshape(n,hop)**2,1)+1e-12))
    sm=np.convolve(db,np.ones(8)/8,'same')
    pauses,s0,s1,T=analyze(p)
    cand=[(x,y,y-x) for x,y in pauses if x>s0 and y<s1]
    # минимумы внутри кусков речи длиннее 4 с
    st=s0
    for x,y in [(q[0],q[1]) for q in cand]+[(s1,s1)]:
        if x-st>4:
            i0,i1=int(st*100)+30,int(x*100)-30
            for i in range(i0,i1):
                if sm[i]<-24 and sm[i]==sm[max(i0,i-20):min(i1,i+20)].min():
                    cand.append((i/100-0.03,i/100+0.03,0.0))
        st=y
    cand.sort(); M=len(cand)
    tot=s1-s0; rate=(tot-SP*sum(breaks)-0.45*(N-1))/sum(chars)
    exp=[c*rate+SP*nb for c,nb in zip(chars,breaks)]
    INF=1e18; dp=np.full((N,M),INF); bk=np.zeros((N,M),int)
    def seg(st,en,k): d=en-st; return W*((d-exp[k])/max(exp[k],0.5))**2
    for j in range(M): dp[0][j]=seg(s0,cand[j][0],0)-B*cand[j][2]
    for k in range(1,N-1):
        for j in range(k,M):
            lo=max(k-1,j-40)
            best=INF;bi=-1
            for i in range(lo,j):
                v=dp[k-1][i]+seg(cand[i][1],cand[j][0],k)-B*cand[j][2]
                if v<best: best,bi=v,i
            dp[k][j]=best; bk[k][j]=bi
    best=INF;bj=-1
    for j in range(N-2,M):
        v=dp[N-2][j]+seg(cand[j][1],s1,N-1)
        if v<best: best,bj=v,j
    path=[bj]
    for k in range(N-2,0,-1): path.append(bk[k][path[-1]])
    path=path[::-1]; segs=[]; st=s0
    for j in path: segs.append((st,cand[j][0])); st=cand[j][1]
    segs.append((st,s1)); align_dense.ncand=M; return segs
