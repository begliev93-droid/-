#!/usr/bin/env python3
"""Өз SFX ep25 «Салқам Жәңгір» (авторлық құқықсыз). Жұрт шуы ЖОҚ, адам дауысы ЖОҚ.
b1 білтелі мылтық атысы (ысқырған білте + гүрс + шатқалдағы жаңғырық), b2 мылтықтар кезекпен атылады (8 гүрс),
b3 жартастан тас домалайды (төмен гүріл + тастардың тықылы), b4 түнгі шатқал (жел + алыстағы өзен).
python3 tools/synth_sfx_ep25.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep25', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1643); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
def bang(g=1.0):
    d = 2.2; t = T(d); y = np.zeros(len(t))
    y += lpf(n(d), 160) * np.exp(-t / .16) * 1.4 * g                  # төмен гүрс
    y += bp(n(d), 500, 4000) * np.exp(-t / .05) * .9 * g               # жарылыс
    for k, dl in enumerate((.18, .41, .72)):                            # шатқал жаңғырығы
        e = lpf(n(d), 900) * np.exp(-np.maximum(0, t - dl) / .25) * (t > dl) * (.35 / (k + 1)) * g
        y += e
    return y
# b1: білте ысқырады (0.5 с) → гүрс
y = np.zeros(int(3.0 * SR)); add(y, bp(n(.5), 2500, 7000) * np.linspace(.02, .12, int(.5 * SR)), 0.0); add(y, bang(), .5)
save('b1_musket', fade(y))
# b2: 8 мылтық кезекпен
y = np.zeros(int(5.0 * SR))
for k in range(8): add(y, bang(R.uniform(.5, 1.0)), .1 + k * .28 + R.uniform(-.05, .05))
save('b2_volley', fade(lpf(y, 6000)))
# b3: тас домалайды
d = 5.0; t = T(d); y = lpf(n(d), 90) * (np.sin(np.pi * t / d) ** 1.5) * .9
for k in range(40):
    t0 = R.uniform(.2, d - .3); dd = .12; tt = T(dd)
    add(y, bp(n(dd), 800, 3000) * np.exp(-tt / .02) * R.uniform(.2, .7), t0)
    add(y, lpf(n(dd), 250) * np.exp(-tt / .04) * R.uniform(.3, .8), t0)
save('b3_rocks', fade(y))
# b4: түнгі шатқал — жел + өзен сыбдыры (петля 10 с)
L = 10.0; y = bp(n(L), 200, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * T(L) / L)) * .25 + bp(n(L), 1500, 5000) * .04
save('b4_gorge', loopify(y * 0.4))
