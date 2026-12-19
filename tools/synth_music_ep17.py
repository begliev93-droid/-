#!/usr/bin/env python3
"""Өз музыкамыз ep17 «Ақ киіз» (авторлық құқықсыз, Content ID жоқ). ep14 құралдарын (домбыра KS, қобыз, бурдон) қолданады.
k7_aqkiiz «Ақ киіз» — салтанатты, жылы, бірақ жұмсақ (D миксолид): баяу домбыра, кең қобыз, алыстағы жұмсақ дабыл.
k8_kesh  «Кешкі ауыл» — өте сирек, тыныш домбыра шертпесі + жұмсақ бурдон (фонда дерлік естілмейді).
python3 tools/synth_music_ep17.py <outdir> [names...]"""
import sys, importlib.util, numpy as np
out = sys.argv[1]; only = set(sys.argv[2:])
spec = importlib.util.spec_from_file_location('m14', __file__.replace('ep17', 'ep14'))
sys.argv = [sys.argv[0], out, '__none__']
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
MIX = [0, 2, 4, 5, 7, 9, 10]  # D миксолид
SR = m.SR
def k7():
    tempo = 52; dur = 100; beat = 60 / tempo; buf = np.zeros(int(dur * SR)); dr = np.zeros(int(dur * SR))
    A = [(4, 2), (5, 1), (4, 1), (2, 2), (4, 2), (7, 3), (6, 1), (4, 4), (None, 2), (2, 1), (4, 1), (5, 2), (4, 2), (2, 2), (1, 2), (0, 6)]
    pos = 6.0
    while pos < dur - 12: pos = m.pluck_melody(buf, pos, A, tempo, MIX, octv=1, vel=.7, drone_deg=0) + 2 * beat
    for k in range(int(8 / beat), int(dur / beat), 4): m.add(dr, m.drum(.45, .9), k * beat)
    kob = m.kobyz([(None, 16), (0, 8), (2, 4), (4, 4), (5, 8), (4, 4), (2, 4), (0, 8), (None, 4), (4, 6), (5, 2), (7, 8), (6, 4), (4, 4), (2, 8), (0, 8)], tempo, MIX, octv=0, vib=.8, raw=.2)
    kob = np.concatenate([kob, np.zeros(max(0, int(dur * SR) - len(kob)))])[:int(dur * SR)]
    return m.mix(m.place(buf * .8, .42, .35), m.place(kob * .45, .6, .4), m.place(dr * .5, .5, .3), m.place(m.drone(m.hz(-12), dur, .1), .5, .2))
def k8():
    tempo = 44; dur = 96; beat = 60 / tempo; buf = np.zeros(int(dur * SR))
    pos = 2.0; i = 0; patt = [0, 4, 2, 4, 5, 4, 2, 1]
    while pos < dur - 3:
        m.add(buf, m.dombra_note(m.deg(patt[i % 8], m.DOR, 1), 2.4, .35 + .1 * (i % 4 == 0), m.deg(0, m.DOR, 0) if i % 4 == 0 else None, seed=i), pos)
        pos += beat * (1.5 if i % 2 else 1.0); i += 1
    return m.mix(m.place(buf * .7, .45, .45), m.place(m.drone(m.hz(-12), dur, .06), .5, .25), m.place(m.wind(dur, .04), .5, 0))
for name, f in [('k7_aqkiiz', k7), ('k8_kesh', k8)]:
    if only and name not in only: continue
    l, r = f(); m.save(name, l, r)
