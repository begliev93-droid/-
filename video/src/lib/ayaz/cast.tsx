// «Аяз би» кейіпкерлері: келбеті сценарийдегі сипаттамаға сай (XVIII ғ.)
import React from 'react';
import {Human, Look, PProps} from './human';

type CP = Omit<PProps, 'look'> & {v?: string};
const SK = {skin: '#C98E62', shade: '#9A6440'}; // күнге күйген қоңыр
export const LOOKS: Record<string, Look> = {
  ayaz: {...SK, hair: '#1C130E', beard: 'thin', build: 'slim', age: 'young',
    coat: {kind: 'ton', c: '#A87A48', fur: '#E6D6B4', patch: true}, shirt: '#D9CFB8', belt: '#4A3222', pants: '#5A4A3A', boots: '#4A3424',
    hat: {kind: 'tymaq', c: '#7A5A3A', fur: '#BFA27A', flapsUp: true, worn: true}},
  ayazBi: {...SK, hair: '#1C130E', beard: 'thin', build: 'slim', age: 'young',
    coat: {kind: 'shapan', c: '#1F2E5A', trim: '#C9A24A', lining: '#7A1E24', len: 1.25 * 60}, shirt: '#F0EAD8', belt: '#B8BCC2', buckle: '#D8DCE2', pants: '#2A2420', boots: '#2A1C14',
    hat: {kind: 'kalpak', c: '#F2EEE2', trim: '#1A1A1A'}},
  khan: {skin: '#D09A70', shade: '#A06A48', hair: '#5A5048', brow: '#3A322C', beard: 'full', build: 'stout', age: 'mid',
    coat: {kind: 'shapan', c: '#9A1E22', trim: '#D8B04A', lining: '#2A5A3A', len: 1.0 * 60}, shirt: '#F4EEDD', belt: '#C9A24A', buckle: '#E8C860', pants: '#3A2A22', boots: '#3A2418',
    hat: {kind: 'borik', c: '#A0181E', fur: '#4A3426', uki: true, trim: '#E0B850', tall: 1.08}},
  khanDis: {skin: '#D09A70', shade: '#A06A48', hair: '#5A5048', brow: '#3A322C', beard: 'full', build: 'stout', age: 'mid',
    coat: {kind: 'shekpen', c: '#7E7A70'}, shirt: '#DCD4C0', belt: '#4A3424', pants: '#4A3E34', boots: '#3A2A1E',
    hat: {kind: 'tymaq', c: '#6A5A4A', fur: '#B0602A'}},
  berdibek: {skin: '#D6A47C', shade: '#A87252', hair: '#15100C', beard: 'goatee', build: 'slim', age: 'mid',
    coat: {kind: 'shapan', c: '#2E6A3E', trim: '#D4B050', lining: '#E8D8A8', len: 0.9 * 60}, shirt: '#F2ECD8', belt: '#3A2A1E', buckle: '#D8B850', pants: '#2A2420', boots: '#1E1410',
    hat: {kind: 'borik', c: '#1E1A1C', fur: '#2E2620', tall: 0.88, trim: '#8A7A50'}},
  tokbai: {skin: '#D49270', shade: '#A86448', hair: '#2A1E16', beard: 'sparse', build: 'stout', age: 'mid', redFace: true, doubleChin: true,
    coat: {kind: 'shekpen', c: '#6A4428', trim: '#B08A4A', len: 1.2 * 60}, shirt: '#E8E0CC', belt: '#9AA0A8', buckle: '#C8CED6', pants: '#3A2C22', boots: '#2E1E14',
    hat: {kind: 'tymaq', c: '#5A2A1E', fur: '#C0662A'}},
  zhaqyp: {skin: '#BE8A64', shade: '#8E5E40', hair: '#E8E4DA', brow: '#D8D2C6', beard: 'wisp', build: 'slim', age: 'old', stoop: 10,
    coat: {kind: 'shekpen', c: '#7A6A52', patch: true, len: 1.1 * 60}, shirt: '#CFC6B0', belt: '#5A4632', pants: '#4A4036', boots: '#4A3A2C',
    hat: {kind: 'kalpak', c: '#DCD4C2', trim: '#3A3630', worn: true}},
  erbol: {skin: '#CF9A6E', shade: '#A06A48', hair: '#1C130E', beard: 'none', build: 'normal', age: 'young',
    coat: {kind: 'shekpen', c: '#5A6A7A', trim: '#3A4A5A', len: 2.2 * 60}, shirt: '#E4DCC4', belt: '#5A3A22', pants: '#3E3A34', boots: '#3A2A1E',
    hat: {kind: 'borik', c: '#3A4A6A', fur: '#5A3E2A', tall: 0.85}},
  zhaken: {skin: '#D09A74', shade: '#A06A4A', hair: '#1A1410', beard: 'short', build: 'stout', age: 'mid',
    coat: {kind: 'shapan', c: '#8A6A3A', trim: '#4A6A8A', lining: '#C8B890', len: 1.2 * 60}, shirt: '#ECE4CE', belt: '#3A2A1E', buckle: '#A08040', pants: '#3A3028', boots: '#2A1E16',
    hat: {kind: 'borik', c: '#1E1A1A', fur: '#2A2420', tall: 0.8}},
  guard: {skin: '#C68C62', shade: '#96603E', hair: '#1C130E', beard: 'thin', build: 'normal', age: 'young',
    coat: {kind: 'shekpen', c: '#8E2A22', trim: '#3A2A1E', len: 1.6 * 60}, shirt: '#E0D6C0', belt: '#3A2A1E', buckle: '#A0A6AE', pants: '#2E2A26', boots: '#2A1C12',
    hat: {kind: 'tymaq', c: '#3A2A22', fur: '#5A3E26'}},
  woman: {skin: '#D6A07A', shade: '#A87050', hair: '#1C130E', beard: 'none', build: 'slim', age: 'mid', female: true,
    coat: {kind: 'koilek', c: '#7A2E2E', trim: '#D4B050'}, shirt: '#EDE6D4', pants: '#3A2A22', boots: '#3A2418',
    hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#B23A2A'}},
  man: {skin: '#C88E64', shade: '#98603E', hair: '#2A1E16', beard: 'short', build: 'normal', age: 'mid',
    coat: {kind: 'shekpen', c: '#6E6050', len: 1.3 * 60}, shirt: '#DCD2BC', belt: '#4A3424', pants: '#3E362E', boots: '#3A2A1E',
    hat: {kind: 'tymaq', c: '#4A3A2E', fur: '#8A6A4A'}},
};
const mk = (k: string, base: Partial<PProps> = {}) => (p: CP) => <Human name={k} {...base} {...p} look={LOOKS[p.v ?? k]} />;
export const Ayaz = mk('ayaz');
export const Khan = mk('khan');
export const Berdibek = mk('berdibek');
export const Tokbai = mk('tokbai');
export const Zhaqyp = mk('zhaqyp', {s: 0.9});
export const Erbol = mk('erbol');
export const Zhaken = mk('zhaken', {s: 0.96});
export const Guard = mk('guard');
export const Villager = (p: CP & {kind: 'woman' | 'man'; tint?: number}) => { const L = {...LOOKS[p.kind]}; if (p.tint) L.coat = {...L.coat, c: ['#7A2E2E', '#3E5A6A', '#6A5A3A', '#4A5A3A'][p.tint % 4]}; return <Human name={'v' + p.x} {...p} look={L} />; };
