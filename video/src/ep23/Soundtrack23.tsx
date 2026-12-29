import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep23 дыбысы — ep18–21 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'СӘУЛЕ': 0.4, 'ДӘУЛЕТ': 0.55, 'ЖОМАРТ': 0.7, 'ЕСІМ': 0.7, 'БАҚАЙ': 0.8, 'ҚҰЛМҰХАММЕД': 0.8};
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
  {track: N('k8_kesh'), from: 0, to: endOf('005', 0.3), vol: 0.9},                    // ілмек
  {track: M('k1_dala'), from: endOf('005', 0.3), to: at('006', -0.4), vol: 1.3, start: 30}, // заставка
  {track: M('k4_orda'), from: at('006', -0.4), to: at('016', -0.5)},                  // уәде мен намыс
  {track: N('k7_aqkiiz'), from: at('016', -0.5), to: at('019', -0.5), vol: 0.8},     // жаңа буын, бесік
  {track: M('k2_jau'), from: at('019', -0.5), to: at('022', -0.5), vol: 0.8},         // Ташкент қақпасы
  {track: M('k5_ot'), from: at('022', -0.5), to: at('026', -0.5), vol: 0.8},          // жеңіліс, сабақ
  {track: N('k8_kesh'), from: at('026', -0.5), to: at('031', -0.5), start: 20},       // Сібір, кәріз
  {track: M('k6_kosh'), from: at('031', -0.5), to: at('037', -0.5), vol: 0.8},        // Ташкент халқы
  {track: M('k4_orda'), from: at('037', -0.5), to: at('049', -0.5), start: 40},       // Мәскеуге елші
  {track: M('k1_dala'), from: at('049', -0.5), to: at('057', -0.5), start: 50},       // он екі жыл күту
  {track: M('k2_jau'), from: at('057', -0.5), to: at('066', -0.5), vol: 0.8, start: 20}, // ұлы жорық, қоршау
  {track: M('k5_ot'), from: at('066', -0.5), to: at('071', -0.5), vol: 0.8, start: 30}, // жарақат, қаза
  {track: N('k7_aqkiiz'), from: at('071', -0.5), to: TOTAL_FRAMES, start: 30},        // аманат, финал
];
// ❌ жұрт шуы жоқ: тек жеке дыбыстар (ep12–20 өз SFX кітапханасы)
const SFX: Fx[] = [
  bed(X('s11_wind'), at('001'), endOf('001'), 0.05, 30),
  bed(X('s8_hooves'), at('002'), endOf('002'), 0.1, 25),
  {src: Q('q16_flag'), from: at('002', 0.5), dur: 90, vol: 0.1},
  bed(Q('q1_gallop'), at('004'), endOf('004', -2), 0.08, 25),
  {src: Z('x1_felt'), from: at('006', 0.3), dur: 90, vol: 0.12},
  {src: Q('q7_sheath'), from: at('011', 0.5), dur: 30, vol: 0.1},
  bed(X('s8_hooves'), at('012'), endOf('012'), 0.09, 25),
  bed(X('s11_wind'), at('013'), endOf('015'), 0.04, 30),
  bed(Yf('y4_cradle'), at('016'), endOf('E04'), 0.05, 30),
  bed(Q('q17_fire'), at('016'), endOf('E04'), 0.03, 30),
  bed(Q('q1_gallop'), at('019'), endOf('019'), 0.08, 25),
  {src: Q('q6_unsheathe'), from: at('020', 0.6), dur: 40, vol: 0.12},
  bed(Q('q1_gallop'), at('E05'), endOf('E05'), 0.12, 15),
  bed(Yf('y1_battle'), at('021'), endOf('021'), 0.12, 30),
  {src: Zz('z3_arrows'), from: at('021', 0.5), dur: 60, vol: 0.1},
  bed(X('s8_hooves'), at('022'), endOf('023'), 0.05, 25),
  bed(Q('q17_fire'), at('024'), endOf('025'), 0.04, 30),
  {src: Z('x2_scratch'), from: at('024', 2.0), dur: 90, vol: 0.08},
  bed(Q('q5_blizzard'), at('026', 4.0), endOf('027'), 0.05, 30),
  bed(Yf('y2_kariz'), at('028'), endOf('030'), 0.04, 30),
  bed(A('a2_spade'), at('028'), endOf('E07'), 0.06, 20),
  bed(X('s11_wind'), at('029'), endOf('030'), 0.04, 30),
  bed(A('a5_pebbles'), at('031'), endOf('031'), 0.04, 20),
  bed(X('s8_hooves'), at('032'), endOf('032'), 0.05, 25),
  bed(X('s13_birds'), at('033'), endOf('036'), 0.04, 30),
  bed(X('s8_hooves'), at('037'), endOf('037'), 0.05, 25),
  {src: Q('q9_camel'), from: at('037', 1.5), dur: 60, vol: 0.08},
  bed(Q('q17_fire'), at('038'), endOf('E09'), 0.03, 30),
  {src: Z('x1_felt'), from: at('040', 4.0), dur: 40, vol: 0.12},
  {src: Q('q16_flag'), from: at('041', 0.5), dur: 90, vol: 0.1},
  bed(Q('q9_camel'), at('044'), endOf('044'), 0.06, 25),
  bed(X('s13_birds'), at('045'), endOf('047'), 0.04, 30),
  {src: Yf('y1_battle'), from: at('048', 0.5), dur: 40, vol: 0.08},
  bed(A('a1_herd'), at('049'), endOf('049'), 0.08, 30),
  bed(Q('q17_fire'), at('050'), endOf('050'), 0.04, 30),
  {src: Q('q16_flag'), from: at('051', 0.5), dur: 90, vol: 0.1},
  bed(X('s8_hooves'), at('051', 2.0), endOf('051'), 0.06, 25),
  {src: X('s6_snort'), from: at('054', 0.5), dur: 48, vol: 0.1},
  bed(Q('q1_gallop'), at('056'), endOf('057'), 0.08, 25),
  bed(X('s8_hooves'), at('058'), endOf('E13'), 0.07, 25),
  {src: Q('q16_flag'), from: at('060', 1.0), dur: 90, vol: 0.1},
  bed(Q('q1_gallop'), at('062'), endOf('062'), 0.08, 25),
  bed(Yf('y1_battle'), at('063'), endOf('065'), 0.1, 30),
  {src: Zz('z3_arrows'), from: at('063', 1.0), dur: 60, vol: 0.1},
  bed(Yf('y1_battle'), at('E15'), endOf('066'), 0.1, 30),
  bed(Q('q17_fire'), at('067'), endOf('068'), 0.03, 30),
  bed(X('s11_wind'), at('069'), endOf('070'), 0.04, 30),
  bed(X('s8_hooves'), at('071'), endOf('071'), 0.05, 25),
  {src: Q('q7_sheath'), from: at('072', 3.0), dur: 30, vol: 0.12},
  bed(Yf('y2_kariz'), at('075'), endOf('E18'), 0.05, 30),
  bed(A('a2_spade'), at('076'), endOf('076'), 0.06, 20),
  bed(Q('q17_fire'), at('077'), endOf('077'), 0.05, 30),
  bed(Q('q4_crickets'), at('077'), TOTAL_FRAMES, 0.03, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack23: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
