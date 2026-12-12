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
  berik: {h: 1.04, build: 'broad', face: {skin: '#C48A5E', shade: '#92583A', lip: '#A0584C', hair: '#1A120C', iris: '#2E1C10', jaw: 1.12, cheek: 1.05, long: 1.04, eye: 'narrow', eyeSize: 1.0, nose: 'straight', noseSize: 1.05, beard: 'short', browShape: 'bushy', browW: 1.1, age: 0.3},
    hat: {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.1},
    coat: {kind: 'shekpen', c: '#7E8690', mail: true, trim: '#5A3A1E', len: 120}, shirt: '#C8B898', pants: '#4A3A2A', boots: '#3A2418', belt: '#5A3A1E', buckle: '#C8A040', knife: true},
  qarulas: {h: 1.0, build: 'normal', face: {skin: '#BE865C', shade: '#8C5638', lip: '#9A5446', hair: '#1A120C', jaw: 1.05, eye: 'narrow', nose: 'broad', beard: 'stubble', browShape: 'straight', age: 0.35},
    hat: {kind: 'bandage', c: '#E8E0CC'},
    coat: {kind: 'shekpen', c: '#6A7078', mail: true, patch: true, len: 125}, shirt: '#B8A888', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  uazir: {h: 1.0, build: 'slim', face: {skin: '#D0A07C', shade: '#9E6C4C', lip: '#9A5A50', hair: '#8A847A', beardC: '#9A948A', iris: '#2A1A10', long: 1.15, jaw: 0.9, eye: 'hooded', eyeSize: 0.85, nose: 'hooked', noseSize: 1.12, beard: 'long', browShape: 'arched', browW: 1.0, age: 0.6},
    hat: {kind: 'salde', c: '#F2EEE4', c2: '#D8D0BC', tall: 1.0},
    coat: {kind: 'shapan', c: '#1E1E26', c2: '#5A1E2A', trim: '#A88A4A', len: 75}, shirt: '#E8E0CC', pants: '#2A2622', boots: '#2A1C12', sash: '#5A1E2A'},
  elshi: {h: 1.03, build: 'stout', face: {skin: '#D8A880', shade: '#A6744E', lip: '#A85E54', hair: '#14100C', iris: '#2A1A10', jaw: 1.15, cheek: 1.2, long: 0.95, eye: 'narrow', eyeSize: 0.85, eyeTilt: 0.1, nose: 'button', noseSize: 1.0, beard: 'thinMust', browShape: 'thin', cheekFat: 0.5},
    hat: {kind: 'oirat', c: '#2A4A6A', c2: '#3A2A20', tall: 1.0},
    coat: {kind: 'shekpen', c: '#2A5A8A', trim: '#E2B83A', orn: '#C8201E', len: 105}, shirt: '#E2D8C0', pants: '#2A2622', boots: '#3A1A14', sash: '#E2B83A'},
  oirat: {h: 1.02, build: 'broad', face: {skin: '#D4A27A', shade: '#A06C48', lip: '#A0584C', hair: '#14100C', jaw: 1.15, cheek: 1.2, eye: 'narrow', nose: 'button', beard: 'mustache', browShape: 'thin'},
    hat: {kind: 'oirat', c: '#5A2A20', c2: '#2A1E16'},
    coat: {kind: 'shekpen', c: '#6A3A2A', mail: true, trim: '#C8201E', len: 115}, shirt: '#D8CCB0', pants: '#2A2622', boots: '#3A1A14', belt: '#2A1E16'},
  salyqshy: {h: 1.02, build: 'stout', face: {skin: '#CC9268', shade: '#9A5E40', lip: '#9E544A', hair: '#14100C', iris: '#2A1A10', jaw: 1.18, cheek: 1.1, eye: 'narrow', eyeSize: 0.85, nose: 'hooked', noseSize: 1.1, beard: 'goatee', browShape: 'bushy', browW: 1.2, scar: true},
    hat: {kind: 'borik', c: '#3A1E16', fur: '#1A1410', tall: 1.05},
    coat: {kind: 'shekpen', c: '#7A2A1E', trim: '#2A1A10', len: 120}, shirt: '#D8CCB0', pants: '#2A2420', boots: '#1A120C', belt: '#2A1A10', buckle: '#C8A040'},
  serik: {h: 0.97, build: 'normal', face: {skin: '#D2A07A', shade: '#A06A48', lip: '#B0645A', hair: '#1A120C', iris: '#3A2414', long: 0.95, jaw: 1.0, cheek: 1.1, eye: 'round', eyeSize: 1.05, nose: 'button', noseSize: 0.95, beard: 'none', browShape: 'straight', freckles: true},
    hat: {kind: 'takiya', c: '#2E5A4A', trim: '#E2C070'},
    coat: {kind: 'shekpen', c: '#4A6A8A', trim: '#2A2A2A', len: 128}, shirt: '#E6DCC8', pants: '#3A3028', boots: '#2A1C12', belt: '#5A3E28'},
  zharshy: {h: 1.08, build: 'slim', face: {skin: '#CF976C', shade: '#9E6646', lip: '#A85C50', hair: '#1E1410', long: 1.15, jaw: 0.9, eye: 'almond', nose: 'long', noseSize: 1.12, beard: 'chin', browShape: 'arched'},
    hat: {kind: 'tymaq', c: '#B8322A', fur: '#E2D6C0', flaps: 'down'},
    coat: {kind: 'ton', c: '#C4472E', c2: '#E8DCC0', len: 140}, shirt: '#F0E6D0', pants: '#2E2A26', boots: '#2A1C12', belt: '#3A2A1E'},
  taxman: old('guard', {beard: 'goatee', nose: 'hooked', eye: 'narrow'}, {kind: 'borik', c: '#123A2E', fur: '#1A1410', tall: 1.0}),
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L14b[k]} />;
export const Berik = mk('berik', 'БЕРІК'), Qarulas = mk('qarulas', 'ҚАРУЛАС'), Uazir = mk('uazir', 'УӘЗІР'), Elshi = mk('elshi', 'ЕЛШІ'), Oirat = mk('oirat'), Salyqshy = mk('salyqshy', 'САЛЫҚШЫ'), Serik = mk('serik', 'СЕРІК'), Zharshy = mk('zharshy', 'ЖАРШЫ');
export const AqsaqalV = (p: CP) => <Person name="aqsaqal1" voice="АҚСАҚАЛ" {...p} look={L14b.aqsaqal1} />;
export const Aqsaqal1 = mk('aqsaqal1'), Aqsaqal2 = mk('aqsaqal2'), OldAkzhol = mk('oldakzhol'), Taxman = mk('taxman');
