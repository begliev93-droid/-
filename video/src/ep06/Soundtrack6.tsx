import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
// только треки без Content ID (docs/music-safe-list.md); речь всегда сверху
const MUSIC: Seg[] = [
  {track: 'enchanted', from: 0, to: at('006', -1.0)},                       // сказитель у костра
  {track: 'desert', from: at('006', -1.0), to: at('017', -0.8)},            // деревня
  {track: 'fairy', from: at('017', -0.8), to: at('032', -0.8)},             // Ньяме
  {track: 'desert', from: at('032', -0.8), to: at('049', -0.8), start: 50}, // Онини
  {track: 'fairy', from: at('049', -0.8), to: at('063', -0.8), start: 40},  // осы
  {track: 'tension', from: at('063', -0.8), to: at('079', -0.8)},           // Осебо
  {track: 'enchanted', from: at('079', -0.8), to: at('090', -0.8), start: 30}, // горшок
  {track: 'desert', from: at('090', -0.8), to: at('106', -0.8), start: 100}, // сбор
  {track: 'strings', from: at('106', -0.8), to: at('121', -0.8)},           // забвение
  {track: 'tension', from: at('121', -0.8), to: at('138', -0.5), start: 60}, // ночные глаза
  {track: 'enchanted', from: at('138', -0.5), to: TOTAL_FRAMES, start: 90},
];
const SFX: Fx[] = [
  {src: 'wind', from: at('021', 0), dur: endOf('021', 0.3) - at('021', 0), vol: 0.3, fadeOut: 30},
  {src: 'hiss', from: at('037', 0), dur: 45, vol: 0.5},
  {src: 'hiss', from: at('043', 0), dur: 45, vol: 0.5},
  {src: 'splash', from: word('054', 'шашты'), dur: 45, vol: 0.5},
  {src: 'splash', from: word('054', 'Қалғанын'), dur: 45, vol: 0.4},
  {src: 'bubbles', from: at('056', 0), dur: endOf('057', 0) - at('056', 0), vol: 0.15, fadeOut: 20},
  {src: 'rumble', from: word('067', 'құлады') - 2, dur: 60, vol: 0.5},
  {src: 'rumble', from: word('080', 'күлді'), dur: 90, vol: 0.45},
  {src: 'crowd', from: at('009', 0), dur: endOf('010', 0) - at('009', 0), vol: 0.12, fadeOut: 30},
  {src: 'wind', from: at('122', 0), dur: endOf('124', 0) - at('122', 0), vol: 0.25, fadeOut: 30},
  {src: 'rumble', from: at('129', 0.8), dur: 80, vol: 0.4},
];
export const Soundtrack6: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
