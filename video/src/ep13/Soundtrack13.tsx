import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const M = (n: string) => `ep12/music/${n}`;
const X = (n: string) => `ep12/sfx/${n}`;   // ep12 өз SFX
const N = (n: string) => `ep13/sfx/${n}`;   // ep13 өз SFX (tools/synth_sfx_ep13.py)
// музыка — иесінің треттері (ep12), мазмұнына қарай
const MUSIC: Seg[] = [
  {track: M('m1'), from: 0, to: at('009', -0.8)},                       // ілмек — тынышсыз
  {track: M('m2'), from: at('009', -0.8), to: at('027', -1)},           // жұмыртқа дауы — көңілді
  {track: M('m3'), from: at('027', -1), to: at('042', -1)},             // базар — жанды
  {track: M('m5'), from: at('042', -1), to: at('051', -1)},             // түн — құпия
  {track: M('m4'), from: at('051', -1), to: at('068', -0.5)},           // сот — шиеленіс
  {track: M('m6'), from: at('068', -0.5), to: TOTAL_FRAMES},            // жылы финал
];
// тиындарды бір-бірлеп салу (057)
const clinks: Fx[] = (() => { const a = word('057', 'Сосын'), b = word('057', 'Жүзінші'); const out: Fx[] = []; for (let f = a + 10; f < b; f += 18) out.push({src: N('c7_clink'), from: f, dur: 18, vol: 0.35}); out.push({src: N('c7_clink'), from: b + 8, dur: 18, vol: 0.55}); return out; })();
const SFX: Fx[] = [
  // ілмек: базар шеті, су
  {src: X('s13_birds'), from: 0, dur: at('004'), vol: 0.22, loop: true, fadeOut: 20},
  {src: N('c5_water'), from: at('001', 1.0), dur: 48, vol: 0.35},
  {src: N('c5_water'), from: at('001', 4.2), dur: 48, vol: 0.3},
  {src: N('c7_clink'), from: word('002', 'Ішінде'), dur: 18, vol: 0.5},
  {src: X('s1_coins'), from: word('002', 'Ішінде') + 6, dur: 30, start: 1.6, vol: 0.3},
  {src: X('s14_whoosh'), from: word('003', 'Ал иесі') + 2, dur: 27, vol: 0.35},
  {src: X('s14_whoosh'), from: endOf('008', 0.05), dur: 27, vol: 0.45},
  // таң, сандық
  {src: X('s13_birds'), from: at('009'), dur: at('017') - at('009'), vol: 0.2, loop: true, fadeOut: 20},
  {src: X('s9_lock'), from: word('009', 'сандығында') - 10, dur: 40, start: 1.3, vol: 0.4},
  {src: X('s10_chest'), from: word('009', 'сандығында'), dur: 80, vol: 0.4},
  {src: X('s10_chest'), from: word('009', 'күнде'), dur: 50, start: 1.2, vol: 0.35},
  // ой-бұлт: балапан, тауық
  {src: N('c3_peep'), from: word('014', 'Он жұмыртқадан'), dur: 48, vol: 0.35},
  {src: N('c2_cluck'), from: word('014', 'Он тауық'), dur: 72, vol: 0.35},
  {src: N('c2_cluck'), from: word('014', 'Бес жылда'), dur: 72, vol: 0.4},
  {src: N('c3_peep'), from: word('014', 'Бес жылда') + 20, dur: 48, vol: 0.3},
  // күту: жел
  {src: X('s11_wind'), from: at('017'), dur: endOf('017') - at('017'), vol: 0.18, loop: true, fadeOut: 20},
  // қазан, от
  {src: X('s2_boil'), from: at('018'), dur: at('025') - at('018'), vol: 0.22, loop: true, fadeOut: 20},
  {src: X('s3_fire'), from: at('018'), dur: at('026') - at('018'), vol: 0.2, loop: true, fadeOut: 20},
  {src: X('s13_birds'), from: at('018'), dur: at('027') - at('018'), vol: 0.15, loop: true, fadeOut: 20},
  // мыс тиын
  {src: X('s1_coins'), from: at('025', 0.2), dur: word('025', 'Тоқбай ақшаны') - at('025', 0.2), vol: 0.45, fadeOut: 8},
  // базар (шу жоқ — тек құстар)
  {src: X('s13_birds'), from: at('027'), dur: at('042') - at('027'), vol: 0.14, loop: true, fadeOut: 20},
  {src: X('s14_whoosh'), from: word('028', 'Әмиян жоқ'), dur: 27, vol: 0.4},
  {src: N('c4_windlass'), from: at('031', 0.8), dur: endOf('031') - at('031', 0.8), vol: 0.35, loop: true, fadeOut: 12},
  {src: N('c5_water'), from: at('032', 0.2), dur: 48, vol: 0.4},
  {src: N('c7_clink'), from: word('032', 'Ашып'), dur: 18, vol: 0.5},
  {src: X('s1_coins'), from: word('032', 'алтын тиындар'), dur: 40, start: 1.6, vol: 0.3},
  {src: X('s1_coins'), from: at('038', 0.5), dur: word('038', 'Бірақ') - at('038', 0.5), vol: 0.4, fadeOut: 10},
  // түн
  {src: X('s11_wind'), from: at('042'), dur: at('051') - at('042'), vol: 0.14, loop: true, fadeOut: 20},
  {src: X('s5_knock'), from: word('042', 'есігін') + 2, dur: 50, vol: 0.55},
  {src: X('s4_door'), from: at('043', 0.05), dur: 45, vol: 0.45},
  {src: X('s9_lock'), from: at('047', 0.05), dur: 40, start: 1.3, vol: 0.4},
  {src: X('s10_chest'), from: at('047', 0.2), dur: 80, vol: 0.45},
  {src: X('s10_chest'), from: at('050', 0.1), dur: 50, start: 1.2, vol: 0.4},
  {src: X('s9_lock'), from: at('050', 0.9), dur: 40, start: 1.3, vol: 0.4},
  // сот: алтын төгілуі, бір-бірлеп салу
  {src: N('c6_spill'), from: at('057', 0.1), dur: 66, vol: 0.55},
  ...clinks,
  {src: X('s1_coins'), from: at('068', 0.2), dur: word('068', 'Сәрсеннің көзіне') - at('068', 0.2), vol: 0.45, fadeOut: 8},
  // финал: дала, сиыр
  {src: X('s13_birds'), from: at('074'), dur: at('075') - at('074'), vol: 0.22, loop: true, fadeOut: 20},
  {src: N('c1_moo'), from: at('074', 0.8), dur: 57, vol: 0.4},
  {src: N('c1_moo'), from: at('E21', 0.2), dur: 57, vol: 0.3},
  {src: X('s11_wind'), from: at('075'), dur: endOf('076', 0.5) - at('075'), vol: 0.16, loop: true, fadeOut: 20},
  {src: X('s13_birds'), from: at('077'), dur: TOTAL_FRAMES - at('077'), vol: 0.2, loop: true, fadeOut: 30},
];
export const Soundtrack13 = () => <ST music={MUSIC} sfx={SFX} env={env} fps={FPS} bed={0.26} duck={0.06} />;
