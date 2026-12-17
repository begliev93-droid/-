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
const W = (n: string) => `ep15/sfx/${n}`;
const X = (n: string) => `ep12/sfx/${n}`;
const C = (n: string) => `ep13/sfx/${n}`;
const V = (n: string) => `ep16/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep16.py)
const span = (a: number, b: number) => Math.max(1, b - a);
const bed = (src: string, a: number, b: number, vol: number, fade = 25): Fx => ({src, from: a, dur: span(a, b), vol, loop: true, fadeOut: fade});
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const MUSIC: Seg[] = [
  {track: M('k1_dala'), from: 0, to: at('005', -0.5)},                        // шарт
  {track: M('k4_orda'), from: at('005', -0.5), to: at('009', -0.5)},          // тарих, Әбілқайыр
  {track: M('k6_kosh'), from: at('009', -0.5), to: endOf('012', 0.3)},
  {track: M('k1_dala'), from: endOf('012', 0.3), to: at('013', -0.5), vol: 1.2},  // заставка
  {track: M('k6_kosh'), from: at('013', -0.5), to: at('016', -0.5), start: 20}, // жаңа қоныс
  {track: M('k2_jau'), from: at('016', -0.5), to: at('025', -0.5), vol: 0.7},  // пішен дауы
  {track: M('k3_qaraly'), from: at('025', -0.5), to: at('037', -0.6), start: 20}, // шөп шабу, «қазақ»
  {track: M('k5_ot'), from: at('037', -0.6), to: at('041', -0.6)},            // күзет
  {track: M('k2_jau'), from: at('041', -0.6), to: at('050', -0.6), start: 30}, // барымта
  {track: M('k3_qaraly'), from: at('050', -0.6), to: at('061', -0.6), start: 40}, // тұтқын
  {track: M('k4_orda'), from: at('061', -0.6), to: at('064', -0.6), start: 10}, // хан қазасы
  {track: M('k5_ot'), from: at('064', -0.6), to: at('076', -0.6), start: 20},  // кеңес
  {track: M('k6_kosh'), from: at('076', -0.6), to: at('086', -0.6), start: 30}, // көктемгі көш
  {track: M('k3_qaraly'), from: at('086', -0.6), to: at('091', -0.6), start: 60}, // ана мен бала
  {track: M('k6_kosh'), from: at('091', -0.6), to: TOTAL_FRAMES, start: 60},
];
const SFX: Fx[] = [
  // 001–012
  bed(Q('q12_river'), 0, at('002'), 0.25),
  {src: X('s7_whinny'), from: at('001', 2.0), dur: 60, vol: 0.2},
  bed(Q('q12_river'), at('009'), endOf('011'), 0.2),
  {src: X('s14_whoosh'), from: endOf('012', 0.2), dur: 27, vol: 0.45},
  // 013–028 жаңа қоныс, пішен дауы
  bed(Q('q12_river'), at('013'), at('016'), 0.22),
  bed(X('s13_birds'), at('013'), at('016'), 0.15),
  {src: C('c5_water'), from: at('014', 0.5), dur: 60, vol: 0.25},
  bed(X('s8_hooves'), at('016'), endOf('016'), 0.15, 20),
  {src: X('s6_snort'), from: at('018', 0.5), dur: 48, vol: 0.25},
  {src: Q('q8_whip'), from: at('021', 1.0), dur: 20, vol: 0.3},
  bed(X('s13_birds'), at('025'), at('029'), 0.15),
  bed(V('v1_scythe'), at('025'), endOf('025'), 0.3, 15),
  // 029–036 «қазақ»
  bed(Q('q12_river'), at('029'), at('037'), 0.18),
  bed(V('v3_reeds'), at('029'), at('037'), 0.15),
  // 037–049 күзет, барымта
  bed(Q('q4_crickets'), at('040'), at('045'), 0.25),
  bed(Q('q1_gallop'), at('041', 0.5), endOf('041'), 0.12, 20),
  bed(Q('q1_gallop'), at('044', 1.5), endOf('045'), 0.35, 20),
  {src: Q('q3_dabyl'), from: at('048', 0.5), dur: 126, vol: 0.22},
  bed(Q('q1_gallop'), at('048'), endOf('049'), 0.3, 20),
  {src: X('s7_whinny'), from: at('049', 0.8), dur: 60, vol: 0.3},
  {src: X('s10_chest'), from: at('049', 2.2), dur: 30, vol: 0.3},
  // 050–060 тұтқын
  bed(X('s13_birds'), at('050'), at('061'), 0.12),
  {src: X('s6_snort'), from: at('058', 0.3), dur: 48, vol: 0.25},
  bed(Q('q1_gallop'), at('059', 0.5), at('059', 5), 0.25, 30),
  // 061–075 хан қазасы, кеңес
  bed(Q('q1_gallop'), at('061', 1.0), endOf('061'), 0.3, 20),
  {src: Q('q16_flag'), from: at('063', 1.0), dur: 90, vol: 0.2},
  bed(Q('q17_fire'), at('064', -0.3), at('076'), 0.3),
  bed(Q('q4_crickets'), at('064', -0.3), at('076'), 0.1),
  // 076–085 көктемгі көш
  bed(X('s13_birds'), at('076'), at('086'), 0.15),
  {src: Q('q9_camel'), from: at('077', 0.8), dur: 75, vol: 0.25},
  bed(X('s8_hooves'), at('077'), endOf('078', -1.0), 0.18, 20),
  {src: X('s12_sheep'), from: at('081', 1.0), dur: 60, vol: 0.2},
  {src: X('s12_sheep'), from: at('085', 0.3), dur: 60, vol: 0.15},
  // 086–097 Шу жағасы
  bed(Q('q12_river'), at('086'), at('092'), 0.25),
  bed(V('v3_reeds'), at('086'), at('091'), 0.12),
  bed(Q('q4_crickets'), at('092'), at('093'), 0.2),
  bed(X('s13_birds'), at('093'), TOTAL_FRAMES, 0.15, 60),
  bed(Q('q12_river'), at('094'), TOTAL_FRAMES, 0.22, 60),
  {src: V('v2_splash'), from: at('096', 3.0), dur: 48, vol: 0.3},
  {src: V('v2_splash'), from: at('097', 0.5), dur: 48, vol: 0.35},
  {src: C('c6_spill'), from: at('097', 2.0), dur: 40, vol: 0.3},
];
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack16: React.FC = () => <ST music={MUSIC} sfx={SFX2} env={env} fps={FPS} bed={0.22} duck={0.045} />;
