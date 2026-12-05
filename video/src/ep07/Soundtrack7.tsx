import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); if (k < 0) throw new Error(`нет слова ${w} в ${id}`); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
// только треки без Content ID (docs/music-safe-list.md); речь всегда сверху. ❌ crowd — запрет владельца
const MUSIC: Seg[] = [
  {track: 'tension', from: 0, to: at('006', -1.0)},                           // ночная погоня
  {track: 'enchanted', from: at('006', -1.0), to: at('017', -0.8)},
  {track: 'desert', from: at('017', -0.8), to: at('039', -0.8)},              // река
  {track: 'strings', from: at('039', -0.8), to: at('054', -0.8)},             // голод
  {track: 'tension', from: at('054', -0.8), to: at('070', -0.8), start: 40},  // пещера
  {track: 'desert', from: at('070', -0.8), to: at('085', -0.8), start: 60},   // термитник
  {track: 'tension', from: at('085', -0.8), to: at('105', -0.8), start: 90},  // погоня
  {track: 'fairy', from: at('105', -0.8), to: at('114', -0.8)},               // два врага
  {track: 'strings', from: at('114', -0.8), to: at('134', -0.8), start: 50},  // вопрос Асо
  {track: 'tension', from: at('134', -0.8), to: at('145', -0.3), start: 20},  // гроза
  {track: 'enchanted', from: at('145', -0.3), to: TOTAL_FRAMES, start: 90},
];
const SFX: Fx[] = [
  {src: 'wind', from: at('001', 0), dur: endOf('002', 0) - at('001', 0), vol: 0.2, fadeOut: 30},
  {src: 'rumble', from: word('011', 'сынды'), dur: 40, vol: 0.45},
  {src: 'splash', from: word('019', 'түсірді'), dur: 45, vol: 0.4},
  {src: 'splash', from: word('025', 'қапты'), dur: 45, vol: 0.55},
  {src: 'bubbles', from: at('022', 0), dur: endOf('023', 0) - at('022', 0), vol: 0.12, fadeOut: 20},
  {src: 'splash', from: word('035', 'ашты') + 10, dur: 45, vol: 0.35},
  {src: 'wind', from: at('054', 0), dur: endOf('058', 0) - at('054', 0), vol: 0.15, fadeOut: 30},
  {src: 'splash', from: at('066', 0) + 20, dur: 45, vol: 0.55},
  {src: 'rumble', from: word('081', 'жарылды'), dur: 70, vol: 0.5},
  {src: 'wind', from: at('091', 0), dur: endOf('092', 0) - at('091', 0), vol: 0.3, fadeOut: 30},
  {src: 'hiss', from: at('098', 0), dur: 45, vol: 0.45},
  {src: 'hiss', from: at('104', 0), dur: 45, vol: 0.4},
  {src: 'rumble', from: word('134', 'басталды'), dur: 90, vol: 0.55},
  {src: 'wind', from: at('134', 0), dur: TOTAL_FRAMES - at('134', 0) - 30, vol: 0.22, fadeOut: 60},
  {src: 'rumble', from: at('143', 0), dur: 90, vol: 0.55},
];
export const Soundtrack7: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
