#!/usr/bin/env python3
"""build_trailer.py — Shorts-трейлер «Ер Төстік» из 5 серий: вырезает куски (fg 1080x1100 кроп по персонажу + bg),
пишет video/src/trailer/clips.json (тайминги, субтитры) и синтезирует whoosh/boom."""
import json, re, subprocess, os, numpy as np, wave
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
F = {1: 'video/out/ep01_1080p_upload_v3.mp4', 2: 'video/out/ep02_1080p_upload_v4.mp4', 3: 'video/out/ep03_1080p_upload.mp4',
     4: 'video/out/ep04_upload.mp4', 5: 'video/out/ep05_upload.mp4'}
# серия, от, до, центр кадра по X (в исходном 1920), sfx
CL = [(2,'101','101',760,'boom'),(2,'103','103',960,''),
      (1,'001','002',900,''),(1,'004','004',900,''),
      (2,'073','074',1000,'boom'),(2,'088','088',1020,''),(2,'142','144',760,''),(2,'166','166',1060,''),(2,'169','169',760,''),(2,'176','177',960,'rumble'),
      (3,'019','019',960,'hiss'),(3,'065','065',960,''),(3,'075','075',1390,'boom'),(3,'131','133',800,'boom'),(4,'021','021',1100,''),
      (4,'104','104',1150,'boom'),(5,'008','008',900,''),(5,'010','010',900,'boom'),(5,'122','122',880,'boom'),(5,'143','143',960,'')]
# ВАЖНО: в ep04/ep05 реплики РАССКАЗЧИКА выровнены со сдвигом (хвосты соседних фраз в слотах) — для нарезки брать только диалоговые голоса.
FPS = 30; PRE, POST = 0.12, 0.25
SS = {}
for e in range(1, 6):
    t = open(f'video/src/ep0{e}/sentences.ts').read(); SS[e] = {s['id']: s for s in json.loads(t[t.index('= [') + 2:t.rindex(']') + 1])}
def chunks(t, M=46):
    ws = t.split(); out = []; cur = ''
    for w in ws:
        if cur and (len(cur) + 1 + len(w) > M or re.search(r'[.!?…]$', cur) and len(cur) > 14): out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    out.append(cur); return out
def wrap(c, W=24):
    if len(c) <= W: return [c]
    mid = len(c) // 2; sp = [m.start() for m in re.finditer(' ', c)]; p = min(sp, key=lambda i: abs(i - mid))
    return [c[:p], c[p + 1:]]
clips = []
for k, (e, a, b, cx, sfx) in enumerate(CL):
    ids = sorted(i for i in SS[e] if a <= i <= b)
    t0 = SS[e][a]['start'] - PRE; t1 = SS[e][b]['end'] + POST; n = round((t1 - t0) * FPS); d = n / FPS
    subs = []
    for i in ids:
        s = SS[e][i]; cs = chunks(s['text']); tot = sum(len(c) for c in cs); t = s['start'] - t0; dur = s['end'] - s['start']
        for c in cs:
            dd = dur * len(c) / tot; subs.append({'f': round(t * FPS), 't': round((t + dd) * FPS), 'l': wrap(c), 'v': s['voice']}); t += dd
    sc = 1100 / 1080; x = int(min(max(cx * sc - 540, 0), 1920 * sc - 1080))
    fg, bg = f'video/public/trailer/c{k:02d}.mp4', f'video/public/trailer/b{k:02d}.mp4'
    if not os.path.exists(fg):
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-i', F[e], '-t', f'{d:.3f}', '-an', '-vf', f'scale=-2:1100,crop=1080:1100:{x}:0,fps=30',
                        '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', fg], check=True)
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-i', F[e], '-t', f'{d:.3f}', '-an', '-vf', 'scale=-2:960,crop=540:960,gblur=sigma=14,eq=brightness=-0.2:saturation=1.2,fps=30',
                        '-c:v', 'libx264', '-crf', '26', '-preset', 'fast', '-pix_fmt', 'yuv420p', bg], check=True)
    vw = f'video/public/trailer/v{k:02d}.wav'
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', f'video/public/ep0{e}/voice.mp3', '-ss', f'{t0:.3f}', '-t', f'{d:.3f}', '-ac', '2', '-ar', '48000', vw], check=True)
    clips.append({'voice': vw[13:], 'ep': e, 'frames': n, 'vstart': round(t0 * FPS), 'fg': fg[13:], 'bg': bg[13:], 'subs': subs, 'sfx': sfx})
    print(k, e, a, b, f'{d:.2f}s')
json.dump(clips, open('video/src/trailer/clips.json', 'w'), ensure_ascii=False, indent=1)
print('total', sum(c['frames'] for c in clips) / FPS)
# --- синтез SFX ---
R = 44100
def save(fn, x):
    x = (x / max(1e-9, np.abs(x).max()) * 0.9 * 32767).astype(np.int16)
    with wave.open(fn, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(x.tobytes())
rng = np.random.default_rng(7); t = np.arange(int(R * 0.7)) / R
nz = rng.standard_normal(len(t)); env = np.exp(-((t - 0.42) / 0.16) ** 2)
# whoosh: шум с плавающей полосой (простая 1-полюсная фильтрация с меняющимся коэффициентом)
y = np.zeros_like(nz); s = 0
for i, v in enumerate(nz):
    a = 0.02 + 0.25 * env[i]; s += a * (v - s); y[i] = s
save('video/public/trailer/whoosh.wav', y * env)
t = np.arange(int(R * 1.6)) / R
boom = np.sin(2 * np.pi * (38 + 40 * np.exp(-t * 9)) * t) * np.exp(-t * 2.6) + 0.35 * rng.standard_normal(len(t)) * np.exp(-t * 30)
save('video/public/trailer/boom.wav', boom)
