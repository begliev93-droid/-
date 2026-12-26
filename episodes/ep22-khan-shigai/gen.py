# script.md генераторы (ep22): head.md + lines.py → script.md
import json
from lines import L, CH
EMO = json.load(open('audio/emo.json', encoding='utf-8'))
out = [open('head.md', encoding='utf-8').read().rstrip(), '']
for i, (v, t, d) in enumerate(L):
    n = f'{i+1:03d}'
    if n in CH: out += ['', f'## {CH[n]}']
    out.append(f'{n} | {v} | {t}')
    if d: out.append(f'> {d}')
    for k, e in EMO.items():
        if e['after'] == n: out.append(f"  ↳ ЭМОЦИЯ {k} | {e['voice']} | {e['text']} ({e.get('tag', '')}) — өз кадры")
open('script.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('ok', len(L), sum(len(t.split()) for _, t, _ in L), 'сөз')
