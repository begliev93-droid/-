import React from 'react';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack as ST, Fx} from '../lib/soundtrack';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
const at = (id: string, t = 0) => Math.max(0, Math.round((S[id].start + t) * FPS));
const endOf = (id: string, t = 0) => Math.round((S[id].end + t) * FPS);
const X = (n: string) => `cr7/sfx/${n}`;
// БЕЗ музыки (решение владельца). Только свои синтезированные звуки (tools/synth_sfx_cr7.py).
const bed = (src: string, a: string, b: string, vol: number, ta = 0, tb = 0.3): Fx => ({src: X(src), from: at(a, ta), dur: endOf(b, tb) - at(a, ta), vol, loop: true, fadeOut: 30});
const one = (src: string, id: string, t: number, vol: number, dur = 60): Fx => ({src: X(src), from: at(id, t), dur, vol});
const SFX: Fx[] = [
  bed('stadium', '001', '004', 0.12, -0.6),
  one('whistle_long', '001', 0.2, 0.25, 50),
  one('camera', '004', 0.5, 0.3, 50),
  bed('ocean', '005', '011', 0.12),
  one('heart', '006', 3.6, 0.35, 30),
  bed('stadium', '012', '017', 0.06),
  one('whistle', '013', 0.2, 0.2, 30),
  one('plane', '019', 4.8, 0.35, 180),
  one('beep', '025', 4.3, 0.25, 12), one('beep', '025', 4.9, 0.25, 12), one('beep', '025', 5.5, 0.25, 12), one('beep', '025', 6.1, 0.25, 12),
  one('heart', '026', 0, 0.45, 30), one('heart', '026', 0.7, 0.45, 30), one('heart', '026', 1.4, 0.45, 30), one('heart', '026', 2.1, 0.45, 30),
  bed('stadium', '029', '033', 0.09),
  one('kick', '031', 3.0, 0.5, 20), one('net', '031', 3.4, 0.4, 30), one('cheer', '031', 3.5, 0.3, 150),
  one('ooh', '033', 1.5, 0.25, 70),
  one('plane', '035', 4.5, 0.25, 150),
  one('whoosh', '038', 3.3, 0.4, 25),
  one('kick', '044', 1.0, 0.5, 20), one('net', '044', 4.0, 0.45, 30),
  one('kick', '045', 0.1, 0.5, 20), one('whoosh', '045', 0.6, 0.35, 25),
  bed('stadium', '046', '046', 0.1), one('cheer', '046', 0.2, 0.35, 150),
  one('camera', '047', 0.2, 0.35, 50), one('applause', '047', 1.0, 0.25, 180),
  bed('stadium', '049', '056', 0.1), one('cheer', '049', 0.3, 0.35, 150), one('camera', '049', 1.0, 0.3, 50),
  one('cheer', '056', 0.5, 0.3, 150),
  one('applause', '057', 0.3, 0.2, 150),
  bed('stadium', '058', '069', 0.1),
  one('ooh', '059', 5.0, 0.3, 70),
  one('whistle', '061', 0.5, 0.25, 30),
  one('ooh', '062', 2.5, 0.4, 70),
  one('kick', '067', 0.3, 0.55, 20), one('net', '067', 2.5, 0.5, 30), one('cheer', '067', 3.5, 0.55, 150), one('cheer', '068', 0.2, 0.4, 150),
  one('whistle_long', '068', 0.0, 0.25, 50),
  bed('stadium', '071', '076', 0.08), one('cheer', '073', 3.5, 0.3, 150), one('cheer', '075', 4.5, 0.35, 150), one('cheer', '076', 0.5, 0.3, 150),
  one('plane', '074', 0.5, 0.25, 150),
  bed('stadium', '083', '088', 0.1), one('cheer', '084', 5.5, 0.35, 150),
  one('kick', '085', 0.4, 0.5, 20), one('net', '085', 4.2, 0.4, 30), one('ooh', '085', 4.6, 0.45, 70), one('whistle_long', '085', 5.6, 0.25, 50),
  one('applause', '086', 4.5, 0.25, 150),
  bed('stadium', '091', '092', 0.06),
  bed('ocean', '096', '096', 0.1),
  one('kick', '097', 0.6, 0.5, 20), one('cheer', '097', 2.0, 0.45, 150),
  {src: X('stadium'), from: at('097', 2.0), dur: TOTAL_FRAMES - at('097', 2.0), vol: 0.15, loop: true, fadeOut: 60},
];
export const SoundtrackCR7: React.FC = () => <ST music={[]} sfx={SFX} env={env as number[]} fps={FPS} />;
