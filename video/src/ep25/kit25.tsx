// ep25 кадр көмекшілері: мылтықшылар, жоңғар атты әскері, Орбұлақ шатқалы (3D), ат түстері
import React from 'react';
import {rnd} from '../lib/util';
import {P3d, R3d, O3, Warrior, Dz, Musket, look, fidget, osc, GorgeWall3d, Trench3d, Smoke3d, Rock3d} from './common25';
import {F, D} from './h';
import type {Cam3} from '../lib/s3/orbit';

export const kk = () => F() / D();
// аттар: Жәңгірдің қара торы аты, Жалаңтөстің ақ боз аты, Ақанның жирені, Батыр қонтайшының сары аты
export const ZH_H = {coat: '#3A2418', mane: '#140C08', socks: 1, blaze: 'star' as const, tack: {blanket: '#1E3A6A', orn: '#D9AE4A'}};
export const JT_H = {coat: '#E0DAD0', mane: '#B8B0A4', socks: 0, tack: {blanket: '#3A4A2A', orn: '#B8963A'}};
export const AQ_H = {coat: '#A8582A', mane: '#6A2E14', socks: 2, blaze: 'blaze' as const};
export const BT_H = {coat: '#C8A060', mane: '#5A3A1E', socks: 0, tack: {blanket: '#8A2A1E', orn: '#E8C860'}};
// мылтық: иықта (тік) немесе көздеп тұр (алға)
export const gunRest = <g transform="rotate(170) translate(0,-30)"><Musket s={0.9} /></g>;
export const gunAim = (smoke = 0) => <g transform="rotate(180) translate(0,170)"><Musket s={0.9} smoke={smoke} /></g>;
export const AIM = {A: {sh: 80, el: 8, hand: 'hold' as const}, B: {sh: 62, el: 40, hand: 'hold' as const}};
// мылтықшылар қатары (ор артында): fire — атылған кадр (әр адамға сәл кешігу)
export const muskets3 = (X: number, Z: number, n: number, dx: number, hd: number, seed: number, f: number, fire = -999, aim = true, sc = 1): O3[] => {
  const out: O3[] = [];
  for (let i = 0; i < n; i++) { const t0 = fire + Math.floor(rnd(seed + i) * 8); const x = X + i * dx + (rnd(seed * 3 + i) - 0.5) * 40, z = Z + (i % 2) * 70;
    const sm = f >= t0 && f < t0 + 20 ? 1 : 0;
    out.push(P3d(((p: any) => <Warrior i={seed * 10 + i} {...p} />) as any, x, z, hd, aim ? {emo: 'determined', ...AIM, item: gunAim(sm), head: look(seed * 10 + i, 0, 4)} as any : {emo: 'stern', A: {sh: 14, el: 40, hand: 'hold'}, item: gunRest, head: look(seed * 10 + i, 0, 12)} as any, sc));
    if (fire > -999) out.push(Smoke3d(x + 30, z + 200, f, t0, 260)); }
  return out; };
// жаяу жауынгерлер (күрек, садақ, қылыш) — тірі
export const foot3 = (cx: number, cz: number, n: number, R: number, seed: number, hd = 180, emo = 'determined'): O3[] => Array.from({length: n}).map((_, i) =>
  P3d(((p: any) => <Warrior i={seed * 20 + i} {...p} />) as any, cx + (rnd(seed + i * 3) - 0.5) * 2 * R, cz + (rnd(seed + i * 7) - 0.5) * R, hd + (rnd(i + seed) - 0.5) * 50, {emo, head: look(seed * 20 + i, 0, 16), A: {sh: fidget(seed * 20 + i)}} as any));
// жоңғар атты әскері: тұрған / жүріп келе жатқан
export const dzRiders = (cx: number, cz: number, rows: number, cols: number, dx: number, dz: number, hd: number, seed: number, gait: 'stand' | 'walk' | 'gallop' = 'walk', f = 0, v = 0, emo = 'angry'): O3[] => {
  const out: O3[] = []; const r = (hd * Math.PI) / 180;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const n = seed * 100 + i * cols + j; const x = cx + (j - (cols - 1) / 2) * dx + (rnd(n) - 0.5) * dx * 0.4 + Math.sin(r) * v * f, z = cz + i * dz + (rnd(n + 3) - 0.5) * dz * 0.3 + Math.cos(r) * v * f;
    out.push(R3d(((p: any) => <Dz i={n % 97} {...p} />) as any, x, z, hd, gait, {coat: ['#8A5A2E', '#3A2A1E', '#C8A060', '#6A4A2A', '#9A8A7A', '#2A1E16'][n % 6], mane: '#1E140C', phase: (n % 11) / 11}, {emo}, 0.9, 'dz' + n)); }
  return out; };
// Орбұлақ шатқалы (3D): екі жақта жартас қабырғалары Z0..Z1 бойы, ені W; ор Z=0 тұсында
export const gorge3 = (c: Cam3, W = 900, Z0 = -1200, Z1 = 4200, night = false, trench = 1): O3[] => { const col = night ? '#4A4A5A' : '#8A7A68'; const out: O3[] = [];
  for (let z = Z0; z < Z1; z += 400) { const sd = Math.round(z / 400) + 50; for (const side of [-1, 1] as const) { const w = GorgeWall3d(c, side * W, z, z + 400, side, 1500, side < 0 ? col : '#7E6E5E', sd * (side + 3)); if (w) out.push(w); } }
  if (trench > 0) { out.push(Trench3d(-300, 0, 700, trench, night)); out.push(Trench3d(320, 0, 700, trench, night)); }
  return out; };
// жартас басындағы садақшылар/тас домалатушылар (жоғарыда Y)
export const cliffMen = (X: number, Z: number, n: number, dz: number, hd: number, seed: number, Y = 1500, throwing = false): O3[] => Array.from({length: n}).map((_, i) => ({X: X + (rnd(seed + i) - 0.5) * 120, Z: Z + i * dz, Y,
  hd, r: (p: any) => <Warrior i={seed * 30 + i} x={p.x} y={p.y} s={p.k * 0.9} yaw={((p.yaw + 540) % 360) - 180} emo="determined" hinge={throwing ? 20 : 0} A={{sh: throwing ? osc(150, 60, 30, 900, i * 7) : 30, el: throwing ? 20 : 60, hand: 'fist'}} B={{sh: throwing ? osc(150, 60, 30, 900, i * 7) : 20, el: 20}} />}));
// домалаған тастар (жартастан түседі): f — кадр
export const rocks3 = (X: number, Z: number, n: number, seed: number, f: number, Y0 = 1500): O3[] => Array.from({length: n}).map((_, i) => { const t0 = Math.floor(rnd(seed + i) * 60); const t = Math.max(0, f - t0); const fall = Math.min(1, t / 40);
  const side = X < 0 ? 1 : -1; return Rock3d(X + side * fall * 260 + side * Math.max(0, t - 40) * 6, Z + (rnd(seed * 3 + i) - 0.5) * 1400, 0.9 + rnd(i) * 0.9, Y0 * (1 - fall * fall), t * 9 * side); });
export {D};
