// ep22 ортақ: кейіпкерлер, 3D/2D сахна, «тірі» қимыл көмекшілері (камера қозғалса да кейіпкер қатып қалмайды), массовка
import React from 'react';
import {rnd} from '../lib/util';
import type {KF} from '../lib/p2/motion';
export * from './cast22';
export * from './sets22';
export {cam, P3d, H3d, R3d, Y3d, T3d, Any3d, Hearth3d, Trace3d, Kurgan3d, Bush3d, Air, Sepia, Shadow, Dolly, Cradle, aul3, herd3, sm, Light20, Stage3, Back3, scatter} from '../ep21/sets21';
export type {Cam3, O3, P3, T20, Grass} from '../ep21/sets21';
export {Ride20} from '../lib/s2/ride';
export {Horse20, GAIT_V} from '../lib/s2/horse';
export {Yurt20, Tu20, Dust20} from '../lib/s2/world';
export {Map20} from '../lib/s2/map';
export {army3, TopArmy, TopRider, AerialField, SilRider, coat3} from '../lib/s3/army';
export {Folk} from '../ep14/kosh14';
export {Staff} from '../ep18/sets18';
export {Dagger} from '../ep14/props14';
export {Spade} from '../ep20/common20';
export {YurtIn20, Throne, Jailau, Herd, KarizAul, Dastarkhan} from '../ep20/sets20';
export {Banner, Palace, SauranBazaar, Grade} from '../ep19/sets19';
export {Raise} from '../ep17/shotsA';
export {TopYurt, TopHerd, Shaft3d, Volley, Bed, Lamp} from '../ep21/common21';
export {Sc} from '../ep21/shotsA';
export {Camera} from '../lib/Camera';
export {NameTag, KeyWord} from '../lib/p2/overlay';
import {P3d, Any3d, O3} from '../ep21/sets21';
import {Guard, Warrior, Elder, BukharaW} from './cast22';
import {Folk} from '../ep14/kosh14';
// «тірі» бас: тыңдаушы басын бұрып, қарап тұрады (seed бойынша әр адам әртүрлі)
export const look = (seed: number, base = 0, amp = 18, len = 900): KF => { const o: KF = [[0, base]]; let t = 0, i = 0; while (t < len) { t += 30 + Math.floor(rnd(seed * 7 + i) * 50); o.push([t, base + (rnd(seed * 13 + i) - 0.5) * 2 * amp]); i++; } return o; };
// «тірі» қол: белге, кеудеге, төмен (ауысып тұрады)
export const fidget = (seed: number, len = 900): KF => { const o: KF = [[0, 6]]; let t = 0, i = 0; while (t < len) { t += 40 + Math.floor(rnd(seed * 3 + i) * 60); o.push([t, [6, 22, 12, 34, 4][Math.floor(rnd(seed * 5 + i) * 5)]]); i++; } return o; };
// күзет қатары (3D): найзалы сарбаздар, бастары ақырын бұрылады
export const guards3 = (X: number, Z: number, n: number, dx: number, hd: number, seed = 1, bukhara = false, dz = 0): O3[] => Array.from({length: n}).map((_, i) =>
  ({X: X + i * dx, Z: Z + i * dz, hd, r: (p) => <Guard i={seed * 10 + i} bukhara={bukhara} x={p.x} y={p.y} s={p.k} yaw={Math.max(-90, Math.min(90, p.yaw))} head={look(seed * 10 + i, 0, 14)} emo="stern" />}));
// халық (3D): әр жастағы адамдар, бастары, қолдары қозғалады
const KINDS = ['man', 'woman', 'oldman', 'boy', 'man', 'oldwoman', 'girl', 'woman'] as const;
export const folk3 = (cx: number, cz: number, n: number, R: number, seed = 1, hd = 180, emo = 'calm'): O3[] => Array.from({length: n}).map((_, i) => { const k = KINDS[Math.floor(rnd(seed * 11 + i) * KINDS.length)];
  return P3d(((p: any) => <Folk i={seed * 50 + i} kind={k} {...p} />) as any, cx + (rnd(seed + i * 3) - 0.5) * 2 * R, cz + (rnd(seed + i * 7) - 0.5) * R, hd + (rnd(i + seed) - 0.5) * 50, {emo, head: look(seed * 50 + i, 0, 20), A: {sh: fidget(seed * 50 + i)}} as any, 0.95); });
// сарбаздар тобы (жаяу, 3D)
export const troops3 = (cx: number, cz: number, n: number, R: number, seed = 1, hd = 180, bukhara = false): O3[] => Array.from({length: n}).map((_, i) =>
  P3d(((p: any) => bukhara ? <BukharaW i={seed * 30 + i} {...p} /> : <Warrior i={seed * 30 + i} {...p} />) as any, cx + (rnd(seed * 3 + i * 5) - 0.5) * 2 * R, cz + (rnd(seed * 5 + i * 9) - 0.5) * R, hd + (rnd(i * 2 + seed) - 0.5) * 40, {emo: 'stern', head: look(seed * 30 + i, 0, 16), A: {sh: fidget(seed * 30 + i)}} as any));
export const elders3 = (cx: number, cz: number, n: number, R: number, seed = 1, hd = 180): O3[] => Array.from({length: n}).map((_, i) =>
  P3d(((p: any) => <Elder i={seed * 20 + i} {...p} />) as any, cx + (i - (n - 1) / 2) * R, cz + Math.abs(i - (n - 1) / 2) * 60, hd, {emo: 'think', head: look(seed * 20 + i, 0, 16), A: {sh: fidget(seed * 20 + i + 3)}} as any));
