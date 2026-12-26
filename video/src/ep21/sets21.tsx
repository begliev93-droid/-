// ep21 сахналары: 3D сахна көмекшілері (адам, ат, салт атты, киіз үй, ошақ, оба), төбеден түсірілім, сепия, көлеңке
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
import {Horse20, Horse20P, Gait} from '../lib/s2/horse';
import {Ride20} from '../lib/s2/ride';
import {Yurt20, Tu20, Light20, T20, Grass} from '../lib/s2/world';
import {Stage3, Back3, scatter, Cam3, O3, P3} from '../lib/s3/orbit';
import type {PersonP} from '../lib/p2/person';
export {Stage3, Back3, scatter};
export type {Cam3, O3, P3};
type CP = Omit<PersonP, 'look'>;
export const sm = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const lr = (a: [number, number] | number | undefined, k: number, d: number) => a === undefined ? d : typeof a === 'number' ? a : a[0] + (a[1] - a[0]) * k;
// камера: k = 0..1 (кадр ішіндегі үлес)
export const cam = (k: number, o: {ang: [number, number] | number; dist?: [number, number] | number; h?: [number, number] | number; cx?: [number, number] | number; cz?: [number, number] | number; hy?: number; F?: number}): Cam3 =>
  ({ang: lr(o.ang, k, 0), dist: lr(o.dist, k, 1500), h: lr(o.h, k, 300), cx: lr(o.cx, k, 0), cz: lr(o.cz, k, 0), hy: o.hy ?? 560, F: o.F});
// адам (s=1 ≈ 440 бірлік)
export const P3d = (C: React.FC<CP>, X: number, Z: number, hd: number, props: Partial<CP> = {}, sc = 1, dyaw = 0): O3 => ({X, Z, hd, r: (p) => <C x={p.x} y={p.y} s={p.k * sc} {...props} yaw={Math.max(-90, Math.min(90, p.yaw + dyaw))} />});
const SQ = (p: P3, el: React.ReactNode) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}>{el}</g>;
export const H3d = (X: number, Z: number, hd: number, hp: Partial<Horse20P> = {}, sc = 0.9): O3 => ({X, Z, hd, r: (p) => SQ(p, <Horse20 x={p.x} y={p.y} s={p.k * sc} facing={p.fc} {...hp} />)});
export const R3d = (C: React.FC<CP>, X: number, Z: number, hd: number, gait: Gait = 'stand', horse: Partial<Horse20P> = {}, pp: Partial<CP> = {}, sc = 0.9, name = 'r3'): O3 => ({X, Z, hd, r: (p) => SQ(p, <Ride20 who={C} x={p.x} y={p.y} s={p.k * sc} facing={p.fc} gait={gait} horse={horse} p={pp} name={name} />)});
export const Y3d = (X: number, Z: number, s: number, yp: Partial<React.ComponentProps<typeof Yurt20>> = {}): O3 => ({X, Z, r: (p) => <Yurt20 x={p.x} y={p.y} s={p.k * s} {...yp} />});
export const T3d = (X: number, Z: number, s = 1, c = '#2A7AB8', h = 520): O3 => ({X, Z, r: (p) => <Tu20 x={p.x} y={p.y} s={p.k * s} c={c} h={h} />});
export const Any3d = (X: number, Z: number, el: (p: P3) => React.ReactNode, hd = 180): O3 => ({X, Z, hd, r: el});
// ошақ: тастар шеңбері; lit — жанып тұр, әйтпесе сөнген күл
export const Hearth: React.FC<{x: number; y: number; s: number; fo?: number; lit?: number; smoke?: boolean}> = ({x, y, s, fo = 0.3, lit = 0, smoke}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={90 * fo + 6} fill={lit ? '#3A2A1A' : '#5A5048'} />
    {Array.from({length: 11}).map((_, i) => { const a = (i / 11) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 92} cy={Math.sin(a) * (92 * fo + 6)} rx={20} ry={13} fill="#7A746A" stroke="#3A342C" strokeWidth={2} />; })}
    {!lit && <><ellipse cx={0} cy={0} rx={60} ry={60 * fo + 4} fill="#8A8680" /><path d="M -40 -4 L 30 6 M -20 8 L 44 -6" stroke="#1A1410" strokeWidth={8} strokeLinecap="round" /></>}
    {lit > 0 && <g opacity={lit}>{[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 30} 0 Q ${-40 + i * 30 + Math.sin(f * 0.6 + i) * 8} -70 ${-10 + i * 20} ${-130 - Math.sin(f * 0.5 + i) * 30} Q ${10 + i * 20} -60 ${10 + i * 30} 0 Z`} fill={['#E8602A', '#F2A030', '#FFD060'][i]} opacity={0.9} />)}</g>}
    {smoke && Array.from({length: 5}).map((_, i) => { const k = (f * 0.01 + i / 5) % 1; return <circle key={'s' + i} cx={Math.sin(k * 5 + i) * 20 + k * 50} cy={-k * 400} r={14 + k * 50} fill="#D8D4CC" opacity={(1 - k) * 0.3} />; })}
  </g>; };
export const Hearth3d = (X: number, Z: number, lit = 0, smoke = false, sc = 1): O3 => ({X, Z, r: (p) => <Hearth x={p.x} y={p.y} s={p.k * sc} fo={p.fo} lit={lit} smoke={smoke} />});
// киіз үйдің орны (бос жұрт): тапталған дөңгелек, кереге ізі, қазық
export const Trace3d = (X: number, Z: number, R = 240): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y})`}><ellipse rx={R * p.k} ry={R * p.k * p.fo} fill="#8A7A58" opacity={0.45} /><ellipse rx={R * p.k} ry={R * p.k * p.fo} fill="none" stroke="#5A4A30" strokeWidth={Math.max(1, 5 * p.k)} strokeDasharray={`${14 * p.k} ${10 * p.k}`} opacity={0.6} />
  {[0.3, 1.9, 3.6, 5.0].map((a, i) => <path key={i} d={`M ${Math.cos(a) * R * p.k * 1.15} ${Math.sin(a) * R * p.k * p.fo * 1.15} l 0 ${-26 * p.k}`} stroke="#6A4A2A" strokeWidth={Math.max(1, 7 * p.k)} />)}</g>});
// оба (қорған): шөпті төбе
export const Kurgan3d = (X: number, Z: number, W = 900, H = 260, g = '#B8A060'): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y})`}><path d={`M ${-W * p.k} 0 Q ${-W * 0.45 * p.k} ${-H * p.k} 0 ${-H * 1.05 * p.k} Q ${W * 0.45 * p.k} ${-H * p.k} ${W * p.k} 0 Z`} fill={g} stroke={darken(g, 0.3)} strokeWidth={2} />
  <path d={`M ${W * 0.1 * p.k} ${-H * 1.02 * p.k} Q ${W * 0.5 * p.k} ${-H * 0.85 * p.k} ${W * p.k} 0 L ${W * 0.2 * p.k} 0 Z`} fill={darken(g, 0.18)} opacity={0.6} /></g>});
// бұта / тобылғы
export const Bush3d = (X: number, Z: number, c = '#6A7A3A', sc = 1): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k * sc})`}>{[[-40, -30, 46], [10, -50, 54], [50, -26, 40], [-10, -20, 44]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={i % 2 ? c : darken(c, 0.15)} />)}</g>});
// төбеден түсірілім: x,y — әлем нүктесі, rot — бұрылыс, z — биіктік (масштаб)
export const Air: React.FC<{k: number; x: [number, number]; y: [number, number]; rot?: [number, number]; z?: [number, number]; children: React.ReactNode}> = ({k, x, y, rot = [0, 0], z = [1, 1], children}) => {
  const X = x[0] + (x[1] - x[0]) * k, Y = y[0] + (y[1] - y[0]) * k, R = rot[0] + (rot[1] - rot[0]) * k, Z = z[0] + (z[1] - z[0]) * k;
  return <g transform={`translate(960,540) scale(${Z}) rotate(${R}) translate(${-X},${-Y})`}>{children}</g>; };
// сепия (естелік) сүзгісі
export const Sepia: React.FC<{id: string; k?: number; children: React.ReactNode}> = ({id, k = 1, children}) => <g><defs><filter id={`${id}sp`}><feColorMatrix type="matrix" values={`${1 - 0.607 * k} ${0.769 * k} ${0.189 * k} 0 0  ${0.349 * k} ${1 - 0.314 * k} ${0.168 * k} 0 0  ${0.272 * k} ${0.534 * k} ${1 - 0.869 * k} 0 0  0 0 0 1 0`} /></filter>
  <radialGradient id={`${id}vg`} cx="0.5" cy="0.5" r="0.72"><stop offset="0.55" stopColor="#2A1A0A" stopOpacity={0} /><stop offset="1" stopColor="#2A1A0A" stopOpacity={0.7 * k} /></radialGradient></defs>
  <g filter={`url(#${id}sp)`}>{children}</g><rect width={1920} height={1080} fill={`url(#${id}vg)`} /></g>;
// көлеңке (киізге түскен): кез келген фигураны қара, бұлыңғыр етеді
export const Shadow: React.FC<{id: string; o?: number; blur?: number; children: React.ReactNode}> = ({id, o = 0.55, blur = 6, children}) => <g><defs><filter id={`${id}sh`}><feColorMatrix type="matrix" values={`0 0 0 0 0.06  0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 ${o} 0`} /><feGaussianBlur stdDeviation={blur} /></filter></defs><g filter={`url(#${id}sh)`}>{children}</g></g>;
// параллакс-тележка (интерьер): артқы қабат баяу, алдыңғы жылдам жылжиды
export const Dolly: React.FC<{k: number; dx?: number; z?: [number, number]; fy?: number; back: React.ReactNode; mid?: React.ReactNode; front?: React.ReactNode}> = ({k, dx = 160, z = [1, 1.08], fy = 600, back, mid, front}) => {
  const Z = z[0] + (z[1] - z[0]) * k; const o = (k - 0.5) * dx; const L = (par: number, el: React.ReactNode) => <g transform={`translate(960,${fy}) scale(${Z + (par - 1) * 0.04 * (Z - 1) * 10}) translate(${-960 - o * par},${-fy})`}>{el}</g>;
  return <>{L(0.45, back)}{mid && L(1, mid)}{front && L(1.7, front)}</>; };
// бесік (ағаш, иілген доғалар), ішінде сәби
export const Cradle: React.FC<{x: number; y: number; s?: number; rock?: number}> = ({x, y, s = 1, rock = 0}) => { const f = useCurrentFrame(); const a = Math.sin(f * 0.12) * 7 * rock;
  return <g transform={`translate(${x},${y}) scale(${s})`}><g transform={`rotate(${a},0,-20)`}>
    <path d="M -170 -20 Q 0 40 170 -20" stroke="#6A3A1E" strokeWidth={14} fill="none" /><rect x={-150} y={-120} width={300} height={90} rx={14} fill="#8A4A26" stroke="#2A1208" strokeWidth={4} />
    {[-110, -50, 10, 70].map((xx) => <path key={xx} d={`M ${xx} -118 l 30 0 l 0 84 l -30 0 Z`} fill="none" stroke="#D9AE4A" strokeWidth={3} />)}
    <path d="M -130 -120 Q -130 -200 0 -205 Q 130 -200 130 -120" stroke="#5A2A12" strokeWidth={10} fill="none" />
    <path d="M -120 -124 L 120 -124 Q 110 -160 0 -160 Q -110 -160 -120 -124 Z" fill="#B82A2A" /><path d="M -110 -140 Q 0 -150 110 -140" stroke="#F2C860" strokeWidth={4} fill="none" />
    <circle cx={-80} cy={-140} r={24} fill="#E0B090" stroke="#6A4A30" strokeWidth={2} /><path d="M -92 -142 q 5 3 9 0 M -76 -142 q 5 3 9 0" stroke="#3A2414" strokeWidth={2} fill="none" />
  </g></g>; };
// жаз/қыс табиғаты әр түрлі: көп киіз үйлі ауыл (3D)
export const aul3 = (cx: number, cz: number, n: number, R: number, seed = 1, opt: {smoke?: boolean; orda?: boolean; nogai?: boolean} = {}): O3[] => Array.from({length: n}).map((_, i) => {
  const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.5; const r = R * (0.6 + rnd(seed + i * 3) * 0.5);
  return Y3d(cx + Math.cos(a) * r, cz + Math.sin(a) * r * 0.8, 1.1 + rnd(i + seed) * 0.4, {band: opt.nogai ? ['#5A2A1A', '#3A4A3A', '#6A4A2A'][i % 3] : ['#B8302A', '#2A6A8A', '#3A6A3A', '#8A5A2A'][i % 4], felt: opt.nogai ? '#D8CCB0' : '#ECE4D2', smoke: opt.smoke && i % 2 === 0});
}).concat(opt.orda ? [Y3d(cx, cz, 2.0, {orda: true, smoke: true, flag: '#2A7AB8'})] : []);
// жылқы үйірі (3D): түрлі түс
import {coat3} from '../lib/s3/army';
export const herd3 = (cx: number, cz: number, n: number, R: number, seed = 1, gait: Gait = 'graze', hd?: number, f = 0, v = 0): O3[] => Array.from({length: n}).map((_, i) => { const C = coat3(Math.floor(rnd(seed * 13 + i) * 12)); const h = hd ?? rnd(seed + i * 5) * 360;
  const g: Gait = gait === 'graze' ? (rnd(i + seed * 3) > 0.5 ? 'graze' : 'stand') : gait; const vx = Math.sin((h * Math.PI) / 180) * v * f, vz = Math.cos((h * Math.PI) / 180) * v * f;
  return H3d(cx + (rnd(seed + i * 7) - 0.5) * 2 * R + vx, cz + (rnd(seed + i * 9) - 0.5) * 2 * R + vz, h, {coat: C.c, points: C.pts as any, dapple: (C as any).dapple, pinto: (C as any).pinto, mane: (C as any).mane, gait: g, name: 'hd' + seed + '_' + i, tack: false, phase: rnd(i) * 10, blaze: rnd(i + 2) > 0.6 ? 'blaze' : 'none', socks: rnd(i + 4) > 0.7 ? 2 : 0}, 0.85); });
export {Light20};
export type {T20, Grass};
