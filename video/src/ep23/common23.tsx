// ep23 ортақ: ep22 көмекшілері + жаңа кейіпкерлер + «кәдімгі өмірдегідей» қимыл:
// камера айналғанда кейіпкер арқасымен бұрылады (p2 BK), жүреді, жұмыс істейді, бір-біріне қарайды — сурет сияқты қатып қалмайды.
import React from 'react';
import {rnd} from '../lib/util';
import type {KF} from '../lib/p2/motion';
import {P3d, Any3d, O3} from '../ep21/sets21';
import {Guard} from '../ep22/cast22';
import {Folk} from '../ep14/kosh14';
import {Russ, Warrior, BukharaW} from './cast23';
import {look, fidget} from '../ep22/common22';
export * from '../ep22/common22';
export {L23, Tauekel, TauekelW, Esim21, Esim33, Abdolla, Erbol27, Erbol42, Zhomart59, Zhomart74, Saule, Daulet, Ulzhan, Bakai, Qul, Stepanov, Piri, Baker, Smith, Tilmash,
  Warrior, Elder, BukharaW, Russ, Musket, Scroll, Nan} from './cast23';
export * from './sets23';
export {Samarkand, SnowSteppe, GateNear, SauranBazaar as Bazaar} from '../ep19/sets19';
export {Bow} from '../ep15/sets15';
export {Snow} from '../lib/fx';
export {Besik, Swaddle} from '../ep18/sets18';

// тербелетін қимыл (қолмен соғу, күрек, тербету): a↔b, period кадр
export const osc = (a: number, b: number, period = 24, len = 900, ph = 0): KF => { const o: KF = []; for (let t = -ph; t < len; t += period / 2) o.push([Math.max(0, t), (Math.round((t + ph) / (period / 2)) % 2) ? b : a]); return o; };
// күзет қатары (3D): найзалы сарбаздар; бұрышы шектелмейді — камера артына шыққанда арқасы көрінеді
export const guards3 = (X: number, Z: number, n: number, dx: number, hd: number, seed = 1, bukhara = false, dz = 0): O3[] => Array.from({length: n}).map((_, i) =>
  ({X: X + i * dx, Z: Z + i * dz, hd, r: (p) => <Guard i={seed * 10 + i} bukhara={bukhara} x={p.x} y={p.y} s={p.k} yaw={p.yaw} head={look(seed * 10 + i, 0, 14)} emo="stern" />}));
// жүріп бара жатқан кейіпкер: hd бағытымен f кадрда v бірлік/кадр жылжиды
export const walk3 = (C: React.FC<any>, X: number, Z: number, hd: number, f: number, v = 2.6, props: Record<string, unknown> = {}, sc = 1): O3 => { const r = (hd * Math.PI) / 180;
  return P3d(C, X + Math.sin(r) * v * f, Z + Math.cos(r) * v * f, hd, {pose: 'walk', walkSp: 0.15 * (v / 2.6), ...props} as any, sc); };
// тірі жұрт: біреулері жүріп өтеді, біреулері сөйлесіп тұрады (бір-біріне қарайды), бала жүгіреді
const KINDS = ['man', 'woman', 'oldman', 'boy', 'man', 'oldwoman', 'girl', 'woman'] as const;
export const life3 = (cx: number, cz: number, n: number, R: number, seed: number, f: number): O3[] => Array.from({length: n}).map((_, i) => { const k = KINDS[Math.floor(rnd(seed * 11 + i) * KINDS.length)];
  const C = ((p: any) => <Folk i={seed * 50 + i} kind={k} {...p} />) as any; const X = cx + (rnd(seed + i * 3) - 0.5) * 2 * R, Z = cz + (rnd(seed + i * 7) - 0.5) * R; const mode = rnd(seed * 5 + i);
  if (mode < 0.4) { const hd = rnd(seed * 9 + i) > 0.5 ? 90 : 270; const kid = k === 'boy' || k === 'girl'; return walk3(C, X - (hd === 90 ? 1 : -1) * 120, Z, hd, f, kid ? 4.4 : 2.2 + rnd(i) * 0.8, kid ? {pose: 'run', walkSp: 0.3} : {}, 0.95); }
  // жұптасып сөйлесу: көршісіне қарайды
  const hd = i % 2 ? 90 + (rnd(i) - 0.5) * 30 : 270 + (rnd(i) - 0.5) * 30;
  return P3d(C, X, Z, hd, {emo: mode > 0.8 ? 'smile' : 'calm', head: look(seed * 50 + i, 0, 16), voice: undefined, A: {sh: fidget(seed * 50 + i), el: osc(20, 60, 40 + (i % 3) * 10, 900, i * 7)}} as any, 0.95); });
// мылтықты орыс күзеті (3D)
export const russ3 = (X: number, Z: number, n: number, dx: number, hd: number, seed = 1, dz = 0): O3[] => Array.from({length: n}).map((_, i) =>
  P3d(((p: any) => <Russ i={seed * 10 + i} {...p} />) as any, X + i * dx, Z + i * dz, hd, {emo: 'stern', head: look(seed * 10 + i + 3, 0, 12)} as any));
// жауынгерлер жаттығады: садақ тартады, қылыш сермейді
export const drill3 = (cx: number, cz: number, n: number, R: number, seed: number): O3[] => Array.from({length: n}).map((_, i) => { const p0 = i * 11;
  return P3d(((p: any) => <Warrior i={seed * 20 + i} {...p} />) as any, cx + (i - (n - 1) / 2) * R, cz + (i % 2) * 160, 180 + (rnd(i + seed) - 0.5) * 40,
    {emo: 'determined', A: {sh: osc(30, 150, 36 + (i % 3) * 8, 900, p0), el: osc(80, 10, 36 + (i % 3) * 8, 900, p0)}, head: look(seed * 20 + i, 0, 8)} as any); });
// бұхар сарбаздары (3D) — жаяу, қозғалып тұрады
export const btroops3 = (cx: number, cz: number, n: number, R: number, seed = 1, hd = 0): O3[] => Array.from({length: n}).map((_, i) =>
  P3d(((p: any) => <BukharaW i={seed * 30 + i} {...p} />) as any, cx + (rnd(seed * 3 + i * 5) - 0.5) * 2 * R, cz + (rnd(seed * 5 + i * 9) - 0.5) * R, hd + (rnd(i * 2 + seed) - 0.5) * 40, {emo: 'stern', head: look(seed * 30 + i, 0, 16), A: {sh: fidget(seed * 30 + i)}} as any));
export {Any3d};
// ішкі сахна 3D: артқы 2D бөлме камерамен бірге жылжиды (параллакс), кейіпкерлер — Stage3-те (камера айналса, бұрылады, арқасы көрінеді)
import {Stage3, Cam3} from '../ep21/sets21';
export const In3: React.FC<{c: Cam3; back: React.ReactNode; objs: O3[]; par?: number; front?: React.ReactNode; zb?: number; a0?: number}> = ({c, back, objs, par = 0.55, front, zb = 1.16, a0 = 0}) => {
  const dx = -(((c.ang - a0 + 540) % 360) - 180) * 19 * par; const z = zb + (1300 - c.dist) / 5000;
  return <><g transform={`translate(${960 + dx},540) scale(${z}) translate(-960,-540)`}>{back}</g><Stage3 cam={c} objs={objs} />{front}</>; };

// жақын тұрған әскер — сурет-силуэт емес, нағыз ат + жауынгер (бүйір / алды / арты)
import {army3 as army3base} from '../lib/s3/army';
import {R3d as R3dB} from '../ep21/sets21';
const GT = ['stand', 'walk', 'gallop'] as const;
export const army3 = (o: Parameters<typeof army3base>[0]) => army3base({...o, near: (p, sd, n, g) =>
  R3dB(((pp: any) => <Warrior i={n % 97} {...pp} />) as any, 0, 0, 0, GT[g], {coat: sd.coat, mane: sd.mane, pinto: sd.pinto ? 0.6 : 0, phase: (n % 13) / 13}, {emo: 'determined'}, 0.95, 'an' + n).r(p)});
