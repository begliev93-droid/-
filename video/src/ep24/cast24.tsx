// «Қазақ хандығы. 11-бөлім: Есім хан» (1598–1628). Жас өседі: Есім 33 → 63, Ербол 42 → 72, Дәулет 23 → 44, Ақан 15 (жаңа).
// Бет пішіні мен дене бітімі айқын әртүрлі: Есім — биік, иықты (Еңсегей бойлы); Тұрсын — арық, сүйір иек, қиғаш көз, тәкаппар;
// Жалаңтөс — алып, қалың қара сақал; Әбілғазы — жас, ұзын мойын, сәлде; Ақан — бала.
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L23} from '../ep23/cast23';
import {bukharaW} from '../ep22/cast22';
import {warrior20, elder20} from '../ep20/cast20';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const KH = {kind: 'borik' as const, c: '#8A1E24', fur: '#4A3020', tall: 1.15, uki: true, jewel: '#D9AE4A'};
const KC = {kind: 'shapan' as const, c: '#6A1A24', c2: '#E8D0A0', trim: '#D9AE4A', orn: '#F2C860', len: 140};
export const L24: Record<string, Look2> = {
  // Есім — «Еңсегей бойлы»: биік, иықты
  esim33: up(L23.esim33, {}, {h: 1.1, build: 'hero', hat: KH, coat: KC}),
  esim45: up(L23.esim33, {beard: 'full', beardC: '#2A221C', age: 0.45, cheekFat: 0.18}, {h: 1.1, build: 'hero', hat: KH, coat: KC}),
  esim60: up(L23.esim33, {beard: 'full', beardC: '#8A8680', hair: '#7A7670', brow: '#5A5650', age: 0.75, cheekFat: 0.2}, {h: 1.08, build: 'hero', hat: KH, coat: KC}),
  // Тұрсын хан: арық, ұзын бет, сүйір иек, ешкі сақал, қара-қызыл киім
  tursyn: {h: 1.02, build: 'slim', face: {skin: '#CC9C74', shade: '#986846', lip: '#9A544A', hair: '#0E0A08', brow: '#0E0A08', beardC: '#0E0A08', iris: '#1E140C',
      long: 1.2, jaw: 0.82, cheek: 0.9, chin: 1.14, eye: 'narrow', eyeSize: 0.92, nose: 'hooked', noseSize: 1.12, beard: 'goatee', browShape: 'arched', age: 0.35},
    hat: {kind: 'borik', c: '#1A1A22', fur: '#6A4A2A', tall: 1.35, jewel: '#C82A2A'}, coat: {kind: 'shapan', c: '#2A1A22', c2: '#9A1E1E', trim: '#C82A2A', orn: '#D9AE4A', len: 140},
    shirt: '#EDE2CA', pants: '#2A2018', boots: '#1A100A', sash: '#9A1E1E', gear: {sabre: '#1A100A'}},
  // Жалаңтөс батыр: алып, қалың сақал, дулыға, сауыт
  zhalantos: {h: 1.08, build: 'hero', face: {skin: '#BE8C62', shade: '#8A5C3A', lip: '#94503E', hair: '#120C08', brow: '#120C08', beardC: '#120C08', iris: '#2A1A0E',
      long: 1.0, jaw: 1.22, cheek: 1.12, chin: 1.04, eye: 'almond', eyeSize: 0.9, nose: 'broad', noseSize: 1.12, beard: 'full', browShape: 'bushy', age: 0.3},
    hat: {kind: 'dulga', c: '#8A929C', c2: '#3A2A1E'}, coat: {kind: 'shekpen', c: '#3A4A2A', trim: '#B8963A', len: 130, mail: true},
    shirt: '#E0D4BA', pants: '#2A2018', boots: '#2A1A10', belt: '#3A2214', gear: {sabre: '#2A1A10', quiver: true, plates: '#7A8088', pauldron: true}},
  // Әбілғазы: жас (≈22), арық, ұзын мойын, ақ сәлде, жасыл шапан
  abilgazy: {h: 0.98, build: 'slim', face: {skin: '#D8AA80', shade: '#A47652', lip: '#B0645A', hair: '#1A120C', brow: '#1A120C', beardC: '#1A120C', iris: '#3A2414',
      long: 1.08, jaw: 0.86, cheek: 0.94, chin: 1.0, eye: 'almond', eyeSize: 1.06, nose: 'straight', noseSize: 1.0, beard: 'thinMust', browShape: 'arched', age: 0.05},
    hat: {kind: 'salde', c: '#FAF6EC', c2: '#2A6A4A', tall: 1.1, jewel: '#2A8A6A'}, coat: {kind: 'ton', c: '#2A6A4A', c2: '#E8D8B0', trim: '#D9AE4A', len: 160},
    shirt: '#F2EAD6', pants: '#2A2018', boots: '#5A3A1E', sash: '#D9AE4A'},
  zhomart74: L23.zhomart74,
  erbol42: L23.erbol42,
  erbol55: up(L23.erbol42, {beard: 'short', beardC: '#4A4440', hair: '#4A4440', age: 0.55}),
  erbol72: up(L23.erbol42, {beard: 'long', beardC: '#E2DED6', hair: '#D8D4CC', brow: '#CCC8C0', age: 0.95, cheekFat: 0.05}, {h: 0.97, build: 'normal', hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A', tall: 1.05}, coat: {kind: 'shapan', c: '#4A3A2A', trim: '#C8A04A', orn: '#D9AE4A', len: 140}, gear: undefined}),
  saule42: up(L23.saule, {age: 0.4}),
  saule67: up(L23.saule, {age: 0.85, brow: '#B8B2A8', shade: '#9A6A4A'}, {h: 0.88, hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#7A2A3A'}, coat: {kind: 'dress', c: '#4A2A3A', c2: '#E8D0A8', len: 14, orn: '#D9AE4A'}}),
  // Дәулет: ep23-тегі бала есейді — арық, ұзын бет, мұрт → сақал
  daulet23: up(L23.daulet, {beard: 'thinMust', age: 0.1, long: 1.06}, {h: 1.0, head: 1.0, hat: {kind: 'borik', c: '#2A5A3A', fur: '#4A3020', tall: 1.0}, coat: {kind: 'shekpen', c: '#5A4A2A', trim: '#3A2A1A', len: 124}, gear: {sabre: '#3A2214', quiver: true}}),
  daulet43: up(L23.daulet, {beard: 'short', beardC: '#1A120C', age: 0.4, long: 1.06, cheekFat: 0.1}, {h: 1.0, head: 1.0, build: 'normal', hat: {kind: 'borik', c: '#2A5A3A', fur: '#4A3020', tall: 1.05}, coat: {kind: 'shekpen', c: '#3A4A5A', trim: '#C8A04A', len: 124}, gear: {sabre: '#3A2214', quiver: true, plates: '#6E7884'}}),
  // Ақан: 15 жасар, дөңгелек бет, үлкен көз
  aqan: {h: 0.82, build: 'slim', head: 1.08, face: {skin: '#D2A078', shade: '#9E6E4C', lip: '#AE6258', hair: '#140E0A', brow: '#140E0A', iris: '#3A2414',
      long: 0.96, jaw: 0.84, cheek: 1.06, chin: 0.9, eye: 'round', eyeSize: 1.16, nose: 'button', noseSize: 0.88, beard: 'none', browShape: 'straight', age: 0, ears: 1.08},
    hat: {kind: 'takiya', c: '#7A2A1E', trim: '#E8DCC0'}, coat: {kind: 'shekpen', c: '#2A5A6A', trim: '#E8C860', len: 116}, shirt: '#EDE2CA', pants: '#3A2A1E', boots: '#2A1A10', belt: '#3A2214'},
  bakai: L23.bakai,
  // Шах-Саид сұлтан (Тұрсынның ұлы, жас): әкесіне ұқсас сүйір иек, сақалсыз
  shahsaid: up({...({} as Look2), face: {skin: '#CC9C74', shade: '#986846', lip: '#A05A4E', hair: '#0E0A08', brow: '#0E0A08', iris: '#1E140C', long: 1.12, jaw: 0.84, cheek: 0.92, chin: 1.08, eye: 'narrow', eyeSize: 1.0, nose: 'straight', noseSize: 1.0, beard: 'none', browShape: 'arched', age: 0}}, {},
    {h: 0.92, build: 'slim', hat: {kind: 'borik', c: '#7A1E24', fur: '#5A3A22', tall: 1.15}, coat: {kind: 'shapan', c: '#7A1E24', c2: '#E8D0A0', trim: '#D9AE4A', len: 140}, shirt: '#F2EAD6', pants: '#2A2018', boots: '#3A2214', sash: '#D9AE4A'}),
  // Жәңгір сұлтан (жас, сымбатты), Имамқұли хан (Бұхара), Абдурахим хан (Моғолстан)
  zhangir: up(L23.esim33, {beard: 'mustache', age: 0.08, long: 0.98, jaw: 1.06, eye: 'almond'}, {h: 1.04, build: 'hero', hat: {kind: 'borik', c: '#1E3A6A', fur: '#4A3020', tall: 1.1, uki: true}, coat: {kind: 'shekpen', c: '#1E3A6A', trim: '#D9AE4A', orn: '#D9AE4A', len: 124}}),
  imamkuli: up(L23.piri, {beard: 'full', beardC: '#2A1E14', age: 0.2, long: 1.0}, {hat: {kind: 'salde', c: '#FAF6EC', c2: '#2A4A7A', tall: 1.25, jewel: '#2A8AC8'}, coat: {kind: 'ton', c: '#2A4A7A', c2: '#D9AE4A', trim: '#D9AE4A', len: 160}}),
  abdurahim: {h: 1.0, build: 'stout', face: {skin: '#C89A72', shade: '#946646', lip: '#9A564C', hair: '#2A1E14', brow: '#2A1E14', beardC: '#3A2A1E', iris: '#2A1A0E',
      long: 1.0, jaw: 1.1, cheek: 1.16, chin: 0.96, eye: 'narrow', eyeSize: 0.92, nose: 'button', noseSize: 1.0, beard: 'short', browShape: 'straight', age: 0.5},
    hat: {kind: 'borik', c: '#C8A04A', fur: '#5A3A22', tall: 1.2, jewel: '#2A8A6A'}, coat: {kind: 'ton', c: '#7A5A1E', c2: '#E8D8B0', trim: '#2A8A6A', orn: '#F2C860', len: 160}, shirt: '#F2EAD6', pants: '#2A2018', boots: '#3A2214', sash: '#2A8A6A'},
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+[a-zA-Z]?$/, '')} voice={voice} {...p} look={L24[k]} />;
export const Esim33 = mk('esim33', 'ЕСІМ'), Esim45 = mk('esim45', 'ЕСІМ'), Esim60 = mk('esim60', 'ЕСІМ'), Tursyn = mk('tursyn', 'ТҰРСЫН ХАН'), Zhalantos = mk('zhalantos', 'ЖАЛАҢТӨС'), Abilgazy = mk('abilgazy', 'ӘБІЛҒАЗЫ');
export const Zhomart74 = mk('zhomart74', 'ЖОМАРТ'), Erbol42 = mk('erbol42', 'ЕРБОЛ'), Erbol55 = mk('erbol55', 'ЕРБОЛ'), Erbol72 = mk('erbol72', 'ЕРБОЛ');
export const Saule42 = mk('saule42', 'СӘУЛЕ'), Saule67 = mk('saule67', 'СӘУЛЕ'), Daulet23 = mk('daulet23', 'ДӘУЛЕТ'), Daulet43 = mk('daulet43', 'ДӘУЛЕТ'), Aqan = mk('aqan', 'АҚАН'), Bakai = mk('bakai', 'БАҚАЙ');
export const ShahSaid = mk('shahsaid'), Zhangir = mk('zhangir'), Imamkuli = mk('imamkuli'), Abdurahim = mk('abdurahim');
// массовка
export const Warrior = ({i, ...p}: CP & {i: number}) => <Person name={'w24_' + i} {...p} look={warrior20(i + 70)} />;
export const Elder = ({i, ...p}: CP & {i: number}) => <Person name={'el24_' + i} {...p} look={elder20(i + 40)} />;
export const BukharaW = ({i, ...p}: CP & {i: number}) => <Person name={'bw24_' + i} {...p} look={bukharaW(i + 70)} />;
// би: ақ сақал, қалпақ/бөрік, шапан, таяқ
export const biLook = (i: number): Look2 => { const b = elder20(i + 60); return {...b, coat: {kind: 'shapan', c: ['#4A3A2A', '#2A3A5A', '#5A2A2A', '#3A4A3A'][i % 4], trim: '#C8A04A', orn: '#D9AE4A', len: 140}}; };
export const Bi = ({i, ...p}: CP & {i: number}) => <Person name={'bi24_' + i} {...p} look={biLook(i)} />;
// қырғыз жігіті: ақ қалпақ (қара жиекті, биік), қысқа шекпен
export const kyrgyzLook = (i: number): Look2 => { const b = folkLook(i + 700, i % 4 === 3 ? 'oldman' : 'man');
  return {...b, hat: {kind: 'kalpak', c: '#FAF6EC', trim: '#141414', tall: 1.3}, coat: {kind: 'shekpen', c: ['#5A2A1E', '#2A3A4A', '#4A3A1E'][i % 3], trim: '#141414', len: 124}}; };
export const Kyrgyz = ({i, ...p}: CP & {i: number}) => <Person name={'kg_' + i} {...p} look={kyrgyzLook(i)} />;
// ойрат (қалмақ) жауынгері: ep14 ойрат бас киімі
export const oiratLook = (i: number): Look2 => { const b = warrior20(i + 300);
  return {...b, face: {...b.face, eye: 'narrow', cheek: 1.18, jaw: 1.1, nose: 'button', beard: i % 2 ? 'mustache' : 'thinMust'}, hat: {kind: 'oirat', c: ['#5A2A20', '#2A4A6A', '#6A5A1E'][i % 3], c2: '#2A1E16'},
    coat: {kind: 'shekpen', c: ['#6A3A1E', '#3A2A4A', '#5A1E1E'][i % 3], trim: '#C8A04A', len: 130}}; };
export const Oirat = ({i, ...p}: CP & {i: number}) => <Person name={'oi_' + i} {...p} look={oiratLook(i)} />;
// қатаған жігіттері (Тұрсынның жасағы): қара шекпен, қызыл белбеу
export const katLook = (i: number): Look2 => { const b = warrior20(i + 400); return {...b, coat: {kind: 'shekpen', c: ['#1E1A1E', '#2A2228', '#3A2A2A'][i % 3], trim: '#9A1E1E', len: 128}, sash: '#9A1E1E'}; };
export const Katagan = ({i, ...p}: CP & {i: number}) => <Person name={'kt_' + i} {...p} look={katLook(i)} />;
