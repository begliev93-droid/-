import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
// только треки без Content ID (docs/music-safe-list.md)
const MUSIC: Seg[] = [
  {track: 'tension', from: 0, to: at('006', -1.0)},
  {track: 'enchanted', from: at('006', -1.0), to: at('016', -0.8)},           // жер асты
  {track: 'tension', from: at('016', -0.8), to: at('026', -0.3)},             // жылан орда
  {track: 'fairy', from: at('026', -0.3), to: at('041', -0.8)},               // змеи стали людьми, задание
  {track: 'fairy', from: at('041', -0.8), to: at('079', -0.8), start: 60},    // шесть друзей
  {track: 'kazakhstan', from: at('079', -0.8), to: at('094', -0.8)},          // путь, горы, озёра
  {track: 'desert', from: at('094', -0.8), to: at('102', -0.5)},              // той
  {track: 'tension', from: at('102', -0.5), to: at('111', -0.8)},             // яд
  {track: 'kazakhstan', from: at('111', -0.8), to: at('127', -0.8), start: 40}, // бәйге, борьба
  {track: 'strings', from: at('127', -0.8), to: at('142', -0.8)},             // верёвка, «тіріл»
  {track: 'enchanted', from: at('142', -0.8), to: at('162', -0.8), start: 50}, // пеший забег
  {track: 'tension', from: at('162', -0.8), to: at('179', -0.3)},             // озеро, пена
  {track: 'strings', from: at('179', -0.3), to: TOTAL_FRAMES, start: 30},     // финал
];
const SFX: Fx[] = [
  {src: 'wind', from: 0, dur: at('006', -0.5), vol: 0.35, fadeOut: 30},
  {src: 'hiss', from: at('002', 1.0), dur: 70, vol: 0.6},
  {src: 'hiss', from: word('019', 'тұра') - 4, dur: 80, vol: 0.8},
  {src: 'hiss', from: at('021', 0.3), dur: 70, vol: 0.55},
  {src: 'hiss', from: at('024', 1.0), dur: 90, vol: 0.7},
  {src: 'rumble', from: at('064', 0.2), dur: 150, vol: 0.55},
  {src: 'rumble', from: word('083', 'көшіріп') - 20, dur: 150, vol: 0.6},
  {src: 'rumble', from: at('121', 0.2), dur: 180, vol: 0.65},
  {src: 'gallop', from: at('117', 0), dur: endOf('117', 0.3) - at('117', 0), vol: 0.45, fadeOut: 20},
  {src: 'gallop', from: at('128', 0), dur: word('131', 'соғылды') - at('128', 0), vol: 0.55, fadeOut: 6},
  {src: 'neigh', from: word('136', 'басын'), dur: 45, start: 0.1, vol: 0.7},
  {src: 'splash', from: word('172', 'сүңгіп') - 3, dur: 150, start: 2.4, vol: 0.7, fadeOut: 40},
  {src: 'bubbles', from: at('173', 0), dur: endOf('178', 1.0) - at('173', 0), vol: 0.35, fadeOut: 30},
];
export const Soundtrack3: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.30} duck={0.075} />;
