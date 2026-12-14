import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep14/music/${n}`;   // өз музыкамыз (tools/synth_music_ep14.py)
const Q = (n: string) => `ep14/sfx/${n}`;
const W = (n: string) => `ep15/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep15.py)
const X = (n: string) => `ep12/sfx/${n}`;
const C = (n: string) => `ep13/sfx/${n}`;
const span = (a: number, b: number) => Math.max(1, b - a);
const bed = (src: string, a: number, b: number, vol: number, fade = 25): Fx => ({src, from: a, dur: span(a, b), vol, loop: true, fadeOut: fade});
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const MUSIC: Seg[] = [
  {track: M('k1_dala'), from: 0, to: at('005', -0.5)},                       // шөл, соңғы жұтым
  {track: M('k4_orda'), from: at('005', -0.5), to: at('010', -0.5)},         // тарих, Әбілқайыр
  {track: M('k3_qaraly'), from: at('010', -0.5), to: endOf('012', 0.3)},     // түйе құлады
  {track: M('k1_dala'), from: endOf('012', 0.3), to: at('013', -0.5), vol: 1.2},  // заставка
  {track: M('k6_kosh'), from: at('013', -0.5), to: at('027', -0.6)},        // жолбасшы, сағым
  {track: M('k2_jau'), from: at('027', -0.6), to: at('039', -0.6), vol: 0.7}, // құдық басындағы дау
  {track: M('k3_qaraly'), from: at('039', -0.6), to: at('048', -0.6), start: 20},  // бөлісу
  {track: M('k2_jau'), from: at('048', -0.6), to: at('057', -0.6), start: 30},     // құйын
  {track: M('k3_qaraly'), from: at('057', -0.6), to: at('064', -0.6), start: 40},  // кінә
  {track: M('k5_ot'), from: at('064', -0.6), to: at('070', -0.6)},           // түнгі іздеу
  {track: M('k6_kosh'), from: at('070', -0.6), to: at('079', -0.6), start: 30},    // қашқындар
  {track: M('k5_ot'), from: at('079', -0.6), to: at('082', -0.6), start: 20},      // от басы
  {track: M('k4_orda'), from: at('082', -0.6), to: at('092', -0.6), start: 10},    // елшілік
  {track: M('k6_kosh'), from: at('092', -0.6), to: TOTAL_FRAMES, start: 60},       // Шу
];
const SFX: Fx[] = [
  // 001–012 шөл
  bed(W('w2_desertwind'), 0, at('005'), 0.3),
  {src: C('c6_spill'), from: word('001', 'жұтым'), dur: 40, vol: 0.25},
  {src: Q('q9_camel'), from: at('002', 1.0), dur: 75, vol: 0.2},
  bed(W('w3_sandsteps'), at('002'), at('003'), 0.25, 15),
  bed(W('w2_desertwind'), at('010', -0.5), at('013'), 0.3),
  {src: Q('q9_camel'), from: word('010', 'Бірінші'), dur: 75, vol: 0.3},
  {src: X('s10_chest'), from: word('010', 'құлады'), dur: 30, vol: 0.3},
  {src: Q('q8_whip'), from: at('011', 0.2), dur: 20, vol: 0.3},
  {src: X('s14_whoosh'), from: endOf('012', 0.2), dur: 27, vol: 0.45},
  // 013–026 жолбасшы, түн, сағым
  bed(W('w3_sandsteps'), at('013'), at('014'), 0.25, 15),
  bed(W('w5_desertnight'), at('017', -0.3), at('018', 2.0), 0.3),
  bed(W('w2_desertwind'), at('018', 2.0), at('027'), 0.22),
  {src: Q('q9_camel'), from: at('025', 0.5), dur: 75, vol: 0.18},
  // 027–046 құдық
  bed(W('w2_desertwind'), at('027'), at('048'), 0.16),
  {src: C('c4_windlass'), from: word('028', 'Қауға'), dur: span(word('028', 'Қауға'), word('028', 'Сосын')), vol: 0.35, loop: true, fadeOut: 15},
  {src: C('c5_water'), from: word('028', 'Сосын'), dur: 60, vol: 0.3},
  {src: Q('q8_whip'), from: word('031', 'қамшыларын'), dur: 20, vol: 0.35},
  {src: Q('q8_whip'), from: at('031', 2.5), dur: 20, vol: 0.25},
  {src: C('c7_clink'), from: word('039', 'тостаған'), dur: 30, vol: 0.25},
  {src: C('c6_spill'), from: at('042', 0.3), dur: 40, vol: 0.2},
  {src: C('c7_clink'), from: word('044', 'тостағанын'), dur: 30, vol: 0.25},
  // 047–057 сағым мен құйын
  bed(W('w2_desertwind'), at('047'), at('052'), 0.3),
  bed(W('w3_sandsteps'), at('051'), at('052'), 0.3, 15),
  bed(W('w1_sandstorm'), word('052', 'сары'), at('057'), 0.5, 40),
  // 057–063 оралу, кінә
  bed(W('w2_desertwind'), at('057'), at('064'), 0.16),
  bed(W('w3_sandsteps'), at('057'), endOf('057'), 0.25, 15),
  // 064–069 түнгі іздеу
  bed(W('w5_desertnight'), at('064', -0.5), at('068'), 0.3),
  {src: Q('q3_dabyl'), from: word('064', 'Дабыл'), dur: 126, vol: 0.35},
  {src: Q('q3_dabyl'), from: at('065', 1.0), dur: 126, vol: 0.18},
  bed(W('w3_sandsteps'), at('065'), at('066'), 0.25, 15),
  bed(W('w2_desertwind'), at('068'), at('070'), 0.18),
  // 070–078 қашқындар
  bed(W('w2_desertwind'), at('070'), at('079'), 0.16),
  {src: W('w4_bow'), from: word('070', 'садақтарын'), dur: 36, vol: 0.4},
  {src: X('s6_snort'), from: at('071', 1.5), dur: 48, vol: 0.3},
  bed(X('s8_hooves'), at('071'), endOf('071'), 0.18, 20),
  {src: Q('q9_camel'), from: at('076', 0.5), dur: 75, vol: 0.25},
  // 079–081 от басы
  bed(Q('q17_fire'), at('079', -0.5), at('082'), 0.3),
  bed(W('w5_desertnight'), at('079', -0.5), at('082'), 0.18),
  // 082–091 елшілік
  bed(Q('q1_gallop'), word('087', 'Төрт'), word('087', 'ордасына'), 0.3, 20),
  bed(Q('q16_flag'), at('088', -0.3), at('092'), 0.15, 20),
  // 092–103 Шу
  bed(Q('q1_gallop'), at('092'), word('092', 'Ал көш'), 0.35, 20),
  bed(W('w2_desertwind'), word('092', 'Ал көш'), at('095'), 0.22),
  bed(Q('q12_river'), at('095', -0.3), TOTAL_FRAMES, 0.25, 60),
  bed(X('s13_birds'), at('095'), TOTAL_FRAMES, 0.18, 60),
  {src: Q('q9_camel'), from: at('096', 0.4), dur: 75, vol: 0.3},
  {src: C('c5_water'), from: at('103', 3.0), dur: 60, vol: 0.25},
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack15: React.FC = () => <ST music={MUSIC} sfx={SFX2} env={env} fps={FPS} bed={0.22} duck={0.045} />;
