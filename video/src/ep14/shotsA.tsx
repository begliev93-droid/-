// 0. Ілмек + 1. Жеңілген хан + 2. Салық (001–046)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13} from '../lib/p2/scenery13';
import {Horse, Sheep} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf} from './h';
import {Land, Yurt13} from '../ep13/sets';
import {Dust, Dagger} from './props14';
import {Folk} from './kosh14';
import {HMap, SyrBank, Stamp, Fortress, Horde} from './sets14';
import {Abulkhair, Kerey, Zhanibek, Akzhol, Ana, Guard14, Berik, Qarulas, Uazir, Elshi, Oirat, Salyqshy, Ride, Y, SC} from './common14';

type P = Record<string, unknown>;
const mixN = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
// Ақжолдың үйі (сырты): Сырдария бойы
export const AkHome: React.FC<{t?: 'dawn' | 'day' | 'sunset' | 'night'; children?: React.ReactNode; door?: number; horse?: boolean}> = ({t = 'day', children, door = 0, horse}) => <SyrBank t={t} id={'ah' + t} yurts={false}>
  <Yurt13 x={1480} y={760} s={0.4} night={t === 'night'} band="#2A6A5A" /><Yurt13 x={1750} y={770} s={0.36} night={t === 'night'} smoke={t !== 'night'} />
  <Yurt13 x={430} y={850} s={0.85} night={t === 'night'} doorOpen={door} band="#7A2A2A" smoke={t !== 'night'} />
  {horse && <g><path d="M 1180 900 L 1180 760" stroke="#5A3A1E" strokeWidth={8} /><Horse x={1330} y={960} s={0.62} facing={-1} coat="#5A3A26" name="berikh" head={20} saddle="kz" /></g>}
  {children}
</SyrBank>;
// Сығанақ қамалындағы хан ордасы
export const Orda: React.FC<{ab?: P; children?: React.ReactNode; light?: number; guards?: boolean}> = ({ab = {}, children, light = 0.6, guards = true}) => <Orda13 light={light}>
  {guards && <><Guard14 x={230} y={840} s={0.9} yaw={30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} /><Guard14 x={1690} y={840} s={0.9} yaw={-30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} /></>}
  <Abulkhair x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="stern" A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40, hand: 'fist'}} {...ab} />
  {children}
</Orda13>;
// жаралылар оралады
const Wounded: React.FC<{off?: number}> = ({off = 0}) => <>
  <Qarulas x={1300 - F() * 0.6 + off} y={Y} s={SC} pose="walk" yaw={-50} walkSp={0.08} emo="tired" />
  <Oirat x={1600 - F() * 0.6 + off} y={Y - 30} s={SC * 0.9} pose="walk" yaw={-50} walkSp={0.07} emo="tired" />
</>;
const Whip: React.FC = () => <g><path d="M -4 0 L 4 0 L 3 60 L -3 60 Z" fill="#5A3A1E" /><path d="M 0 60 Q 20 120 -10 170 Q -30 200 -5 230" stroke="#3A2414" strokeWidth={4} fill="none" /></g>;

export const shotsA: ShotDef[] = [
  // 001 1457, Сырдария бойы, таң
  {s: '001', r: () => <><Camera z={[1.0, 1.12]} focus={[600, 700]}><AkHome t="dawn">
    {Array.from({length: 10}).map((_, i) => <Sheep key={i} x={800 + rnd(i) * 900} y={880 + rnd(i + 9) * 140} s={0.4} facing={i % 2 ? 1 : -1} graze={1} name={'q' + i} c={i % 4 ? '#EDE6D6' : '#5A4A3A'} />)}
  </AkHome></Camera><KeyWord text="1457 ЖЫЛ" at={6} dur={90} y={170} stagger={0} /><KeyWord text="СЫРДАРИЯ БОЙЫ" at={wf('001', 'Сырдария')} dur={80} y={290} size={60} stagger={0} /></>},
  // 002 БЕРІК есікті серпіп айғайлайды
  {s: '002', r: () => <Camera z={[1.3, 1.36]} focus={[600, 640]}><AkHome t="dawn" door={1}>
    <Berik x={700} y={Y} s={SC} yaw={30} lookAt={430} emo="scared" A={{sh: [[0, 20], [6, 120]], el: [[0, 30], [6, 30]], hand: 'open'}} />
    <Akzhol x={360} y={Y - 30} s={SC * 0.95} yaw={30} emo="shock" pose="crouch" />
  </AkHome></Camera>},
  // E01 АҚЖОЛ «Мм?.. Не болды?» — ұйқыдан жаңа оянып, басын көтереді
  {s: 'E01', r: () => <Camera z={[1.9, 1.95]} focus={[420, 600]}><AkHome t="dawn" door={1}>
    <Akzhol x={360} y={Y - 30} s={SC * 0.95} yaw={[[0, 15], [20, 35]]} pitch={[[0, 0.3], [18, 0]]} lookAt={700} emo={[[0, {lid: 0.7, jaw: 0.1}], [18, 'surprised']]} pose="crouch" />
  </AkHome></Camera>},
  // 003 көкжиекте ойрат әскері
  {s: '003', r: () => <><Camera z={[1.0, 1.12]} focus={[960, 520]}><Land t="dawn" id="s3" horizon={600}>
    <Horde y={590} k={Math.min(1, F() / 40)} n={50} />
    <Berik x={500} y={Y} s={SC} yaw={-25} emo="stern" /><Akzhol x={300} y={Y} s={SC * 0.95} yaw={-20} emo="scared" />
  </Land></Camera><NameTag name="ОЙРАТТАР" role="шығыстағы көшпелі одақ" at={wf('003', 'ойрат')} dur={100} align="right" y={120} c="#E8402A" /></>},
  // E02 АНАСЫ «Ойбай...» — есік алдында қолын кеудесіне басады
  {s: 'E02', r: () => <Camera z={[1.9, 1.95]} focus={[820, 560]}><AkHome t="dawn" door={1}>
    <Ana x={800} y={Y} s={SC} yaw={-30} pitch={-0.08} emo={[[0, 'worried'], [8, 'scared']]} A={{sh: [[0, 10], [10, 40]], el: [[0, 20], [10, 115]], ab: 20, hand: 'chest'}} lean={[[0, 0], [10, -4]]} />
  </AkHome></Camera>},
  // 004 АНАСЫ Берікті жеңінен ұстап жалынады
  {s: '004', r: () => <Camera z={[1.4, 1.45]} focus={[860, 620]}><AkHome t="dawn">
    <Ana x={720} y={Y} s={SC} yaw={35} lookAt={1060} emo="pleading" A={{sh: 70, el: 30, hand: 'grip'}} B={{sh: 40, el: 110, hand: 'chest'}} />
    <Berik x={1060} y={Y} s={SC} yaw={-30} lookAt={720} emo="worried" />
  </AkHome></Camera>},
  // 005 БЕРІК: «Ел шетіне жау келгенде, ер үйде отырмайды»
  {s: '005', r: () => <Camera z={[1.55, 1.6]} focus={[1000, 560]}><AkHome t="dawn">
    <Ana x={720} y={Y} s={SC} yaw={35} lookAt={1060} emo="sad" />
    <Berik x={1060} y={Y} s={SC} yaw={-25} lookAt={720} emo="determined" A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} />
  </AkHome></Camera>},
  // 006 ірі план: Берік қанжарды шешіп ұлына ұстатады
  {s: '006', r: () => <Camera z={[1.9, 1.95]} focus={[960, 660]}><AkHome t="dawn">
    <Akzhol x={780} y={Y} s={SC} yaw={35} lookAt={1140} emo={[[0, 'surprised'], [60, 'moved']]} A={{sh: [[0, 10], [30, 45], [58, 45], [80, 22]], el: [[0, 20], [30, 50], [58, 50], [80, 20]], hand: F() < 58 ? 'palmUp' : 'hold'}} item={F() >= 58 ? <Dagger sheath /> : undefined} />
    <Berik x={1140} y={Y} s={SC} yaw={-35} lookAt={780} emo="calm" pitch={0.15} A={{sh: [[0, 20], [30, 50], [58, 50], [80, 25]], el: [[0, 70], [30, 40], [58, 40], [80, 20]], hand: F() < 58 ? 'hold' : 'open'}} item={F() < 58 ? <Dagger sheath dir={-1} /> : undefined} />
  </AkHome></Camera>},
  // 007 БЕРІК: «Енді үйдің ері — сенсің»
  {s: '007', r: () => <Camera z={[1.55, 1.6]} focus={[960, 600]}><AkHome t="dawn">
    <Akzhol x={780} y={Y} s={SC} yaw={35} lookAt={1140} emo={[[0, 'sad'], [wf('007', 'Мен'), 'moved']]} A={{sh: 22, el: 22, ab: 10, hand: 'hold'}} item={<Dagger sheath />} pitch={0.12} />
    <Berik x={1140} y={Y} s={SC} yaw={-35} lookAt={780} emo="warm" A={{sh: [[0, 30], [20, 88]], el: [[0, 40], [20, 12]], hand: 'open'}} />
  </AkHome></Camera>},
  // 008 АҚЖОЛ: «Мен де сенімен барайын!»
  {s: '008', r: () => <Camera z={[1.7, 1.75]} focus={[820, 580]}><AkHome t="dawn">
    <Akzhol x={780} y={Y} s={SC} yaw={30} lookAt={1140} emo="pleading" A={{sh: 60, el: 30, hand: 'open'}} lean={6} />
    <Berik x={1140} y={Y} s={SC} yaw={-35} lookAt={780} emo="sad" />
  </AkHome></Camera>},
  // 009 БЕРІК: «Сенің соғысың әлі алда»
  {s: '009', r: () => <Camera z={[1.7, 1.75]} focus={[1100, 580]}><AkHome t="dawn">
    <Akzhol x={780} y={Y} s={SC} yaw={30} lookAt={1140} emo="sad" />
    <Berik x={1140} y={Y} s={SC} yaw={-30} lookAt={780} emo={[[0, 'warm'], [wf('009', 'қорықпа'), 'determined']]} pitch={0.1} />
  </AkHome></Camera>},
  // 010 Берік атқа қонып шауып кетеді; Ақжол мен анасы қарап қалады
  {s: '010', r: () => <Camera z={[1.0, 1.04]} focus={[960, 640]}><AkHome t="dawn">
    <Dust x={1500 - F() * 3} y={900} w={400} k={0.8} />
    <Ride who={Berik} x={1350 + F() * 3} y={960} s={0.75} walk={2} name="br" horse={{coat: '#5A3A26'}} p={{emo: 'determined'}} />
    <Akzhol x={620} y={Y} s={SC} yaw={45} emo="sad" A={{sh: 10, el: 30, hand: 'grip'}} />
    <Ana x={420} y={Y} s={SC} yaw={45} emo="cry" A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} />
  </AkHome></Camera>},
  // E03 АҚЖОЛ «Әке...» — артынан қолын созып, үнсіз қалады
  {s: 'E03', r: () => <Camera z={[1.9, 1.95]} focus={[680, 560]}><AkHome t="dawn">
    <Dust x={1500} y={900} w={300} k={0.5} />
    <Akzhol x={640} y={Y} s={SC} yaw={45} lookAt={1600} emo={[[0, 'sad'], [20, {bi: 1, sm: -0.6, lid: 0.6, tear: 0.5, gy: 0.1}]]} A={{sh: [[0, 10], [14, 55], [40, 30]], el: [[0, 30], [14, 20], [40, 40]], hand: 'open'}} lean={[[0, 0], [14, 5], [40, 1]]} />
  </AkHome></Camera>},
  // 011 Сығанақ түбінде жеңіліс — алыстан, түтін (қансыз)
  {s: '011', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 560]}><Land t="sunset" id="s11" horizon={640}>
    <Fortress x={760} y={700} s={0.5} burn={1} />
    <Horde y={700} k={0.9} n={60} spread={1900} />
  </Land></Camera><NameTag name="СЫҒАНАҚ" role="Әбілқайыр ханның қамалы" at={10} dur={100} c="#E8A13A" /><Stamp kind="дерек" src="Iranica: Abu'l-Khayr Khan" /></>},
  // 012 шаңнан шыққан күн сәулесі → заставка
  {s: '012', r: () => <Camera z={[1.0, 1.15]} focus={[960, 560]}><Land t="dawn" id="s12" horizon={640} sun={[960, 600]}>
    <Dust x={960} y={700} w={1600} k={1 - F() / 200} />
    {Array.from({length: 7}).map((_, i) => <Yurt13 key={i} x={200 + i * 260} y={700 + (i % 2) * 20} s={0.26} band={['#7A2A2A', '#2A6A5A', '#1F3A6A'][i % 3]} smoke={i % 2 === 0} />)}
  </Land></Camera>},
  // 013 жиынтық бейне / тарихи тұлғалар — портрет-галерея
  {s: '013', r: () => { const f = F(); const g = (i: number) => Math.max(0, Math.min(1, (f - i * 25) / 12)); const lab = (x: number, t: string, c: string, i: number) => <g opacity={g(i)}><rect x={x - 150} y={930} width={300} height={56} rx={12} fill="#16100C" opacity={0.85} /><text x={x} y={968} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={26} fill={c}>{t}</text></g>;
    return <><rect width={1920} height={1080} fill="#2A1E16" /><Land t="sunset" id="s13" horizon={760}>
      <g opacity={g(0)}><Akzhol x={250} y={900} s={0.95} yaw={20} emo="calm" /></g><g opacity={g(0)}><Ana x={470} y={900} s={0.95} yaw={20} emo="calm" /></g>
      <g opacity={g(2)}><Kerey x={900} y={900} s={0.95} yaw={15} emo="calm" /></g><g opacity={g(3)}><Zhanibek x={1150} y={900} s={0.95} yaw={-15} emo="determined" /></g><g opacity={g(4)}><Abulkhair x={1550} y={900} s={0.95} yaw={-20} emo="stern" /></g>
    </Land>{lab(360, 'ЖИЫНТЫҚ БЕЙНЕ', '#F2C860', 0)}{lab(1225, 'ТАРИХИ ТҰЛҒА', '#7AD8A8', 2)}{lab(1550, 'ТАРИХИ ТҰЛҒА', '#7AD8A8', 4)}</>; }},
  // 014 Сығанақ қамалы: ойраттар малды айдап барады
  {s: '014', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Land t="day" id="s14" horizon={620}>
    <Fortress x={760} y={720} s={0.6} burn={0.6} />
    {Array.from({length: 16}).map((_, i) => <Sheep key={i} x={1250 + rnd(i) * 600 + F() * 1.2} y={830 + rnd(i + 5) * 120} s={0.35} walk={1} name={'s14' + i} c={i % 4 ? '#EDE6D6' : '#5A4A3A'} />)}
    <Ride who={Oirat} x={1180 + F() * 1.2} y={960} s={0.75} walk={1} name="o1" p={{emo: 'sly'}} horse={{coat: '#3A2A20'}} />
  </Land></Camera><Stamp kind="дерек" src="Iranica, Britannica" /></>},
  // 015 қақпа ашылып, ойрат елшісі кіреді
  {s: '015', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><Land t="day" id="s15" horizon={600}>
    <Fortress x={960} y={900} s={1.0} gate={Math.min(1, F() / 30)} />
    <Ride who={Elshi} x={1500 - F() * 2.2} y={1060} s={0.8} facing={-1} walk={1} name="el" p={{emo: 'proud'}} horse={{coat: '#E0D8C8', mane: '#8A8478'}} />
  </Land></Camera>},
  // 016 ЕЛШІ: «Олжамызды алып кетеміз»
  {s: '016', r: () => <><Camera z={[1.1, 1.15]} focus={[1100, 600]}><Orda ab={{emo: 'angry'}}>
    <Elshi x={1400} y={Y} s={SC} yaw={-35} lookAt={960} emo="proud" A={{sh: [[0, 20], [20, 85]], el: [[0, 30], [20, 10]], hand: 'point'}} />
    <Uazir x={560} y={Y} s={SC} yaw={30} lookAt={1400} emo="worried" />
  </Orda></Camera><NameTag name="ОЙРАТ ЕЛШІСІ" role="Үз-Темір тайшының сөзін жеткізуші" at={6} dur={100} align="right" c="#E8402A" /></>},
  // E04 ЕЛШІ «Ха-ха-ха!» — басын шалқайтып, мазақтап күледі
  {s: 'E04', r: () => <Camera z={[2.3, 2.35]} focus={[1400, 470]}><Orda ab={{emo: 'rage'}}>
    <Elshi x={1400} y={Y} s={SC} yaw={-35} lookAt={960} emo="laugh" pitch={[[0, -0.05], [5, -0.25], [10, -0.12], [15, -0.27], [20, -0.12], [25, -0.25], [32, -0.05]]} lean={[[0, 0], [5, -5], [15, -6], [32, 0]]} A={{sh: 30, el: 100, ab: 25, hand: 'chest'}} />
  </Orda></Camera>},
  // 017 Әбілқайырдың ірі планы — тісін қайрайды
  {s: '017', r: () => <><Camera z={[2.1, 2.2]} focus={[960, 470]}><Orda guards={false} ab={{emo: {knit: 1, press: 0.9, bi: -0.8, lid: 0.9, blush: 0.5, sneer: 0.3}, A: {sh: 30, el: 60, hand: 'fist'}}} /></Camera><NameTag name="ӘБІЛҚАЙЫР ХАН" role="Шибан әулеті, Дешті Қыпшақ билеушісі" at={6} dur={110} c="#D9AE4A" /></>},
  // E05 ӘБІЛҚАЙЫР «Ммм...» — ызасын ішіне жұтады
  {s: 'E05', r: () => <Camera z={[2.3, 2.35]} focus={[960, 460]}><Orda guards={false} ab={{emo: {knit: 1, press: 1, bi: -0.8, lid: 0.85, blush: 0.6, sneer: 0.4, gy: 0.25}, pitch: [[0, 0], [15, 0.12]], A: {sh: 30, el: 60, hand: 'fist'}}} /></Camera>},
  // 018 ӘБІЛҚАЙЫР: «Бұл масқараны ешкім ұмытпасын!»
  {s: '018', r: () => <Camera z={[1.8, 1.85]} focus={[960, 480]}><Orda light={0.4} ab={{emo: [[0, 'ashamed'], [wf('018', 'Бірақ'), 'rage']], pitch: -0.1, A: {sh: 30, el: 60, hand: 'fist'}}} /></Camera>},
  // 019 карта: ойраттар шығысқа қайтты
  {s: '019', r: () => <><HMap zoom={[1100, 450, 1.2]} pins={['sygnak']} arrows={[[720, 620, 720 + Math.min(1, F() / 60) * 900, 620 - Math.min(1, F() / 60) * 420, '#B82A2A']]} hi={['dk']} /><Stamp kind="дерек" src="Iranica: Abu'l-Khayr Khan" /></>},
  // 020 ауылға жеңілген әскер оралады; Ақжол әкесін іздейді
  {s: '020', r: () => { const f = F(); const ax = 260 + f * 4.2; return <Camera z={[1.25, 1.25]} focus={[640, 640]} focus2={[1320, 640]}><AkHome t="sunset">
    <Qarulas x={1500 - f * 0.9} y={Y - 50} s={SC * 0.85} pose="walk" yaw={-50} walkSp={0.07} emo="tired" />
    <Guard14 x={1080 - f * 0.8} y={Y - 70} s={SC * 0.8} pose="walk" yaw={-50} walkSp={0.06} emo="sad" phase={7} />
    <Guard14 x={1450} y={Y - 80} s={SC * 0.85} pose="sitX" yaw={-20} emo="tired" pitch={0.25} />
    <Folk i={401} kind="man" x={1750 - f * 0.9} y={Y - 30} s={SC * 0.9} pose="walk" yaw={-50} walkSp={0.07} emo="tired" />
    <Folk i={402} kind="woman" x={1900 - f * 0.7} y={Y - 60} s={SC * 0.85} pose="walk" yaw={-50} walkSp={0.07} emo="worried" />
    <Akzhol x={ax} y={Y + 40} s={SC * 1.04} pose="walk" walkSp={0.2} yaw={50} lean={4} emo={[[0, 'worried'], [110, 'scared']]}
      head={[[0, 0], [40, -55], [80, -55], [110, 25], [150, 25], [180, -10]]} lookAt={undefined} A={{sh: [[0, -10], [40, 10], [80, 50], [110, 10]], el: [[0, 20], [80, 40], [110, 20]], hand: 'open'}} />
  </AkHome></Camera>; }},
  // 021 АҚЖОЛ: «Әкемді көрдіңдер ме?!»
  {s: '021', r: () => <Camera z={[1.4, 1.45]} focus={[960, 600]}><AkHome t="sunset">
    <Akzhol x={800} y={Y} s={SC} yaw={35} lookAt={1200} emo="scared" A={{sh: 70, el: 30, hand: 'open'}} B={{sh: 60, el: 40, hand: 'open'}} />
    <Qarulas x={1200} y={Y} s={SC} yaw={-30} lookAt={800} emo="sad" />
  </AkHome></Camera>},
  // 022 ҚАРУЛАС: «Әкең бізге шегінуге жол ашып, сол жерде қалды»
  {s: '022', r: () => <Camera z={[1.6, 1.65]} focus={[1080, 580]}><AkHome t="sunset">
    <Akzhol x={800} y={Y} s={SC} yaw={35} lookAt={1200} emo={[[0, 'scared'], [wf('022', 'қалды'), 'shock']]} />
    <Qarulas x={1200} y={Y} s={SC} yaw={-30} lookAt={800} emo="sad" pitch={0.25} A={{sh: 70, el: 20, hand: 'open'}} />
  </AkHome></Camera>},
  // 023 ірі план: қанжар дірілдейді; анасы жерге отыра кетеді
  {s: '023', r: () => <><Camera z={[1.5, 1.55]} focus={[700, 640]}><AkHome t="sunset">
    <Ana x={460} y={Y} s={SC} pose={F() > 40 ? 'kneel' : 'stand'} yaw={30} emo="cry" A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} />
    <Akzhol x={820} y={Y} s={SC} yaw={20} emo="cry" A={{sh: 20 + Math.sin(F() * 1.7) * 1.5, el: 25, hand: 'hold'}} item={<g transform={`rotate(${Math.sin(F() * 1.9) * 3})`}><Dagger sheath /></g>} />
  </AkHome></Camera><rect width={1920} height={1080} fill="#1A0A10" opacity={0.25} /></>},
  // E06 АҚЖОЛ «Әке... әкетай...» — қанжарды кеудесіне басып жылайды
  {s: 'E06', r: () => <Camera z={[2.0, 2.05]} focus={[830, 600]}><AkHome t="sunset">
    <Akzhol x={820} y={Y} s={SC} yaw={20} emo="cry" pitch={[[0, -0.05], [6, 0.12], [12, 0], [18, 0.14], [24, 0.02], [30, 0.12], [36, 0], [42, 0.12], [48, 0.02], [54, 0.12]]} A={{sh: 22, el: 70, ab: 15, hand: 'hold'}} item={<Dagger sheath />} />
  </AkHome></Camera>},
  // E07 АНАСЫ «Ой, Берігім-ай...» — жерде отырып теңселе жылайды
  {s: 'E07', r: () => <Camera z={[1.9, 1.95]} focus={[480, 650]}><AkHome t="sunset">
    <Ana x={460} y={Y} s={SC} pose="kneel" yaw={30} emo="cry" lean={[[0, 0], [20, 6], [40, -2], [60, 6], [80, -2]]} pitch={[[0, 0.2], [20, -0.15], [45, 0.25], [70, -0.1]]} A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} B={{sh: 30, el: 100, ab: 10, hand: 'chest'}} />
  </AkHome></Camera>},
  // 024 1-сабақ: Ақжол жалғыз төбеде, кешкі шапақ
  {s: '024', r: () => <Camera z={[1.0, 1.06]} focus={[960, 600]}><Land t="sunset" id="s24" horizon={700} sun={[1300, 620]}>
    <path d="M 500 1080 Q 960 780 1420 1080 Z" fill="#5A4626" />
    <Akzhol x={960} y={920} s={1.0} yaw={-20} emo="sad" A={{sh: 10, el: 40, hand: 'grip'}} />
  </Land></Camera>},
  // 025 хан ордасы: жаңа жарлық жазылады
  {s: '025', r: () => <Camera z={[1.0, 1.05]} focus={[960, 600]}><Orda ab={{emo: 'stern'}}>
    <Uazir x={600} y={Y} s={SC} pose="kneel" yaw={30} lookAt={960} emo="worried" A={{sh: 60, el: 60, hand: 'pinch'}} />
  </Orda></Camera>},
  // 026 ӘБІЛҚАЙЫР: «Салықты екі есе жинаңдар!»
  {s: '026', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 520]} shake={[wf('026', 'екі есе')]} shakeAmp={8}><Orda ab={{pose: 'stand', y: 800, emo: 'rage', yaw: -10, A: {sh: [[0, 30], [10, 80]], el: [[0, 40], [10, 10]], hand: 'point'}, B: {sh: 30, el: 50, hand: 'fist'}}} /></Camera><KeyWord text="САЛЫҚ ×2" at={wf('026', 'екі есе')} dur={70} x={400} y={200} accent="#E8402A" stagger={0} /></>},
  // 027 УӘЗІР: «Тақсыр, ел онсыз да жүдеп отыр…»
  {s: '027', r: () => <><Camera z={[1.5, 1.55]} focus={[700, 600]}><Orda ab={{emo: 'angry'}}>
    <Uazir x={620} y={Y} s={SC} yaw={30} lookAt={960} emo="worried" pitch={0.2} A={{sh: 40, el: 110, ab: 20, hand: 'chest'}} />
  </Orda></Camera><NameTag name="УӘЗІР" role="ханның кеңесшісі (жиынтық бейне)" at={6} dur={90} c="#A8A8C8" /></>},
  // 028 ӘБІЛҚАЙЫР: «Жеңілгенім үшін біреу жауап беруі керек!»
  {s: '028', r: () => <Camera z={[1.6, 1.65]} focus={[900, 500]}><Orda light={0.45} ab={{emo: 'rage', yaw: -30, lookAt: 620, A: {sh: 85, el: 5, hand: 'point'}}}>
    <Uazir x={620} y={Y} s={SC} yaw={30} lookAt={960} emo="scared" pitch={0.3} />
  </Orda></Camera>},
  // 029 2-сабақ: жасауылдар жарлықпен шабады
  {s: '029', r: () => <Camera z={[1.0, 1.04]} focus={[960, 600]}><Land t="day" id="s29" horizon={620}>
    <Fortress x={1500} y={720} s={0.45} gate={1} />
    <Dust x={700} y={900} w={900} k={0.7} />
    <Ride who={Salyqshy} x={900 - F() * 3} y={980} s={0.8} facing={-1} walk={2} name="sq1" p={{emo: 'stern'}} />
    <Ride who={Guard14} x={1250 - F() * 3} y={940} s={0.7} facing={-1} walk={2} name="sq2" />
  </Land></Camera>},
  // 030 салықшылар Ақжолдың үйіне келеді
  {s: '030', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1650 - Math.min(F(), 60) * 3} y={980} s={0.8} facing={-1} walk={F() < 60 ? 1 : 0} name="sq3" p={{emo: 'stern'}} />
    <Ana x={640} y={Y} s={SC} yaw={30} lookAt={1400} emo="worried" />
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1400} emo="suspicious" />
  </AkHome></Camera>},
  // 031 САЛЫҚШЫ: «Ханның салығы! Малың қайда?»
  {s: '031', r: () => <><Camera z={[1.35, 1.4]} focus={[1300, 560]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1470} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'angry', A: {sh: 80, el: 10, hand: 'grip'}, item: <g transform="rotate(180)"><Whip /></g>}} />
    <Ana x={900} y={Y} s={SC} yaw={30} lookAt={1400} emo="worried" />
  </AkHome></Camera><NameTag name="САЛЫҚШЫ" role="ханның адамы (жиынтық бейне)" at={6} dur={90} align="right" c="#C84A3A" /></>},
  // 032 АНАСЫ: «Бізде бір ғана ат қалды»
  {s: '032', r: () => <Camera z={[1.45, 1.5]} focus={[880, 600]}><AkHome t="day" horse>
    <Ana x={880} y={Y} s={SC} yaw={30} lookAt={1300} emo="pleading" A={{sh: [[0, 40], [wf('032', 'ат қалды'), 70]], el: [[0, 100], [wf('032', 'ат қалды'), 10]], ab: 20, hand: 'open'}} />
  </AkHome></Camera>},
  // 033 САЛЫҚШЫ: «Атты әкет!»
  {s: '033', r: () => <Camera z={[1.1, 1.15]} focus={[1200, 620]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1650} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'stern', A: {sh: 85, el: 5, hand: 'point'}}} />
    <Guard14 x={900 + Math.min(F(), 90) * 2.2} y={Y} s={SC} pose={F() < 90 ? 'walk' : 'stand'} walkSp={0.14} yaw={50} emo="stern" A={F() < 90 ? undefined : {sh: [[90, 10], [105, 75]], el: [[90, 20], [105, 15]], hand: 'grip'}} />
    <Ana x={700} y={Y} s={SC} yaw={30} emo="scared" />
  </AkHome></Camera>},
  // 034 ірі план: Ақжолдың қолы қанжардың сабына
  {s: '034', r: () => <Camera z={[2.0, 2.1]} focus={[860, 620]}><AkHome t="day" horse>
    <Akzhol x={860} y={Y} s={SC} yaw={35} emo="rage" A={{sh: [[0, 8], [20, 22], [40, 28]], el: [[0, 10], [20, 25], [40, 30]], hand: 'hold'}} item={<Dagger sheath />} />
  </AkHome></Camera>},
  // E08 АҚЖОЛ «Һһ... һһ...» — ашудан ауыр дем алады
  {s: 'E08', r: () => <Camera z={[2.3, 2.35]} focus={[880, 560]}><AkHome t="day" horse>
    <Akzhol x={860} y={Y} s={SC} yaw={35} lookAt={1500} emo={{knit: 1, press: 0.6, jaw: 0.25, wide: 0.4, blush: 0.6, sneer: 0.3, bi: -0.6}} pitch={[[0, 0.05], [10, -0.06], [20, 0.06], [30, -0.06], [40, 0.06], [50, -0.06], [60, 0.06], [70, -0.06], [80, 0.06]]} A={{sh: 28, el: 30, hand: 'hold'}} item={<Dagger sheath />} />
  </AkHome></Camera>},
  // 035 АҚЖОЛ: «Тиме! Ол — әкемнің аты!» — аттың алдына шығады
  {s: '035', r: () => <Camera z={[1.3, 1.35]} focus={[1150, 600]}><AkHome t="day" horse>
    <Guard14 x={1600} y={Y} s={SC} yaw={-35} lookAt={1150} emo="surprised" />
    <Akzhol x={1150} y={Y} s={SC} yaw={-30} lookAt={1600} emo="rage" A={{sh: 70, el: 10, hand: 'open'}} B={{sh: 18, el: 25, hand: 'hold'}} itemB={<Dagger sheath />} />
  </AkHome></Camera>},
  // E09 САЛЫҚШЫ «Пфф!» — менсінбей мырс етеді
  {s: 'E09', r: () => <Camera z={[1.9, 1.95]} focus={[1480, 600]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: [[0, 'stern'], [5, {sneer: 1, asym: 0.8, lid: 0.6, sm: 0.3, bi: -0.3}]], pitch: [[0, 0], [6, -0.12], [20, -0.05]], yaw: -60}} />
  </AkHome></Camera>}, 
  // 036 САЛЫҚШЫ қамшысын көтереді
  {s: '036', r: () => <Camera z={[1.35, 1.4]} focus={[1300, 500]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'rage', A: {sh: [[0, 60], [15, 165]], el: [[0, 20], [15, 20]], hand: 'grip'}, item: <g transform="rotate(180)"><Whip /></g>}} />
    <Akzhol x={1000} y={Y} s={SC} yaw={30} lookAt={1500} emo="determined" A={{sh: 20, el: 25, hand: 'hold'}} item={<Dagger sheath />} />
  </AkHome></Camera>},
  // 037 «Тоқта!» — бәрі жалт қарайды
  {s: '037', r: () => <Camera z={[1.05, 1.0]} focus={[960, 600]} shake={[2]} shakeAmp={6}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'surprised', yaw: 40, A: {sh: 150, el: 20, hand: 'grip'}, item: <g transform="rotate(180)"><Whip /></g>}} />
    <Akzhol x={1000} y={Y} s={SC} yaw={-40} emo="surprised" A={{sh: 18, el: 22, hand: 'hold'}} item={<Dagger sheath />} />
    <Ana x={700} y={Y} s={SC} yaw={-40} emo="surprised" />
  </AkHome></Camera>},
  // E10 САЛЫҚШЫ «Ә...» — кім екенін танып, абдырайды
  {s: 'E10', r: () => <Camera z={[1.7, 1.75]} focus={[1480, 600]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: [[0, 'surprised'], [20, 'flustered']], yaw: [[0, 40], [15, -50]], A: {sh: [[0, 150], [20, 60]], el: [[0, 20], [20, 40]], hand: 'grip'}, item: <g transform="rotate(180)"><Whip /></g>}} />
  </AkHome></Camera>},
  // 038 Жәнібек пен Керей бір топ салт аттымен келеді
  {s: '038', r: () => <><Camera z={[1.0, 1.06]} focus={[700, 640]}><Land t="day" id="s38" horizon={620}>
    <Dust x={400} y={920} w={600} k={0.6} />
    <Ride who={Guard14} x={180 + Math.min(F(), 70) * 2.5} y={900} s={0.65} walk={F() < 70 ? 1.5 : 0} name="kg1" />
    <Ride who={Kerey} x={340 + Math.min(F(), 70) * 2.5} y={960} s={0.78} walk={F() < 70 ? 1.5 : 0} name="ker" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'calm'}} />
    <Ride who={Zhanibek} x={620 + Math.min(F(), 70) * 2.5} y={1010} s={0.82} walk={F() < 70 ? 1.5 : 0} name="zh" horse={{coat: '#2A1E18'}} p={{emo: 'stern'}} />
  </Land></Camera><NameTag name="ЖӘНІБЕК" role="сұлтан, Орыс ханның ұрпағы" at={wf('038', 'Жәнібек')} dur={110} align="right" y={700} c="#E8402A" /><NameTag name="КЕРЕЙ" role="сұлтан, Жәнібектің ағасы" at={wf('038', 'Керей')} dur={100} align="right" y={850} c="#5A8AE8" /></>},
  // 039 ЖӘНІБЕК салықшының алдында
  {s: '039', r: () => <Camera z={[1.35, 1.4]} focus={[1150, 560]}><AkHome t="day" horse>
    <Zhanibek x={1000} y={Y} s={SC} yaw={30} lookAt={1450} emo="angry" A={{sh: [[0, 20], [20, 75]], el: [[0, 30], [20, 20]], hand: 'palmUp'}} />
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'worried'}} />
  </AkHome></Camera>},
  // 040 САЛЫҚШЫ абдырайды
  {s: '040', r: () => <Camera z={[1.7, 1.75]} focus={[1450, 470]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1500} y={980} s={0.8} facing={-1} name="sq3" p={{emo: 'flustered', pitch: 0.2, A: {sh: 20, el: 40, hand: 'relax'}}} />
  </AkHome></Camera>},
  // 041 КЕРЕЙ: «Бұл үйдің салығын біз төлейміз»
  {s: '041', r: () => <Camera z={[1.3, 1.35]} focus={[700, 560]}><AkHome t="day" horse>
    <Ride who={Kerey} x={700} y={1000} s={0.85} name="ker" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'calm', A: {sh: [[0, 40], [wf('041', 'төлейді'), 110]], el: [[0, 50], [wf('041', 'төлейді'), 20]], hand: 'open'}}} />
    <Zhanibek x={1150} y={Y} s={SC} yaw={-30} lookAt={700} emo="calm" />
  </AkHome></Camera>},
  // 042 салықшылар кете барады
  {s: '042', r: () => <Camera z={[1.0, 1.04]} focus={[960, 640]}><AkHome t="day" horse>
    <Ride who={Salyqshy} x={1300 + F() * 3} y={980} s={0.8} walk={1.5} name="sq3" p={{emo: 'ashamed'}} />
    <Zhanibek x={800} y={Y} s={SC} yaw={45} emo="stern" /><Akzhol x={560} y={Y} s={SC} yaw={45} emo="surprised" />
  </AkHome></Camera>},
  // 043 ЖӘНІБЕК Ақжолдың қолын төмен басады
  {s: '043', r: () => <Camera z={[1.5, 1.55]} focus={[960, 600]}><AkHome t="day" horse>
    <Akzhol x={800} y={Y} s={SC} yaw={30} lookAt={1120} emo="ashamed" A={{sh: [[0, 25], [40, 12]], el: [[0, 30], [40, 12]], hand: 'hold'}} item={<Dagger sheath />} />
    <Zhanibek x={1120} y={Y} s={SC} yaw={-30} lookAt={800} emo="warm" A={{sh: 70, el: 30, hand: 'open'}} />
  </AkHome></Camera>},
  // E11 ЖӘНІБЕК «Һм-һм» — жылы күліп басын изейді
  {s: 'E11', r: () => <Camera z={[2.0, 2.05]} focus={[1120, 520]}><AkHome t="day" horse>
    <Akzhol x={800} y={Y} s={SC} yaw={30} lookAt={1120} emo="ashamed" A={{sh: 12, el: 12, hand: 'hold'}} item={<Dagger sheath />} />
    <Zhanibek x={1120} y={Y} s={SC} yaw={-30} lookAt={800} emo={{sm: 0.6, low: 0.3, lid: 0.25, bi: 0.2}} pitch={[[0, 0], [8, 0.15], [16, 0], [24, 0.15], [32, 0]]} A={{sh: 70, el: 30, hand: 'open'}} />
  </AkHome></Camera>},
  // 044 3–4-сабақ: Ақжол қанжарды қынабына салады
  {s: '044', r: () => <Camera z={[1.2, 1.25]} focus={[960, 620]}><AkHome t="day" horse>
    <Ana x={560} y={Y} s={SC} yaw={30} emo="moved" />
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1150} emo="calm" A={{sh: [[0, 22], [50, 20], [80, 8]], el: [[0, 28], [50, 28], [80, 10]], hand: 'hold'}} item={<Dagger sheath={F() > 50} />} />
    <Zhanibek x={1150} y={Y} s={SC} yaw={-30} lookAt={820} emo="warm" />
    <Kerey x={1450} y={Y} s={SC} yaw={-30} lookAt={820} emo="warm" />
  </AkHome></Camera>},
  // E12 АҚЖОЛ «Уһ...» — жеңілдеп дем шығарады
  {s: 'E12', r: () => <Camera z={[2.0, 2.05]} focus={[840, 560]}><AkHome t="day" horse>
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'worried'], [10, {sm: 0.3, lid: 0.55, bi: 0.4, jaw: 0.12}]]} pitch={[[0, -0.05], [12, 0.2], [30, 0.05]]} lean={[[0, 0], [12, 3]]} gest={false} A={{sh: [[0, 10], [14, 40]], el: [[0, 20], [14, 115]], ab: 20, hand: 'chest'}} />
  </AkHome></Camera>},
  // 045 АҚЖОЛ иіліп сәлем береді
  {s: '045', r: () => <Camera z={[1.5, 1.55]} focus={[1000, 580]}><AkHome t="day" horse>
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1300} emo="moved" pitch={0.25} A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} />
    <Kerey x={1300} y={Y} s={SC} yaw={-30} lookAt={820} emo="warm" />
  </AkHome></Camera>},
  // 046 КЕРЕЙ: «Ел қамын ойлайтын азамат бол»
  {s: '046', r: () => <Camera z={[1.6, 1.65]} focus={[1250, 560]}><AkHome t="day" horse>
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1300} emo="moved" />
    <Kerey x={1300} y={Y} s={SC} yaw={-30} lookAt={820} emo="warm" A={{sh: 95, el: 10, hand: 'open'}} />
  </AkHome></Camera>},
];
export {mixN};
