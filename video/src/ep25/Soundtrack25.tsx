import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Seg, Fx} from '../lib/soundtrack';
// ep25 дыбысы — ep18–21 деңгейі (иесі мақұлдаған): музыка өте бәсең, сөзге мүлде кедергі жасамайды.
// Иесінің өтініші (23.12): «музыка озвучкаға кедергі келтірмесін, өте бәсең дыбысты музыка болсын».
// Әйел дауысы, бала, ақырын реплика — музыка одан да баяу (VOICE_K). Жұрт шуы ЖОҚ.
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const BED = 0.12;   // ep17: 0.15
const DUCK = 0.022; // ep17: 0.028
const VOICE_K: Record<string, number> = {'ТОЛҒАНАЙ': 0.4, 'ЕРЖАН': 0.55, 'АҚАН': 0.55, 'ДӘУЛЕТ': 0.6, 'ЖӘҢГІР': 0.8, 'БАТЫР ҚОНТАЙШЫ': 0.8, 'ЖАЛАҢТӨС': 0.8};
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
const B = (n: string) => `ep25/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep25.py): мылтық, тас, шатқал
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
  {track: M('k4_orda'), from: at('004', -0.4), to: at('010', -0.5)},                  // ақ киіз
  {track: M('k2_jau'), from: at('010', -0.5), to: at('017', -0.5), vol: 0.8},         // жоңғар, тұтқын
  {track: M('k4_orda'), from: at('017', -0.5), to: at('022', -0.5), start: 40},       // одақ
  {track: M('k6_kosh'), from: at('022', -0.5), to: at('025', -0.5), vol: 0.8},        // мылтық
  {track: N('k7_aqkiiz'), from: at('025', -0.5), to: at('028', -0.5), vol: 0.8},     // отбасы
  {track: M('k2_jau'), from: at('028', -0.5), to: at('034', -0.5), vol: 0.8, start: 20}, // барлау
  {track: N('k8_kesh'), from: at('034', -0.5), to: at('041', -0.5), vol: 0.8, start: 20}, // түнгі ор
  {track: M('k5_ot'), from: at('041', -0.5), to: at('047', -0.5), vol: 0.8},          // Орбұлақ шайқасы
  {track: M('k1_dala'), from: at('047', -0.5), to: at('050', -0.5), start: 50},       // жеңіс
  {track: M('k6_kosh'), from: at('050', -0.5), to: at('054', -0.5), vol: 0.8, start: 30}, // жылдар соғысы
  {track: M('k2_jau'), from: at('054', -0.5), to: at('058', -0.5), vol: 0.8, start: 40}, // жекпе-жек
  {track: N('k8_kesh'), from: at('058', -0.5), to: at('061', -0.5), vol: 0.8},       // қаза
  {track: N('k7_aqkiiz'), from: at('061', -0.5), to: TOTAL_FRAMES, start: 30},        // аманат, финал
];
const SFX: Fx[] = [
  bed(X('s11_wind'), at('001'), endOf('001'), 0.05, 30),
  bed(Q('q2_horde'), at('001', 2), endOf('001'), 0.05, 30),
  bed(X('s11_wind'), at('002'), endOf('002'), 0.05, 30),
  {src: Q('q16_flag'), from: at('002', 0.5), dur: 90, vol: 0.1},
  {src: Z('x1_felt'), from: at('004', 0.3), dur: 90, vol: 0.12},
  bed(X('s12_sheep'), at('005'), endOf('006'), 0.03, 30),
  bed(X('s11_wind'), at('008'), endOf('008'), 0.04, 30),
  bed(Q('q2_horde'), at('011', 2), endOf('E02'), 0.08, 30),
  bed(X('s8_hooves'), at('013'), endOf('013'), 0.06, 25),
  bed(Q('q1_gallop'), at('014'), endOf('014'), 0.07, 25),
  bed(Q('q17_fire'), at('015'), endOf('E04'), 0.05, 30),
  bed(X('s13_birds'), at('017'), endOf('019'), 0.04, 30),
  bed(X('s8_hooves'), at('021'), endOf('021'), 0.08, 25),
  {src: B('b2_volley'), from: at('022', 1.3), dur: 150, vol: 0.12},
  {src: B('b1_musket'), from: at('022', 7.5), dur: 90, vol: 0.1},
  {src: B('b2_volley'), from: at('027', 1.5), dur: 150, vol: 0.1},
  bed(Q('q2_horde'), at('028'), endOf('028'), 0.08, 30),
  bed(Q('q1_gallop'), at('029'), endOf('029', -2), 0.09, 25),
  bed(X('s11_wind'), at('032'), endOf('033'), 0.04, 30),
  bed(B('b4_gorge'), at('034'), endOf('037'), 0.08, 30),
  bed(A('a2_spade'), at('034', 1), endOf('037'), 0.06, 30),
  bed(B('b4_gorge'), at('038'), endOf('040'), 0.06, 30),
  bed(Q('q2_horde'), at('042'), endOf('042'), 0.1, 30),
  {src: B('b2_volley'), from: at('042', 2.0), dur: 150, vol: 0.14},
  {src: B('b1_musket'), from: endOf('043', -0.5), dur: 90, vol: 0.14},
  {src: B('b3_rocks'), from: at('044', 0.5), dur: 150, vol: 0.12},
  {src: Zz('z3_arrows'), from: at('044', 2.0), dur: 60, vol: 0.1},
  bed(Q('q1_gallop'), at('045'), endOf('045'), 0.1, 25),
  bed(Yf('y1_battle'), at('045', 1), endOf('045'), 0.08, 30),
  bed(Q('q1_gallop'), at('046'), endOf('046'), 0.1, 25),
  {src: Q('q16_flag'), from: at('046', 0.5), dur: 90, vol: 0.1},
  bed(X('s11_wind'), at('047'), endOf('048'), 0.04, 30),
  bed(X('s11_wind'), at('050'), endOf('050'), 0.04, 30),
  bed(Q('q9_camel'), at('050', 2), endOf('050'), 0.04, 25),
  bed(X('s11_wind'), at('054'), endOf('057'), 0.04, 30),
  bed(X('s8_hooves'), at('057'), endOf('057'), 0.06, 25),
  bed(X('s11_wind'), at('058'), endOf('060'), 0.04, 30),
  bed(X('s12_sheep'), at('061'), endOf('061'), 0.03, 30),
  {src: Q('q7_sheath'), from: at('062', 1.0), dur: 30, vol: 0.12},
  bed(Q('q17_fire'), at('063'), endOf('E18'), 0.03, 30),
  bed(X('s11_wind'), at('065'), endOf('065'), 0.04, 30),
  bed(Q('q4_crickets'), at('066'), TOTAL_FRAMES, 0.03, 40),
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack25: React.FC = () => <>
  {MUSIC.map((m, i) => <MusicSeg key={i} seg={m} />)}
  {SFX2.map((x, i) => <Sequence key={'fx' + i} from={x.from} durationInFrames={Math.max(1, x.dur)} name={'fx ' + x.src}>
    <Audio src={staticFile(`${x.src}.mp3`)} loop={x.loop} volume={(f) => (x.vol ?? 1) * interpolate(f, [0, 4, Math.max(5, x.dur - (x.fadeOut ?? 6)), Math.max(6, x.dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  </Sequence>)}
</>;
