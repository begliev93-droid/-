// ep14 стиль-сынақ: 8 нұсқа кадр (әртүрлі ракурс: жалпы, төменнен, иық үстінен, панорама, ірі)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera} from '../lib/Camera';
import {Orda13, Vignette} from '../lib/p2/scenery13';
import {NameTag} from '../lib/p2/overlay';
import {Land, Yurt13} from '../ep13/sets';
import {Horse, Sheep} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {Abulkhair, Kerey, Zhanibek, Akzhol, Ana, Azhe, Asan, EsenBuga, Zhigit, Guard14} from './cast14';
import {Ride, Y as Y0} from './common14';
import {Camel2, Dombra, Torsyq, StickBundle, AqKiiz, Tu, Campfire, Dust, Desert, EsenTent} from './props14';

const Y = 1010, SC = 1.15;
const Blur: React.FC<{k?: number; children: React.ReactNode; id: string}> = ({k = 8, children, id}) => <g><defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={k} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
const Light: React.FC<{c: string; o: number}> = ({c, o}) => <rect width={1920} height={1080} fill={c} opacity={o} style={{mixBlendMode: 'soft-light'}} />;

const V: Record<number, () => React.ReactElement> = {
  9: () => <Land t="day" id="l9" horizon={600}><Ride who={Abulkhair} x={600} y={1000} s={1} /><Ride who={Zhanibek} x={1400} y={1000} s={0.8} facing={-1} walk={1} /></Land>,
  // 1 — ЖАЛПЫ: Әбілқайыр тақта ашулы, сұлтандар алдында
  1: () => <><Camera z={[1.0, 1.0]} focus={[960, 560]}><Orda13 light={0.7}>
    <Guard14 x={230} y={840} s={0.9} yaw={30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <Guard14 x={1690} y={840} s={0.9} yaw={-30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <Abulkhair x={960} y={772} s={0.8} pose="sitThrone" yaw={-10} lookAt={560} emo="rage" A={{sh: 80, el: 10, hand: 'point'}} B={{sh: 26, el: 40, hand: 'fist'}} />
    <Kerey x={520} y={Y} s={SC} yaw={35} lookAt={960} emo="worried" A={{sh: 40, el: 110, ab: 20, hand: 'chest'}} />
    <Zhanibek x={1380} y={Y} s={SC} yaw={-35} lookAt={960} emo="determined" A={{sh: 8, el: 18, hand: 'fist'}} />
  </Orda13></Camera><NameTag name="ӘБІЛҚАЙЫР ХАН" role="Дешті Қыпшақ билеушісі" at={-30} dur={300} c="#D9AE4A" /></>,
  // 2 — ТӨМЕННЕН + ИЫҚ ҮСТІНЕН: ханның ашуы, алдыңғы планда Жәнібектің иығы (бұлдыр)
  2: () => <><Camera z={[1.75, 1.75]} focus={[960, 470]}><Orda13 light={0.5}>
    <Abulkhair x={960} y={772} s={0.8} pose="sitThrone" yaw={-25} pitch={-0.15} emo="rage" A={{sh: 95, el: 0, hand: 'point'}} B={{sh: 30, el: 40, hand: 'fist'}} />
  </Orda13></Camera>
    <Blur id="b2" k={10}><Zhanibek x={1650} y={1850} s={2.6} yaw={-60} emo="stern" /></Blur>
    <Light c="#3A0A0A" o={0.35} /></>,
  // 3 — ТҮН, ОТ БАСЫ: Керей мен Жәнібек оңаша кеңес (орта план)
  3: () => <><Camera z={[1.25, 1.25]} focus={[960, 640]}><Land t="night" id="l3" horizon={600}>
    <Yurt13 x={300} y={700} s={0.55} night smoke /><Yurt13 x={1600} y={690} s={0.5} night />
    <Kerey x={650} y={Y - 30} s={SC} pose="sitX" yaw={40} lookAt={1270} emo="worried" A={{sh: 30, el: 60, hand: 'open'}} />
    <Campfire x={960} y={Y - 20} s={1.1} />
    <Zhanibek x={1270} y={Y - 30} s={SC} pose="sitX" yaw={-40} lookAt={650} emo="determined" A={{sh: 50, el: 30, ab: 10, hand: 'palmUp'}} />
  </Land></Camera><defs><radialGradient id="fg3"><stop offset="0" stopColor="#FFA040" stopOpacity={0.55} /><stop offset="1" stopColor="#FFA040" stopOpacity={0} /></radialGradient></defs><ellipse cx={960} cy={860} rx={900} ry={560} fill="url(#fg3)" style={{mixBlendMode: 'screen'}} /></>,
  // 4 — ПАНОРАМА: Ұлы көш (түйелер, жылқы, қой, шаң), алдыңғы планда Ақжол мен анасы
  4: () => <Land t="dawn" id="l4" horizon={560} sun={[1650, 470]}>
    {[0, 1, 2, 3, 4, 5].map((i) => { const k = 0.16 + i * 0.03; return <Camel2 key={i} x={1500 - i * 230} y={600 + i * 22} s={k} walk={1} ph={i * 0.7} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} c={i % 2 ? '#A87A4E' : '#C0905E'} rope={false} />; })}
    <Dust x={300} y={620} w={700} k={0.8} />
    {Array.from({length: 22}).map((_, i) => <Sheep key={i} x={500 + rnd(i) * 900} y={700 + rnd(i + 30) * 60} s={0.22} facing={-1} walk={1} c={i % 5 ? '#EDE6D6' : '#5A4A3A'} />)}
    <Horse x={1350} y={830} s={0.42} facing={-1} walk={1} coat="#7A4A2A" name="h4" />
    <Camel2 x={1180} y={1000} s={0.62} walk={1} facing={-1} load="yurt" />
    <Akzhol x={700} y={1030} s={0.9} pose="walk" yaw={-55} lookAt={300} emo="determined" A={{sh: 50, el: 20, hand: 'grip'}} />
    <Ana x={480} y={1030} s={0.88} pose="walk" yaw={-55} emo="worried" phase={10} />
    <Dust x={1300} y={1000} w={500} k={0.6} />
    <Light c="#FFB070" o={0.25} />
  </Land>,
  // 5 — БЕТПАҚДАЛА: Ақжол торсығын әжеге ұсынады (ірі-орта, сәл төменнен)
  5: () => <><Camera z={[1.3, 1.3]} focus={[960, 640]}><Desert horizon={560}>
    <Camel2 x={1650} y={760} s={0.42} facing={-1} load="felt" head={20} />
    <Azhe x={760} y={Y} s={SC} yaw={30} lookAt={1150} emo="moved" pose="kneel" A={{sh: 60, el: 30, hand: 'open'}} />
    <Akzhol x={1150} y={Y} s={SC} yaw={-35} lookAt={760} emo="warm" A={{sh: 62, el: 18, hand: 'grip'}} item={<g transform="rotate(90) translate(0,-10)"><Torsyq s={0.6} /></g>} />
  </Desert></Camera><Light c="#FFD080" o={0.3} /></>,
  // 6 — ТӨМЕННЕН: Жәнібек шыбық бауын көтереді, жігіттер айнала (кешкі қос)
  6: () => <><Camera z={[1.15, 1.15]} focus={[960, 520]}><Land t="sunset" id="l6" horizon={760}>
    <Yurt13 x={260} y={800} s={0.6} /><Camel2 x={1650} y={800} s={0.38} facing={-1} />
    <Zhigit n={1} x={380} y={Y + 40} s={1.2} yaw={45} lookAt={960} emo="surprised" />
    <Zhigit n={3} x={1560} y={Y + 40} s={1.2} yaw={-45} lookAt={960} emo="suspicious" />
    <Zhanibek x={960} y={Y + 30} s={1.4} yaw={10} lookAt={1400} emo="determined" A={{sh: 160, el: 10, hand: 'grip'}} item={<g transform="rotate(180)"><StickBundle s={0.8} /></g>} />
    <Zhigit n={2} x={1340} y={Y + 60} s={1.25} yaw={-50} lookAt={960} emo="think" />
  </Land></Camera><Light c="#FF7040" o={0.2} /></>,
  // 7 — ЕСЕН-БҰҒАНЫҢ ШАТЫРЫ: сұлтандар қолын кеудесіне қойып сәлем береді
  7: () => <><Camera z={[1.0, 1.0]} focus={[960, 560]}><EsenTent>
    <Guard14 x={330} y={900} s={0.95} yaw={25} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <EsenBuga x={960} y={830} s={0.85} pose="sitX" yaw={0} emo="suspicious" A={{sh: 30, el: 50, hand: 'relax'}} B={{sh: 30, el: 50}} />
    <Kerey x={560} y={Y + 30} s={1.2} yaw={30} lookAt={960} emo="calm" pitch={0.15} A={{sh: 40, el: 115, ab: 20, hand: 'chest'}} />
    <Zhanibek x={1330} y={Y + 30} s={1.2} yaw={-30} lookAt={960} emo="determined" A={{sh: 55, el: 25, hand: 'palmUp'}} />
  </EsenTent></Camera><NameTag name="ЕСЕН-БҰҒА ХАН" role="Моғолстан билеушісі" at={-30} dur={300} c="#E2B83A" align="right" /></>,
  // 8 — АҚ КИІЗ: Керейді ақ киізге көтеру (төменнен, Шу бойы, ту)
  8: () => <Land t="day" id="l8" horizon={700} sun={[1500, 200]}>
    <Tu x={300} y={900} h={560} c="#2E6AB0" /><Tu x={1640} y={900} h={560} c="#B82A2A" />
    {Array.from({length: 14}).map((_, i) => <g key={i} opacity={0.75}><Zhigit n={((i % 3) + 1) as 1 | 2 | 3} x={150 + i * 130} y={790} s={0.42} yaw={i < 7 ? 25 : -25} lookAt={960} emo="joy" A={{sh: i % 2 ? 150 : 10, el: 10, hand: 'open'}} /></g>)}
    <Zhigit n={2} x={760} y={1000} s={0.8} yaw={20} emo="joy" A={{sh: 165, el: 5, hand: 'grip'}} B={{sh: 165, el: 5, hand: 'grip'}} />
    <Zhigit n={3} x={1170} y={1000} s={0.8} yaw={-20} emo="joy" A={{sh: 165, el: 5, hand: 'grip'}} B={{sh: 165, el: 5, hand: 'grip'}} />
    <AqKiiz x={965} y={600} w={560} d={80} />
    <Kerey x={965} y={585} s={0.8} pose="sitX" yaw={0} emo="moved" A={{sh: 40, el: 120, ab: 20, hand: 'chest'}} />
    <Zhigit n={1} x={620} y={1060} s={0.9} yaw={30} emo="joy" A={{sh: 160, el: 10, hand: 'grip'}} B={{sh: 160, el: 10, hand: 'grip'}} />
    <Zhanibek x={1320} y={1060} s={0.9} yaw={-30} emo="joy" A={{sh: 160, el: 10, hand: 'grip'}} B={{sh: 160, el: 10, hand: 'grip'}} />
    <Asan x={1700} y={1075} s={0.95} yaw={-30} lookAt={965} emo="warm" A={{sh: 30, el: 70, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.7} /></g>} />
  </Land>,
};
// 10: мойын/жаға тексеру — әртүрлі yaw, ірі
V[10] = () => <g><rect width={1920} height={1080} fill="#8FB8C8" /><g transform="translate(-200,-1250) scale(2.2)">
  {[-80, -45, -15, 0, 20, 50, 80].map((yw, i) => <Akzhol key={i} x={200 + i * 150} y={1010} s={0.9} yaw={yw} emo="calm" />)}</g></g>;
V[11] = () => <g><rect width={1920} height={1080} fill="#8FB8C8" /><g transform="translate(-200,-1250) scale(2.2)">
  {[-80, -45, -15, 0, 20, 50, 80].map((yw, i) => <Kerey key={i} x={200 + i * 150} y={1010} s={0.9} yaw={yw} emo="calm" />)}</g></g>;
export const Lab14: React.FC<{v?: number}> = ({v = 1}) => <AbsoluteFill style={{background: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">{(V[v] ?? V[1])()}<Vignette id="lab" k={0.6} /></svg></AbsoluteFill>;
