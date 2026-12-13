// ep15 ортақ: жер деңгейі, топ (барлық жастағы адамдар бір нүктеге қарайды)
import React from 'react';
import {rnd} from '../lib/util';
import {Folk, FolkKind} from '../ep14/kosh14';
export * from './cast15';
export const Y = 1010, SC = 1.15;
export const Crowd: React.FC<{n?: number; x0: number; x1: number; y0: number; y1: number; s0: number; s1: number; yaw: number; lookAt?: number; seed?: number; emo?: string; walk?: number; cheer?: number}> = ({n = 14, x0, x1, y0, y1, s0, s1, yaw, lookAt, seed = 0, emo = 'calm', walk = 0, cheer = 99999}) => {
  const ks: FolkKind[] = ['man', 'woman', 'oldman', 'boy', 'woman', 'man', 'girl', 'oldwoman', 'man', 'boy', 'woman', 'man', 'oldman', 'girl', 'man', 'woman'];
  const E = Array.from({length: n}).map((_, i) => { const t = rnd(i * 3 + seed); const y = y0 + (y1 - y0) * t; return {i, y, x: x0 + (x1 - x0) * ((i + rnd(i + 9 + seed) * 0.8) / n), s: s0 + (s1 - s0) * t, kind: ks[(i + seed) % ks.length]}; }).sort((a, b) => a.y - b.y);
  return <>{E.map(e => { const old = e.kind.startsWith('old'); const kid = e.kind === 'boy' || e.kind === 'girl';
    return <Folk key={e.i} i={e.i + 300 + seed} kind={e.kind} x={e.x} y={e.y} s={e.s} yaw={yaw + rnd(e.i + 77) * 14 - 7} lookAt={lookAt} pose={walk ? 'walk' : 'stand'} walkSp={walk * (old ? 0.08 : kid ? 0.14 : 0.11)}
      emo={[[0, old ? 'tired' : emo], [cheer, 'joy']]} head={Math.sin(e.i) * 6}
      A={old ? {sh: 20, el: 15, hand: 'grip'} : undefined}
      item={old ? <path d="M 0 -20 L 0 150" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" /> : undefined} phase={e.i * 11} />; })}</>; };
