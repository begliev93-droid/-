#!/usr/bin/env python3
"""Өз SFX ep19 «Қасым сұлтан» (авторлық құқықсыз). Жұрт шуы ЖОҚ, адам дауысы ЖОҚ.
z1 қардағы шауып бара жатқан аттар (тұяқтың қарды сықырлатуы, петля), z2 мұздың сыны (Сырдария),
z3 жебелердің ұшуы (ысқырық), z4 киізге оралған тұяқ (тұйық дүрсіл, петля).
python3 tools/synth_sfx_ep19.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep19', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1510); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
def echo(y, d=.18, g=.35, k=4):
    z = y.copy()
    for i in range(1, k + 1):
        s = int(d * i * SR); z[s:] += y[:len(y) - s] * g ** i
    return z
# z1 қардағы шабыс: әр тұяқ — қардың сықыры (BP шу, қысқа) + төмен дүрсіл; 4 тактілі, 8 с петля
L = 8.0; y = lpf(n(L), 120) * .15
for h in range(3):
    per = .42 + h * .03
    for k in range(int(L / per)):
        for j, o in enumerate((0, .07, .16, .22)):
            t0 = k * per + o + h * .11 + R.uniform(-.01, .01)
            if t0 > L - .2: continue
            dd = .12; t = T(dd)
            crunch = bp(n(dd), 1800, 6500) * np.exp(-t / .03) * .35 + lpf(n(dd), 200) * np.exp(-t / .04) * .8
            add(y, crunch * R.uniform(.5, 1) * (1 - .25 * h), t0)
save('z1_snowgallop', loopify(lpf(y, 7000)))
# z2 мұз сыны: терең «бүм» + жоғары жиілікті шырқырау (дисперсия), 2.5 с
d = 2.5; y = np.zeros(int(d * SR)); t = T(d)
boom = np.sin(2 * np.pi * (60 + 30 * np.exp(-t / .3)) * t) * np.exp(-t / .6) * .7
add(y, boom, 0)
for k in range(5):
    dd = .9; tt = T(dd); f = 3500 * np.exp(-tt / .15) + 400
    chirp = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .25) * .25
    add(y, chirp + bp(n(dd), 2000, 8000) * np.exp(-tt / .02) * .3, .02 + k * .09)
save('z2_icecrack', fade(echo(y, .23, .3, 3), .002, .5))
# z3 жебелер: тұтас ысқырық толқыны (көп жебе, доплер), 3 с
d = 3.0; y = np.zeros(int(d * SR))
for k in range(40):
    dd = .7; tt = T(dd); f0 = R.uniform(900, 1600); f = f0 * (1.15 - .3 * tt / dd)
    w = bp(n(dd), 1, 1) if False else n(dd)
    sw = bp(w, f0 * .8, f0 * 1.6) * np.sin(np.pi * tt / dd) ** 2 * .25 + np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / dd) ** 3 * .04
    add(y, sw * R.uniform(.4, 1), R.uniform(0, d - .75))
save('z3_arrows', fade(y, .05, .4))
# z4 киіздегі тұяқ: тұйық, баяу дүрсіл (жасырын жүріс), 6 с петля
L = 6.0; y = lpf(n(L), 90) * .05
for k in range(int(L / .5)):
    for o in (0, .14):
        dd = .1; t = T(dd); add(y, lpf(n(dd), 260) * np.exp(-t / .03) * .5, k * .5 + o + .02)
save('z4_feltsteps', loopify(y))
