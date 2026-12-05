import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Savanna} from '../lib/scenery6';
export {Griot, Day} from '../ep06/common';
// ночная саванна
export const Night: React.FC<{children?: React.ReactNode; trees?: boolean}> = ({children, trees}) => <Savanna sky="night" trees={trees}>{children}</Savanna>;
// вода поверх (что под ней — «утоплено»); река River y=700: вода 640..920
export const Water: React.FC<{y: number; h?: number; o?: number}> = ({y, h = 260, o = 0.82}) => { const f = useCurrentFrame(); return <g><rect x={-800} y={y} width={3520} height={h} fill="#4F9FC4" opacity={o} />
  {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${-100 + i * 220 + (f * 2) % 220} ${y + 6 + (i % 2) * 10} q 30 -10 60 0`} stroke="#BDEFF7" strokeWidth={5} fill="none" />)}</g>; };
// куст
export const Bush: React.FC<{x: number; y: number; s?: number; dark?: boolean; shake?: number}> = ({x, y, s = 1, dark, shake = 0}) => { const f = useCurrentFrame(); const w = shake * Math.sin(f * 1.3) * 8;
  return <g transform={`translate(${x + w},${y}) scale(${s})`}>{[[-110, -60, 120], [0, -110, 140], [110, -60, 120], [0, -30, 150]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.75} fill={dark ? (i % 2 ? '#1E3A24' : '#244A2C') : (i % 2 ? '#3E7A28' : '#4E8B32')} stroke="#1E1B3A" strokeWidth={6} />)}</g>; };
// линии скорости
export const Speed: React.FC<{x: number; y: number; dir?: 1 | -1; n?: number}> = ({x, y, dir = 1, n = 6}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const o = (f * 25 + i * 70) % 400; return <line key={i} x1={x - dir * (100 + o)} y1={y - 150 + i * 50} x2={x - dir * (260 + o)} y2={y - 150 + i * 50} stroke="#FFF4DC" strokeWidth={6} strokeLinecap="round" opacity={1 - o / 400} />; })}</g>; };
// красные следы Нтикумы
export const Prints: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 5}) => <g>{Array.from({length: n}).map((_, i) => <g key={i} transform={`translate(${x + i * 70},${y + (i % 2) * 26})`}>{[-10, 0, 10].map((d) => <ellipse key={d} cx={d} cy={-Math.abs(d) * 0.6} rx={5} ry={8} fill="#C0392B" />)}</g>)}</g>;
// поток воздуха (термитник)
export const AirFlow: React.FC<{x: number; y: number}> = ({x, y}) => { const f = useCurrentFrame(); return <g>{[-60, 0, 60].map((dx, i) => { const k = ((f * 2 + i * 40) % 120) / 120; return <path key={i} d={`M ${x + dx} ${y - k * 500} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#9FE0F2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />; })}</g>; };
