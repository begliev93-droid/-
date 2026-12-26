// «Қазақ хандығы. 9-бөлім: Шығай хан» (1580–1582). Иесінің ережесі: бет пішіні мен дене бітімі АЙҚЫН әртүрлі.
// Шығай — ұзын жіңішке бет, ілмек мұрын, ұзын ақ сақал, бүкір, арық; Тәуекел — шаршы иек, қысық көз, қара қысқа сақал, батыр дене;
// Есім — дөңгелек жас бет, үлкен көз, сақалсыз, жіңішке; Абдолла — толық, дөңгелек бет, қалың қара сақал, үлкен сәлде;
// Ербол — сопақ бет, дөңгелек көз, кең мұрын, жұқа мұрт, түлкі тымақ; Жомарт — ep21-дегідей (сақалы ағарған).
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L21} from '../ep21/cast21';
import {warrior20, elder20} from '../ep20/cast20';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const WH = '#F0EEEA';
export const L22: Record<string, Look2> = {
  shigai: {h: 0.97, build: 'slim', head: 1.02, face: {skin: '#C4946E', shade: '#8E5E42', lip: '#94564C', hair: '#ECEAE4', brow: '#E2DED6', beardC: WH, iris: '#2A1A10',
      long: 1.16, jaw: 0.86, cheek: 0.9, chin: 1.1, eye: 'hooded', eyeSize: 0.9, eyeGap: 1.05, nose: 'hooked', noseSize: 1.18, beard: 'long', browShape: 'bushy', browW: 1.25, age: 1, ears: 1.12},
    hat: {kind: 'borik', c: '#F6F2E6', fur: '#6A4A2E', tall: 1.16, uki: true, jewel: '#B82A2A'}, coat: {kind: 'ton', c: '#6A1E2A', c2: '#E8DCC4', trim: '#D9AE4A', orn: '#D9AE4A', len: 150},
    shirt: '#F0E6CC', pants: '#2A2018', boots: '#1E140C', belt: '#3A2418', buckle: '#D9AE4A', rings: '#D9AE4A'},
  tauekel: {h: 1.09, build: 'hero', face: {skin: '#C8956A', shade: '#946040', lip: '#9C564A', hair: '#0C0806', brow: '#0C0806', beardC: '#0C0806', iris: '#1A0E08',
      long: 1.0, jaw: 1.16, cheek: 1.04, chin: 1.08, eye: 'narrow', eyeSize: 0.94, eyeTilt: 4, nose: 'straight', noseSize: 1.0, beard: 'short', browShape: 'straight', browW: 1.3, age: 0.22, scar: true},
    hat: {kind: 'borik', c: '#141414', fur: '#2A1E14', tall: 1.1, uki: true, jewel: '#C8C8D0'}, coat: {kind: 'shekpen', c: '#24402E', trim: '#C8CCD2', orn: '#C8CCD2', len: 120},
    shirt: '#E8DEC8', pants: '#1E1A16', boots: '#120C08', belt: '#1A120C', buckle: '#C8CCD2', gear: {sabre: '#1A120C', quiver: true, plates: '#6E7884', pauldron: true}},
  esim: {h: 0.9, build: 'slim', face: {skin: '#D4A47C', shade: '#A07050', lip: '#AE6058', hair: '#140E0A', brow: '#140E0A', iris: '#2A1A0E',
      long: 0.94, jaw: 0.9, cheek: 1.08, chin: 0.92, eye: 'round', eyeSize: 1.14, nose: 'button', noseSize: 0.92, beard: 'none', browShape: 'arched', age: 0, cheekFat: 0.25},
    hat: {kind: 'borik', c: '#B8302A', fur: '#4A3020', tall: 1.0, uki: true}, coat: {kind: 'shekpen', c: '#C8762A', trim: '#6A2A1A', len: 126},
    shirt: '#F2E8D2', pants: '#3A2A1E', boots: '#2A1A10', belt: '#4A2A16', buckle: '#D9AE4A', gear: {sabre: '#4A2A16'}},
  abdolla: {h: 1.02, build: 'fat', face: {skin: '#C69A74', shade: '#926646', lip: '#9A5248', hair: '#120C08', brow: '#120C08', beardC: '#120C08', iris: '#1A0E08',
      long: 0.98, jaw: 1.06, cheek: 1.18, chin: 1.0, eye: 'almond', eyeSize: 0.96, nose: 'aquiline', noseSize: 1.12, beard: 'full', browShape: 'thin', age: 0.42, cheekFat: 0.5, doubleChin: true},
    hat: {kind: 'salde', c: '#FAF6EC', c2: '#1E6A4A', tall: 1.3, jewel: '#2AA06A'}, coat: {kind: 'ton', c: '#1E6A4A', c2: '#D9AE4A', trim: '#D9AE4A', orn: '#F2C860', len: 165, stripes: ['#1E6A4A', '#D9AE4A', '#7A1E3A', '#1E6A4A']},
    shirt: '#F4ECD8', pants: '#2A1E18', boots: '#5A2A1A', sash: '#D9AE4A', rings: '#F2C860'},
  baba: {h: 1.0, build: 'slim', face: {skin: '#C09068', shade: '#8A5A3E', lip: '#8E4E44', hair: '#1A120C', brow: '#1A120C', beardC: '#1A120C', iris: '#1A0E08',
      long: 1.12, jaw: 0.92, cheek: 0.92, eye: 'narrow', eyeSize: 0.86, nose: 'long', noseSize: 1.1, beard: 'goatee', browShape: 'straight', age: 0.45},
    hat: {kind: 'salde', c: '#3A1A1A', c2: '#7A1E1E', tall: 1.1}, coat: {kind: 'shapan', c: '#5A1A1A', trim: '#2A1010', len: 140}, shirt: '#D8CCB4', pants: '#1A1410', boots: '#120C08', gear: {sabre: '#1A0E08'}},
  erbol: {h: 1.04, build: 'normal', face: {skin: '#D2A076', shade: '#9E6C4A', lip: '#A65C52', hair: '#1E140C', brow: '#1E140C', beardC: '#1E140C', iris: '#3A2414',
      long: 1.06, jaw: 0.96, cheek: 1.0, chin: 0.96, eye: 'round', eyeSize: 1.06, nose: 'broad', noseSize: 1.06, beard: 'thinMust', browShape: 'arched', age: 0.04, freckles: true},
    hat: {kind: 'tymaq', c: '#8A3A1A', fur: '#C8743A', flaps: 'up'}, coat: {kind: 'shekpen', c: '#A8742A', trim: '#4A2A16', len: 122},
    shirt: '#EDE2CA', pants: '#3A2A1E', boots: '#2A1A10', belt: '#3A2214', buckle: '#C8A04A', gear: {sabre: '#3A2214', quiver: true}},
  zhomart58: up(L21.zhomart56, {beardC: '#8E8880', hair: '#6E6860', age: 0.66}),
  zhomart58h: up(L21.zhomart56h, {beardC: '#8E8880', hair: '#6E6860', age: 0.66}),
  ulzhan73: L21.ulzhan72,
  esen80: up(L21.esen79, {age: 1}, {h: 0.95}),
  bakai: up(L21.bakai, {age: 0.42, beard: 'mustache', beardC: '#3A322A', cheekFat: 0.3}, {build: 'stout'}),
  bi: {...elder20(11), h: 0.98, face: {...elder20(11).face, long: 0.96, cheek: 1.14, jaw: 1.0, eye: 'almond', nose: 'broad', beard: 'chin', beardC: WH, hair: WH, brow: '#D8D4CC', age: 0.95, cheekFat: 0.35},
    hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A'}, coat: {kind: 'shapan', c: '#3A2A4A', trim: '#C8A04A', len: 128}},
  envoy: {...folkLook(77, 'man'), h: 1.0, hat: {kind: 'borik', c: '#2A4A6A', fur: '#5A3A22'}, coat: {kind: 'shapan', c: '#2A4A6A', trim: '#D9AE4A', len: 122}},
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+h?$/, '')} voice={voice} {...p} look={L22[k]} />;
export const Shigai = mk('shigai', 'ШЫҒАЙ ХАН'), Tauekel = mk('tauekel', 'ТӘУЕКЕЛ'), Esim = mk('esim', 'ЕСІМ'), Abdolla = mk('abdolla', 'АБДОЛЛА ХАН'), Baba = mk('baba');
export const Erbol = mk('erbol', 'ЕРБОЛ'), Zhomart58 = mk('zhomart58', 'ЖОМАРТ'), Zhomart58h = mk('zhomart58h', 'ЖОМАРТ'), Ulzhan73 = mk('ulzhan73', 'ҰЛЖАН');
export const Esen80 = mk('esen80', 'ЕСЕН'), Bakai = mk('bakai', 'БАҚАЙ'), Bi = mk('bi', 'БИ'), Envoy = mk('envoy');
// массовка: қазақ сарбаздары, күзетшілер (найзамен), ақсақалдар, халық; бұхар сарбаздары (сәлде, ұзын жолақ шапан)
export const Warrior = ({i, ...p}: CP & {i: number}) => <Person name={'w22_' + i} {...p} look={warrior20(i)} />;
export const Elder = ({i, ...p}: CP & {i: number}) => <Person name={'el22_' + i} {...p} look={elder20(i)} />;
export const bukharaW = (i: number): Look2 => { const b = folkLook(i + 300, 'man'); const C = ['#2A5A7A', '#6A2A3A', '#3A5A3A', '#7A5A2A'];
  return {...b, h: 1.0 + (i % 3) * 0.02, build: i % 2 ? 'normal' : 'broad', hat: {kind: 'salde', c: '#F4EEE0', c2: C[i % 4], tall: 1.05}, coat: {kind: 'ton', c: C[i % 4], c2: '#E8DCC0', trim: '#D9AE4A', len: 160, stripes: [C[i % 4], '#E8DCC0', C[i % 4]]}, gear: {sabre: '#2A1A10', plates: i % 2 ? '#8A8E94' : undefined}}; };
export const BukharaW = ({i, ...p}: CP & {i: number}) => <Person name={'bw_' + i} {...p} look={bukharaW(i)} />;
// найза (жерге тіреулі, қолмен ұстаған): x,y — адамның аяғы; dir — қай жаққа қарайды
export const Spear: React.FC<{x: number; y: number; s?: number; dir?: number; flag?: string}> = ({x, y, s = 1, dir = 1, flag}) => <g transform={`translate(${x + dir * 4 * s},${y}) scale(${s})`}>
  <path d="M 0 0 L 0 -560" stroke="#5A3A1E" strokeWidth={7} strokeLinecap="round" /><path d="M -9 -560 L 0 -620 L 9 -560 Z" fill="#B8BEC6" stroke="#4A4E54" strokeWidth={2} /><path d="M -8 -556 L 8 -556" stroke="#C8A04A" strokeWidth={5} />
  {flag && <path d="M 0 -548 Q 40 -540 74 -530 L 0 -500 Z" fill={flag} />}<path d="M -5 -560 q -14 18 -4 40 M 5 -560 q 14 18 4 40" stroke="#E8E0D0" strokeWidth={3} fill="none" opacity={0.8} /></g>;
// күзетші: найза ұстап тұр, басы ақырын бұрылады, тыныс алады (қатып қалмайды)
export const Guard: React.FC<CP & {i: number; bukhara?: boolean; flag?: string}> = ({i, bukhara, flag, ...p}) => { const yaw = typeof p.yaw === 'number' ? p.yaw : 35; const dir = yaw >= 0 ? 1 : -1; const s = p.s ?? 1;
  const P = bukhara ? BukharaW : Warrior; return <g><P i={i} {...p} A={{sh: 26, el: 52, hand: 'grip'}} /><Spear x={p.x} y={p.y} s={s} dir={dir * 0.9} flag={flag} /></g>; };
