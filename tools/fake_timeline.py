# Озвучкаға дейінгі уақытша кесте: lines.py → video/src/<ep>/sentences.ts + env.json (кадр парақтары үшін)
# python3 tools/fake_timeline.py episodes/ep14-khan-kosh ep14 [TITLE_AFTER=008]
import sys, json, re, math, importlib.util, os
d, ep = sys.argv[1], sys.argv[2]; ta = sys.argv[3] if len(sys.argv) > 3 else '008'
spec = importlib.util.spec_from_file_location('lines', f'{d}/lines.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
# эмоциялар (audio/emo.json бар болса) — реплика ретінде қосылады (build_lines сияқты)
emo = json.load(open(f'{d}/audio/emo.json')) if os.path.exists(f'{d}/audio/emo.json') else {}
items = []
for i, (v, txt, *_) in enumerate(m.L):
    n = f'{i+1:03d}'
    items += [(e, x['voice'], x['text']) for e, x in emo.items() if x.get('before') == n]
    items.append((n, v, txt))
    items += [(e, x['voice'], x['text']) for e, x in emo.items() if x.get('after') == n]
S, t = [], 0.3
for i, (n, v, txt) in enumerate(items):
    dur = max(1.0, len(txt) / (13.5 if v == 'НАРРАТОР' else 14.5) + 0.3)
    S.append({'id': n, 'voice': v, 'start': round(t, 3), 'end': round(t + dur, 3), 'chapter': m.CH.get(n), 'text': txt})
    t += dur + (0.6 if v != (items[i+1][1] if i + 1 < len(items) else v) else 0.4)
    if n == ta: t += 4.0
tot = t + 2
out = f'video/src/{ep}'
open(f'{out}/sentences.ts', 'w').write('// уақытша кесте tools/fake_timeline.py (озвучкаға дейін)\nexport const FPS = 30;\nexport const TOTAL_SEC = %.3f;\nexport const TOTAL_FRAMES = %d;\nexport type Sentence = {id: string; voice: string; start: number; end: number; chapter?: string | null; text: string};\nexport const sentences: Sentence[] = %s;\n' % (tot, math.ceil(tot * 30), json.dumps(S, ensure_ascii=False, indent=1)))
env = [0.0] * math.ceil(tot * 30)
for s in S:
    for f in range(int(s['start'] * 30), int(s['end'] * 30)): env[f] = round(0.35 + 0.35 * abs(math.sin(f * 0.9)) * (0.5 + 0.5 * math.sin(f * 0.23)), 2)
json.dump(env, open(f'{out}/env.json', 'w'))
print(len(S), 'реплика', '%.0f:%02.0f' % divmod(tot, 60))
