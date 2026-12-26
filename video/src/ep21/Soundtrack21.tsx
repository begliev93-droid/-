import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep21 дыбысы — ep18/19/20 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'ҰЛЖАН': 0.4, 'ЖОМАРТ-БАЛА': 0.55, 'ЕСЕН': 0.6, 'АҚЖОЛ': 0.6, 'БАҚАЙ': 0.8, 'ТӨЛЕУ': 0.8};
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
const A = (n: string) => `ep20/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep20.py)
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
  {track: M('k1_dala'), from: 0, to: endOf('005', 0.3), vol: 0.9},                     // ілмек: кітап, дала, әскер
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка
  {track: M('k5_ot'), from: at('006', -0.4), to: at('013', -0.5), vol: 0.8},           // Ақжолдың қазасы, шырақ
  {track: M('k4_orda'), from: at('013', -0.5), to: at('026', -0.5)},                   // Тахир хан
  {track: N('k7_aqkiiz'), from: at('026', -0.5), to: at('034', -0.5)},                 // Хайдар, ауыл
  {track: M('k4_orda'), from: at('034', -0.5), to: at('042', -0.5), start: 40},        // Хақназар хан
  {track: M('k6_kosh'), from: at('042', -0.5), to: at('053', -0.5), vol: 0.8},         // ноғай мырзалары
  {track: M('k2_jau'), from: at('053', -0.5), to: at('059', -0.5), vol: 0.8},          // Көшім, шайқас
  {track: M('k1_dala'), from: at('059', -0.5), to: at('062', -0.5), start: 50},        // шекара, отбасы
  {track: N('k8_kesh'), from: at('062', -0.5), to: at('067', -0.5), start: 20},        // Чебуков хаты
  {track: M('k5_ot'), from: at('067', -0.5), to: at('076', -0.5), vol: 0.8, start: 30}, // опасыз келіссөз
  {track: N('k8_kesh'), from: at('076', -0.5), to: at('083', -0.5)},                   // аманат
  {track: N('k7_aqkiiz'), from: at('083', -0.5), to: TOTAL_FRAMES, start: 30},         // финал
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const SFX: Fx[] = [
  {src: Z('x2_scratch'), from: at('001', 0.3), dur: 120, vol: 0.12},
  bed(A('a1_herd'), at('002'), endOf('002'), 0.1, 30),
  bed(X('s8_hooves'), at('003'), endOf('003'), 0.1, 25),
  {src: Q('q16_flag'), from: at('003', 0.5), dur: 90, vol: 0.1},
  bed(X('s11_wind'), at('004'), endOf('005'), 0.05, 30),
  bed(Q('q17_fire'), at('007'), endOf('010'), 0.05, 30),
  {src: Q('q7_sheath'), from: at('009', 0.5), dur: 30, vol: 0.12},
  bed(X('s11_wind'), at('011'), endOf('011'), 0.06, 30),
  {src: Q('q8_whip'), from: at('014', 1.0), dur: 30, vol: 0.12},
  {src: Q('q15_gate'), from: at('016', 0.5), dur: 60, vol: 0.06},
  bed(Yf('y4_cradle'), at('018'), endOf('019'), 0.08, 30),
  bed(Yf('y2_kariz'), at('020'), endOf('E05'), 0.06, 30),
  {src: A('a2_spade'), from: at('020', 1.0), dur: 90, vol: 0.08},
  bed(X('s8_hooves'), at('021'), endOf('022'), 0.07, 25),
  bed(Q('q17_fire'), at('023'), endOf('024'), 0.07, 30),
  bed(X('s11_wind'), at('025'), endOf('025'), 0.06, 30),
  {src: Z('x2_scratch'), from: at('026'), dur: 90, vol: 0.12},
  bed(X('s2_boil'), at('030'), endOf('031'), 0.06, 30),
  bed(A('a1_herd'), at('032'), endOf('032'), 0.1, 30),
  bed(X('s13_birds'), at('033'), endOf('033'), 0.05, 30),
  {src: Z('x1_felt'), from: at('034', 0.5), dur: 90, vol: 0.12},
  {src: Q('q16_flag'), from: at('035', 0.5), dur: 90, vol: 0.1},
  {src: X('s7_whinny'), from: at('038', 1.0), dur: 54, vol: 0.1},
  bed(X('s8_hooves'), at('039'), endOf('039'), 0.06, 25),
  {src: X('s12_sheep'), from: at('041', 0.3), dur: 96, vol: 0.08},
  bed(X('s8_hooves'), at('043'), endOf('043'), 0.09, 25),
  {src: Q('q6_unsheathe'), from: at('047', 0.3), dur: 40, vol: 0.1},
  bed(X('s8_hooves'), at('049'), endOf('049'), 0.07, 25),
  bed(Yf('y2_kariz'), at('051'), endOf('E12'), 0.06, 30),
  {src: A('a2_spade'), from: at('051', 1.0), dur: 90, vol: 0.08},
  bed(X('s11_wind'), at('054'), endOf('054'), 0.05, 30),
  {src: Q('q2_horde'), from: at('E13'), dur: 90, vol: 0.12},
  bed(Yf('y1_battle'), at('056'), endOf('056'), 0.12, 30),
  {src: Zz('z3_arrows'), from: at('056', 1.0), dur: 60, vol: 0.1},
  {src: X('s6_snort'), from: at('057', 0.5), dur: 48, vol: 0.12},
  bed(X('s11_wind'), at('059'), endOf('059'), 0.05, 30),
  bed(X('s13_birds'), at('060'), endOf('061'), 0.05, 30),
  bed(X('s11_wind'), at('063'), endOf('063'), 0.07, 30),
  {src: Z('x2_scratch'), from: at('065', 0.5), dur: 90, vol: 0.1},
  bed(Q('q1_gallop'), at('066', 1.3), endOf('066'), 0.1, 20),
  bed(X('s11_wind'), at('068'), endOf('068'), 0.05, 30),
  {src: X('s6_snort'), from: at('069', 0.5), dur: 48, vol: 0.12},
  bed(X('s8_hooves'), at('070', 2.0), endOf('070'), 0.06, 25),
  bed(X('s11_wind'), at('071'), endOf('073'), 0.05, 40),
  {src: Q('q16_flag'), from: at('074', 0.5), dur: 90, vol: 0.12},
  bed(Q('q17_fire'), at('075'), endOf('075'), 0.08, 30),
  bed(Q('q4_crickets'), at('075'), endOf('082'), 0.03, 30),
  bed(Q('q17_fire'), at('076'), endOf('082'), 0.04, 30),
  {src: X('s10_chest'), from: at('076', 0.8), dur: 90, vol: 0.12},
  {src: Q('q7_sheath'), from: at('079', 0.5), dur: 30, vol: 0.1},
  bed(X('s13_birds'), at('083'), endOf('E18'), 0.06, 30),
  bed(Yf('y2_kariz'), at('083'), endOf('E18'), 0.05, 30),
  bed(X('s13_birds'), at('084'), endOf('084'), 0.05, 30),
  bed(A('a1_herd'), at('085'), TOTAL_FRAMES, 0.08, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack21: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
