// «Қазақ хандығы. 6-бөлім: Қасым сұлтан» — кейіпкерлер 1480–1511: 30 жыл ішінде қартаяды
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L18} from '../ep18/cast18';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const GR1 = '#5A524A', GR2 = '#9A948C', WH = '#E6E2DA';
export const L19: Record<string, Look2> = {
  // Ақжол: 43 → 63 → 74
  akzhol43: up(L18.akzhol, {beard: 'full', beardC: '#2A221C', age: 0.42, hair: '#2A221C'}, {}),
  akzhol63: up(L18.akzhol, {beard: 'full', beardC: GR2, hair: GR2, brow: GR1, age: 0.78}, {hat: {kind: 'tymaq', c: '#5A3A22', fur: '#C8B090', flaps: 'up'}}),
  akzhol74: up(L18.akzhol, {beard: 'long', beardC: WH, hair: '#DCD8D0', brow: '#CFCAC0', age: 0.97, eye: 'hooded'}, {h: 0.97, hat: {kind: 'tymaq', c: '#5A3A22', fur: '#E8DCC4', flaps: 'up'},
    coat: {kind: 'shapan', c: '#6A4A2A', trim: '#D9AE4A', len: 108}}),
  // Төлеу: 30 → 50 → 60
  toleu30: up(L18.toleu, {beard: 'mustache', beardC: '#2A1E14', age: 0.25, jaw: 1.0}, {build: 'normal'}),
  toleu50: up(L18.toleu, {beard: 'short', beardC: GR1, hair: GR1, age: 0.6, jaw: 1.02, cheek: 1.06}, {build: 'normal', hat: {kind: 'takiya', c: '#2A5A8A', trim: '#E8DCC0'},
    coat: {kind: 'kamzol', c: '#5A6A4A', len: 200, sleeve: 'rolled'}}),
  toleu60: up(L18.toleu, {beard: 'short', beardC: GR2, hair: GR2, brow: GR1, age: 0.75, jaw: 1.02, cheek: 1.08}, {build: 'normal', hat: {kind: 'tymaq', c: '#2A5A8A', fur: '#B8A88A', flaps: 'up'},
    coat: {kind: 'ton', c: '#7A5A3A', c2: '#E8DCC0', len: 150}}),
  // Бекболат: 37 → 65
  bekbolat37: up(L18.bekbolat, {beard: 'short', age: 0.35}, {}),
  bekbolat65: up(L18.bekbolat, {beard: 'full', beardC: GR2, hair: GR2, brow: GR1, age: 0.85}, {hat: {kind: 'tymaq', c: '#3A2A1E', fur: '#D8CCB4', flaps: 'up'}, coat: {kind: 'ton', c: '#6A5038', c2: '#E2D6BE', len: 150}}),
  // Анасы ≈68: өте қарт, ақ кимешек
  ana68: up(L18.ana, {age: 1, hair: WH, brow: '#C8C2B8'}, {}),
  // Сырым: 7 → 27 → 35 → 38 (Ақжолға ұқсас: сол көз, сол жақ сүйек)
  syrym7: {...folkLook(7, 'boy'), face: {...folkLook(7, 'boy').face, skin: L18.akzhol.face.skin, shade: L18.akzhol.face.shade, eye: L18.akzhol.face.eye, nose: L18.akzhol.face.nose}, hat: {kind: 'takiya', c: '#B82A2A', trim: '#E8C070'}},
  syrym27: up(L18.akzhol, {beard: 'thinMust', beardC: '#1A120C', hair: '#1A120C', age: 0.06, jaw: 1.02, eyeSize: 1.04}, {h: 1.03, build: 'broad', hat: {kind: 'borik', c: '#7A2A1E', fur: '#3A2A1A', tall: 1.0},
    coat: {kind: 'shekpen', c: '#2E4A6A', trim: '#C8A04A', len: 122, mail: true}}),
  syrym35: up(L18.akzhol, {beard: 'mustache', beardC: '#1A120C', hair: '#1A120C', age: 0.22, jaw: 1.05, eyeSize: 1.02}, {h: 1.03, build: 'broad', hat: {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.05},
    coat: {kind: 'shekpen', c: '#2E4A6A', trim: '#C8A04A', len: 122, mail: true}}),
  syrym38: up(L18.akzhol, {beard: 'short', beardC: '#1A120C', hair: '#1A120C', age: 0.3, jaw: 1.06}, {h: 1.03, build: 'broad', hat: {kind: 'borik', c: '#7A2A1E', fur: '#3A2A1A', tall: 1.0},
    coat: {kind: 'shapan', c: '#2E4A6A', trim: '#D9AE4A', len: 118, orn: '#D9AE4A'}}),
  // Сырымның ұлы ≈10
  son10: {...folkLook(12, 'boy'), face: {...folkLook(12, 'boy').face, skin: L18.akzhol.face.skin, shade: L18.akzhol.face.shade, eye: L18.akzhol.face.eye}, hat: {kind: 'borik', c: '#2E4A6A', fur: '#5A4030', tall: 0.9}},
  // Айша: ≈60 → 65 — ақ кимешек (егде әйел)
  aisha60: up(L18.aisha, {age: 0.68, hair: GR2, hairStyle: 'short'}, {build: 'normal', hat: {kind: 'kimeshek', c: '#F2EEE4', trim: '#2A7A8A'}, coat: {kind: 'dress', c: '#2A6A7A', c2: '#E8D0A8', len: 14, orn: '#E8C070'}}),
  aisha65: up(L18.aisha, {age: 0.8, hair: '#C8C2B8', hairStyle: 'short'}, {build: 'normal', hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#2A7A8A'}, coat: {kind: 'dress', c: '#2A5A6A', c2: '#E8D0A8', len: 14, orn: '#E8C070'}}),
  // ҚАСЫМ: ≈35 қара сақал, нық, қарапайым → ≈55 сақалына ақ кірген → хан
  qasym35: {h: 1.06, build: 'broad', face: {skin: '#C68C60', shade: '#94603E', lip: '#A0584C', hair: '#120C08', brow: '#120C08', beardC: '#120C08', iris: '#24160C', long: 1.04, jaw: 1.12, cheek: 1.04,
    eye: 'narrow', eyeSize: 1.0, nose: 'straight', noseSize: 1.06, beard: 'short', browShape: 'bushy', browW: 1.08, age: 0.25},
    hat: {kind: 'borik', c: '#3A4A2A', fur: '#A0602A', tall: 1.05}, coat: {kind: 'shekpen', c: '#4A5A3A', trim: '#2A3020', len: 122, mail: true}, shirt: '#D8CCB0', pants: '#3A2A1E', boots: '#2A1A10', belt: '#2A1A10'},
  qasym55: {h: 1.06, build: 'broad', face: {skin: '#C28A5E', shade: '#8E5C3A', lip: '#9A564A', hair: '#4A423C', brow: '#3A322C', beardC: '#7A7068', iris: '#24160C', long: 1.05, jaw: 1.12, cheek: 1.06,
    eye: 'narrow', eyeSize: 0.98, nose: 'straight', noseSize: 1.06, beard: 'full', browShape: 'bushy', browW: 1.08, age: 0.6},
    hat: {kind: 'borik', c: '#3A4A2A', fur: '#A0602A', tall: 1.05}, coat: {kind: 'shekpen', c: '#4A5A3A', trim: '#2A3020', len: 122, mail: true}, shirt: '#D8CCB0', pants: '#3A2A1E', boots: '#2A1A10', belt: '#2A1A10'},
  qasymWinter: {h: 1.06, build: 'broad', face: {skin: '#C28A5E', shade: '#8E5C3A', lip: '#9A564A', hair: '#4A423C', brow: '#3A322C', beardC: '#7A7068', iris: '#24160C', long: 1.05, jaw: 1.12, cheek: 1.06,
    eye: 'narrow', eyeSize: 0.98, nose: 'straight', noseSize: 1.06, beard: 'full', browShape: 'bushy', browW: 1.08, age: 0.62},
    hat: {kind: 'tymaq', c: '#3A4A2A', fur: '#B8763A', flaps: 'down'}, coat: {kind: 'ton', c: '#6A4A2E', c2: '#D8C8A8', len: 150, mail: true}, shirt: '#D8CCB0', pants: '#3A2A1E', boots: '#2A1A10', belt: '#2A1A10'},
  qasymKhan: {h: 1.06, build: 'broad', face: {skin: '#C28A5E', shade: '#8E5C3A', lip: '#9A564A', hair: '#5A524C', brow: '#4A423C', beardC: '#8A8078', iris: '#24160C', long: 1.05, jaw: 1.12, cheek: 1.06,
    eye: 'narrow', eyeSize: 0.98, nose: 'straight', noseSize: 1.06, beard: 'full', browShape: 'bushy', browW: 1.08, age: 0.65},
    hat: {kind: 'borik', c: '#F2ECDC', fur: '#6A4A2A', tall: 1.1, uki: true}, coat: {kind: 'shapan', c: '#2A5A3A', trim: '#D9AE4A', len: 125, orn: '#D9AE4A'}, shirt: '#E8DCC0', pants: '#3A2A1E', boots: '#2A1A10', belt: '#6A4A2A'},
  // Бұрындық: ≈40 хан → ≈70 қартайған
  buryndyq40: up(L18.buryndyq, {age: 0.4, beard: 'full', beardC: '#2A2420'}, {hat: {kind: 'borik', c: '#E8E0CC', fur: '#4A3A2A', tall: 1.1}, coat: {kind: 'shapan', c: '#2E5AA0', trim: '#E8E0CC', len: 125, orn: '#D9AE4A'}}),
  buryndyq70: up(L18.buryndyq, {age: 0.95, beard: 'long', beardC: '#D8D4CC', hair: '#C8C2BA', brow: '#B8B2AA'}, {h: 0.99, hat: {kind: 'borik', c: '#E8E0CC', fur: '#6A5A4A', tall: 1.05},
    coat: {kind: 'shapan', c: '#2A4A7A', trim: '#C8C0AC', len: 125, orn: '#B8963A'}}),
  // Шайбани ≈50: Мәуереннахр билеушісі — сәлде, алтын жиекті шапан
  shaybani50: up(L18.shaybani, {age: 0.5, beard: 'full', beardC: '#1A1410', eyeTilt: 0.18}, {build: 'normal', hat: {kind: 'salde', c: '#F4EEDE', c2: '#B8962A', tall: 1.15, jewel: '#B82A2A'},
    coat: {kind: 'shapan', c: '#5A1E3A', trim: '#D9AE4A', len: 160, orn: '#D9AE4A'}, rings: '#D9AE4A'}),
  // Бұхаралық көпес: жолақ шапан, сәлде
  kopes: {h: 1.0, build: 'stout', face: {skin: '#CC9A72', shade: '#9A6848', lip: '#A65A52', hair: '#2A2420', brow: '#1E1814', beardC: '#3A322C', iris: '#2A1A10', long: 1.02, jaw: 1.06, cheek: 1.12, eye: 'almond', eyeSize: 0.95, nose: 'hooked', noseSize: 1.12, beard: 'full', browShape: 'arched', age: 0.45, cheekFat: 0.35},
    hat: {kind: 'salde', c: '#EDE4D0', c2: '#6A8A4A', tall: 1.0}, coat: {kind: 'shapan', c: '#8A4A6A', trim: '#3A2A1E', len: 160, stripes: ['#2A6A5A', '#D9AE4A', '#8A4A6A']}, shirt: '#E8DCC0', pants: '#4A3A2A', boots: '#3A2414'},
  // Ибн Рузбихан: тарихшы, қысқы тон, ақ сәлде
  ruzbihan: {h: 0.98, build: 'slim', face: {skin: '#D2A27C', shade: '#A0704E', lip: '#A05E54', hair: '#3A322C', brow: '#2A221C', beardC: '#4A423C', iris: '#2A1A0E', long: 1.08, jaw: 0.94, cheek: 0.98, eye: 'hooded', eyeSize: 0.95, nose: 'aquiline', noseSize: 1.1, beard: 'full', browShape: 'arched', age: 0.55},
    hat: {kind: 'salde', c: '#F4F0E6', c2: '#3A5A7A', tall: 1.05}, coat: {kind: 'ton', c: '#5A4A3A', c2: '#E8DCC0', len: 160}, shirt: '#E8DCC0', pants: '#4A3A2A', boots: '#3A2414'},
};
// жауынгерлер: дулыға, сауыт, түрлі шекпен
const WC = ['#4A5A3A', '#5A3A2A', '#2E4A6A', '#6A5A3A', '#3A3A4A', '#7A4A2A'];
export const warriorLook = (i: number, winter = false): Look2 => { const b = folkLook(i, 'man');
  return {...b, h: 1.0 + (i % 3) * 0.02, build: i % 2 ? 'broad' : 'normal', hat: i % 3 === 0 ? {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.05} : winter ? {kind: 'tymaq', c: WC[(i + 2) % 6], fur: '#C8B090', flaps: 'down'} : {kind: 'borik', c: WC[(i + 1) % 6], fur: '#4A3A2A'},
    coat: winter ? {kind: 'ton', c: WC[i % 6], c2: '#D8C8A8', len: 150, mail: i % 2 === 0} : {kind: 'shekpen', c: WC[i % 6], trim: '#2A2018', len: 122, mail: i % 2 === 0}}; };
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+|Winter|Khan/g, '')} voice={voice} {...p} look={L19[k]} />;
export const Akzhol43 = mk('akzhol43', 'АҚЖОЛ');
export const Akzhol63 = mk('akzhol63', 'АҚЖОЛ');
export const Akzhol74 = mk('akzhol74', 'АҚЖОЛ');
export const Toleu30 = mk('toleu30', 'ТӨЛЕУ');
export const Toleu50 = mk('toleu50', 'ТӨЛЕУ');
export const Toleu60 = mk('toleu60', 'ТӨЛЕУ');
export const Bekbolat37 = mk('bekbolat37', 'БЕКБОЛАТ');
export const Bekbolat65 = mk('bekbolat65', 'БЕКБОЛАТ');
export const Ana68 = mk('ana68', 'АНАСЫ');
export const Syrym7 = mk('syrym7', 'СЫРЫМ-БАЛА');
export const Syrym27 = mk('syrym27', 'СЫРЫМ');
export const Syrym35 = mk('syrym35', 'СЫРЫМ');
export const Syrym38 = mk('syrym38', 'СЫРЫМ');
export const Son10 = mk('son10');
export const Aisha60 = mk('aisha60', 'АЙША');
export const Aisha65 = mk('aisha65', 'АЙША');
export const Qasym35 = mk('qasym35', 'ҚАСЫМ');
export const Qasym55 = mk('qasym55', 'ҚАСЫМ');
export const QasymW = mk('qasymWinter', 'ҚАСЫМ');
export const QasymKhan = mk('qasymKhan', 'ҚАСЫМ');
export const Buryndyq40 = mk('buryndyq40', 'БҰРЫНДЫҚ');
export const Buryndyq70 = mk('buryndyq70', 'БҰРЫНДЫҚ');
export const Shaybani50 = mk('shaybani50', 'ШАЙБАНИ');
export const Kopes = mk('kopes', 'КӨПЕС');
export const Ruzbihan = mk('ruzbihan', 'РУЗБИХАН');
export const Warrior = ({i, winter, ...p}: CP & {i: number; winter?: boolean}) => <Person name={'war' + i} {...p} look={warriorLook(i, winter)} />;
