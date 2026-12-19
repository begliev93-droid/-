// «Қазақ хандығы. 4-бөлім: Ақ киіз» — кейіпкерлер жасқа сай есейген (1462 → 1468) + жаңалар
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L14} from '../ep14/cast14';
import {L14b} from '../ep14/common14';
import {L15} from '../ep15/cast15';
import {L16} from '../ep16/cast16';
export * from '../ep16/cast16';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
export const L17: Record<string, Look2> = {
  // Ақжол ≈25–31: мұрт пен қысқа сақал, салмақты, әкесінің қанжары белінде
  akzhol: up({...L14.akzhol, knife: true}, {beard: 'short', beardC: '#1A120C', age: 0.22, eyeSize: 1.02, jaw: 0.98}, {h: 1.0, build: 'normal', hat: {kind: 'borik', c: '#5A3A22', fur: '#C8A070', tall: 0.95}, coat: {kind: 'shekpen', c: '#8A6A3E', trim: '#4A2E18', len: 125}}),
  // Анасы ≈54: шашы ағарған, әжім
  ana: up(L14.ana, {age: 0.62, hair: '#8A847C'}, {}),
  // Төлеу: жасөспірім (≈14) — 1462–1465
  toleuT: up(L15.toleu, {long: 0.98, jaw: 0.9, eyeSize: 1.1, cheek: 1.05, age: 0.02}, {h: 0.88, child: false}),
  // Төлеу: бозбала (≈18) — 1468
  toleuY: up(L15.toleu, {long: 1.02, jaw: 0.95, eyeSize: 1.02, cheek: 1.0, beard: 'thinMust', beardC: '#2A1E14', age: 0.05}, {h: 0.97, child: false, hat: {kind: 'borik', c: '#2A5A8A', fur: '#8A6A44', tall: 0.9}}),
  // Бекболат ≈25: мұрт
  bekbolat: up(L16.bekbolat, {beard: 'mustache', beardC: '#16100A', age: 0.15}, {}),
  // Салықшы (ep14) — енді жұтаған: жыртық шекпен, арық, ұялған
  salyqshy: up(L14b.salyqshy, {cheek: 0.92, jaw: 1.05, age: 0.55, hair: '#4A4038', beardC: '#5A5048'}, {build: 'slim', hat: {kind: 'borik', c: '#3A2E26', fur: '#4A4036', tall: 0.9},
    coat: {kind: 'shekpen', c: '#6A5A48', trim: '#3A2E22', len: 120, patch: true}, buckle: undefined, belt: '#3A2E22', shirt: '#A89880'}),
  // салықшының қызы (5–6 жас)
  qyz: {h: 0.56, build: 'slim', child: true, female: true, face: {skin: '#C88E62', shade: '#985E40', lip: '#B4665C', hair: '#1A120C', iris: '#3A2414', long: 0.9, jaw: 0.84, cheek: 1.2, eye: 'round', eyeSize: 1.3, nose: 'button', noseSize: 0.78, beard: 'none', browShape: 'arched', age: 0, hairStyle: 'braids'},
    hat: {kind: 'takiya', c: '#8A3A3A', trim: '#E2C070'}, coat: {kind: 'dress', c: '#7A5A4A', len: 14, patch: true}, shirt: '#7A5A4A', pants: '#4A3A30', boots: '#3A2A20'},
  // Жолбасшы — тағы қартайған
  zholbasshy: up(L15.zholbasshy, {age: 1}, {h: 0.95}),
  // Шайх-Хайдар — Әбілқайырдың ұлы (сепия)
  haidar: up(L14.abulkhair, {age: 0.2, scar: false, beard: 'thinMust', jaw: 1.05, cheek: 1.0}, {build: 'normal'}),
  // Мұхаммед Шайбани — 17 жастағы немере (сепия)
  shaybani: up(L14.abulkhair, {age: 0, scar: false, beard: 'none', jaw: 0.92, cheek: 0.98, eyeSize: 1.05, browW: 1.0}, {h: 0.98, build: 'slim', hat: {kind: 'borik', c: '#123A2E', fur: '#1A1410', tall: 1.0},
    coat: {kind: 'shekpen', c: '#123A2E', trim: '#D9AE4A', len: 118}}),
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L17[k]} />;
export const Akzhol = mk('akzhol', 'АҚЖОЛ');
export const Ana = mk('ana', 'АНАСЫ');
export const ToleuT = (p: CP) => <Person name="toleu" voice="ТӨЛЕУ" {...p} look={L17.toleuT} />;
export const Toleu = (p: CP) => <Person name="toleu" voice="ТӨЛЕУ" {...p} look={L17.toleuY} />;
export const Bekbolat = mk('bekbolat', 'БЕКБОЛАТ');
export const Salyqshy = mk('salyqshy', 'САЛЫҚШЫ');
export const Qyz = mk('qyz');
export const Zholbasshy = mk('zholbasshy', 'ЖОЛБАСШЫ');
export const Haidar = mk('haidar');
export const Shaybani = mk('shaybani');
