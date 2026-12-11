#!/usr/bin/env python3
"""Свои SFX для ep13 «Жоғалған әмиян» (без чужих прав): сиыр, тауық, балапан, шығыр, су, алтын төгілуі, жалғыз тиын.
python3 tools/synth_sfx_ep13.py <outdir>"""
import numpy as np, sys, importlib.util
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep13', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']  # ep12 модулін көмекші ретінде жүктейміз (оның файлдары _tmp12-ге)
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
from types import SimpleNamespace
s12.out = out; R = np.random.default_rng(13); SR = s12.SR; T, n, lpf, hpf, bp, add, fade, save, coin = s12.T, s12.n, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.coin

def formant_voice(f0, dur, formants, vib=0.0, noise=0.02):
    t = T(dur); ph = 2 * np.pi * np.cumsum(f0(t) * (1 + vib * np.sin(2 * np.pi * 5 * t))) / SR
    src = sum(np.sin(k * ph) / k for k in range(1, 40)) + n(dur) * noise
    y = np.zeros_like(t)
    for fc, bw, a in formants: y += a * bp(src, fc - bw, fc + bw)
    return y
# сиыр мөңіреуі: «мө-ө-ө»
def moo():
    d = 1.9; f0 = lambda t: 105 + 40 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7 - 20 * (t / d)
    y = formant_voice(f0, d, [(420, 120, 1), (800, 150, .6), (2400, 300, .15)], vib=0.01, noise=0.05)
    env = np.minimum(1, T(d) / 0.15) * np.minimum(1, (d - T(d)) / 0.5); return fade(y * env, 0.02, 0.1)
# тауық қыт-қыты
def cluck():
    buf = np.zeros(int(2.4 * SR)); at = 0.05
    for i in range(7):
        d = R.uniform(0.07, 0.12) if i < 6 else 0.35; f = 620 * R.uniform(.9, 1.15) if i < 6 else 720
        f0 = (lambda t, f=f, d=d: f * (1 + 0.4 * np.exp(-t / 0.02)) * (1 - 0.15 * t / d))
        y = formant_voice(f0, d, [(900, 200, 1), (1800, 300, .5)], noise=0.15) * np.hanning(int(round(d * SR)))
        add(buf, y, at); at += d + R.uniform(0.05, 0.12)
    return buf
# балапан шиқылы
def peep():
    buf = np.zeros(int(1.6 * SR)); at = 0.05
    for i in range(6):
        d = R.uniform(0.08, 0.13); t = T(d); f = 3300 + 900 * np.sin(np.pi * t / d) * R.uniform(.7, 1.1)
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.hanning(len(t)); add(buf, y, at); at += d + R.uniform(0.06, 0.2)
    return buf
# ағаш шығыр сықыры (айналу)
def windlass():
    d = 3.0; buf = np.zeros(int(d * SR))
    for i in range(int(d / 0.42)):
        g = n(0.18) * np.exp(-T(0.18) / 0.05); f = 380 * R.uniform(.85, 1.15)
        y = bp(g, f * 0.8, f * 1.4) + 0.4 * np.sin(2 * np.pi * f * 2.1 * T(0.18)) * np.exp(-T(0.18) / 0.04)
        add(buf, y, i * 0.42 + R.uniform(0, 0.05))
    return buf * 0.8 + lpf(n(d), 300) * 0.05
# шелектегі су шылпылы
def water():
    d = 1.6; buf = lpf(n(d), 1800) * 0.08 * np.exp(-T(d) / 0.7)
    for i in range(14):
        dd = 0.06; f0 = R.uniform(500, 1400); t = T(dd); y = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2 * t / dd)) / SR) * np.exp(-t / 0.02)
        add(buf, y * R.uniform(.2, .6), R.uniform(0, d - 0.1))
    return buf
# алтын кілемге төгіледі (көп тиын, жұмсақ)
def spill():
    d = 2.2; buf = np.zeros(int(d * SR))
    for i in range(90): add(buf, lpf(coin(R.uniform(.3, 1), R.uniform(2600, 3800)), 6000) * np.exp(-i / 60), R.uniform(0, 1.2) ** 1.6)
    return buf
def clink():
    buf = np.zeros(int(0.6 * SR)); add(buf, coin(1, 3000), 0.01); return buf
for name, f in [('c1_moo', moo), ('c2_cluck', cluck), ('c3_peep', peep), ('c4_windlass', windlass), ('c5_water', water), ('c6_spill', spill), ('c7_clink', clink)]:
    save(name, f())
