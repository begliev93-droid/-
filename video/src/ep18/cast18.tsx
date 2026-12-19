// «Қазақ хандығы. 5-бөлім: Сауран» — кейіпкерлер 1469–1474: жасқа сай есейген + жаңалар
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {L14} from '../ep14/cast14';
import {L15} from '../ep15/cast15';
import {L17} from '../ep17/cast17';

type CP = Omit<PersonP, 'look'>;
const up = (b: Look2, face: Partial<Look2['face']>, o: Partial<Look2> = {}): Look2 => ({...b, ...o, face: {...b.face, ...face}});
export const L18: Record<string, Look2> = {
  // Ақжол ≈33–36: толық сақал, салмақты
  akzhol: up(L17.akzhol, {beard: 'short', age: 0.3, jaw: 1.0, cheek: 1.02}, {build: 'normal'}),
  // Анасы ≈56–60: ақ шаш, әжім, кимешек
  ana: up(L17.ana, {age: 0.78, hair: '#C8C2B8', brow: '#9A948C'}, {hat: {kind: 'kimeshek', c: '#F4F0E6', trim: '#B8402A'}}),
  // Төлеу ≈20: бозбала, жұқа мұрт
  toleu: up(L17.toleuY, {beard: 'thinMust', long: 1.04, jaw: 0.98, eyeSize: 1.0, age: 0.08}, {h: 1.0, build: 'slim', hat: {kind: 'borik', c: '#2A5A8A', fur: '#8A6A44', tall: 0.95},
    coat: {kind: 'shekpen', c: '#3A6A5A', trim: '#1E3A30', len: 128}}),
  // Бекболат ≈27
  bekbolat: up(L17.bekbolat, {beard: 'short', age: 0.2}, {}),
  // Қарабай — ақ сақалды қарт
  qarabai: up(L15.qarabai, {hair: '#B8B2AA', beardC: '#D8D2C8', brow: '#A8A29A', age: 0.75}, {}),
  // Жолбасшы — өте қарт
  zholbasshy: up(L17.zholbasshy, {age: 1}, {h: 0.93}),
  // Керей — қарт хан: ақ сақал
  kerey: up(L14.kerey, {hair: '#C8C2BA', beardC: '#E8E4DC', brow: '#B8B2AA', age: 0.85, beard: 'long'}, {}),
  // Жәнібек — қартайған: сақалы ағарған
  zhanibek: up(L14.zhanibek, {hair: '#8A847C', beardC: '#C8C2B8', brow: '#7A746C', age: 0.65, beard: 'short'}, {}),
  // Еренші сұлтан ≈30 — Жәнібектің үлкен ұлы: әкесіне ұқсас, қызыл шапан, кәмшат бөрік
  erenshi: up(L14.zhanibek, {hair: '#120C0A', beardC: '#120C0A', age: 0.15, beard: 'mustache', jaw: 1.04, eyeSize: 1.02}, {h: 1.04, build: 'broad',
    hat: {kind: 'borik', c: '#8A1E1E', fur: '#2A1E16', tall: 1.05}, coat: {kind: 'shapan', c: '#8A1E1E', trim: '#D9AE4A', len: 125, mail: true}}),
  // Махмұд сұлтан — Жәнібектің ұлы (сөзсіз)
  mahmud: up(L14.zhanibek, {hair: '#120C0A', beardC: '#120C0A', age: 0.05, beard: 'thinMust', jaw: 0.98, cheek: 1.0}, {h: 1.0, build: 'normal',
    hat: {kind: 'borik', c: '#1E3A6A', fur: '#2A1E16'}, coat: {kind: 'shapan', c: '#1E3A6A', trim: '#D9AE4A', len: 125, mail: true}}),
  // Бұрындық — Керейдің ұлы (сөзсіз)
  buryndyq: up(L14.kerey, {hair: '#2A2420', beardC: '#2A2420', age: 0.2, beard: 'short'}, {h: 1.03,
    hat: {kind: 'borik', c: '#E8E0CC', fur: '#4A3A2A'}, coat: {kind: 'shapan', c: '#2E5AA0', trim: '#E8E0CC', len: 125, mail: true}}),
  // Шайбани 19: тәкаппар
  shaybani: up(L17.shaybani, {age: 0.03, beard: 'thinMust', beardC: '#1A1410', eyeTilt: 0.18}, {}),
  // Шайх-Хайдар (сепия)
  haidar: L17.haidar,
  // Шейх (АҢЫЗ): ақ сәлде, ақ шапан, ұзын ақ сақал
  sheikh: {h: 0.98, build: 'slim', face: {skin: '#C89A72', shade: '#98684A', lip: '#9A5A50', hair: '#E8E4DC', brow: '#D8D4CC', beardC: '#F2EEE6', iris: '#2A1A0E', long: 1.1, jaw: 0.92, cheek: 0.98, eye: 'hooded', eyeSize: 0.9, nose: 'aquiline', noseSize: 1.05, beard: 'long', browShape: 'bushy', age: 1},
    hat: {kind: 'salde', c: '#F4F0E6', c2: '#2E6A5A', tall: 1.0}, coat: {kind: 'shapan', c: '#E8E0CC', trim: '#8A7A5A', len: 160}, shirt: '#F4F0E6', pants: '#D8D0C0', boots: '#6A4A2A'},
  // Мұхаммед-Мазид тархан: Темір әулетінің әкімі — сәлде, жасыл-алтын шапан
  mazid: {h: 1.02, build: 'stout', face: {skin: '#D4A27C', shade: '#A06E4C', lip: '#A65A52', hair: '#2A2420', brow: '#1E1814', beardC: '#2A2420', iris: '#2A1A10', long: 1.05, jaw: 1.1, cheek: 1.1, eye: 'hooded', eyeSize: 0.92, nose: 'hooked', noseSize: 1.15, beard: 'full', browShape: 'bushy', age: 0.5, cheekFat: 0.3},
    hat: {kind: 'salde', c: '#F2ECDC', c2: '#C8962A', tall: 1.1, jewel: '#2A8A6A'}, coat: {kind: 'shapan', c: '#2A6A4A', trim: '#D9AE4A', len: 160, orn: '#D9AE4A'}, shirt: '#E8DCC0', pants: '#4A3A2A', boots: '#3A2414', rings: '#D9AE4A'},
  // Мұса мырза (ноғай; сепия)
  musa: {h: 1.04, build: 'stout', face: {skin: '#CC9670', shade: '#9A6446', lip: '#9E564C', hair: '#3A322C', beardC: '#5A524A', iris: '#2A1A10', long: 1.02, jaw: 1.12, cheek: 1.1, eye: 'narrow', eyeSize: 0.9, nose: 'broad', noseSize: 1.1, beard: 'full', browShape: 'bushy', age: 0.6},
    hat: {kind: 'tymaq', c: '#6A3A1E', fur: '#3A2A1A'}, coat: {kind: 'ton', c: '#7A4A24', c2: '#E8DCC0', len: 160}, shirt: '#C8B894', pants: '#3A2A1E', boots: '#2A1A10'},
  // Кәрізші шебер: қарт, тақия, алжапқыш (шапан жеңі түрілген), балшыққа батқан
  sheber: {h: 0.95, build: 'slim', face: {skin: '#B07A52', shade: '#7E4E32', lip: '#8E4E44', hair: '#DCD6CC', brow: '#C8C2B8', beardC: '#E2DCD2', iris: '#2A1A0E', long: 1.04, jaw: 0.96, cheek: 1.08, eye: 'almond', eyeSize: 0.95, nose: 'long', noseSize: 1.08, beard: 'short', browShape: 'bushy', age: 0.9},
    hat: {kind: 'takiya', c: '#2A4A3A', trim: '#E8DCC0'}, coat: {kind: 'kamzol', c: '#6A5A44', len: 245, sleeve: 'rolled'}, shirt: '#D8CCB0', pants: '#5A4A38', boots: '#4A3424', belt: '#3A2A1E', sash: '#8A6A3A'},
  // Айша ≈24: шебердің қызы — қала киімі, жаулық
  aisha: {h: 0.92, build: 'slim', female: true, face: {skin: '#D4A07A', shade: '#A4704E', lip: '#C0605A', hair: '#1A120C', iris: '#2A1A0E', long: 1.0, jaw: 0.86, cheek: 1.04, eye: 'almond', eyeSize: 1.08, nose: 'straight', noseSize: 0.85, beard: 'none', browShape: 'arched', browW: 0.85, age: 0.05, hairStyle: 'braids'},
    hat: {kind: 'jaulyq', c: '#E8D0A8', trim: '#2A7A8A'}, coat: {kind: 'dress', c: '#2A7A8A', c2: '#E8D0A8', len: 14, orn: '#E8C070'}, shirt: '#F2E6CC', pants: '#2A4A5A', boots: '#6A3A24'},
  // салықшының қызы ≈8
  qyz: up(L17.qyz, {age: 0}, {h: 0.66}),
  // кішкентай Сырым (бесікте — тек басы)
  baby: {h: 0.3, build: 'slim', child: true, face: {skin: '#D8A884', shade: '#A87A5A', lip: '#C8706A', hair: '#2A1A10', iris: '#2A1A0E', long: 0.85, jaw: 0.8, cheek: 1.3, eye: 'round', eyeSize: 1.3, nose: 'button', noseSize: 0.7, beard: 'none', age: 0, hairStyle: 'short', cheekFat: 0.6},
    hat: {kind: 'takiya', c: '#B82A2A', trim: '#E8C070'}, coat: {kind: 'shirt', c: '#F4F0E6'}, shirt: '#F4F0E6', pants: '#F4F0E6', boots: '#F4F0E6'},
};
const mk = (k: string, voice?: string) => (p: CP) => <Person name={k} voice={voice} {...p} look={L18[k]} />;
export const Akzhol = mk('akzhol', 'АҚЖОЛ');
export const Ana = mk('ana', 'АНАСЫ');
export const Toleu = mk('toleu', 'ТӨЛЕУ');
export const Bekbolat = mk('bekbolat', 'БЕКБОЛАТ');
export const Qarabai = mk('qarabai', 'ҚАРАБАЙ');
export const Zholbasshy = mk('zholbasshy');
export const Kerey = mk('kerey', 'КЕРЕЙ');
export const Zhanibek = mk('zhanibek', 'ЖӘНІБЕК');
export const Erenshi = mk('erenshi', 'ЕРЕНШІ');
export const Mahmud = mk('mahmud');
export const Buryndyq = mk('buryndyq');
export const Shaybani = mk('shaybani', 'ШАЙБАНИ');
export const ShaybaniBro = (p: CP) => <Person name="shbro" {...p} look={up(L18.shaybani, {age: 0, beard: 'none', jaw: 0.9, cheek: 1.02}, {h: 0.95, hat: {kind: 'borik', c: '#3A2A1E', fur: '#1A1410'}, coat: {kind: 'shekpen', c: '#5A3A22', trim: '#D9AE4A', len: 120}})} />;
export const Haidar = mk('haidar');
export const Sheikh = mk('sheikh', 'ШЕЙХ');
export const Mazid = mk('mazid');
export const Musa = mk('musa');
export const Sheber = mk('sheber', 'ШЕБЕР');
export const Aisha = mk('aisha', 'АЙША');
export const Qyz = mk('qyz');
export const Baby = mk('baby');
