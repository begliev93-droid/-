import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep20 дыбысы — ep18/19 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'АЙША': 0.4, 'ЕСЕН': 0.55, 'ХАЙДАР': 0.55, 'БИ': 0.6, 'АҚЖОЛ': 0.7, 'ТӨЛЕУ': 0.8, 'ҚАТТАБЕК': 0.8};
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
  {track: M('k1_dala'), from: 0, to: endOf('005', 0.3), vol: 0.9},                    // ілмек, көш
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка
  {track: M('k4_orda'), from: at('006', -0.4), to: at('015', -0.5)},                  // хан ордасы
  {track: M('k6_kosh'), from: at('015', -0.5), to: at('022', -0.5), vol: 0.8},        // Сайрам
  {track: M('k1_dala'), from: at('022', -0.5), to: at('032', -0.5), start: 50},       // Саид хан, жылқы
  {track: N('k7_aqkiiz'), from: at('032', -0.5), to: at('039', -0.5)},                // қолжазба, дастархан
  {track: N('k8_kesh'), from: at('039', -0.5), to: at('045', -0.5), start: 20},       // миллион?
  {track: M('k4_orda'), from: at('045', -0.5), to: at('059', -0.5), start: 40},       // қасқа жол, дау
  {track: M('k1_dala'), from: at('059', -0.5), to: at('067', -0.5), start: 80, vol: 0.9}, // шебер мен шәкірт
  {track: M('k5_ot'), from: at('067', -0.5), to: at('075', -0.5), vol: 0.8},          // ханның қазасы
  {track: N('k8_kesh'), from: at('075', -0.5), to: at('083', -0.5)},                  // аманат
  {track: N('k7_aqkiiz'), from: at('083', -0.5), to: TOTAL_FRAMES, start: 30},        // финал
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const SFX: Fx[] = [
  {src: C('c7_clink'), from: at('001', 0.5), dur: 40, vol: 0.12},
  bed(A('a1_herd'), at('001', 4.0), endOf('001'), 0.12, 30),
  bed(X('s11_wind'), at('002'), endOf('002'), 0.03, 30),
  bed(X('s8_hooves'), at('003'), endOf('003'), 0.08, 25),
  bed(W('w2_desertwind'), at('004'), endOf('005'), 0.04, 30),
  {src: Q('q9_camel'), from: at('004', 1.0), dur: 60, vol: 0.1},
  bed(X('s13_birds'), at('007'), endOf('009'), 0.05, 30),
  {src: Q('q8_whip'), from: at('009', 0.8), dur: 30, vol: 0.12},
  bed(Q('q1_gallop'), at('009', 2.5), endOf('009'), 0.1, 20),
  {src: A('a2_spade'), from: at('010', 0.5), dur: 60, vol: 0.08},
  {src: A('a5_pebbles'), from: at('013', 0.5), dur: 90, vol: 0.1},
  bed(X('s8_hooves'), at('015'), endOf('015'), 0.07, 25),
  {src: X('s9_lock'), from: at('017', 1.5), dur: 60, vol: 0.12},
  {src: A('a4_gate'), from: at('020'), dur: 105, vol: 0.12},
  bed(A('a3_brick'), at('021'), endOf('021'), 0.12, 20),
  bed(X('s8_hooves'), at('022'), endOf('023'), 0.08, 25),
  bed(A('a1_herd'), at('024'), endOf('E03'), 0.16, 30),
  {src: C('c5_water'), from: at('027', 0.3), dur: 60, vol: 0.08},
  bed(A('a1_herd'), at('027', 2.5), endOf('027'), 0.1, 30),
  {src: X('s6_snort'), from: at('030', 1.0), dur: 48, vol: 0.14},
  {src: X('s7_whinny'), from: at('031', 1.5), dur: 54, vol: 0.1},
  {src: Z('x2_scratch'), from: at('032'), dur: 90, vol: 0.12},
  bed(A('a1_herd'), at('033'), endOf('033'), 0.14, 30),
  {src: C('c5_water'), from: at('038', 0.3), dur: 70, vol: 0.08},
  {src: A('a5_pebbles'), from: at('040'), dur: 150, vol: 0.12},
  {src: X('s12_sheep'), from: at('042', 0.3), dur: 96, vol: 0.1},
  bed(Yf('y2_kariz'), at('048'), endOf('055'), 0.05, 30),
  {src: Q('q8_whip'), from: at('052', 2.5), dur: 30, vol: 0.06},
  bed(Yf('y2_kariz'), at('056'), endOf('056'), 0.1, 30),
  bed(X('s13_birds'), at('059'), endOf('061'), 0.05, 30),
  bed(Yf('y2_kariz'), at('062'), endOf('E11'), 0.08, 30),
  {src: A('a2_spade'), from: at('064', 1.0), dur: 90, vol: 0.08},
  bed(Yf('y2_kariz'), at('066'), endOf('066'), 0.06, 30),
  bed(X('s11_wind'), at('067'), endOf('069'), 0.05, 40),
  {src: Q('q16_flag'), from: at('067', 0.5), dur: 90, vol: 0.12},
  bed(Q('q17_fire'), at('070'), endOf('072'), 0.08, 30),
  bed(Q('q17_fire'), at('075'), endOf('081'), 0.07, 30),
  bed(Q('q4_crickets'), at('075'), endOf('081'), 0.03, 30),
  {src: X('s10_chest'), from: at('075', 1.0), dur: 90, vol: 0.12},
  {src: Q('q7_sheath'), from: at('079', 0.5), dur: 30, vol: 0.12},
  bed(X('s13_birds'), at('083'), endOf('E18'), 0.06, 30),
  {src: A('a2_spade'), from: at('084', 1.0), dur: 90, vol: 0.06},
  bed(A('a1_herd'), at('085'), TOTAL_FRAMES, 0.08, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack20: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
