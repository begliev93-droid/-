import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT, SW} from './theme';
import {rnd} from './util';
import {SkyBg} from './scenery6';
// ═════════ ep08: вертикальный мир алып баобаба ═════════
// «Мир» по высоте: h = 0 — земля, h = TOP — макушка. up 0..1 — камера поднимается.
export const TOP = 2600;
export const sy = (h: number, up: number) => 1000 - h + up * TOP; // экранная y точки на высоте h
export const TX = [600, 1320] as const; // края ствола
// ствол крупным планом, ночь/гроза
export const GiantTrunk: React.FC<{up: number; broken?: number; hollow?: boolean; wet?: boolean; flash?: number; children?: React.ReactNode}> = ({up, broken = 0, hollow = true, wet = true, flash = 0, children}) => {
  const f = useCurrentFrame(); const g = sy(0, up); const top = sy(TOP, up); const tr = '#5A3A30';
  return <g><SkyBg sky="storm" id="gt" />
    {/* далёкая саванна внизу */}
    <path d={`M -800 ${g - 120} Q 960 ${g - 180} 2720 ${g - 120} L 2720 ${g + 1200} L -800 ${g + 1200} Z`} fill="#3A3428" />
    <rect x={-800} y={g} width={3520} height={1200} fill="#2E3A2A" stroke={OUT} strokeWidth={SW} />
    {/* крона-«корни» на макушке */}
    {[[-1, 0], [1, 0], [-1, 1], [1, 1], [0, 2]].map(([d, k], i) => { const bx = 960 + d * (200 + k * 80); const isBroken = i === 1 && broken > 0;
      return <g key={i} opacity={isBroken ? 1 - broken : 1}><path d={`M ${960 + d * 60} ${top + 120} Q ${bx} ${top - 60 - k * 40} ${bx + d * (260 + k * 60)} ${top - 200 - k * 120}`} stroke={OUT} strokeWidth={70} fill="none" strokeLinecap="round" /><path d={`M ${960 + d * 60} ${top + 120} Q ${bx} ${top - 60 - k * 40} ${bx + d * (260 + k * 60)} ${top - 200 - k * 120}`} stroke={tr} strokeWidth={56} fill="none" strokeLinecap="round" />
        <circle cx={bx + d * (260 + k * 60)} cy={top - 230 - k * 120} r={90} fill="#1E4A3A" stroke={OUT} strokeWidth={5} /></g>; })}
    {/* ствол */}
    <path d={`M ${TX[0]} ${g + 10} Q ${TX[0] - 80} ${g - TOP * 0.45} ${TX[0] + 80} ${top + 200} L ${TX[0] + 280} ${top + 100} L ${TX[1] - 280} ${top + 100} L ${TX[1] - 80} ${top + 200} Q ${TX[1] + 80} ${g - TOP * 0.45} ${TX[1]} ${g + 10} Z`} fill={tr} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    {Array.from({length: 9}).map((_, i) => { const x = TX[0] + 70 + i * 80; return <path key={i} d={`M ${x} ${g} Q ${x + (rnd(i) - 0.5) * 60} ${g - TOP * 0.5} ${960 + (x - 960) * 0.55} ${top + 200}`} stroke="#7A4A36" strokeWidth={6} fill="none" opacity={0.6} />; })}
    {Array.from({length: 26}).map((_, i) => <path key={'b' + i} d={`M ${TX[0] + 60 + rnd(i + 3) * 680} ${g - rnd(i + 8) * TOP * 0.9} q 20 -6 40 0`} stroke="#3E2620" strokeWidth={5} fill="none" />)}
    {wet && Array.from({length: 14}).map((_, i) => { const x = TX[0] + 80 + rnd(i + 40) * 640; const y = ((f * 6 + rnd(i + 50) * 1200) % 1200); return <path key={'w' + i} d={`M ${x} ${y} l 0 40`} stroke="#9FC8E0" strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
    {hollow && <ellipse cx={1120} cy={sy(1300, up)} rx={70} ry={110} fill="#1A100C" stroke={OUT} strokeWidth={6} />}
    {children}
    {flash > 0 && <rect x={-800} y={-800} width={3520} height={2700} fill="#FFFFFF" opacity={flash} />}
  </g>;
};
// ветка-полка, на которой можно висеть (на высоте h, сторона d)
export const Branch: React.FC<{h: number; up: number; d?: 1 | -1; len?: number; crack?: number}> = ({h, up, d = 1, len = 420, crack = 0}) => { const y = sy(h, up); const x0 = d > 0 ? TX[1] - 120 : TX[0] + 120;
  return <g transform={crack ? `rotate(${crack * 40 * d},${x0},${y})` : undefined}><path d={`M ${x0} ${y} Q ${x0 + d * len * 0.5} ${y - 30} ${x0 + d * len} ${y - 80}`} stroke={OUT} strokeWidth={46} fill="none" strokeLinecap="round" /><path d={`M ${x0} ${y} Q ${x0 + d * len * 0.5} ${y - 30} ${x0 + d * len} ${y - 80}`} stroke="#5A3A30" strokeWidth={34} fill="none" strokeLinecap="round" /></g>; };
// око Ньяме в тучах
export const NyameEye: React.FC<{x?: number; y?: number; s?: number; open?: number}> = ({x = 960, y = 300, s = 1, open = 1}) => { const f = useCurrentFrame(); const o = Math.max(0.02, open);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={520} ry={260} fill="#5A6478" opacity={0.9} />
    <path d={`M -300 0 Q 0 ${-200 * o} 300 0 Q 0 ${200 * o} -300 0 Z`} fill="#FFF4C8" stroke={OUT} strokeWidth={8} />
    {o > 0.2 && <><circle cx={Math.sin(f * 0.02) * 30} cy={0} r={110 * Math.min(1, o)} fill="#F2B52E" stroke={OUT} strokeWidth={6} /><circle cx={Math.sin(f * 0.02) * 30} cy={0} r={50 * Math.min(1, o)} fill={OUT} /><circle cx={Math.sin(f * 0.02) * 30 + 30} cy={-30} r={18} fill="#FFFFFF" /></>}
    {Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={-560 + i * 140} cy={(i % 2 ? 190 : -190) + Math.sin(f * 0.03 + i) * 10} rx={150} ry={80} fill="#6A7486" stroke={OUT} strokeWidth={4} />)}
  </g>; };
// нить с узлами (для обвязки горшка)
export const Knot: React.FC<{x: number; y: number}> = ({x, y}) => <g><circle cx={x} cy={y} r={10} fill="#F4F4F4" stroke={OUT} strokeWidth={3} /></g>;
