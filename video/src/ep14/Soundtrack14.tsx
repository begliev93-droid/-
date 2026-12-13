import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep14/music/${n}`;   // өз музыкамыз (tools/synth_music_ep14.py)
const Q = (n: string) => `ep14/sfx/${n}`;     // өз SFX (tools/synth_sfx_ep14.py)
const X = (n: string) => `ep12/sfx/${n}`;     // ep12 өз SFX
const span = (a: number, b: number) => Math.max(1, b - a);
// ❌ жұрт шуы жоқ: тек жеке дыбыстар
const MUSIC: Seg[] = [
  {track: M('k1_dala'), from: 0, to: at('003', -0.5)},                      // таң, тыныштық
  {track: M('k2_jau'), from: at('003', -0.5), to: endOf('012', 0.3)},       // жау келеді, шайқас
  {track: M('k1_dala'), from: endOf('012', 0.3), to: at('014', -0.5), vol: 1.2},  // заставка
  {track: M('k4_orda'), from: at('014', -0.5), to: at('020', -0.6)},        // жеңілген хан
  {track: M('k3_qaraly'), from: at('020', -0.6), to: at('025', -0.6)},      // әкесі қаза тапты
  {track: M('k4_orda'), from: at('025', -0.6), to: at('030', -0.6), start: 20},
  {track: M('k2_jau'), from: at('030', -0.6), to: at('038', -0.3), vol: 0.7},  // салықшылар
  {track: M('k1_dala'), from: at('038', -0.3), to: at('047', -0.6), start: 30},  // сұлтандар
  {track: M('k4_orda'), from: at('047', -0.6), to: at('059', -0.6), start: 40},  // ордадағы дау
  {track: M('k5_ot'), from: at('059', -0.6), to: at('069', -0.6)},          // түнгі от басы
  {track: M('k3_qaraly'), from: at('069', -0.6), to: at('083', -0.6), start: 10},  // қыс, таңдау
  {track: M('k4_orda'), from: at('083', -0.6), to: at('088', -0.6), start: 8},
  {track: M('k3_qaraly'), from: at('088', -0.6), to: at('092', -0.6), start: 40},  // әке зираты
  {track: M('k6_kosh'), from: at('092', -0.6), to: TOTAL_FRAMES},            // көш
];
const SFX: Fx[] = [
  // 001–011 ілмек
  {src: X('s13_birds'), from: 0, dur: at('003'), vol: 0.2, loop: true, fadeOut: 20},
  {src: Q('q12_river'), from: 0, dur: at('004'), vol: 0.14, loop: true, fadeOut: 20},
  {src: X('s12_sheep'), from: at('001', 3.0), dur: 90, vol: 0.25},
  {src: Q('q2_horde'), from: word('002', 'Шығыстан'), dur: span(word('002', 'Шығыстан'), at('004')), vol: 0.35, loop: true, fadeOut: 30},
  {src: Q('q3_dabyl'), from: word('003', 'ойрат'), dur: 126, vol: 0.5},
  {src: X('s11_wind'), from: at('004'), dur: span(at('004'), at('010')), vol: 0.12, loop: true, fadeOut: 20},
  {src: Q('q13_mail'), from: at('005', 0.2), dur: 42, vol: 0.3},
  {src: Q('q7_sheath'), from: word('006', 'шешіп'), dur: 18, vol: 0.3},
  {src: Q('q13_mail'), from: word('010', 'атына'), dur: 42, vol: 0.3},
  {src: X('s7_whinny'), from: word('010', 'атына') + 6, dur: 54, vol: 0.3},
  {src: Q('q1_gallop'), from: word('010', 'шауып'), dur: 150, vol: 0.45, loop: true, fadeOut: 90},
  {src: Q('q2_horde'), from: at('011'), dur: span(at('011'), endOf('011', 0.5)), vol: 0.5, loop: true, fadeOut: 25},
  {src: Q('q3_dabyl'), from: word('011', 'ойсырай'), dur: 126, vol: 0.55},
  {src: X('s11_wind'), from: at('012'), dur: span(at('012'), at('014')), vol: 0.14, loop: true, fadeOut: 20},
  {src: X('s14_whoosh'), from: endOf('012', 0.2), dur: 27, vol: 0.45},
  {src: Q('q16_flag'), from: endOf('012', 0.4), dur: span(endOf('012', 0.4), at('013')), vol: 0.25, loop: true, fadeOut: 15},
  {src: Q('q9_camel'), from: endOf('012', 1.2), dur: 75, vol: 0.2},
  // 014–024 жеңілген хан, қаза
  {src: Q('q15_gate'), from: word('014', 'қамалына'), dur: 114, vol: 0.45},
  {src: Q('q1_gallop'), from: at('015', 0.2), dur: span(at('015', 0.2), endOf('015', 0.3)), vol: 0.35, loop: true, fadeOut: 20},
  {src: Q('q13_mail'), from: at('016', 0.1), dur: 42, vol: 0.25},
  {src: X('s11_wind'), from: at('020'), dur: span(at('020'), at('025')), vol: 0.14, loop: true, fadeOut: 25},
  {src: X('s8_hooves'), from: at('020'), dur: span(at('020'), at('021')), vol: 0.25, loop: true, fadeOut: 20},
  {src: Q('q13_mail'), from: at('022', 0.1), dur: 42, vol: 0.2},
  {src: Q('q14_heart'), from: at('023', 0.1), dur: 102, vol: 0.45},
  // 025–046 салық
  {src: X('s13_birds'), from: at('030'), dur: span(at('030'), at('047')), vol: 0.14, loop: true, fadeOut: 20},
  {src: Q('q1_gallop'), from: at('030', 0.1), dur: span(at('030', 0.1), endOf('030', 0.6)), vol: 0.35, loop: true, fadeOut: 20},
  {src: X('s6_snort'), from: at('033', 0.6), dur: 48, vol: 0.35},
  {src: Q('q7_sheath'), from: word('034', 'қол созды'), dur: 18, vol: 0.25},
  {src: Q('q1_gallop'), from: word('038', 'салт атты'), dur: span(word('038', 'салт атты'), word('038', 'Бұл —')), vol: 0.45, loop: true, fadeOut: 30},
  {src: X('s7_whinny'), from: word('038', 'Алдында'), dur: 54, vol: 0.25},
  {src: X('s6_snort'), from: at('041', 0.4), dur: 48, vol: 0.25},
  {src: Q('q1_gallop'), from: word('042', 'атқа'), dur: 120, vol: 0.4, loop: true, fadeOut: 80},
  {src: Q('q7_sheath'), from: at('044') + 52, dur: 18, vol: 0.4},
  // 047–058 орда
  {src: Q('q13_mail'), from: at('049', 0.1), dur: 42, vol: 0.18},
  // 059–068 түнгі от басы
  {src: Q('q17_fire'), from: at('059', -0.5), dur: span(at('059', -0.5), at('069')), vol: 0.32, loop: true, fadeOut: 30},
  {src: Q('q4_crickets'), from: at('059', -0.5), dur: span(at('059', -0.5), at('069')), vol: 0.2, loop: true, fadeOut: 30},
  {src: Q('q9_camel'), from: at('065', 0.3), dur: 75, vol: 0.2},
  // 069–082 қыс
  {src: Q('q5_blizzard'), from: at('069', -0.5), dur: span(at('069', -0.5), at('071')), vol: 0.3, loop: true, fadeOut: 25},
  {src: X('s8_hooves'), from: at('069', 0.5), dur: span(at('069', 0.5), endOf('070')), vol: 0.22, loop: true, fadeOut: 20},
  {src: Q('q17_fire'), from: at('071'), dur: span(at('071'), at('073')), vol: 0.18, loop: true, fadeOut: 20},
  {src: Q('q5_blizzard'), from: at('073', -0.3), dur: span(at('073', -0.3), at('077')), vol: 0.22, loop: true, fadeOut: 25},
  {src: Q('q11_snowsteps'), from: at('076'), dur: span(at('076'), endOf('076')), vol: 0.35, loop: true, fadeOut: 15},
  {src: Q('q17_fire'), from: at('077', -0.3), dur: span(at('077', -0.3), at('082')), vol: 0.2, loop: true, fadeOut: 25},
  // 083–100 көш
  {src: Q('q4_crickets'), from: at('083', -0.3), dur: span(at('083', -0.3), at('084')), vol: 0.15, loop: true, fadeOut: 20},
  {src: Q('q10_yurt_down'), from: word('083', 'киіз үй'), dur: 102, vol: 0.5},
  {src: Q('q9_camel'), from: endOf('083', -0.5), dur: 75, vol: 0.3},
  {src: Q('q1_gallop'), from: at('084'), dur: span(at('084'), endOf('084', 0.3)), vol: 0.4, loop: true, fadeOut: 20},
  {src: X('s11_wind'), from: at('088'), dur: span(at('088'), at('092')), vol: 0.14, loop: true, fadeOut: 20},
  {src: X('s13_birds'), from: at('088'), dur: span(at('088'), at('092')), vol: 0.12, loop: true, fadeOut: 20},
  {src: X('s13_birds'), from: at('092'), dur: TOTAL_FRAMES - at('092'), vol: 0.16, loop: true, fadeOut: 30},
  {src: X('s8_hooves'), from: at('092'), dur: span(at('092'), at('098')), vol: 0.2, loop: true, fadeOut: 30},
  {src: Q('q9_camel'), from: at('092', 1.5), dur: 75, vol: 0.28},
  {src: X('s12_sheep'), from: at('092', 6.0), dur: 90, vol: 0.2},
  {src: Q('q16_flag'), from: at('093'), dur: span(at('093'), endOf('094')), vol: 0.22, loop: true, fadeOut: 20},
  {src: Q('q9_camel'), from: at('095', 2.0), dur: 75, vol: 0.22},
  {src: Q('q12_river'), from: at('096'), dur: span(at('096'), at('097')), vol: 0.15, loop: true, fadeOut: 20},
  {src: X('s12_sheep'), from: word('100', 'қойға'), dur: 90, vol: 0.35},
  {src: X('s7_whinny'), from: at('E21', -0.2), dur: 54, vol: 0.2},
  {src: X('s8_hooves'), from: at('E21', 0.4), dur: span(at('E21', 0.4), at('095')), vol: 0.22, loop: true, fadeOut: 20},
];
// v2 (иесі: фон тым қатты) — музыка бәсең, SFX ×0.6 табиғи деңгейде
const SFX2 = SFX.map((x) => ({...x, vol: (x.vol ?? 1) * 0.6}));
export const Soundtrack14 = () => <ST music={MUSIC} sfx={SFX2} env={env} fps={FPS} bed={0.22} duck={0.045} />;
