// «Аяз би»: шынайы пропорциялы кесінді қуыршақ (бойы ≈ 7.3 бас). 3/4 көрініс, оңға қарайды (facing=-1 — айна).
// Координата: табан (0,0), жоғары — минус. U = 60 (бір бас биіктігі ≈ 1.1U).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {hash} from '../util';
import {useMouth} from '../ctx';

export const U = 60;
export const INK = '#2A1D16';
const SW = 3;
type Pt = [number, number];
const rad = (a: number) => (a * Math.PI) / 180;
const end = (p: Pt, a: number, L: number): Pt => [p[0] + Math.sin(rad(a)) * L, p[1] + Math.cos(rad(a)) * L];
// конус-сегмент (екі ұшы дөңгелек)
const seg = (p1: Pt, p2: Pt, w1: number, w2: number) => {
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
  const a = [p1[0] + nx * w1 / 2, p1[1] + ny * w1 / 2], b = [p2[0] + nx * w2 / 2, p2[1] + ny * w2 / 2], c = [p2[0] - nx * w2 / 2, p2[1] - ny * w2 / 2], d = [p1[0] - nx * w1 / 2, p1[1] - ny * w1 / 2];
  return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} A ${w2 / 2} ${w2 / 2} 0 0 0 ${c[0]} ${c[1]} L ${d[0]} ${d[1]} A ${w1 / 2} ${w1 / 2} 0 0 0 ${a[0]} ${a[1]} Z`;
};
// контур бір рет: алдымен барлығының қалың сызығы, сосын бояуы (ішкі сызықтар көрінбейді)
const Solid: React.FC<{ds: string[]; c: string; sw?: number}> = ({ds, c, sw = SW}) => <g>{ds.map((d, i) => <path key={'o' + i} d={d} fill={INK} stroke={INK} strokeWidth={sw * 2} strokeLinejoin="round" />)}{ds.map((d, i) => <path key={'f' + i} d={d} fill={c} />)}</g>;

export type Hat = {kind: 'tymaq' | 'borik' | 'kalpak' | 'kimeshek' | 'takiya' | 'none'; c: string; fur?: string; uki?: boolean; flapsUp?: boolean; trim?: string; worn?: boolean; tall?: number};
export type Beard = 'none' | 'thin' | 'sparse' | 'full' | 'goatee' | 'wisp' | 'short';
export type Coat = {kind: 'ton' | 'shapan' | 'shekpen' | 'koilek' | 'dress'; c: string; trim?: string; lining?: string; patch?: boolean; len?: number; fur?: string};
export type Look = {skin: string; shade: string; hair: string; brow?: string; beard: Beard; build?: 'slim' | 'normal' | 'stout'; age?: 'young' | 'mid' | 'old'; stoop?: number; redFace?: boolean; doubleChin?: boolean;
  coat: Coat; shirt?: string; belt?: string; buckle?: string; pants: string; boots: string; hat: Hat; female?: boolean; child?: boolean};
export type Pose = 'stand' | 'walk' | 'kneel' | 'kneel2' | 'sit' | 'ride' | 'bow' | 'run';
export type Hand = 'relax' | 'open' | 'fist' | 'point' | 'grip' | 'palmUp';
export type Expr = 'neutral' | 'smile' | 'laugh' | 'angry' | 'sad' | 'shock' | 'sly' | 'stern' | 'ashamed' | 'calm' | 'scared' | 'warm';
export type Item = 'staff' | 'coins' | 'rosary' | 'bridle' | 'spear' | 'key' | 'whip' | 'cane' | 'cup' | 'none';
export type PProps = {look: Look; x: number; y: number; s?: number; facing?: 1 | -1; pose?: Pose; name?: string;
  ua?: number; el?: number; uaB?: number; elB?: number; hand?: Hand; handB?: Hand; item?: Item; itemB?: Item;
  expr?: Expr; talk?: boolean | number; eyes?: 'open' | 'closed' | 'down' | 'side' | 'back'; tilt?: number; head?: number; k?: number; walkSp?: number; phase?: number; hideBody?: boolean; lift?: number; hatUp?: number};

type Ang = {thF: number; knF: number; thB: number; knB: number; uaF: number; elF: number; uaB: number; elB: number; tilt: number; bob: number; hipY: number};
const HIP = -216;
function angles(pose: Pose, f: number, h: number, sp: number): Ang {
  const id = Math.sin(f * 0.05 + h * 9) * 2;
  const a: Ang = {thF: 3, knF: 0, thB: -3, knB: 0, uaF: 6 + id, elF: 10, uaB: -4 - id, elB: 12, tilt: 0, bob: Math.sin(f * 0.07 + h * 3) * 0.8, hipY: HIP};
  const ph = f * sp + h * 6;
  switch (pose) {
    case 'walk': { const s = Math.sin(ph), c = Math.cos(ph); Object.assign(a, {thF: s * 20, thB: -s * 20, knF: Math.max(0, c) * 28 + 4, knB: Math.max(0, -c) * 28 + 4, uaF: -s * 16 + 4, uaB: s * 16 - 2, elF: 14, elB: 14, bob: -Math.abs(c) * 3, tilt: 2}); break; }
    case 'run': { const s = Math.sin(ph), c = Math.cos(ph); Object.assign(a, {thF: s * 40 + 8, thB: -s * 40 + 8, knF: 20 + Math.max(0, c) * 70, knB: 20 + Math.max(0, -c) * 70, uaF: -s * 45, uaB: s * 45, elF: 75, elB: 75, bob: -Math.abs(c) * 8, tilt: 10}); break; }
    case 'kneel': Object.assign(a, {thF: 88, knF: 90, thB: -4, knB: 92, hipY: -116, tilt: 4}); break;
    case 'kneel2': Object.assign(a, {thF: 4, knF: 92, thB: -2, knB: 92, hipY: -112, tilt: 8}); break;
    case 'sit': Object.assign(a, {thF: 80, knF: 150, thB: 72, knB: 145, hipY: -46, uaF: 22, elF: 60, uaB: 14, elB: 60}); break;
    case 'ride': Object.assign(a, {thF: 68, knF: 113, thB: 60, knB: 100, uaF: 34, elF: 62, uaB: 24, elB: 62, bob: Math.sin(f * 0.18 + h * 3) * 1.2}); break; // қысқа үзеңгі: тізе алға, табан үзеңгіде
    case 'bow': Object.assign(a, {tilt: 28, uaF: 30, elF: 105, uaB: 4, elB: 20}); break;
  }
  return a;
}

// ── қол (білезіктен): +y — білек бағыты
export const HandShape: React.FC<{p: Pt; a: number; kind: Hand; skin: string; shade: string; s?: number}> = ({p, a, kind, skin, shade, s = 1}) => {
  const u = U * s; const st = {fill: skin, stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  const ln = {stroke: shade, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const};
  const P = (x: number, y: number) => `${x * u} ${y * u}`;
  let body: React.ReactNode;
  switch (kind) {
    case 'open': case 'palmUp': body = <g>
      {[-0.11, -0.035, 0.04, 0.11].map((x, i) => <path key={i} d={seg([x * u, 0.3 * u], [(x * 1.5) * u, (0.62 + (i === 0 || i === 3 ? -0.06 : 0)) * u], 0.075 * u, 0.06 * u)} {...st} />)}
      <path d={seg([0.12 * u, 0.1 * u], [0.25 * u, 0.33 * u], 0.085 * u, 0.065 * u)} {...st} />
      <path d={`M ${P(-0.15, 0)} L ${P(-0.16, 0.34)} Q ${P(0, 0.4)} ${P(0.15, 0.34)} L ${P(0.14, 0)} Z`} {...st} />
      <path d={`M ${P(-0.06, 0.12)} Q ${P(0.02, 0.24)} ${P(0.1, 0.16)}`} {...ln} /></g>; break;
    case 'fist': case 'grip': body = <g>
      <path d={`M ${P(-0.14, 0)} L ${P(-0.16, 0.26)} Q ${P(-0.15, 0.4)} ${P(0, 0.4)} Q ${P(0.17, 0.4)} ${P(0.17, 0.24)} L ${P(0.14, 0)} Z`} {...st} />
      {[0.2, 0.27, 0.34].map((y, i) => <path key={i} d={`M ${P(0.02, y)} L ${P(0.16, y)}`} {...ln} />)}
      <path d={`M ${P(0.13, 0.08)} Q ${P(0.04, 0.2)} ${P(0.0, 0.18)}`} stroke={INK} strokeWidth={SW * 0.8} fill="none" /></g>; break;
    case 'point': body = <g>
      <path d={seg([0.08 * u, 0.3 * u], [0.12 * u, 0.72 * u], 0.08 * u, 0.065 * u)} {...st} />
      <path d={`M ${P(-0.14, 0)} L ${P(-0.16, 0.26)} Q ${P(-0.15, 0.42)} ${P(0, 0.42)} Q ${P(0.12, 0.42)} ${P(0.14, 0.3)} L ${P(0.14, 0)} Z`} {...st} />
      {[0.3, 0.37].map((y, i) => <path key={i} d={`M ${P(-0.08, y)} L ${P(0.06, y)}`} {...ln} />)}</g>; break;
    default: body = <g>
      <path d={`M ${P(-0.13, 0)} L ${P(-0.14, 0.42)} Q ${P(-0.12, 0.66)} ${P(0.02, 0.7)} Q ${P(0.12, 0.68)} ${P(0.13, 0.52)} L ${P(0.13, 0.02)} Z`} {...st} />
      <path d={seg([0.1 * u, 0.08 * u], [0.2 * u, 0.32 * u], 0.08 * u, 0.065 * u)} {...st} />
      {[-0.06, 0.0, 0.06].map((x, i) => <path key={i} d={`M ${P(x, 0.46)} L ${P(x + 0.01, 0.64)}`} {...ln} />)}
      <path d={`M ${P(-0.12, 0.4)} Q ${P(0, 0.44)} ${P(0.12, 0.4)}`} {...ln} /></g>;
  }
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${-a})`}>{body}</g>;
};

// ── заттар (қолда)
const ItemR: React.FC<{kind: Item; p: Pt; a: number; f: number; s?: number}> = ({kind, p, a, f}) => {
  const st = {stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 'staff': return <g><path d={`M ${p[0] - 4} ${p[1] - 95} L ${p[0] + 14} ${-2 - p[1] * 0 + 0}`} stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={`M ${p[0] - 4} ${p[1] - 95} L ${p[0] + 14} ${-2}`} stroke="#E4DED0" strokeWidth={8} strokeLinecap="round" />
      {[0.15, 0.35, 0.55, 0.75].map((t, i) => <path key={i} d={`M ${p[0] - 4 + (18 * t) - 3} ${p[1] - 95 + (-2 - p[1] + 95) * t} l 6 2`} stroke="#3A3530" strokeWidth={2.5} />)}
      <path d={`M ${p[0] - 4} ${p[1] - 95} Q ${p[0] - 8} ${p[1] - 125} ${p[0] + 14} ${p[1] - 128} Q ${p[0] + 30} ${p[1] - 124} ${p[0] + 26} ${p[1] - 108}`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M ${p[0] - 4} ${p[1] - 95} Q ${p[0] - 8} ${p[1] - 125} ${p[0] + 14} ${p[1] - 128} Q ${p[0] + 30} ${p[1] - 124} ${p[0] + 26} ${p[1] - 108}`} stroke="#E4DED0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
    case 'cane': return <g><path d={`M ${p[0]} ${p[1] - 20} L ${p[0] + 10} ${-2}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={`M ${p[0]} ${p[1] - 20} L ${p[0] + 10} ${-2}`} stroke="#7A5634" strokeWidth={6} strokeLinecap="round" /></g>;
    case 'spear': return <g><path d={`M ${p[0] - 6} ${p[1] - 260} L ${p[0] + 8} ${-2}`} stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={`M ${p[0] - 6} ${p[1] - 260} L ${p[0] + 8} ${-2}`} stroke="#8A6238" strokeWidth={5} />
      <path d={`M ${p[0] - 6} ${p[1] - 262} l -9 -10 l 8 -58 l 10 58 Z`} fill="#B8BEC6" {...st} /><path d={`M ${p[0] - 14} ${p[1] - 268} q -10 14 -4 30 M ${p[0] - 2} ${p[1] - 268} q 8 14 2 28`} stroke="#B22A22" strokeWidth={5} fill="none" /></g>;
    case 'rosary': return <g>{Array.from({length: 15}).map((_, i) => { const t = i / 14; const x = p[0] + Math.sin(t * Math.PI) * 14 - 4; const y = p[1] + 14 + t * 30 + Math.sin(f * 0.1) * 0; return <circle key={i} cx={x} cy={y} r={3.6} fill="#5A2E1C" stroke={INK} strokeWidth={1.2} />; })}<path d={`M ${p[0]} ${p[1] + 46} l -4 14 l 8 0 Z`} fill="#C9A24A" stroke={INK} strokeWidth={1.5} /></g>;
    case 'coins': return <g>{[[-6, 0], [6, -4], [0, 8]].map(([dx, dy], i) => <g key={i}><ellipse cx={p[0] + dx} cy={p[1] + 18 + dy} rx={8} ry={6} fill="#B87333" stroke={INK} strokeWidth={1.8} /><ellipse cx={p[0] + dx - 1} cy={p[1] + 17 + dy} rx={4} ry={2.6} fill="none" stroke="#E0A060" strokeWidth={1.2} /></g>)}</g>;
    case 'key': return <g transform={`translate(${p[0]},${p[1] + 22}) rotate(${-a + 60})`}><circle r={8} fill="none" stroke={INK} strokeWidth={6} /><circle r={8} fill="none" stroke="#8A8F96" strokeWidth={3} /><rect x={6} y={-2.5} width={34} height={5} fill="#8A8F96" stroke={INK} strokeWidth={1.5} /><rect x={32} y={2} width={4} height={8} fill="#8A8F96" stroke={INK} strokeWidth={1.5} /><rect x={26} y={2} width={4} height={6} fill="#8A8F96" stroke={INK} strokeWidth={1.5} /></g>;
    case 'whip': return <g><path d={`M ${p[0]} ${p[1] + 14} l 30 30`} stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d={`M ${p[0]} ${p[1] + 14} l 30 30`} stroke="#6E4A2A" strokeWidth={4} /><path d={`M ${p[0] + 30} ${p[1] + 44} q 20 30 -4 60`} stroke="#4A3020" strokeWidth={3} fill="none" /></g>;
    case 'bridle': return <g><path d={`M ${p[0]} ${p[1] + 16} q 10 40 -6 80`} stroke={INK} strokeWidth={7} fill="none" /><path d={`M ${p[0]} ${p[1] + 16} q 10 40 -6 80`} stroke="#6E4A2A" strokeWidth={4} fill="none" /><circle cx={p[0] - 6} cy={p[1] + 98} r={6} fill="none" stroke="#9AA0A6" strokeWidth={3} /></g>;
    case 'cup': return <g><path d={`M ${p[0] - 12} ${p[1] + 6} Q ${p[0]} ${p[1] + 30} ${p[0] + 12} ${p[1] + 6} Z`} fill="#F2EEE4" {...st} /></g>;
    default: return null;
  }
};

// ── бас (жергілікті: центр (0,0), бет оңға). u = U
const Head: React.FC<{L: Look; expr: Expr; talk: number; blink: boolean; eyes: NonNullable<PProps['eyes']>; f: number; idp: string; hatUp?: number}> = ({L, expr, talk, blink, eyes, f, idp, hatUp = 0}) => {
  const u = U; const P = (x: number, y: number) => `${x * u} ${y * u}`;
  const old = L.age === 'old'; const mid = L.age === 'mid';
  const st = {stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  const face = `M ${P(-0.4, -0.04)} C ${P(-0.46, -0.46)} ${P(-0.18, -0.62)} ${P(0.06, -0.6)} C ${P(0.33, -0.58)} ${P(0.44, -0.36)} ${P(0.44, -0.12)} L ${P(0.43, -0.04)} Q ${P(0.47, 0.06)} ${P(0.46, 0.14)} Q ${P(0.44, 0.3)} ${P(0.38, 0.38)} Q ${P(0.3, 0.5)} ${P(0.16, 0.54)} Q ${P(0.04, 0.55)} ${P(-0.06, 0.46)} Q ${P(-0.22, 0.34)} ${P(-0.3, 0.18)} Q ${P(-0.38, 0.1)} ${P(-0.4, -0.04)} Z`;
  const beardC = L.hair; const browC = L.brow ?? L.hair;
  // қас
  const bAng = {neutral: 0, smile: -2, laugh: -4, angry: 12, sad: -12, shock: -14, sly: 6, stern: 9, ashamed: -8, calm: -2, scared: -14, warm: -4}[expr];
  const eyeY = expr === 'shock' || expr === 'scared' ? 0.075 : 0.06;
  const look = eyes === 'side' ? 0.6 : eyes === 'back' ? -0.6 : 0.25;
  const E = (cx: number, w: number, far: boolean) => { const y = 0.0; const h = eyeY * (far ? 0.9 : 1);
    if (blink || eyes === 'closed' || expr === 'laugh') return <path d={`M ${P(cx - w / 2, y)} Q ${P(cx, y + (expr === 'laugh' ? -0.05 : 0.03))} ${P(cx + w / 2, y - 0.01)}`} stroke={INK} strokeWidth={SW * 1.1} fill="none" strokeLinecap="round" />;
    const d = `M ${P(cx - w / 2, y)} Q ${P(cx - w * 0.05, y - h * 1.35)} ${P(cx + w / 2, y - h * 0.45)} Q ${P(cx + w * 0.05, y + h * 0.95)} ${P(cx - w / 2, y)} Z`;
    const down = eyes === 'down' || expr === 'ashamed';
    return <g><clipPath id={`${idp}e${far ? 1 : 0}`}><path d={d} /></clipPath><path d={d} fill="#F3ECE0" />
      <g clipPath={`url(#${idp}e${far ? 1 : 0})`}><circle cx={(cx + look * w * 0.35) * u} cy={(y + (down ? 0.02 : -0.005)) * u} r={w * 0.36 * u} fill="#3A2416" /><circle cx={(cx + look * w * 0.35) * u} cy={(y + (down ? 0.02 : -0.005)) * u} r={w * 0.18 * u} fill="#120A06" />
        <circle cx={(cx + look * w * 0.35 + 0.012) * u} cy={(y - 0.018) * u} r={1.8} fill="#FFFFFF" opacity={0.9} />
        {down && <path d={`M ${P(cx - w / 2, y - h * 1.4)} L ${P(cx + w / 2, y - h * 1.4)} L ${P(cx + w / 2, y + 0.005)} L ${P(cx - w / 2, y + 0.005)} Z`} fill={L.skin} />}</g>
      <path d={`M ${P(cx - w / 2 - 0.01, y + 0.004)} Q ${P(cx - w * 0.05, y - h * 1.35)} ${P(cx + w / 2 + 0.01, y - h * 0.5)}`} stroke={INK} strokeWidth={SW * 1.25} fill="none" strokeLinecap="round" />
      {(old || mid) && <path d={`M ${P(cx - w * 0.35, y + h * 1.25)} Q ${P(cx, y + h * 1.7)} ${P(cx + w * 0.4, y + h * 0.9)}`} stroke={L.shade} strokeWidth={1.4} fill="none" />}</g>; };
  const Brow = (cx: number, w: number, inner: 1 | -1, k: number) => { const y = -0.1; const ix = cx + inner * w / 2, ox = cx - inner * w / 2; const iy = y + (bAng * 0.004) * k, oy = y - 0.015 - (expr === 'sly' && inner < 0 ? 0.03 : 0);
    return <path d={`M ${P(ox, oy + 0.01)} Q ${P(cx, y - 0.04 - (expr === 'shock' || expr === 'scared' ? 0.03 : 0))} ${P(ix, iy)}`} stroke={browC} strokeWidth={(old ? 0.03 : 0.04) * u} fill="none" strokeLinecap="round" />; };
  // ауыз
  const mY = 0.34; const op = Math.max(talk, expr === 'shock' ? 0.55 : expr === 'laugh' ? 0.6 : 0);
  const mouth = op > 0.05
    ? <g><path d={`M ${P(0.15, mY)} Q ${P(0.26, mY - 0.03)} ${P(0.36, mY - 0.01)} Q ${P(0.33, mY + 0.03 + op * 0.1)} ${P(0.25, mY + 0.03 + op * 0.11)} Q ${P(0.17, mY + 0.02 + op * 0.07)} ${P(0.15, mY)} Z`} fill="#5A1E1A" {...st} strokeWidth={SW * 0.8} />
      <path d={`M ${P(0.18, mY - 0.005)} Q ${P(0.26, mY - 0.02)} ${P(0.34, mY)} L ${P(0.33, mY + 0.02)} Q ${P(0.26, mY + 0.006)} ${P(0.19, mY + 0.015)} Z`} fill="#EDE6D6" /></g>
    : (() => { const c = {smile: -0.035, warm: -0.025, calm: -0.012, sly: -0.03, sad: 0.035, angry: 0.02, stern: 0.012, ashamed: 0.025, scared: 0.03, neutral: 0, shock: 0, laugh: 0}[expr];
      return <g><path d={`M ${P(0.15, mY + c * 0.4)} Q ${P(0.24, mY + 0.012 - (expr === 'smile' || expr === 'warm' ? 0.02 : 0))} ${P(0.36, mY + c)}`} stroke={INK} strokeWidth={SW * 0.95} fill="none" strokeLinecap="round" />
        <path d={`M ${P(0.2, mY + 0.045)} Q ${P(0.27, mY + 0.06)} ${P(0.33, mY + 0.04)}`} stroke={L.shade} strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.8} /></g>; })();
  const beard = (() => { switch (L.beard) {
    case 'full': return <path d={`M ${P(-0.24, 0.02)} C ${P(-0.26, 0.4)} ${P(-0.05, 0.82)} ${P(0.18, 0.9)} C ${P(0.36, 0.8)} ${P(0.46, 0.55)} ${P(0.44, 0.3)} L ${P(0.38, 0.34)} Q ${P(0.26, 0.44)} ${P(0.14, 0.4)} Q ${P(0.05, 0.3)} ${P(-0.04, 0.14)} Z`} fill={beardC} {...st} />;
    case 'goatee': return <path d={`M ${P(0.1, 0.42)} Q ${P(0.11, 0.72)} ${P(0.22, 1.0)} Q ${P(0.34, 0.72)} ${P(0.39, 0.4)} Q ${P(0.26, 0.47)} ${P(0.1, 0.42)} Z`} fill={beardC} {...st} />;
    case 'wisp': return <g><path d={`M ${P(0.02, 0.4)} Q ${P(0.06, 0.7)} ${P(0.16, 0.86)} Q ${P(0.26, 0.68)} ${P(0.4, 0.38)} Q ${P(0.26, 0.48)} ${P(0.02, 0.4)} Z`} fill={beardC} {...st} />{[0.1, 0.18, 0.26].map((x, i) => <path key={i} d={`M ${P(x, 0.48)} q ${2 + i * 2} ${18} ${-1 + i} ${26 - i * 4}`} stroke="#B8B2A6" strokeWidth={1.3} fill="none" />)}</g>;
    case 'short': return <path d={`M ${P(-0.22, 0.04)} C ${P(-0.22, 0.32)} ${P(-0.02, 0.6)} ${P(0.17, 0.63)} C ${P(0.36, 0.6)} ${P(0.45, 0.46)} ${P(0.44, 0.3)} L ${P(0.38, 0.36)} Q ${P(0.26, 0.44)} ${P(0.14, 0.41)} Q ${P(0.04, 0.32)} ${P(-0.06, 0.16)} Z`} fill={beardC} {...st} />;
    default: return null;
  } })();
  const must = (() => { switch (L.beard) {
    case 'thin': return <path d={`M ${P(0.13, 0.36)} Q ${P(0.15, 0.29)} ${P(0.25, 0.285)} Q ${P(0.34, 0.285)} ${P(0.38, 0.33)}`} stroke={beardC} strokeWidth={0.032 * u} fill="none" strokeLinecap="round" />;
    case 'sparse': return <path d={`M ${P(0.16, 0.33)} Q ${P(0.25, 0.29)} ${P(0.36, 0.32)}`} stroke={beardC} strokeWidth={0.022 * u} fill="none" strokeLinecap="round" opacity={0.85} />;
    case 'goatee': return <path d={`M ${P(0.08, 0.42)} Q ${P(0.12, 0.3)} ${P(0.25, 0.285)} Q ${P(0.36, 0.29)} ${P(0.41, 0.4)}`} stroke={beardC} strokeWidth={0.026 * u} fill="none" strokeLinecap="round" />;
    case 'full': case 'short': return <path d={`M ${P(0.1, 0.38)} Q ${P(0.13, 0.27)} ${P(0.25, 0.275)} Q ${P(0.38, 0.28)} ${P(0.41, 0.38)} Q ${P(0.3, 0.33)} ${P(0.25, 0.33)} Q ${P(0.18, 0.33)} ${P(0.1, 0.38)} Z`} fill={beardC} {...st} strokeWidth={SW * 0.7} />;
    case 'wisp': return <path d={`M ${P(0.12, 0.38)} Q ${P(0.16, 0.29)} ${P(0.25, 0.29)} Q ${P(0.35, 0.3)} ${P(0.39, 0.38)}`} stroke={beardC} strokeWidth={0.03 * u} fill="none" strokeLinecap="round" />;
    default: return null;
  } })();
  const H = L.hat;
  const fur = H.fur ?? '#6B4A30';
  const furEdge = (x1: number, x2: number, y: number, n: number) => <path d={Array.from({length: n}).map((_, i) => { const x = x1 + (x2 - x1) * (i / n); const xn = x1 + (x2 - x1) * ((i + 1) / n); return `${i === 0 ? 'M' : ''} ${P(x, y)} Q ${P((x + xn) / 2, y + 0.045)} ${P(xn, y)}`; }).join(' ')} stroke={INK} strokeWidth={SW * 0.7} fill="none" />;
  const hatBack = (() => { if (H.kind === 'tymaq') return H.flapsUp
      ? <path d={`M ${P(-0.36, -0.28)} L ${P(-0.56, -0.12)} Q ${P(-0.62, -0.42)} ${P(-0.46, -0.52)} Z`} fill={fur} {...st} />
      : <g><path d={`M ${P(-0.38, -0.25)} Q ${P(-0.66, 0.1)} ${P(-0.6, 0.5)} L ${P(-0.36, 0.46)} Q ${P(-0.28, 0.2)} ${P(-0.2, 0.0)} Z`} fill={fur} {...st} />{furEdge(-0.6, -0.36, 0.48, 3)}</g>;
    if (H.kind === 'kimeshek') return <path d={`M ${P(-0.56, -0.2)} Q ${P(-0.66, 0.4)} ${P(-0.6, 1.0)} L ${P(0.52, 1.0)} Q ${P(0.56, 0.6)} ${P(0.5, 0.3)} L ${P(-0.2, 0.3)} Z`} fill={H.c} {...st} />;
    return null; })();
  const hat = (() => { const tl = H.tall ?? 1; switch (H.kind) {
    case 'tymaq': return <g>
      <path d={`M ${P(-0.42, -0.46)} Q ${P(-0.38, -0.92 * tl)} ${P(0.04, -1.0 * tl)} Q ${P(0.42, -0.94 * tl)} ${P(0.44, -0.44)} Z`} fill={H.c} {...st} />
      <path d={`M ${P(0.02, -0.99 * tl)} Q ${P(0.0, -0.75)} ${P(0.04, -0.5)}`} stroke={INK} strokeWidth={1.6} fill="none" opacity={0.6} />
      <path d={`M ${P(-0.46, -0.1)} L ${P(-0.5, -0.46)} Q ${P(0, -0.62)} ${P(0.5, -0.44)} L ${P(0.47, -0.2)} Q ${P(0.1, -0.32)} ${P(-0.46, -0.1)} Z`} fill={fur} {...st} />
      {furEdge(-0.46, 0.47, -0.2, 8)}
      {[[-0.3, -0.4], [-0.1, -0.45], [0.12, -0.46], [0.32, -0.42]].map(([x, y], i) => <path key={i} d={`M ${P(x, y)} l 4 8 M ${P(x + 0.05, y + 0.05)} l 3 7`} stroke="rgba(0,0,0,0.35)" strokeWidth={1.5} />)}
      {H.worn && <path d={`M ${P(-0.25, -0.72)} l 10 -3 l 2 9 l -10 3 Z`} fill="rgba(0,0,0,0.18)" stroke={INK} strokeWidth={1} strokeDasharray="2 2" />}</g>;
    case 'borik': return <g>
      <path d={`M ${P(-0.43, -0.58)} Q ${P(-0.4, -1.08 * tl)} ${P(0.02, -1.14 * tl)} Q ${P(0.42, -1.08 * tl)} ${P(0.46, -0.58)} Z`} fill={H.c} {...st} />
      {H.trim && <path d={`M ${P(-0.38, -0.7)} Q ${P(0.02, -0.86)} ${P(0.42, -0.7)} M ${P(0.02, -1.12 * tl)} Q ${P(-0.02, -0.9)} ${P(0.02, -0.66)}`} stroke={H.trim} strokeWidth={2.4} fill="none" />}
      <path d={`M ${P(-0.48, -0.14)} L ${P(-0.52, -0.62)} Q ${P(0, -0.74)} ${P(0.52, -0.6)} L ${P(0.48, -0.2)} Q ${P(0, -0.3)} ${P(-0.48, -0.14)} Z`} fill={fur} {...st} />
      {[-0.36, -0.18, 0, 0.18, 0.36].map((x, i) => <path key={i} d={`M ${P(x, -0.58)} q 2 14 -1 26`} stroke="rgba(255,255,255,0.18)" strokeWidth={2} fill="none" />)}
      {H.uki && <g transform={`translate(${0.02 * u},${-1.12 * tl * u})`}>{[-28, -12, 4, 20, 34].map((r, i) => <g key={i} transform={`rotate(${r})`}><path d="M 0 0 Q -7 -22 0 -40 Q 7 -22 0 0 Z" fill={i % 2 ? '#EDE8DE' : '#D8D0C0'} stroke={INK} strokeWidth={1.6} /><path d="M 0 -40 l -3 6 l 6 0 Z" fill="#3A3028" /></g>)}</g>}</g>;
    case 'kalpak': return <g>
      <path d={`M ${P(-0.47, -0.3)} Q ${P(-0.5, -0.86)} ${P(-0.12, -1.2 * tl)} Q ${P(0.04, -1.28 * tl)} ${P(0.2, -1.12 * tl)} Q ${P(0.5, -0.8)} ${P(0.49, -0.32)} Z`} fill={H.c} {...st} />
      <path d={`M ${P(-0.25, -0.95 * tl)} Q ${P(-0.05, -0.7)} ${P(0.02, -0.42)}`} stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" />
      {H.worn && <path d={`M ${P(-0.3, -0.7)} q 6 -4 12 0 M ${P(0.1, -0.9)} q 4 6 10 2`} stroke="rgba(0,0,0,0.3)" strokeWidth={2} fill="none" />}
      <path d={`M ${P(-0.52, -0.14)} L ${P(0.52, -0.2)} L ${P(0.54, -0.44)} Q ${P(0.36, -0.36)} ${P(0.38, -0.33)} L ${P(0.3, -0.42)} Q ${P(-0.1, -0.38)} ${P(-0.4, -0.4)} L ${P(-0.46, -0.32)} L ${P(-0.55, -0.4)} Z`} fill={H.trim ?? '#1A1A1A'} {...st} />
      <path d={`M ${P(-0.52, -0.16)} L ${P(0.52, -0.22)}`} stroke={H.c} strokeWidth={2} opacity={0.5} /></g>;
    case 'takiya': return <path d={`M ${P(-0.42, -0.36)} Q ${P(-0.36, -0.7)} ${P(0.04, -0.72)} Q ${P(0.42, -0.7)} ${P(0.44, -0.34)} Z`} fill={H.c} {...st} />;
    case 'kimeshek': { const d = `M ${P(-0.56, -0.2)} Q ${P(-0.5, -0.72)} ${P(0.02, -0.74)} Q ${P(0.54, -0.72)} ${P(0.56, -0.1)} L ${P(0.54, 0.6)} L ${P(-0.2, 0.62)} Z M ${P(0.16, -0.38)} Q ${P(-0.12, -0.36)} ${P(-0.12, 0.04)} Q ${P(-0.08, 0.52)} ${P(0.18, 0.56)} Q ${P(0.48, 0.5)} ${P(0.48, 0.06)} Q ${P(0.46, -0.36)} ${P(0.16, -0.38)} Z`;
      return <g><path d={d} fill={H.c} fillRule="evenodd" {...st} /><path d={`M ${P(0.16, -0.42)} Q ${P(-0.17, -0.4)} ${P(-0.17, 0.04)} Q ${P(-0.12, 0.58)} ${P(0.18, 0.62)} Q ${P(0.52, 0.56)} ${P(0.53, 0.06)}`} stroke={H.trim ?? '#B23A2A'} strokeWidth={4} fill="none" strokeDasharray="6 3" />
        <path d={`M ${P(-0.58, -0.3)} Q ${P(0, -0.98)} ${P(0.58, -0.3)} Q ${P(0.3, -0.5)} ${P(0, -0.52)} Q ${P(-0.3, -0.5)} ${P(-0.58, -0.3)} Z`} fill={H.c} {...st} /></g>; }
    default: return <path d={`M ${P(-0.41, -0.06)} C ${P(-0.46, -0.46)} ${P(-0.18, -0.62)} ${P(0.06, -0.6)} C ${P(0.3, -0.58)} ${P(0.42, -0.4)} ${P(0.42, -0.24)} Q ${P(0.1, -0.34)} ${P(-0.2, -0.24)} Q ${P(-0.3, -0.1)} ${P(-0.41, -0.06)} Z`} fill={L.hair} {...st} />;
  } })();
  const hT = `translate(${-hatUp * 0.06 * u},${-hatUp * 0.32 * u}) rotate(${-hatUp * 14},${0.4 * u},${-0.3 * u})`;
  return <g>
    <g transform={hT}>{hatBack}</g>
    {/* құлақ */}
    <g><ellipse cx={-0.24 * u} cy={0.08 * u} rx={0.075 * u} ry={0.13 * u} fill={L.skin} {...st} /><path d={`M ${P(-0.25, 0.0)} q -4 8 0 16`} stroke={L.shade} strokeWidth={2} fill="none" /></g>
    <path d={face} fill={L.skin} {...st} />
    <clipPath id={`${idp}f`}><path d={face} /></clipPath>
    <g clipPath={`url(#${idp}f)`}>
      {/* көлеңке: бастың арты, бет сүйек асты */}
      <path d={`M ${P(-0.5, -0.7)} L ${P(-0.12, -0.7)} Q ${P(-0.22, 0.1)} ${P(0.02, 0.6)} L ${P(-0.5, 0.6)} Z`} fill={L.shade} opacity={0.35} />
      <ellipse cx={0.12 * u} cy={0.2 * u} rx={0.12 * u} ry={0.05 * u} fill={L.shade} opacity={0.3} />
      {L.redFace && <ellipse cx={0.1 * u} cy={0.17 * u} rx={0.12 * u} ry={0.07 * u} fill="#D0503A" opacity={0.35} />}
      {(expr === 'smile' || expr === 'laugh' || expr === 'warm') && <ellipse cx={0.1 * u} cy={0.17 * u} rx={0.1 * u} ry={0.05 * u} fill="#D46A50" opacity={0.25} />}
      {expr === 'ashamed' && <ellipse cx={0.12 * u} cy={0.15 * u} rx={0.16 * u} ry={0.07 * u} fill="#D0402A" opacity={0.35} />}
    </g>
    {L.doubleChin && <path d={`M ${P(0.0, 0.5)} Q ${P(0.18, 0.66)} ${P(0.36, 0.44)}`} stroke={INK} strokeWidth={SW * 0.8} fill={L.skin} />}
    {beard}
    {/* әжім */}
    {(old || mid) && <path d={`M ${P(0.3, 0.24)} Q ${P(0.18, 0.3)} ${P(0.14, 0.42)}`} stroke={L.shade} strokeWidth={1.8} fill="none" />}
    {old && <g><path d={`M ${P(-0.02, -0.3)} q 30 -6 46 2 M ${P(0.0, -0.36)} q 26 -5 40 1`} stroke={L.shade} strokeWidth={1.6} fill="none" /><path d={`M ${P(-0.08, 0.02)} l -8 -3 M ${P(-0.08, 0.05)} l -8 3`} stroke={L.shade} strokeWidth={1.5} /></g>}
    {E(0.04, 0.19, false)}{E(0.33, 0.12, true)}
    {Brow(0.04, 0.21, 1, 1)}{Brow(0.33, 0.13, -1, 0.8)}
    {/* мұрын: қыр сызығы + ұшы контурдан сәл шығады */}
    <path d={`M ${P(0.36, 0.06)} Q ${P(0.44, 0.13)} ${P(0.475, 0.2)} Q ${P(0.49, 0.255)} ${P(0.42, 0.262)} Q ${P(0.37, 0.265)} ${P(0.34, 0.235)} Z`} fill={L.skin} />
    <path d={`M ${P(0.215, -0.05)} Q ${P(0.26, 0.06)} ${P(0.36, 0.12)} Q ${P(0.45, 0.17)} ${P(0.475, 0.2)} Q ${P(0.495, 0.255)} ${P(0.42, 0.262)}`} stroke={INK} strokeWidth={SW * 0.9} fill="none" strokeLinecap="round" />
    <path d={`M ${P(0.34, 0.235)} Q ${P(0.32, 0.2)} ${P(0.36, 0.18)}`} stroke={INK} strokeWidth={SW * 0.75} fill="none" strokeLinecap="round" />
    <path d={`M ${P(0.215, 0.0)} Q ${P(0.25, 0.12)} ${P(0.33, 0.2)}`} stroke={L.shade} strokeWidth={3} fill="none" opacity={0.5} />
    {mouth}
    {must}
    <g transform={hT}>{hat}</g>
  </g>;
};

// ── негізгі қуыршақ
export const Human: React.FC<PProps> = (p) => {
  const f = useCurrentFrame(); const idp = 'h' + useId().replace(/:/g, '');
  const L = p.look; const h = hash(p.name ?? 'x'); const mv = useMouth();
  const pose = p.pose ?? 'stand'; const expr = p.expr ?? 'neutral';
  const a = angles(pose, f + (p.phase ?? 0), h, p.walkSp ?? (pose === 'run' ? 0.3 : 0.175));
  const talkN = typeof p.talk === 'number' ? p.talk : p.talk ? Math.min(1, mv * 1.4) : 0;
  if (p.talk && p.ua === undefined && (pose === 'stand' || pose === 'sit' || pose === 'kneel')) { const g = Math.sin(f * 0.11 + h * 5); a.uaF += 10 + talkN * 18 + g * 6; a.elF += 30 + talkN * 30 + g * 10; }
  if (p.ua !== undefined) { a.uaF = p.ua; a.elF = p.el ?? 15; }
  if (p.uaB !== undefined) { a.uaB = p.uaB; a.elB = p.elB ?? 15; }
  a.tilt += (p.tilt ?? 0) + (L.stoop ?? 0);
  const slim = L.build === 'slim' ? 0.92 : L.build === 'stout' ? 1.12 : 1; const belly = L.build === 'stout' ? 0.42 * U : 0;
  const hipY = a.hipY + a.bob + (p.lift ?? 0); const dy = hipY - HIP; // бүкіл үстіңгі дене ығысуы
  const waistY = -258 + dy, shY = -350 + dy;
  // аяқ
  const thighL = 102, shinL = 99;
  const leg = (th: number, kn: number, hx: number) => { const hp: Pt = [hx, hipY]; const k = end(hp, th, thighL); const an = end(k, th - kn, shinL); return {hp, k, an, sa: th - kn}; };
  const LF = leg(a.thF, a.knF, 10), LB = leg(a.thB, a.knB, -14);
  const boot = (l: ReturnType<typeof leg>, key: string, dark: number) => { const bt = end(l.k, l.sa, 10); const foot = pose === 'kneel' && key === 'b' ? 70 : (pose === 'kneel2') ? 70 : pose === 'sit' ? 80 : Math.max(-20, Math.min(30, -(l.sa) * 0.5));
    return <g key={key}>
      <Solid ds={[seg(l.hp, l.k, 0.66 * U * slim, 0.46 * U)]} c={L.pants} />
      <Solid ds={[seg(bt, l.an, 0.44 * U, 0.33 * U)]} c={L.boots} />
      <path d={seg(bt, l.an, 0.44 * U, 0.33 * U)} fill="#000" opacity={dark} />
      <g transform={`translate(${l.an[0]},${l.an[1]}) rotate(${foot})`}><path d={`M -12 -8 L 14 -8 Q 36 -6 42 6 L 46 4 L 44 12 L -14 12 Q -18 4 -12 -8 Z`} fill={L.boots} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><rect x={-15} y={9} width={12} height={7} fill="#1A120C" stroke={INK} strokeWidth={1.5} /><path d="M -14 12 L 44 12" stroke="rgba(0,0,0,0.4)" strokeWidth={3} /></g>
      <path d={`M ${bt[0] - 0.24 * U} ${bt[1] - 2} L ${bt[0] + 0.24 * U} ${bt[1] - 2}`} stroke={INK} strokeWidth={SW} transform={`rotate(${-l.sa},${bt[0]},${bt[1]})`} />
    </g>; };
  // пальто/шапан етегі
  const C = L.coat; const coatLen = C.len ?? (C.kind === 'ton' ? 1.75 : C.kind === 'koilek' ? 3.3 : C.kind === 'dress' ? 0.5 : 1.35) * U;
  let hemY = -coatLen + (pose === 'walk' || pose === 'run' ? dy * 0.6 : 0);
  if (pose === 'kneel' || pose === 'kneel2') hemY = -4; if (pose === 'sit') hemY = -2; if (pose === 'ride') hemY = hipY + 46;
  const kxF = Math.max(LF.k[0], LB.k[0]), kxB = Math.min(LF.k[0], LB.k[0]);
  const hw = (pose === 'sit' ? 1.6 : pose === 'kneel' ? 1.45 : 1.15) * U * slim;
  const HF: Pt = pose === 'ride' ? [LF.k[0] - 4, LF.k[1] + 8] : [Math.max(hw, pose === 'walk' || pose === 'run' ? kxF + 0.4 * U : -1e9, pose === 'kneel' ? LF.k[0] + 0.3 * U : -1e9), hemY];
  const HB: Pt = [Math.min(-hw * 1.02, pose === 'walk' || pose === 'run' ? kxB - 0.45 * U : 1e9), hemY];
  const sway = Math.sin(f * 0.175 + h * 6) * (pose === 'walk' ? 6 : 1.5);
  const wF = 0.74 * U * slim + belly, wB = -0.8 * U * slim;
  const skirtD = C.kind === 'koilek' ? '' : `M ${wB} ${waistY} Q ${wB - 0.2 * U} ${(waistY + hemY) / 2} ${HB[0] + sway} ${HB[1]} Q ${(HB[0] + HF[0]) / 2} ${hemY + 10} ${HF[0] + sway} ${HF[1] - 2} Q ${wF + 0.15 * U + belly * 0.2} ${(waistY + hemY) / 2} ${wF - belly * 0.4} ${waistY} Z`;
  // кеуде
  const torsoD = `M ${-0.22 * U} ${shY - 12} Q ${-0.62 * U} ${shY - 12} ${-0.95 * U * slim} ${shY + 4} Q ${-1.08 * U * slim} ${shY + 40} ${wB} ${waistY + 4} L ${wF} ${waistY + 4} Q ${0.95 * U * slim + belly * 1.1} ${waistY - 40} ${0.82 * U * slim} ${shY + 30} Q ${0.8 * U} ${shY + 2} ${0.5 * U} ${shY - 8} Q ${0.32 * U} ${shY - 12} ${0.22 * U} ${shY - 12} Z`;
  const trim = C.trim; const furC = C.fur ?? '#EADCC0';
  // қолдар
  const shF: Pt = [0.45 * U, shY + 22], shB: Pt = [-0.6 * U, shY + 20];
  const arm = (ua: number, el: number, sp: Pt) => { const e = end(sp, ua, 84); const w = end(e, ua + el, 70); return {sp, e, w, fa: ua + el}; };
  const AF = arm(a.uaF, a.elF, shF), AB = arm(a.uaB, a.elB, shB);
  const sleeveC = C.c;
  const drawArm = (A: ReturnType<typeof arm>, kind: Hand, item: Item | undefined, back: boolean, key: string) => { const cuff = end(A.w, A.fa, -4);
    return <g key={key}>
      {item && item !== 'none' && (item === 'staff' || item === 'spear' || item === 'cane') && <ItemR kind={item} p={end(A.w, A.fa, 18)} a={A.fa} f={f} />}
      <Solid ds={[seg(A.sp, A.e, 0.46 * U * slim, 0.42 * U), seg(A.e, A.w, 0.42 * U, C.kind === 'koilek' ? 0.34 * U : 0.44 * U)]} c={sleeveC} />
      {back && <path d={seg(A.sp, A.e, 0.5 * U * slim, 0.42 * U) + seg(A.e, A.w, 0.42 * U, 0.44 * U)} fill="#000" opacity={0.14} />}
      {C.kind === 'ton' && <path d={seg(cuff, end(cuff, A.fa, 8), 0.5 * U, 0.5 * U)} fill={furC} stroke={INK} strokeWidth={SW} />}
      {trim && C.kind !== 'ton' && <path d={seg(cuff, end(cuff, A.fa, 6), 0.46 * U, 0.46 * U)} fill={trim} stroke={INK} strokeWidth={SW * 0.7} />}
      <HandShape p={end(A.w, A.fa, 4)} a={A.fa} kind={kind} skin={L.skin} shade={L.shade} />
      {item && item !== 'none' && item !== 'staff' && item !== 'spear' && item !== 'cane' && <ItemR kind={item} p={end(A.w, A.fa, 12)} a={A.fa} f={f} />}
    </g>; };
  const per = 90 + Math.floor(h * 80); const blink = (f + Math.floor(h * 400)) % per < 4;
  const headTilt = (p.head ?? 0) + (expr === 'ashamed' ? 14 : 0) + Math.sin(f * 0.04 + h * 4) * 1.2 + (p.talk ? Math.sin(f * 0.13 + h) * talkN * 3 : 0);
  const hc: Pt = [0.08 * U, shY - 50];
  const fac = p.facing ?? 1; const s = p.s ?? 1;
  const sitLegs = pose === 'sit' ? <g>
    <Solid ds={[seg([-0.2 * U, hipY + 10], [1.05 * U, -22], 0.7 * U, 0.55 * U), seg([1.05 * U, -22], [-0.1 * U, -14], 0.5 * U, 0.4 * U)]} c={L.pants} />
    <g transform={`translate(${-0.15 * U},-12)`}><path d="M -6 -12 L 40 -12 Q 52 -6 46 6 L -6 6 Z" fill={L.boots} stroke={INK} strokeWidth={SW} /></g></g> : null;
  return (
    <g transform={`translate(${p.x},${p.y}) scale(${s * fac},${s})`}>
      {pose !== 'ride' && pose !== 'kneel2' && <ellipse cx={0} cy={2} rx={pose === 'sit' ? 1.8 * U : 1.25 * U} ry={9} fill="rgba(20,12,6,0.2)" />}
      {!p.hideBody && <>
        {drawArm(AB, p.handB ?? (pose === 'walk' ? 'relax' : 'relax'), p.itemB, true, 'ab')}
        {pose === 'sit' ? sitLegs : pose === 'ride' ? boot(LF, 'f', 0) /* алыс аяқ аттың арғы жағында */ : <>{boot(LB, 'b', 0.18)}{boot(LF, 'f', 0)}</>}
        {skirtD && <g><Solid ds={[skirtD]} c={C.c} />
          <clipPath id={`${idp}sk`}><path d={skirtD} /></clipPath>
          <g clipPath={`url(#${idp}sk)`}>
            <path d={`M ${wB - 40} ${waistY} L ${wB + 0.35 * U} ${waistY} L ${HB[0] + 0.55 * U} ${hemY + 20} L ${HB[0] - 40} ${hemY + 20} Z`} fill="#000" opacity={0.16} />
            {C.lining && <path d={`M ${0.42 * U + belly * 0.5} ${waistY} L ${HF[0] + sway} ${hemY + 4} L ${HF[0] - 0.5 * U + sway} ${hemY + 4} Z`} fill={C.lining} opacity={0.9} />}
            {C.kind === 'ton' && <path d={`M ${HB[0] - 20} ${hemY} Q ${(HB[0] + HF[0]) / 2} ${hemY + 10} ${HF[0] + 20} ${hemY} L ${HF[0] + 20} ${hemY - 16} Q ${(HB[0] + HF[0]) / 2} ${hemY - 6} ${HB[0] - 20} ${hemY - 16} Z`} fill={furC} />}
            {C.patch && <g><rect x={-0.55 * U} y={hemY - 70} width={26} height={22} fill="#8E6A3E" stroke={INK} strokeWidth={1.5} transform={`rotate(-8,${-0.55 * U},${hemY - 70})`} /><path d={`M ${-0.55 * U + 2} ${hemY - 68} l 22 -3 M ${-0.55 * U + 4} ${hemY - 50} l 22 -3`} stroke="#E8D8B0" strokeWidth={1.4} strokeDasharray="3 3" /></g>}
            {trim && <path d={`M ${HB[0] - 20 + sway} ${hemY - 7} Q ${(HB[0] + HF[0]) / 2} ${hemY + 3} ${HF[0] + 20 + sway} ${hemY - 7}`} stroke={trim} strokeWidth={6} fill="none" />}
            {trim && <path d={`M ${0.42 * U + belly * 0.5} ${waistY} L ${HF[0] - 0.5 * U + sway} ${hemY + 4}`} stroke={trim} strokeWidth={5} />}
            {C.kind === 'shekpen' && Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${HB[0] + i * 28} ${waistY + 20} l 6 ${-hemY / 2}`} stroke="rgba(0,0,0,0.08)" strokeWidth={3} />)}
          </g>
          {!C.lining && C.kind !== 'koilek' && <path d={`M ${0.42 * U + belly * 0.5} ${waistY} L ${HF[0] - 0.42 * U + sway} ${hemY + 2}`} stroke={INK} strokeWidth={SW * 0.8} />}
        </g>}
        <g transform={`rotate(${a.tilt},0,${waistY})`}>
          <Solid ds={[torsoD]} c={C.c} />
          <clipPath id={`${idp}t`}><path d={torsoD} /></clipPath>
          <g clipPath={`url(#${idp}t)`}>
            <path d={`M ${-1.3 * U} ${shY - 20} L ${-0.45 * U} ${shY - 20} Q ${-0.6 * U} ${shY + 50} ${-0.4 * U} ${waistY + 10} L ${-1.3 * U} ${waistY + 10} Z`} fill="#000" opacity={0.16} />
            {/* көйлек жағасы */}
            <path d={`M ${-0.05 * U} ${shY - 14} L ${0.4 * U} ${shY - 14} L ${0.28 * U} ${shY + 44} Z`} fill={L.shirt ?? '#EDE6D4'} stroke={INK} strokeWidth={SW * 0.7} />
            {C.kind === 'ton' && <path d={`M ${-0.3 * U} ${shY - 16} Q ${-0.1 * U} ${shY + 30} ${0.36 * U} ${waistY + 2} L ${0.5 * U} ${waistY + 2} Q ${0.4 * U} ${shY + 40} ${0.5 * U} ${shY - 10} Z`} fill={furC} stroke={INK} strokeWidth={SW * 0.7} />}
            {C.kind !== 'ton' && C.kind !== 'koilek' && <path d={`M ${0.28 * U} ${shY - 10} L ${0.44 * U + belly * 0.5} ${waistY + 6}`} stroke={trim ?? INK} strokeWidth={trim ? 6 : SW * 0.8} />}
            {C.kind !== 'ton' && C.kind !== 'koilek' && <path d={`M ${-0.12 * U} ${shY - 14} Q ${0.1 * U} ${shY + 12} ${0.28 * U} ${shY - 10}`} stroke={trim ?? INK} strokeWidth={trim ? 5 : SW * 0.7} fill="none" />}
            {C.patch && <g><rect x={-0.62 * U} y={shY + 40} width={22} height={20} fill="#8E6A3E" stroke={INK} strokeWidth={1.4} /><path d={`M ${-0.62 * U + 2} ${shY + 42} l 18 0 M ${-0.62 * U + 2} ${shY + 58} l 18 0`} stroke="#E8D8B0" strokeWidth={1.3} strokeDasharray="3 3" /></g>}
          </g>
          {/* белбеу */}
          {L.belt && C.kind !== 'koilek' && <g><path d={`M ${wB - 4} ${waistY - 10} L ${wF + 3} ${waistY - 12} L ${wF + 3} ${waistY + 6} L ${wB - 4} ${waistY + 8} Z`} fill={L.belt} stroke={INK} strokeWidth={SW * 0.8} />
            {L.buckle && <rect x={wF - 26} y={waistY - 14} width={18} height={22} rx={3} fill={L.buckle} stroke={INK} strokeWidth={1.8} />}
            {L.buckle && [-0.5, -0.1, 0.3].map((t, i) => <circle key={i} cx={t * U} cy={waistY - 2} r={3.2} fill={L.buckle} stroke={INK} strokeWidth={1} />)}</g>}
          {/* мойын */}
          <Solid ds={[`M ${-0.06 * U} ${shY - 6} L ${-0.06 * U} ${shY - 34} L ${0.3 * U} ${shY - 34} L ${0.32 * U} ${shY - 8} Z`]} c={L.skin} />
          <path d={`M ${-0.02 * U} ${shY - 30} L ${0.28 * U} ${shY - 20} L ${0.28 * U} ${shY - 8} L ${-0.02 * U} ${shY - 8} Z`} fill={L.shade} opacity={0.4} />
          {C.kind === 'ton' && <path d={`M ${-0.5 * U} ${shY - 2} Q ${-0.2 * U} ${shY - 26} ${0.1 * U} ${shY - 14} Q ${-0.1 * U} ${shY + 6} ${-0.45 * U} ${shY + 12} Z`} fill={furC} stroke={INK} strokeWidth={SW * 0.7} />}
          <g transform={`translate(${hc[0]},${hc[1]}) rotate(${headTilt},${-0.05 * U},${0.45 * U})`}>
            <Head L={L} expr={expr} talk={talkN} blink={blink} eyes={p.eyes ?? 'open'} f={f} idp={idp} hatUp={p.hatUp} />
          </g>
          {drawArm(AF, p.hand ?? 'relax', p.item, false, 'af')}
        </g>
      </>}
    </g>
  );
};
