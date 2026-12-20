#!/usr/bin/env python3
"""season_srt.py — 1-маусым (ep14–ep18) біріккен фильмге 5 тілде субтитр.
Тайминг: әр серияның sentences.ts + серия басталатын ығысу (алдыңғы серия mp4 ұзақтығының қосындысы, арада үзіліс жоқ).
Аударма: episodes/khanate/s1_tv/tr/epNN.tsv (id, ru, en, uz, ky). Қазақшасы — sentences.ts-тің өзі."""
import csv, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EPS = [('14', 'ep14_upload_v2.mp4'), ('15', 'ep15_upload.mp4'), ('16', 'ep16_upload.mp4'), ('17', 'ep17_upload.mp4'), ('18', 'ep18_upload.mp4')]
LANGS = ['kk', 'ru', 'en', 'uz', 'ky']
OUT = os.path.join(ROOT, 'episodes/khanate/s1_tv')
src = open(os.path.join(ROOT, 'tools/make_srt.py'), encoding='utf-8').read()
import re
ns = {"re": re}
exec(src[src.index('MAX = 84'):src.index('n = 0; lines = []')], ns)
chunks, wrap, ts = ns['chunks'], ns['wrap'], ns['ts']

def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'video/out', f)]))

cues = {l: [] for l in LANGS}
off = 0.0; starts = []
for ep, mp4 in EPS:
    s = open(os.path.join(ROOT, f'video/src/ep{ep}/sentences.ts'), encoding='utf-8').read()
    S = json.loads(s[s.index('sentences: Sentence[] = ') + len('sentences: Sentence[] = '):].rstrip().rstrip(';'))
    TR = {r[0]: r[1:] for r in csv.reader(open(os.path.join(OUT, f'tr/ep{ep}.tsv'), encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE)}
    starts.append(off)
    for se in S:
        texts = {'kk': se['text'], **dict(zip(LANGS[1:], TR[se['id']]))}
        for l in LANGS:
            cs = chunks(texts[l]); tot = sum(len(c) for c in cs); t = se['start'] + off; d0 = se['end'] - se['start']
            for c in cs:
                d = d0 * len(c) / tot
                cues[l].append((t, t + d - 0.02, wrap(c))); t += d
    off += dur(mp4)
for l in LANGS:
    with open(os.path.join(OUT, f'season1_{l}.srt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join('%d\n%s --> %s\n%s\n' % (i + 1, ts(a), ts(b), c) for i, (a, b, c) in enumerate(cues[l])))
    print(l, len(cues[l]), 'cues')
print('серия басталуы:', [ts(x)[:8] for x in starts], 'барлығы', ts(off)[:8])
