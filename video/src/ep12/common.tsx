// ep12 ортақ: атқа міну, үй-жай, эффекттер
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Steppe, Yurt, Pen} from '../lib/ayaz/scenery';
import {Sheep} from '../lib/ayaz/animals';
export {BigHand, BigPalm, TOR, TOR_D, JIREN, JIREN_D, Vig, Aul, Crowd} from './board';

// атқа отырғызу: ер үстіне (табан үзеңгіде). Ат (x,y,s,facing) → салт атты қуыршақтың орны
export const R = (x: number, y: number, s: number, facing: 1 | -1 = 1) => ({x: x - 8 * s * facing, y: y - 152 * s, s: s * 0.98, facing, pose: 'ride' as const});
// жүріс жылдамдығы (px/кадр): адам аяғы сырғымайды
export const WALK = (s: number) => 7.6 * s;
export const HWALK = (s: number) => 2.9 * s;

// Аяздың лашығы: жамаулы шағын киіз үй, қора, қойлар
export const AyazHome: React.FC<{t?: 'evening' | 'dawn' | 'day'; children?: React.ReactNode; sheep?: boolean; sun?: [number, number]}> = ({t = 'evening', children, sheep = true, sun}) =>
  <Steppe t={t} sun={sun ?? (t === 'dawn' ? [300, 560] : [1600, 500])}>
    <Yurt x={1480} y={770} s={1.0} felt="#B8AC92" patched small smoke />
    <Pen x={800} y={820} w={420} s={0.9} />
    {sheep && [880, 1000, 1110, 950].map((x, i) => <Sheep key={i} x={x} y={830 + (i === 3 ? 18 : 0)} s={0.6} name={'h' + i} graze={i % 2} c={i === 2 ? '#B89A72' : '#E2D6BE'} />)}
    {children}
  </Steppe>;

// Аяздың ақ ордасы (бас би болған соң), сырты
export const WhiteOrda: React.FC<{children?: React.ReactNode; t?: 'dawn' | 'day'; doorOpen?: number}> = ({children, t = 'day', doorOpen = 0}) =>
  <Steppe t={t} sun={[1600, 420]}>
    <Yurt x={300} y={690} s={0.6} band="#3A5A7A" /><Yurt x={1720} y={680} s={0.55} />
    <Yurt x={980} y={800} s={1.9} felt="#F6F2E8" band="#1F2E5A" door="#C9A24A" doorOpen={doorOpen} />
    {children}
  </Steppe>;

// терлеу (тамшы), ұялу (қызару)
export const Sweat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame(); const t = (f % 40) / 40;
  return <g transform={`translate(${x},${y + t * 40 * s}) scale(${s})`} opacity={1 - t}><path d="M 0 -14 Q 9 0 0 8 Q -9 0 0 -14 Z" fill="#CFEFFF" stroke="#2A1D16" strokeWidth={2} /></g>; };
export const Flush: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => <g opacity={0.45 * k}><ellipse cx={x} cy={y} rx={18 * s} ry={10 * s} fill="#E0302A" /></g>;
// тиын сылдыры (дыбыс толқыны)
export const Jingle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2].map((i) => { const t = ((f * 0.06 + i / 3) % 1); return <path key={i} d={`M ${-10 - t * 40} ${-14 - t * 20} q ${-12 - t * 10} ${14 + t * 10} 0 ${28 + t * 20}`} stroke="#FFF0C0" strokeWidth={4} fill="none" opacity={1 - t} strokeLinecap="round" />; })}</g>; };
// таңба жоқ: аттың санына жарық дақ
export const Glow: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 120}) => { const f = useCurrentFrame(); return <circle cx={x} cy={y} r={r * (0.9 + Math.sin(f * 0.15) * 0.05)} fill="none" stroke="#FFF0C0" strokeWidth={5} strokeDasharray="14 10" opacity={0.8} />; };
