#!/usr/bin/env python3
"""Өз SFX «Қазақ хандығы» ep16 «Шу бойы» (авторлық құқықсыз). Жұрт шуы ЖОҚ.
v1 шалғын шабу (орақ сусылы), v2 үлкен балық шолп (су шашырауы), v3 қамыс сыбдыры (жел, петля).
python3 tools/synth_sfx_ep16.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep16', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1462); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
# v1 орақ: үш сусыл (жоғары жиілікті сыбдыр, ұзындығы 0.35 с) + шөптің сытыры
L = 3.2; c = np.zeros(int(L * SR))
for t0 in (.1, 1.15, 2.2):
    d = .45; t = T(d); env = np.sin(np.pi * np.clip(t / .35, 0, 1)) ** 2
    y = bp(n(d), 2500, 9000) * env * .5 + bp(n(d), 600, 2000) * env * .25
    for k in range(18): y[int((.08 + k * .014) * SR):int((.08 + k * .014) * SR) + 40] += R.uniform(-.25, .25)
    add(c, y, t0)
save('v1_scythe', fade(c, .02, .2))
# v2 шолп: төмен «блоп» + шашырау
d = 1.6; t = T(d)
y = np.sin(2 * np.pi * (180 - 90 * t) * t) * np.exp(-t / .08) * .8
y += bp(n(d), 800, 6000) * np.exp(-np.maximum(t - .03, 0) / .35) * .45 * (t > .03)
for k in range(10):
    t0 = .25 + R.uniform(0, .9); dd = .06; tk = T(dd)
    add(y, np.sin(2 * np.pi * R.uniform(900, 2200) * tk) * np.exp(-tk / .015) * .15, t0)
save('v2_splash', fade(y, .005, .3))
# v3 қамыс сыбдыры: жұмсақ толқынды, петля 14 с
L = 15.0; tt = T(L)
def reed(s):
    g = .3 + .7 * (.5 + .5 * np.sin(2 * np.pi * (.09 * tt + s))) ** 2
    return bp(n(L), 1800, 7000) * g * .18 + lpf(n(L), 300) * g * .25
save('v3_reeds', loopify(reed(0)), loopify(reed(.4)))
