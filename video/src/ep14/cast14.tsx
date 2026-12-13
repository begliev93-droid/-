// «Қазақ хандығы. 1-бөлім» кейіпкерлері (p2 қозғалтқышы, шынайы пропорция ≈7 бас)
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';

type CP = Omit<PersonP, 'look'>;
export const L14: Record<string, Look2> = {
  // Әбілқайыр хан — қатал, жеңілген, ашулы; қара-жасыл барқыт, алтын, үкі
  abulkhair: {h: 1.05, build: 'stout', head: 1.03, face: {skin: '#CF9A74', shade: '#9C6646', lip: '#9E564C', hair: '#2A2420', brow: '#1E1814', beardC: '#3A332E', iris: '#2A1A10', jaw: 1.15, cheek: 1.1, long: 1.0, eye: 'hooded', eyeSize: 0.9, eyeTilt: 0.15, nose: 'aquiline', noseSize: 1.15, beard: 'goatee', browShape: 'bushy', browW: 1.25, age: 0.6, scar: true, lips: 0.9},
    hat: {kind: 'borik', c: '#123A2E', fur: '#1A1410', trim: '#D9AE4A', uki: true, jewel: '#B8141E', tall: 1.2},
    coat: {kind: 'shapan', c: '#123A2E', c2: '#5A1418', trim: '#D9AE4A', orn: '#F2D27A', len: 95}, shirt: '#EDE4CE', pants: '#1E1A16', boots: '#1A120C', sash: '#D9AE4A'},
  // Керей — аға, сабырлы, салмақты; көк шапан, сақалы бурыл
  kerey: {h: 1.03, build: 'normal', face: {skin: '#D2A07A', shade: '#A06C4A', lip: '#A85E54', hair: '#4A423A', brow: '#2E2822', beardC: '#6A625A', iris: '#3A2414', jaw: 1.05, cheek: 1.02, long: 1.08, eye: 'almond', eyeSize: 0.95, nose: 'straight', noseSize: 1.05, beard: 'full', browShape: 'straight', browW: 1.05, age: 0.45},
    hat: {kind: 'borik', c: '#1E3A7A', fur: '#3A2A1E', trim: '#D9AE4A', tall: 1.1},
    coat: {kind: 'shapan', c: '#1E3A7A', c2: '#B8862E', trim: '#D9AE4A', orn: '#F2D27A', len: 100}, shirt: '#F3EEDF', pants: '#2A2622', boots: '#2B1C14', belt: '#9AA2AC', buckle: '#DDE2E8'},
  // Жәнібек — жігерлі, өткір; қызыл шапан, қара мұрт, қанжар
  zhanibek: {h: 1.06, build: 'broad', face: {skin: '#D09870', shade: '#9C6444', lip: '#A65A50', hair: '#120C0A', iris: '#2A1A10', jaw: 1.08, cheek: 1.06, long: 1.04, eye: 'narrow', eyeSize: 1.0, eyeTilt: 0.2, nose: 'aquiline', noseSize: 1.0, beard: 'goatee', browShape: 'straight', browW: 1.2, age: 0.2},
    hat: {kind: 'borik', c: '#9A141E', fur: '#14100C', trim: '#E2B84A', uki: true, tall: 1.1},
    coat: {kind: 'shapan', c: '#9A141E', c2: '#1F3A6A', trim: '#E2B84A', orn: '#FFE7A0', len: 105}, shirt: '#F6F0E0', pants: '#2A2420', boots: '#241610', belt: '#3A2A1E', buckle: '#D6DCE2', knife: true},
  // Ақжол — 17 жас, жас малшы
  akzhol: {h: 0.98, build: 'slim', face: {skin: '#C98E62', shade: '#985E40', lip: '#B0645A', hair: '#1A120C', iris: '#3A2414', long: 0.98, jaw: 0.9, cheek: 1.0, eye: 'round', eyeSize: 1.12, nose: 'straight', noseSize: 0.88, beard: 'none', browShape: 'arched', browW: 0.9, hairStyle: 'short'},
    hat: {kind: 'borik', c: '#7A4A26', fur: '#C8A070', tall: 0.85},
    coat: {kind: 'shekpen', c: '#A8824E', trim: '#5A3A1E', patch: true, len: 130}, shirt: '#E6DCC4', pants: '#4A3E30', boots: '#3A2A1E', belt: '#5A3E28'},
  // Ақжолдың анасы
  ana: {h: 0.93, build: 'slim', female: true, face: {skin: '#C89068', shade: '#986042', lip: '#AE5E58', hair: '#1A120C', iris: '#3A2414', long: 1.02, jaw: 0.9, eye: 'almond', eyeSize: 1.0, nose: 'straight', noseSize: 0.9, beard: 'none', browShape: 'arched', browW: 0.85, age: 0.35, hairStyle: 'braids'},
    hat: {kind: 'kimeshek', c: '#F4F0E6', c2: '#F8F4EC', trim: '#A82A2A'},
    coat: {kind: 'kamzol', c: '#2A4A6A', trim: '#D4B050', orn: '#A82A2A', len: 18}, shirt: '#6A2A3A', pants: '#4A2230', boots: '#3A2418'},
  // қарт әже
  azhe: {h: 0.86, build: 'slim', female: true, face: {skin: '#C08A64', shade: '#8E5A3C', lip: '#9A5A50', hair: '#D8D2C8', iris: '#3A2414', long: 1.0, jaw: 0.86, eye: 'narrow', eyeSize: 0.9, nose: 'broad', noseSize: 0.95, beard: 'none', browShape: 'thin', age: 1, hairStyle: 'bun'},
    hat: {kind: 'kimeshek', c: '#F0EADC', c2: '#F4EEE2', trim: '#8A2A2A'},
    coat: {kind: 'kamzol', c: '#5A3A2A', trim: '#B89A5A', len: 18}, shirt: '#3A4A3A', pants: '#2E2A26', boots: '#2A1E16'},
  // Асан қайғы — қарт жырау, ақ сақал, ақ қалпақ, тон
  asan: {h: 1.02, build: 'slim', face: {skin: '#C69472', shade: '#946244', lip: '#9A5A50', hair: '#E4E0D8', brow: '#D8D4CC', beardC: '#EEEAE2', iris: '#3A2A1A', long: 1.12, jaw: 0.95, cheek: 0.98, eye: 'hooded', eyeSize: 0.9, nose: 'long', noseSize: 1.08, beard: 'long', browShape: 'bushy', browW: 1.1, age: 1},
    hat: {kind: 'kalpak', c: '#EDE6D4', trim: '#3A2A1E', tall: 1.15},
    coat: {kind: 'ton', c: '#C8A878', trim: '#8A6A44', len: 135}, shirt: '#E8E0CC', pants: '#5A4A38', boots: '#3A2A1E', belt: '#5A3E28'},
  // Есен-Бұға — Моғолстан ханы: сәлде, зерлі көк шапан
  esenbuga: {h: 1.02, build: 'stout', face: {skin: '#D8A884', shade: '#A6744E', lip: '#A85E54', hair: '#14100C', beardC: '#1E1814', iris: '#2A1A10', jaw: 1.08, cheek: 1.12, long: 0.98, eye: 'almond', eyeSize: 0.95, nose: 'straight', noseSize: 1.1, beard: 'full', browShape: 'arched', browW: 1.1, age: 0.35, cheekFat: 0.4},
    hat: {kind: 'salde', c: '#F4F0E4', c2: '#D4C8A8', jewel: '#1E6AB8', tall: 1.1},
    coat: {kind: 'shapan', c: '#1E5A8A', c2: '#E2B83A', stripes: ['#1E5A8A', '#E2B83A', '#1E5A8A', '#F4F0E4', '#1E5A8A'], trim: '#E2B83A', orn: '#F4F0E4', len: 80}, shirt: '#F6F1E6', pants: '#2A2A3A', boots: '#5A1E1A', sash: '#E2B83A', rings: '#F2C440'},
  // жігіттер
  zhigit1: {h: 1.02, build: 'broad', face: {skin: '#C88A5E', shade: '#965A3A', lip: '#A0584C', hair: '#1A120C', jaw: 1.12, eye: 'narrow', nose: 'broad', beard: 'stubble', browShape: 'bushy'},
    hat: {kind: 'tymaq', c: '#5A3A22', fur: '#B88A50', flaps: 'up'},
    coat: {kind: 'shekpen', c: '#6A7A4A', trim: '#3A2A1E', len: 125}, shirt: '#E0D6C0', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  zhigit2: {h: 1.0, build: 'slim', face: {skin: '#D4A07A', shade: '#A26A48', lip: '#AE6458', hair: '#20160E', long: 1.08, eye: 'almond', nose: 'long', beard: 'thinMust', browShape: 'arched'},
    hat: {kind: 'borik', c: '#3A3A5A', fur: '#5A4A3A', tall: 0.95},
    coat: {kind: 'shekpen', c: '#8A4A2A', trim: '#E2B84A', len: 130}, shirt: '#ECE2CC', pants: '#2E2A26', boots: '#2A1E16', belt: '#5A3E28'},
  zhigit3: {h: 0.97, build: 'normal', face: {skin: '#BE8458', shade: '#8C5636', lip: '#9E5448', hair: '#14100C', jaw: 1.0, cheek: 1.1, eye: 'round', nose: 'button', beard: 'none', browShape: 'straight'},
    hat: {kind: 'takiya', c: '#2E5A4A', trim: '#E2C070'},
    coat: {kind: 'shekpen', c: '#3A5A7A', trim: '#2A2A2A', len: 128}, shirt: '#E6DCC8', pants: '#3A3028', boots: '#2A1C12', belt: '#2A2420'},
  guard: {h: 1.03, build: 'broad', face: {skin: '#C98E64', shade: '#985E40', lip: '#A0584C', hair: '#1A120C', jaw: 1.15, eye: 'narrow', nose: 'straight', beard: 'mustache', browShape: 'bushy'},
    hat: {kind: 'dulga', c: '#8E969E', trim: '#B88A3A', tall: 1.1},
    coat: {kind: 'shekpen', c: '#5E6670', mail: true, trim: '#2A3A2E', len: 120}, shirt: '#D8CEB8', pants: '#1E1A16', boots: '#1A120C', belt: '#3A2A1E', buckle: '#A0A6AE'},
};
// Ақжол 044-тен кейін: әкесінің қанжары белінде
L14.akzholK = {...L14.akzhol, knife: true};
const mk = (k: string, voice?: string) => (p: CP & {v?: string}) => <Person name={k} voice={voice} {...p} look={L14[p.v ?? k]} />;
export const Abulkhair = mk('abulkhair', 'ӘБІЛҚАЙЫР');
export const Kerey = mk('kerey', 'КЕРЕЙ');
export const Zhanibek = mk('zhanibek', 'ЖӘНІБЕК');
export const Akzhol = mk('akzhol', 'АҚЖОЛ');
export const Ana = mk('ana', 'АНАСЫ');
export const Azhe = mk('azhe', 'ӘЖЕ');
export const Asan = mk('asan', 'АСАН ҚАЙҒЫ');
export const EsenBuga = mk('esenbuga', 'ЕСЕН-БҰҒА');
export const Zhigit = (p: CP & {n: 1 | 2 | 3}) => <Person name={'zhigit' + p.n} {...p} look={L14['zhigit' + p.n]} />;
export const Guard14 = mk('guard');
