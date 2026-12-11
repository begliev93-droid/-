// «Аяз би. 2-іс» кейіпкерлері — әрқайсысы өзгеше: бой, дене, бет пішіні, мұрын, көз, сақал, киім түсі
import React from 'react';
import {Person, PersonP, Look2} from './person';

type CP = Omit<PersonP, 'look'>;
export const L13: Record<string, Look2> = {
  ayaz: {h: 1.04, build: 'slim', face: {skin: '#D7A076', shade: '#A9714E', lip: '#B0645A', hair: '#17100C', iris: '#3E2616', long: 1.07, jaw: 0.95, cheek: 1.02, eye: 'almond', eyeSize: 1.02, nose: 'straight', noseSize: 0.95, beard: 'thinMust', browShape: 'straight', browW: 0.95},
    hat: {kind: 'kalpak', c: '#F4F0E4', trim: '#141414', tall: 1.05},
    coat: {kind: 'shapan', c: '#1D3466', c2: '#8E1F2A', trim: '#C99A3A', orn: '#F2D27A', len: 118}, shirt: '#F3EEDF', pants: '#2A2622', boots: '#2B1C14', belt: '#9AA2AC', buckle: '#DDE2E8'},
  khan: {h: 1.07, build: 'broad', head: 1.04, face: {skin: '#D4A07C', shade: '#A26C4C', lip: '#A85E54', hair: '#6E655C', brow: '#3C342E', beardC: '#7C736A', iris: '#3A2414', jaw: 1.18, cheek: 1.08, long: 1.02, eye: 'hooded', eyeSize: 0.95, nose: 'aquiline', noseSize: 1.12, beard: 'full', browShape: 'bushy', browW: 1.2, age: 0.5, lips: 1.05},
    hat: {kind: 'borik', c: '#A3141E', fur: '#4A3020', trim: '#E2B84A', uki: true, jewel: '#1E8A6A', tall: 1.15},
    coat: {kind: 'shapan', c: '#A11822', c2: '#1F5A3E', trim: '#D9AE4A', orn: '#FFE7A0', len: 95}, shirt: '#F6F0E0', pants: '#3A2A22', boots: '#2E1C12', sash: '#D9AE4A'},
  tokbai: {h: 0.95, build: 'fat', face: {skin: '#DB9A78', shade: '#AE6A4E', lip: '#B85C54', hair: '#2A1E16', iris: '#3A2414', cheekFat: 1, doubleChin: true, jaw: 1.12, cheek: 1.12, long: 0.94, eye: 'narrow', eyeSize: 0.85, nose: 'button', noseSize: 1.15, beard: 'mustache', browShape: 'thin', age: 0.35, lips: 1.15},
    hat: {kind: 'tymaq', c: '#6A2A1E', fur: '#D0742E', flaps: 'down'},
    coat: {kind: 'shekpen', c: '#7A4A26', trim: '#C08A3A', orn: '#5A2E14', len: 118}, shirt: '#ECE2CC', pants: '#3A2C22', boots: '#2E1E14', belt: '#A8AEB6', buckle: '#D6DCE2'},
  daulet: {h: 1.0, build: 'slim', face: {skin: '#E0AE86', shade: '#B07B58', lip: '#B86A60', hair: '#2A1A10', iris: '#4E3018', long: 1.0, jaw: 0.92, eye: 'round', eyeSize: 1.12, nose: 'straight', noseSize: 0.9, beard: 'stubble', browShape: 'arched', browW: 0.85, freckles: true},
    hat: {kind: 'borik', c: '#3C3A40', fur: '#4A3A2E', tall: 0.85},
    coat: {kind: 'shekpen', c: '#5E7484', patch: true, len: 135}, shirt: '#DCD2BC', pants: '#4A4038', boots: '#4A3426', belt: '#5A3E28'},
  kulmyrza: {h: 0.98, build: 'fat', head: 1.03, face: {skin: '#E4B08E', shade: '#B27A5C', lip: '#A8544C', hair: '#120C0A', iris: '#2A1A10', cheekFat: 0.7, doubleChin: true, jaw: 1.1, cheek: 1.1, eye: 'hooded', eyeSize: 0.92, nose: 'hooked', noseSize: 1.18, beard: 'goatee', browShape: 'arched', browW: 1.05, mole: true, age: 0.3},
    hat: {kind: 'salde', c: '#E8A13A', c2: '#B86A1E', jewel: '#14936E', tall: 1.0},
    coat: {kind: 'shapan', c: '#6A2A7A', c2: '#2E8A6A', stripes: ['#6A2A7A', '#E2B83A', '#6A2A7A', '#2E8A6A', '#6A2A7A', '#C8443A'], trim: '#E2B83A', orn: '#7A2A8A', len: 70}, shirt: '#F6F1E6', pants: '#2E2A3A', boots: '#5A1E1A', sash: '#2E8A6A', rings: '#F2C440', purse: '#8A5A2E'},
  sarsen: {h: 1.0, build: 'slim', face: {skin: '#B97E54', shade: '#8A5636', lip: '#9A5446', hair: '#1A120C', iris: '#2E1C10', long: 1.1, jaw: 1.02, cheek: 1.08, eye: 'narrow', eyeSize: 1.0, nose: 'broad', noseSize: 1.05, beard: 'short', browShape: 'straight', browW: 1.05, age: 0.25},
    hat: {kind: 'takiya', c: '#E6DCC6', trim: '#7A5A3A'},
    coat: {kind: 'shirt', c: '#E2D6BA', patch: true, sleeve: 'rolled'}, shirt: '#E2D6BA', pants: '#6A5844', boots: '#6A5844', barefoot: true, sash: '#8A6A48'},
  zharshy: {h: 1.09, build: 'slim', face: {skin: '#CF976C', shade: '#9E6646', lip: '#A85C50', hair: '#1E1410', iris: '#3A2414', long: 1.15, jaw: 0.9, eye: 'almond', eyeSize: 1.05, nose: 'long', noseSize: 1.12, beard: 'chin', browShape: 'arched', browW: 1.1},
    hat: {kind: 'borik', c: '#B8322A', fur: '#2A2420', tall: 1.35},
    coat: {kind: 'shekpen', c: '#C4472E', trim: '#2A2A2A', orn: '#E8C870', len: 140}, shirt: '#F0E6D0', pants: '#2E2A26', boots: '#2A1C12', belt: '#3A2A1E'},
  qyzmetshi: {h: 0.92, build: 'normal', face: {skin: '#D6A27E', shade: '#A86E50', lip: '#AE6458', hair: '#1A120E', iris: '#3A2414', long: 0.96, cheek: 1.05, eye: 'narrow', eyeSize: 0.9, nose: 'button', beard: 'thinMust', browShape: 'thin'},
    hat: {kind: 'takiya', c: '#1E1E26', trim: '#8A8A9A'},
    coat: {kind: 'shekpen', c: '#5C5A62', len: 140}, shirt: '#E2DAC8', pants: '#34302C', boots: '#2A1E16', belt: '#2A2420'},
  wife: {h: 0.92, build: 'slim', female: true, face: {skin: '#C88E64', shade: '#986040', lip: '#B4605A', hair: '#140E0A', iris: '#3A2414', long: 1.0, jaw: 0.88, eye: 'almond', eyeSize: 1.08, nose: 'straight', noseSize: 0.85, beard: 'none', browShape: 'arched', browW: 0.8, hairStyle: 'braids'},
    hat: {kind: 'kimeshek', c: '#F4F0E6', c2: '#F8F4EC', trim: '#B23A2A'},
    coat: {kind: 'kamzol', c: '#2E6A5A', trim: '#D4B050', orn: '#8A2A22', len: 18}, shirt: '#8A2A30', pants: '#6A2228', boots: '#3A2418'},
  kid1: {child: true, h: 0.62, face: {skin: '#C68C62', shade: '#966040', lip: '#B86A60', hair: '#1A120C', eye: 'round', eyeSize: 1.25, nose: 'button', noseSize: 0.8, hairStyle: 'short', cheekFat: 0.6}, hat: {kind: 'takiya', c: '#C44A30'},
    coat: {kind: 'shirt', c: '#D8CCB0', patch: true}, shirt: '#D8CCB0', pants: '#5A4A38', boots: '#5A4A38', barefoot: true},
  kid2: {child: true, h: 0.55, female: true, face: {skin: '#CA9068', shade: '#9A6444', lip: '#C0706A', hair: '#1A120C', eye: 'round', eyeSize: 1.3, nose: 'button', noseSize: 0.75, hairStyle: 'braids', cheekFat: 0.8},
    coat: {kind: 'dress', c: '#B84A5A', len: 14}, shirt: '#B84A5A', pants: '#6A3A3A', boots: '#3A2A20'},
  kid3: {child: true, h: 0.48, face: {skin: '#C48A60', shade: '#946040', lip: '#BE6E66', hair: '#20160E', eye: 'round', eyeSize: 1.35, nose: 'button', noseSize: 0.7, hairStyle: 'short', cheekFat: 1},
    coat: {kind: 'shirt', c: '#7A9AB0'}, shirt: '#7A9AB0', pants: '#4A3E34', boots: '#4A3E34', barefoot: true},
  guard: {h: 1.03, build: 'broad', face: {skin: '#C98E64', shade: '#985E40', lip: '#A0584C', hair: '#1A120C', jaw: 1.15, eye: 'narrow', nose: 'straight', beard: 'mustache', browShape: 'bushy'},
    hat: {kind: 'borik', c: '#2E2622', fur: '#5A3E26', tall: 0.95},
    coat: {kind: 'shekpen', c: '#8E2A22', trim: '#3A2A1E', len: 120}, shirt: '#E0D6C0', pants: '#2E2A26', boots: '#2A1C12', belt: '#3A2A1E', buckle: '#A0A6AE'},
};
const mk = (k: string, voice?: string) => (p: CP & {v?: string}) => <Person name={k} voice={voice} {...p} look={L13[p.v ?? k]} />;
export const Ayaz2 = mk('ayaz', 'АЯЗ');
export const Khan2 = mk('khan', 'ХАН');
export const Tokbai2 = mk('tokbai', 'ТОҚБАЙ');
export const Daulet = mk('daulet', 'ДӘУЛЕТ');
export const Kulmyrza = mk('kulmyrza', 'ҚҰЛМЫРЗА');
export const Sarsen = mk('sarsen', 'СӘРСЕН');
export const Zharshy = mk('zharshy', 'ЖАРШЫ');
export const Qyzmetshi = mk('qyzmetshi', 'ҚЫЗМЕТШІ');
export const Wife = mk('wife');
export const Kid = (p: CP & {n: 1 | 2 | 3}) => <Person name={'kid' + p.n} {...p} look={L13['kid' + p.n]} />;
export const Guard2 = mk('guard');
