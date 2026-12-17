// «Қазақ хандығы. 3-бөлім: Шу бойы» — жаңа кейіпкерлер (p2) + ep14/ep15 құрамы
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
export * from '../ep15/cast15';

type CP = Omit<PersonP, 'look'>;
export const L16: Record<string, Look2> = {
  // Құтлық — 60 жастағы моғол малшысы: қара тері тон, биік бөрік, ақ сақал
  qutlyq: {h: 0.98, build: 'normal', face: {skin: '#B47A50', shade: '#845034', lip: '#8E4C42', hair: '#D8D2C8', brow: '#CCC6BA', beardC: '#E6E2DA', iris: '#24160C', long: 1.05, jaw: 1.05, cheek: 1.2, eye: 'narrow', eyeSize: 0.85, nose: 'broad', noseSize: 1.0, beard: 'goatee', browShape: 'bushy', browW: 1.1, age: 0.85},
    hat: {kind: 'borik', c: '#5A2A1E', fur: '#2A2018', tall: 1.35},
    coat: {kind: 'ton', c: '#3A2A22', trim: '#1A120E', len: 132}, shirt: '#B8A888', pants: '#3A2E24', boots: '#1E1610', belt: '#6A4A2A'},
  // Бекболат — 18, Ақжолдың бала кезгі досы: жұқа шекпен, қалпақ, жас мұрт
  bekbolat: {h: 0.99, build: 'slim', face: {skin: '#C69064', shade: '#946044', lip: '#A65A50', hair: '#16100A', iris: '#2A1A10', long: 1.08, jaw: 0.95, cheek: 1.0, eye: 'almond', eyeSize: 1.02, nose: 'straight', noseSize: 1.0, beard: 'none', browShape: 'straight', age: 0.05},
    hat: {kind: 'kalpak', c: '#D8CCB0', trim: '#3A2A1E', tall: 1.0},
    coat: {kind: 'shekpen', c: '#4A5A3A', trim: '#2A3020', len: 118, patch: true}, shirt: '#D8CCB4', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  // Шабарман — моғол ордасының хабаршысы: көк шапан, сәлде
  shabarman: {h: 1.0, build: 'slim', face: {skin: '#C08A5E', shade: '#8E5A3C', lip: '#A0564C', hair: '#1A120C', beardC: '#1A120C', iris: '#2A1A10', long: 1.1, jaw: 0.95, cheek: 1.05, eye: 'almond', nose: 'aquiline', beard: 'mustache', browShape: 'straight', age: 0.3},
    hat: {kind: 'salde', c: '#F2EEE4', trim: '#2E6AB0'},
    coat: {kind: 'shapan', c: '#2E5A9A', trim: '#E2B83A', len: 120}, shirt: '#E8E0CC', pants: '#2A2620', boots: '#2A1C12', belt: '#E2B83A'},
  // моғол балалары
  mogboy1: {h: 0.74, build: 'slim', child: true, face: {skin: '#BE8458', shade: '#8E583A', lip: '#B0625A', hair: '#140E0A', iris: '#2A1A10', long: 0.9, jaw: 0.86, cheek: 1.18, eye: 'narrow', eyeSize: 1.15, nose: 'button', noseSize: 0.8, beard: 'none', browShape: 'straight', age: 0},
    hat: {kind: 'borik', c: '#6A3A22', fur: '#2A2018', tall: 1.1},
    coat: {kind: 'shekpen', c: '#5A4A6A', trim: '#2A2030', len: 118}, shirt: '#D8CCB4', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
  mogboy2: {h: 0.7, build: 'slim', child: true, face: {skin: '#C89062', shade: '#986040', lip: '#B4665C', hair: '#140E0A', iris: '#2A1A10', long: 0.88, jaw: 0.84, cheek: 1.2, eye: 'round', eyeSize: 1.2, nose: 'button', noseSize: 0.78, beard: 'none', browShape: 'arched', age: 0},
    hat: {kind: 'takiya', c: '#2E7A5A', trim: '#E2C070'},
    coat: {kind: 'shekpen', c: '#8A6A2A', trim: '#3A2A14', len: 118}, shirt: '#E0D6C0', pants: '#3A3028', boots: '#2A1C12', belt: '#3A2A1E'},
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L16[k]} />;
export const Qutlyq = mk('qutlyq', 'ҚҰТЛЫҚ');
export const Bekbolat = mk('bekbolat', 'БЕКБОЛАТ');
export const Shabarman = mk('shabarman', 'ШАБАРМАН');
export const MogBoy1 = mk('mogboy1');
export const MogBoy2 = mk('mogboy2');
