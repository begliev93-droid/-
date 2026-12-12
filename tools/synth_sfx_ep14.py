#!/usr/bin/env python3
"""Өз SFX «Қазақ хандығы» ep14 (авторлық құқықсыз). Жұрт шуы/топ айғайы ЖОҚ.
q1 шабыс, q2 алыстағы әскер дүбірі, q3 дабыл, q4 шегіртке (түн), q5 қысқы боран, q6 қанжар суыру, q7 қынапқа салу,
q8 қамшы, q9 түйе боздауы, q10 киіз үй жығу, q11 қардағы адым, q12 өзен, q13 сауыт сыңғыры, q14 жүрек соғысы,
q15 қамал қақпасы, q16 ту желбіреуі, q17 от сыртылы (жақын).  python3 tools/synth_sfx_ep14.py <outdir>"""
import numpy as np, sys, importlib.util
spec = importlib.util.spec_from_file_location('s12', __file__.replace('ep14', 'ep12'))
out = sys.argv[1]; sys.argv = [sys.argv[0], out + '/_tmp12']
s12 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s12)
import shutil; shutil.rmtree(out + '/_tmp12', ignore_errors=True)
s12.out = out; R = np.random.default_rng(1457); SR = s12.SR
T, lpf, hpf, bp, add, fade, save, loopify, hoof, clank = s12.T, s12.lpf, s12.hpf, s12.bp, s12.add, s12.fade, s12.save, s12.loopify, s12.hoof, s12.clank
def n(sec): return R.standard_normal(int(round(sec * SR)))

# q1 шабыс: 3 соққылы галоп (≈2.3 Гц), топырақ, петля 6 с
L = 6.6; a = np.zeros(int(L * SR)); t0 = .05; cyc = .43
while t0 < L - .3:
    for k, off in enumerate([0, .085, .17]): add(a, hoof(R.uniform(.8, 1.05) * (1.1 if k == 2 else .85)), t0 + off + R.uniform(-.008, .008))
    t0 += cyc
a += lpf(n(L), 120) * .05 + bp(n(L), 300, 1500) * .01
save('q1_gallop', loopify(a, .6), loopify(np.roll(a, 220), .6))

# q2 алыстағы әскер: көптеген тұяқ → төмен гүріл, ауа толқыны, стерео, петля 14 с (дауыс жоқ)
L = 15.0; l = np.zeros(int(L * SR)); r = np.zeros(int(L * SR))
for h in range(60):
    pan = R.uniform(0, 1); t0 = R.uniform(0, .5); cyc = R.uniform(.4, .48); g = R.uniform(.3, 1)
    while t0 < L - .3:
        for off in [0, .085, .17]:
            x = hoof(g * R.uniform(.7, 1)); add(l, x * (1 - pan), t0 + off); add(r, x * pan, t0 + off)
        t0 += cyc + R.uniform(-.01, .01)
tt = T(L); swell = .7 + .3 * np.sin(2 * np.pi * tt / L)
l = lpf(l, 380) * swell + lpf(n(L), 70) * .6 * swell; r = lpf(r, 380) * swell + lpf(n(L), 70) * .6 * swell
save('q2_horde', loopify(l), loopify(r))

# q3 дабыл: үш ауыр соққы (жаудың келуі / шайқас)
def boom(a=1):
    t = T(1.8); f = 48 + 40 * np.exp(-t / .04)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .5) + lpf(n(1.8), 600) * np.exp(-t / .04) * .6) * a
c = np.zeros(int(4.2 * SR))
for at, g in [(.05, 1), (.75, .85), (1.45, 1.1)]: add(c, boom(g), at)
save('q3_dabyl', c, np.roll(c, 400))

# q4 түнгі шегіртке + әлсіз жел, петля 16 с
L = 17.0; l = lpf(n(L), 300) * .03; r = lpf(n(L), 300) * .03
for cr in range(4):
    pan = R.uniform(.2, .8); f = R.uniform(4200, 5200); rate = R.uniform(14, 20); t0 = R.uniform(0, 2); g = R.uniform(.2, .5)
    while t0 < L - 1:
        d = R.uniform(.25, .6); t = T(d)
        y = np.sin(2 * np.pi * f * t) * (np.sin(2 * np.pi * rate * t) > .2) * np.sin(np.pi * t / d) * g
        add(l, y * (1 - pan), t0); add(r, y * pan, t0); t0 += d + R.uniform(.25, 1.2)
save('q4_crickets', loopify(l), loopify(r))

# q5 қысқы боран: ысқырған, жоғары жел, петля 18 с
L = 19.0; tt = T(L)
def bor(s):
    g = .5 + .5 * np.sin(2 * np.pi * (.09 * tt + s)) * np.sin(2 * np.pi * (.037 * tt + 2 * s))
    wh = sum(np.sin(2 * np.pi * np.cumsum(f0 + 260 * np.sin(2 * np.pi * .07 * tt + s + k)) / SR) * .04 for k, f0 in enumerate([820, 1240]))
    return lpf(n(L), 600) * g + bp(n(L), 1200, 3500) * g ** 2 * .35 + wh * np.maximum(0, g - .4) ** 2
save('q5_blizzard', loopify(bor(0)), loopify(bor(.4)))

# q6 қанжар суыру: болат сырғуы + шыңғыр
d = .9; t = T(d); scr = bp(n(d), 2500, 9000) * np.sin(np.pi * np.minimum(1, t / .55)) ** 2 * (t < .55)
ring = sum(q * np.sin(2 * np.pi * f * t) * np.exp(-(t - .5).clip(0) / .35) * (t > .5) for f, q in [(2380, 1), (3610, .5), (5230, .3)])
save('q6_unsheathe', fade(scr * .6 + ring * .35, .01, .1))
# q7 қынапқа салу: қысқа сырғу + «тық»
d = .6; t = T(d); y = bp(n(d), 2000, 7000) * np.sin(np.pi * np.minimum(1, t / .35)) * (t < .35) * .5
add(y, clank(900, .6, .03), .36); save('q7_sheath', fade(y, .005, .05))
# q8 қамшы: «шарт»
d = .7; t = T(d); y = hpf(n(d), 1500) * np.exp(-t / .012) * 1.0 + bp(n(d), 300, 2000) * np.exp(-t / .08) * .25
y = np.concatenate([bp(n(.18), 1500, 6000) * np.linspace(0, .3, int(.18 * SR)) ** 2, y]); save('q8_whip', y)

# q9 түйе боздауы: төмен, діріл, мұрын үні
d = 2.2; t = T(d); f0 = 95 + 45 * np.sin(np.pi * t / d) - 15 * t / d
f0 = f0 * (1 + .05 * np.sin(2 * np.pi * 11 * t)); ph = 2 * np.pi * np.cumsum(f0) / SR
src = sum((1 / k ** .9) * np.sin(k * ph) for k in range(1, 30)) + bp(n(d), 300, 3000) * .3
y = bp(src, 200, 600) + bp(src, 700, 1300) * .7 + bp(src, 1800, 2600) * .3
y *= np.minimum(1, t / .2) * np.minimum(1, (d - t) / .6) * (.75 + .25 * np.sin(2 * np.pi * 3 * t))
save('q9_camel', np.concatenate([y, np.zeros(int(.3 * SR))]))

# q10 киіз үй жығу: киіз сусылы + ағаш уықтардың тықылы + жұмсақ гүрс
c = np.zeros(int(3.4 * SR)); t = T(1.6)
add(c, bp(n(1.6), 300, 2500) * np.sin(np.pi * t / 1.6) * .35, .1)
for k in range(9): add(c, clank(R.uniform(500, 900), .25, .02) * .5 + lpf(n(.1), 1500) * np.exp(-T(.1) / .01) * .4, .3 + k * .14 + R.uniform(0, .05))
t = T(.8); add(c, (np.sin(2 * np.pi * 60 * t) * np.exp(-t / .15) + lpf(n(.8), 400) * np.exp(-t / .1)) * .9, 1.9)
save('q10_yurt_down', c, np.roll(c, 300))

# q11 қардағы адым: қырш-қырш, петля 4 с
L = 4.4; c = np.zeros(int(L * SR)); t0 = .05
while t0 < L - .3:
    d = .22; t = T(d); y = bp(n(d), 800, 6000) * (np.random.default_rng(int(t0 * 100)).random(len(t)) > .7) * np.sin(np.pi * t / d) ** .5
    add(c, y * R.uniform(.7, 1), t0); t0 += .52 + R.uniform(-.03, .03)
save('q11_snowsteps', loopify(c, .3))

# q12 өзен: тұрақты ағыс + шылпыл, петля 16 с
L = 17.0; tt = T(L)
def riv(s):
    b = bp(n(L), 200, 1800) * (.8 + .2 * np.sin(2 * np.pi * (.11 * tt + s)))
    for i in range(80):
        dd = .05; f0 = R.uniform(400, 1300); t = T(dd); y = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.5 * t / dd)) / SR) * np.exp(-t / .015)
        add(b, y * R.uniform(.1, .35), R.uniform(0, L - .1))
    return b
save('q12_river', loopify(riv(0)), loopify(riv(.5)))

# q13 сауыт сыңғыры (жүргенде)
c = np.zeros(int(1.4 * SR))
for k in range(26): add(c, clank(R.uniform(2800, 5200), R.uniform(.1, .35), R.uniform(.008, .02)), R.uniform(0, 1.1) ** 1.2)
save('q13_mail', c, np.roll(c, 200))

# q14 жүрек соғысы (ілмек): «дүк-дүк», 4 рет
c = np.zeros(int(3.4 * SR))
def thump(a): t = T(.35); return (np.sin(2 * np.pi * np.cumsum(48 + 20 * np.exp(-t / .02)) / SR) * np.exp(-t / .09)) * a
for k in range(4): add(c, thump(1), .05 + k * .8); add(c, thump(.6), .05 + k * .8 + .22)
save('q14_heart', lpf(c, 300))

# q15 қамал қақпасы: ауыр ағаш сықыры + гүрс
d = 2.6; t = T(d); f0 = 60 + 30 * t / d + 10 * np.sin(2 * np.pi * .7 * t); ph = 2 * np.pi * np.cumsum(f0) / SR
cre = bp(np.convolve((np.sin(ph) > .97).astype(float), np.exp(-np.arange(400) / 60), 'same') + n(d) * .01, 150, 2500) * np.sin(np.pi * t / d) ** .5
c = np.concatenate([cre, np.zeros(int(1.2 * SR))]); t2 = T(1.0)
add(c, (np.sin(2 * np.pi * 45 * t2) * np.exp(-t2 / .25) + lpf(n(1.0), 500) * np.exp(-t2 / .05)) * 1.1, d - .1)
save('q15_gate', c, np.roll(c, 300))

# q16 ту/жалау желбіреуі: петля 8 с
L = 8.6; tt = T(L); g = (.5 + .5 * np.abs(np.sin(2 * np.pi * (3.1 + .6 * np.sin(2 * np.pi * .2 * tt)) * tt))) ** 3
x = bp(n(L), 400, 3500) * g * .5 + lpf(n(L), 250) * .15
save('q16_flag', loopify(x, .4), loopify(np.roll(x, 900), .4))

# q17 от (жақын): сыртыл + гуіл, петля 14 с
L = 15.0; base = lpf(n(L), 250) * .35 * (1 + .2 * np.sin(2 * np.pi * .3 * T(L)))
for i in range(150):
    dd = R.uniform(.004, .02); y = hpf(n(dd * 6), 1500) * np.exp(-T(dd * 6) / dd) * R.uniform(.2, 1)
    add(base, y, R.uniform(0, L - .2))
save('q17_fire', loopify(base), loopify(np.roll(base, 1500)))
