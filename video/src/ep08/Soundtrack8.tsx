import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
const X = (n: string) => `ep08/sfx/${n}`;
// только треки без Content ID (docs/music-safe-list.md); речь всегда сверху. ❌ crowd — запрет владельца. SFX — свои (tools/synth_sfx.py)
const MUSIC: Seg[] = [
  {track: 'tension', from: 0, to: at('006', -1.0)},
  {track: 'enchanted', from: at('006', -1.0), to: at('017', -0.8)},
  {track: 'desert', from: at('017', -0.8), to: at('032', -0.8)},
  {track: 'tension', from: at('032', -0.8), to: at('043', -0.8), start: 40},
  {track: 'strings', from: at('043', -0.8), to: at('057', -0.8)},
  {track: 'fairy', from: at('057', -0.8), to: at('069', -0.8)},
  {track: 'tension', from: at('069', -0.8), to: at('084', -0.8), start: 90},
  {track: 'desert', from: at('084', -0.8), to: at('094', -0.8), start: 60},
  {track: 'strings', from: at('094', -0.8), to: at('113', -0.8), start: 50},
  {track: 'enchanted', from: at('113', -0.8), to: at('126', -0.8), start: 30},
  {track: 'tension', from: at('126', -0.8), to: TOTAL_FRAMES, start: 20},
];
const SFX: Fx[] = [
  {src: X('rain'), from: 0, dur: TOTAL_FRAMES, vol: 0.13, loop: true, fadeOut: 60},
  {src: X('thunder'), from: at('001', 0.3), dur: 120, vol: 0.4},
  {src: X('scrape'), from: at('018', 0), dur: 40, vol: 0.35},
  {src: X('creak'), from: at('026', 0), dur: 50, vol: 0.4},
  {src: X('thump'), from: at('028', 0), dur: 30, vol: 0.45},
  {src: X('growl'), from: at('033', 0), dur: 60, vol: 0.4},
  {src: X('scrape'), from: at('036', 0), dur: 40, vol: 0.4},
  {src: X('growl'), from: at('037', 0), dur: 60, vol: 0.35},
  {src: X('growl'), from: at('041', 0), dur: 60, vol: 0.35},
  {src: X('thunder'), from: at('069', 0.5), dur: 120, vol: 0.45},
  {src: X('strike'), from: at('070', 0.3), dur: 25, vol: 0.4},
  {src: X('thunder'), from: word('070', 'үш') + 15, dur: 120, vol: 0.45},
  {src: X('strike'), from: word('071', 'Жарқ'), dur: 25, vol: 0.5},
  {src: X('thunder'), from: word('071', 'Гүрс'), dur: 120, vol: 0.55},
  {src: X('strike'), from: at('078', 0.13), dur: 30, vol: 0.6},
  {src: X('thunder'), from: at('078', 0.2), dur: 120, vol: 0.6},
  {src: X('snap'), from: at('078', 0.35), dur: 30, vol: 0.5},
  {src: X('creak'), from: at('079', 0), dur: 50, vol: 0.4},
  {src: X('thump'), from: word('079', 'Тура'), dur: 30, vol: 0.5},
  {src: X('thump'), from: at('080', 0), dur: 30, vol: 0.55},
  {src: X('growl'), from: at('083', 0), dur: 60, vol: 0.4},
  {src: X('rope'), from: word('101', 'шешілді'), dur: 30, vol: 0.5},
  {src: X('thunder'), from: at('104', 0), dur: 120, vol: 0.3},
  {src: X('strike'), from: word('124', 'жарқ'), dur: 25, vol: 0.5},
  {src: X('thunder'), from: word('124', 'жарқ') + 8, dur: 120, vol: 0.45},
  {src: X('rope'), from: word('124', 'шешілді'), dur: 30, vol: 0.5},
  {src: X('rope'), from: word('128', 'Шытыр'), dur: 30, vol: 0.45},
  {src: X('rope'), from: word('133', 'үзіле'), dur: 30, vol: 0.55},
  {src: X('thunder'), from: at('136', 0), dur: 120, vol: 0.35},
];
export const Soundtrack8: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
