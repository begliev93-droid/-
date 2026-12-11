#!/usr/bin/env python3
"""Свои SFX для «Аяз би» ep12 (без чужих прав): s1 coins … s14 whoosh.
python3 tools/synth_sfx_ep12.py <outdir>  → <outdir>/sN_name.mp3"""
import numpy as np, subprocess, sys, os, wave
SR = 44100; R = np.random.default_rng(12)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def lpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(x))
def bp(x, lo, hi): return hpf(lpf(x, hi), lo)
def n(sec): return R.standard_normal(int(round(sec * SR)))
def T(sec): return np.arange(int(round(sec * SR))) / SR
def add(buf, x, at):
    s = int(at * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s]
def fade(x, a=0.01, b=0.05):
    L = len(x); w = np.ones(L); na = int(a * SR); nb = int(b * SR)
    if na: w[:na] = np.linspace(0, 1, na)
    if nb: w[-nb:] *= np.linspace(1, 0, nb)
    return x * w
def loopify(x, xf=1.0):  # бесшовная петля: хвост вкрестную в начало
    k = int(xf * SR); h = x[-k:]; y = x[:-k].copy(); r = np.linspace(0, 1, k)
    y[:k] = y[:k] * np.sqrt(r) + h * np.sqrt(1 - r); return y
def save(name, x, right=None):
    if right is None: right = x
    m = max(np.max(np.abs(x)), np.max(np.abs(right))) + 1e-9
    st = np.stack([x, right], 1) / m * 0.89
    wav = f'{out}/{name}.wav'
    with wave.open(wav, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-b:a', '192k', f'{out}/{name}.mp3'], check=True)
    os.remove(wav); print(name, round(len(x) / SR, 1), 's')

# ---- s1 мыс тиындар: жеке соқтығыстар (инармониялық металл модалары) ----
def coin(amp=1.0, base=None):
    base = base or R.uniform(2300, 3400); d = R.uniform(0.08, 0.22); t = T(d * 4)
    y = np.zeros_like(t)
    for r_, a_ in [(1, 1), (1.62, .7), (2.37, .5), (3.11, .35), (4.05, .2)]:
        f = base * r_ * R.uniform(.98, 1.02); y += a_ * np.sin(2 * np.pi * f * t + R.uniform(0, 6)) * np.exp(-t / (d / r_ ** .5))
    y += hpf(n(len(t) / SR), 4000) * np.exp(-t / 0.004) * 0.8   # клик
    return y * amp
c1 = np.zeros(int(2.4 * SR))
tt = 0.05
for k in range(26):                         # уыстан түсіп, сылдырлап жайылады
    add(c1, coin(R.uniform(.4, 1)), tt); tt += R.exponential(0.045) + 0.012
for k in range(6):                          # соңғылары домалап тоқтайды
    add(c1, coin(R.uniform(.15, .4)), tt); tt += R.uniform(.06, .18)
c1 += lpf(n(2.4), 300) * np.exp(-T(2.4) / 0.08) * 0.3  # алақан/стол
save('s1_coins', c1, np.roll(c1, 90) * 0.95)

# ---- s2 қазан қайнауы: көпіршіктер (Миннаерт: жоғары сырғыған синус) + төменгі гуіл, петля 12 с ----
L = 13.0; c2 = lpf(n(L), 160) * 0.5 + bp(n(L), 300, 1200) * 0.04
for k in range(int(L * 32)):
    f0 = R.uniform(180, 700); d = R.uniform(.015, .05); t = T(d)
    b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.8 * t / d)) / SR) * np.sin(np.pi * t / d) ** .5 * np.exp(-t / (d * .6))
    add(c2, b * R.uniform(.2, 1), R.uniform(0, L - .1))
c2 = loopify(lpf(c2, 2500))
save('s2_boil', c2, np.roll(c2, 4000))

# ---- s3 от сытыры: ысылдау + тарсыл + төменгі гуіл, петля 12 с ----
L = 13.0; tt_ = T(L)
c3 = lpf(n(L), 200) * (0.6 + 0.3 * np.sin(2 * np.pi * 0.23 * tt_)) * 0.9 + bp(n(L), 1500, 6000) * 0.05
for k in range(int(L * 9)):
    d = R.uniform(.002, .012); x = bp(n(d * 6), 1200, 9000) * np.exp(-T(d * 6) / d)
    if R.random() < .2:  # үлкен тарс
        x = x * 2.5; x[:len(x)] += 0
    add(c3, x * R.uniform(.3, 1.5), R.uniform(0, L - .1))
for k in range(int(L * 2)):  # жанған бөренелер «пүф»
    p = lpf(n(.4), 500) * np.sin(np.pi * T(.4) / .4) * .6; add(c3, p, R.uniform(0, L - .5))
c3 = loopify(c3)
save('s3_fire', c3, np.roll(c3, 7000))

# ---- s4 ағаш есік тарс жабылуы ----
t = T(1.6)
body = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in [(78, 1, .18), (131, .7, .12), (212, .5, .08), (347, .3, .05)])
c4 = body + lpf(n(1.6), 1800) * np.exp(-t / 0.02) * 1.2 + bp(n(1.6), 2000, 6000) * np.exp(-t / .006)
rat = np.zeros_like(t)                     # топса/тиек сылдыры
for k in range(5): add(rat, bp(n(.03), 1500, 5000) * np.exp(-T(.03) / .005) * (.4 - k * .06), .06 + k * .045)
c4 = c4 + rat + np.roll(lpf(c4, 600), int(.04 * SR)) * .25   # киіз үй ішіндегі шағын жаңғырық
save('s4_door', fade(c4, 0, .2))

# ---- s5 ағаш есікті қағу: 3 соққы ----
def knock(a=1):
    t = T(.35)
    y = sum(q * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, q, d in [(185, 1, .05), (410, .6, .03), (760, .35, .018), (1320, .2, .01)])
    return (y + bp(n(.35), 800, 4000) * np.exp(-t / .003) * .8) * a
c5 = np.zeros(int(1.8 * SR))
for at, a in [(.05, 1), (.33, .9), (.58, 1.05)]: add(c5, knock(a), at)
save('s5_knock', c5)

# ---- s6 ат пысқыруы: ауа + ерін дірілі (~30 Гц) ----
def snort(d, f_lip, amp):
    t = T(d); e = np.sin(np.pi * np.minimum(1, t / d)) ** .6 * np.exp(-t / (d * .7))
    flutter = .55 + .45 * np.sign(np.sin(2 * np.pi * (f_lip + 6 * np.sin(2 * np.pi * 3 * t)) * t))
    flutter = lpf(flutter, 180)
    return (bp(n(d), 250, 2800) * flutter + lpf(n(d), 250) * .6) * e * amp
c6 = np.zeros(int(1.6 * SR))
add(c6, bp(n(.25), 800, 3500) * np.sin(np.pi * T(.25) / .25) * .25, 0.02)   # ішке тарту
add(c6, snort(.75, 28, 1), .32)
save('s6_snort', fade(c6, 0, .15))

# ---- s7 аттың қысқа кісінеуі: дірілдеген жоғары тон, төмен түседі ----
d = 1.5; t = T(d)
f0 = 520 + 420 * np.exp(-t / .35) - 160 * t / d
f0 = f0 * (1 + .06 * np.sin(2 * np.pi * (18 + 6 * t) * t))          # «дір-дір» трель
ph = 2 * np.pi * np.cumsum(f0) / SR
src = sum((1 / k ** 1.1) * np.sin(k * ph) for k in range(1, 14)) + bp(n(d), 1000, 5000) * .25
fm = sum(bp(src, lo, hi) * g for lo, hi, g in [(500, 1100, 1), (1400, 2200, .7), (2600, 3600, .35)])
am = (.65 + .35 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .45)
c7 = fm * am
tail = np.zeros(int(.3 * SR)); c7 = np.concatenate([c7, tail]) + np.concatenate([np.zeros(int(.03 * SR)), lpf(c7, 900) * .2, np.zeros(int(.27 * SR))])
save('s7_whinny', c7)

# ---- s8 тұяқ дүбірі: аяң, 4 соққылы, топырақ жол, петля 8 с ----
def hoof(a=1):
    t = T(.25)
    y = np.sin(2 * np.pi * (95 + 70 * np.exp(-t / .01)) * t) * np.exp(-t / .045) + lpf(n(.25), 900) * np.exp(-t / .02) * .7
    y += bp(n(.25), 1500, 5000) * np.exp(-t / .04) * .12          # топырақ/қиыршық
    return y * a
L = 9.0; c8 = np.zeros(int(L * SR)); stride = 1.15; t0 = 0.05
while t0 < L - .3:
    for k, off in enumerate([0, .29, .55, .84]):
        add(c8, hoof(R.uniform(.7, 1) * (1 if k % 2 == 0 else .85)), t0 + off * stride / 1.15 + R.uniform(-.015, .015))
    t0 += stride
c8 += bp(n(L), 200, 1200) * .015 + lpf(n(L), 100) * .05
c8 = loopify(c8)
save('s8_hooves', c8)

# ---- s9 құлып пен кілт: кілт кіреді (қырылдақ) → бұрау сықыры → «шырт» → қара құлып ашылады ----
c9 = np.zeros(int(2.4 * SR))
t = T(.45); add(c9, bp(n(.45), 2500, 8000) * (.3 + .7 * (np.sin(2 * np.pi * 22 * t) > .3)) * np.sin(np.pi * t / .45) * .35, .05)
for k in range(4): add(c9, bp(n(.02), 3000, 9000) * np.exp(-T(.02) / .002) * .6, .1 + k * .09)
t = T(.6); f0 = 260 + 120 * t; ph = 2 * np.pi * np.cumsum(f0) / SR
add(c9, bp((np.sin(ph) > .95).astype(float), 900, 6000) * np.sin(np.pi * t / .6) * .5, .65)   # бұрау
def clank(f, a, d):
    t = T(d * 5); return sum(q * np.sin(2 * np.pi * f * r * t) * np.exp(-t / (d / r)) for r, q in [(1, 1), (2.7, .6), (5.2, .3)]) * a + bp(n(d * 5), 2000, 8000) * np.exp(-t / .003) * a
add(c9, clank(1100, 1, .06), 1.3)         # «шырт»
add(c9, clank(620, 1.1, .09), 1.55)       # құлып ілгегі шығады
add(c9, clank(480, .5, .12), 1.85)        # құлып салбырап соғылады
save('s9_lock', c9)

# ---- s10 сандық қақпағы сықырлап ашылады ----
d = 2.4; t = T(d); f0 = 85 + 55 * t / d + 25 * np.sin(2 * np.pi * .9 * t) + 12 * np.sin(2 * np.pi * 3.1 * t)
ph = 2 * np.pi * np.cumsum(f0) / SR; pulses = (np.sin(ph) > .96).astype(float)
cre = bp(np.convolve(pulses, np.exp(-np.arange(300) / 35), 'same') + n(d) * .015, 250, 3800) * np.sin(np.pi * t / d) ** .5
c10 = np.concatenate([cre, np.zeros(int(.6 * SR))])
t2 = T(.5); add(c10, (np.sin(2 * np.pi * 70 * t2) * np.exp(-t2 / .12) + lpf(n(.5), 700) * np.exp(-t2 / .02)) * .8, d - .05)  # артқа тірелу
save('s10_chest', c10)

# ---- s11 дала желі: баяу толқитын, жеңіл ысқырық, стерео, петля 20 с ----
L = 21.0; t = T(L)
def wind(seed_shift):
    x = n(L); g = .55 + .45 * np.sin(2 * np.pi * (.07 * t + seed_shift)) * np.sin(2 * np.pi * (.031 * t + seed_shift * 2))
    lo = lpf(x, 350) * g; hi = bp(n(L), 600, 1600) * g ** 3 * .25
    wh = np.sin(2 * np.pi * np.cumsum(700 + 180 * np.sin(2 * np.pi * .05 * t + seed_shift)) / SR) * np.maximum(0, g - .7) ** 2 * .08
    return lo + hi + wh
a = loopify(wind(0)); b = loopify(wind(.37))
save('s11_wind', a, b)

# ---- s12 қой маңырауы: «мә-ә-ә», 6–7 Гц діріл, форманталар ----
def baa(f, d, amp):
    t = T(d); f0 = f * (1 + .04 * np.sin(2 * np.pi * 6.5 * t)) * (1 - .08 * t / d)
    ph = 2 * np.pi * np.cumsum(f0) / SR
    src = sum((1 / k) * np.sin(k * ph) for k in range(1, 22)) * (.7 + .3 * np.sin(2 * np.pi * 6.5 * t) ** 2)
    v = bp(src, 550, 950) + bp(src, 1100, 1500) * .6 + bp(src, 2400, 3000) * .25 + bp(n(d), 2000, 6000) * .03
    e = np.minimum(1, t / .06) * np.minimum(1, (d - t) / .25)
    m = np.minimum(1, t / .09)          # «м» — басы мұрыннан
    return (lpf(v, 900) * (1 - m) + v * m) * e * amp
c12 = np.zeros(int(3.2 * SR)); add(c12, baa(290, 1.0, 1), .05); add(c12, baa(250, .8, .55), 1.7)
save('s12_sheep', c12, np.roll(c12, 300))

# ---- s13 таңғы құстар: әртүрлі шырылдар, стерео, петля 16 с ----
L = 17.0; Lb = np.zeros(int(L * SR)); Rb = np.zeros(int(L * SR))
def chirp(kind):
    if kind == 0:   # жоғары-төмен сырғу
        d = R.uniform(.06, .14); t = T(d); f = R.uniform(3200, 5200) * (1 + .35 * np.sin(np.pi * t / d))
    elif kind == 1: # «тю-ит» төменнен жоғары
        d = R.uniform(.1, .2); t = T(d); f = R.uniform(2200, 3000) + 2200 * (t / d) ** 2
    else:           # трель
        d = R.uniform(.3, .6); t = T(d); f = R.uniform(4000, 5500) + 700 * np.sin(2 * np.pi * R.uniform(22, 32) * t)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 1.5
    if kind == 2: y *= .5 + .5 * np.sin(2 * np.pi * 28 * t) ** 2
    return y
for bird in range(5):
    pan = R.uniform(.15, .85); kind = bird % 3; gain = R.uniform(.25, 1); tt = R.uniform(0, 1.5)
    while tt < L - 1.2:
        for k in range(R.integers(1, 4)):
            y = chirp(kind) * gain; add(Lb, y * (1 - pan), tt); add(Rb, y * pan, tt); tt += len(y) / SR + R.uniform(.04, .12)
        tt += R.uniform(.9, 3.5)
amb = lpf(n(L), 400) * .02
save('s13_birds', loopify(Lb + amb), loopify(Rb + np.roll(amb, 5000)))

# ---- s14 whoosh (заставка) ----
d = .9; t = T(d); e = np.sin(np.pi * (t / d) ** .7) ** 2
sweep = np.zeros_like(t); x = n(d)
for i, (lo, hi) in enumerate([(300, 900), (600, 1800), (1200, 3500)]):  # жиілік ұлғаятын сыпыру
    w = np.clip(t / d * 3 - i * .7, 0, 1); sweep += bp(x, lo, hi) * w * (1 - w * .5)
save('s14_whoosh', sweep * e + lpf(n(d), 150) * e * .4, np.roll(sweep * e, 200))
