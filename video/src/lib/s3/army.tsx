// 3-маусым: көп әскер. SilRider — алыстағы салт атты (жеңіл, шабыс аяғы бар), TopRider — төбеден көрініс, AerialField — даланың үстінен түсірілім.
import {SilEnd} from '../s2/horseEnd';
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../util';
import {darken, lighten} from '../p2/face';
import {O3, P3} from './orbit';

// шынайы ат түстері: торы, қара, боз, көк, жирен, құла, сары, ала
export const COATS3 = [
  {c: '#7A4A2A', pts: 'black'}, {c: '#221A16', pts: 'black'}, {c: '#E4E0D8', pts: 'self', dapple: true}, {c: '#8E9294', pts: 'black', dapple: true},
  {c: '#A0522D', pts: 'self'}, {c: '#C8A46A', pts: 'black'}, {c: '#D8B060', pts: 'self', mane: '#F2E8CC'}, {c: '#5A3A26', pts: 'black', pinto: 1}, {c: '#2A201C', pts: 'black', pinto: 0.6},
  {c: '#6A4428', pts: 'black'}, {c: '#B8B4AC', pts: 'self', dapple: true}, {c: '#8A5A34', pts: 'black'},
] as const;
export const coat3 = (i: number) => COATS3[((i % COATS3.length) + COATS3.length) % COATS3.length];
const INK = '#1E140E';
export type Side = {coat: string; mane?: string; cloth: string; hat: string; hatK?: 'dulga' | 'borik' | 'tymaq' | 'fur'; spear?: boolean; flag?: string; bow?: boolean; pinto?: boolean};
export const side3 = (i: number, team: 'kz' | 'nogai' | 'sib' | 'mog' = 'kz'): Side => { const C = coat3(Math.floor(rnd(i * 3.1) * 12));
  const cl = {kz: ['#2E4A6A', '#5A3A2A', '#4A5A3A', '#6A2A24', '#3A3A4A'], nogai: ['#6A5A3A', '#7A3A2A', '#3A4A4A'], sib: ['#4A3A2A', '#3A3028', '#5A4A3A'], mog: ['#5A2A3A', '#2A4A5A', '#6A5A2A']}[team];
  const hk = (team === 'sib' ? 'fur' : rnd(i * 5.7) > 0.55 ? 'dulga' : team === 'nogai' ? 'tymaq' : 'borik') as Side['hatK'];
  return {coat: C.c, mane: (C as any).mane, cloth: cl[Math.floor(rnd(i * 2.3) * cl.length)], hat: hk === 'dulga' ? '#9AA2AC' : hk === 'fur' ? '#5A4030' : ['#7A2A1E', '#2E3A4A', '#3A2A1E'][i % 3], hatK: hk, spear: rnd(i * 7.9) > 0.5, bow: rnd(i * 1.7) > 0.7, pinto: !!(C as any).pinto}; };
// бүйірден, жеңіл салт атты (s=1 ≈ Horse20 өлшемі). gait: 0 тұр, 1 аяң, 2 шабыс
export const SilRider: React.FC<{x: number; y: number; s: number; fc?: 1 | -1; sq?: number; sd: Side; ph?: number; gait?: 0 | 1 | 2; flag?: string; rider?: boolean}> = ({x, y, s, fc = 1, sq = 1, sd, ph = 0, gait = 2, flag, rider = true}) => {
  const f = useCurrentFrame(); const sp = gait === 2 ? 0.08 : gait === 1 ? 0.03 : 0; const t = (f * sp + ph) % 1; const A = gait === 2 ? 34 : gait === 1 ? 14 : 2;
  const bob = gait === 2 ? -Math.cos(t * Math.PI * 2) * 14 : gait === 1 ? -Math.abs(Math.sin(t * Math.PI * 2)) * 3 : 0;
  const leg = (x0: number, o: number, front: boolean) => { const a = Math.sin((t + o) * Math.PI * 2) * A; const b = front ? Math.max(0, Math.sin((t + o) * Math.PI * 2 + 1)) * A * 1.6 : -Math.max(0, Math.sin((t + o) * Math.PI * 2 + 2)) * A * 1.2;
    const k1x = x0 + Math.sin((a * Math.PI) / 180) * 120, k1y = -230 + Math.cos((a * Math.PI) / 180) * 120; const k2x = k1x + Math.sin(((a - b) * Math.PI) / 180) * 110, k2y = k1y + Math.cos(((a - b) * Math.PI) / 180) * 110;
    return `M ${x0} -280 L ${k1x} ${k1y} L ${k2x} ${Math.min(k2y, 0)}`; };
  const lc = darken(sd.coat, 0.3);
  return <g transform={`translate(${x},${y}) scale(${s * fc * sq},${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={18} fill="rgba(20,12,6,0.28)" />
    <g transform={`translate(0,${bob})`}>
      <path d={leg(-170, 0.54, false) + leg(150, 0.42, true)} stroke={darken(lc, 0.3)} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -250 -350 Q -330 -300 -320 -200" stroke={sd.mane ?? '#16100C'} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 250 -318 Q 262 -262 200 -236 Q 60 -206 -120 -222 Q -250 -240 -258 -340 Q -250 -400 -150 -406 Q -30 -374 132 -408 Q 240 -380 250 -318 Z" fill={sd.coat} stroke={INK} strokeWidth={5} />
      {sd.pinto && <path d="M -150 -380 Q -60 -400 -40 -320 Q -90 -250 -170 -280 Z M 40 -300 Q 90 -340 130 -300 Q 110 -250 50 -260 Z" fill="#F2EEE6" />}
      <path d={leg(-180, 0, false) + leg(160, 0.1, true)} stroke={lc} strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 130 -400 Q 180 -500 270 -580 L 320 -560 Q 360 -480 420 -440 Q 432 -410 400 -404 Q 330 -420 300 -400 Q 270 -340 250 -310 Q 180 -330 130 -400 Z" fill={sd.coat} stroke={INK} strokeWidth={5} />
      <path d="M 136 -404 Q 180 -510 268 -586 Q 200 -470 150 -390 Z" fill={sd.mane ?? '#16100C'} />
      {rider && <g>
        <path d="M -90 -400 Q -20 -380 60 -402 L 50 -330 Q -20 -320 -90 -332 Z" fill="#8A1E24" />
        <path d="M -20 -560 Q 20 -560 34 -500 L 40 -400 L -40 -400 L -44 -500 Q -40 -556 -20 -560 Z" fill={sd.cloth} stroke={INK} strokeWidth={4} />
        <path d="M -10 -410 L 40 -300 L 60 -230" stroke={darken(sd.cloth, 0.3)} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M 20 -520 L 90 -470 L 150 -470" stroke={sd.cloth} strokeWidth={24} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-600} r={36} fill="#C89670" stroke={INK} strokeWidth={4} />
        {sd.hatK === 'dulga' ? <path d="M -40 -604 Q -40 -660 0 -676 L 0 -700 L 6 -676 Q 42 -660 42 -604 Z" fill={sd.hat} stroke={INK} strokeWidth={4} /> : sd.hatK === 'fur' ? <ellipse cx={0} cy={-626} rx={48} ry={34} fill={sd.hat} stroke={INK} strokeWidth={4} /> : <path d="M -42 -604 Q -44 -664 0 -672 Q 44 -664 42 -604 Z" fill={sd.hat} stroke={INK} strokeWidth={4} />}
        {sd.spear && <path d="M -60 -380 L 120 -900" stroke="#5A3A1E" strokeWidth={10} />}{sd.spear && <path d="M 112 -880 L 130 -940 L 132 -876 Z" fill="#C8CED6" stroke={INK} strokeWidth={3} />}
        {flag && <g><path d="M -30 -400 L -30 -1060" stroke="#4A2E16" strokeWidth={12} /><path d={`M -30 -1050 Q ${-180} ${-1040 + Math.sin(f * 0.2 + ph * 9) * 24} ${-330} ${-1030 + Math.sin(f * 0.2 + ph * 9 + 1) * 30} Q ${-260} ${-960} ${-340} ${-900} Q ${-180} ${-910} -30 -920 Z`} fill={flag} stroke={INK} strokeWidth={4} /></g>}
      </g>}
    </g>
    {gait === 2 && [0, 1, 2].map((i) => { const k = (f * 0.05 + i / 3 + ph) % 1; return <ellipse key={i} cx={-260 - k * 260} cy={-20 - k * 60} rx={60 + k * 120} ry={26 + k * 50} fill="#C8B490" opacity={(1 - k) * 0.3} />; })}
  </g>; };
// 3D сахнаға әскер қатары: n×m, бағыт hd, аралық dx/dz; жақын бірнешеуін үлкен Ride20-мен ауыстыруға болады (skip)
export const army3 = (o: {near?: (p: P3, sd: Side, n: number, gait: 0 | 1 | 2, flag?: string) => React.ReactNode; nearK?: number; X: number; Z: number; rows: number; cols: number; dx?: number; dz?: number; hd?: number; vx?: number; vz?: number; team?: 'kz' | 'nogai' | 'sib' | 'mog'; gait?: 0 | 1 | 2; flagEvery?: number; flag?: string; seed?: number; f: number; skip?: (i: number, j: number) => boolean}): O3[] => {
  const out: O3[] = []; const dx = o.dx ?? 260, dz = o.dz ?? 380; const hdr = ((o.hd ?? 90) * Math.PI) / 180; const fx = Math.sin(hdr), fz = Math.cos(hdr); const sxv = Math.cos(hdr), szv = -Math.sin(hdr);
  for (let i = 0; i < o.rows; i++) for (let j = 0; j < o.cols; j++) { if (o.skip?.(i, j)) continue; const n = (o.seed ?? 1) * 1000 + i * 97 + j; const jx = (rnd(n) - 0.5) * dx * 0.5, jz = (rnd(n + 5) - 0.5) * dz * 0.4;
    const a = (j - o.cols / 2) * dx + jx, b = -(i) * dz + jz; const X = o.X + a * sxv + b * fx + (o.vx ?? 0) * o.f, Z = o.Z + a * szv + b * fz + (o.vz ?? 0) * o.f;
    const sd = side3(n, o.team); const flag = o.flagEvery && (i * o.cols + j) % o.flagEvery === 3 ? o.flag ?? '#2A7AB8' : undefined;
    out.push({X, Z, hd: o.hd ?? 90, r: (p) => p.k < 0.012 ? null : o.near && p.k > (o.nearK ?? 0.22) ? o.near(p, sd, n, o.gait ?? 2, flag) : p.sq < 0.55 ? <SilEnd x={p.x} y={p.y} s={p.k * 0.95} view={p.away ? 'back' : 'front'} coat={sd.coat} mane={sd.mane} cloth={sd.cloth} hat={sd.hat} dulga={sd.hatK === 'dulga'} spear={sd.spear} pinto={sd.pinto} ph={rnd(n + 9)} gait={o.gait ?? 2} flag={flag} /> : <SilRider x={p.x} y={p.y} s={p.k * 0.95} fc={p.fc} sq={p.sq} sd={sd} ph={rnd(n + 9)} gait={o.gait ?? 2} flag={flag} />}); }
  return out; };
// ── төбеден: салт атты (ұзындығы ≈ 64 бірлік), бағыт a (°, 0 — оңға)
export const TopRider: React.FC<{x: number; y: number; a: number; sd: Side; ph?: number; gait?: 0 | 1 | 2; s?: number; flag?: string; sun?: [number, number]}> = ({x, y, a, sd, ph = 0, gait = 2, s = 1, flag, sun = [16, 11]}) => {
  const f = useCurrentFrame(); const t = (f * (gait === 2 ? 0.08 : 0.03) + ph) % 1; const w = Math.sin(t * Math.PI * 2); const L = gait === 2 ? 9 : 4;
  // төбеден ат: кең кеуде мен сауыр (бөшке тәрізді), жіңішке мойын, сына бас, құлақтар; құйрық желбірейді
  const horse = <g><path d={`M -34 0 Q -34 -12 -20 -13 Q 0 -15 14 -12 Q 24 -10 26 -5 L 40 -4 Q 52 -5 56 -2 Q 60 0 56 2 Q 52 5 40 4 L 26 5 Q 24 10 14 12 Q 0 15 -20 13 Q -34 12 -34 0 Z`} fill={sd.coat} stroke={INK} strokeWidth={1.3} />
    <path d="M -28 -6 Q -10 -9 10 -7" stroke="#FFF" strokeWidth={3} opacity={0.15} fill="none" /><path d="M 52 -4 l 5 -4 M 52 4 l 5 4" stroke={INK} strokeWidth={1.6} />
    <path d={`M -34 0 Q -46 ${w * 4} -58 ${w * 7}`} stroke={sd.mane ?? '#16100C'} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M 18 0 L 44 0" stroke={sd.mane ?? '#16100C'} strokeWidth={3} />
    {sd.pinto && <path d="M -26 -8 Q -14 -12 -8 -4 Q -12 8 -24 6 Z M 2 6 Q 10 2 14 8 Q 8 12 2 10 Z" fill="#F2EEE6" />}</g>;
  const legs = <g stroke={darken(sd.coat, 0.4)} strokeWidth={4} strokeLinecap="round">{[[-22, 1], [18, -1]].map(([lx, k], i) => <g key={i}><path d={`M ${lx} -10 l ${w * L * k} -3`} /><path d={`M ${lx} 10 l ${-w * L * k} 3`} /></g>)}</g>;
  return <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`}>
    <g transform={`translate(${sun[0]},${sun[1]})`} opacity={0.32}><g transform="scale(1.05,1.1)">{legs}{horse}</g><ellipse cx={-2} cy={0} rx={10} ry={13} fill="#000" />{flag && <path d="M -6 0 L -60 40" stroke="#000" strokeWidth={4} />}</g>
    {legs}{horse}
    <path d="M -4 -20 L 0 -20 L 0 20 L -4 20 Z" fill="#3A2418" /><path d="M -10 -16 Q 4 -18 8 0 Q 4 18 -10 16 Q -16 0 -10 -16 Z" fill={sd.cloth} stroke={INK} strokeWidth={1.3} /><path d="M 0 -13 L 12 -10 M 0 13 L 12 10" stroke={sd.cloth} strokeWidth={5} strokeLinecap="round" />
    <circle cx={-1} cy={0} r={7.5} fill={sd.hat} stroke={INK} strokeWidth={1.2} />{sd.hatK === 'dulga' && <circle cx={-1} cy={0} r={1.8} fill="#E8ECF0" />}
    {sd.spear && <path d="M -24 14 L 40 -16" stroke="#5A3A1E" strokeWidth={2.2} />}{sd.spear && <path d="M 40 -16 l 8 -4 l -6 6 Z" fill="#D6DCE2" />}
    {flag && <path d={`M -4 0 Q ${-20} ${-10 + Math.sin(f * 0.25 + ph * 9) * 6} -36 ${-6 + Math.sin(f * 0.25 + ph * 9 + 1) * 8} L -34 14 Q -20 12 -4 10 Z`} fill={flag} stroke={INK} strokeWidth={1} />}
  </g>; };
// төбеден әскер: колонналар; бағыт a, жылдамдық v (бірлік/кадр)
export const TopArmy: React.FC<{x: number; y: number; a?: number; rows: number; cols: number; dx?: number; dy?: number; v?: number; team?: 'kz' | 'nogai' | 'sib' | 'mog'; seed?: number; gait?: 0 | 1 | 2; flagEvery?: number; flag?: string; dust?: boolean}> = ({x, y, a = 0, rows, cols, dx = 34, dy = 78, v = 3, team = 'kz', seed = 1, gait = 2, flagEvery = 0, flag = '#2A7AB8', dust = true}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${a}) translate(${f * v},0)`}>
    {dust && <g opacity={0.55}>{Array.from({length: 26}).map((_, i) => { const k = (f * 0.01 + i / 26) % 1; return <ellipse key={i} cx={-rows * dy * 0.5 - 60 - k * 900 - f * v * 0.0} cy={(rnd(i * 3 + seed) - 0.5) * cols * dx * 1.1} rx={120 + k * 260} ry={60 + k * 140} fill="#D8C49A" opacity={(1 - k) * 0.35} />; })}</g>}
    {Array.from({length: rows * cols}).map((_, n) => { const i = Math.floor(n / cols), j = n % cols; const id = seed * 1000 + n; const sd = side3(id, team);
      return <TopRider key={n} x={-i * dy + (rnd(id) - 0.5) * dy * 0.3} y={(j - cols / 2) * dx + (rnd(id + 3) - 0.5) * dx * 0.3} a={(rnd(id + 7) - 0.5) * 8} sd={sd} ph={rnd(id + 11)} gait={gait} flag={flagEvery && n % flagEvery === 5 ? flag : undefined} />; })}
  </g>; };
// төбеден дала: шөп текстурасы, бедер көлеңкесі, өзен, жол, бұталар
export const AerialField: React.FC<{id: string; g?: 'gold' | 'green' | 'dry' | 'snow'; river?: string; road?: string; seed?: number; w?: number; h?: number}> = ({id, g = 'gold', river, road, seed = 1, w = 6000, h = 4000}) => {
  const C = {gold: ['#C8A868', '#A88A4A', '#E0C488'], green: ['#8AA860', '#6A8A44', '#A8C478'], dry: ['#C4B084', '#A8946A', '#DCCAA0'], snow: ['#E8ECEE', '#C8D0D6', '#F8FAFA']}[g];
  return <g>
    <defs><filter id={`${id}n`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0025" numOctaves={3} seed={seed} /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0  0 0 0 0.35 -0.1" /></filter>
      <filter id={`${id}m`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={seed + 3} /><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.4 -0.1" /></filter></defs>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C[0]} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} filter={`url(#${id}m)`} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} filter={`url(#${id}n)`} />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={(rnd(seed + i) - 0.5) * w} cy={(rnd(seed + i + 40) - 0.5) * h} rx={200 + rnd(i) * 500} ry={120 + rnd(i + 3) * 300} fill={i % 2 ? C[2] : C[1]} opacity={0.22} transform={`rotate(${rnd(i + 9) * 180},${(rnd(seed + i) - 0.5) * w},${(rnd(seed + i + 40) - 0.5) * h})`} />)}
    {road && <path d={road} stroke="#A89068" strokeWidth={90} fill="none" opacity={0.45} strokeLinecap="round" />}
    {river && <g><path d={river} stroke="#5A6A4A" strokeWidth={130} fill="none" opacity={0.5} strokeLinecap="round" /><path d={river} stroke="#4A7A9A" strokeWidth={80} fill="none" strokeLinecap="round" /><path d={river} stroke="#8AB8D0" strokeWidth={24} fill="none" opacity={0.5} strokeDasharray="60 90" /></g>}
    {Array.from({length: 260}).map((_, i) => { const xx = (rnd(seed * 7 + i) - 0.5) * w, yy = (rnd(seed * 9 + i) - 0.5) * h; return <g key={'b' + i}><ellipse cx={xx + 9} cy={yy + 6} rx={12} ry={8} fill="#000" opacity={0.18} /><circle cx={xx} cy={yy} r={7 + rnd(i) * 7} fill={g === 'snow' ? '#9AA49A' : '#7A8A52'} opacity={0.75} /></g>; })}
  </g>; };
