#!/usr/bin/env python3
"""Өз SFX «Қазақ хандығы» ep15 «Бетпақдала» (авторлық құқықсыз). Жұрт шуы ЖОҚ.
w1 құмды құйын (гүріл + құм сыбдыры), w2 шөл желі (жұмсақ, ыстық), w3 құмдағы адым, w4 садақ керілуі, w5 түнгі шөл (шегіртке сирек + жел).
python3 tools/synth_sfx_ep15.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep15', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1459); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
# w1 құйын: төмен гүріл + құм сыбдыры, толқынды, петля 16 с
L = 17.0; tt = T(L)
def storm(s):
    g = .6 + .4 * np.sin(2 * np.pi * (.11 * tt + s)) * np.sin(2 * np.pi * (.043 * tt + 2 * s))
    return lpf(n(L), 260) * g * 1.4 + bp(n(L), 300, 1200) * g * .5 + bp(n(L), 2500, 8000) * g ** 2 * .35
save('w1_sandstorm', loopify(storm(0)), loopify(storm(.37)))
# w2 шөл желі: жұмсақ, сирек екпін, петля 18 с
L = 19.0; tt = T(L)
def wnd(s):
    g = .35 + .65 * (.5 + .5 * np.sin(2 * np.pi * (.06 * tt + s))) ** 2
    return lpf(n(L), 420) * g * .7 + bp(n(L), 1500, 4500) * g ** 3 * .08
save('w2_desertwind', loopify(wnd(0)), loopify(wnd(.5)))
# w3 құмдағы адым: жұмсақ сырт, петля 4 с
L = 4.4; c = np.zeros(int(L * SR)); t0 = .05
while t0 < L - .3:
    d = .2; t = T(d); y = bp(n(d), 250, 3000) * np.exp(-t / .05) + lpf(n(d), 200) * np.exp(-t / .03) * .6
    add(c, y * R.uniform(.6, 1), t0); t0 += .55 + R.uniform(-.04, .04)
save('w3_sandsteps', loopify(c, .3))
# w4 садақ керілуі: ағаш сықыры + кіріш
d = 1.2; t = T(d); y = np.zeros(len(t))
for k in range(9): add(y, bp(n(.06), 400 + k * 60, 2200) * np.exp(-T(.06) / .02) * .5, .05 + k * .11)
y += np.sin(2 * np.pi * np.cumsum(180 + 60 * t) / SR) * .05 * np.sin(np.pi * t / d)
save('w4_bow', fade(y, .01, .1))
# w5 түнгі шөл: сирек шегіртке + әлсіз жел, петля 14 с
L = 15.0; tt = T(L); x = lpf(n(L), 300) * .25
for k in range(26):
    t0 = R.uniform(0, L - 1); f0 = R.uniform(3800, 4600); d = R.uniform(.3, .7); t = T(d)
    add(x, np.sin(2 * np.pi * f0 * t) * (np.sin(2 * np.pi * 28 * t) > .2) * np.sin(np.pi * t / d) * .06, t0)
save('w5_desertnight', loopify(x), loopify(np.roll(x, 3000)))
