import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep19 дыбысы — ep18 тәсілі (иесі мақұлдаған деңгей): музыка өте бәсең. Иесінің өтініші (19.12): фондағы музыка ep16-дан да бәсең, сөзге мүлде кедергі жасамасын;
// әйел дауысы / ақырын, сыбырлап сөйлеген жерде музыка одан да баяу. Сондықтан:
// 1) BED/DUCK төмен; 2) сөз маскасы реплика уақытынан (энергиядан емес — ақырын сөзде де музыка толық басылады);
// 3) әр репликаның өз коэффициенті: дауыс түрі (әйел, жылаған, ентіккен) × репликаның өз қаттылығы (env орташасы).
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'АНАСЫ': 0.45, 'АЙША': 0.45, 'СЫРЫМ-БАЛА': 0.55, 'БҰРЫНДЫҚ': 0.7, 'РУЗБИХАН': 0.7, 'ТӨЛЕУ': 0.8};
const E = env as number[];
const lineK = (() => {
  const mean = (a: number, b: number) => { let s = 0, n = 0; for (let i = a; i < b; i++) if ((E[i] ?? 0) > 0.05) { s += E[i]; n++; } return n ? s / n : 0; };
  const m = sentences.map((x) => mean(Math.round(x.start * FPS), Math.round(x.end * FPS)));
  const med = [...m].sort((a, b) => a - b)[Math.floor(m.length / 2)] || 1;
  return sentences.map((x, i) => Math.min(1, VOICE_K[x.voice] ?? 1, Math.max(0.4, m[i] / med)));
})();
// кадр сайынғы: sp (0..1 — сөз бар ма) және k (сол сөздің коэффициенті)
const {SP, K} = (() => {
  const n = TOTAL_FRAMES + 60; const raw = new Float32Array(n); const kk = new Float32Array(n).fill(1);
  sentences.forEach((x, i) => { const a = Math.max(0, Math.round((x.start - 0.45) * FPS)), b = Math.min(n, Math.round((x.end + 0.3) * FPS));
    for (let f = a; f < b; f++) { raw[f] = 1; kk[f] = Math.min(kk[f], lineK[i]); } });
  const sp = new Float32Array(n); let s = 0;
  for (let f = 0; f < n; f++) { const k = raw[f] > s ? 0.3 : 0.025; s += (raw[f] - s) * k; sp[f] = s; }
  // k да тегіс өзгерсін
  const ks = new Float32Array(n); let q = 1; for (let f = 0; f < n; f++) { q += (kk[f] - q) * 0.08; ks[f] = q; }
  return {SP: sp, K: ks};
})();
const FADE = 30;
const M = (n: string) => `ep14/music/${n}`;
const N = (n: string) => `ep17/music/${n}`;   // өз музыкамыз (tools/synth_music_ep17.py)
const Q = (n: string) => `ep14/sfx/${n}`;
const X = (n: string) => `ep12/sfx/${n}`;
const W = (n: string) => `ep15/sfx/${n}`;
const Z = (n: string) => `ep17/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep17.py)
const C = (n: string) => `ep13/sfx/${n}`;
const Yf = (n: string) => `ep18/sfx/${n}`;    // өз SFX (tools/synth_sfx_ep18.py)
const Zz = (n: string) => `ep19/sfx/${n}`;    // өз SFX (tools/synth_sfx_ep19.py)
const MusicSeg: React.FC<{seg: Seg}> = ({seg}) => {
  const dur = seg.to - seg.from; const g = seg.vol ?? 1; const from = Math.max(0, seg.from - FADE / 2);
  return <Sequence from={from} durationInFrames={dur + FADE} name={'♪ ' + seg.track}>
    <Audio src={staticFile(`${seg.track}.mp3`)} loop startFrom={Math.round((seg.start ?? 0) * FPS)} volume={(f) => {
      const D = dur + FADE; const fade = interpolate(f, [0, FADE, Math.max(FADE + 1, D - FADE), Math.max(FADE + 2, D)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const sp = SP[from + f] ?? 0, k = K[from + f] ?? 1; return g * fade * (BED - (BED - DUCK * k) * sp);
    }} />
  </Sequence>;
};
const span = (a: number, b: number) => Math.max(1, b - a);
const bed = (src: string, a: number, b: number, vol: number, fade = 25): Fx => ({src, from: a, dur: span(a, b), vol, loop: true, fadeOut: fade});
const MUSIC: Seg[] = [
  {track: M('k6_kosh'), from: 0, to: endOf('005', 0.3), vol: 0.8},                  // бос базар, керуен
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка
  {track: M('k4_orda'), from: at('006', -0.4), to: at('014', -0.5)},                // екі сұлтан
  {track: N('k8_kesh'), from: at('014', -0.5), to: at('021', -0.5)},                // Анасы, түн
  {track: M('k5_ot'), from: at('021', -0.5), to: at('029', -0.5), start: 10},       // Шайбанидің оралуы
  {track: M('k6_kosh'), from: at('029', -0.5), to: at('041', -0.5), start: 30, vol: 0.8}, // жабылған базар
  {track: M('k3_qaraly'), from: at('041', -0.5), to: at('052', -0.5), start: 20},   // қыс жорығы
  {track: M('k2_jau'), from: at('052', -0.5), to: at('060', -0.5), vol: 0.7},       // Қасымның жеңісі
  {track: M('k1_dala'), from: at('060', -0.5), to: at('065', -0.5), start: 50},     // тоқтата білу
  {track: M('k5_ot'), from: at('065', -0.5), to: at('070', -0.5), start: 40, vol: 0.8}, // Мерв, от басы
  {track: N('k7_aqkiiz'), from: at('070', -0.5), to: at('082', -0.5)},              // жаңа хан
  {track: N('k8_kesh'), from: at('082', -0.5), to: TOTAL_FRAMES},                   // кешкі той
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const SFX: Fx[] = [
  bed(W('w2_desertwind'), 0, at('003'), 0.06),
  {src: X('s9_lock'), from: at('001', 3.0), dur: 40, vol: 0.12},
  bed(X('s8_hooves'), at('004'), endOf('004'), 0.1, 20),
  {src: Q('q9_camel'), from: at('004', 0.5), dur: 60, vol: 0.12},
  bed(Q('q17_fire'), at('010'), endOf('011'), 0.1),
  {src: X('s6_snort'), from: at('012', 0.8), dur: 48, vol: 0.15},
  {src: C('c6_spill'), from: at('012', 1.6), dur: 40, vol: 0.12},
  bed(X('s11_wind'), at('014'), endOf('019'), 0.04, 40),
  bed(Q('q17_fire'), at('014'), endOf('017'), 0.05),
  {src: Z('x1_felt'), from: at('019', 1.0), dur: 42, vol: 0.12},
  {src: Z('x2_scratch'), from: at('020', 1.0), dur: 90, vol: 0.12},
  bed(Q('q2_horde'), at('023'), endOf('023'), 0.07, 30),
  {src: Q('q6_unsheathe'), from: at('E06', 0.2), dur: 30, vol: 0.15},
  {src: Z('x2_scratch'), from: at('030'), dur: 60, vol: 0.12},
  bed(X('s8_hooves'), at('031'), endOf('031'), 0.08, 20),
  {src: C('c7_clink'), from: at('032', 0.3), dur: 40, vol: 0.15},
  {src: C('c5_water'), from: at('038', 0.5), dur: 90, vol: 0.1},
  // қыс жорығы
  bed(Q('q5_blizzard'), at('041'), endOf('049'), 0.06, 40),
  bed(Zz('z1_snowgallop'), at('041'), endOf('041'), 0.12, 25),
  {src: Q('q17_fire'), from: at('042'), dur: span(at('042'), endOf('043')), vol: 0.06, loop: true},
  {src: Z('x2_scratch'), from: at('042', 1.5), dur: 90, vol: 0.12},
  bed(Zz('z1_snowgallop'), at('044'), endOf('045'), 0.14, 25),
  {src: X('s7_whinny'), from: at('045', 0.4), dur: 54, vol: 0.12},
  bed(Zz('z1_snowgallop'), at('046'), endOf('046'), 0.12, 15),
  {src: X('s6_snort'), from: at('047', 0.2), dur: 48, vol: 0.15},
  {src: Z('x2_scratch'), from: at('050'), dur: 120, vol: 0.12},
  // Қасымның жеңісі
  bed(X('s11_wind'), at('052'), endOf('056'), 0.05, 40),
  bed(Zz('z4_feltsteps'), at('054', 1.5), endOf('055'), 0.12, 30),
  {src: Q('q13_mail'), from: at('055', 0.3), dur: 40, vol: 0.12},
  bed(Yf('y1_battle'), at('057'), endOf('057'), 0.18, 30),
  bed(Zz('z1_snowgallop'), at('057'), endOf('057'), 0.12, 30),
  {src: Zz('z3_arrows'), from: at('057', 0.8), dur: 90, vol: 0.15},
  bed(Zz('z1_snowgallop'), at('058', 0.5), endOf('059'), 0.08, 30),
  {src: X('s7_whinny'), from: at('059', 0.5), dur: 54, vol: 0.12},
  bed(X('s11_wind'), at('061'), endOf('064'), 0.05, 40),
  {src: Zz('z2_icecrack'), from: at('061', 1.0), dur: 75, vol: 0.12},
  {src: Q('q7_sheath'), from: at('062', 1.3), dur: 30, vol: 0.18},
  // Мерв, от басы
  {src: Q('q3_dabyl'), from: at('066', 0.5), dur: 90, vol: 0.1},
  bed(Q('q17_fire'), at('067'), endOf('069'), 0.1),
  bed(Q('q4_crickets'), at('067'), endOf('069'), 0.04),
  // жаңа хан
  bed(X('s13_birds'), at('070'), endOf('071'), 0.07, 30),
  bed(X('s8_hooves'), at('072'), endOf('072'), 0.08, 20),
  bed(X('s13_birds'), at('074'), endOf('081'), 0.06, 30),
  {src: Q('q16_flag'), from: at('074', 1.0), dur: 90, vol: 0.12},
  {src: Q('q16_flag'), from: at('075', 0.3), dur: 90, vol: 0.12},
  // кешкі той
  bed(Q('q4_crickets'), at('082'), TOTAL_FRAMES, 0.06, 40),
  bed(Q('q17_fire'), at('082'), TOTAL_FRAMES, 0.05, 40),
  bed(X('s8_hooves'), at('083'), endOf('084'), 0.06, 30),
  {src: X('s6_snort'), from: at('085', 1.5), dur: 48, vol: 0.15},
  {src: X('s7_whinny'), from: at('E18'), dur: 54, vol: 0.15},
  bed(Q('q1_gallop'), at('E18', 0.1), TOTAL_FRAMES, 0.15, 20),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack19: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
