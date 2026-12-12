// ep14 ортақ: кастинг, салт атты (Ride), жер деңгейі, қосымша кейіпкерлер
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {Horse, HorseP} from '../lib/ayaz/animals';
import {L14} from './cast14';
export * from './cast14';
export const Y = 1010, SC = 1.15;
type CP = Omit<PersonP, 'look'>;
// салт атты: ат + адам (ride). hs — ат масштабы; адам ат масштабына сай
export const Ride: React.FC<{who: React.FC<CP>; x: number; y: number; s?: number; facing?: 1 | -1; walk?: number; horse?: Partial<HorseP>; p?: Partial<CP>; name?: string}> = ({who: W, x, y, s = 1, facing = 1, walk = 0, horse = {}, p = {}, name = 'rh'}) => {
  const ps = s * 1.12;
  return <g>
    <Horse x={x} y={y} s={s} facing={facing} walk={walk} saddle="kz" bridle reins="up" name={name} {...horse} />
    <W x={x - 18 * s * facing} y={y - 300 * s + 150 * ps} s={ps} pose="ride" yaw={70 * facing} shadow={false} A={{sh: 40, el: 50, hand: 'grip'}} B={{sh: 40, el: 50, hand: 'grip'}} {...p} />
  </g>; };
const old = (k: string, o: Partial<Look2['face']>, hat?: Look2['hat'], coat?: Partial<Look2['coat']>): Look2 => ({...L14[k], face: {...L14[k].face, ...o}, hat: hat ?? L14[k].hat, coat: {...L14[k].coat, ...(coat ?? {})}});
export const L14b: Record<string, Look2> = {
  aqsaqal1: old('zhigit1', {age: 0.9, beard: 'long', beardC: '#E2DED6', hair: '#D8D4CC', brow: '#CFCAC0'}, {kind: 'tymaq', c: '#3A2A1E', fur: '#E2D6C0', flaps: 'up'}, {kind: 'ton', c: '#B89A70', len: 135}),
  aqsaqal2: old('zhigit2', {age: 0.85, beard: 'full', beardC: '#B8B2A8', hair: '#A8A298'}, {kind: 'kalpak', c: '#E8E0CC', trim: '#2A2A2A'}, {kind: 'shapan', c: '#4A5A3A', trim: '#C8A04A', len: 110}),
  oldakzhol: old('akzhol', {age: 0.95, beard: 'long', beardC: '#EEEAE2', hair: '#E4E0D8', brow: '#D8D4CC', eye: 'hooded'}, {kind: 'tymaq', c: '#5A3A22', fur: '#E8DCC4', flaps: 'up'}, {kind: 'shapan', c: '#6A4A2A', trim: '#D9AE4A', len: 105}),
  taxman: old('guard', {beard: 'goatee', nose: 'hooked', eye: 'narrow'}, {kind: 'borik', c: '#123A2E', fur: '#1A1410', tall: 1.0}),
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L14b[k]} />;
export const Aqsaqal1 = mk('aqsaqal1'), Aqsaqal2 = mk('aqsaqal2'), OldAkzhol = mk('oldakzhol'), Taxman = mk('taxman');
