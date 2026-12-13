#!/usr/bin/env python3
"""Өз музыкамыз «Қазақ хандығы» ep14 үшін (авторлық құқықсыз, Content ID жоқ):
домбыра (Karplus-Strong, екі ішек: әуен + бурдон), қобыз (садақпен тартылған, діріл, мұрын үні),
дауылпаз (төмен дабыл), жел. Әр трек петля (басы мен соңы жалғасады).
python3 tools/synth_music_ep14.py <outdir> [names...]  → <outdir>/k1_dala.mp3 …"""
import numpy as np, subprocess, sys, os, wave
SR = 44100
out = sys.argv[1]; os.makedirs(out, exist_ok=True); ONLY = set(sys.argv[2:])
R = np.random.default_rng(14)

def fftconv(a, b):
    n = len(a) + len(b) - 1; N = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(a, N) * np.fft.rfft(b, N), N)[:n]
def lpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(x))
def bp(x, lo, hi): return hpf(lpf(x, hi), lo)
def peak(x, fc, q, g):  # резонанс (корпус)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 + g / (1 + ((f - fc) / (fc / q)) ** 2); return np.fft.irfft(X, len(x))
def T(sec): return np.arange(int(round(sec * SR))) / SR
def add(buf, x, at, g=1.0):
    s = int(at * SR)
    if s >= len(buf): return
    e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g

# киіз үй ішіндей жылы реверб (IR: экспоненциалды сөнетін шу, екі арна әртүрлі)
def reverb_ir(dur=2.2, seed=0):
    r = np.random.default_rng(seed); t = T(dur)
    ir = r.standard_normal(len(t)) * np.exp(-t / (dur / 6.5)); ir = lpf(ir, 5200); ir[:int(.012 * SR)] *= np.linspace(0, 1, int(.012 * SR))
    return ir / np.sqrt(np.sum(ir ** 2))
IRL, IRR = reverb_ir(seed=1), reverb_ir(seed=2)
def place(x, pan=0.5, wet=0.25):
    l = x * np.sqrt(1 - pan); r = x * np.sqrt(pan)
    wl = fftconv(x, IRL)[:len(x) + 0] * wet; wr = fftconv(x, IRR)[:len(x)] * wet
    return l * (1 - wet * .5) + wl, r * (1 - wet * .5) + wr

# ---------- ноталар: D-лад (қазақ әуенінде жиі: эол/дор) ----------
D3 = 146.83
def hz(semi, base=D3): return base * 2 ** (semi / 12)
AEO = [0, 2, 3, 5, 7, 8, 10]          # D E F G A Bb C
DOR = [0, 2, 3, 5, 7, 9, 10]          # D E F G A B  C
def deg(d, mode=AEO, octv=0):
    o, i = divmod(d, 7); return hz(mode[i] + 12 * (o + octv))

# ---------- домбыра: Karplus-Strong, блокпен векторланған ----------
_cache = {}
def ks(f, dur=1.6, bright=0.6, damp=0.996, seed=0):
    key = (round(f, 2), dur, bright, seed)
    if key in _cache: return _cache[key]
    r = np.random.default_rng(seed + int(f * 10)); P = max(2, int(round(SR / f))); L = int(round(dur * SR))
    exc = r.uniform(-1, 1, P); exc = lpf(np.concatenate([exc, np.zeros(P)]), 1500 + 6000 * bright)[:P]
    y = np.zeros(L + P); y[:P] = exc; prev_last = 0.0
    k = P
    while k < L:
        blk = y[k - P:k]; sh = np.concatenate([[prev_last], blk[:-1]])
        n_ = min(P, L - k); y[k:k + n_] = (damp * 0.5 * (blk + sh))[:n_]; prev_last = blk[-1]; k += P
    y = y[:L]
    # шертудің шыртылы + корпус (жұмсақ ағаш)
    t = T(dur); y += r.standard_normal(L) * np.exp(-t / .004) * .15
    y = peak(y, 210, 3, 1.4); y = peak(y, 1150, 4, .5)
    y *= np.minimum(1, (dur - t) / .08)
    _cache[key] = y; return y
def dombra_note(f, dur=1.4, vel=1.0, drone=None, seed=0):
    y = ks(f, dur, .55 + .25 * vel, seed=seed % 3) * vel
    if drone: y = y + ks(drone, dur, .45, seed=7 + seed % 2) * vel * .55
    return y

# ---------- қобыз: садақ, діріл, мұрын үні ----------
def kobyz(notes, tempo, mode=AEO, octv=0, vib=1.0, raw=0.35):
    """notes: [(degree|None, beats)] → портаментомен тұтас желі"""
    beat = 60 / tempo; total = sum(b for _, b in notes) * beat; t = T(total)
    f0 = np.zeros_like(t); amp = np.zeros_like(t); pos = 0.0; last = None
    for d, b in notes:
        s = int(pos * SR); e = int((pos + b * beat) * SR)
        if d is None:
            amp[s:e] = 0; pos += b * beat; continue
        f = deg(d, mode, octv); f0[s:e] = f
        seg = e - s; tt = np.arange(seg) / SR; L = seg / SR
        amp[s:e] = np.minimum(1, tt / min(.18, L / 3)) * (0.85 + .15 * np.sin(np.pi * tt / L)) * np.minimum(1, (L - tt) / .06)
        if last is not None:  # сырғу
            g = min(seg, int(.09 * SR)); f0[s:s + g] = np.linspace(last, f, g)
        last = f; pos += b * beat
    # бос жерлерге f0 толтыру
    nz = np.nonzero(f0)[0]
    if len(nz): f0 = np.interp(np.arange(len(f0)), nz, f0[nz])
    amp = np.convolve(amp, np.ones(400) / 400, 'same')
    vibd = .011 * vib * np.clip((t % 4) / 1.2, 0, 1)
    ph = 2 * np.pi * np.cumsum(f0 * (1 + vibd * np.sin(2 * np.pi * 5.3 * t) + .002 * R.standard_normal(len(t)).cumsum() / 300)) / SR
    src = sum((1 / k) * np.sin(k * ph + (k % 3)) for k in range(1, 26))
    src += raw * np.sign(np.sin(ph)) * .25                 # қылдың «қырылы»
    bow = bp(R.standard_normal(len(t)), 1800, 6000) * .06   # садақ ысқылы
    body = bp(src, 250, 750) * 1.0 + bp(src, 900, 1600) * .8 + bp(src, 2200, 3400) * .45 + src * .15
    return (body + bow) * amp

# ---------- дауылпаз / дабыл ----------
DRUM_K = 0.5  # v2 (иесінің өтініші: фон баяу, жұмсақ)
def drum(a=1.0, low=1.0):
    t = T(.9); f = (55 + 45 * np.exp(-t / .03)) * low
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .28) + lpf(R.standard_normal(len(t)), 900) * np.exp(-t / .03) * .5
    return lpf(y, 2500) * a * DRUM_K  # v2: дабыл жұмсақ, алыстан естілгендей
def rim(a=1.0):
    t = T(.25); return lpf(bp(R.standard_normal(len(t)), 700, 3000) * np.exp(-t / .02) + np.sin(2 * np.pi * 320 * t) * np.exp(-t / .04) * .4, 2000) * a * DRUM_K * .6

def drone(f, dur, a=.25):  # төмен тұтас үн (қобыздың бос ішегі)
    t = T(dur); ph = 2 * np.pi * f * t
    y = sum((1 / k) * np.sin(k * ph + k) for k in range(1, 14)) * (1 + .08 * np.sin(2 * np.pi * .13 * t))
    return lpf(y, 1400) * a
def wind(dur, a=.05):
    t = T(dur); g = .6 + .4 * np.sin(2 * np.pi * .06 * t) * np.sin(2 * np.pi * .023 * t + 1)
    return lpf(R.standard_normal(len(t)), 420) * g * a

def pluck_melody(buf, start, notes, tempo, mode=AEO, octv=1, vel=1.0, drone_deg=0, tremolo=False):
    beat = 60 / tempo; pos = start; i = 0
    for d, b in notes:
        if d is not None:
            dur = max(.6, b * beat + .5)
            if tremolo and b >= 1:  # тремоло: тез қағыс
                n_ = int(b * beat / .09)
                for j in range(n_): add(buf, dombra_note(deg(d, mode, octv), .5, vel * (.55 + .2 * (j % 2)), deg(drone_deg, mode, 0) if j % 2 == 0 else None, seed=i + j), pos + j * .09)
            else:
                add(buf, dombra_note(deg(d, mode, octv), dur, vel, deg(drone_deg, mode, 0), seed=i), pos)
        pos += b * beat; i += 1
    return pos

def loopify(x, xf=1.5):
    k = int(xf * SR); h = x[-k:]; y = x[:-k].copy(); r = np.linspace(0, 1, k)
    y[:k] = y[:k] * np.sqrt(r) + h * np.sqrt(1 - r); return y
def save(name, l, r):
    l, r = loopify(l), loopify(r)
    m = max(np.max(np.abs(l)), np.max(np.abs(r))) + 1e-9
    st = np.stack([l, r], 1) / m * 0.9
    wav = f'{out}/{name}.wav'
    with wave.open(wav, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-b:a', '192k', f'{out}/{name}.mp3'], check=True)
    os.remove(wav); print(name, round(len(l) / SR, 1), 's', flush=True)
def mix(*parts):
    L = max(len(p[0]) for p in parts); l = np.zeros(L); r = np.zeros(L)
    for a, b in parts: l[:len(a)] += a; r[:len(b)] += b
    return l, r

# ===================== ТРЕКТЕР =====================
# k1 «Дала таңы» — ілмек/заставка: жел, қобыз бурдоны, баяу домбыра әуені (D эол)
def k1():
    tempo = 58; dur = 96
    dom = np.zeros(int(dur * SR)); kob_notes = []
    A = [(4, 2), (3, 1), (2, 1), (0, 3), (None, 1), (2, 1), (3, 1), (4, 2), (5, 1), (4, 1), (3, 4)]
    B = [(7, 2), (6, 1), (4, 1), (5, 2), (4, 1), (3, 1), (2, 2), (3, 1), (2, 1), (0, 4)]
    pos = 4.0
    for ph in [A, B, A, B]: pos = pluck_melody(dom, pos, ph, tempo, octv=1, vel=.9) + 60 / tempo
    kob = kobyz([(None, 8)] + [(0, 6), (2, 2), (4, 6), (3, 2), (2, 4), (0, 4), (None, 4), (4, 4), (5, 2), (4, 2), (3, 4), (2, 4), (0, 8)] * 2, tempo, octv=0, vib=.8)
    d = drone(hz(-12), dur, .18) + drone(hz(-5), dur, .06)
    return mix(place(dom, .42, .3), place(kob[:int(dur * SR)] * .55, .6, .35), place(d, .5, .2), place(wind(dur, .09), .5, 0))
# k2 «Жау келеді» — шиеленіс/шайқас: дабыл, тремоло домбыра, төмен қобыз
def k2():
    tempo = 100; dur = 72; beat = 60 / tempo
    buf = np.zeros(int(dur * SR)); dr = np.zeros(int(dur * SR))
    for i in range(int(dur / beat)):
        if i % 4 == 0: add(dr, drum(1.0), i * beat)
        elif i % 4 == 2: add(dr, drum(.7, 1.15), i * beat)
        if i % 2 == 1: add(dr, rim(.35), i * beat)
        if i % 16 in (14, 15): add(dr, drum(.6, 1.3), i * beat + beat / 2)
    riff = [(0, .5), (0, .5), (3, .5), (0, .5), (4, 1), (3, .5), (2, .5), (0, .5), (0, .5), (-1, .5), (0, .5), (2, 2)]
    pos = 2 * beat * 4
    while pos < dur - 4: pos = pluck_melody(buf, pos, riff, tempo, octv=0, vel=1.0, drone_deg=0)
    kob = kobyz([(None, 32)] + [(0, 8), (1, 4), (0, 4), (-1, 8), (0, 8)] * 4, tempo, octv=-1, vib=1.2, raw=.6)[:int(dur * SR)]
    return mix(place(dr, .5, .18), place(buf * .8, .4, .22), place(kob * .5, .62, .3), place(drone(hz(-12), dur, .2), .5, .1))
# k3 «Қаралы» — қайғы: жалғыз қобыз жоқтауы (баяу, кең діріл), алыстан домбыраның сирек шертпесі
def k3():
    tempo = 46; dur = 86
    kob = kobyz([(None, 2), (4, 3), (3, 1), (2, 2), (3, 2), (0, 6), (None, 2), (2, 2), (3, 1), (4, 1), (5, 3), (4, 1), (3, 2), (2, 2), (0, 8),
                 (None, 2), (7, 4), (6, 2), (4, 2), (5, 2), (4, 2), (3, 2), (2, 2), (3, 2), (2, 1), (1, 1), (0, 8), (None, 4)] , tempo, octv=0, vib=1.5, raw=.25)
    dom = np.zeros(int(dur * SR))
    for k in range(0, int(dur), 6): add(dom, dombra_note(deg(0, AEO, 1), 2.5, .45, deg(0, AEO, 0), seed=k), k + 3)
    kob = np.concatenate([kob, np.zeros(max(0, int(dur * SR) - len(kob)))])[:int(dur * SR)]
    return mix(place(kob * .8, .5, .45), place(dom * .6, .35, .4), place(drone(hz(-12), dur, .12), .5, .2), place(wind(dur, .05), .5, 0))
# k4 «Орда» — хан ордасы, сарай шиеленісі: төмен бурдон, сирек ауыр дабыл, қобыздың қысқа сұрақ-әуені (F-тен)
def k4():
    tempo = 50; dur = 90; buf = np.zeros(int(dur * SR)); dr = np.zeros(int(dur * SR))
    for k in range(0, int(dur), 4): add(dr, drum(.8, .85), k + .5)
    for k in range(2, int(dur) - 3, 8):
        for j, d in enumerate([2, 1, 0, -1]): add(buf, dombra_note(deg(d, AEO, 1), 1.6, .55, None, seed=k + j), k + j * .45)
    kob = kobyz([(None, 4), (2, 4), (1, 4), (None, 4), (3, 3), (2, 1), (1, 4), (None, 8), (2, 4), (1, 4), (None, 4), (0, 8), (None, 8), (4, 4), (3, 4), (2, 8)], tempo, octv=-1, vib=.9, raw=.5)
    kob = np.concatenate([kob, np.zeros(max(0, int(dur * SR) - len(kob)))])[:int(dur * SR)]
    return mix(place(drone(hz(-12), dur, .22) + drone(hz(-11), dur, .03), .5, .2), place(dr * .7, .5, .3), place(buf, .38, .35), place(kob * .5, .64, .35))
# k5 «От басы» — түнгі кеңес: жұмсақ домбыра арпеджиосы, жылы, ойлы (D дор)
def k5():
    tempo = 54; dur = 96; buf = np.zeros(int(dur * SR)); beat = 60 / tempo
    prog = [(0, 4), (3, 2), (4, 4), (2, 0)]
    pos = 1.0; i = 0
    while pos < dur - 2:
        top, low = prog[(i // 8) % len(prog)]
        patt = [low, top + 2, top + 4, top + 2, top + 7, top + 4, top + 2, top + 4]
        d = patt[i % 8]; add(buf, dombra_note(deg(d, DOR, 1), 1.8, .5 + .15 * (i % 4 == 0), deg(0, DOR, 0) if i % 4 == 0 else None, seed=i), pos)
        pos += beat / 2; i += 1
    mel = np.zeros(int(dur * SR))
    pluck_melody(mel, 16 * beat, [(7, 2), (8, 1), (7, 1), (6, 2), (4, 2), (5, 3), (4, 1), (2, 4), (None, 4), (4, 2), (5, 1), (6, 1), (7, 2), (6, 2), (4, 4), (3, 2), (2, 6)], tempo, DOR, octv=1, vel=.7)
    return mix(place(buf * .8, .45, .35), place(mel, .58, .38), place(drone(hz(-12), dur, .08), .5, .2))
# k6 «Көш» — үміт, жолға шығу: жігерлі күй ырғағы, дабыл, қобыз әуені (D дор), шарықтау
def k6():
    tempo = 84; dur = 110; beat = 60 / tempo; buf = np.zeros(int(dur * SR)); dr = np.zeros(int(dur * SR))
    chords = [(0, 0), (0, 0), (3, 0), (4, 0), (0, 0), (0, 0), (2, 0), (4, 0)]
    pos = 0.5; i = 0
    patt = [1, .45, .7, .5, .85, .5]  # «дүң-тақ-тақ дүң-тақ-тақ» (6/8)
    while pos < dur - 1:
        mel, drn = chords[(i // 6) % len(chords)]
        v = patt[i % 6] * (.55 if pos < 8 else 1.0)
        add(buf, dombra_note(deg(mel + (2 if i % 3 == 1 else 0), DOR, 1), 1.0, v * R.uniform(.92, 1.05), deg(drn, DOR, 0), seed=i), pos + R.uniform(-.006, .006))
        pos += beat / 3; i += 1
    for k in range(int(16 / beat), int(dur / beat)):
        add(dr, drum(.9 if k % 2 == 0 else .55), k * beat)
    kob = kobyz([(None, 32), (4, 3), (5, 1), (7, 4), (6, 2), (5, 1), (4, 1), (2, 4), (4, 3), (5, 1), (6, 2), (7, 2), (8, 6), (None, 2),
                 (7, 3), (6, 1), (5, 2), (4, 2), (5, 2), (4, 1), (2, 1), (0, 8), (4, 3), (5, 1), (7, 4), (8, 2), (9, 2), (8, 4), (7, 2), (6, 2), (7, 8)], tempo, DOR, octv=0, vib=1.0, raw=.3)
    kob = np.concatenate([kob, np.zeros(max(0, int(dur * SR) - len(kob)))])[:int(dur * SR)]
    return mix(place(buf * .8, .42, .25), place(dr * .55, .5, .2), place(kob * .5, .6, .32), place(drone(hz(-12), dur, .1), .5, .1))

for name, f in [('k1_dala', k1), ('k2_jau', k2), ('k3_qaraly', k3), ('k4_orda', k4), ('k5_ot', k5), ('k6_kosh', k6)]:
    if ONLY and name not in ONLY: continue
    l, r = f(); save(name, l, r)
