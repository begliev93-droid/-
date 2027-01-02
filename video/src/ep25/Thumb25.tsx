// превью ep25 «Қазақ хандығы. 12-бөлім: Салқам Жәңгір» — серия кадрлары + мәтін
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {ShotCtx} from '../lib/ctx';
import {ShotFrame} from './h';
import {sentences, FPS} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {shotsD} from './shotsD';
import {shotsE} from './shotsE';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const ALL = [...shotsA, ...shotsB, ...shotsC, ...shotsD, ...shotsE];
const Shot: React.FC<{id: string; at: number}> = ({id, at}) => { const sh = ALL.find((x) => x.s === id)!; const se = sentences.find((x) => x.id === id)!;
  const from = Math.round(se.start * FPS), dur = Math.round((se.end - se.start) * FPS); const f = Math.round(dur * at);
  return <Sequence from={-f} durationInFrames={dur + 1}><ShotCtx.Provider value={{from, dur, lang: 'kk', env: env as number[], sents: sentences, fps: FPS}}><AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{overflow: 'hidden'}}><ShotFrame r={sh.r as any} /></svg></AbsoluteFill></ShotCtx.Provider></Sequence>; };
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 200)));
  return <svg width={1920} height={1080} style={{position: 'absolute'}}>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</svg>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 1000}) => <svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 12</text></g></svg>;
export const Thumb25: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}>
    {v === 'A' && <><Shot id="042" at={0.5} /><T lines={['600', '50 000-ҒА', 'ҚАРСЫ?!']} accent={1} x={60} y0={40} maxW={760} /><Badge x={1180} /></>}
    {v === 'B' && <><Shot id="044" at={0.5} /><T lines={['ОРБҰЛАҚ']} accent={0} x={60} y0={40} maxW={820} /><Badge x={1180} /></>}
    {v === 'C' && <><Shot id="057" at={0.5} /><T lines={['СОҢҒЫ', 'ЖЕКПЕ-ЖЕК']} x={60} y0={40} maxW={760} /><Badge x={1180} y={110} /></>}
  </AbsoluteFill>; };
