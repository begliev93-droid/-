#!/usr/bin/env python3
"""Бір дауыстың тұтас файлын репликаларға бөлу (ep16-дан бастап: әр кейіпкерге бір mp3).
python3 tools/split_voice.py <ep_dir> <NN_voice> [model]
Кіріс: <ep>/voice/full/NN_voice.mp3, <ep>/voice/order.tsv (файл, рет, id, мәтін).
1) faster-whisper сөз уақыттарымен; 2) күтілетін мәтін мен ASR-ды ӘРІП деңгейінде теңестіру (difflib);
3) әр шекара: алдыңғы репликаның соңғы сөзі мен келесінің бірінші сөзі арасындағы ЕҢ ТЫНЫШ нүкте (энергия, 10 мс);
4) кесу нүктесінде дыбыс деңгейін тексеру (сөз кесілмесін) → voice/mp3/NNN_voice.mp3, voice/emo_mp3/Exx_voice.mp3; есеп voice/split_<NN_voice>.txt."""
import sys, os, re, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
ep, name = sys.argv[1], sys.argv[2]; mdl = sys.argv[3] if len(sys.argv) > 3 else 'medium'
SR = 16000
rows = [l.rstrip('\n').split('\t') for l in open(f'{ep}/voice/order.tsv', encoding='utf-8')][1:]
rows = [(r[2], r[3]) for r in rows if r[0] == name + '.mp3']
src = f'{ep}/voice/full/{name}.mp3'; voice = name.split('_', 1)[1]
dec = lambda f, sr: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
x = dec(src, SR)
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', ' ', s.lower()).replace('-', ' ')).strip()
keep = lambda s: re.sub(r'[^а-яәіңғүұқөһёa-z ]', '', s)
# 1) ASR
m = WhisperModel(mdl, device='cpu', compute_type='int8')
seg, _ = m.transcribe(x, language='kk', beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
W = [(w.start, w.end, keep(norm(w.word))) for s in seg for w in s.words]
W = [w for w in W if w[2].strip()]
A = ''; At = []
for st, en, t in W:
    t = t.strip(); 
    if A: A += ' '; At.append((st, st))
    for k, ch in enumerate(t): A += ch; At.append((st + (en - st) * k / len(t), st + (en - st) * (k + 1) / len(t)))
# 2) күтілетін мәтін
E = ''; bounds = []
for i, (lid, txt) in enumerate(rows):
    t = re.sub(r' +', ' ', keep(norm(txt))).strip() or '·'
    if E: E += ' '
    a = len(E); E += t; bounds.append((a, len(E)))
sm = difflib.SequenceMatcher(None, E, A, autojunk=False)
mp = {}
for b in sm.get_matching_blocks():
    for k in range(b.size): mp[b.a + k] = b.b + k
def tmap(p, back):
    rng = range(p, -1, -1) if back else range(p, len(E))
    for q in rng:
        if q in mp: return At[mp[q]][1] if back else At[mp[q]][0]
    return None
# энергия (10 мс)
h = SR // 100; n = len(x) // h; e = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
es = np.convolve(e, np.ones(3) / 3, 'same'); peak = np.percentile(e, 95)
cuts = [0.0]; rep = []
for i in range(len(rows) - 1):
    t1 = tmap(bounds[i][1] - 1, True); t2 = tmap(bounds[i + 1][0], False)
    if t1 is None or t2 is None or t2 < t1: t1, t2 = (t1 or t2 or cuts[-1]), (t2 or t1 or cuts[-1])
    lo, hi = int((min(t1, t2) - 0.12) * 100), int((max(t1, t2) + 0.12) * 100)
    lo = max(lo, int(cuts[-1] * 100) + 10); hi = max(hi, lo + 3)
    w = es[lo:hi]; j = lo + int(np.argmin(w))
    # ең ұзын тыныш аралықтың ортасы (ең тыныш деңгейден +4 дБ шегінде)
    q = w <= w.min() + 4; best = (0, j)
    k = 0
    while k < len(q):
        if q[k]:
            s0 = k
            while k < len(q) and q[k]: k += 1
            if k - s0 > best[0]: best = (k - s0, lo + (s0 + k) // 2)
        else: k += 1
    j = best[1]; cuts.append(j / 100); rep.append((rows[i][0], rows[i + 1][0], round(t1, 2), round(t2, 2), round(j / 100, 2), round(float(es[j] - peak), 1), best[0] * 10))
cuts.append(len(x) / SR)
# 3) жазу (бастапқы сапада, 44.1/48 кГц)
full = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
os.makedirs(f'{ep}/voice/mp3', exist_ok=True); os.makedirs(f'{ep}/voice/emo_mp3', exist_ok=True)
out = []
for i, (lid, txt) in enumerate(rows):
    a, b = cuts[i], cuts[i + 1]; d = f'{ep}/voice/emo_mp3' if lid.startswith('E') else f'{ep}/voice/mp3'
    f = f'{d}/{lid}_{voice}.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-af', f'afade=t=in:d=0.02,afade=t=out:st={max(0, b - a - 0.03):.3f}:d=0.03', '-c:a', 'libmp3lame', '-q:a', '2', f], check=True)
    out.append(f'{lid}\t{a:7.2f}–{b:7.2f}\t{b - a:5.2f} с\t{txt[:60]}')
R = [f'# {name}: {len(rows)} бөлік, ASR сөздері {len(W)}, теңестіру {sm.ratio():.2f}', '## шекаралар: алдыңғы→келесі | сөз соңы | келесі сөз басы | кесу | деңгей (дБ, шыңнан) | тыныштық (мс)']
R += [f'{a}→{b}\t{t1}\t{t2}\t{c}\t{db}\t{ms}' + ('\t⚠ ТЫНЫШ ЕМЕС' if db > -30 else '\t⚠ ҚЫСҚА' if ms < 40 else '') for a, b, t1, t2, c, db, ms in rep]
R += ['## бөліктер'] + out
open(f'{ep}/voice/split_{name}.txt', 'w', encoding='utf-8').write('\n'.join(R) + '\n'); print('\n'.join(R[:2] + [r for r in R if '⚠' in r]), '\nok', len(rows))
