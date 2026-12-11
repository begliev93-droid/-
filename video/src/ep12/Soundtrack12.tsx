import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep12/music/${n}`;
const X = (n: string) => `ep12/sfx/${n}`;
// музыка — YouTube фонотека (владелец), −17 LUFS
const MUSIC: Seg[] = [
  {track: M('m1'), from: 0, to: at('009', -0.8)},
  {track: M('m2'), from: at('009', -0.8), to: at('029', -1)},
  {track: M('m3'), from: at('029', -1), to: at('036', -1)},
  {track: M('m4'), from: at('036', -1), to: at('054', -0.5)},
  {track: M('m3'), from: at('054', -0.5), to: at('061', -1), start: 60},
  {track: M('m5'), from: at('061', -1), to: at('069', -1)},
  {track: M('m6'), from: at('069', -1), to: TOTAL_FRAMES},
];
// SFX — өзім синтездедім (tools/synth_sfx_ep12.py), −20 LUFS
const SFX: Fx[] = [
  {src: X('s11_wind'), from: 0, dur: at('002') - 0, vol: 0.35, loop: true, fadeOut: 15},
  {src: X('s12_sheep'), from: at('001', 1.2), dur: 90, vol: 0.3},
  {src: X('s8_hooves'), from: at('002'), dur: word('002', 'Ал ордада') - at('002'), vol: 0.35, loop: true, fadeOut: 10},
  {src: X('s7_whinny'), from: endOf('004', 0.1), dur: 50, vol: 0.3},
  {src: X('s6_snort'), from: word('005', 'Ат сөйлемейді') + 20, dur: 45, vol: 0.4},
  {src: X('s14_whoosh'), from: endOf('008', 0.05), dur: 27, vol: 0.45},
  {src: X('s11_wind'), from: at('009'), dur: at('011', 2) - at('009'), start: 5, vol: 0.25, loop: true, fadeOut: 20},
  {src: X('s12_sheep'), from: at('009', 1.5), dur: 90, vol: 0.28},
  {src: X('s2_boil'), from: word('011', 'ауылға келсе'), dur: at('017') - word('011', 'ауылға келсе'), vol: 0.22, loop: true, fadeOut: 20},
  {src: X('s3_fire'), from: word('011', 'ауылға келсе'), dur: at('026') - word('011', 'ауылға келсе'), vol: 0.18, loop: true, fadeOut: 20},
  {src: X('s2_boil'), from: word('014', 'Еттің буы'), dur: word('014', 'Мен оны') - word('014', 'Еттің буы'), start: 3, vol: 0.45, fadeOut: 10},
  {src: X('s8_hooves'), from: at('017'), dur: 95, vol: 0.3, loop: true, fadeOut: 15},
  {src: X('s6_snort'), from: at('017', 3.4), dur: 45, vol: 0.25},
  {src: X('s1_coins'), from: at('020', 0.1), dur: 30, start: 1.6, vol: 0.4},
  {src: X('s1_coins'), from: word('021', 'Тоқбайдың') + 2, dur: endOf('021') - word('021', 'Тоқбайдың'), vol: 0.5, fadeOut: 8},
  {src: X('s1_coins'), from: word('024', 'Иіске —'), dur: 60, vol: 0.45},
  {src: X('s4_door'), from: word('025', 'есігін тарс') + 2, dur: 45, vol: 0.55},
  {src: X('s1_coins'), from: at('026', 0.25), dur: 40, start: 0.4, vol: 0.4},
  {src: X('s8_hooves'), from: word('027', 'Әділ би'), dur: endOf('027', 0.5) - word('027', 'Әділ би'), vol: 0.3, loop: true, fadeOut: 15},
  {src: X('s13_birds'), from: at('029'), dur: at('031') - at('029'), vol: 0.3, loop: true, fadeOut: 20},
  {src: X('s8_hooves'), from: at('029'), dur: 110, vol: 0.32, loop: true, fadeOut: 12},
  {src: X('s8_hooves'), from: at('030'), dur: word('030', 'Басқа киімі') - at('030'), start: 2, vol: 0.28, loop: true, fadeOut: 10},
  {src: X('s8_hooves'), from: at('036'), dur: 120, vol: 0.3, loop: true, fadeOut: 12},
  {src: X('s6_snort'), from: word('036', 'Ортасында'), dur: 45, vol: 0.35},
  {src: X('s6_snort'), from: word('044', 'екі алақанымен') + 20, dur: 45, vol: 0.35},
  {src: X('s7_whinny'), from: word('052', 'жалт-жұлт'), dur: 50, vol: 0.25},
  {src: X('s8_hooves'), from: at('056'), dur: endOf('056', 1) - at('056'), vol: 0.25, loop: true, fadeOut: 20},
  {src: X('s9_lock'), from: at('061', 0.1), dur: 70, vol: 0.45},
  {src: X('s10_chest'), from: at('061', 0.5), dur: 85, vol: 0.45},
  {src: X('s10_chest'), from: word('061', 'Сосын қайта'), dur: 50, start: 1.2, vol: 0.4},
  {src: X('s9_lock'), from: word('061', 'құлыптап'), dur: 40, start: 1.3, vol: 0.45},
  {src: X('s13_birds'), from: at('061'), dur: at('063') - at('061'), vol: 0.22, loop: true, fadeOut: 20},
  {src: X('s9_lock'), from: at('066', 0.1), dur: 70, vol: 0.45},
  {src: X('s10_chest'), from: at('066', 0.4), dur: 85, vol: 0.5},
  {src: X('s13_birds'), from: at('074'), dur: endOf('074', 0.5) - at('074'), vol: 0.2, loop: true, fadeOut: 20},
  {src: X('s11_wind'), from: at('075'), dur: endOf('075', 0.5) - at('075'), vol: 0.22, loop: true, fadeOut: 20},
  {src: X('s8_hooves'), from: at('076'), dur: word('076', 'Біз оны') - at('076'), vol: 0.25, loop: true, fadeOut: 12},
  {src: X('s8_hooves'), from: at('079'), dur: endOf('079', 0.4) - at('079'), vol: 0.22, loop: true, fadeOut: 15},
  {src: X('s5_knock'), from: word('080', 'есігіңді') + 6, dur: 50, vol: 0.6},
];
export const Soundtrack12 = () => <ST music={MUSIC} sfx={SFX} env={env} fps={FPS} bed={0.26} duck={0.06} />;
