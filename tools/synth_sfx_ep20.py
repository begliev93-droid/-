#!/usr/bin/env python3
"""Өз SFX ep20 «Қасым хан» (авторлық құқықсыз). Жұрт шуы ЖОҚ, адам дауысы ЖОҚ.
a1 құрғақ далада шапқан үлкен үйір (көп тұяқ, төмен гүріл, петля), a2 күрекпен жер қазу (топырақ сусуы),
a3 кірпіш қалау (кірпіштің тықылы + мастерок), a4 ауыр ағаш қақпа (сықыр + тоқтау), a5 ұсақ тастар (тық-тық).
python3 tools/synth_sfx_ep20.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep20', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1513); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
# a1 үйір: 14 ат, әр аттың 4 тұяғы (галоп ырғағы), құрғақ жердің тұйық дүрсілі + шаң сыбдыры; 10 с петля
L = 10.0; y = lpf(n(L), 70) * .25 + bp(n(L), 400, 1800) * .02
for h in range(14):
    per = R.uniform(.36, .44); ph = R.uniform(0, per); g = R.uniform(.25, 1)
    for k in range(int(L / per) + 1):
        for o in (0, .06, .15, .21):
            t0 = ph + k * per + o + R.uniform(-.008, .008)
            if t0 > L - .15: continue
            dd = .12; t = T(dd)
            add(y, (lpf(n(dd), 180) * np.exp(-t / .035) * .9 + bp(n(dd), 600, 2500) * np.exp(-t / .012) * .12) * g, t0)
save('a1_herd', loopify(lpf(y, 5000)))
# a2 күрек: темір жүздің жерге кіруі (қысқа соққы) + топырақ сусуы; 4 рет, 6 с
d = 6.0; y = np.zeros(int(d * SR))
for k in range(4):
    t0 = .3 + k * 1.45; dd = .9; t = T(dd)
    stab = bp(n(.08), 1200, 5000) * np.exp(-T(.08) / .015) * .5 + lpf(n(.08), 300) * np.exp(-T(.08) / .02) * .6
    add(y, stab, t0)
    pour = bp(n(dd), 800, 6000) * np.exp(-t / .3) * (np.abs(np.sin(np.pi * t * 9)) ** 2) * .25
    add(y, pour, t0 + .45)
save('a2_spade', fade(y, .01, .3))
# a3 кірпіш қалау: тық (кірпіш үстіне кірпіш) + мастерок сырылы; 8 с петля
L = 8.0; y = np.zeros(int(L * SR))
for k in range(8):
    t0 = .2 + k * 1.0; dd = .06; t = T(dd)
    add(y, (bp(n(dd), 700, 3000) * .6 + np.sin(2 * np.pi * 900 * t) * .2) * np.exp(-t / .012), t0)
    add(y, bp(n(.35), 2000, 7000) * np.sin(np.pi * T(.35) / .35) * .08, t0 + .35)
save('a3_brick', loopify(y))
# a4 ағаш қақпа: баяу сықыр (жиілігі өзгеретін үйкеліс) + соңында ауыр тоқтау; 3.5 с
d = 3.5; t = T(d); y = np.zeros(len(t))
f = 180 + 90 * np.sin(2 * np.pi * .35 * t) + 40 * np.sin(2 * np.pi * 1.7 * t)
cr = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 23 * t))) * .12
cr = bp(cr + bp(n(d), 300, 2000) * .03, 120, 3000) * np.clip(t / .2, 0, 1) * np.clip((2.9 - t) / .2, 0, 1)
add(y, cr, 0); add(y, lpf(n(.4), 120) * np.exp(-T(.4) / .08) * 1.2, 2.9)
save('a4_gate', fade(y, .01, .2))
# a5 ұсақ тастар: жерге қойылған тастардың тықылы, 5 с
d = 5.0; y = np.zeros(int(d * SR))
for k in range(12):
    dd = .04; tt = T(dd); fr = R.uniform(2500, 4200)
    add(y, (np.sin(2 * np.pi * fr * tt) * .25 + bp(n(dd), 1500, 6000) * .3) * np.exp(-tt / .006), .2 + k * .38 + R.uniform(-.03, .03))
save('a5_pebbles', fade(y, .005, .2))
