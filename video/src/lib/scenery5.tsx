import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT, SW} from './theme';
import {rnd} from './util';
// зындан изнутри: круглые глиняно-каменные стены, сверху светлый круг с решёткой; light 0..1
export const PitInside: React.FC<{light?: number; grate?: number; glow?: number}> = ({light = 0.6, grate = 1, glow = 0}) => {
  const f = useCurrentFrame();
  return <g>
    <rect x={-700} y={-300} width={3300} height={1700} fill="#2A1F18" />
    <ellipse cx={960} cy={60} rx={260} ry={70} fill="#F3E2B0" opacity={light} />
    {grate > 0 && <g opacity={grate}>{[-180, -90, 0, 90, 180].map((dx) => <line key={dx} x1={960 + dx} y1={0} x2={960 + dx} y2={120} stroke="#5A3A20" strokeWidth={14} />)}{[30, 90].map((yy) => <line key={yy} x1={720} y1={yy} x2={1200} y2={yy} stroke="#5A3A20" strokeWidth={12} />)}</g>}
    <path d={`M 700 60 L 960 1100 L 1220 60 Z`} fill="#F3E2B0" opacity={light * 0.12} />
    {Array.from({length: 46}).map((_, i) => { const x = rnd(i) * 1920; const y = 120 + rnd(i + 40) * 900; const side = Math.abs(x - 960) / 960; return <ellipse key={i} cx={x} cy={y} rx={30 + rnd(i + 3) * 40} ry={18 + rnd(i + 7) * 20} fill={i % 3 ? '#4A3628' : '#5E4634'} stroke={OUT} strokeWidth={3} opacity={0.4 + side * 0.6} />; })}
    <rect x={-700} y={0} width={1000} height={1400} fill="#1A120C" opacity={0.6} /><rect x={1620} y={0} width={1000} height={1400} fill="#1A120C" opacity={0.6} />
    <ellipse cx={960} cy={1040} rx={700} ry={90} fill="#C9A85A" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 30}).map((_, i) => <line key={i} x1={400 + rnd(i) * 1120} y1={1010 + rnd(i + 9) * 50} x2={430 + rnd(i) * 1120} y2={1000 + rnd(i + 19) * 50} stroke="#8A6A2A" strokeWidth={4} />)}
    {glow > 0 && <rect x={-700} y={-300} width={3300} height={1700} fill="#FFD36B" opacity={glow * 0.35 * (0.9 + Math.sin(f * 0.4) * 0.1)} />}
  </g>;
};
// зындан снаружи: яма в степи, деревянная решётка
export const PitTop: React.FC<{x: number; y: number; s?: number; open?: boolean}> = ({x, y, s = 1, open}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={190} ry={52} fill="#7A5A3A" stroke={OUT} strokeWidth={SW} /><ellipse cx={0} cy={4} rx={160} ry={40} fill="#120C08" />
  {!open && <g>{[-120, -60, 0, 60, 120].map((dx) => <line key={dx} x1={dx} y1={-40} x2={dx} y2={44} stroke="#6A4426" strokeWidth={12} strokeLinecap="round" />)}<line x1={-170} y1={0} x2={170} y2={0} stroke="#6A4426" strokeWidth={12} strokeLinecap="round" /></g>}
  {open && [-1, 1].map((sd) => <line key={sd} x1={sd * 220} y1={30} x2={sd * 320} y2={60} stroke="#6A4426" strokeWidth={12} strokeLinecap="round" />)}
</g>;
// Борықты бұлақ: родник среди камней + суат + высокая трава
export const Spring: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={330} ry={70} fill="#4FA9C9" stroke={OUT} strokeWidth={SW} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-60 + i * 50} cy={-4} rx={30 + ((f * 0.6 + i * 20) % 60)} ry={(30 + ((f * 0.6 + i * 20) % 60)) * 0.25} fill="none" stroke="#BFE8F2" strokeWidth={3} opacity={1 - ((f * 0.6 + i * 20) % 60) / 60} />)}
    {[[-330, -10, 70], [300, -20, 90], [-250, 40, 50], [220, 50, 60], [340, 30, 40]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.6} fill={i % 2 ? '#8C8A86' : '#A09C96'} stroke={OUT} strokeWidth={4} />)}
  </g>;
};
export const TallGrass: React.FC<{x0: number; x1: number; y: number; h?: number; n?: number; color?: string}> = ({x0, x1, y, h = 140, n = 40, color = '#7FA84A'}) => {
  const f = useCurrentFrame();
  return <g>{Array.from({length: n}).map((_, i) => { const x = x0 + rnd(i + 5) * (x1 - x0); const hh = h * (0.6 + rnd(i + 30) * 0.6); const sw = Math.sin(f * 0.05 + i) * 10; return <path key={i} d={`M ${x} ${y} Q ${x + sw * 0.5} ${y - hh * 0.6} ${x + sw} ${y - hh}`} stroke={i % 3 ? color : '#5E8E3A'} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>;
};
// сай — неглубокий овраг в степи
export const Sai: React.FC = () => <g><path d="M -700 760 Q 300 690 960 820 Q 1600 700 2600 760 L 2600 1400 L -700 1400 Z" fill="#B99A5A" stroke={OUT} strokeWidth={SW} /><path d="M -700 900 Q 900 860 2600 920" stroke="#9A7E46" strokeWidth={8} fill="none" /></g>;
// огонь пера в яме
export const FeatherFire: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2].map((i) => { const k = 1 + Math.sin(f * 0.5 + i * 2) * 0.15; return <path key={i} d={`M ${-30 + i * 30} 0 Q ${-50 + i * 30} ${-60 * k} ${-10 + i * 30} ${-120 * k} Q ${30 + i * 20} ${-60 * k} ${10 + i * 30} 0 Z`} fill={i === 1 ? '#FFE08A' : '#F2A23A'} stroke={OUT} strokeWidth={3} />; })}</g>;
};
