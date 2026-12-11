#!/usr/bin/env python3
"""Эмоция дыбыстары (өзіміз синтездейміз, авторлық құқықсыз): күлкі, ішек-сілесі қата күлу, кеңк-кеңк, бала күлкісі,
ауыр күрсіну, шошу (ішке тыныс), «һм», жылау өксігі, жұтыну, «а!», «тц».
Формант-синтез: дауыс көзі (глоттальді импульс, джиттер) + F1–F4 резонаторлары + аспирация шуы.
python3 tools/synth_emo.py <outdir>"""
import numpy as np, subprocess, sys, os, wave
SR = 44100; R = np.random.default_rng(7)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
V = {'a': [(780, 90), (1250, 110), (2550, 160), (3500, 250)], 'e': [(520, 80), (1800, 110), (2550, 160), (3500, 250)],
     'i': [(320, 70), (2250, 120), (3000, 180), (3700, 250)], 'o': [(500, 80), (900, 100), (2500, 160), (3400, 250)],
     'y': [(380, 80), (1300, 110), (2300, 160), (3400, 250)], 'm': [(260, 60), (1100, 300), (2600, 400), (3600, 500)]}

def reson(x, f, bw):
    r = np.exp(-np.pi * bw / SR); c1 = 2 * r * np.cos(2 * np.pi * f / SR); c2 = -r * r; g = 1 - r
    y = np.zeros_like(x); y1 = y2 = 0.0
    for i in range(len(x)):
        v = g * x[i] + c1 * y1 + c2 * y2; y[i] = v; y2 = y1; y1 = v
    return y
def formant(x, vow, shift=1.0, gains=(1, .6, .35, .2)):
    return sum(gn * reson(x, f * shift, bw) for (f, bw), gn in zip(V[vow], gains))
def glottal(f0, jitter=0.02, open_q=0.6, breath=0.08):
    n = len(f0); f = f0 * (1 + jitter * R.standard_normal(n).cumsum() / np.sqrt(np.arange(1, n + 1)) * 0.3)
    ph = np.cumsum(f / SR) % 1.0; g = np.where(ph < open_q, np.sin(np.pi * ph / open_q) ** 2, 0.0)
    s = np.diff(g, prepend=0) * 30 + breath * R.standard_normal(n); return s
def env(n, a, d, shape=1.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-3)) * np.exp(-np.maximum(0, t - a) / d * shape); return e
def syl(vow, dur, f0a, f0b, amp=1.0, h=0.075, shift=1.0, breath=0.2, jit=0.03):
    nh = int(h * SR); nv = int(dur * SR)
    asp = formant(R.standard_normal(nh + nv) * 0.5, vow, shift, (1, .45, .12, .04)) * np.concatenate([np.linspace(0.2, 1, nh), np.exp(-np.arange(nv) / SR / 0.05)]) if nh else np.zeros(nv)
    f0 = np.linspace(f0a, f0b, nv); src = glottal(f0, jit, breath=breath)
    v = formant(src, vow, shift) * env(nv, 0.035, dur * 0.6)
    y = asp * 0.75; y[nh:] += v * 1.25; return y * amp
def put(buf, x, at):
    s = int(at * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s]
def breath_in(dur, amp=0.3, hi=True):
    x = R.standard_normal(int(dur * SR)); x = formant(x, 'i' if hi else 'a', 1.1); return x * np.sin(np.linspace(0, np.pi, len(x))) ** 0.7 * amp
def norm(x): return x / (np.max(np.abs(x)) + 1e-9)
def save(name, x):
    x = norm(x) * 0.9; x = np.concatenate([np.zeros(int(0.05 * SR)), x, np.zeros(int(0.15 * SR))])
    wav = f'{out}/{name}.wav'
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', 'highpass=f=70,loudnorm=I=-20:TP=-2', '-ar', '44100', '-ac', '2', '-b:a', '192k', f'{out}/{name}.mp3'], check=True)
    os.remove(wav); print(name, round(len(x) / SR, 2), 's')

def laugh(name, n, f0, rate, vow='a', shift=1.0, decay=0.88, end_breath=True, dur=0.11, tail=0.6, jit=0.03):
    L = n * rate + tail + 0.6; b = np.zeros(int(L * SR)); t = 0.0; amp = 1.0; f = f0
    for i in range(n):
        d = dur * R.uniform(0.85, 1.2); put(b, syl(vow, d, f * R.uniform(1.0, 1.08), f * 0.9, amp, h=0.075, shift=shift, jit=jit), t)
        t += rate * R.uniform(0.9, 1.12); amp *= decay; f *= R.uniform(0.95, 0.99)
    if end_breath: put(b, breath_in(0.45, 0.22), t + 0.05)
    save(name, b[:int((t + 0.6) * SR)])

# 1. ер адамның қарқылдап күлуі (Тоқбай, жұрт): «ха-ха-ха-ха»
laugh('e1_laugh_man', 8, 200, 0.18, 'a', 1.08, 0.9, dur=0.1)
# 2. жеңіл күлкі (Аяз жымиып): «хм-хм»
b = np.zeros(int(1.2 * SR)); put(b, syl('m', 0.12, 150, 130, 0.8, h=0.07, shift=1.0, breath=0.15), 0.0); put(b, syl('m', 0.1, 140, 125, 0.55, h=0.06, breath=0.15), 0.26); save('e2_chuckle', b)
# 3. сараң/қулық күлкі (Құлмырза): «хе-хе-хе», жоғарырақ
laugh('e3_laugh_sly', 5, 210, 0.2, 'e', 1.05, 0.85, end_breath=False, dur=0.11)
# 4. ішек-сілесі қата күлу (ұзақ, дем алып қайта)
b = np.zeros(int(4.2 * SR)); t = 0.0
for k, (n, f0) in enumerate([(7, 200), (6, 185)]):
    amp = 1.0
    for i in range(n):
        put(b, syl('a', 0.12 * R.uniform(0.85, 1.2), f0 * R.uniform(1, 1.1), f0 * 0.88, amp), t); t += 0.2 * R.uniform(0.9, 1.1); amp *= 0.92
    put(b, breath_in(0.4, 0.3), t + 0.02); t += 0.5
save('e4_laugh_big', b[:int((t + 0.3) * SR)])
# 5. бала күлкісі (сыңғырлаған)
laugh('e5_laugh_kid', 7, 330, 0.18, 'i', 1.3, 0.9, dur=0.11, jit=0.04)
# 6. әйел күлкісі (жұмсақ)
laugh('e6_laugh_woman', 6, 290, 0.16, 'e', 1.2, 0.88, dur=0.09)
# 7. ауыр күрсіну «һ-ааа»
n = int(1.3 * SR); x = formant(R.standard_normal(n), 'a', 0.95) * np.sin(np.linspace(0, np.pi, n)) ** 0.8 * np.linspace(1, 0.4, n)
v = formant(glottal(np.linspace(130, 105, n), breath=0.4), 'a') * 0.25 * np.sin(np.linspace(0, np.pi, n)) ** 2
pre = breath_in(0.5, 0.35); save('e7_sigh', np.concatenate([pre, np.zeros(int(0.08 * SR)), x * 0.6 + v]))
# 8. шошып ішке тыныс алу (gasp)
n = int(0.32 * SR); x = formant(R.standard_normal(n), 'a', 1.15) * env(n, 0.02, 0.18); v = formant(glottal(np.linspace(240, 300, n), breath=0.5), 'a', 1.1) * env(n, 0.03, 0.12) * 0.3
save('e8_gasp', x + v)
# 9. «һм?» — ойланып
n = int(0.55 * SR); f0 = np.concatenate([np.linspace(125, 118, n // 2), np.linspace(118, 160, n - n // 2)])
save('e9_hmm', formant(glottal(f0, breath=0.06), 'm') * env(n, 0.04, 0.5))
# 10. «һм.» — келіспей, төмен
n = int(0.5 * SR); save('e10_hmm_low', formant(glottal(np.linspace(120, 95, n), breath=0.06), 'm') * env(n, 0.04, 0.35))
# 11. өксік (жылау): дірілдеген ішке тыныстар + «ы-ы»
b = np.zeros(int(2.6 * SR)); t = 0.0
for i in range(4):
    nb = int(0.09 * SR); put(b, formant(R.standard_normal(nb), 'i', 1.1) * env(nb, 0.01, 0.05) * 0.5, t); t += 0.11
put(b, syl('y', 0.6, 260, 200, 0.7, h=0.03, breath=0.25, jit=0.08), t + 0.05); t += 0.8; put(b, breath_in(0.4, 0.3), t); save('e11_sob', b[:int((t + 0.5) * SR)])
# 12. жұтыну (gulp) — қорыққанда
n = int(0.22 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * (180 - 400 * tt) * tt) * env(n, 0.005, 0.05) + formant(R.standard_normal(n), 'o', 0.8) * env(n, 0.002, 0.02) * 0.4
save('e12_gulp', x)
# 13. «А!» — таңғалу
save('e13_ah', syl('a', 0.28, 220, 260, 1.0, h=0.03, jit=0.02))
# 14. «тц-тц» — сөгу
b = np.zeros(int(0.6 * SR))
for at in (0.0, 0.2):
    k = int(0.03 * SR); put(b, formant(R.standard_normal(k), 'i', 1.5, (0.2, 0.5, 1, 1)) * env(k, 0.001, 0.008), at)
save('e14_tsk', b)
# 15. қобалжыған күлкі (сасқанда): «хе... хе»
b = np.zeros(int(1.4 * SR)); put(b, syl('e', 0.08, 200, 180, 0.7, h=0.05, jit=0.08), 0); put(b, syl('e', 0.07, 190, 170, 0.5, h=0.05, jit=0.08), 0.38); put(b, R.standard_normal(int(0.25 * SR)) * 0.02, 0.6); save('e15_nervous', b)
