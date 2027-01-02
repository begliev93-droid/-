// ep25 сахналары: Орбұлақ шатқалы (Жоңғар Алатауы) — 2D фон және 3D бөліктер: жартас қабырғасы, ор + топырақ үйінді,
// мылтық түтіні, домалаған тас, күрек; жоңғар ордасы (киіз шатыр, сары-қызыл ту).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import type {O3} from '../ep21/sets21';
import {proj, Cam3} from '../lib/s3/orbit';

const INK = '#3A2A1E';
// 2D: тар шатқал — екі жағында биік жартас, ортасында өзен, алыста қарлы шыңдар; t: dawn | day | dusk | night
export const Gorge: React.FC<{t?: 'dawn' | 'day' | 'dusk' | 'night'; id?: string; w?: number; children?: React.ReactNode; dust?: number}> = ({t = 'day', id = 'gz', w = 1, children, dust = 0}) => { const f = useCurrentFrame();
  const sk = {dawn: ['#3A4A7A', '#E8A27A', '#F8DCB0'], day: ['#4A88C8', '#9CC8E6', '#E8EEE0'], dusk: ['#3A3A6A', '#D8866A', '#F6CC9C'], night: ['#121634', '#262A54', '#3A3452']}[t];
  const rock = t === 'night' ? ['#3A3A4A', '#2A2A38'] : t === 'dusk' ? ['#8A6A5A', '#6A4A44'] : ['#9A8A78', '#766656']; const gr = t === 'night' ? '#2A3430' : t === 'dusk' ? '#9A8058' : '#B0A068';
  const cx = 960, gap = 260 * w;
  return <g><defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sk[0]} /><stop offset="0.7" stopColor={sk[1]} /><stop offset="1" stopColor={sk[2]} /></linearGradient>
    <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={rock[1]} /><stop offset="1" stopColor={rock[0]} /></linearGradient><filter id={`${id}b`}><feGaussianBlur stdDeviation={2.5} /></filter></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    {/* алыстағы қарлы шыңдар */}
    <path d="M 500 620 L 700 380 L 820 470 L 960 300 L 1110 460 L 1230 390 L 1420 620 Z" fill={t === 'night' ? '#4A4A6A' : '#A8AEC0'} filter={`url(#${id}b)`} />
    <path d="M 700 380 L 740 430 L 770 410 L 820 470 L 860 420 L 960 300 L 1000 360 L 1040 340 L 1110 460 L 1150 420 L 1230 390 L 1190 440 Z" fill="#F4F6FA" opacity={t === 'night' ? 0.4 : 0.9} />
    {/* шатқал түбі: жайылым + өзен */}
    <path d={`M ${cx - gap} 640 L ${cx + gap} 640 L 1920 1080 L 0 1080 Z`} fill={gr} />
    <path d={`M ${cx - 20} 640 Q ${cx + 30} 760 ${cx - 40} 880 Q ${cx - 120} 1000 ${cx - 60} 1080 L ${cx + 60} 1080 Q ${cx} 1000 ${cx + 60} 880 Q ${cx + 110} 760 ${cx + 10} 640 Z`} fill={t === 'night' ? '#2A3A5A' : '#6AA0C0'} opacity={0.85} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${cx - 30 + (rnd(i) - 0.5) * 40} ${700 + i * 50 + ((f * 2) % 50)} l 20 0`} stroke="#E8F4FA" strokeWidth={3} opacity={0.5} />)}
    {/* сол жақ жартас: жақын жерде кеңейеді (перспектива) */}
    <path d={`M 0 0 L ${cx - gap - 140} 0 L ${cx - gap - 60} 260 L ${cx - gap - 90} 420 L ${cx - gap} 640 L ${cx - gap - 560} 1080 L 0 1080 Z`} fill={`url(#${id}r)`} stroke={INK} strokeWidth={4} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${20 + i * 50} ${120 + rnd(i) * 800} l ${60 + rnd(i * 3) * 80} ${20 + rnd(i * 5) * 50}`} stroke={INK} strokeWidth={3} opacity={0.35} />)}
    <path d={`M 0 1080 L ${cx - gap - 560} 1080 L ${cx - gap} 640`} stroke="#5A4A3A" strokeWidth={14} fill="none" opacity={0.4} />
    {/* оң жақ жартас */}
    <path d={`M 1920 0 L ${cx + gap + 140} 0 L ${cx + gap + 60} 280 L ${cx + gap + 100} 430 L ${cx + gap} 640 L ${cx + gap + 560} 1080 L 1920 1080 Z`} fill={`url(#${id}r)`} stroke={INK} strokeWidth={4} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${1900 - i * 50} ${140 + rnd(i + 20) * 800} l ${-60 - rnd(i * 7) * 80} ${20 + rnd(i * 9) * 50}`} stroke={INK} strokeWidth={3} opacity={0.35} />)}
    {/* арша бұталары */}
    {[[560, 760], [1360, 770], [700, 700], [1240, 700]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={50} ry={28} fill={t === 'night' ? '#1E2A24' : '#3A5A2A'} stroke={INK} strokeWidth={2} /></g>)}
    {dust > 0 && Array.from({length: 10}).map((_, i) => { const tt = ((f * 0.4 + i * 26) % 240) / 240; return <ellipse key={i} cx={cx - 200 + i * 44} cy={630 - tt * 60} rx={80 + tt * 120} ry={30 + tt * 40} fill="#C8B490" opacity={dust * 0.4 * (1 - tt)} />; })}
    {children}</g>;
};
// 3D жартас қабырғасы (нағыз перспектива): X бойындағы тік бет, z1..z2 аралығы, биіктігі H; side −1 — сол қабырға (беті +X-ке), +1 — оң;
// үсті жалпақ (жартас басы, сарбаздар тұрады). Камера қабырғаның сыртында болса, сызылмайды (кино декорациясы сияқты).
export const GorgeWall3d = (c: Cam3, X: number, z1: number, z2: number, side: 1 | -1, H = 1500, col = '#8A7A68', seed = 1): O3 | null => {
  const camX = (c.cx ?? 0) - c.dist * Math.sin((c.ang * Math.PI) / 180); if (side < 0 ? camX < X - 40 : camX > X + 40) return null;
  return {X, Z: (z1 + z2) / 2, r: () => { const P = (x: number, z: number, y: number) => proj(c, x, z, y); const a = P(X, z1, 0), b = P(X, z2, 0), cc = P(X, z2, H), d = P(X, z1, H);
    if (Math.min(a.z, b.z) < 60) return null; const o = side * 900; const e = P(X + o, z2, H), g = P(X + o, z1, H); const sh = (v: {x: number; y: number}) => `${v.x},${v.y}`;
    const L = (t: number, u: number) => { const zz = z1 + (z2 - z1) * t; return P(X, zz, H * u); };
    const N = 5; const top = Array.from({length: N + 1}).map((_, i) => { const t = i / N; const zz = z1 + (z2 - z1) * t; const hh = H + (i === 0 || i === N ? 0 : (rnd(seed * 11 + i) - 0.3) * 260); return P(X, zz, hh); });
    const tone = 0.9 + rnd(seed * 13) * 0.2;
    return <g><polygon points={[a, b, ...top.slice().reverse()].map(sh).join(' ')} fill={col} style={{filter: `brightness(${tone})`}} />
      {[0.18, 0.42, 0.7].map((u, i) => { const p1 = L(0, u + (rnd(seed + i * 5) - 0.5) * 0.06), p2 = L(1, u + (rnd(seed + i * 9) - 0.5) * 0.06); return <path key={'s' + i} d={`M ${sh(p1)} L ${sh(p2)}`} stroke="#5A4A3A" strokeWidth={Math.max(1, 10 * a.k)} opacity={0.18} />; })}
      <polyline points={top.map(sh).join(' ')} fill="none" stroke={INK} strokeWidth={Math.max(1, 3 * a.k)} />
      <path d={`M ${sh(a)} L ${sh(b)}`} stroke="#3A2A1E" strokeWidth={Math.max(1, 14 * a.k)} opacity={0.25} />
      {[0.25, 0.6].map((u, i) => { const p1 = L(rnd(seed + i) * 0.5, u), p2 = L(0.5 + rnd(seed + i * 3) * 0.5, u + (rnd(seed * 7 + i) - 0.5) * 0.15); return <path key={i} d={`M ${sh(p1)} L ${sh(p2)}`} stroke={INK} strokeWidth={Math.max(1, 4 * a.k)} opacity={0.3} />; })}
      {(() => { const p1 = L(rnd(seed * 5), 0), p2 = L(rnd(seed * 5) + 0.05, 0.9); return <path d={`M ${sh(p1)} L ${sh(p2)}`} stroke={INK} strokeWidth={Math.max(1, 3 * a.k)} opacity={0.35} />; })()}
      {c.h < H + 100 ? null : <polygon points={[d, cc, e, g].map(sh).join(' ')} fill={col} stroke={INK} strokeWidth={Math.max(1, 2 * a.k)} style={{filter: 'brightness(1.12)'}} />}
      <polygon points={[d, cc, e, g].map(sh).join(' ')} fill="#000" opacity={0} /></g>; }}; };
// ор + үйінді: W — ұзындығы (X бойынша), прогресс dig 0..1 (қазылып жатыр)
export const Trench3d = (X: number, Z: number, W = 1200, dig = 1, night = false): O3 => ({X, Z, r: (p) => { const k = p.k; const d = Math.max(0.05, dig);
  const earth = night ? '#3A2E24' : '#7A5A3A', earth2 = night ? '#2A2018' : '#5A3E26';
  return <g transform={`translate(${p.x},${p.y}) scale(${k})`}>
    <path d={`M ${-W / 2} 0 L ${W / 2} 0 L ${W / 2} ${40 * p.fo + 10} L ${-W / 2} ${40 * p.fo + 10} Z`} fill="#1E1610" opacity={0.85 * d} />
    <path d={`M ${-W / 2} -4 Q ${-W / 4} ${-70 * d} 0 ${-64 * d} Q ${W / 4} ${-74 * d} ${W / 2} -4 Z`} fill={earth} stroke={INK} strokeWidth={4} />
    {Array.from({length: Math.round(W / 60)}).map((_, i) => <circle key={i} cx={-W / 2 + 30 + i * 60} cy={-20 * d - rnd(i) * 30 * d} r={6 + rnd(i * 3) * 6} fill={earth2} />)}</g>; }});
// мылтық түтіні (ақ бұлт), t0 — атылған кадр
export const Smoke3d = (X: number, Z: number, f: number, t0: number, Y = 160): O3 => ({X, Z, Y, r: (p) => { const t = f - t0; if (t < 0 || t > 90) return null; const a = t / 90;
  return <g transform={`translate(${p.x},${p.y}) scale(${p.k})`} opacity={1 - a}>{t < 4 && <circle r={40} fill="#FFE08A" />}
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={(i - 1.5) * 40 + a * 80} cy={-a * 120 - i * 10} r={50 + a * 120 + i * 10} fill="#EEE8DE" opacity={0.7} />)}</g>; }});
// домалаған тас
export const Rock3d = (X: number, Z: number, s = 1, Y = 0, rot = 0): O3 => ({X, Z, Y, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k * s}) rotate(${rot})`}>
  <path d="M -60 0 Q -70 -50 -20 -70 Q 40 -80 64 -30 Q 70 10 20 14 Q -40 18 -60 0 Z" fill="#8A8478" stroke={INK} strokeWidth={4} /><path d="M -30 -40 Q 0 -60 30 -44" stroke="#B8B2A6" strokeWidth={6} fill="none" /></g>});
// жоңғар туы: сары, қызыл жиек
export const DZ_FLAG = '#D8A02A';
