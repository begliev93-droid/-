import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep18 дыбысы (ep17 тәсілі, одан да бәсең — иесінің өтініші 20.12: «өте баяу естілсе де жеткілікті»). Иесінің өтініші (19.12): фондағы музыка ep16-дан да бәсең, сөзге мүлде кедергі жасамасын;
// әйел дауысы / ақырын, сыбырлап сөйлеген жерде музыка одан да баяу. Сондықтан:
// 1) BED/DUCK төмен; 2) сөз маскасы реплика уақытынан (энергиядан емес — ақырын сөзде де музыка толық басылады);
// 3) әр репликаның өз коэффициенті: дауыс түрі (әйел, жылаған, ентіккен) × репликаның өз қаттылығы (env орташасы).
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'АНАСЫ': 0.45, 'АЙША': 0.45, 'ШЕЙХ': 0.6, 'ШЕБЕР': 0.7, 'ЖӘНІБЕК': 0.6, 'ТӨЛЕУ': 0.8};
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
  {track: M('k1_dala'), from: 0, to: endOf('005', 0.3)},                           // ілмек
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка (сөз жоқ)
  {track: M('k4_orda'), from: at('006', -0.4), to: at('019', -0.5)},               // құлаған тақ, от басы, киіз
  {track: M('k5_ot'), from: at('019', -0.5), to: at('026', -0.5), start: 10},      // қашқын сұлтан, шейх
  {track: M('k6_kosh'), from: at('026', -0.5), to: at('037', -0.5), start: 30, vol: 0.8}, // неге қала?
  {track: M('k2_jau'), from: at('037', -0.5), to: at('044', -0.5), vol: 0.7},      // Сауран түбіндегі шайқас
  {track: N('k7_aqkiiz'), from: at('044', -0.5), to: at('054', -0.5)},             // қақпа ашылды, кәріз
  {track: M('k3_qaraly'), from: at('054', -0.5), to: at('066', -0.5), start: 20},  // жеңіліс пен жеңіс
  {track: M('k1_dala'), from: at('066', -0.5), to: at('070', -0.5), start: 50},    // Айша, той
  {track: M('k5_ot'), from: at('070', -0.5), to: at('072', -0.5), start: 40, vol: 0.8}, // Жолбасшы
  {track: N('k8_kesh'), from: at('072', -0.5), to: TOTAL_FRAMES},                  // Сырым, кешкі Сауран
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const SFX: Fx[] = [
  bed(Q('q12_river'), 0, at('003'), 0.1),
  bed(X('s13_birds'), 0, at('003'), 0.08),
  {src: Q('q6_unsheathe'), from: at('E01'), dur: 30, vol: 0.2},
  {src: X('s7_whinny'), from: at('004', 0.3), dur: 54, vol: 0.12},
  {src: Q('q16_flag'), from: at('006', 0.8), dur: 90, vol: 0.15},
  bed(Q('q17_fire'), at('009'), at('013'), 0.12),
  bed(X('s8_hooves'), at('013'), endOf('013'), 0.12, 20),
  bed(X('s13_birds'), at('015'), at('019'), 0.08),
  {src: Z('x1_felt'), from: at('E05'), dur: 30, vol: 0.12},
  bed(X('s8_hooves'), at('019'), endOf('019'), 0.12, 20),
  bed(W('w2_desertwind'), at('019'), endOf('019'), 0.06),
  bed(X('s8_hooves'), at('032'), endOf('032'), 0.12, 20),
  bed(Q('q5_blizzard'), at('032'), at('036'), 0.05),
  {src: X('s6_snort'), from: at('035', 0.6), dur: 48, vol: 0.15},
  // Сауран
  bed(X('s8_hooves'), at('037'), endOf('037'), 0.12, 20),
  {src: Q('q6_unsheathe'), from: at('038', 0.3), dur: 30, vol: 0.22},
  bed(Yf('y1_battle'), at('039'), endOf('039'), 0.2, 30),
  bed(Q('q1_gallop'), at('040'), endOf('040'), 0.15, 20),
  {src: Q('q15_gate'), from: at('044', 0.6), dur: 90, vol: 0.2},
  bed(Q('q1_gallop'), at('045'), endOf('045'), 0.15, 15),
  {src: X('s6_snort'), from: at('E10', 0.1), dur: 48, vol: 0.15},
  bed(Yf('y2_kariz'), at('049', 2.0), endOf('053'), 0.12, 30),
  {src: C('c4_windlass'), from: at('050'), dur: 90, vol: 0.12},
  // жеңіліс пен жеңіс
  bed(Yf('y1_battle'), at('054'), endOf('054'), 0.1, 30),
  bed(X('s8_hooves'), at('055'), endOf('055'), 0.1, 20),
  {src: C('c7_clink'), from: at('E13', 0.4), dur: 40, vol: 0.2},
  {src: Z('x2_scratch'), from: at('058', 0.5), dur: 90, vol: 0.15},
  bed(Yf('y1_battle'), at('060'), endOf('060'), 0.15, 30),
  bed(Q('q4_crickets'), at('062'), endOf('065'), 0.1, 40),
  bed(Q('q17_fire'), at('065'), endOf('065'), 0.07),
  // жаңа ұрпақ
  bed(C('c5_water'), at('066'), endOf('068'), 0.07, 30),
  bed(X('s13_birds'), at('066'), endOf('069'), 0.07, 30),
  bed(Q('q5_blizzard'), at('070'), endOf('071'), 0.05, 30),
  {src: Q('q11_snowsteps'), from: at('071', 0.2), dur: 75, vol: 0.12},
  bed(Yf('y4_cradle'), at('072', 1.0), endOf('073'), 0.08, 30),
  {src: Q('q16_flag'), from: at('074', 1.0), dur: 90, vol: 0.12},
  {src: Z('x1_felt'), from: at('075', 0.5), dur: 42, vol: 0.12},
  bed(Yf('y4_cradle'), at('077'), endOf('079'), 0.05, 30),
  bed(Q('q4_crickets'), at('080'), at('082'), 0.08, 40),
  // кәріз құдығы, бақа
  {src: C('c4_windlass'), from: at('082', 1.0), dur: 120, vol: 0.12},
  bed(Yf('y2_kariz'), at('082', 2.0), TOTAL_FRAMES, 0.08, 30),
  {src: Yf('y3_frog'), from: at('083', 1.8), dur: 45, vol: 0.25},
  {src: Yf('y3_frog'), from: at('E19'), dur: 45, vol: 0.2},
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack18: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
