// «Қазақ хандығы. 8-бөлім: Хақназар» — 1522–1580: әулет қартаяды (Есен 21 → 79, Жомарт бесік → 56), жаңа хандар
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L20, warrior20, elder20} from '../ep20/cast20';
import {L18} from '../ep18/cast18';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const WH = '#F0EEEA', GR = '#9A948C';
export const L21: Record<string, Look2> = {
  akzhol85: up(L20.akzhol84, {age: 1}, {}),
  aisha76: L20.aisha75,
  // Сырым 49 → 65
  syrym49: up(L20.syrym47, {beardC: '#6A625A', hair: '#4A423A'}, {}),
  syrym65: up(L20.syrym47, {age: 0.82, beard: 'long', beardC: '#D8D4CC', hair: '#C8C2BA', brow: '#B8B2A8'}, {h: 1.02, hat: {kind: 'tymaq', c: '#2A3A4E', fur: '#D8CCB4', flaps: 'up'}, coat: {kind: 'shapan', c: '#3A3A2A', trim: '#B8964A', len: 124}, gear: undefined}),
  // Төлеу 74 → 86
  toleu74: up(L20.toleu70, {age: 0.96, beardC: '#ECE8E2', hair: '#ECE8E2'}, {h: 0.96}),
  toleu86: up(L20.toleu70, {age: 1, beardC: WH, hair: WH, brow: '#E2DED6'}, {h: 0.93, coat: {kind: 'ton', c: '#5A4A3A', c2: '#E8DCC4', len: 150}, hat: {kind: 'tymaq', c: '#2A5A8A', fur: '#E8DCC4', flaps: 'up'}}),
  // Есен 21 → 36 → 60 → 79 (батыр дене, жылдармен ағарады)
  esen21: up(L20.esen20, {age: 0.04}, {gear: {sabre: '#3A2418'}}),
  esen36: up(L20.esen20, {beard: 'full', beardC: '#1A120C', age: 0.32}, {build: 'hero', gear: {sabre: '#3A2418'}, coat: {kind: 'shapan', c: '#4A3A2A', trim: '#C8A04A', len: 118, orn: '#C8A04A'}, hat: {kind: 'borik', c: '#2E4A6A', fur: '#3A2A1A', tall: 1.02}}),
  esen60: up(L20.esen20, {beard: 'full', beardC: '#8A847C', hair: '#6A645C', brow: '#4A443C', age: 0.68}, {build: 'broad', coat: {kind: 'shapan', c: '#3A4A3A', trim: '#B8964A', len: 124}, hat: {kind: 'tymaq', c: '#3A2A1E', fur: '#B8A88A', flaps: 'up'}}),
  esen79: up(L20.esen20, {beard: 'long', beardC: WH, hair: '#E8E4DE', brow: '#D8D4CC', age: 1}, {h: 0.97, build: 'normal', coat: {kind: 'ton', c: '#5A4A34', c2: '#E8DCC4', len: 150}, hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A'}}),
  // Ұлжан — Есеннің әйелі: жас келіншек → ана → әже (70+)
  ulzhan20: up(L18.aisha, {skin: '#D8A884', shade: '#A8785A', eye: 'almond', nose: 'straight', jaw: 0.84, cheek: 1.08, age: 0.02}, {hat: {kind: 'jaulyq', c: '#F4EEE2', trim: '#B8402A'}, coat: {kind: 'dress', c: '#8A2A3A', c2: '#F2E2C0', len: 14, orn: '#E8C070'}}),
  ulzhan32: up(L18.aisha, {skin: '#D8A884', shade: '#A8785A', eye: 'almond', nose: 'straight', jaw: 0.86, cheek: 1.1, age: 0.3}, {build: 'normal', hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#8A2A3A'}, coat: {kind: 'dress', c: '#5A3A5A', c2: '#E8D0A8', len: 14, orn: '#E8C070'}}),
  ulzhan55: up(L18.aisha, {skin: '#D0A07C', shade: '#A07052', eye: 'almond', nose: 'straight', jaw: 0.88, cheek: 1.1, age: 0.62, hair: GR}, {build: 'normal', hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#2A6A7A'}, coat: {kind: 'dress', c: '#2A4A5A', c2: '#E8D0A8', len: 14, orn: '#D8B860'}}),
  ulzhan72: up(L18.aisha, {skin: '#CC9A76', shade: '#9A6A4E', eye: 'almond', nose: 'straight', jaw: 0.88, cheek: 1.06, age: 0.95, hair: '#E2DED8'}, {h: 0.89, build: 'normal', hat: {kind: 'kimeshek', c: '#F6F4EE', trim: '#3A4A5A'}, coat: {kind: 'dress', c: '#3A3A4A', c2: '#E8D0A8', len: 14, orn: '#C8A860'}}),
  // Жомарт: 13 → 26 (жас батыр, сауыт) → 36 → 56
  zhomart13: {...L20.esen11, hat: {kind: 'borik', c: '#8A2A1E', fur: '#4A3020', tall: 0.9}, coat: {kind: 'shekpen', c: '#4A5A3A', trim: '#C8A04A', len: 128}},
  zhomart26: up(L20.syrym39, {beard: 'thinMust', beardC: '#1A120C', age: 0.06, eye: 'almond', jaw: 1.04}, {}),
  zhomart36: up(L20.syrym39, {beard: 'short', beardC: '#1A120C', age: 0.3, eye: 'almond', jaw: 1.04}, {hat: {kind: 'dulga', c: '#9AA2AC', trim: '#B88A3A', tall: 1.06}}),
  zhomart56: up(L20.syrym43, {beard: 'full', beardC: '#7A746C', hair: '#5A544C', age: 0.6, eye: 'almond', jaw: 1.04}, {}),
  zhomart56h: up(L20.syrym47h, {beard: 'full', beardC: '#7A746C', hair: '#5A544C', age: 0.6, eye: 'almond', jaw: 1.04}, {}),
  // Тахир хан ≈35: қатал, қызба — қара-қызыл шапан, үкілі бөрік, сүйір сақал
  tahir: {h: 1.04, build: 'broad', face: {skin: '#C8966E', shade: '#946244', lip: '#9E5248', hair: '#0E0A08', brow: '#0E0A08', beardC: '#0E0A08', iris: '#1A0E08', long: 1.06, jaw: 1.06, cheek: 0.96, eye: 'narrow', eyeSize: 0.92, nose: 'aquiline', noseSize: 1.1, beard: 'goatee', browShape: 'straight', browW: 1.2, age: 0.25},
    hat: {kind: 'borik', c: '#2A0E10', fur: '#1A120C', tall: 1.2, uki: true, jewel: '#B82A2A'}, coat: {kind: 'shapan', c: '#5A1218', trim: '#1A1010', orn: '#B8963A', len: 116}, shirt: '#2A2020', pants: '#1A1410', boots: '#120C08', belt: '#1A0E08', buckle: '#B8963A', gear: {sabre: '#1A0E08'}, rings: '#B8963A'},
  // Хақназар: бала (ноғай ордасында) → жас хан ≈30 → қарт хан ≈72
  haqBoy: {...folkLook(31, 'boy'), h: 0.84, face: {...folkLook(31, 'boy').face, skin: '#D0A078', shade: '#9E6E4C', eye: 'almond', nose: 'straight'}, hat: {kind: 'tymaq', c: '#6A4A2A', fur: '#2A1A10', flaps: 'up'}, coat: {kind: 'shapan', c: '#6A5A3A', trim: '#C8A04A', len: 130}},
  haq30: {h: 1.06, build: 'hero', face: {skin: '#D0A078', shade: '#9E6E4C', lip: '#A65A50', hair: '#140E0A', brow: '#140E0A', beardC: '#140E0A', iris: '#24160C', long: 1.04, jaw: 1.02, cheek: 1.0, eye: 'almond', eyeSize: 1.02, nose: 'straight', noseSize: 1.02, beard: 'short', browShape: 'arched', browW: 1.05, age: 0.2},
    hat: {kind: 'borik', c: '#F4EEDE', fur: '#4A3420', tall: 1.14, uki: true, jewel: '#2A8ACA'}, coat: {kind: 'shapan', c: '#1E4A6A', trim: '#E2B84A', orn: '#E2B84A', len: 116}, shirt: '#F0E6CC', pants: '#2A2420', boots: '#1E140C', belt: '#2A1A10', buckle: '#E2B84A', gear: {sabre: '#1E1410', quiver: true}, rings: '#E2B84A'},
  haq72: {h: 1.02, build: 'broad', face: {skin: '#C8966E', shade: '#966446', lip: '#9A5A50', hair: '#D8D4CC', brow: '#C8C2B8', beardC: '#ECEAE4', iris: '#24160C', long: 1.06, jaw: 1.0, cheek: 0.98, eye: 'almond', eyeSize: 0.96, nose: 'straight', noseSize: 1.04, beard: 'long', browShape: 'arched', browW: 1.05, age: 0.92},
    hat: {kind: 'borik', c: '#F4EEDE', fur: '#4A3420', tall: 1.14, uki: true, jewel: '#2A8ACA'}, coat: {kind: 'shapan', c: '#1E4A6A', trim: '#E2B84A', orn: '#E2B84A', len: 118}, shirt: '#F0E6CC', pants: '#2A2420', boots: '#1E140C', belt: '#2A1A10', buckle: '#E2B84A', gear: {sabre: '#1E1410'}, rings: '#E2B84A'},
  // ноғай мырзасы ≈45: биік ноғай бөркі, ұзын қызыл-қоңыр шапан, мұрт
  nogai: {h: 1.04, build: 'broad', face: {skin: '#C89A72', shade: '#966848', lip: '#9E5A4E', hair: '#2A1E16', brow: '#2A1E16', beardC: '#2A1E16', iris: '#24160C', long: 1.08, jaw: 1.0, cheek: 1.04, eye: 'hooded', eyeSize: 0.96, nose: 'aquiline', noseSize: 1.08, beard: 'full', browShape: 'bushy', age: 0.42},
    hat: {kind: 'borik', c: '#4A2A1A', fur: '#6A5A4A', tall: 1.35, jewel: '#D9AE4A'}, coat: {kind: 'shapan', c: '#7A3A24', trim: '#D9AE4A', orn: '#D9AE4A', len: 112, stripes: ['#7A3A24', '#5A2A1A', '#7A3A24']}, shirt: '#E8DCC0', pants: '#3A2A1E', boots: '#2A1A10', belt: '#2A1A10', buckle: '#D9AE4A', gear: {sabre: '#2A1A10'}},
  // Шейх-Мамай — ноғай билеушісі (қарт)
  shaykhMamay: {...elder20(5), h: 1.0, hat: {kind: 'salde', c: '#F4EEDE', c2: '#7A3A24', tall: 1.1, jewel: '#D9AE4A'}, coat: {kind: 'shapan', c: '#6A2A1A', trim: '#D9AE4A', orn: '#D9AE4A', len: 112}},
  // Бақай ≈22 — Төлеудің немересі: көңілді кәрізші, жеңін түрген
  bakai: up(L20.toleu61, {beard: 'none', age: 0.02, hair: '#1A120C', brow: '#1A120C', cheekFat: 0.2, eyeSize: 1.06}, {h: 1.0, build: 'normal', hat: {kind: 'takiya', c: '#2A5A8A', trim: '#E8DCC0'}, coat: {kind: 'kamzol', c: '#6A5A3A', len: 200, sleeve: 'rolled'}}),
  // Хайдар ≈38 — қолжазба жазушы
  haidar38: up(L20.haidar, {beard: 'short', beardC: '#1A120C', age: 0.3}, {h: 1.0, build: 'normal', hat: {kind: 'salde', c: '#F4F0E6', c2: '#2A5A8A', tall: 1.05}, coat: {kind: 'shapan', c: '#2A4A6A', trim: '#E2C070', len: 118}}),
  // хатшы, жасауыл, шабарман
  scribe: {...elder20(7), hat: {kind: 'salde', c: '#F4F0E6', c2: '#5A5A3A', tall: 0.95}, coat: {kind: 'shapan', c: '#5A5A3A', trim: '#C8A04A', len: 130}},
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+h?$/, '')} voice={voice} {...p} look={L21[k]} />;
export const Akzhol85 = mk('akzhol85', 'АҚЖОЛ'), Aisha76 = mk('aisha76');
export const Syrym49 = mk('syrym49', 'СЫРЫМ'), Syrym65 = mk('syrym65', 'СЫРЫМ');
export const Toleu74 = mk('toleu74', 'ТӨЛЕУ'), Toleu86 = mk('toleu86', 'ТӨЛЕУ');
export const Esen21 = mk('esen21', 'ЕСЕН'), Esen36 = mk('esen36', 'ЕСЕН'), Esen60 = mk('esen60', 'ЕСЕН'), Esen79 = mk('esen79', 'ЕСЕН');
export const Ulzhan20 = mk('ulzhan20', 'ҰЛЖАН'), Ulzhan32 = mk('ulzhan32', 'ҰЛЖАН'), Ulzhan55 = mk('ulzhan55', 'ҰЛЖАН'), Ulzhan72 = mk('ulzhan72', 'ҰЛЖАН');
export const Zhomart13 = mk('zhomart13', 'ЖОМАРТ-БАЛА'), Zhomart26 = mk('zhomart26', 'ЖОМАРТ'), Zhomart36 = mk('zhomart36', 'ЖОМАРТ'), Zhomart56 = mk('zhomart56', 'ЖОМАРТ'), Zhomart56h = mk('zhomart56h', 'ЖОМАРТ');
export const Tahir = mk('tahir', 'ТАХИР ХАН'), HaqBoy = mk('haqBoy'), Haq30 = mk('haq30', 'ХАҚНАЗАР'), Haq72 = mk('haq72', 'ХАҚНАЗАР');
export const Nogai = mk('nogai', 'НОҒАЙ МЫРЗА'), ShaykhMamay = mk('shaykhMamay'), Bakai = mk('bakai', 'БАҚАЙ'), Haidar38 = mk('haidar38'), Scribe = mk('scribe');
export const Warrior = ({i, ...p}: CP & {i: number}) => <Person name={'w21_' + i} {...p} look={warrior20(i)} />;
export const Elder = ({i, ...p}: CP & {i: number}) => <Person name={'el21_' + i} {...p} look={elder20(i)} />;
// ноғай жауынгері: биік бөрік, жолақ шапан
export const nogaiW = (i: number): Look2 => { const b = warrior20(i + 50); return {...b, hat: {kind: 'borik', c: ['#4A2A1A', '#3A3A2A', '#5A3A2A'][i % 3], fur: '#6A5A4A', tall: 1.3}, coat: {kind: 'shekpen', c: ['#7A3A24', '#6A5A3A', '#3A4A4A'][i % 3], trim: '#2A2018', len: 122}}; };
export const NogaiW = ({i, ...p}: CP & {i: number}) => <Person name={'nw_' + i} {...p} look={nogaiW(i)} />;
