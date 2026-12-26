// ep21 ортақ: кейіпкерлер, 3D сахна, қол заттары, ұсақ реквизит
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
export * from './cast21';
export * from './sets21';
export {Ride20} from '../lib/s2/ride';
export {Horse20} from '../lib/s2/horse';
export {Yurt20, Tu20, Dust20} from '../lib/s2/world';
export {Map20} from '../lib/s2/map';
export {army3, TopArmy, TopRider, AerialField, SilRider, side3, coat3} from '../lib/s3/army';
export {Folk} from '../ep14/kosh14';
export {Staff} from '../ep18/sets18';
export {Whip} from '../ep15/shotsA';
export {Dagger} from '../ep14/props14';
export {Bow} from '../ep15/sets15';
export {Spade} from '../ep20/common20';
export {YurtIn20, Throne, Kitab20, KarizAul} from '../ep20/sets20';
export {Banner} from '../ep19/sets19';
export {Grade} from '../ep19/sets19';
import type {O3} from './sets21';
// төбеден киіз үй: дөңгелек күмбез, уықтар, шаңырақ, есік
export const TopYurt: React.FC<{x: number; y: number; r?: number; felt?: string; band?: string; orda?: boolean; smoke?: boolean; a?: number}> = ({x, y, r = 60, felt = '#ECE4D2', band = '#B8302A', orda, smoke, a = 0}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${a})`}><circle cx={r * 0.25} cy={r * 0.18} r={r * 1.02} fill="#000" opacity={0.25} />
    <circle r={r} fill={felt} stroke="#5A4A3A" strokeWidth={2} /><circle r={r * 0.97} fill="none" stroke={band} strokeWidth={r * 0.1} opacity={0.8} />
    {Array.from({length: 16}).map((_, i) => { const t = (i / 16) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(t) * r * 0.2} ${Math.sin(t) * r * 0.2} L ${Math.cos(t) * r * 0.9} ${Math.sin(t) * r * 0.9}`} stroke={darken(felt, 0.2)} strokeWidth={1.2} />; })}
    <path d={`M ${-r * 0.2} ${-r * 0.2} A ${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.8} ${r * 0.4}`} stroke="#000" strokeWidth={r * 0.5} opacity={0.08} fill="none" />
    <circle r={r * 0.2} fill="#6A4A2A" stroke="#2A1A10" strokeWidth={2} /><path d={`M ${-r * 0.2} 0 L ${r * 0.2} 0 M 0 ${-r * 0.2} L 0 ${r * 0.2}`} stroke="#2A1A10" strokeWidth={2} />
    <rect x={r * 0.92} y={-r * 0.14} width={r * 0.16} height={r * 0.28} fill="#B83A26" />
    {orda && <circle r={r * 0.6} fill="none" stroke="#D9AE4A" strokeWidth={r * 0.06} />}
    {smoke && [0, 1, 2, 3].map((i) => { const k = (f * 0.012 + i / 4) % 1; return <circle key={i} cx={k * 120} cy={-k * 60} r={r * 0.2 + k * r * 0.7} fill="#E8E4DC" opacity={(1 - k) * 0.35} />; })}
  </g>; };
// төбеден жылқы үйірі (жайылып жүр)
export const TopHerd: React.FC<{x: number; y: number; n: number; R: number; seed?: number; dir?: number}> = ({x, y, n, R, seed = 1, dir}) => { const d0 = dir ?? rnd(seed) * 360;
  return <g>{Array.from({length: n}).map((_, i) => { const C = ['#7A4A2A', '#221A16', '#E4E0D8', '#8E9294', '#A0522D', '#C8A46A', '#5A3A26', '#D8B060'][Math.floor(rnd(seed + i) * 8)]; const ang = d0 + (rnd(i + seed * 2) - 0.5) * 70; const gz = rnd(i * 3 + seed) > 0.4;
    return <g key={i} transform={`translate(${x + (rnd(seed + i * 3) - 0.5) * 2 * R},${y + (rnd(seed + i * 5) - 0.5) * 1.4 * R}) rotate(${ang}) scale(1.5)`}>
      <ellipse cx={8} cy={6} rx={36} ry={14} fill="#000" opacity={0.25} />
      <g stroke={darken(C, 0.4)} strokeWidth={4} strokeLinecap="round"><path d="M -20 -10 l -2 -4 M 18 -10 l 2 -4 M -20 10 l -2 4 M 18 10 l 2 4" /></g>
      <path d="M -32 0 Q -32 -12 -18 -13 Q 0 -15 14 -12 Q 24 -10 26 -5 L 36 -4 Q 46 -5 50 -2 Q 54 0 50 2 Q 46 5 36 4 L 26 5 Q 24 10 14 12 Q 0 15 -18 13 Q -32 12 -32 0 Z" fill={C} stroke="#1E140E" strokeWidth={1.3} transform={gz ? 'rotate(0)' : undefined} />
      <path d="M 16 0 L 40 0" stroke="#16100C" strokeWidth={3} /><path d="M -32 0 Q -42 3 -50 6" stroke="#16100C" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}</g>; };
// кәріз құдығы (3D): үйілген топырақ, ортасында ағаш шеңбер
export const Shaft3d = (X: number, Z: number, sc = 1): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k * sc})`}><path d="M -160 0 Q -100 -70 0 -76 Q 100 -70 160 0 Z" fill="#A88A5A" stroke="#5A4A2A" strokeWidth={3} />
  <ellipse cx={0} cy={-62} rx={56} ry={56 * Math.max(0.2, p.fo)} fill="#2A1A10" stroke="#6A4A2A" strokeWidth={8} /><path d="M -70 -60 L -70 -170 L 70 -170 L 70 -60" stroke="#6A4A2A" strokeWidth={9} fill="none" /><circle cx={0} cy={-170} r={14} fill="#5A3A1E" /></g>});
// жебе бұршағы (атылған жебелер)
export const Volley: React.FC<{x0: number; y0: number; x1: number; y1: number; n?: number; k: number; h?: number}> = ({x0, y0, x1, y1, n = 30, k, h = 300}) => <g>{Array.from({length: n}).map((_, i) => { const t = Math.max(0, Math.min(1, k * 1.3 - rnd(i) * 0.3)); if (t <= 0 || t >= 1) return null;
  const sx = x0 + (rnd(i + 3) - 0.5) * 300, sy = y0 + (rnd(i + 5) - 0.5) * 80, ex = x1 + (rnd(i + 7) - 0.5) * 400, ey = y1 + (rnd(i + 9) - 0.5) * 100; const X = sx + (ex - sx) * t, Y = sy + (ey - sy) * t - Math.sin(t * Math.PI) * h; const dY = (ey - sy) - Math.cos(t * Math.PI) * Math.PI * h, dX = ex - sx; const a = Math.atan2(dY, dX) * 180 / Math.PI;
  return <g key={i} transform={`translate(${X},${Y}) rotate(${a})`}><path d="M -40 0 L 30 0" stroke="#3A2A1A" strokeWidth={3} /><path d="M 30 -4 L 42 0 L 30 4 Z" fill="#8A9098" /><path d="M -40 0 l -8 -6 M -40 0 l -8 6" stroke="#E8E0D0" strokeWidth={2} /></g>; })}</g>;
// хат: орам, балауыз мөр (жолда қалған)
export const Letter: React.FC<{x: number; y: number; s?: number; r?: number; open?: number}> = ({x, y, s = 1, r = 0, open = 0.6}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-140} y={-90 * open - 10} width={280} height={180 * open + 20} fill="#EADCB6" stroke="#8A6A44" strokeWidth={3} />
  {Array.from({length: Math.floor(6 * open)}).map((_, i) => <path key={i} d={`M -110 ${-70 * open + i * 26} L ${100 - (i % 3) * 30} ${-70 * open + i * 26}`} stroke="#3A2414" strokeWidth={2.4} strokeDasharray="14 5 6 5" opacity={0.7} />)}
  <rect x={-150} y={-90 * open - 26} width={300} height={22} rx={11} fill="#D8C49A" stroke="#8A6A44" strokeWidth={3} /><rect x={-150} y={90 * open + 4} width={300} height={22} rx={11} fill="#D8C49A" stroke="#8A6A44" strokeWidth={3} />
  <circle cx={0} cy={90 * open + 30} r={26} fill="#9A1A1A" stroke="#5A0A0A" strokeWidth={3} /><path d="M -10 90 l 20 0" transform={`translate(0,${90 * open - 60})`} stroke="#5A0A0A" strokeWidth={3} /><path d="M -12 0 L 12 0 M 0 -12 L 0 12" transform={`translate(0,${90 * open + 30})`} stroke="#E8B0A0" strokeWidth={2} /></g>;
// төсек: көрпе, жастық (жатқан қарт үшін)
export const Bed: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; empty?: boolean}> = ({x, y, s = 1, children, empty}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -420 0 L 420 0 L 400 -60 L -400 -60 Z" fill="#E8DCC4" stroke="#8A7A5A" strokeWidth={3} /><path d="M -400 -40 L 400 -40" stroke="#B82A2A" strokeWidth={6} />
  <path d="M -400 -60 Q -400 -150 -320 -160 L -230 -160 Q -200 -100 -210 -60 Z" fill="#B84A2A" stroke="#4A1A0A" strokeWidth={3} /><path d="M -380 -110 q 40 -20 140 -20" stroke="#F2C860" strokeWidth={4} fill="none" />
  {children}
  {!empty && <path d="M -170 -60 Q -170 -160 -60 -170 L 380 -150 Q 420 -100 400 -60 Z" fill="#2A4A6A" stroke="#0E1A2A" strokeWidth={3} />}{!empty && <path d="M -140 -100 Q 100 -130 380 -110" stroke="#F2C860" strokeWidth={5} fill="none" strokeDasharray="20 10" />}
</g>;
// шырақ (майшам): жанып тұр / сөніп барады
export const Lamp: React.FC<{x: number; y: number; s?: number; k?: number; id: string}> = ({x, y, s = 1, k = 1, id}) => { const f = useCurrentFrame(); const fl = (1 + Math.sin(f * 0.7) * 0.06 + Math.sin(f * 1.9) * 0.04) * k;
  return <g transform={`translate(${x},${y}) scale(${s})`}><defs><radialGradient id={`${id}lg`}><stop offset="0" stopColor="#FFC870" stopOpacity={0.75} /><stop offset="0.4" stopColor="#FFA040" stopOpacity={0.25} /><stop offset="1" stopColor="#FF9030" stopOpacity={0} /></radialGradient></defs>
    {k > 0 && <circle r={560 * fl} cy={-60} fill={`url(#${id}lg)`} />}
    <path d="M -34 0 Q -44 -46 0 -52 Q 44 -46 34 0 Z" fill="#B8863A" stroke="#4A2A10" strokeWidth={3} /><path d="M 30 -30 Q 70 -40 66 -10" stroke="#B8863A" strokeWidth={8} fill="none" />
    {k > 0.02 && <path d={`M 0 -52 Q ${-10 * fl} -84 0 ${-108 * fl - 4} Q ${10 * fl} -84 0 -52 Z`} fill="#FFD070" />}{k > 0.02 && <path d={`M 0 -56 Q -4 -70 0 ${-80 * fl} Q 4 -70 0 -56 Z`} fill="#FFF4D0" />}
    {k <= 0.02 && [0, 1, 2].map((i) => { const t = (f * 0.015 + i / 3) % 1; return <path key={i} d={`M ${Math.sin(t * 8) * 10} ${-56 - t * 200} q 10 -20 0 -40`} stroke="#C8C4BC" strokeWidth={4} fill="none" opacity={(1 - t) * 0.5} />; })}
  </g>; };
