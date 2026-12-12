// 0. Ілмек + 1. Жеңілген хан (001–027)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13} from '../lib/p2/scenery13';
import {Sheep} from '../lib/ayaz/animals';
import {Horse} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf} from './h';
import {Land, Yurt13} from '../ep13/sets';
import {Campfire, Dust, Tu} from './props14';
import {HMap, Tree, SyrBank, Qulpytas, Stamp} from './sets14';
import {Abulkhair, Kerey, Zhanibek, Akzhol, Ana, Guard14, Zhigit, Aqsaqal1, Ride, Taxman, Y, SC} from './common14';

type P = Record<string, unknown>;
// Әбілқайырдың ордасы: хан тақта, жасауылдар, Керей (сол) мен Жәнібек (оң)
export const AbOrda: React.FC<{ab?: P; ke?: P; zh?: P; light?: number; children?: React.ReactNode}> = ({ab = {}, ke = {}, zh = {}, light = 0.7, children}) => <Orda13 light={light}>
  <Guard14 x={230} y={840} s={0.9} yaw={30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
  <Guard14 x={1690} y={840} s={0.9} yaw={-30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
  <Abulkhair x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="stern" A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40, hand: 'fist'}} {...ab} />
  <Kerey x={560} y={Y} s={SC} yaw={35} lookAt={960} emo="calm" {...ke} />
  <Zhanibek x={1360} y={Y} s={SC} yaw={-35} lookAt={960} emo="stern" {...zh} />
  {children}
</Orda13>;
// түнгі от басы: Керей мен Жәнібек оңаша
export const FireNight: React.FC<{ke?: P; zh?: P}> = ({ke = {}, zh = {}}) => <Land t="night" id="fn" horizon={600}>
  <Yurt13 x={300} y={700} s={0.55} night smoke /><Yurt13 x={1600} y={690} s={0.5} night />
  <Kerey x={650} y={Y - 30} s={SC} pose="sitX" yaw={40} lookAt={1270} emo="worried" A={{sh: 30, el: 60, hand: 'open'}} {...ke} />
  <Campfire x={960} y={Y - 20} s={1.1} />
  <Zhanibek x={1270} y={Y - 30} s={SC} pose="sitX" yaw={-40} lookAt={650} emo="determined" A={{sh: 30, el: 50, hand: 'relax'}} {...zh} />
</Land>;
export const FireGlow: React.FC = () => <><defs><radialGradient id="fgl"><stop offset="0" stopColor="#FFA040" stopOpacity={0.55} /><stop offset="1" stopColor="#FFA040" stopOpacity={0} /></radialGradient></defs><ellipse cx={960} cy={860} rx={900} ry={560} fill="url(#fgl)" style={{mixBlendMode: 'screen'}} /></>;
// Ақжол жылқы бағып жүр (ханның жылқысы)
const Herd: React.FC<{n?: number}> = ({n = 4}) => <>{Array.from({length: n}).map((_, i) => <Horse key={i} x={1100 + i * 190} y={760 + (i % 2) * 30} s={0.42} facing={i % 2 ? 1 : -1} coat={['#7A4A2A', '#3A2A20', '#B88A5A', '#5A3A2A'][i % 4]} name={'hd' + i} head={i % 2 ? 40 : 0} />)}</>;

export const shotsA: ShotDef[] = [
  // 001 Сырдария бойы, таң: Ақжол қой бағып тұр
  {s: '001', r: () => <><Camera z={[1.0, 1.1]} focus={[900, 700]}><SyrBank t="dawn">
    {Array.from({length: 14}).map((_, i) => <Sheep key={i} x={300 + rnd(i) * 1300} y={830 + rnd(i + 9) * 160} s={0.42} facing={i % 2 ? 1 : -1} graze={1} name={'q' + i} c={i % 4 ? '#EDE6D6' : '#5A4A3A'} />)}
    <Akzhol x={820} y={Y} s={SC} yaw={30} emo="calm" A={{sh: 20, el: 30, hand: 'grip'}} />
  </SyrBank></Camera><KeyWord text="XV ҒАСЫР" at={8} dur={100} y={170} /><NameTag name="АҚЖОЛ" role="17 жас, малшы" at={wf('001', 'Сен')} dur={110} /></>},
  // 002 хан жеңіліп оралды: ашулы Әбілқайыр атпен ауылға кіреді, артында жасауылдар
  {s: '002', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 640]}><Land t="sunset" id="s2" horizon={620}>
    <Yurt13 x={300} y={720} s={0.5} /><Yurt13 x={1650} y={730} s={0.45} band="#2A6A5A" />
    <Dust x={1500} y={900} w={600} k={0.9} />
    <Ride who={Guard14} x={1500} y={930} s={0.7} facing={-1} walk={1} name="g1" />
    <Ride who={Abulkhair} x={1080} y={1000} s={0.85} facing={-1} walk={1} name="ab" p={{emo: 'angry', yaw: -70}} horse={{coat: '#2A1E18'}} />
    <Aqsaqal1 x={300} y={Y} s={SC} yaw={40} emo="worried" pitch={0.2} />
  </Land></Camera><KeyWord text="САЛЫҚ ×2" at={wf('002', 'Салығы')} dur={80} x={460} y={200} accent="#E8402A" /></>},
  // 003 ӘБІЛҚАЙЫР: «Кім маған қарсы сөйлесе…» — төменнен
  {s: '003', r: () => <><Camera z={[1.7, 1.78]} focus={[960, 480]}><AbOrda light={0.45} ab={{emo: 'rage', yaw: -15, pitch: -0.15, A: {sh: [[0, 30], [10, 95]], el: [[0, 40], [10, 0]], hand: 'point'}}} /></Camera><rect width={1920} height={1080} fill="#3A0A0A" opacity={0.18} /></>},
  // 004 түнде ауылға екі сұлтан келді
  {s: '004', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 620]}><Land t="night" id="s4" horizon={600}>
    <Yurt13 x={420} y={820} s={0.8} night doorOpen={0.7} />
    <Akzhol x={640} y={Y} s={SC} yaw={40} lookAt={1300} emo="surprised" />
    <Kerey x={1250} y={Y} s={SC} pose="walk" yaw={-50} emo="calm" />
    <Zhanibek x={1480} y={Y} s={SC} pose="walk" yaw={-50} emo="determined" phase={9} />
  </Land></Camera><NameTag name="КЕРЕЙ" role="сұлтан" at={wf('004', 'Керей')} dur={100} align="right" y={700} c="#5A8AE8" /><NameTag name="ЖӘНІБЕК" role="сұлтан" at={wf('004', 'Жәнібек')} dur={90} align="right" y={840} c="#E8402A" /></>},
  // 005 ЖӘНІБЕК ауыл адамдарына сөйлейді (от басы)
  {s: '005', r: () => <><Camera z={[1.15, 1.2]} focus={[1000, 600]}><Land t="night" id="s5" horizon={600}>
    <Yurt13 x={1600} y={720} s={0.55} night />
    <Campfire x={760} y={Y - 10} s={0.9} />
    <Aqsaqal1 x={300} y={Y} s={SC} yaw={40} lookAt={1180} emo="think" />
    <Akzhol x={500} y={Y + 10} s={SC} yaw={40} lookAt={1180} emo="surprised" />
    <Kerey x={1440} y={Y} s={SC} yaw={-30} lookAt={500} emo="calm" />
    <Zhanibek x={1180} y={Y} s={SC} yaw={-35} lookAt={500} emo="determined" A={{sh: [[0, 20], [20, 60]], el: [[0, 30], [20, 30]], ab: 15, hand: 'palmUp'}} />
  </Land></Camera><FireGlow /></>},
  // 006 Ақжолдың ойы: үй, ана, құлпытас
  {s: '006', r: () => <Camera z={[1.25, 1.35]} focus={[860, 640]}><SyrBank t="dawn" id="s6" yurts={false}>
    <Yurt13 x={1350} y={760} s={0.7} smoke />
    <Qulpytas x={1720} y={720} s={0.8} />
    <Ana x={1150} y={830} s={0.9} yaw={-20} emo="worried" />
    <Akzhol x={600} y={Y} s={SC} yaw={30} lookAt={1350} emo="worried" A={{sh: 10, el: 20}} />
  </SyrBank></Camera>},
  // 007 «тарихта шын болған таңдау» — карта
  {s: '007', r: () => <><HMap zoom={[960, 540, 1.0]} pins={['sygnak', 'chu']} hi={['dk', 'mog']} route={Math.min(1, F() / 90)} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>},
  // 008 «Қазақ хандығы» — ту, ақ шаңырақтар, күн шығыс
  {s: '008', r: () => <Camera z={[1.0, 1.08]} focus={[960, 560]}><Land t="dawn" id="s8" horizon={640} sun={[960, 600]}>
    {Array.from({length: 7}).map((_, i) => <Yurt13 key={i} x={200 + i * 260} y={700 + (i % 2) * 20} s={0.28} band={['#7A2A2A', '#2A6A5A', '#1F3A6A'][i % 3]} smoke={i % 2 === 0} />)}
    <Tu x={960} y={1000} h={700} c="#2E6AB0" s={1} />
  </Land></Camera>},
  // 009 Дешті Қыпшақ — шексіз дала (карта)
  {s: '009', r: () => <><HMap zoom={[700, 380, 1.3]} hi={['dk']} pins={['sygnak', 'turk']} /><Stamp kind="дерек" src="Encyclopaedia Iranica" /></>},
  // 010 1457: Сығанақ түбінде ойраттар ханды жеңді
  {s: '010', r: () => <><HMap zoom={[1000, 450, 1.15]} hi={['dk']} pins={['sygnak']} oirat={Math.min(1, F() / 80)} battle={F() > 80} /><KeyWord text="1457 ЖЫЛ" at={10} dur={110} x={420} y={180} accent="#E8402A" /><Stamp kind="дерек" src="Iranica, Britannica" /></>},
  // 011 Әбілқайыр бас сауғалап қашады (шаң, кеш)
  {s: '011', r: () => <><Camera z={[1.0, 1.05]} focus={[960, 620]}><Land t="sunset" id="s11" horizon={640}>
    <Dust x={1500} y={880} w={900} k={1} />
    <Ride who={Abulkhair} x={1100 - F() * 2} y={990} s={0.85} facing={-1} walk={2} name="ab2" p={{emo: 'scared', yaw: -70}} horse={{coat: '#2A1E18'}} />
    <Ride who={Guard14} x={1520 - F() * 2} y={950} s={0.72} facing={-1} walk={2} name="g2" p={{emo: 'scared'}} />
  </Land></Camera><rect width={1920} height={1080} fill="#4A1A0A" opacity={0.15} /></>},
  // 012 ӘБІЛҚАЙЫР: салықты екі есе — ордада ашулы
  {s: '012', r: () => <Camera z={[1.0, 1.05]} focus={[960, 560]}><AbOrda ab={{emo: 'rage', yaw: -10, A: {sh: [[0, 30], [14, 80]], el: [[0, 40], [14, 10]], hand: 'point'}, B: {sh: 26, el: 40, hand: 'fist'}}} ke={{emo: 'worried'}} zh={{emo: 'stern'}} /></Camera>},
  // 013 екі сұлтан: Керей — сабырлы, Жәнібек — жігерлі
  {s: '013', r: () => <><Camera z={[1.3, 1.3]} focus={[960, 640]} focus2={[980, 640]}><AbOrda ke={{emo: 'calm', A: {sh: 30, el: 100, ab: 20, hand: 'chest'}}} zh={{emo: 'determined', A: {sh: 8, el: 18, hand: 'fist'}}} /></Camera>
    <NameTag name="КЕРЕЙ" role="сабырлы, салмақты" at={wf('013', 'Керей')} dur={100} c="#5A8AE8" /><NameTag name="ЖӘНІБЕК" role="жігерлі, өткір" at={wf('013', 'Жәнібек')} dur={100} align="right" c="#E8402A" /></>},
  // 014 шежіре: Жошы → Орыс хан → Керей, Жәнібек; Шибан → Әбілқайыр
  {s: '014', r: () => <><Tree k={Math.min(1, F() / 150)} /><Stamp kind="дерек" src="Iranica; «Тарих-и Рашиди»" /></>},
  // 015 КЕРЕЙ: «Тақсыр, халық онсыз да жүдеп отыр…»
  {s: '015', r: () => <Camera z={[1.55, 1.6]} focus={[700, 560]}><AbOrda ke={{emo: 'worried', yaw: 30, A: {sh: 40, el: 60, ab: 15, hand: 'palmUp'}}} ab={{emo: 'suspicious'}} /></Camera>},
  // 016 ӘБІЛҚАЙЫР: «Керей! Сен маған ақыл үйретпе!» — төменнен
  {s: '016', r: () => <Camera z={[1.7, 1.75]} focus={[960, 480]} shake={[wf('016', 'Керей') + 4]} shakeAmp={8}><AbOrda light={0.45} ab={{emo: 'rage', yaw: -30, lookAt: 560, A: {sh: [[0, 30], [8, 90]], el: [[0, 40], [8, 0]], hand: 'point'}}} /></Camera>},
  // 017 ЖӘНІБЕК: «Хан ием, ағам дұрыс айтады…»
  {s: '017', r: () => <Camera z={[1.55, 1.6]} focus={[1240, 560]}><AbOrda zh={{emo: 'determined', yaw: -30, A: {sh: 40, el: 115, ab: 20, hand: 'chest'}}} ab={{emo: 'angry'}} /></Camera>},
  // 018 ӘБІЛҚАЙЫР: «Шығыңдар!» — тұрып, есікті нұсқайды
  {s: '018', r: () => <Camera z={[1.0, 1.0]} focus={[960, 560]} shake={[6]} shakeAmp={10}><AbOrda ab={{pose: 'stand', y: 800, emo: 'rage', yaw: -20, A: {sh: 92, el: 0, hand: 'point'}, B: {sh: 20, el: 40, hand: 'fist'}}} ke={{emo: 'sad', pitch: 0.2}} zh={{emo: 'angry'}} /></Camera>},
  // 019 сұлтандар ордадан үнсіз шықты; 1-сабақ
  {s: '019', r: () => <Camera z={[1.0, 1.06]} focus={[960, 600]}><Land t="day" id="s19" horizon={620}>
    <Yurt13 x={620} y={860} s={1.0} band="#123A2E" />
    <Guard14 x={300} y={Y} s={SC} yaw={30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <Kerey x={1060 + F() * 1.4} y={Y} s={SC} pose="walk" yaw={60} emo="sad" />
    <Zhanibek x={1300 + F() * 1.4} y={Y} s={SC} pose="walk" yaw={60} emo="angry" phase={7} />
  </Land></Camera>},
  // 020 Ақжол ханның жылқысын бағып жүр, сұлтандарды көрді
  {s: '020', r: () => <Camera z={[1.0, 1.06]} focus={[900, 640]}><Land t="day" id="s20" horizon={620}>
    <Yurt13 x={260} y={740} s={0.5} band="#123A2E" />
    <Kerey x={480} y={860} s={0.75} pose="walk" yaw={60} emo="sad" /><Zhanibek x={640} y={860} s={0.75} pose="walk" yaw={60} emo="angry" phase={7} />
    <Herd />
    <Akzhol x={1000} y={Y} s={SC} yaw={-40} lookAt={500} emo="worried" A={{sh: 20, el: 30, hand: 'grip'}} />
  </Land></Camera>},
  // 021 АҚЖОЛ: «Ағатай, не болды?»
  {s: '021', r: () => <Camera z={[1.3, 1.35]} focus={[960, 600]}><Land t="day" id="s21" horizon={620}>
    <Herd n={2} />
    <Zhanibek x={700} y={Y} s={SC} yaw={35} lookAt={1180} emo="stern" />
    <Akzhol x={1180} y={Y} s={SC} yaw={-35} lookAt={700} emo="worried" A={{sh: 30, el: 50, hand: 'open'}} />
  </Land></Camera>},
  // 022 ЖӘНІБЕК: «Қорқатын нәрсе — бәріміздің үнсіз қалуымыз»
  {s: '022', r: () => <Camera z={[1.45, 1.5]} focus={[860, 560]}><Land t="day" id="s22" horizon={620}>
    <Zhanibek x={700} y={Y} s={SC} yaw={35} lookAt={1180} emo={[[0, 'stern'], [wf('022', 'Бірақ'), 'determined']]} A={{sh: [[0, 20], [20, 55]], el: [[0, 30], [20, 30]], ab: 10, hand: 'palmUp'}} />
    <Akzhol x={1180} y={Y} s={SC} yaw={-35} lookAt={700} emo="think" />
  </Land></Camera>},
  // 023 сол түні оңаша кеңес — от басы (жалпы)
  {s: '023', r: () => <><Camera z={[1.0, 1.15]} focus={[960, 700]}><FireNight /></Camera><FireGlow /></>},
  // 024 КЕРЕЙ: «Бауырым, бұл жерде бізге күн жоқ…»
  {s: '024', r: () => <><Camera z={[1.5, 1.55]} focus={[700, 680]}><FireNight ke={{emo: 'worried', A: {sh: 30, el: 60, ab: 10, hand: 'palmUp'}}} /></Camera><FireGlow /></>},
  // 025 ЖӘНІБЕК: «Шу мен Талас бойында Моғолстан…» — картаға ауысу
  {s: '025', r: () => F() < 60 ? <><Camera z={[1.5, 1.55]} focus={[1230, 680]}><FireNight zh={{emo: 'determined', A: {sh: 55, el: 25, hand: 'point'}}} /></Camera><FireGlow /></>
    : <><HMap zoom={[1250, 600, 1.5]} hi={['mog', 'chu']} pins={['chu', 'talas']} /><NameTag name="ЕСЕН-БҰҒА" role="Моғолстан ханы" at={wf('025', 'Есен') - 60} dur={110} align="right" c="#4AB88A" /></>},
  // 026 КЕРЕЙ: «Халық өзі таңдасын»
  {s: '026', r: () => <><Camera z={[1.5, 1.5]} focus={[700, 680]}><FireNight ke={{emo: 'determined', A: {sh: 40, el: 115, ab: 20, hand: 'chest'}}} zh={{emo: 'think'}} /></Camera><FireGlow /></>},
  // 027 2-сабақ: от басы, жалпы
  {s: '027', r: () => <><Camera z={[1.15, 1.08]} focus={[960, 700]}><FireNight ke={{emo: 'calm'}} zh={{emo: 'calm'}} /></Camera><FireGlow /></>},
];
export {Taxman, Zhigit};
