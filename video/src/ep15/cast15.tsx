// «Қазақ хандығы. 2-бөлім: Бетпақдала» — жаңа кейіпкерлер (p2) + ep14 құрамы
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L14} from '../ep14/cast14';
export {Abulkhair, Kerey, Zhanibek, Akzhol, Ana, Azhe, Asan, EsenBuga, Guard14, L14} from '../ep14/cast14';
export {Ride} from '../ep14/common14';

type CP = Omit<PersonP, 'look'>;
export const L15: Record<string, Look2> = {
  // Жолбасшы — 70-тен асқан қарт: ақ сақал, күнге күйген бет, ескі тон, таяқ
  zholbasshy: {h: 0.98, build: 'slim', face: {skin: '#A8704A', shade: '#7A4A2C', lip: '#8A4A40', hair: '#E8E4DC', brow: '#DCD8D0', beardC: '#F2EEE6', iris: '#2A1A0E', long: 1.1, jaw: 0.95, cheek: 1.05, eye: 'narrow', eyeSize: 0.92, nose: 'aquiline', noseSize: 1.08, beard: 'long', browShape: 'bushy', browW: 1.15, age: 1},
    hat: {kind: 'tymaq', c: '#6A5A44', fur: '#D8CCB4', flaps: 'up'},
    coat: {kind: 'ton', c: '#9A7A52', trim: '#5A4028', patch: true, len: 138}, shirt: '#D8CCB0', pants: '#5A4A38', boots: '#3A2A1E', belt: '#4A3424'},
  // Төлеу — 8 жас, тақия, үлкен көзді бала
  toleu: {h: 0.72, build: 'slim', child: true, face: {skin: '#CC9468', shade: '#9A6244', lip: '#B4665C', hair: '#1A120C', iris: '#3A2414', long: 0.92, jaw: 0.85, cheek: 1.12, eye: 'round', eyeSize: 1.25, nose: 'button', noseSize: 0.8, beard: 'none', browShape: 'arched', age: 0},
    hat: {kind: 'takiya', c: '#2A5A8A', trim: '#E2C070'},
    coat: {kind: 'shekpen', c: '#B86A3A', trim: '#5A3A1E', len: 120}, shirt: '#E8DCC4', pants: '#4A3E30', boots: '#3A2A1E', belt: '#5A3E28'},
  // Қарабай — ірі денелі, қалың қара сақал, қызыл шекпен
  qarabai: {h: 1.06, build: 'stout', face: {skin: '#C88A60', shade: '#965A3C', lip: '#9E544A', hair: '#14100C', beardC: '#14100C', iris: '#2A1A10', jaw: 1.2, cheek: 1.15, long: 1.0, eye: 'narrow', eyeSize: 0.9, nose: 'broad', noseSize: 1.12, beard: 'full', browShape: 'bushy', browW: 1.25, age: 0.4},
    hat: {kind: 'tymaq', c: '#3A2418', fur: '#8A6A44', flaps: 'up'},
    coat: {kind: 'shekpen', c: '#9A2A22', trim: '#3A1A10', len: 120}, shirt: '#E0D4BC', pants: '#2E2622', boots: '#241810', belt: '#3A2A1E', buckle: '#B8A060'},
  // Жанбай — арық, ұшкір сақал, сұр шапан
  zhanbai: {h: 1.02, build: 'slim', face: {skin: '#D0A078', shade: '#9E6C4C', lip: '#A85E54', hair: '#3A322A', beardC: '#4A423A', iris: '#2A1A10', long: 1.18, jaw: 0.88, cheek: 0.95, eye: 'almond', eyeSize: 0.95, nose: 'long', noseSize: 1.1, beard: 'chin', browShape: 'arched', browW: 1.0, age: 0.45},
    hat: {kind: 'kalpak', c: '#E8E0CC', trim: '#2A2A2A', tall: 1.05},
    coat: {kind: 'shapan', c: '#7A7A72', trim: '#3A3A34', len: 110}, shirt: '#E6DCC8', pants: '#2E2A26', boots: '#2A1E16', belt: '#3A2A1E'},
  // Қашқын — жыртық шекпен, арық, шаршаған
  qashqyn: {h: 1.0, build: 'slim', face: {skin: '#B88058', shade: '#885234', lip: '#985248', hair: '#1A120C', iris: '#2A1A10', long: 1.1, jaw: 0.95, cheek: 0.9, eye: 'hooded', eyeSize: 0.95, nose: 'straight', beard: 'stubble', browShape: 'straight', age: 0.35},
    hat: {kind: 'borik', c: '#4A3A2A', fur: '#6A5A44', tall: 0.9},
    coat: {kind: 'shekpen', c: '#6A5A44', trim: '#3A2A1E', patch: true, len: 125, sleeve: 'rolled'}, shirt: '#B8A888', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  // Төлеудің анасы
  toleuana: {h: 0.92, build: 'slim', female: true, face: {skin: '#D0A07A', shade: '#A06C4A', lip: '#B0605A', hair: '#1A120C', iris: '#3A2414', long: 1.0, jaw: 0.88, eye: 'round', eyeSize: 1.0, nose: 'button', noseSize: 0.9, beard: 'none', browShape: 'arched', hairStyle: 'bun', age: 0.25},
    hat: {kind: 'jaulyq', c: '#F4F0E6', c2: '#F0EAE0', trim: '#2A5A8A'},
    coat: {kind: 'kamzol', c: '#5A3A2A', trim: '#D4B050', len: 18}, shirt: '#3A4A6A', pants: '#2E2A26', boots: '#2A1E16'},
  // Қарабайдың немересі (кішкентай қыз)
  nemere: {h: 0.62, build: 'slim', child: true, female: true, face: {skin: '#C88E62', shade: '#985E40', lip: '#B4665C', hair: '#1A120C', iris: '#3A2414', long: 0.9, jaw: 0.84, cheek: 1.15, eye: 'round', eyeSize: 1.25, nose: 'button', noseSize: 0.75, beard: 'none', browShape: 'arched', hairStyle: 'braids', age: 0},
    hat: {kind: 'takiya', c: '#B82A3A', trim: '#E2C070'},
    coat: {kind: 'dress', c: '#6A2A3A', trim: '#D4B050', len: 40}, shirt: '#6A2A3A', pants: '#3A2A28', boots: '#3A2418'},
};
// Ақжол — әкесінің қанжары белінде (ep14 соңынан)
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L15[k]} />;
export const Zholbasshy = mk('zholbasshy', 'ЖОЛБАСШЫ');
export const Toleu = mk('toleu', 'ТӨЛЕУ');
export const Qarabai = mk('qarabai', 'ҚАРАБАЙ');
export const Zhanbai = mk('zhanbai', 'ЖАНБАЙ');
export const Qashqyn = mk('qashqyn', 'ҚАШҚЫН');
export const ToleuAna = mk('toleuana');
export const Nemere = mk('nemere');
export const AkzholK = (p: CP) => <Person name="akzhol" voice="АҚЖОЛ" {...p} look={L14.akzholK} />;
