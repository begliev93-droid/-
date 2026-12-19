#!/usr/bin/env python3
"""Өз SFX ep17 «Ақ киіз» (авторлық құқықсыз). Жұрт шуы ЖОҚ.
x1 киіздің желпілдеуі (көтерілгенде), x2 таяқпен жерге сызу, x3 бауырсақ майда шыжылдауы (петля), x4 пішенге құлау (жұмсақ гүрс + сыбдыр).
python3 tools/synth_sfx_ep17.py <outdir>"""
import numpy as np, sys, importlib.util, shutil
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep17', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1465); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify
def n(sec): return R.standard_normal(int(round(sec * SR)))
# x1 киіз: ауыр матаның «уфф» желпілі — төмен жиілікті шу толқыны
d = 1.4; t = T(d); env = np.sin(np.pi * np.clip(t / 1.1, 0, 1)) ** 1.5
y = lpf(n(d), 700) * env * .9 + bp(n(d), 900, 3000) * env * .15
save('x1_felt', fade(y, .02, .2))
# x2 таяқпен сызу: құмды топырақтағы сырылдар (3 сызық)
L = 3.0; c = np.zeros(int(L * SR))
for t0, dd in ((.1, .7), (1.0, .55), (1.8, .9)):
    t = T(dd); e = np.sin(np.pi * t / dd) ** .7 * (1 + .4 * np.sin(2 * np.pi * 23 * t))
    add(c, bp(n(dd), 1500, 6000) * e * .35 + bp(n(dd), 300, 900) * e * .2, t0)
save('x2_scratch', fade(c, .02, .2))
# x3 бауырсақ майда: шыжылдау (жоғары шу) + шертпелер, петля 10 с
L = 10.5; tt = T(L)
y = bp(n(L), 3000, 9000) * (.12 + .04 * np.sin(2 * np.pi * .3 * tt))
for k in range(260):
    t0 = R.uniform(0, L - .05); tk = T(.02); add(y, bp(np.random.default_rng(k).standard_normal(len(tk)), 2000, 8000) * np.exp(-tk / .004) * R.uniform(.1, .4), t0)
save('x3_sizzle', loopify(y))
# x4 пішенге құлау: жұмсақ «гүрс» + пішен сыбдыры
d = 1.8; t = T(d)
y = np.sin(2 * np.pi * (90 - 40 * t) * t) * np.exp(-t / .07) * .7 + lpf(n(d), 400) * np.exp(-t / .06) * .4
y += bp(n(d), 2000, 7000) * np.exp(-t / .5) * .25 * (1 + .5 * np.sin(2 * np.pi * 17 * t))
save('x4_hay', fade(y, .003, .3))
