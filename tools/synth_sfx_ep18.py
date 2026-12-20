#!/usr/bin/env python3
"""Өз SFX ep18 «Сауран» (авторлық құқықсыз). Жұрт шуы ЖОҚ, адам дауысы ЖОҚ.
y1 алыстағы шайқас (болат сыңғыры + аттардың дүрсілі, айқайсыз), y2 кәріздегі су (тамшы + жерасты сарқырауы, жаңғырық, петля),
y3 бақа «бақ-бақ», y4 бесік сықыры (тербелгенде, петля).
python3 tools/synth_sfx_ep18.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep18', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1470); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
def echo(y, d=.18, g=.35, k=4):
    z = y.copy()
    for i in range(1, k + 1):
        s = int(d * i * SR); z[s:] += y[:len(y) - s] * g ** i
    return z
# y1 алыстағы шайқас: төмен дүрсіл + сирек болат сыңғыры (алыс → LPF), 12 с петля
L = 12.5; tt = T(L)
y = lpf(n(L), 160) * (.5 + .2 * np.sin(2 * np.pi * .23 * tt))
for k in range(70):
    t0 = R.uniform(0, L - .6); d = .5; t = T(d); f0 = R.uniform(1800, 3400)
    ring = (np.sin(2 * np.pi * f0 * t) + .6 * np.sin(2 * np.pi * f0 * 1.51 * t) + .3 * np.sin(2 * np.pi * f0 * 2.37 * t)) * np.exp(-t / .09)
    add(y, lpf(ring + bp(np.random.default_rng(k).standard_normal(len(t)), 2000, 6000) * np.exp(-t / .01) * .5, 2500) * R.uniform(.05, .18), t0)
save('y1_battle', loopify(lpf(y, 3000)))
# y2 кәріз: жерасты ағысы (тұйық, жаңғырықты) + тамшылар, 10 с петля
L = 10.5; tt = T(L)
y = bp(n(L), 250, 1200) * .25 * (1 + .15 * np.sin(2 * np.pi * .4 * tt)) + bp(n(L), 1500, 4000) * .04
for k in range(26):
    t0 = R.uniform(0, L - .3); d = .25; t = T(d); f0 = R.uniform(700, 1500)
    add(y, np.sin(2 * np.pi * (f0 + 900 * t) * t) * np.exp(-t / .03) * R.uniform(.2, .45), t0)
save('y2_kariz', loopify(echo(y, .21, .3, 5)))
# y3 бақа: екі рет «бақ» — 110 Гц негізгі, 30 Гц импульстер, резонанс
d = 1.5; c = np.zeros(int(d * SR))
for t0 in (.05, .55, .75):
    dd = .22; t = T(dd); pulse = (np.sin(2 * np.pi * 32 * t) > .2).astype(float)
    tone = np.sign(np.sin(2 * np.pi * 115 * t)) * .5 + np.sin(2 * np.pi * 230 * t)
    add(c, bp(tone * pulse, 150, 1400) * np.sin(np.pi * t / dd) * .6, t0)
save('y3_frog', fade(c, .005, .2))
# y4 бесік сықыры: тербелген сайын ағаштың «сықыр-сықыр»ы, 2.6 с период, 10.4 с петля
L = 10.4; y = np.zeros(int(L * SR))
for k in range(8):
    t0 = k * 1.3 + .05; dd = .32; t = T(dd); f0 = 520 + 120 * (k % 2)
    fr = f0 * (1 + .25 * np.sin(2 * np.pi * 3 * t)); ph = 2 * np.pi * np.cumsum(fr) / SR
    sq = np.sin(ph) * (1 + .6 * np.sin(2 * np.pi * 47 * t)) * np.sin(np.pi * t / dd) ** 2
    add(y, bp(sq + n(dd) * .1, 300, 2500) * .25, t0)
save('y4_cradle', loopify(y))
