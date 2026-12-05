#!/usr/bin/env python3
"""Синтез собственных SFX канала (без чужих прав): rain, thunder, strike, creak, snap, growl, scrape, thump, rope.
python3 tools/synth_sfx.py <outdir>  → <outdir>/<name>.mp3"""
import numpy as np, subprocess, sys, os, wave
SR = 44100; R = np.random.default_rng(7)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def lp(x, a):  # однополюсный ФНЧ, a=0..1 (меньше — темнее)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, fc):  # быстрый ФНЧ через FFT
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(x))
def bp(x, lo, hi): return hpf(lpf(x, hi), lo)
def env(n, a, d):  # атака/спад в секундах
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def save(name, x, stereo=None):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    if stereo is None: st = np.stack([x, x], 1)
    else: st = np.stack([x, stereo / (np.max(np.abs(stereo)) + 1e-9) * 0.89], 1)
    raw = (st * 32767).astype('<i2').tobytes(); wav = f'{out}/{name}.wav'
    with wave.open(wav, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(raw)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-b:a', '192k', f'{out}/{name}.mp3'], check=True); os.remove(wav); print(name, round(len(x) / SR, 1), 's')
def n(sec): return R.standard_normal(int(round(sec * SR)))
# дождь: шум + капли; плавная петля 20 с
def rain_ch():
    L = 20; base = bp(n(L), 500, 7000) * 0.5 + lpf(n(L), 900) * 0.6
    drops = np.zeros(L * SR)
    for _ in range(L * 90):
        p = R.integers(0, L * SR - 2000); k = R.uniform(0.2, 1.0); f = R.uniform(1800, 5000)
        t = np.arange(1500) / SR; drops[p:p + 1500] += k * np.sin(2 * np.pi * f * t) * np.exp(-t / 0.004)
    x = base + drops * 0.6; fade = int(SR * 1.0); x[:fade] = x[:fade] * np.linspace(0, 1, fade) + x[-fade:] * np.linspace(1, 0, fade); return x[:-fade]
save('rain', rain_ch(), rain_ch())
# гром: далёкий раскат 6 с
t = np.arange(6 * SR) / SR; m = 1 + 0.6 * np.sin(2 * np.pi * 1.7 * t) * np.sin(2 * np.pi * 0.6 * t)
th = lpf(n(6), 160) * env(6 * SR, 0.15, 1.6) * m + lpf(n(6), 600) * env(6 * SR, 0.02, 0.25) * 0.5
save('thunder', th)
# удар молнии: треск + тяжёлый раскат 5 с
cr = hpf(n(5), 1500) * env(5 * SR, 0.001, 0.06) * 1.5
for k in range(6): s = int(R.uniform(0.0, 0.25) * SR); cr[s:s + 900] += hpf(n(900 / SR), 1000) * np.exp(-np.arange(900) / 200) * 2
st = cr + lpf(n(5), 120) * env(5 * SR, 0.03, 1.3) * 2.5 + lpf(n(5), 400) * env(5 * SR, 0.01, 0.4)
save('strike', st)
# скрип дерева 2.5 с: импульсный тон с плавающей частотой
t = np.arange(int(2.5 * SR)) / SR; f0 = 90 + 40 * np.sin(2 * np.pi * 0.7 * t) + 25 * np.sin(2 * np.pi * 2.3 * t)
ph = 2 * np.pi * np.cumsum(f0) / SR; pulses = (np.sin(ph) > 0.97).astype(float)
cre = bp(np.convolve(pulses, np.exp(-np.arange(300) / 40), 'same') + n(2.5) * 0.02, 300, 3500) * np.sin(np.pi * t / t[-1]) ** 0.5
save('creak', cre)
# треск ветки 1.2 с
sn = np.zeros(int(1.2 * SR))
for k in range(9): s = int((0.02 + k * 0.035 + R.uniform(0, 0.02)) * SR); L = int(SR * 0.03); sn[s:s + L] += bp(n(0.03), 800, 6000) * np.exp(-np.arange(L) / 300) * (1.5 - k * 0.12)
sn += lpf(n(1.2), 300) * env(len(sn), 0.01, 0.15) * 0.8
save('snap', sn)
# рык барса 2 с
t = np.arange(2 * SR) / SR; f0 = 70 + 15 * np.sin(2 * np.pi * 3 * t); ph = 2 * np.pi * np.cumsum(f0) / SR
gr = (np.sign(np.sin(ph)) * 0.5 + np.sin(ph * 2) * 0.3) * (0.6 + 0.4 * np.abs(lpf(n(2), 30)) * 8) + bp(n(2), 200, 1500) * 0.3
gr = lpf(gr, 1800) * np.minimum(1, t / 0.3) * np.minimum(1, (2 - t) / 0.6)
save('growl', gr)
# скольжение по коре 1.5 с
t = np.arange(int(1.5 * SR)) / SR; sc = bp(n(1.5), 400, 3000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.minimum(1, t / 0.05) * np.minimum(1, (1.5 - t) / 0.4)
save('scrape', sc)
# глухой удар/падение 1.2 с
t = np.arange(int(1.2 * SR)) / SR; th2 = np.sin(2 * np.pi * (55 + 60 * np.exp(-t / 0.05)) * t) * np.exp(-t / 0.2) + lpf(n(1.2), 500) * np.exp(-t / 0.08)
save('thump', th2)
# натяжение нити 2 с: тонкий скрип выше
t = np.arange(2 * SR) / SR; f0 = 420 + 120 * t + 30 * np.sin(2 * np.pi * 5 * t); ph = 2 * np.pi * np.cumsum(f0) / SR
rp = bp((np.sin(ph) > 0.9).astype(float), 600, 6000) * np.sin(np.pi * t / 2)
save('rope', rp)
