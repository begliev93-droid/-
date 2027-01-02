import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep24 дыбысы — ep18–21 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'СӘУЛЕ': 0.4, 'ДӘУЛЕТ': 0.55, 'ЖОМАРТ': 0.7, 'ЕСІМ': 0.7, 'БАҚАЙ': 0.8, 'АҚАН': 0.5, 'ӘБІЛҒАЗЫ': 0.7, 'ТҰРСЫН ХАН': 0.8, 'ЖАЛАҢТӨС': 0.8};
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
  {track: N('k8_kesh'), from: 0, to: endOf('003', 0.3), vol: 0.9},                    // ілмек
  {track: M('k1_dala'), from: endOf('003', 0.3), to: at('004', -0.4), vol: 1.3, start: 30}, // заставка
  {track: M('k4_orda'), from: at('004', -0.4), to: at('010', -0.5)},                  // ақ киіз, бітім
  {track: M('k6_kosh'), from: at('010', -0.5), to: at('015', -0.5), vol: 0.8},        // Түркістан базары
  {track: M('k2_jau'), from: at('015', -0.5), to: at('020', -0.5), vol: 0.8},         // Ташкент 1607
  {track: M('k5_ot'), from: at('020', -0.5), to: at('025', -0.5), vol: 0.8},          // қос билік
  {track: M('k1_dala'), from: at('025', -0.5), to: at('031', -0.5), start: 50},       // сабыр, Моғолстан
  {track: M('k4_orda'), from: at('031', -0.5), to: at('039', -0.5), start: 40},       // бір туда, Әбілғазы
  {track: M('k2_jau'), from: at('039', -0.5), to: at('048', -0.5), vol: 0.8, start: 20}, // сатқындық, Сайрам
  {track: N('k7_aqkiiz'), from: at('048', -0.5), to: at('051', -0.5), vol: 0.8},     // отбасы аман
  {track: M('k5_ot'), from: at('051', -0.5), to: at('056', -0.5), vol: 0.8, start: 30}, // қатаған
  {track: M('k4_orda'), from: at('056', -0.5), to: at('063', -0.5), start: 60},       // ескі жол
  {track: N('k7_aqkiiz'), from: at('063', -0.5), to: TOTAL_FRAMES, start: 30},        // аманат, финал
];
const SFX: Fx[] = [
  bed(Q('q17_fire'), at('001'), endOf('001'), 0.05, 30),
  bed(X('s11_wind'), at('001'), endOf('001'), 0.04, 30),
  bed(X('s8_hooves'), at('002'), endOf('002'), 0.1, 25),
  {src: Q('q16_flag'), from: at('002', 0.5), dur: 90, vol: 0.1},
  {src: Z('x1_felt'), from: at('004', 0.3), dur: 90, vol: 0.12},
  bed(Q('q1_gallop'), at('005'), endOf('005', -1), 0.08, 25),
  bed(X('s11_wind'), at('009'), endOf('009'), 0.04, 30),
  bed(Q('q9_camel'), at('010'), endOf('010'), 0.05, 25),
  bed(X('s13_birds'), at('011'), endOf('012'), 0.04, 30),
  bed(Q('q17_fire'), at('013'), endOf('013'), 0.03, 30),
  {src: A('a4_gate'), from: at('015', 0.3), dur: 60, vol: 0.12},
  bed(Q('q1_gallop'), at('015', 0.8), endOf('015'), 0.09, 25),
  {src: X('s4_door'), from: at('018', 0.1), dur: 30, vol: 0.1},
  bed(Yf('y1_battle'), at('020'), endOf('020', -2), 0.1, 30),
  {src: Z('x1_felt'), from: at('021', 0.3), dur: 90, vol: 0.12},
  bed(X('s13_birds'), at('024'), endOf('E06'), 0.04, 30),
  bed(X('s8_hooves'), at('025'), endOf('025'), 0.06, 25),
  bed(A('a1_herd'), at('026'), endOf('026'), 0.05, 30),
  bed(Q('q1_gallop'), at('027'), endOf('027', -1), 0.07, 25),
  bed(Q('q17_fire'), at('029'), endOf('029'), 0.04, 30),
  bed(Q('q2_horde'), at('030'), endOf('030'), 0.07, 30),
  bed(Yf('y1_battle'), at('031'), endOf('031'), 0.1, 30),
  {src: Zz('z3_arrows'), from: at('031', 0.5), dur: 60, vol: 0.1},
  {src: X('s6_snort'), from: at('032', 0.5), dur: 48, vol: 0.1},
  {src: Q('q16_flag'), from: at('038', 0.5), dur: 90, vol: 0.1},
  bed(Q('q2_horde'), at('039'), endOf('039'), 0.08, 30),
  bed(Q('q1_gallop'), at('040'), endOf('040'), 0.08, 25),
  bed(Q('q17_fire'), at('041'), endOf('E11'), 0.03, 30),
  bed(Q('q1_gallop'), at('043'), endOf('043', -1), 0.07, 25),
  bed(Q('q4_crickets'), at('043'), endOf('E12'), 0.03, 40),
  {src: Q('q16_flag'), from: at('045', 0.5), dur: 90, vol: 0.1},
  bed(Q('q1_gallop'), at('E13'), endOf('E13'), 0.12, 15),
  bed(Yf('y1_battle'), at('046'), endOf('046'), 0.12, 30),
  {src: Zz('z3_arrows'), from: at('046', 0.8), dur: 60, vol: 0.1},
  bed(X('s11_wind'), at('047'), endOf('047'), 0.05, 30),
  bed(X('s13_birds'), at('048'), endOf('E14'), 0.04, 30),
  bed(X('s11_wind'), at('051'), endOf('051'), 0.05, 30),
  bed(X('s11_wind'), at('054'), endOf('054'), 0.04, 30),
  bed(X('s12_sheep'), at('055'), endOf('055'), 0.04, 30),
  {src: Z('x2_scratch'), from: at('057', 1.0), dur: 90, vol: 0.08},
  bed(X('s12_sheep'), at('061'), endOf('061'), 0.03, 30),
  bed(X('s11_wind'), at('063'), endOf('063'), 0.04, 30),
  bed(X('s8_hooves'), at('064'), endOf('064'), 0.06, 25),
  {src: Q('q16_flag'), from: at('064', 0.5), dur: 90, vol: 0.1},
  bed(Q('q17_fire'), at('065'), endOf('068'), 0.03, 30),
  {src: Q('q7_sheath'), from: at('065', 2.0), dur: 30, vol: 0.12},
  bed(X('s11_wind'), at('069'), endOf('069'), 0.04, 30),
  bed(Q('q4_crickets'), at('070'), TOTAL_FRAMES, 0.03, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack24: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
