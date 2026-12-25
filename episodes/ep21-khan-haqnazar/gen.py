# script.md генераторы (ep21): head.md + lines.py → script.md
from lines import L, CH
out = [open('head.md', encoding='utf-8').read().rstrip(), '']
for i, (v, t, d) in enumerate(L):
    n = f'{i+1:03d}'
    if n in CH: out += ['', f'## {CH[n]}']
    out.append(f'{n} | {v} | {t}')
    if d: out.append(f'> {d}')
open('script.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('ok', len(L), sum(len(t.split()) for _, t, _ in L), 'сөз')
