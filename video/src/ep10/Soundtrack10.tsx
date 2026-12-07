import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep10/music/${n}`;
// музыка — YouTube фонотека (владелец), нормализована до −17 LUFS; речь всегда сверху
const MUSIC: Seg[] = [
  {track: M('m1_mystery'), from: 0, to: at('027', -1.0)},
  {track: M('m2_funny'), from: at('027', -1.0), to: at('052', -0.6)},
  {track: M('m1_mystery'), from: at('052', -0.6), to: at('057', -0.6), start: 60},
  {track: M('m3_journey'), from: at('057', -0.6), to: at('084', -1.0)},
  {track: M('m4_magic'), from: at('084', -1.0), to: at('105', -1.0)},
  {track: M('m5_newyear'), from: at('105', -1.0), to: TOTAL_FRAMES},
];
// SFX — YouTube фонотека (владелец), нормализованы −20 LUFS; start — нужный кусок внутри файла. s10_creak = тот же файл, что s11_magic → скрип свой (ep08)
const X = (n: string) => `ep10/sfx/${n}`;
const L = (id: string, d: number) => endOf(id) + Math.round(d * FPS); // конец немой сцены
const SFX: Fx[] = [
  {src: X('s01_wind'), from: 0, dur: at('006', -1), vol: 0.35, loop: true, fadeOut: 30},
  {src: X('s02_rustle'), from: word('002', 'сыбдырлады'), dur: L('002', 5) - word('002', 'сыбдырлады'), vol: 0.5, start: 0.6, loop: true, fadeOut: 20},
  {src: X('s03_snow_steps'), from: endOf('002', 0.2), dur: 140, vol: 0.25, loop: true},
  {src: X('s14_whoosh'), from: at('003'), dur: 18, start: 0.4, vol: 0.4},
  {src: X('s03_snow_steps'), from: at('006'), dur: 60, vol: 0.2},
  {src: X('s06_ding'), from: word('010', 'ине'), dur: 18, start: 0.1, vol: 0.45},
  {src: X('s05_tv'), from: at('011'), dur: 22, start: 0.6, vol: 0.35},
  {src: X('s07_pencil'), from: at('015'), dur: L('015', 2) - at('015'), start: 0.9, vol: 0.5, loop: true},
  {src: X('s16_kettle'), from: at('016'), dur: endOf('016') - at('016'), start: 2.4, vol: 0.4},
  {src: X('s04_door'), from: at('017'), dur: 40, vol: 0.4},
  {src: X('s01_wind'), from: at('023'), dur: at('027', -1) - at('023'), vol: 0.25, loop: true, fadeOut: 30},
  {src: X('s03_snow_steps'), from: at('023'), dur: 90, vol: 0.25},
  {src: X('s03_snow_steps'), from: at('027'), dur: 120, vol: 0.2},
  {src: X('s06_ding'), from: at('036', 0.3), dur: 18, start: 0.1, vol: 0.45},
  {src: X('s15_plastic'), from: word('036', 'Ал қоймасында'), dur: 60, start: 0.7, vol: 0.4},
  {src: X('s15_plastic'), from: word('038', 'өшіріп'), dur: 40, start: 2.1, vol: 0.4},
  {src: X('s14_whoosh'), from: word('048', 'жүздеген') - 8, dur: 18, start: 3.8, vol: 0.4},
  {src: X('s02_rustle'), from: at('052'), dur: endOf('052') - at('052'), start: 3.1, vol: 0.35, loop: true},
  {src: X('s06_ding'), from: word('054', 'Мына'), dur: 18, start: 0.1, vol: 0.45},
  {src: X('s07_pencil'), from: at('056'), dur: endOf('056', 0.3) - at('056'), start: 0.9, vol: 0.5, loop: true},
  {src: X('s03_snow_steps'), from: endOf('058'), dur: 60, vol: 0.2},
  {src: X('s08_car'), from: word('059', 'Бақыт ата'), dur: 70, start: 0.8, vol: 0.35},
  {src: X('s08_car'), from: at('060'), dur: L('060', 6) - at('060'), start: 12.2, vol: 0.45, loop: true, fadeOut: 30},
  {src: X('s01_wind'), from: at('061'), dur: at('105', -1) - at('061'), vol: 0.22, loop: true, fadeOut: 40},
  {src: X('s02_rustle'), from: at('068'), dur: endOf('069') - at('068'), start: 10.9, vol: 0.4, loop: true},
  {src: X('s03_snow_steps'), from: endOf('070'), dur: 60, vol: 0.25},
  {src: X('s03_snow_steps'), from: at('071'), dur: endOf('071') - at('071'), vol: 0.22, loop: true},
  {src: X('s04_door'), from: at('072'), dur: 60, vol: 0.5},
  {src: X('s09_dog'), from: word('072', 'Қасында'), dur: 30, start: 8.5, vol: 0.4},
  {src: X('s09_dog'), from: word('080', 'жартысын') + 10, dur: 20, start: 3.5, vol: 0.35},
  {src: X('s14_whoosh'), from: word('083', 'Таудың'), dur: 18, start: 0.4, vol: 0.35},
  {src: X('s03_snow_steps'), from: at('084'), dur: L('084', 5) - at('084'), vol: 0.25, loop: true, fadeOut: 20},
  {src: X('s11_magic'), from: endOf('084', 0.2), dur: 90, start: 4.4, vol: 0.4},
  {src: X('s06_ding'), from: word('086', 'жұлдыз'), dur: 18, start: 0.1, vol: 0.4},
  {src: 'ep08/sfx/creak', from: word('087', 'қабығы'), dur: 50, vol: 0.4},
  {src: X('s11_magic'), from: word('087', 'екі көз'), dur: 60, start: 1.0, vol: 0.4},
  {src: X('s11_magic'), from: word('094', 'Сосын'), dur: 60, start: 12.1, vol: 0.3},
  {src: X('s18_laugh_small'), from: word('094', 'қар сусып'), dur: 40, start: 1.0, vol: 0.45},
  {src: X('s07_pencil'), from: at('103'), dur: endOf('103', 0.3) - at('103'), start: 0.9, vol: 0.5, loop: true},
  {src: X('s17_bells'), from: at('108'), dur: 80, start: 0.7, vol: 0.35},
  {src: X('s04_door'), from: at('109'), dur: 50, vol: 0.4},
  {src: X('s17_bells'), from: endOf('116', 0.3), dur: 100, start: 3.0, vol: 0.3},
  {src: X('s12_clock'), from: at('111'), dur: 60, vol: 0.45},
  {src: X('s02_rustle'), from: word('111', 'сыбдыр'), dur: L('112', 4) - word('111', 'сыбдыр'), start: 0.6, vol: 0.45, loop: true, fadeOut: 20},
  {src: X('s12_clock'), from: word('113', 'Он екі'), dur: 120, start: 1.6, vol: 0.45},
  {src: X('s11_magic'), from: word('113', 'жанды'), dur: 90, start: 4.4, vol: 0.45},
  {src: X('s13_fireworks'), from: endOf('113', 0.2), dur: Math.round(9.6 * FPS), vol: 0.45, fadeOut: 20},
  {src: X('s11_magic'), from: at('115'), dur: endOf('115', 0.5) - at('115'), start: 4.4, vol: 0.3},
  {src: X('s07_pencil'), from: endOf('116', 0.2), dur: 25, start: 0.9, vol: 0.5},
  {src: X('s14_whoosh'), from: at('117'), dur: 18, start: 2.1, vol: 0.3},
];
export const Soundtrack10: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
