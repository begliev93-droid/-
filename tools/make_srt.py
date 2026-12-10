#!/usr/bin/env python3
"""make_srt.py <sentences.ts> <out.srt> [translation.json] — субтитры из таймингов (≤2 строки по ~42 знака).
С translation.json ({id: текст}) — тайминги те же, текст перевода."""
import json, re, sys
src = open(sys.argv[1], encoding='utf-8').read()
S = json.loads(src[src.index('sentences: Sentence[] = ') + len('sentences: Sentence[] = '):].rstrip().rstrip(';'))
if len(sys.argv) > 3:
    TR = json.load(open(sys.argv[3], encoding='utf-8'))
    miss = [s['id'] for s in S if s['id'] not in TR]
    assert not miss, ('нет перевода', miss)
    for s in S: s['text'] = TR[s['id']]
MAX = 84
def chunks(t):
    sents = re.findall(r'[^.!?…]+[.!?…»"]*\s*', t) or [t]
    out, cur = [], ''
    for s in sents:
        s = s.strip()
        if cur and len(cur) + 1 + len(s) > MAX: out.append(cur); cur = s
        else: cur = (cur + ' ' + s).strip()
    if cur: out.append(cur)
    res = []
    for c in out:
        while len(c) > MAX:
            cut = c.rfind(',', 0, MAX); cut = cut + 1 if cut > 30 else c.rfind(' ', 0, MAX)
            res.append(c[:cut].strip()); c = c[cut:].strip()
        res.append(c)
    return res
def wrap(c):
    if len(c) <= 42: return c
    mid = len(c) // 2; best = None
    for m in re.finditer(r'[.,!?—:]\s|\s', c):
        p = m.end(); sc = abs(p - mid) - (8 if m.group()[0] in '.,!?—:' else 0)
        if best is None or sc < best[0]: best = (sc, p)
    p = best[1]; return c[:p].strip() + '\n' + c[p:].strip()
def ts(x):
    ms = int(round(x * 1000)); return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)
n = 0; lines = []
for s in S:
    cs = chunks(s['text']); tot = sum(len(c) for c in cs); t = s['start']; dur = s['end'] - s['start']
    for c in cs:
        d = dur * len(c) / tot; n += 1
        lines.append('%d\n%s --> %s\n%s\n' % (n, ts(t), ts(t + d - 0.02), wrap(c))); t += d
open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(lines))
print(n, 'cues')
