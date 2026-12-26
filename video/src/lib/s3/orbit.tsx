// 3-маусым: «3D камера». Сахна жер жазықтығында (X — оңға, Z — алға), камера центрді айналып (ang), жақындап (dist), көтеріліп (h) түсіреді.
// Әр нысан проекцияланады: масштаб, экрандағы орны, кейіпкердің камераға қатысты бұрылысы (yaw), аттың бағыты мен қысқаруы.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../util';
import {darken, lighten} from '../p2/face';
import {Sky20, Range, Hills, T20, Grass} from '../s2/world';

const rad = (d: number) => (d * Math.PI) / 180;
export type Cam3 = {ang: number; dist: number; h: number; cx?: number; cz?: number; F?: number; hy?: number; roll?: number};
export const proj = (c: Cam3, X: number, Z: number, Y = 0) => { const a = rad(c.ang); const dx = X - (c.cx ?? 0), dz = Z - (c.cz ?? 0);
  const z = c.dist + dx * Math.sin(a) + dz * Math.cos(a); const x = dx * Math.cos(a) - dz * Math.sin(a); const F = c.F ?? 1100; const k = F / Math.max(z, 40);
  return {x: 960 + x * k, y: (c.hy ?? 560) + (c.h - Y) * k, k, z}; };
// нысанның бағыты hd (°): 0 — алыс (+Z), 90 — оңға (+X), 180 — камераға (ang=0 кезде)
export const turn = (c: Cam3, hd: number) => { const r = rad(hd - c.ang); const sr = Math.sin(r), cr = Math.cos(r);
  const yaw = Math.max(-90, Math.min(90, (Math.atan2(sr, -cr) * 180) / Math.PI)); return {yaw, fc: (sr >= 0 ? 1 : -1) as 1 | -1, sq: Math.max(0.34, Math.abs(sr)), away: cr > 0.2}; };
export type P3 = {x: number; y: number; k: number; z: number; yaw: number; fc: 1 | -1; sq: number; away: boolean; fo: number};
export type O3 = {X: number; Z: number; hd?: number; Y?: number; r: (p: P3) => React.ReactNode};
export const Stage3: React.FC<{cam: Cam3; objs: O3[]}> = ({cam, objs}) => {
  const L = objs.map((o, i) => ({i, o, p: proj(cam, o.X, o.Z, o.Y ?? 0)})).filter(({p}) => p.z > 60 && p.x > -900 && p.x < 2820).sort((a, b) => b.p.z - a.p.z);
  return <g>{L.map(({i, o, p}) => <g key={i}>{o.r({...p, ...turn(cam, o.hd ?? 180), fo: Math.min(1, Math.max(0.05, cam.h / Math.max(60, p.z)))})}</g>)}</g>; };
// 3D сахна үшін көмекші: адам/ат масштабы (s=1 адам ≈ 440 бірлік)
export const at3 = (p: P3, base = 1) => p.k * base;
// көкжиек: аспан + шексіздіктегі таулар (бұрылыс 1° ≈ F·π/180 px жылжиды) + жер
export const Back3: React.FC<{cam: Cam3; id: string; t?: T20; sun?: [number, number] | false; g?: Grass; mount?: 'snow' | 'blue' | 'none'; clouds?: number; rays?: number; gc?: [string, string]}> = ({cam, id, t = 'gold', sun, g = 'gold', mount = 'blue', clouds = 5, rays = 0, gc}) => {
  const hy = cam.hy ?? 560; const shift = cam.ang * ((cam.F ?? 1100) * Math.PI / 180); const W = 2320; const tx = ((-shift % W) + W) % W;
  const GC: Record<string, [string, string]> = {gold: ['#C8A868', '#8A6A38'], green: ['#8AA860', '#4A6A2A'], dry: ['#C4B084', '#7A6A48'], night: ['#202C32', '#0A1014'], dusk: ['#A87A4A', '#4A341C']}; const gg = gc ?? GC[g];
  const tile = (el: React.ReactNode) => [-W, 0, W].map((o) => <g key={o} transform={`translate(${tx + o - W / 2 + 960 - 960},0)`}>{el}</g>);
  return <g>
    <Sky20 t={t} id={id + 's'} sun={sun === false ? false : sun ? [sun[0] - shift * 1, sun[1]] : [1500 - shift, 260]} clouds={clouds} pan={shift * 6} rays={rays} />
    {mount !== 'none' && <>{tile(<Range id={id + 'r1'} y={hy + 6} h={mount === 'snow' ? 300 : 170} c={t === 'night' ? '#1C2440' : t === 'dusk' ? '#6A4A6A' : '#9AA8C0'} seed={4} snow={mount === 'snow' ? 0.5 : 0} light={t === 'night' ? '#2A3456' : '#E8ECF4'} blur={2} />)}
      <Hills id={id + 'h2'} y={hy + 30} h={60} c={t === 'night' ? '#141C2A' : t === 'dusk' ? '#7A5A4A' : lighten(gg[0], 0.02)} c2={gg[0]} pan={shift} par={1} seed={5} /></>}
    <defs><linearGradient id={`${id}gg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lighten(gg[0], 0.08)} /><stop offset="0.25" stopColor={gg[0]} /><stop offset="1" stopColor={gg[1]} /></linearGradient></defs>
    <rect x={-400} y={hy + 8} width={2720} height={1400} fill={`url(#${id}gg)`} />
  </g>; };
// жердегі ұсақ нысандар (шөп, жусан, тас) — шынайы параллакс береді
export const scatter = (n: number, R: number, seed: number, kind: Grass = 'gold', cx = 0, cz = 0): O3[] => Array.from({length: n}).map((_, i) => {
  const X = cx + (rnd(seed + i * 3) - 0.5) * 2 * R, Z = cz + (rnd(seed + i * 7 + 1) - 0.5) * 2 * R; const ty = rnd(seed + i * 11); const c = kind === 'night' ? '#1A2428' : kind === 'green' ? '#4A6A2A' : kind === 'dusk' ? '#5A3E22' : '#7A6232'; const c2 = kind === 'night' ? '#2A3A40' : kind === 'green' ? '#8AAA5A' : '#C8B070';
  return {X, Z, r: (p) => { const s = p.k; if (s < 0.05) return null; const L = 34 * s * (0.6 + rnd(i) * 0.8);
    if (ty < 0.08) return <g><ellipse cx={p.x} cy={p.y} rx={26 * s} ry={9 * s} fill="#6A6458" /><ellipse cx={p.x - 6 * s} cy={p.y - 5 * s} rx={16 * s} ry={6 * s} fill="#A49E90" /></g>;
    if (ty < 0.3) return <g>{[-1, -0.5, 0, 0.5, 1].map((a, j) => <path key={j} d={`M ${p.x} ${p.y} q ${a * L * 0.3} ${-L * 0.5} ${a * L * 0.6} ${-L}`} stroke="#A8AC90" strokeWidth={Math.max(1, 2.4 * s)} fill="none" />)}<ellipse cx={p.x} cy={p.y - L * 0.5} rx={L * 0.5} ry={L * 0.3} fill="#9A9E84" opacity={0.6} /></g>;
    return <g>{[-0.8, -0.3, 0.2, 0.7].map((a, j) => <path key={j} d={`M ${p.x + a * 4 * s} ${p.y} Q ${p.x + a * 8 * s} ${p.y - L * 0.6} ${p.x + a * 16 * s} ${p.y - L}`} stroke={j % 2 ? c : c2} strokeWidth={Math.max(1, 2.2 * s)} fill="none" />)}</g>; }};
});
// уақыт бойы камера: [кадр, мән] кілттері (тегіс)
export const kf3 = (f: number, ks: [number, number][]) => { if (f <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (f <= ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; let t = (f - a) / Math.max(1, b - a); t = t * t * (3 - 2 * t); return va + (vb - va) * t; } return ks[ks.length - 1][1]; };
export const useF = () => useCurrentFrame();
