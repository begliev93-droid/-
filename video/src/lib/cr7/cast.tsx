// Футбол фильмі (CR7): адамдар-қуыршақтар. Логотип/бренд ЖОҚ — тек түс пен нөмір.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../theme';
import {hash} from '../util';
import {useMouth} from '../ctx';

export type FAge = 'kid' | 'teen' | 'adult';
export type FPose = 'stand' | 'run' | 'walk' | 'dribble' | 'kick' | 'stance' | 'siu' | 'fall' | 'lie' | 'cry' | 'sit' | 'kneel' | 'wave' | 'clap' | 'armsUp' | 'point' | 'hug' | 'lift' | 'think' | 'hands' | 'hold' | 'limp' | 'shout' | 'header' | 'shrug';
export type FExpr = 'neutral' | 'happy' | 'sad' | 'angry' | 'shock' | 'determined' | 'smile' | 'tired' | 'focus';
export type Hair = 'curly' | 'gel' | 'buzz' | 'white' | 'long' | 'bun' | 'bald' | 'side' | 'cap';
export type Outfit = {top: string; top2?: string; bottom: string; socks?: string; shoes?: string; num?: string | number; stripes?: 'none' | 'v' | 'h' | 'sash'; kit?: boolean; coat?: string; apron?: string; skirt?: boolean; sleeves?: 'short' | 'long'; numColor?: string};
export type HandItem = 'magnifier' | 'notebook' | 'bucket' | 'cookie' | 'cane' | 'megaphone' | 'bag' | 'phone' | 'star' | 'sapling' | 'bracelet' | 'magnet' | 'wallet' | 'money' | 'leaf' | 'ring' | 'apple' | 'whistle' | 'pencil' | 'teacup';
export type FProps = {ua?: number; el?: number; uaB?: number; elB?: number; talk?: boolean; hat?: 'beanie' | 'santa' | 'fedora' | 'ushanka' | 'takiya' | 'kerchief' | 'police'; glasses?: 'on' | 'up'; handColor?: string; hatColor?: string; scarf?: string; item?: HandItem; noBall?: boolean; x: number; y: number; s?: number; facing?: 1 | -1; age?: FAge; skin?: string; hair?: Hair; hairColor?: string; beard?: 'none' | 'stubble' | 'full' | 'mustache' | 'long'; braces?: boolean; outfit: Outfit; pose?: FPose; expr?: FExpr; k?: number; ball?: boolean; armband?: boolean; tears?: boolean; sweat?: boolean; name?: string; rot?: number; bandage?: boolean; look?: number; chew?: boolean; spin?: number};

const DIM: Record<FAge, {hr: number; torso: number; leg: number; arm: number; w: number; limb: number}> = {
  kid: {hr: 64, torso: 92, leg: 84, arm: 76, w: 84, limb: 22},
  teen: {hr: 56, torso: 122, leg: 124, arm: 102, w: 96, limb: 24},
  adult: {hr: 56, torso: 138, leg: 136, arm: 112, w: 116, limb: 27},
};
const SW = 6;
const rad = (a: number) => (a * Math.PI) / 180;
const end = (x: number, y: number, a: number, L: number): [number, number] => [x + Math.sin(rad(a)) * L, y + Math.cos(rad(a)) * L];
const Cap: React.FC<{p: [number, number, number, number]; w: number; c: string}> = ({p: [x1, y1, x2, y2], w, c}) => <g><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" /><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" /></g>;

// углы: 0 = вниз, + = вперёд. th — бедро, kn — колено (сгиб назад +), ua — плечо, el — локоть
type Ang = {thF: number; knF: number; thB: number; knB: number; uaF: number; elF: number; uaB: number; elB: number; tilt: number; bob: number; drop: number; lieRot: number};
function angles(pose: FPose, t: number, k: number, h: number): Ang {
  const idle = Math.sin(t * 0.07 + h * 9) * 3;
  const a: Ang = {thF: 4, knF: 0, thB: -4, knB: 0, uaF: 10 + idle, elF: 10, uaB: -10 - idle, elB: -10, tilt: 0, bob: 0, drop: 0, lieRot: 0};
  const cyc = (sp: number, A: number) => Math.sin(t * sp + h * 6) * A;
  switch (pose) {
    case 'walk': { const s = cyc(0.22, 1); Object.assign(a, {thF: s * 24, thB: -s * 24, knF: Math.max(0, -s) * 20, knB: Math.max(0, s) * 20, uaF: -s * 22, uaB: s * 22, elF: 20, elB: 20, bob: -Math.abs(s) * 4}); break; }
    case 'run': case 'dribble': { const s = cyc(pose === 'run' ? 0.42 : 0.32, 1); Object.assign(a, {thF: s * 50 + 10, thB: -s * 50 + 10, knF: 30 + Math.max(0, -s) * 70, knB: 30 + Math.max(0, s) * 70, uaF: -s * 55, uaB: s * 55, elF: 80, elB: 80, tilt: 14, bob: -Math.abs(Math.cos(t * 0.42 + h * 6)) * 10}); break; }
    case 'kick': { const w = k < 0.5 ? -60 * (k / 0.5) : -60 + 160 * Math.min(1, (k - 0.5) / 0.25); Object.assign(a, {thF: w, knF: k < 0.5 ? 60 * (k / 0.5) : Math.max(0, 60 - 120 * (k - 0.5)), thB: -6, knB: 10, uaF: -40, elF: 20, uaB: 70, elB: 10, tilt: k > 0.5 ? -10 : 8}); break; }
    case 'stance': Object.assign(a, {thF: 22, thB: -22, uaF: 12, uaB: -12, elF: -10, elB: 10, tilt: -3}); break;
    case 'siu': { if (k < 0.6) { const j = Math.sin((k / 0.6) * Math.PI); Object.assign(a, {thF: 20, thB: -20, knF: 40, knB: 40, uaF: 60, uaB: -60, elF: 0, elB: 0, bob: -j * 160}); } else Object.assign(a, {thF: 34, thB: -34, uaF: 150, uaB: -150, elF: 0, elB: 0, tilt: -6, bob: 0}); break; }
    case 'fall': Object.assign(a, {thF: 60, thB: -20, knF: 40, uaF: 160, uaB: -140, tilt: -30, lieRot: -35}); break;
    case 'lie': Object.assign(a, {thF: 10, thB: -10, uaF: 150, uaB: -150, lieRot: -90}); break;
    case 'cry': Object.assign(a, {thF: 85, knF: 100, thB: 80, knB: 95, uaF: 30, elF: 140, uaB: 26, elB: 140, tilt: 18, drop: 1, bob: Math.sin(t * 0.5) * 2}); break;
    case 'sit': Object.assign(a, {thF: 88, knF: 90, thB: 84, knB: 88, uaF: 25, elF: 30, uaB: 20, elB: 30, drop: 1}); break;
    case 'kneel': Object.assign(a, {thF: 90, knF: 90, thB: -10, knB: 100, uaF: 10, uaB: -10, tilt: 10, drop: 0.55}); break;
    case 'wave': Object.assign(a, {uaF: 150 + cyc(0.35, 18), elF: 20}); break;
    case 'clap': { const c = Math.abs(Math.sin(t * 0.5 + h)); Object.assign(a, {uaF: 70, elF: 50 + c * 20, uaB: 70, elB: 50 + c * 20}); break; }
    case 'armsUp': Object.assign(a, {uaF: 160 + cyc(0.3, 8), uaB: -160 + cyc(0.3, 8), elF: 0, elB: 0}); break;
    case 'point': Object.assign(a, {uaF: 95, elF: 0}); break;
    case 'hug': Object.assign(a, {uaF: 80, elF: 60, uaB: 75, elB: 60}); break;
    case 'lift': Object.assign(a, {uaF: 172, elF: -12, uaB: -172, elB: 12, bob: cyc(0.15, 3)}); break;
    case 'think': Object.assign(a, {uaF: 35, elF: 125}); break;
    case 'hands': Object.assign(a, {uaF: 40, elF: 130, uaB: 30, elB: 130, tilt: 8}); break; // руки к лицу
    case 'hold': Object.assign(a, {uaF: 60, elF: 50, uaB: 55, elB: 50}); break;
    case 'limp': { const s = cyc(0.18, 1); Object.assign(a, {thF: s * 16, thB: -s * 10, knB: 5, uaF: 30, elF: 30, tilt: 10 + s * 5, bob: -Math.max(0, s) * 8}); break; }
    case 'shout': Object.assign(a, {uaF: 120 + cyc(0.4, 25), elF: 30, uaB: -30, tilt: 6}); break;
    case 'shrug': Object.assign(a, {uaF: 40, elF: 90, uaB: -40, elB: -90}); break;
    case 'header': Object.assign(a, {thF: 30, thB: -40, knB: 60, uaF: 80, uaB: -70, tilt: -16, bob: -120}); break;
  }
  return a;
}

const Hairdo: React.FC<{hair: Hair; c: string; r: number}> = ({hair, c, r}) => {
  const st = {fill: c, stroke: OUT, strokeWidth: SW, strokeLinejoin: 'round' as const};
  switch (hair) {
    case 'curly': return <g>{[-0.75, -0.4, 0, 0.4, 0.75, -0.95, 0.95].map((q, i) => <circle key={i} cx={q * r * 0.85} cy={-r * (0.78 - Math.abs(q) * 0.25) + (i > 4 ? r * 0.25 : 0)} r={r * 0.36} {...st} />)}</g>;
    case 'gel': return <path d={`M ${-r * 0.98} ${-r * 0.1} Q ${-r * 1.05} ${-r * 1.05} ${-r * 0.1} ${-r * 1.12} Q ${r * 0.8} ${-r * 1.25} ${r * 1.05} ${-r * 0.55} L ${r * 0.98} ${-r * 0.25} Q ${r * 0.3} ${-r * 0.75} ${-r * 0.7} ${-r * 0.55} Z`} {...st} />;
    case 'side': return <path d={`M ${-r * 0.98} ${-r * 0.05} Q ${-r * 1.0} ${-r * 1.0} ${0} ${-r * 1.05} Q ${r * 1.0} ${-r * 1.05} ${r * 0.98} ${-r * 0.2} Q ${r * 0.2} ${-r * 0.7} ${-r * 0.5} ${-r * 0.45} Z`} {...st} />;
    case 'buzz': return <path d={`M ${-r * 0.97} ${-r * 0.15} A ${r} ${r} 0 0 1 ${r * 0.97} ${-r * 0.15} Q 0 ${-r * 0.55} ${-r * 0.97} ${-r * 0.15} Z`} {...st} />;
    case 'white': return <path d={`M ${-r * 1.0} ${-r * 0.05} Q ${-r * 0.95} ${-r * 0.95} ${-r * 0.1} ${-r * 1.02} Q ${r * 0.9} ${-r * 1.0} ${r * 1.0} ${-r * 0.1} Q ${r * 0.6} ${-r * 0.6} ${0} ${-r * 0.62} Q ${-r * 0.6} ${-r * 0.6} ${-r * 1.0} ${-r * 0.05} Z`} {...st} />;
    case 'long': return <path d={`M ${-r * 1.05} ${r * 0.6} Q ${-r * 1.25} ${-r * 1.1} 0 ${-r * 1.12} Q ${r * 1.25} ${-r * 1.1} ${r * 1.05} ${r * 0.6} L ${r * 0.8} ${r * 0.1} Q ${r * 0.6} ${-r * 0.6} 0 ${-r * 0.62} Q ${-r * 0.6} ${-r * 0.6} ${-r * 0.8} ${r * 0.1} Z`} {...st} />;
    case 'bun': return <g><circle cx={0} cy={-r * 1.12} r={r * 0.38} {...st} /><path d={`M ${-r * 0.98} ${-r * 0.05} Q ${-r} ${-r * 1.02} 0 ${-r * 1.04} Q ${r} ${-r * 1.02} ${r * 0.98} ${-r * 0.05} Q 0 ${-r * 0.6} ${-r * 0.98} ${-r * 0.05} Z`} {...st} /></g>;
    case 'cap': return <g><path d={`M ${-r * 0.98} ${-r * 0.2} A ${r} ${r} 0 0 1 ${r * 0.98} ${-r * 0.2} Z`} {...st} /><path d={`M ${r * 0.5} ${-r * 0.25} L ${r * 1.5} ${-r * 0.15} L ${r * 0.9} ${-r * 0.05} Z`} {...st} /></g>;
    default: return null;
  }
};

const Hat: React.FC<{kind: NonNullable<FProps['hat']>; c: string; r: number}> = ({kind, c, r}) => {
  const st = {stroke: OUT, strokeWidth: SW, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 'beanie': return <g><path d={`M ${-r * 1.0} ${-r * 0.3} Q ${-r * 1.0} ${-r * 1.25} 0 ${-r * 1.25} Q ${r * 1.0} ${-r * 1.25} ${r * 1.0} ${-r * 0.3} Z`} fill={c} {...st} /><rect x={-r * 1.05} y={-r * 0.5} width={r * 2.1} height={r * 0.3} rx={r * 0.12} fill={c} {...st} /><circle cx={0} cy={-r * 1.3} r={r * 0.24} fill="#FFFFFF" {...st} /></g>;
    case 'santa': return <g><path d={`M ${-r * 0.95} ${-r * 0.45} Q ${-r * 0.4} ${-r * 1.9} ${r * 0.9} ${-r * 1.3} Q ${r * 0.6} ${-r * 0.9} ${r * 0.95} ${-r * 0.45} Z`} fill={c} {...st} /><rect x={-r * 1.08} y={-r * 0.62} width={r * 2.16} height={r * 0.34} rx={r * 0.17} fill="#FFFFFF" {...st} /><circle cx={r * 0.95} cy={-r * 1.28} r={r * 0.24} fill="#FFFFFF" {...st} /></g>;
    case 'fedora': return <g><ellipse cx={0} cy={-r * 0.55} rx={r * 1.35} ry={r * 0.2} fill={c} {...st} /><path d={`M ${-r * 0.75} ${-r * 0.6} L ${-r * 0.65} ${-r * 1.3} Q 0 ${-r * 1.05} ${r * 0.65} ${-r * 1.3} L ${r * 0.75} ${-r * 0.6} Z`} fill={c} {...st} /><rect x={-r * 0.74} y={-r * 0.82} width={r * 1.48} height={r * 0.16} fill="#3A2A1A" /></g>;
    case 'ushanka': return <g>{[-1, 1].map((sd) => <path key={sd} d={`M ${sd * r * 0.75} ${-r * 0.3} L ${sd * r * 1.15} ${-r * 0.2} L ${sd * r * 1.1} ${r * 0.55} L ${sd * r * 0.8} ${r * 0.5} Z`} fill={c} {...st} />)}<path d={`M ${-r * 1.0} ${-r * 0.35} Q ${-r * 1.0} ${-r * 1.3} 0 ${-r * 1.3} Q ${r * 1.0} ${-r * 1.3} ${r * 1.0} ${-r * 0.35} Z`} fill={c} {...st} /><rect x={-r * 1.1} y={-r * 0.62} width={r * 2.2} height={r * 0.36} rx={r * 0.15} fill="#E8DCC8" {...st} /></g>;
    case 'takiya': return <g><path d={`M ${-r * 0.85} ${-r * 0.55} Q ${-r * 0.8} ${-r * 1.12} 0 ${-r * 1.12} Q ${r * 0.8} ${-r * 1.12} ${r * 0.85} ${-r * 0.55} Z`} fill={c} {...st} /><path d={`M ${-r * 0.5} ${-r * 0.8} q ${r * 0.25} ${-r * 0.2} ${r * 0.5} 0 t ${r * 0.5} 0`} stroke="#F2C14E" strokeWidth={4} fill="none" /></g>;
    case 'kerchief': return <g><path d={`M ${-r * 1.08} ${r * 0.1} Q ${-r * 1.15} ${-r * 1.2} 0 ${-r * 1.2} Q ${r * 1.15} ${-r * 1.2} ${r * 1.08} ${r * 0.1} L ${r * 0.9} ${-r * 0.35} Q 0 ${-r * 0.75} ${-r * 0.9} ${-r * 0.35} Z`} fill={c} {...st} /><path d={`M ${-r * 1.05} ${r * 0.05} L ${-r * 0.7} ${r * 1.05} L ${-r * 0.4} ${r * 0.55} Z`} fill={c} {...st} />{[[-0.5, -0.85], [0.1, -0.95], [0.6, -0.7]].map(([a, b], i) => <circle key={i} cx={r * a} cy={r * b} r={r * 0.07} fill="#FFFFFF" opacity={0.8} />)}</g>;
    case 'police': return <g><path d={`M ${-r * 0.95} ${-r * 0.55} L ${-r * 1.05} ${-r * 1.15} Q 0 ${-r * 1.45} ${r * 1.05} ${-r * 1.15} L ${r * 0.95} ${-r * 0.55} Z`} fill={c} {...st} /><path d={`M ${-r * 0.95} ${-r * 0.55} Q 0 ${-r * 0.35} ${r * 1.2} ${-r * 0.45} L ${r * 0.95} ${-r * 0.62} Z`} fill="#1E1B3A" {...st} /><rect x={-r * 0.96} y={-r * 0.78} width={r * 1.92} height={r * 0.18} fill="#D7262E" /><circle cx={0} cy={-r * 0.98} r={r * 0.13} fill="#F2C14E" stroke={OUT} strokeWidth={3} /></g>;
  }
};
const HandThing: React.FC<{kind: HandItem; x: number; y: number; f: number}> = ({kind, x, y, f}) => {
  const st = {stroke: OUT, strokeWidth: 5, strokeLinejoin: 'round' as const};
  return <g transform={`translate(${x},${y})`}>{(() => { switch (kind) {
    case 'magnifier': return <g><line x1={0} y1={0} x2={30} y2={-40} stroke="#6A4A2A" strokeWidth={12} strokeLinecap="round" /><circle cx={44} cy={-60} r={28} fill="#CFEFFF" fillOpacity={0.6} stroke={OUT} strokeWidth={7} /><path d="M 30 -70 q 8 -8 18 -6" stroke="#FFFFFF" strokeWidth={5} fill="none" /></g>;
    case 'notebook': return <g transform="rotate(-10)"><rect x={-10} y={-56} width={64} height={80} rx={6} fill="#F2E6C8" {...st} /><rect x={-10} y={-56} width={12} height={80} fill="#D7262E" {...st} />{[0, 1, 2, 3].map((i) => <line key={i} x1={8} y1={-36 + i * 15} x2={46} y2={-36 + i * 15} stroke="#8AA0C0" strokeWidth={3} />)}</g>;
    case 'bucket': return <g><path d="M -10 10 Q 20 -40 50 10" stroke={OUT} strokeWidth={5} fill="none" /><path d="M -14 10 L 54 10 L 46 76 L -6 76 Z" fill="#9AA8B8" {...st} /><ellipse cx={20} cy={10} rx={34} ry={8} fill="#7FC8F8" {...st} /></g>;
    case 'cookie': return <g><circle cx={14} cy={-6} r={20} fill="#D9A25A" {...st} />{[[6, -12], [20, -2], [12, 4]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.5} fill="#5A3A1A" />)}</g>;
    case 'cane': return <g><path d="M 0 0 L 4 150" stroke="#6A4A2A" strokeWidth={12} strokeLinecap="round" /><path d="M 0 0 L 4 150" stroke={OUT} strokeWidth={3} fill="none" opacity={0.3} /></g>;
    case 'megaphone': return <g transform="rotate(-15)"><path d="M 0 -10 L 70 -40 L 70 30 L 0 10 Z" fill="#F7F3E8" {...st} /><rect x={-14} y={-12} width={20} height={24} rx={4} fill="#D7262E" {...st} /><ellipse cx={70} cy={-5} rx={10} ry={35} fill="#E8E2D0" {...st} /></g>;
    case 'bag': return <g transform="scale(0.6)"><path d="M -60 -10 Q -90 120 0 140 Q 90 120 60 -10 Q 0 -30 -60 -10 Z" fill="#B5121B" {...st} /><path d="M -40 -10 Q 0 10 40 -10" stroke="#F2C14E" strokeWidth={8} fill="none" /></g>;
    case 'phone': return <g><rect x={-4} y={-50} width={36} height={64} rx={7} fill="#1E1B3A" {...st} /><rect x={2} y={-43} width={24} height={48} rx={3} fill={(f % 40) < 20 ? '#7FC8F8' : '#A8E6FF'} /></g>;
    case 'star': return <path d="M 20 -64 L 30 -40 L 56 -38 L 36 -22 L 42 4 L 20 -10 L -2 4 L 4 -22 L -16 -38 L 10 -40 Z" fill="#FFD23F" {...st} />;
    case 'ring': return <g transform="translate(6,-34)"><circle r={17} fill="none" stroke={OUT} strokeWidth={12} /><circle r={17} fill="none" stroke="#F2C14E" strokeWidth={6} /><path d="M -10 -10 q 6 -6 14 -4" stroke="#FFF6C8" strokeWidth={3} fill="none" /><path d="M 0 -30 l 9 9 l -9 9 l -9 -9 Z" fill="#E8F4FF" stroke={OUT} strokeWidth={3} /><path d="M 18 -38 l 3 8 l 8 3 l -8 3 l -3 8 l -3 -8 l -8 -3 l 8 -3 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={2} /></g>;
    case 'bracelet': return <g><ellipse cx={18} cy={-14} rx={26} ry={16} fill="none" stroke={OUT} strokeWidth={13} /><ellipse cx={18} cy={-14} rx={26} ry={16} fill="none" stroke="#F2C14E" strokeWidth={7} /><path d="M 2 -24 q 6 -4 12 -2" stroke="#FFF6C8" strokeWidth={4} fill="none" /></g>;
    case 'magnet': return <g><path d="M -6 -50 L -6 -6 Q -6 14 14 14 Q 34 14 34 -6 L 34 -50 L 22 -50 L 22 -6 Q 22 2 14 2 Q 6 2 6 -6 L 6 -50 Z" fill="#D7262E" {...st} /><rect x={-6} y={-60} width={12} height={12} fill="#DDE3EA" {...st} /><rect x={22} y={-60} width={12} height={12} fill="#DDE3EA" {...st} /><circle cx={14} cy={-30} r={9} fill="#FFFFFF" stroke={OUT} strokeWidth={3} /></g>;
    case 'wallet': return <g><rect x={-10} y={-34} width={64} height={44} rx={8} fill="#7A4A2A" {...st} /><rect x={-4} y={-44} width={52} height={14} fill="#83D483" {...st} /></g>;
    case 'money': return <g transform="rotate(-12)">{[0, 1, 2].map((i) => <rect key={i} x={-6 + i * 5} y={-40 + i * 5} width={70} height={36} rx={4} fill="#9BD48A" {...st} />)}<circle cx={36} cy={-12} r={8} fill="#5A9A4A" /></g>;
    case 'leaf': return <g transform="translate(4,-50) rotate(15) scale(0.85)"><path d="M 0 -60 L 10 -38 L 26 -44 L 20 -22 L 44 -26 L 32 -10 L 50 0 L 22 6 L 26 20 L 6 12 L 2 30 L -2 30 L -6 12 L -26 20 L -22 6 L -50 0 L -32 -10 L -44 -26 L -20 -22 L -26 -44 L -10 -38 Z" fill="#F2A62B" stroke="#2A1A10" strokeWidth={3} strokeLinejoin="round" /><path d="M 0 30 L 0 -50 M 0 10 L 36 -16 M 0 10 L -36 -16 M 0 -12 L 18 -34 M 0 -12 L -18 -34" stroke="#C26A12" strokeWidth={3} fill="none" /><path d="M 0 30 Q 2 42 -4 52" stroke="#7A4A1A" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
    case 'apple': return <g><circle cx={16} cy={-10} r={22} fill="#D7262E" {...st} /><path d="M 16 -32 L 18 -42" stroke="#5A3A1A" strokeWidth={5} /><path d="M 18 -38 q 12 -10 18 0 q -10 6 -18 0 Z" fill="#2E9459" stroke={OUT} strokeWidth={3} /></g>;
    case 'whistle': return <g><rect x={0} y={-22} width={40} height={22} rx={10} fill="#DDE3EA" {...st} /><rect x={36} y={-18} width={18} height={10} fill="#DDE3EA" {...st} /><circle cx={14} cy={-11} r={5} fill={OUT} /></g>;
    case 'pencil': return <g transform="rotate(-35)"><rect x={-4} y={-70} width={12} height={74} fill="#FFD23F" {...st} /><path d="M -4 4 L 8 4 L 2 18 Z" fill="#F2D9B0" {...st} /></g>;
    case 'teacup': return <g><path d="M -6 -30 L 46 -30 L 40 6 L 0 6 Z" fill="#FFFFFF" {...st} /><path d="M 46 -22 q 14 4 0 18" stroke={OUT} strokeWidth={5} fill="none" /><rect x={-2} y={-30} width={44} height={8} fill="#B5651D" /></g>;
    case 'sapling': return <g><rect x={-6} y={-6} width={44} height={36} rx={4} fill="#8A5A3A" {...st} /><path d="M 16 -6 L 16 -60" stroke="#6A4A2A" strokeWidth={6} /><path d="M 16 -90 L 36 -50 L 26 -50 L 42 -24 L -10 -24 L 6 -50 L -4 -50 Z" fill="#2E8B57" {...st} /></g>;
  } })()}</g>;
};

const Face: React.FC<{r: number; expr: FExpr; blink: boolean; braces?: boolean; beard?: string; look: number; chew?: number; skinD: string; hc: string; tears?: boolean; f: number; talk?: number}> = ({r, expr, blink, braces, beard, look, chew = 0, skinD, hc, tears, f, talk = 0}) => {
  const ey = -r * 0.05, ex = r * 0.36, er = r * 0.2;
  const brow = {neutral: 0, happy: -5, sad: -14, angry: 14, shock: -12, determined: 12, smile: -4, tired: -8, focus: 10}[expr];
  const mouth = (() => { const y = r * 0.48; if (talk > 0.06) return <ellipse cx={0} cy={y + 4} rx={r * 0.2} ry={r * (0.06 + talk * 0.2)} fill="#7A2230" stroke={OUT} strokeWidth={5} />; switch (expr) {
    case 'happy': return <path d={`M ${-r * 0.32} ${y - 6} Q 0 ${y + r * 0.42} ${r * 0.32} ${y - 6} Z`} fill="#7A2230" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
    case 'smile': return <path d={`M ${-r * 0.25} ${y} Q 0 ${y + r * 0.2} ${r * 0.25} ${y}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case 'sad': case 'tired': return <path d={`M ${-r * 0.22} ${y + 10} Q 0 ${y - 8} ${r * 0.22} ${y + 10}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case 'shock': return <ellipse cx={0} cy={y + 6} rx={r * 0.14} ry={r * 0.2} fill="#7A2230" stroke={OUT} strokeWidth={5} />;
    case 'angry': return <path d={`M ${-r * 0.3} ${y + 8} L ${r * 0.3} ${y + 8} L ${r * 0.22} ${y - 4} L ${-r * 0.22} ${y - 4} Z`} fill="#7A2230" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
    default: return <path d={`M ${-r * 0.16} ${y + 2 + chew * 4} Q 0 ${y + 6 + chew * 6} ${r * 0.16} ${y + 2 + chew * 4}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
  } })();
  return <g>
    {beard === 'long' && <path d={`M ${-r * 0.95} ${-r * 0.1} Q ${-r * 1.1} ${r * 1.6} 0 ${r * 2.3} Q ${r * 1.1} ${r * 1.6} ${r * 0.95} ${-r * 0.1} Q ${r * 0.6} ${r * 0.5} 0 ${r * 0.6} Q ${-r * 0.6} ${r * 0.5} ${-r * 0.95} ${-r * 0.1} Z`} fill={hc} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />}
    {beard === 'full' && <path d={`M ${-r * 0.9} ${-r * 0.05} Q ${-r * 0.85} ${r * 1.05} 0 ${r * 1.02} Q ${r * 0.85} ${r * 1.05} ${r * 0.9} ${-r * 0.05} Q ${r * 0.6} ${r * 0.55} 0 ${r * 0.62} Q ${-r * 0.6} ${r * 0.55} ${-r * 0.9} ${-r * 0.05} Z`} fill={hc} stroke={OUT} strokeWidth={5} />}
    {beard === 'stubble' && <path d={`M ${-r * 0.78} ${r * 0.25} Q 0 ${r * 1.1} ${r * 0.78} ${r * 0.25}`} stroke={skinD} strokeWidth={r * 0.22} fill="none" opacity={0.55} strokeLinecap="round" />}
    {beard === 'mustache' && <path d={`M ${-r * 0.3} ${r * 0.38} Q 0 ${r * 0.22} ${r * 0.3} ${r * 0.38} Q 0 ${r * 0.5} ${-r * 0.3} ${r * 0.38} Z`} fill={hc} stroke={OUT} strokeWidth={4} />}
    {[-1, 1].map((sd) => <g key={sd}>{blink ? <path d={`M ${sd * ex - er} ${ey} q ${er} ${er * 0.6} ${er * 2} 0`} stroke={OUT} strokeWidth={5} fill="none" /> : <g><ellipse cx={sd * ex} cy={ey} rx={er} ry={er * (expr === 'shock' ? 1.35 : 1.15)} fill="#FFFFFF" stroke={OUT} strokeWidth={5} /><circle cx={sd * ex + look * er * 0.4} cy={ey + 2} r={er * 0.55} fill={OUT} /><circle cx={sd * ex + look * er * 0.4 + 4} cy={ey - 4} r={er * 0.18} fill="#FFFFFF" /></g>}
      <path d={`M ${sd * ex - er * 1.1} ${ey - er * 1.55 + (sd > 0 ? -brow : brow) * 0.0 + (sd * brow > 0 ? 0 : 0)} L ${sd * ex + er * 1.1} ${ey - er * 1.55}`} stroke={hc} strokeWidth={8} strokeLinecap="round" transform={`rotate(${sd * brow},${sd * ex},${ey - er * 1.55})`} /></g>)}
    <path d={`M ${-4} ${r * 0.12} q 8 14 0 18`} stroke={skinD} strokeWidth={5} fill="none" strokeLinecap="round" />
    {mouth}
    {braces && (expr === 'happy' || expr === 'smile') && <rect x={-r * 0.24} y={r * 0.5} width={r * 0.48} height={8} rx={3} fill="#E8EEF5" stroke="#8A96A8" strokeWidth={2} />}
    {(expr === 'happy' || expr === 'smile') && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * r * 0.62} cy={r * 0.3} rx={r * 0.14} ry={r * 0.08} fill="#F28C8C" opacity={0.55} />)}
    {tears && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * ex} ${ey + er + 4 + ((f * 2 + sd * 7) % 40)} q 7 12 0 16 q -7 -4 0 -16 z`} fill="#8FD3F0" stroke={OUT} strokeWidth={3} />)}
  </g>;
};

export const Ball: React.FC<{x: number; y: number; r?: number; rot?: number; rag?: boolean; glow?: boolean}> = ({x, y, r = 22, rot = 0, rag, glow}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    {glow && <circle r={r * 2.2} fill="#FFF3B0" opacity={0.35} />}
    {rag ? <g><circle r={r} fill="#C9B48A" stroke={OUT} strokeWidth={5} /><path d={`M ${-r * 0.8} ${-r * 0.3} Q 0 ${r * 0.2} ${r * 0.8} ${-r * 0.4} M ${-r * 0.5} ${r * 0.6} Q 0 ${-r * 0.1} ${r * 0.4} ${r * 0.7}`} stroke="#8A6A40" strokeWidth={4} fill="none" /><path d={`M ${r * 0.3} ${-r} l 8 -10 l 4 12`} stroke={OUT} strokeWidth={3} fill="#C9B48A" /></g>
      : <g><circle r={r} fill="#FFFFFF" stroke={OUT} strokeWidth={5} /><polygon points={[0, 1, 2, 3, 4].map((i) => `${Math.sin(rad(i * 72)) * r * 0.38},${-Math.cos(rad(i * 72)) * r * 0.38}`).join(' ')} fill={OUT} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={Math.sin(rad(i * 72)) * r * 0.38} y1={-Math.cos(rad(i * 72)) * r * 0.38} x2={Math.sin(rad(i * 72)) * r * 0.95} y2={-Math.cos(rad(i * 72)) * r * 0.95} stroke={OUT} strokeWidth={3} />)}</g>}
  </g>
);

export const Footballer: React.FC<FProps> = (p) => {
  const f = useCurrentFrame(); const h = hash(p.name ?? 'p'); const mouthV = useMouth();
  const age = p.age ?? 'adult'; const d = DIM[age]; const O = p.outfit;
  const pose = p.pose ?? 'stand'; const ex = p.expr ?? 'neutral'; const k = p.k ?? 0;
  const a = angles(pose, f, k, h);
  // сөйлегенде — ым-ишара (қол, бас), дауыс қаттылығына қарай
  const tk = p.talk ? mouthV : 0;
  const armSet = p.ua !== undefined;
  if (p.talk && !armSet && (pose === 'stand' || pose === 'walk' || pose === 'sit')) { const g = Math.sin(f * 0.13 + h * 5); a.uaF += 14 + tk * 22 + g * 10; a.elF += 30 + tk * 35 + g * 12; if (pose === 'stand') { a.uaB -= tk * 10; a.tilt += g * 2; } }
  if (armSet) { a.uaF = p.ua!; a.elF = p.el ?? 20; }
  if (p.uaB !== undefined) { a.uaB = p.uaB; a.elB = p.elB ?? 20; }
  const skin = p.skin ?? '#D9A27C'; const skinD = '#A8704E'; const hc = p.hairColor ?? '#2A1A14';
  const sleeve = O.sleeves ?? (O.kit ? 'short' : 'long');
  const hipY = -d.leg - 6 + a.drop * d.leg * 0.8; const shY = hipY - d.torso; const headY = shY - d.hr * 0.95;
  const w = d.w; const sh = w * 0.4;
  // ноги
  const leg = (th: number, kn: number, hx: number) => { const [kx, ky] = end(hx, hipY, th, d.leg * 0.5); const [fx, fy] = end(kx, ky, th - kn, d.leg * 0.52); return {kx, ky, fx, fy}; };
  const LF = leg(a.thF, a.knF, 12), LB = leg(a.thB, a.knB, -12);
  const arm = (ua: number, el: number, sx: number) => { const [ex1, ey1] = end(sx, shY + 14, ua, d.arm * 0.52); const [hx, hy] = end(ex1, ey1, ua + el, d.arm * 0.5); return {ex1, ey1, hx, hy}; };
  const AF = arm(a.uaF, a.elF, sh * 0.9), AB = arm(a.uaB, a.elB, -sh * 0.9);
  const per = 80 + Math.floor(h * 70); const blink = (f + Math.floor(h * 300)) % per < 4;
  const sock = O.socks ?? (O.kit ? O.top : O.bottom); const shoe = O.shoes ?? (O.kit ? '#1E1B3A' : '#5A3A2A');
  const shorts = O.kit || O.bottom === 'shorts';
  const drawLeg = (L: {kx: number; ky: number; fx: number; fy: number}, hx: number, key: string) => <g key={key}>
    <Cap p={[hx, hipY, L.kx, L.ky]} w={d.limb + 6} c={O.kit ? skin : O.bottom} />
    <Cap p={[L.kx, L.ky, L.fx, L.fy]} w={d.limb + 2} c={O.kit ? sock : O.bottom} />
    {O.kit && <line x1={L.kx + (L.fx - L.kx) * 0.15} y1={L.ky + (L.fy - L.ky) * 0.15} x2={L.kx + (L.fx - L.kx) * 0.28} y2={L.ky + (L.fy - L.ky) * 0.28} stroke={O.top2 ?? '#FFFFFF'} strokeWidth={d.limb + 2} />}
    <g transform={`translate(${L.fx},${L.fy})`}><path d="M -14 -10 L 10 -12 Q 32 -8 32 6 L -14 6 Z" fill={shoe} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />{O.kit && <path d="M -10 6 l 4 6 m 10 -6 l 4 6 m 10 -6 l 4 6" stroke={OUT} strokeWidth={3} />}</g></g>;
  const drawArm = (A: {ex1: number; ey1: number; hx: number; hy: number}, sx: number, key: string, item?: React.ReactNode) => <g key={key}>
    <Cap p={[sx, shY + 14, A.ex1, A.ey1]} w={d.limb + 4} c={sleeve === 'long' ? (O.coat ?? O.top) : skin} />
    {sleeve === 'short' && <Cap p={[sx, shY + 14, sx + (A.ex1 - sx) * 0.45, shY + 14 + (A.ey1 - shY - 14) * 0.45]} w={d.limb + 12} c={O.top} />}
    <Cap p={[A.ex1, A.ey1, A.hx, A.hy]} w={d.limb} c={sleeve === 'long' ? (O.coat ?? O.top) : skin} />
    {item}
    <circle cx={A.hx} cy={A.hy} r={d.limb * 0.62} fill={p.handColor ?? skin} stroke={OUT} strokeWidth={SW} /></g>;
  // тело
  const fac = p.facing ?? 1;
  const spin = p.spin ?? (pose === 'siu' && k < 0.6 ? Math.cos((k / 0.6) * Math.PI * 2) : 1);
  const flip = fac * spin < 0 ? -1 : 1;
  const body = (() => { const top = O.coat ?? O.top; const tw = w * 0.5, bw2 = w * 0.46; const path = `M ${-tw} ${shY + 6} Q 0 ${shY - 10} ${tw} ${shY + 6} L ${bw2} ${hipY + 4} Q 0 ${hipY + 12} ${-bw2} ${hipY + 4} Z`;
    return <g>
      {O.skirt && <path d={`M ${-w * 0.46} ${hipY - 6} L ${w * 0.46} ${hipY - 6} L ${w * 0.62} ${hipY + d.leg * 0.55} Q 0 ${hipY + d.leg * 0.62} ${-w * 0.62} ${hipY + d.leg * 0.55} Z`} fill={O.bottom} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />}
      {shorts && <path d={`M ${-w * 0.47} ${hipY - 8} L ${w * 0.47} ${hipY - 8} L ${w * 0.55} ${hipY + d.leg * 0.3} L ${w * 0.04} ${hipY + d.leg * 0.3} L 0 ${hipY + 8} L ${-w * 0.04} ${hipY + d.leg * 0.3} L ${-w * 0.55} ${hipY + d.leg * 0.3} Z`} fill={O.kit ? O.bottom : '#3A4A6A'} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />}
      <path d={path} fill={top} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <clipPath id={`tc${p.name ?? 'p'}`}><path d={path} /></clipPath>
      <g clipPath={`url(#tc${p.name ?? 'p'})`}>
        {O.stripes === 'v' && [-2, -1, 0, 1, 2].map((i) => <rect key={i} x={i * w * 0.22 - w * 0.06} y={shY - 20} width={w * 0.12} height={d.torso + 40} fill={O.top2} />)}
        {O.stripes === 'h' && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-w} y={shY + 8 + i * d.torso * 0.2} width={w * 2} height={d.torso * 0.1} fill={O.top2} />)}
        {O.stripes === 'sash' && <path d={`M ${-w} ${shY + d.torso * 0.1} L ${w} ${shY + d.torso * 0.75} L ${w} ${shY + d.torso * 0.95} L ${-w} ${shY + d.torso * 0.3} Z`} fill={O.top2} />}
      </g>
      {O.kit && <path d={`M ${-w * 0.16} ${shY - 2} L 0 ${shY + 18} L ${w * 0.16} ${shY - 2}`} stroke={O.top2 ?? '#FFFFFF'} strokeWidth={7} fill="none" />}
      {O.coat && <path d={`M 0 ${shY + 4} L ${w * 0.08} ${hipY + 4}`} stroke={OUT} strokeWidth={4} />}
      {O.apron && <path d={`M ${-w * 0.32} ${shY + d.torso * 0.35} L ${w * 0.32} ${shY + d.torso * 0.35} L ${w * 0.38} ${hipY + d.leg * 0.4} L ${-w * 0.38} ${hipY + d.leg * 0.4} Z`} fill={O.apron} stroke={OUT} strokeWidth={5} />}
      {O.num !== undefined && pose !== 'lie' && <g transform={`scale(${flip},1)`}><text x={0} y={shY + d.torso * 0.62} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={d.torso * 0.42} fill={O.numColor ?? '#FFFFFF'} stroke={OUT} strokeWidth={4} paintOrder="stroke">{O.num}</text></g>}
      {p.armband && <rect x={-w * 0.62} y={shY + 30} width={18} height={26} rx={4} fill="#FFD23F" stroke={OUT} strokeWidth={4} />}
    </g>; })();
  const r = d.hr; const sc = p.s ?? 1;
  const ballPos = pose === 'dribble' ? [60 + Math.abs(Math.sin(f * 0.32 + h * 6)) * 30, -22] : pose === 'stance' ? [-(d.w * 0.1) + 150, -22] : pose === 'kick' ? (k < 0.62 ? [70, -22] : [70 + (k - 0.62) * 2000, -22 - (k - 0.62) * 700]) : pose === 'hold' ? [ (AF.hx + AB.hx) / 2, (AF.hy + AB.hy) / 2 + 10] : null;
  const rootRot = (p.rot ?? 0) + a.lieRot;
  return (
    <g transform={`translate(${p.x},${p.y}) scale(${sc * fac * spin},${sc})`}>
      <ellipse cx={0} cy={4} rx={w * 0.7} ry={12} fill="rgba(20,20,40,0.22)" opacity={a.bob < -40 ? 0.4 : 1} />
      <g transform={`translate(0,${a.bob}) rotate(${rootRot},0,${hipY * 0.5})`}>
        {drawArm(AB, -sh * 0.9, 'ab')}
        {drawLeg(LB, -12, 'lb')}
        {drawLeg(LF, 12, 'lf')}
        {p.bandage && <rect x={LF.kx - 22} y={LF.ky - 16} width={44} height={30} rx={6} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />}
        <g transform={`rotate(${a.tilt},0,${hipY})`}>
          {body}
          {p.scarf && <g><rect x={-w * 0.34} y={shY - 14} width={w * 0.68} height={26} rx={12} fill={p.scarf} stroke={OUT} strokeWidth={5} /><path d={`M ${w * 0.12} ${shY + 6} l 8 ${d.torso * 0.45} l 26 -4 l -10 ${-d.torso * 0.45} Z`} fill={p.scarf} stroke={OUT} strokeWidth={5} strokeLinejoin="round" /></g>}
          <g transform={`translate(0,${headY}) rotate(${Math.sin(f * 0.05 + h * 20) * 2 + (ex === 'sad' ? 6 : 0) + tk * Math.sin(f * 0.5) * 3})`}>
            <rect x={-r * 0.22} y={r * 0.6} width={r * 0.44} height={r * 0.5} fill={skin} stroke={OUT} strokeWidth={5} />
            {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * r * 0.98} cy={r * 0.05} rx={r * 0.18} ry={r * 0.24} fill={skin} stroke={OUT} strokeWidth={5} />)}
            {p.hair === 'long' && <Hairdo hair="long" c={hc} r={r} />}
            <ellipse cx={0} cy={0} rx={r * 0.96} ry={r} fill={skin} stroke={OUT} strokeWidth={SW} />
            {p.hair !== 'long' && <Hairdo hair={p.hair ?? 'buzz'} c={hc} r={r} />}
            {p.hair === 'long' && <path d={`M ${-r * 0.8} ${-r * 0.4} Q 0 ${-r * 1.1} ${r * 0.8} ${-r * 0.4} Q 0 ${-r * 0.75} ${-r * 0.8} ${-r * 0.4} Z`} fill={hc} stroke={OUT} strokeWidth={5} />}
            <Face talk={p.talk ? Math.min(1, mouthV * 1.6) : 0} r={r} expr={ex} blink={blink} braces={p.braces} beard={p.beard} look={p.look ?? 0.3} chew={p.chew ? Math.abs(Math.sin(f * 0.4)) : 0} skinD={skinD} hc={hc} tears={p.tears} f={f} />
            {p.glasses && <g transform={`translate(0,${p.glasses === 'up' ? -r * 0.62 : -r * 0.05})`}>{[-1, 1].map((sd) => <circle key={sd} cx={sd * r * 0.36} cy={0} r={r * 0.25} fill="#CFEFFF" fillOpacity={0.35} stroke={OUT} strokeWidth={5} />)}<line x1={-r * 0.11} y1={0} x2={r * 0.11} y2={0} stroke={OUT} strokeWidth={5} /></g>}
            {p.hat && <Hat kind={p.hat} c={p.hatColor ?? '#D7262E'} r={r} />}
            {p.sweat && <path d={`M ${r * 0.9} ${-r * 0.4} q 8 14 0 20 q -8 -6 0 -20 z`} fill="#BDEFF7" stroke={OUT} strokeWidth={3} transform={`translate(0,${(f % 30) * 0.8})`} />}
          </g>
        </g>
        {drawArm(AF, sh * 0.9, 'af', p.item ? <HandThing kind={p.item} x={AF.hx} y={AF.hy} f={f} /> : undefined)}
        {pose === 'lift' && <Trophy x={(AF.hx + AB.hx) / 2} y={Math.min(AF.hy, AB.hy) - 70} s={0.8} />}
        {!p.noBall && (p.ball || pose === 'dribble' || pose === 'kick' || pose === 'stance' || pose === 'hold') && ballPos && <Ball x={ballPos[0]} y={ballPos[1]} r={age === 'kid' ? 20 : 22} rot={f * 12} />}
      </g>
    </g>
  );
};

export const Trophy: React.FC<{x: number; y: number; s?: number; color?: string; glow?: boolean}> = ({x, y, s = 1, color = '#F2C14E', glow}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow && <circle r={130} fill="#FFF3B0" opacity={0.35} />}
    <path d="M -46 -70 L 46 -70 Q 46 0 0 14 Q -46 0 -46 -70 Z" fill={color} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -46 -60 Q -84 -56 -70 -24 Q -58 -6 -36 -14 M 46 -60 Q 84 -56 70 -24 Q 58 -6 36 -14" stroke={OUT} strokeWidth={14} fill="none" /><path d="M -46 -60 Q -84 -56 -70 -24 Q -58 -6 -36 -14 M 46 -60 Q 84 -56 70 -24 Q 58 -6 36 -14" stroke={color} strokeWidth={7} fill="none" />
    <rect x={-10} y={12} width={20} height={26} fill={color} stroke={OUT} strokeWidth={5} /><rect x={-34} y={36} width={68} height={20} rx={4} fill="#7A5A2A" stroke={OUT} strokeWidth={5} />
    <path d="M -24 -58 Q -26 -20 -8 -4" stroke="#FFF7D6" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
export const GoldBall: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><circle r={130} fill="#FFF3B0" opacity={0.3} /><rect x={-40} y={40} width={80} height={40} rx={6} fill="#3A2A1A" stroke={OUT} strokeWidth={5} /><circle r={52} fill="#F2C14E" stroke={OUT} strokeWidth={6} /><path d="M -30 -20 Q -10 -40 10 -36" stroke="#FFF7D6" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M -50 0 Q 0 20 50 0 M 0 -52 Q 18 0 0 52" stroke="#C99A2E" strokeWidth={4} fill="none" /></g>;

// ── Кейіпкерлер (облик фиксирован)
export const KIT = {
  street: {top: '#F2F2F2', bottom: '#3A5A8A', socks: '#D9D2C2', shoes: '#8A6A4A', kit: true, sleeves: 'short'} as Outfit,
  andorinha: {top: '#2E6FD8', top2: '#FFFFFF', bottom: '#FFFFFF', socks: '#2E6FD8', kit: true, num: 7} as Outfit,
  nacional: {top: '#1E1E1E', top2: '#FFFFFF', bottom: '#FFFFFF', stripes: 'v', socks: '#1E1E1E', kit: true, num: 7} as Outfit,
  sporting: {top: '#FFFFFF', top2: '#1F9D55', bottom: '#1E1E1E', stripes: 'h', socks: '#1F9D55', kit: true, num: 28, numColor: '#1F9D55'} as Outfit,
  united: {top: '#D7262E', top2: '#FFFFFF', bottom: '#FFFFFF', socks: '#1E1E1E', kit: true, num: 7} as Outfit,
  real: {top: '#FFFFFF', top2: '#C9A227', bottom: '#FFFFFF', socks: '#FFFFFF', kit: true, num: 7, numColor: '#2A2A5A'} as Outfit,
  portugal: {top: '#B5121B', top2: '#1F7A3A', bottom: '#1F7A3A', socks: '#B5121B', kit: true, num: 7} as Outfit,
  juve: {top: '#FFFFFF', top2: '#1E1E1E', bottom: '#FFFFFF', stripes: 'v', socks: '#1E1E1E', kit: true, num: 7, numColor: '#D7262E'} as Outfit,
  nassr: {top: '#FFD23F', top2: '#1E3A8A', bottom: '#1E3A8A', socks: '#FFD23F', kit: true, num: 7, numColor: '#1E3A8A'} as Outfit,
  barca: {top: '#A50044', top2: '#1E3A8A', bottom: '#1E3A8A', stripes: 'v', socks: '#1E3A8A', kit: true, num: 10, numColor: '#FFD23F'} as Outfit,
  france: {top: '#1E3A8A', top2: '#FFFFFF', bottom: '#FFFFFF', socks: '#D7262E', kit: true, num: 8} as Outfit,
  spain: {top: '#C8102E', top2: '#FFD23F', bottom: '#1E3A8A', socks: '#1E1E1E', kit: true, num: 6, numColor: '#FFD23F'} as Outfit,
  eng: {top: '#3A6FB8', top2: '#FFFFFF', bottom: '#FFFFFF', socks: '#3A6FB8', kit: true, num: 5} as Outfit,
};
type CP = Omit<FProps, 'outfit' | 'age'> & {outfit?: Outfit};
// Криштиану: 4 возраста
export const CrisKid: React.FC<CP> = (p) => <Footballer name="ck" age="kid" hair="curly" hairColor="#2A1A14" outfit={KIT.street} {...p} />;
export const CrisTeen: React.FC<CP> = (p) => <Footballer name="ct" age="teen" hair="curly" hairColor="#2A1A14" braces outfit={KIT.sporting} {...p} />;
export const Cris: React.FC<CP> = (p) => <Footballer name="cr" age="adult" hair="gel" hairColor="#2A1A14" outfit={KIT.united} {...p} />;
export const CrisVet: React.FC<CP> = (p) => <Footballer name="cv" age="adult" hair="side" hairColor="#2A1A14" s={(p.s ?? 1) * 1.04} outfit={KIT.portugal} armband {...p} />;
export const Mom: React.FC<CP> = (p) => <Footballer name="mom" age="adult" hair="bun" hairColor="#4A2A1A" skin="#D9A27C" outfit={{top: '#E86A92', bottom: '#5A6ABF', skirt: true, apron: '#FFF4DC', shoes: '#6A3A2A'}} {...p} />;
export const Dad: React.FC<CP> = (p) => <Footballer name="dad" age="adult" hair="side" hairColor="#3A2A1A" beard="mustache" outfit={{top: '#7FB2D9', bottom: '#5A4A3A', shoes: '#4A3A2A'}} {...p} />;
export const Coach: React.FC<CP> = (p) => <Footballer name="coach" age="adult" hair="white" hairColor="#E8E8E8" skin="#E9B48A" chew outfit={{top: '#2A2A3A', coat: '#2A2A3A', bottom: '#2A2A3A', shoes: '#1E1E1E'}} {...p} />;
export const Messi: React.FC<CP> = (p) => <Footballer name="messi" age="adult" hair="side" hairColor="#5A3A1A" beard="full" s={(p.s ?? 1) * 0.92} outfit={KIT.barca} {...p} />;
export const Eder: React.FC<CP> = (p) => <Footballer name="eder" age="adult" hair="buzz" hairColor="#1E1E1E" skin="#8A5A3A" outfit={{...KIT.portugal, num: 9}} {...p} />;
export const Doctor: React.FC<CP> = (p) => <Footballer name="doc" age="adult" hair="side" hairColor="#6A6A6A" outfit={{top: '#FFFFFF', coat: '#FFFFFF', bottom: '#7FA8C9', shoes: '#4A4A4A'}} {...p} />;
export const Player: React.FC<CP & {n: number; hair?: Hair; age?: FAge}> = ({n, hair, age, ...p}) => { const sk = ['#E9B48A', '#C98B62', '#8A5A3A', '#F0C8A0', '#6A4A2A'][n % 5]; const hr: Hair[] = ['buzz', 'side', 'curly', 'gel', 'bald']; return <Footballer name={'pl' + n} age={age ?? 'adult'} skin={sk} hair={hair ?? hr[n % 5]} hairColor={['#2A1A14', '#6A4A2A', '#1E1E1E', '#C8A060', '#2A1A14'][n % 5]} outfit={p.outfit ?? KIT.eng} {...p} />; };
