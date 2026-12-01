import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Seg, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const word = (id: string, w: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(w.toLowerCase()); return Math.round((se.start + (k / se.text.length) * (se.end - se.start)) * FPS); };
// только треки без Content ID (docs/music-safe-list.md); уровни — «средне-тихо»: речь всегда сверху
const MUSIC: Seg[] = [
  {track: 'tension', from: 0, to: at('006', -1.0)},                          // холодное открытие
  {track: 'enchanted', from: at('006', -1.0), to: at('015', -0.8)},          // пена
  {track: 'desert', from: at('015', -0.8), to: at('030', -0.8)},             // темір сарай, той
  {track: 'fairy', from: at('030', -0.8), to: at('044', -0.8)},              // уәде
  {track: 'strings', from: at('044', -0.8), to: at('069', -0.8)},            // қоштасу, сый
  {track: 'kazakhstan', from: at('069', -0.8), to: at('080', -0.8), start: 40}, // қиын жол
  {track: 'enchanted', from: at('080', -0.8), to: at('085', -0.5), start: 40},  // бәйтерек
  {track: 'tension', from: at('085', -0.5), to: at('090', -0.3)},            // айдаһар
  {track: 'fairy', from: at('090', -0.3), to: at('094', -0.5), start: 50},
  {track: 'tension', from: at('094', -0.5), to: at('108', -0.8)},            // дауыл, самұрық ашулы
  {track: 'strings', from: at('108', -0.8), to: at('122', -0.8), start: 30}, // мейірім
  {track: 'tajikistan', from: at('122', -0.8), to: at('139', -0.8)},         // ұшу, жер үсті
  {track: 'tension', from: at('139', -0.8), to: at('157', -0.3)},            // бекторы, шойынқұлақ
  {track: 'strings', from: at('157', -0.3), to: TOTAL_FRAMES, start: 60},    // финал
];
const SFX: Fx[] = [
  {src: 'wind', from: 0, dur: at('006', -0.5), vol: 0.3, fadeOut: 30},
  {src: 'splash', from: word('008', 'көтеріліп') - 3, dur: 120, start: 2.4, vol: 0.55, fadeOut: 30},
  {src: 'rumble', from: word('025', 'тепті') - 4, dur: 120, vol: 0.55},
  {src: 'arrow', from: word('088', 'тартып'), dur: 40, vol: 0.7},
  {src: 'rumble', from: at('089', 0.3), dur: 120, vol: 0.5},
  {src: 'wind', from: at('094', 0), dur: endOf('097', 0.5) - at('094', 0), vol: 0.45, fadeOut: 40},
  {src: 'rumble', from: at('095', 0.2), dur: 150, vol: 0.45},
  {src: 'wind', from: word('122', 'қақты'), dur: 90, vol: 0.5, fadeOut: 30},
  {src: 'wind', from: at('123', 0), dur: endOf('125', 0.3) - at('123', 0), vol: 0.35, fadeOut: 20},
  {src: 'rumble', from: word('142', 'айналдырды') - 2, dur: 100, vol: 0.5},
  {src: 'neigh', from: at('153', 0.1), dur: 45, start: 0.1, vol: 0.7},
  {src: 'gallop', from: word('154', 'жөнелді'), dur: 70, vol: 0.4, fadeOut: 20},
];
export const Soundtrack4: React.FC = () => <ST music={MUSIC} sfx={SFX} env={env as number[]} fps={FPS} bed={0.26} duck={0.06} />;
