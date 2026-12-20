#!/usr/bin/env python3
"""ASR тексеру + шет тексеру (ep18): әр бөліктің БІРІНШІ және СОҢҒЫ сөзі сценарийге сай ма, көршінің сөзі кіріп кетпеді ме.
python3 tools/asr_edges.py <ep_dir> [model] → voice/asr_edges.txt"""
import sys, os, re, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
ep = sys.argv[1]; mdl = sys.argv[2] if len(sys.argv) > 2 else 'medium'
rows = [l.rstrip('\n').split('\t') for l in open(f'{ep}/voice/order.tsv', encoding='utf-8')][1:]
norm = lambda s: re.sub(r'[^а-яәіңғүұқөһё ]', '', re.sub(r'\[[^\]]*\]', ' ', s.lower()).replace('-', ' ')).split()
sim = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio()
m = WhisperModel(mdl, device='cpu', compute_type='int8'); out = []
for fn, _, lid, txt in rows:
    v = fn[3:-4]; f = f'{ep}/voice/{"emo_mp3" if lid.startswith("E") else "mp3"}/{lid}_{v}.mp3'
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    seg, _ = m.transcribe(x, language='kk', beam_size=5, vad_filter=False, condition_on_previous_text=False)
    hyp = ' '.join(s.text for s in seg).strip(); a, b = norm(txt), norm(hyp)
    r = sim(' '.join(a), ' '.join(b))
    if lid.startswith('E'): fl = 'emo'; s1 = s2 = 1
    else:
        s1 = max([sim(a[0], w) for w in b[:2]] or [0]); s2 = max([sim(a[-1], w) for w in b[-2:]] or [0])
        fl = 'ok' if r >= .75 and s1 >= .55 and s2 >= .55 else '⚠'
    out.append(f'{lid} {fl} sim={r:.2f} first={s1:.2f} last={s2:.2f} dur={len(x)/16000:.2f}\n   ТЕКСТ: {txt}\n   ASR:   {hyp}')
    print(out[-1], flush=True)
open(f'{ep}/voice/asr_edges.txt', 'w').write('\n'.join(out) + '\n')
