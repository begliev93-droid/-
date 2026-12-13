#!/usr/bin/env python3
"""Построчная озвучка (файл на реплику) -> audio/voice.wav + src/sentences.ts.
Файлы берутся ЦЕЛИКОМ (ничего не режем). Громкость: каждый файл к одной RMS речи (только усиление).
Паузы: тот же голос 0.35 с, смена голоса 0.5 с, новая глава 1.2 с; после TITLE_AFTER — 3.2 с (заставка).
python3 tools/build_lines.py <ep_dir> <audio_dir...>"""
import sys,os,re,glob,json,subprocess,wave,numpy as np
ep=sys.argv[1]; dirs=sys.argv[2:]; SR=48000; FPS=30
TITLE_AFTER=os.environ.get('TITLE_AFTER','005')
HOLD=json.load(open(f'{ep}/audio/holds.json')) if os.path.exists(f'{ep}/audio/holds.json') else {}  # немые сцены: +с после реплики
files={}
for d in dirs:
    for f in glob.glob(f'{d}/**/*.*',recursive=True):
        m=re.match(r'^(\d{3})_',os.path.basename(f))
        if m and f.lower().endswith(('.mp3','.wav','.m4a')): files[m.group(1)]=f
lines=[];chap={};cur=None
for ln in open(f'{ep}/script.md'):
    m=re.match(r'^## (\d+\..+)',ln)
    if m: cur=m.group(1).strip(); continue
    m=re.match(r'^(\d{3}) \| (.+?) \| (.+)$',ln.strip())
    if m:
        lines.append((m.group(1),m.group(2),re.sub(r'\*','',m.group(3))))
        if cur: chap[m.group(1)]=cur; cur=None
# эмоция дыбыстары (кейіпкердің өз дауысы): audio/emo.json {"E01": {"after": "004", "voice": "СӘРСЕН", "text": "Һа!"}, ...}
EMO=json.load(open(f'{ep}/audio/emo.json')) if os.path.exists(f'{ep}/audio/emo.json') else {}
if EMO:
    for f in glob.glob(f'{ep}/voice/emo_mp3/*.mp3'): files[os.path.basename(f)[:3]]=f
    seq=[]
    for i,v,txt in lines:
        seq+=[(k,e['voice'],e['text']) for k,e in EMO.items() if e.get('before')==i]
        seq.append((i,v,txt))
        seq+=[(k,e['voice'],e['text']) for k,e in EMO.items() if e.get('after')==i]
    lines=seq
miss=[i for i,_,_ in lines if i not in files]
if miss: sys.exit('нет файлов: '+' '.join(miss))
def load(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
    return x
out=[];sent=[];t=0.0;prev=None;prev_id=None;prev_end=0.0
EGAP=float(os.environ.get('EGAP','0.2'))
for i,v,txt in lines:
    x=load(files[i])
    h=SR//100; e=np.sqrt(np.convolve(x**2,np.ones(2*h)/(2*h),'same'))+1e-9; db=20*np.log10(e)
    act=np.where(db>db.max()-35)[0]; on,off=act[0]/SR,act[-1]/SR
    sp=x[act[0]:act[-1]]; g=0.1/np.sqrt(np.mean(sp**2)+1e-12); g=min(g,0.95/np.abs(x).max())
    gap=0.0 if prev is None else (1.2 if i in chap else 0.35 if v==prev else 0.5)
    if i.startswith('E') or (prev_id or '').startswith('E'): gap=min(gap,0.3)
    if i.startswith('E'): g*=0.8  # эмоция сөзден сәл ақырын
    if prev is not None and prev_id==TITLE_AFTER: gap=3.2
    if (i.startswith('E') or (prev_id or '').startswith('E')) and prev is not None and not HOLD.get(prev_id,0) and prev_id!=TITLE_AFTER:
        t=prev_end+(EGAP if i.startswith('E') else 0.3)-on  # эмоция кешікпесін: сөз бен эмоция арасы тек EGAP (файл шетіндегі тыныштық есептелмейді)
    else: t+=gap
    out.append((int(round(t*SR)),x*g)); prev_end=t+off
    sent.append({'id':i,'voice':v,'start':round(t+on,3),'end':round(t+off,3),'chapter':chap.get(i),'text':txt})
    t+=len(x)/SR+HOLD.get(i,0); prev=v; prev_id=i
t+=1.0
buf=np.zeros(int(t*SR)+SR,np.float32)
for s,x in out: buf[s:s+len(x)]+=x
buf=buf[:int(t*SR)]
os.makedirs(f'{ep}/src',exist_ok=True)
w=wave.open(f'{ep}/audio/voice.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes((np.clip(buf,-1,1)*32767).astype(np.int16).tobytes());w.close()
open(f'{ep}/src/sentences.ts','w').write('// автогенерация tools/build_lines.py — не править руками\n'
 f'export const FPS = {FPS};\nexport const TOTAL_SEC = {t:.3f};\nexport const TOTAL_FRAMES = {int(np.ceil(t*FPS))};\n'
 'export type Sentence = {id: string; voice: string; start: number; end: number; chapter?: string | null; text: string};\n'
 'export const sentences: Sentence[] = '+json.dumps(sent,ensure_ascii=False,indent=1)+';\n')
print(f'реплик {len(sent)}, длина {t:.1f} с = {int(t//60)}:{t%60:04.1f}')
