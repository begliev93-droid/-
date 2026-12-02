import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
// только треки без Content ID (docs/music-safe-list.md); уровни как в ep04: речь всегда сверху
const MUSIC: Seg[] = [
  {track: 'tension', from: 0, to: at('006', -1.0)},                           // зындан
  {track: 'tension', from: at('006', -1.0), to: at('018', -0.8), start: 40},  // орда Бекторы
  {track: 'fairy', from: at('018', -0.8), to: at('031', -0.8)},               // белбеу
  {track: 'enchanted', from: at('031', -0.8), to: at('045', -0.8)},           // қауырсын, Самұрық
  {track: 'strings', from: at('045', -0.8), to: at('063', -0.8)},             // Күңке
  {track: 'tension', from: at('063', -0.8), to: at('082', -0.8), start: 80},  // бесіктегі құпия
  {track: 'kazakhstan', from: at('082', -0.8), to: at('100', -0.8)},          // бұлақ, еліктер
  {track: 'desert', from: at('100', -0.8), to: at('113', -0.8)},              // сандықтар
  {track: 'tension', from: at('113', -0.8), to: at('128', -0.5)},             // айқас
  {track: 'strings', from: at('128', -0.5), to: at('140', -0.8), start: 40},  // бала
  {track: 'tajikistan', from: at('140', -0.8), to: at('153', -0.8)},          // Кенжекей
  {track: 'strings', from: at('153', -0.8), to: TOTAL_FRAMES, start: 70},     // кездесу, финал
];
const SFX: Fx[] = [
  {src: 'wind', from: 0, dur: at('006', -0.5), vol: 0.25, fadeOut: 30},
  {src: 'rumble', from: word('007', 'тастады') - 2, dur: 60, vol: 0.4},
  {src: 'rumble', from: word('011', 'тастады') - 2, dur: 60, vol: 0.4},
  {src: 'gallop', from: at('018', 0), dur: endOf('018', 0.2) - at('018', 0), vol: 0.4, fadeOut: 15},
  {src: 'neigh', from: word('019', 'лақтырып'), dur: 45, start: 0.1, vol: 0.6},
  {src: 'gallop', from: at('026', 0), dur: endOf('026', 0) - at('026', 0), vol: 0.45, fadeOut: 15},
  {src: 'wind', from: at('035', 0), dur: endOf('037', 0.3) - at('035', 0), vol: 0.45, fadeOut: 30},
  {src: 'gallop', from: at('045', 0), dur: endOf('045', 0) - at('045', 0), vol: 0.4, fadeOut: 15},
  {src: 'gallop', from: at('082', 0), dur: endOf('082', 0) - at('082', 0), vol: 0.4, fadeOut: 15},
  {src: 'gallop', from: word('085', 'шауып'), dur: endOf('085', 0) - word('085', 'шауып'), vol: 0.3, fadeOut: 20},
  {src: 'arrow', from: word('101', 'тартты'), dur: 40, vol: 0.7},
  {src: 'rumble', from: word('118', 'жабысты') - 2, dur: 90, vol: 0.4},
  {src: 'rumble', from: word('126', 'айналды') - 4, dur: 100, vol: 0.5},
  {src: 'neigh', from: word('154', 'кісінеп'), dur: 45, start: 0.1, vol: 0.7},
];
export const Soundtrack5: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
