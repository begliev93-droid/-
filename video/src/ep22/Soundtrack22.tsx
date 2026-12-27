import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep22 дыбысы — ep18–21 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'ҰЛЖАН': 0.4, 'ЕСЕН': 0.55, 'ШЫҒАЙ ХАН': 0.6, 'БИ': 0.6, 'ЕСІМ': 0.7, 'БАҚАЙ': 0.8};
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
  {track: N('k8_kesh'), from: 0, to: endOf('005', 0.3), vol: 0.9},                    // ілмек: кешкі дала, қарт Шығай
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка
  {track: N('k7_aqkiiz'), from: at('006', -0.4), to: at('016', -0.5), vol: 0.9},     // ақ киіз
  {track: M('k4_orda'), from: at('016', -0.5), to: at('022', -0.5)},                  // кек пе, жоспар ма
  {track: M('k6_kosh'), from: at('022', -0.5), to: at('033', -0.5), vol: 0.8},        // Бұхарамен одақ, Ходжент
  {track: M('k4_orda'), from: at('033', -0.5), to: at('043', -0.5), start: 40},       // ту Тәуекелге, жас буын
  {track: M('k5_ot'), from: at('043', -0.5), to: at('046', -0.5), vol: 0.8},          // Есеннің аманаты
  {track: M('k1_dala'), from: at('046', -0.5), to: at('053', -0.5), start: 50},       // Сырдария бойы
  {track: M('k2_jau'), from: at('053', -0.5), to: at('064', -0.5), vol: 0.8},         // шешуші жорық
  {track: M('k5_ot'), from: at('064', -0.5), to: at('071', -0.5), vol: 0.8, start: 30}, // Шығайдың қазасы
  {track: N('k8_kesh'), from: at('071', -0.5), to: at('075', -0.5), start: 20},       // одақтың бағасы
  {track: N('k7_aqkiiz'), from: at('075', -0.5), to: TOTAL_FRAMES, start: 30},        // аманат, финал
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар (ep12–20 өз SFX кітапханасы)
const SFX: Fx[] = [
  bed(X('s11_wind'), at('001'), endOf('001'), 0.05, 30),
  {src: Z('x1_felt'), from: at('002', 0.3), dur: 60, vol: 0.1},
  bed(X('s8_hooves'), at('003'), endOf('003'), 0.1, 25),
  {src: Q('q16_flag'), from: at('003', 0.5), dur: 90, vol: 0.1},
  bed(X('s8_hooves'), at('004'), endOf('004'), 0.08, 25),
  bed(X('s11_wind'), at('005'), endOf('007'), 0.04, 30),
  {src: Q('q16_flag'), from: at('008', 0.5), dur: 90, vol: 0.08},
  {src: Z('x1_felt'), from: at('012', 0.5), dur: 90, vol: 0.12},
  bed(Q('q17_fire'), at('017'), endOf('E04'), 0.04, 30),
  {src: Q('q6_unsheathe'), from: at('017', 0.6), dur: 40, vol: 0.1},
  {src: Q('q7_sheath'), from: at('019', 0.3), dur: 30, vol: 0.12},
  {src: Z('x2_scratch'), from: at('020', 0.3), dur: 90, vol: 0.1},
  bed(Q('q17_fire'), at('021'), endOf('021'), 0.06, 30),
  bed(C('c5_water'), at('023'), endOf('026'), 0.03, 30),
  bed(X('s13_birds'), at('027'), endOf('E06'), 0.05, 30),
  bed(Q('q12_river'), at('027'), endOf('027'), 0.04, 30),
  bed(X('s8_hooves'), at('028'), endOf('028'), 0.07, 25),
  {src: Q('q9_camel'), from: at('028', 1.0), dur: 60, vol: 0.08},
  bed(X('s8_hooves'), at('029'), endOf('029'), 0.05, 25),
  bed(Q('q17_fire'), at('030'), endOf('031'), 0.06, 30),
  bed(Q('q1_gallop'), at('032'), endOf('032'), 0.07, 30),
  {src: Q('q16_flag'), from: at('034', 0.3), dur: 90, vol: 0.1},
  {src: Q('q16_flag'), from: at('036', 0.5), dur: 90, vol: 0.1},
  bed(Q('q17_fire'), at('038'), endOf('E08'), 0.03, 30),
  bed(Q('q4_crickets'), at('038'), endOf('E08'), 0.02, 30),
  bed(A('a1_herd'), at('040'), endOf('040'), 0.07, 30),
  {src: X('s7_whinny'), from: at('041', 0.5), dur: 54, vol: 0.1},
  bed(X('s8_hooves'), at('041', 1.5), endOf('E09'), 0.08, 25),
  bed(A('a1_herd'), at('042'), endOf('042'), 0.1, 30),
  bed(Q('q5_blizzard'), at('043'), endOf('043'), 0.04, 30),
  bed(Q('q17_fire'), at('044'), endOf('045'), 0.03, 30),
  bed(X('s11_wind'), at('047'), endOf('047'), 0.06, 30),
  bed(A('a2_spade'), at('048'), endOf('E11'), 0.07, 20),
  bed(X('s8_hooves'), at('049'), endOf('049'), 0.07, 25),
  bed(Q('q17_fire'), at('050'), endOf('050'), 0.06, 30),
  bed(X('s2_boil'), at('050'), endOf('050'), 0.04, 30),
  bed(X('s11_wind'), at('051'), endOf('051'), 0.06, 30),
  bed(Q('q4_crickets'), at('052'), endOf('052'), 0.03, 30),
  bed(Q('q1_gallop'), at('053'), endOf('053'), 0.08, 30),
  bed(Q('q1_gallop'), at('054'), endOf('E12'), 0.1, 25),
  {src: X('s6_snort'), from: at('055', 0.8), dur: 48, vol: 0.1},
  bed(Q('q1_gallop'), at('057'), endOf('057'), 0.1, 25),
  bed(X('s8_hooves'), at('E13'), endOf('E13'), 0.05, 25),
  {src: Q('q6_unsheathe'), from: at('058', 0.4), dur: 40, vol: 0.12},
  bed(Yf('y1_battle'), at('059'), endOf('059'), 0.12, 30),
  {src: Zz('z3_arrows'), from: at('059', 1.0), dur: 60, vol: 0.1},
  bed(X('s11_wind'), at('060'), endOf('E14'), 0.05, 30),
  {src: X('s6_snort'), from: at('060', 1.0), dur: 48, vol: 0.1},
  bed(C('c5_water'), at('061'), endOf('061'), 0.04, 30),
  bed(X('s8_hooves'), at('063'), endOf('063'), 0.07, 25),
  bed(X('s11_wind'), at('064'), endOf('064'), 0.04, 30),
  bed(Q('q17_fire'), at('065'), endOf('E16'), 0.03, 30),
  {src: Z('x1_felt'), from: at('067', 0.5), dur: 90, vol: 0.12},
  bed(X('s11_wind'), at('068'), endOf('070'), 0.04, 30),
  {src: Q('q16_flag'), from: at('070', 0.5), dur: 90, vol: 0.1},
  bed(C('c5_water'), at('071'), endOf('071'), 0.03, 30),
  bed(X('s8_hooves'), at('072'), endOf('072'), 0.06, 25),
  bed(X('s8_hooves'), at('074'), endOf('074'), 0.06, 25),
  bed(Yf('y2_kariz'), at('075'), endOf('E18'), 0.05, 30),
  bed(A('a2_spade'), at('076'), endOf('077'), 0.07, 20),
  bed(Q('q17_fire'), at('078'), endOf('078'), 0.05, 30),
  bed(A('a2_spade'), at('079'), endOf('079'), 0.05, 20),
  bed(X('s13_birds'), at('080'), endOf('080'), 0.04, 30),
  bed(Q('q4_crickets'), at('081'), TOTAL_FRAMES, 0.03, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack22: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
