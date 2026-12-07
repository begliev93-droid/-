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
// SFX: пока свои (синтез); заменим на файлы владельца, если пришлёт
const SFX: Fx[] = [
  {src: 'wind', from: 0, dur: at('006', -1), vol: 0.12, loop: true, fadeOut: 30},
  {src: 'ep08/sfx/creak', from: word('002', 'сыбдырлады'), dur: 50, vol: 0.35},
  {src: 'cr7/sfx/whoosh', from: endOf('002', 0.3), dur: 30, vol: 0.3},
  {src: 'cr7/sfx/beep', from: word('010', 'ине'), dur: 20, vol: 0.25},
  {src: 'wind', from: at('023'), dur: at('027', -1) - at('023'), vol: 0.1, loop: true, fadeOut: 30},
  {src: 'cr7/sfx/whoosh', from: word('048', 'жүздеген'), dur: 30, vol: 0.3},
  {src: 'wind', from: at('059'), dur: at('105', -1) - at('059'), vol: 0.1, loop: true, fadeOut: 40},
  {src: 'ep08/sfx/creak', from: at('072'), dur: 50, vol: 0.35},
  {src: 'ep08/sfx/creak', from: word('087', 'екі көз'), dur: 50, vol: 0.4},
  {src: 'cr7/sfx/whoosh', from: word('113', 'жанды'), dur: 30, vol: 0.35},
];
export const Soundtrack10: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
