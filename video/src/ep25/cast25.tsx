// «Қазақ хандығы. 12-бөлім: Салқам Жәңгір» (1628–1652). Жас өседі: Дәулет 44 → 68, Ақан 16 → 40, Ержан 5 → 17.
// Бет пішіні айқын әртүрлі: Жәңгір — БОЙЫ АЛАСА, бірақ кең иықты, айбатты (қалың мұрт, өткір көз); Батыр қонтайшы — сүйір бет, жіңішке мұрт, салқын;
// Жалаңтөс — алып, сақалы ағара бастаған; Толғанай — жас әйел; Ержан — жас жігіт; Ғалдама — 17 жасар жоңғар батыры.
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L24, oiratLook} from '../ep24/cast24';
import {L23} from '../ep23/cast23';
import {warrior20, elder20} from '../ep20/cast20';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const ZH = {kind: 'borik' as const, c: '#1E3A6A', fur: '#3A2618', tall: 1.2, uki: true, jewel: '#D9AE4A'};
export const L25: Record<string, Look2> = {
  // Жәңгір: аласа (h 0.9), бірақ 'hero' — кең иық; қалың мұрт, қысқа сақал, өткір көз
  zhangir: up(L24.zhangir, {beard: 'short', beardC: '#1A120C', age: 0.2, jaw: 1.14, cheek: 1.06, eye: 'narrow', browShape: 'bushy', noseSize: 1.06}, {h: 0.9, build: 'hero', hat: ZH,
    coat: {kind: 'shapan', c: '#1E3A6A', c2: '#E8D0A0', trim: '#D9AE4A', orn: '#F2C860', len: 136}, gear: {sabre: '#1A100A', plates: '#7A8088'}}),
  zhangir40: up(L24.zhangir, {beard: 'short', beardC: '#3A302A', hair: '#3A302A', age: 0.5, jaw: 1.14, cheek: 1.06, eye: 'narrow', browShape: 'bushy', noseSize: 1.06}, {h: 0.9, build: 'hero', hat: ZH,
    coat: {kind: 'shekpen', c: '#1E3A6A', trim: '#D9AE4A', len: 130, mail: true}, gear: {sabre: '#1A100A', plates: '#7A8088', pauldron: true}}),
  // Батыр қонтайшы: сүйір ұзын бет, жіңішке мұрт, салқын көз; сары-қызыл жоңғар киімі, биік бас киім
  batyr: {h: 1.04, build: 'slim', face: {skin: '#D0A27A', shade: '#9A6C4A', lip: '#9A564C', hair: '#0E0A08', brow: '#0E0A08', beardC: '#0E0A08', iris: '#1A120C',
      long: 1.16, jaw: 0.9, cheek: 1.1, chin: 1.06, eye: 'narrow', eyeSize: 0.86, nose: 'straight', noseSize: 0.96, beard: 'thinMust', browShape: 'straight', age: 0.4},
    hat: {kind: 'oirat', c: '#C8902A', c2: '#5A1E16'}, coat: {kind: 'ton', c: '#8A2A1E', c2: '#E8C860', trim: '#E8C860', orn: '#F2C860', len: 160},
    shirt: '#EDE2CA', pants: '#2A2018', boots: '#1A100A', sash: '#E8C860', gear: {sabre: '#1A100A'}},
  // Ғалдама: 17 жасар, жас, бет дөңгелек, мұртсыз; дулыға
  galdama: up(oiratLook(7), {beard: 'none', age: 0, long: 0.96, eyeSize: 1.04}, {h: 0.98, hat: {kind: 'dulga', c: '#8A7A5A', c2: '#5A1E16'}}),
  zhalantos: up(L24.zhalantos, {beardC: '#5A5048', hair: '#5A5048', age: 0.6}),
  daulet44: L24.daulet43,
  daulet59: up(L24.daulet43, {beard: 'full', beardC: '#6A625A', hair: '#6A625A', age: 0.65}),
  daulet68: up(L24.daulet43, {beard: 'long', beardC: '#D8D4CC', hair: '#CCC8C0', brow: '#B8B4AC', age: 0.9}, {h: 0.97, hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A', tall: 1.05},
    coat: {kind: 'shapan', c: '#3A4A5A', trim: '#C8A04A', orn: '#D9AE4A', len: 140}}),
  // Ақан: 16 (ep24-тегі бала) → 28–31 жауынгер (мұрт) → 40 (сақал)
  aqan16: up(L24.aqan, {age: 0.02, long: 1.0}, {h: 0.9}),
  aqan30: up(L24.aqan, {beard: 'mustache', beardC: '#140E0A', age: 0.25, long: 1.06, cheek: 1.0, eyeSize: 1.04, chin: 0.98}, {h: 1.0, head: 1.0, build: 'normal',
    hat: {kind: 'borik', c: '#7A2A1E', fur: '#4A3020', tall: 1.05}, coat: {kind: 'shekpen', c: '#2A5A6A', trim: '#E8C860', len: 126}, gear: {sabre: '#3A2214'}}),
  aqan40: up(L24.aqan, {beard: 'short', beardC: '#1A120C', age: 0.42, long: 1.06, cheek: 1.02, eyeSize: 1.02, chin: 1.0}, {h: 1.0, head: 1.0, build: 'normal',
    hat: {kind: 'borik', c: '#7A2A1E', fur: '#4A3020', tall: 1.08}, coat: {kind: 'shekpen', c: '#2A4A5A', trim: '#E8C860', len: 130, mail: true}, gear: {sabre: '#3A2214', quiver: true}}),
  // Толғанай: жас әйел, жаулық, жасыл көйлек
  tolganai: up(L23.saule, {age: 0.15, long: 0.98, eyeSize: 1.08}, {h: 0.9, hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#2A6A4A'}, coat: {kind: 'dress', c: '#2A6A4A', c2: '#E8D0A8', len: 14, orn: '#D9AE4A'}}),
  // Ержан: 5 жасар бала / 17 жасар жігіт
  erzhan5: up(L24.aqan, {age: 0, cheek: 1.14, eyeSize: 1.22, long: 0.9}, {h: 0.55, head: 1.18, hat: {kind: 'takiya', c: '#2A5A3A', trim: '#E8DCC0'}, coat: {kind: 'shekpen', c: '#8A5A2A', trim: '#E8C860', len: 110}}),
  erzhan17: up(L24.aqan, {age: 0.04, long: 1.04, nose: 'straight', eye: 'almond', browShape: 'arched'}, {h: 0.95, hat: {kind: 'borik', c: '#2A5A3A', fur: '#4A3020', tall: 1.0},
    coat: {kind: 'shekpen', c: '#5A3A2A', trim: '#E8C860', len: 122}, gear: {sabre: '#3A2214'}}),
  erbol72: L24.erbol72,
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+[a-zA-Z]?$/, '')} voice={voice} {...p} look={L25[k]} />;
export const Zhangir = mk('zhangir', 'ЖӘҢГІР'), Zhangir40 = mk('zhangir40', 'ЖӘҢГІР'), Batyr = mk('batyr', 'БАТЫР ҚОНТАЙШЫ'), Galdama = mk('galdama'), Zhalantos = mk('zhalantos', 'ЖАЛАҢТӨС');
export const Daulet44 = mk('daulet44', 'ДӘУЛЕТ'), Daulet59 = mk('daulet59', 'ДӘУЛЕТ'), Daulet68 = mk('daulet68', 'ДӘУЛЕТ');
export const Aqan16 = mk('aqan16', 'АҚАН'), Aqan30 = mk('aqan30', 'АҚАН'), Aqan40 = mk('aqan40', 'АҚАН'), Tolganai = mk('tolganai', 'ТОЛҒАНАЙ');
export const Erzhan5 = mk('erzhan5'), Erzhan17 = mk('erzhan17', 'ЕРЖАН'), Erbol72 = mk('erbol72');
// жоңғар жауынгері (кейбірі дулығамен)
export const Dz = ({i, ...p}: CP & {i: number}) => <Person name={'dz_' + i} {...p} look={i % 3 === 0 ? {...oiratLook(i), hat: {kind: 'dulga', c: '#7A6A4A', c2: '#5A1E16'}} : oiratLook(i)} />;
export {warrior20, elder20};
