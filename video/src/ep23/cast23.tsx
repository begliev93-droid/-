// «Қазақ хандығы. 10-бөлім: Тәуекел хан» (1582–1598). Бет пішіні мен дене бітімі айқын әртүрлі; жас өседі (1583 → 1598).
// Тәуекел — ep22-дегі батыр (шаршы иек, тыртық); Есім 21 → 33 (сақал-мұрт шықты, денесі толысты); Ербол 27 → 42 (қысқа сақал);
// Жомарт 59 → 74 (ақ сақал, бүкірейген); Сәуле — жас ана (жаулық); Дәулет — 14 жасар арық бала; Құлмұхаммед — ұзын бет, ақ сәлде-бөрік;
// Степанов — орыс елшісі (қызыл ұзын кафтан, биік бөрік, қоңыр толық сақал); Пірмұхаммед — Бұхара билеушісі (қабырғада).
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L22, bukharaW} from '../ep22/cast22';
import {L21} from '../ep21/cast21';
import {L18} from '../ep18/cast18';
import {warrior20, elder20} from '../ep20/cast20';
import {folkLook} from '../ep14/kosh14';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
const WH = '#F0EEEA';
export const L23: Record<string, Look2> = {
  tauekel: L22.tauekel,
  tauekelW: up(L22.tauekel, {pale: 0.3} as any, {}), // жаралы (бет бозарған)
  esim21: up(L22.esim, {beard: 'thinMust', age: 0.08}, {h: 0.96}),
  esim33: up(L22.esim, {beard: 'short', beardC: '#140E0A', age: 0.25, cheekFat: 0.15, long: 1.0}, {h: 1.0, build: 'normal', hat: {kind: 'borik', c: '#8A1E24', fur: '#4A3020', tall: 1.05, uki: true}, coat: {kind: 'shekpen', c: '#2A3A6A', trim: '#D9AE4A', orn: '#D9AE4A', len: 124}, gear: {sabre: '#2A1A10', plates: '#7A8088', pauldron: true}}),
  abdolla: L22.abdolla,
  erbol27: up(L22.erbol, {beard: 'mustache', age: 0.1}),
  erbol42: up(L22.erbol, {beard: 'short', age: 0.38, cheekFat: 0.12}, {build: 'broad', gear: {sabre: '#3A2214', quiver: true, plates: '#6E7884'}}),
  zhomart59: L22.zhomart58,
  zhomart74: up(L22.zhomart58, {beardC: '#E6E2DA', hair: '#DCD8D0', brow: '#D0CCC4', age: 1}, {h: 0.95}),
  saule: up(L18.aisha, {skin: '#D8A884', shade: '#A87452', eye: 'round', eyeSize: 1.1, nose: 'button', jaw: 0.84, cheek: 1.1, age: 0.12, lip: '#B85A56'}, {h: 0.9, hat: {kind: 'jaulyq', c: '#F4F0E6', trim: '#7A2A3A'}, coat: {kind: 'dress', c: '#7A2A3A', c2: '#E8D0A8', len: 14, orn: '#D9AE4A'}}),
  daulet: {h: 0.84, build: 'slim', head: 1.06, face: {skin: '#D6A47C', shade: '#A27250', lip: '#AE6258', hair: '#1A120C', brow: '#1A120C', iris: '#3A2414',
      long: 1.04, jaw: 0.86, cheek: 0.98, chin: 0.94, eye: 'almond', eyeSize: 1.12, nose: 'straight', noseSize: 0.9, beard: 'none', browShape: 'straight', age: 0, ears: 1.1},
    hat: {kind: 'takiya', c: '#2A5A3A', trim: '#E8DCC0'}, coat: {kind: 'shekpen', c: '#8A6A3A', trim: '#3A2A1A', len: 118}, shirt: '#EDE2CA', pants: '#3A2A1E', boots: '#2A1A10', belt: '#3A2214'},
  ulzhan: L22.ulzhan73,
  bakai: up(L22.bakai, {age: 0.85, beardC: '#D8D2C8', hair: '#C8C2B8', brow: '#C8C2B8', beard: 'chin'}),
  qul: {h: 1.03, build: 'slim', face: {skin: '#C89A72', shade: '#946646', lip: '#9A564C', hair: '#2A1E14', brow: '#2A1E14', beardC: '#2A1E14', iris: '#2A1A0E',
      long: 1.18, jaw: 0.9, cheek: 0.92, chin: 1.08, eye: 'almond', eyeSize: 0.96, nose: 'long', noseSize: 1.1, beard: 'goatee', browShape: 'arched', age: 0.35},
    hat: {kind: 'borik', c: '#1E5A6A', fur: '#5A3A22', tall: 1.15, jewel: '#D9AE4A'}, coat: {kind: 'shapan', c: '#1E4A5A', c2: '#E8D8B0', trim: '#D9AE4A', orn: '#F2C860', len: 140},
    shirt: '#F2EAD6', pants: '#2A2018', boots: '#3A2214', sash: '#D9AE4A', rings: '#D9AE4A'},
  stepanov: {h: 1.05, build: 'stout', face: {skin: '#E2BC9C', shade: '#B48A6A', lip: '#B0645A', hair: '#6A4A2E', brow: '#5A3E26', beardC: '#6A4A2E', iris: '#4A6A7A',
      long: 1.06, jaw: 1.04, cheek: 1.02, chin: 1.0, eye: 'round', eyeSize: 0.98, nose: 'broad', noseSize: 1.14, beard: 'full', browShape: 'bushy', age: 0.4},
    hat: {kind: 'borik', c: '#7A1A1A', fur: '#3A2618', tall: 1.55}, coat: {kind: 'ton', c: '#8A1E1E', c2: '#D9AE4A', trim: '#D9AE4A', orn: '#F2C860', len: 175},
    shirt: '#F2EEE4', pants: '#3A2A1E', boots: '#B88A3A', sash: '#2A4A2A'},
  piri: up(L22.abdolla, {beard: 'short', cheekFat: 0.1, age: 0.3, long: 1.06}, {build: 'normal', hat: {kind: 'salde', c: '#FAF6EC', c2: '#7A1E3A', tall: 1.2, jewel: '#C82A2A'}, coat: {kind: 'ton', c: '#7A1E3A', c2: '#D9AE4A', trim: '#D9AE4A', len: 160}}),
  baker: up(folkLook(311, 'man'), {beard: 'full', beardC: '#3A2A1E', cheekFat: 0.4}, {build: 'fat', hat: {kind: 'takiya', c: '#F2EEE6', trim: '#2A5A8A'}, coat: {kind: 'kamzol', c: '#E8E0D0', len: 200, sleeve: 'rolled'}, shirt: '#F2EEE6'}),
  smith: up(folkLook(333, 'man'), {beard: 'short', beardC: '#2A1E14'}, {build: 'broad', hat: {kind: 'takiya', c: '#3A2A1E'}, coat: {kind: 'kamzol', c: '#5A4A3A', len: 200, sleeve: 'rolled'}}),
  tilmash: up(folkLook(355, 'man'), {beard: 'goatee'}, {hat: {kind: 'kalpak', c: '#F2ECDC', trim: '#2A2A2A'}, coat: {kind: 'shapan', c: '#4A3A5A', trim: '#C8A04A', len: 130}}),
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k.replace(/\d+[a-zA-Z]?$/, '')} voice={voice} {...p} look={L23[k]} />;
export const Tauekel = mk('tauekel', 'ТӘУЕКЕЛ'), TauekelW = mk('tauekelW', 'ТӘУЕКЕЛ'), Esim21 = mk('esim21', 'ЕСІМ'), Esim33 = mk('esim33', 'ЕСІМ'), Abdolla = mk('abdolla', 'АБДОЛЛА ХАН');
export const Erbol27 = mk('erbol27', 'ЕРБОЛ'), Erbol42 = mk('erbol42', 'ЕРБОЛ'), Zhomart59 = mk('zhomart59', 'ЖОМАРТ'), Zhomart74 = mk('zhomart74', 'ЖОМАРТ');
export const Saule = mk('saule', 'СӘУЛЕ'), Daulet = mk('daulet', 'ДӘУЛЕТ'), Ulzhan = mk('ulzhan'), Bakai = mk('bakai', 'БАҚАЙ');
export const Qul = mk('qul', 'ҚҰЛМҰХАММЕД'), Stepanov = mk('stepanov', 'СТЕПАНОВ'), Piri = mk('piri'), Baker = mk('baker'), Smith = mk('smith'), Tilmash = mk('tilmash');
// массовка
export const Warrior = ({i, ...p}: CP & {i: number}) => <Person name={'w23_' + i} {...p} look={warrior20(i + 40)} />;
export const Elder = ({i, ...p}: CP & {i: number}) => <Person name={'el23_' + i} {...p} look={elder20(i + 20)} />;
export const BukharaW = ({i, ...p}: CP & {i: number}) => <Person name={'bw23_' + i} {...p} look={bukharaW(i + 40)} />;
// орыс садақшысы-мылтықшы (стрелец): ұзын кафтан, бөрік, мылтық иықта
const RC = ['#8A1E1E', '#2A4A7A', '#3A5A2A', '#7A5A1E'];
export const russLook = (i: number): Look2 => { const b = folkLook(i + 500, 'man');
  return {...b, h: 1.0 + (i % 3) * 0.03, build: i % 2 ? 'normal' : 'broad', face: {...b.face, skin: '#E0B898', shade: '#B08868', beard: i % 3 ? 'full' : 'short', beardC: ['#6A4A2E', '#8A6A42', '#3A2A1E'][i % 3], hair: ['#6A4A2E', '#8A6A42', '#3A2A1E'][i % 3], eye: 'round', nose: i % 2 ? 'broad' : 'straight'},
    hat: {kind: 'borik', c: RC[i % 4], fur: '#3A2618', tall: 1.35}, coat: {kind: 'ton', c: RC[i % 4], c2: '#C8A04A', trim: '#C8A04A', len: 170}, shirt: '#EDE6D6', pants: '#3A2A1E', boots: '#5A3A1E', sash: '#E8C860'}; };
// мылтық (пищаль): ұзын ағаш қундақ, темір ұңғы, білте
export const Musket: React.FC<{s?: number; r?: number; smoke?: number}> = ({s = 1, r = 0, smoke = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -6 0 L 6 0 L 10 -70 L 4 -230 L -4 -230 L -10 -70 Z" fill="#6A3E1E" stroke="#2A160A" strokeWidth={2.4} />
  <path d="M -3 -120 L 3 -120 L 3 -380 L -3 -380 Z" fill="#5A5E64" stroke="#1E2024" strokeWidth={2} /><path d="M -5 -150 L 5 -150 M -5 -250 L 5 -250 M -5 -340 L 5 -340" stroke="#C8A04A" strokeWidth={3} />
  <path d="M 6 -95 q 14 -4 12 -18" stroke="#3A2A1A" strokeWidth={2.6} fill="none" />
  {smoke > 0 && [0, 1, 2].map((i) => <circle key={i} cx={-8 - i * 22} cy={-390 - i * 26} r={16 + i * 12} fill="#E8E4DC" opacity={smoke * (0.6 - i * 0.15)} />)}</g>;
export const Russ = ({i, ...p}: CP & {i: number}) => <Person name={'ru_' + i} {...p} look={russLook(i)} A={p.A ?? {sh: 14, el: 40, hand: 'hold'}} item={p.item ?? <g transform="rotate(170) translate(0,-30)"><Musket s={0.9} /></g>} />;
// хат пен мөр
export const Scroll: React.FC<{s?: number; open?: number; seal?: boolean; r?: number}> = ({s = 1, open = 1, seal = true, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <rect x={-70} y={-12} width={140} height={20 + 150 * open} fill="#EADBB6" stroke="#6A4A2A" strokeWidth={3} />
  {open > 0.4 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${50 - i * 4} ${24 + i * 24} L ${-50} ${24 + i * 24}`} stroke="#3A2414" strokeWidth={3} strokeDasharray="10 5" opacity={open} />)}
  {seal && <circle cx={0} cy={10 + 150 * open} r={14} fill="#8A1E1A" stroke="#4A0E0A" strokeWidth={2} />}
  <ellipse cx={0} cy={-12} rx={78} ry={12} fill="#D8C494" stroke="#6A4A2A" strokeWidth={3} /><ellipse cx={0} cy={10 + 150 * open} rx={78} ry={12} fill="#D8C494" stroke="#6A4A2A" strokeWidth={3} /></g>;
// тандыр нан (ыстық, бу шығады)
export const Nan: React.FC<{s?: number; half?: number; steam?: number}> = ({s = 1, half = 0, steam = 1}) => <g transform={`scale(${s})`}>
  {half < 0.5 ? <g><ellipse cx={0} cy={0} rx={46} ry={20} fill="#C8843A" stroke="#6A3A14" strokeWidth={3} /><ellipse cx={0} cy={-2} rx={26} ry={10} fill="#E8B060" />{[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={-2} r={2.4} fill="#6A3A14" />)}</g>
    : <g>{[-1, 1].map((d) => <path key={d} d={`M ${d * 6} -18 Q ${d * 50} -16 ${d * 48} 4 Q ${d * 30} 20 ${d * 6} 18 Z`} fill="#C8843A" stroke="#6A3A14" strokeWidth={3} transform={`translate(${d * 10},0) rotate(${d * 8})`} />)}</g>}
  {steam > 0 && [0, 1].map((i) => <path key={i} d={`M ${-10 + i * 20} -20 q -10 -20 0 -40 q 10 -20 0 -40`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.4 * steam} />)}</g>;
