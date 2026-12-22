// «Қазақ хандығы. 7-бөлім: Қасым хан» — 1512–1521: әулет қартаяды, жауынгерлер — батыр денелі, сауытты
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L19} from '../ep19/cast19';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const WH = '#ECE8E0', GR2 = '#A8A29A';
const ARM = {sabre: '#3A2418', plates: '#6E7884', pauldron: true};
export const L20: Record<string, Look2> = {
  // Қасым хан ≈67: ақ сақал, ақ бөрік (үкі), жасыл зерлі шапан, күміс белбеу; әлі де мықты
  qasym: up(L19.qasymKhan, {beard: 'long', beardC: WH, hair: '#D8D4CC', brow: '#C8C2B8', age: 0.86}, {build: 'broad', h: 1.06,
    hat: {kind: 'borik', c: '#F4EEDE', fur: '#5A3E26', tall: 1.12, uki: true, jewel: '#B82A2A'}, coat: {kind: 'shapan', c: '#1E5A3E', trim: '#D9AE4A', orn: '#D9AE4A', len: 112}, belt: '#3A2418', buckle: '#D6DCE2', gear: {sabre: '#2A1A10'}}),
  // Ақжол 75 → 79 → 84
  akzhol75: L19.akzhol74,
  akzhol79: up(L19.akzhol74, {age: 1}, {h: 0.96}),
  akzhol84: up(L19.akzhol74, {age: 1, beardC: '#F4F2EE', hair: '#EEEAE4', brow: '#E2DED6'}, {h: 0.94, coat: {kind: 'ton', c: '#6A4A2A', c2: '#E8DCC4', len: 140}}),
  // Айша 66 → 75
  aisha66: L19.aisha65,
  aisha75: up(L19.aisha65, {age: 0.95, hair: '#E2DED8'}, {h: 0.9, coat: {kind: 'dress', c: '#3A4A5A', c2: '#E8D0A8', len: 14, orn: '#D8B860'}}),
  // Төлеу 61 → 65 → 70
  toleu61: L19.toleu60,
  toleu65: up(L19.toleu60, {age: 0.82, beardC: '#C8C2BA', hair: '#C8C2BA'}, {coat: {kind: 'kamzol', c: '#5A6A4A', len: 200, sleeve: 'rolled'}, hat: {kind: 'takiya', c: '#2A5A8A', trim: '#E8DCC0'}}),
  toleu70: up(L19.toleu60, {age: 0.92, beardC: '#E2DED6', hair: '#E2DED6', brow: '#C8C2B8'}, {coat: {kind: 'kamzol', c: '#4A5A3A', len: 200, sleeve: 'rolled'}, hat: {kind: 'takiya', c: '#2A5A8A', trim: '#E8DCC0'}}),
  // Сырым 39 → 43 → 47: батыр, қаптал сауыт, қылыш
  syrym39: up(L19.syrym38, {age: 0.32}, {build: 'hero', h: 1.05, gear: ARM, hat: {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.06}, coat: {kind: 'shekpen', c: '#2E4A6A', trim: '#C8A04A', len: 120}, belt: '#3A2418', buckle: '#C8A04A'}),
  syrym39b: up(L19.syrym38, {age: 0.32}, {build: 'hero', h: 1.05, gear: {sabre: '#3A2418'}, hat: {kind: 'borik', c: '#7A2A1E', fur: '#3A2A1A', tall: 1.0}, coat: {kind: 'shapan', c: '#2E4A6A', trim: '#D9AE4A', len: 116, orn: '#D9AE4A'}, belt: '#3A2418', buckle: '#C8A04A'}),
  syrym43: up(L19.syrym38, {age: 0.42, beard: 'full', beardC: '#2A221C'}, {build: 'hero', h: 1.05, gear: {sabre: '#3A2418'}, hat: {kind: 'borik', c: '#7A2A1E', fur: '#3A2A1A', tall: 1.0}, coat: {kind: 'shapan', c: '#2E4A6A', trim: '#D9AE4A', len: 116, orn: '#D9AE4A'}, belt: '#3A2418', buckle: '#C8A04A'}),
  syrym47: up(L19.syrym38, {age: 0.5, beard: 'full', beardC: '#5A524A', hair: '#3A322C'}, {build: 'hero', h: 1.05, gear: {sabre: '#3A2418'}, hat: {kind: 'tymaq', c: '#2E3A4A', fur: '#5A4030', flaps: 'up'}, coat: {kind: 'shapan', c: '#2A3A4E', trim: '#B8964A', len: 116}, belt: '#3A2418', buckle: '#C8A04A'}),
  syrym47h: up(L19.syrym38, {age: 0.5, beard: 'full', beardC: '#5A524A', hair: '#3A322C', hairStyle: 'short'}, {build: 'hero', h: 1.05, gear: {sabre: '#3A2418'}, hat: {kind: 'none', c: '#000'}, coat: {kind: 'shapan', c: '#2A3A4E', trim: '#B8964A', len: 116}, belt: '#3A2418', buckle: '#C8A04A'}),
  // Есен (Сырымның ұлы): 11 → 15 → 20 (атасына ұқсас)
  esen11: {...L19.son10, hat: {kind: 'takiya', c: '#B82A2A', trim: '#E8C070'}},
  esen15: up(L19.syrym27, {beard: 'none', age: 0, jaw: 0.94, cheek: 1.02, eyeSize: 1.08}, {h: 0.9, build: 'slim', hat: {kind: 'borik', c: '#2E4A6A', fur: '#5A4030', tall: 0.92}, coat: {kind: 'shekpen', c: '#5A3A2A', trim: '#C8A04A', len: 124}}),
  esen20: up(L19.syrym27, {beard: 'thinMust', beardC: '#1A120C', age: 0.02}, {h: 1.02, build: 'broad', hat: {kind: 'borik', c: '#2E4A6A', fur: '#3A2A1A', tall: 1.0}, coat: {kind: 'shapan', c: '#5A3A2A', trim: '#C8A04A', len: 118, orn: '#C8A04A'}, belt: '#3A2418'}),
  // Қаттабек — Сайрам әкімі: сәлде, жолақ шапан, толық денелі
  kattabek: {h: 1.0, build: 'stout', face: {skin: '#CC9A72', shade: '#9A6848', lip: '#A65A52', hair: '#3A322C', brow: '#2A221C', beardC: '#4A423C', iris: '#2A1A10', long: 1.04, jaw: 1.08, cheek: 1.12, eye: 'hooded', eyeSize: 0.95, nose: 'aquiline', noseSize: 1.12, beard: 'full', browShape: 'arched', age: 0.55, cheekFat: 0.3},
    hat: {kind: 'salde', c: '#F4EEDE', c2: '#2A6A5A', tall: 1.1, jewel: '#2A8A6A'}, coat: {kind: 'shapan', c: '#6A2A4A', trim: '#D9AE4A', len: 160, stripes: ['#6A2A4A', '#D9AE4A', '#2A5A6A', '#6A2A4A']}, shirt: '#E8DCC0', pants: '#4A3A2A', boots: '#3A2414', sash: '#D9AE4A', rings: '#D9AE4A'},
  // Сұлтан Саид хан ≈26: Моғолстан ханы, батыр денелі, қызыл-алтын шапан, асыл тасты бөрік
  said: {h: 1.06, build: 'hero', face: {skin: '#D0A078', shade: '#9E6C4C', lip: '#A65A50', hair: '#120C08', brow: '#120C08', beardC: '#120C08', iris: '#24160C', long: 1.02, jaw: 1.04, cheek: 1.02, eye: 'almond', eyeSize: 1.04, nose: 'straight', noseSize: 1.0, beard: 'goatee', browShape: 'arched', browW: 1.05, age: 0.12},
    hat: {kind: 'borik', c: '#8A1E2A', fur: '#2A1A10', tall: 1.15, jewel: '#2A8ACA', uki: true}, coat: {kind: 'shapan', c: '#8A1E2A', trim: '#E2B84A', orn: '#E2B84A', len: 118}, shirt: '#F0E6CC', pants: '#2A2420', boots: '#1E140C', belt: '#2A1A10', buckle: '#E2B84A', gear: {sabre: '#1E1410'}, rings: '#E2B84A'},
  // Мұхаммед Хайдар, 14: жасөспірім, кішкене сәлде, көк шапан
  haidar: {...folkLook(3, 'boy'), h: 0.88, face: {...folkLook(3, 'boy').face, skin: '#D4A47E', shade: '#A27250', eye: 'almond', eyeSize: 1.1, nose: 'straight', browShape: 'arched'},
    hat: {kind: 'salde', c: '#F4F0E6', c2: '#2A5A8A', tall: 0.9}, coat: {kind: 'shapan', c: '#2A5A8A', trim: '#E2C070', len: 130}},
  // Қуандық (көрші) ≈50: бақшашы, жеңін түрген
  kuandyq: {h: 1.0, build: 'stout', face: {skin: '#C28A5E', shade: '#8E5838', lip: '#9E564A', hair: '#3A322C', brow: '#2A221C', beardC: '#4A423A', iris: '#2A1A10', long: 1.0, jaw: 1.1, cheek: 1.1, eye: 'narrow', eyeSize: 0.95, nose: 'broad', noseSize: 1.1, beard: 'short', browShape: 'bushy', age: 0.5, cheekFat: 0.25},
    hat: {kind: 'takiya', c: '#3A3A5A', trim: '#C8A04A'}, coat: {kind: 'kamzol', c: '#7A4A2A', len: 200, sleeve: 'rolled'}, shirt: '#E2D6BE', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  // Би ≈80: ақсақал, ақ қалпақ, тон
  bi: {h: 0.97, build: 'slim', face: {skin: '#C89670', shade: '#966446', lip: '#9A5A50', hair: '#F2EEE8', brow: '#E2DED6', beardC: '#F6F4F0', iris: '#2A1A0E', long: 1.1, jaw: 0.94, cheek: 1.0, eye: 'hooded', eyeSize: 0.9, nose: 'aquiline', noseSize: 1.05, beard: 'long', browShape: 'bushy', age: 1},
    hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A'}, coat: {kind: 'ton', c: '#8A6A44', c2: '#ECE2CA', len: 150}, shirt: '#E8DCC0', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2418'},
};
// жауынгерлер (батыр дене, қаптал сауыт, қылыш, қорамсақ)
const WC = ['#4A5A3A', '#5A3A2A', '#2E4A6A', '#6A5A3A', '#3A3A4A', '#7A4A2A'];
export const warrior20 = (i: number): Look2 => { const b = folkLook(i + 20, 'man');
  return {...b, h: 1.02 + (i % 3) * 0.02, build: 'hero', hat: i % 2 === 0 ? {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.05} : {kind: 'borik', c: WC[(i + 1) % 6], fur: '#4A3A2A'},
    coat: {kind: 'shekpen', c: WC[i % 6], trim: '#2A2018', len: 122}, belt: '#2A1A10', buckle: '#B8963A', gear: {sabre: '#2A1A10', plates: i % 3 === 1 ? '#7A6A52' : '#6E7884', pauldron: i % 2 === 0, quiver: i % 3 !== 2}}; };
// ақсақалдар, билер
export const elder20 = (i: number): Look2 => { const b = folkLook(i + 40, 'oldman'); return {...b, hat: [{kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A'}, {kind: 'tymaq', c: '#3A2A1E', fur: '#D8CCB4', flaps: 'up'}, {kind: 'borik', c: '#2A3A2A', fur: '#6A4A2A'}][i % 3] as Look2['hat'],
  coat: {kind: i % 2 ? 'ton' : 'shapan', c: ['#6A5038', '#3A4A3A', '#5A3A2A', '#2A3A4A'][i % 4], c2: '#E2D6BE', trim: '#C8A04A', len: 130}}; };
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+b?$/, '')} voice={voice} {...p} look={L20[k]} />;
export const Qasym = mk('qasym', 'ҚАСЫМ');
export const Akzhol75 = mk('akzhol75', 'АҚЖОЛ'), Akzhol79 = mk('akzhol79', 'АҚЖОЛ'), Akzhol84 = mk('akzhol84', 'АҚЖОЛ');
export const Aisha66 = mk('aisha66', 'АЙША'), Aisha75 = mk('aisha75', 'АЙША');
export const Toleu61 = mk('toleu61', 'ТӨЛЕУ'), Toleu65 = mk('toleu65', 'ТӨЛЕУ'), Toleu70 = mk('toleu70', 'ТӨЛЕУ');
export const Syrym39 = mk('syrym39', 'СЫРЫМ'), Syrym39b = mk('syrym39b', 'СЫРЫМ'), Syrym43 = mk('syrym43', 'СЫРЫМ'), Syrym47 = mk('syrym47', 'СЫРЫМ'), Syrym47h = mk('syrym47h', 'СЫРЫМ');
export const Esen11 = mk('esen11', 'ЕСЕН'), Esen15 = mk('esen15', 'ЕСЕН'), Esen20 = mk('esen20', 'ЕСЕН');
export const Kattabek = mk('kattabek', 'ҚАТТАБЕК'), Said = mk('said', 'САИД ХАН'), Haidar = mk('haidar', 'ХАЙДАР'), Kuandyq = mk('kuandyq', 'КӨРШІ'), Bi = mk('bi', 'БИ');
export const Warrior20 = ({i, ...p}: CP & {i: number}) => <Person name={'w20_' + i} {...p} look={warrior20(i)} />;
export const Elder20 = ({i, ...p}: CP & {i: number}) => <Person name={'el20_' + i} {...p} look={elder20(i)} />;
