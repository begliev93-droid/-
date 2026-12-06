#!/usr/bin/env python3
"""ОДИН диктор, сплошная запись: дорожка НЕ режется. Границы реплик (segments.json, align_prop) — только для синхронизации кадров.
Тишина вставляется лишь в середину найденной паузы перед новой главой (gap_chapter) и после заставки (TITLE после id).
python3 tools/build_cont.py <ep> [voice=narrator]"""
import json,sys,re,os,wave,numpy as np
ep=sys.argv[1]; V=sys.argv[2] if len(sys.argv)>2 else 'narrator'; SR=48000; FPS=30
seg=json.load(open(f'{ep}/audio/segments.json')); ids=sorted(seg)
chap={};cur=None;title_after=None;prev=None
for ln in open(f'{ep}/script.md'):
    m=re.match(r'^## (.+)',ln)
    if m: cur=m.group(1).strip(); continue
    m=re.match(r'^(\d{3}) \|',ln)
    if m:
        prev=m.group(1)
        if cur: chap[prev]=cur; cur=None
    if ln.startswith('> заставка') and prev: title_after=prev
w=wave.open(f'{ep}/audio/lin/{V}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
x=x*(0.1/np.sqrt(np.mean(x[int(seg[ids[0]]['src']*SR):int(seg[ids[-1]]['end']*SR)]**2)))
fr=int(0.01*SR); nE=len(x)//fr; E=20*np.log10(np.sqrt((x[:nE*fr].reshape(nE,fr)**2).mean(1))+1e-7); floor=np.percentile(E,10)
def quiet(t,win=0.6):
    # самая тихая точка (окно 80 мс) рядом с t; None если там речь
    i0=max(0,int((t-win)*100)); i1=min(nE-8,int((t+win)*100)); best=None
    for i in range(i0,i1):
        v=E[i:i+8].max()
        if best is None or v<best[0]: best=(v,i)
    lf=np.percentile(E[max(0,int(t*100)-1000):int(t*100)+1000],10)
    return (best[1]+4)/100 if best and best[0]<min(lf+6,-26) else None
cuts=[]  # (позиция в исходнике, длительность тишины)
for i,k in enumerate(ids[1:],1):
    a=seg[ids[i-1]]['end']; b=seg[k]['src']; mid=(a+b)/2 if b>a else b
    add=(3.2 if ids[i-1]==title_after else 0)+(1.0 if k in chap else 0)
    if add:
        q=quiet(mid)
        if q is None: print('⚠ нет тишины для вставки перед',k,'— пропуск'); continue
        cuts.append((q,add))
lead=0.6; t0=max(0,seg[ids[0]]['src']-0.3); t1=min(len(x)/SR,seg[ids[-1]]['end']+0.5)
def m(t):  # исходное время → время в итоговой дорожке
    return lead+(t-t0)+sum(d for p,d in cuts if p<=t)
out=[np.zeros(int(lead*SR),np.float32)]; last=t0
for p,d in cuts:
    out.append(x[int(last*SR):int(p*SR)]); out.append(np.zeros(int(d*SR),np.float32)); last=p
out.append(x[int(last*SR):int(t1*SR)]); out.append(np.zeros(int(2.5*SR),np.float32))
y=np.concatenate(out); y=y/max(1,np.abs(y).max()/0.95); T=len(y)/SR
wo=wave.open(f'{ep}/audio/voice.wav','w'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(SR); wo.writeframes((y*32767).astype(np.int16).tobytes()); wo.close()
rows=[]
for i,k in enumerate(ids):
    s=m(seg[k]['src']); e=m(seg[k]['end'])
    if i+1<len(ids): e=min(e,m(seg[ids[i+1]]['src'])-0.01)
    rows.append(dict(id=k,voice=V,start=round(s,3),end=round(e,3),chapter=chap.get(k),text=seg[k]['text']))
json.dump({'title_after':title_after},open(f'{ep}/audio/meta.json','w'))
os.makedirs(f'{ep}/src',exist_ok=True)
with open(f'{ep}/src/sentences.ts','w') as f:
    f.write('// автогенерация tools/build_cont.py — не править руками\n')
    f.write(f'export const FPS = {FPS};\nexport const TOTAL_SEC = {T:.3f};\nexport const TOTAL_FRAMES = {int(np.ceil(T*FPS))};\n')
    f.write('export type Sentence = {id: string; voice: string; start: number; end: number; chapter?: string | null; text: string};\n')
    f.write('export const sentences: Sentence[] = '+json.dumps(rows,ensure_ascii=False,indent=1)+';\n')
print(f'итого {T:.1f}s = {int(T//60)}:{T%60:04.1f}, реплик {len(rows)}, вставок тишины {len(cuts)} (заставка после {title_after})')
