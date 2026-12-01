import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT, SW} from './theme';
import {rnd} from './util';
// железный дворец: клёпаные листы, тяжёлая дверь; heat 0..1 — раскалённость, door 0..1 — дверь выбита
export const IronPalace: React.FC<{x: number; y: number; s?: number; heat?: number; door?: number; inside?: boolean}> = ({x, y, s = 1, heat = 0, door = 0}) => {
  const col = heat > 0 ? `rgb(${Math.round(110 + 140 * heat)},${Math.round(116 - 40 * heat)},${Math.round(128 - 90 * heat)})` : '#6E7480';
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -380 0 L -380 -320 L -300 -420 L 300 -420 L 380 -320 L 380 0 Z" fill={col} stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-380 + i * 95} y1={-420} x2={-380 + i * 95} y2={0} stroke="rgba(0,0,0,0.3)" strokeWidth={4} />)}
    {Array.from({length: 4}).map((_, r) => <line key={'h' + r} x1={-380} y1={-80 - r * 85} x2={380} y2={-80 - r * 85} stroke="rgba(0,0,0,0.3)" strokeWidth={4} />)}
    {Array.from({length: 8}).map((_, i) => Array.from({length: 4}).map((__, r) => <circle key={i + '-' + r} cx={-372 + i * 95} cy={-90 - r * 85} r={5} fill="#3A3E46" />))}
    <path d="M -300 -420 L 0 -520 L 300 -420 Z" fill={col} stroke={OUT} strokeWidth={SW} />
    {door < 0.5 ? <g><rect x={-90} y={-230} width={180} height={230} fill="#3A3E46" stroke={OUT} strokeWidth={SW} /><rect x={-110} y={-140} width={220} height={22} fill="#24282E" stroke={OUT} strokeWidth={4} /><rect x={-20} y={-150} width={40} height={42} rx={6} fill="#8A6A3A" stroke={OUT} strokeWidth={4} /></g>
      : <g><rect x={-90} y={-230} width={180} height={230} fill="#1A1410" /><g transform={`translate(0,0) rotate(${-80 * Math.min(1, (door - 0.5) * 2)},0,0)`}><rect x={-90} y={-230} width={180} height={230} fill="#3A3E46" stroke={OUT} strokeWidth={SW} transform="translate(0,230) scale(1,-1) translate(0,-0)" /></g></g>}
    {heat > 0.3 && <rect x={-380} y={-420} width={760} height={420} fill="#FF6A1C" opacity={(heat - 0.3) * 0.35} />}
  </g>;
};
export const Woodpile: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({length: 14}).map((_, i) => { const r = Math.floor(i / 5); const c = i % 5; return <g key={i} transform={`translate(${-160 + c * 75 + r * 36},${-20 - r * 34})`}><rect x={-40} y={-16} width={80} height={32} rx={14} fill="#8A5A30" stroke={OUT} strokeWidth={4} /><circle cx={38} cy={0} r={14} fill="#C9A06A" stroke={OUT} strokeWidth={3} /></g>; })}</g>
);
// языки пламени (полоса огня)
export const Flames: React.FC<{x: number; y: number; w?: number; h?: number; k?: number}> = ({x, y, w = 1200, h = 220, k = 1}) => {
  const f = useCurrentFrame(); if (k <= 0) return null;
  return <g transform={`translate(${x},${y})`} opacity={Math.min(1, k)}>{Array.from({length: Math.round(w / 60)}).map((_, i) => { const xx = -w / 2 + i * 60 + rnd(i) * 20; const hh = h * (0.6 + 0.4 * Math.sin(f * 0.35 + i * 1.7)) * k;
    return <g key={i}><path d={`M ${xx - 34} 0 Q ${xx - 40} ${-hh * 0.5} ${xx} ${-hh} Q ${xx + 40} ${-hh * 0.5} ${xx + 34} 0 Z`} fill={C.fire} stroke="#C0392B" strokeWidth={3} /><path d={`M ${xx - 16} 0 Q ${xx - 18} ${-hh * 0.35} ${xx} ${-hh * 0.6} Q ${xx + 18} ${-hh * 0.35} ${xx + 16} 0 Z`} fill={C.gold} /></g>; })}
    {Array.from({length: 6}).map((_, i) => { const t = ((f + i * 12) % 60) / 60; return <circle key={'s' + i} cx={-w / 2 + rnd(i + 9) * w} cy={-h - t * 300} r={40 + t * 80} fill="#2A2420" opacity={0.5 * (1 - t)} />; })}</g>;
};
export const Steam: React.FC<{x: number; y: number; w?: number; k?: number}> = ({x, y, w = 900, k = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y})`} opacity={k}>{Array.from({length: 14}).map((_, i) => { const t = ((f * 0.8 + i * 9) % 70) / 70; return <circle key={i} cx={(rnd(i) - 0.5) * w + Math.sin(t * 5 + i) * 30} cy={-t * 420} r={50 + t * 110} fill="#F2F2F2" opacity={0.75 * (1 - t)} />; })}</g>;
};
// буря: косые линии дождя, град, порывы
export const Storm: React.FC<{k?: number; hail?: boolean}> = ({k = 1, hail = true}) => {
  const f = useCurrentFrame();
  return <g opacity={k}><rect x={-700} y={-300} width={3300} height={1700} fill="#1A1E2E" opacity={0.35} />
    {Array.from({length: 90}).map((_, i) => { const x = ((rnd(i) * 3000 + f * 22) % 3000) - 600; const y = ((rnd(i + 3) * 1600 + f * 48) % 1600) - 300; return <line key={i} x1={x} y1={y} x2={x - 26} y2={y + 70} stroke="#BFD4E6" strokeWidth={3} opacity={0.7} />; })}
    {hail && Array.from({length: 30}).map((_, i) => { const x = ((rnd(i + 50) * 3000 + f * 14) % 3000) - 600; const y = ((rnd(i + 80) * 1600 + f * 36) % 1600) - 300; return <circle key={'h' + i} cx={x} cy={y} r={7} fill="#F2F6FB" stroke={OUT} strokeWidth={2} />; })}</g>;
};
// узкий проход к свету (вид снизу вверх)
export const LightHole: React.FC<{x: number; y: number; r?: number; k?: number}> = ({x, y, r = 120, k = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y})`}><circle r={r * 3.5 * k} fill="#FFE8A3" opacity={0.15} /><circle r={r * 2 * k} fill="#FFE8A3" opacity={0.3} />
    <ellipse rx={r * k} ry={r * 0.6 * k} fill="#FFF8DC" stroke="#3A3350" strokeWidth={14} />{Array.from({length: 10}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.63 + f * 0.01) * r * 4} y2={Math.sin(i * 0.63 + f * 0.01) * r * 4} stroke="#FFE8A3" strokeWidth={10} opacity={0.18} />)}</g>;
};
export const Ropes: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{[-60, -20, 20].map((yy) => <path key={yy} d={`M -70 ${yy} q 70 18 140 0`} stroke="#B89A6A" strokeWidth={9} fill="none" />)}</g>
);
