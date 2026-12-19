#!/usr/bin/env python3
"""Қолмен шекара (эмоция-дыбыстар үшін): python3 tools/recut_voice.py <ep> <NN_voice> t1 t2 ... (len(rows)-1 кесу нүктесі, сек).
Әр кесу нүктесінде деңгейді тексереді (шыңнан −30 дБ-ден қатты болса ⚠). voice/split_<NN_voice>.txt жаңартылады (manual)."""
import sys, os, subprocess, numpy as np
ep, name = sys.argv[1], sys.argv[2]; cuts_in = [float(a) for a in sys.argv[3:]]
rows = [l.rstrip('\n').split('\t') for l in open(f'{ep}/voice/order.tsv', encoding='utf-8')][1:]
rows = [(r[2], r[3]) for r in rows if r[0] == name + '.mp3']; assert len(cuts_in) == len(rows) - 1, (len(cuts_in), len(rows))
src = f'{ep}/voice/full/{name}.mp3'; voice = name.split('_', 1)[1]; SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
h = SR // 100; n = len(x) // h; e = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9); peak = np.percentile(e, 95)
cuts = [0.0] + cuts_in + [len(x) / SR]; R = [f'# {name}: {len(rows)} бөлік — ҚОЛМЕН шекаралар (recut_voice.py)']
for i, (lid, txt) in enumerate(rows):
    a, b = cuts[i], cuts[i + 1]; d = f'{ep}/voice/emo_mp3' if lid.startswith('E') else f'{ep}/voice/mp3'; os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-af', f'afade=t=in:d=0.02,afade=t=out:st={max(0, b - a - 0.03):.3f}:d=0.03', '-c:a', 'libmp3lame', '-q:a', '2', f'{d}/{lid}_{voice}.mp3'], check=True)
    lv = '' if i == 0 else f'\tкесу {a:.2f}: {e[int(a * 100)] - peak:.0f} дБ' + (' ⚠' if e[int(a * 100)] - peak > -30 else '')
    R.append(f'{lid}\t{a:7.2f}–{b:7.2f}\t{b - a:5.2f} с\t{txt[:60]}{lv}')
open(f'{ep}/voice/split_{name}.txt', 'w', encoding='utf-8').write('\n'.join(R) + '\n'); print('\n'.join(R))
