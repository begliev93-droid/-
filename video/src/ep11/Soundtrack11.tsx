import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep11/music/${n}`;
const X = (n: string) => `ep11/sfx/${n}`;
const L = (id: string, d: number) => endOf(id) + Math.round(d * FPS);
// музыка — YouTube фонотека (владелец), −17 LUFS; m1/m2 — 1-істен (серияның тақырыбы)
const MUSIC: Seg[] = [
  {track: M('m6_bazaar'), from: 0, to: at('006', -0.5)},
  {track: M('m1_mystery'), from: at('006', -0.5), to: at('017', -1)},
  {track: M('m2_funny'), from: at('017', -1), to: at('027', -1)},
  {track: M('m6_bazaar'), from: at('027', -1), to: at('037', -1), start: 50},
  {track: M('m1_mystery'), from: at('037', -1), to: at('053', -1), start: 85},
  {track: M('m6_bazaar'), from: at('053', -1), to: at('066', -1)},
  {track: M('m7_suspense'), from: at('066', -1), to: at('077', -1)},
  {track: M('m7_suspense'), from: at('077', -1), to: at('088', -1), start: 50},
  {track: M('m1_mystery'), from: at('088', -1), to: at('097', -1)},
  {track: M('m8_warm'), from: at('097', -1), to: TOTAL_FRAMES},
];
// SFX — фонотека (владелец) −20 LUFS + өзім: s31 таразы, s32 DTMF «1-0-2», s33 гудок
const SFX: Fx[] = [
  {src: X('s23_jingle'), from: at('003') + 40, dur: 20, start: 1.1, vol: 0.4},
  {src: X('s06_ding'), from: word('004', 'Білезік'), dur: 20, start: 0.1, vol: 0.45},
  {src: X('s19_coins'), from: at('005') + 45, dur: 22, start: 0.2, vol: 0.45},
  {src: X('s23_jingle'), from: at('005') + 75, dur: 18, start: 2.4, vol: 0.35},
  {src: X('s26_steps'), from: word('005', 'жоқ болды'), dur: 70, vol: 0.2},
  {src: X('s23_jingle'), from: word('005', 'Ал білезік') + 26, dur: 16, start: 3.8, vol: 0.3},
  {src: X('s14_whoosh'), from: word('006', 'жасыл'), dur: 18, start: 0.4, vol: 0.35},
  {src: X('s16_kettle'), from: at('008'), dur: 70, start: 0.9, vol: 0.35},
  {src: X('s28_tap'), from: word('010', 'Жуса'), dur: endOf('010') - word('010', 'Жуса') + 15, start: 0.3, vol: 0.3, fadeOut: 10},
  {src: X('s06_ding'), from: word('011', 'Білезік тұрған'), dur: 20, start: 0.1, vol: 0.4},
  {src: X('s06_ding'), from: word('015', 'Мінеки'), dur: 20, start: 0.1, vol: 0.4},
  {src: X('s30_paper'), from: at('016'), dur: 18, start: 0.2, vol: 0.4},
  {src: X('s07_pencil'), from: word('016', 'жаңа бетке'), dur: L('016', 1.5) - word('016', 'жаңа бетке'), start: 0.9, vol: 0.45, loop: true},
  {src: X('s30_paper'), from: at('017') + 20, dur: 15, start: 1.1, vol: 0.3},
  {src: X('s04_door'), from: at('018'), dur: 40, vol: 0.35},
  {src: X('s25_run'), from: at('018'), dur: 22, vol: 0.3},
  {src: X('s22_clink'), from: word('021', 'Білезікке') + 40, dur: 14, start: 0.3, vol: 0.35},
  // Архимед әдісі
  {src: X('s22_clink'), from: at('037') + 25, dur: 14, start: 0.3, vol: 0.4},
  {src: X('s22_clink'), from: word('037', 'Сосын') + 25, dur: 14, start: 0.8, vol: 0.35},
  {src: X('s14_whoosh'), from: word('038', 'Аңыз'), dur: 18, start: 0.4, vol: 0.35},
  {src: X('s20_plop'), from: word('039', 'Таптым') - 15, dur: 60, start: 1.0, vol: 0.35, fadeOut: 15},
  {src: X('s31_scale'), from: word('041', 'Таза алтынның') + 30, dur: 12, vol: 0.4},
  {src: X('s22_clink'), from: at('043') + 6, dur: 14, start: 0.3, vol: 0.4},
  {src: X('s31_scale'), from: word('043', 'Отыз') + 12, dur: 12, vol: 0.45},
  {src: X('s20_plop'), from: word('043', 'Су төрт') - 4, dur: 28, start: 0.1, vol: 0.5},
  {src: X('s07_pencil'), from: at('044'), dur: word('044', 'Ата') - at('044'), start: 0.9, vol: 0.45, loop: true},
  {src: X('s06_ding'), from: word('044', 'Ата'), dur: 20, start: 0.1, vol: 0.45},
  {src: X('s14_whoosh'), from: word('048', 'Сондықтан'), dur: 18, start: 2.1, vol: 0.3},
  // мысшы
  {src: X('s27_copper'), from: at('053') + 20, dur: 30, start: 0.5, vol: 0.35},
  {src: X('s27_copper'), from: at('057'), dur: 25, start: 3.8, vol: 0.3},
  {src: X('s07_pencil'), from: at('065'), dur: L('065', 1.5) - at('065'), start: 0.9, vol: 0.45, loop: true},
  // бақылау
  {src: X('s26_steps'), from: at('066'), dur: 60, vol: 0.2},
  {src: X('s23_jingle'), from: word('069', 'еңкейді') - 8, dur: 16, start: 5.1, vol: 0.35},
  {src: X('s32_dtmf'), from: word('079', 'Бір'), dur: 8, start: 0.05, vol: 0.45},
  {src: X('s32_dtmf'), from: word('079', 'Нөл'), dur: 8, start: 0.65, vol: 0.45},
  {src: X('s32_dtmf'), from: word('079', 'Екі'), dur: 8, start: 1.25, vol: 0.45},
  {src: X('s33_ring'), from: word('079', 'Екі') + 30, dur: L('079', 3) - word('079', 'Екі') - 30, vol: 0.3},
  {src: X('s07_pencil'), from: word('081', 'Уақытты'), dur: endOf('081') - word('081', 'Уақытты'), start: 0.9, vol: 0.4, loop: true},
  {src: X('s19_coins'), from: at('082'), dur: L('082', 3) - at('082'), start: 3.2, vol: 0.3, loop: true},
  {src: X('s26_steps'), from: at('084'), dur: 50, vol: 0.2},
  {src: X('s19_coins'), from: word('086', 'Әже ақшасын'), dur: 25, start: 0.2, vol: 0.35},
  {src: X('s25_run'), from: word('087', 'Ол бұрылып'), dur: L('087', 3) - word('087', 'Ол бұрылып'), vol: 0.35, loop: true},
  // әшкере
  {src: X('s25_run'), from: at('088'), dur: 45, vol: 0.35},
  {src: X('s29_whistle'), from: at('088') + 25, dur: 16, start: 0.1, vol: 0.45},
  {src: X('s24_zipper'), from: at('090'), dur: 25, start: 0.2, vol: 0.4},
  {src: X('s23_jingle'), from: at('090') + 25, dur: 40, start: 5.1, vol: 0.4},
  {src: X('s07_pencil'), from: at('096'), dur: L('096', 2) - at('096'), start: 0.9, vol: 0.35, loop: true},
  // нағыз алтын
  {src: X('s16_kettle'), from: at('097') + 20, dur: 60, start: 2.5, vol: 0.25},
  {src: X('s06_ding'), from: at('101') + 10, dur: 20, start: 0.1, vol: 0.45},
  {src: X('s07_pencil'), from: at('104') + 20, dur: L('104', 1.5) - at('104') - 20, start: 0.9, vol: 0.45, loop: true},
];
export const Soundtrack11 = () => <ST music={MUSIC} sfx={SFX} env={env} fps={FPS} bed={0.26} duck={0.06} />;
