// 3. Жылқы туралы сөз (1513, жаз соңы) + 4. Миллион адам?: 022–044, E03–E07
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {GAIT_V} from '../lib/s2/horse';
import {Jailau, Herd, YurtIn20, Dastarkhan, Saba, Phone, Kitab20} from './sets20';
import {Sheep} from '../lib/ayaz/animals';
import {Qasym, Akzhol75, Aisha66, Toleu61, Esen11, Said, Haidar, Warrior20, Folk, Ride20, Horse20, Light20, Yurt20, Y, SC, Staff} from './common20';
import {sm} from './shotsA';

const LT = (t: any = 'gold', sun: [number, number] = [1500, 250], haze = 0.25, vig = 0.45) => <Light20 id="lt" t={t} sun={sun} haze={haze} vig={vig} />;
const ST = <g transform="translate(0,-90)"><Staff r={-6} /></g>;
// Шу бойы: жайлау, өзен, ақ орда
const Chu: React.FC<{children?: React.ReactNode; pan?: number; camp?: boolean}> = ({children, pan = 0, camp = true}) => <Jailau t="gold" id="chu" horizon={600} mount="alatau" camp={camp ? 'orda' : 'none'} river pan={pan}>{children}</Jailau>;
// орда іші: төрде екі хан, дастархан
const Feast: React.FC<{children?: React.ReactNode}> = ({children}) => <YurtIn20 id="fe" orda lamp={[960, 720]}>{children}</YurtIn20>;
const mounted = (who: any, p: any) => (pp: any) => React.createElement(who, {...pp, ...p});
// екі тұлпар (Қасымның сүйікті аттары)
const Pair: React.FC<{x: number}> = ({x}) => <>
  <Horse20 x={x} y={1000} s={0.95} facing={-1} gait="stand" name="t1" coat="#E2DCD0" points="self" dapple mane="#F4F0E8" tack={{blanket: '#1E5A3E', orn: '#D9AE4A', silver: true}} head={Math.sin(F() * 0.05) * 6} />
  <Horse20 x={x + 360} y={1010} s={0.95} facing={-1} gait="stand" name="t2" coat="#2A1E18" blaze="star" socks={2} tack={{blanket: '#8A1E2A', orn: '#D9AE4A', silver: true}} />
</>;

export const shotsB: ShotDef[] = [
  // 022 Саид ханның жасағы Шу бойындағы ордаға келеді
  {s: '022', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Chu>
    {[0, 1, 2, 3, 4].map((i) => <Ride20 key={i} who={i === 0 ? Said : (p: any) => <Warrior20 i={i + 5} {...p} />} x={1900 - F() * GAIT_V.trot * 0.4 - i * 210 * -1} y={820 + (i % 2) * 30} s={0.4} facing={-1} gait="trot" name={'sd' + i} horse={{coat: ['#B8B0A4', '#5A3A26', '#2A1E18', '#8A5A34', '#3A2A20'][i], points: i === 0 ? 'self' : 'black', tack: {blanket: '#8A1E2A', orn: '#E2B84A', silver: i === 0}}} p={{emo: 'calm'}} />)}
  </Chu></Camera>{LT()}<NameTag name="САИД ХАН" role="Моғолстан билеушісі, 26 жаста" at={20} align="right" c="#B83A3A" /></> },
  // 023 жас Хайдар атта, жан-жағына таңырқап қарайды
  {s: '023', r: () => <><Camera z={[1.15, 1.2]} focus={[900, 640]}><Chu pan={F() * GAIT_V.walk * 0.7}>
    <Ride20 who={Haidar} x={900} y={1000} s={0.7} facing={-1} gait="walk" name="hd" horse={{coat: '#9A6A3A', blaze: 'blaze', tack: {blanket: '#2A5A8A', orn: '#E2C070'}}} p={{emo: [[0, 'surprised'], [40, 'joy']], lookAt: F() < 50 ? 400 : 1500}} />
  </Chu></Camera>{LT()}<NameTag name="МҰХАММЕД ХАЙДАР ДУЛАТИ" role="14 жаста, кейін «Тарих-и Рашиди» авторы" at={10} /></> },
  // 024 шексіз үйірлер, шаң
  {s: '024', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 640]}><Jailau t="gold" id="h24" horizon={560} mount="alatau" rays={0.6} g="dry">
    <Herd x0={960} y0={620} n={16} s={0.2} gait="gallop" seed={4} spread={2200} depth={80} wrap={2600} dust />
    <Herd x0={960} y0={720} n={10} s={0.3} gait="gallop" seed={7} spread={2200} depth={90} wrap={2800} dust />
    <Herd x0={960} y0={880} n={5} s={0.46} gait="gallop" seed={11} spread={2000} depth={60} wrap={3000} dust />
  </Jailau></Camera>{LT('gold', [1500, 250], 0.45)}</> },
  // E03 Хайдар: «Апырай...»
  {s: 'E03', r: () => <><Camera z={[1.9, 1.95]} focus={[880, 520]}><Chu>
    <Ride20 who={Haidar} x={900} y={1000} s={0.7} facing={-1} gait="stand" name="hd" horse={{coat: '#9A6A3A', blaze: 'blaze', tack: {blanket: '#2A5A8A', orn: '#E2C070'}}} p={{emo: 'shock', lookAt: 300}} />
  </Chu></Camera>{LT()}</> },
  // 025 орда ішінде дастархан, Саид хан сұрайды
  {s: '025', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 640]}><Feast>
    <Qasym x={760} y={900} s={1.05} pose="sitX" yaw={25} lookAt={1180} emo="calm" />
    <Said x={1180} y={900} s={1.05} pose="sitX" yaw={-25} lookAt={760} emo={[[0, 'warm'], [wf('025', 'Сонда'), 'think']]} A={{sh: [[0, 20], [wf('025', 'Сонда'), 55]], el: 40, hand: 'palmUp'}} />
    <Haidar x={1420} y={900} s={0.95} pose="sitX" yaw={-30} lookAt={960} emo="think" />
    <Dastarkhan x={960} y={1010} w={1000} />
  </Feast></Camera>{LT('gold', [960, 700], 0, 0.55)}</> },
  // 026 Қасым тұрып, қонақты далаға бастайды
  {s: '026', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 620]}><Chu>
    <Herd x0={960} y0={700} n={10} s={0.24} gait="graze" seed={5} spread={1800} depth={60} />
    <Qasym x={780 + Math.min(F(), 70) * 2.6} y={Y} s={SC} yaw={45} pose={F() < 70 ? 'walk' : 'stand'} lookAt={1600} emo={[[0, 'calm'], [wf('026', 'Ең басты'), 'proud']]} A={{sh: [[0, 10], [wf('026', 'мына'), 95]], el: 10, hand: 'open'}} />
    <Said x={480 + Math.min(F(), 70) * 2.6} y={Y} s={SC} yaw={45} pose={F() < 70 ? 'walk' : 'stand'} lookAt={1600} emo="think" />
  </Chu></Camera>{LT()}</> },
  // 027 қымыз құйылады; ер-тұрман; баяу шабыс
  {s: '027', r: () => { const d = D(); return <><Camera z={[1.0, 1.08]} focus={[960, 640]}>{F() < d * 0.45 ? <Feast>
    <Saba x={760} y={960} s={1.3} />
    <Aisha66 x={1000} y={900} s={1.1} pose="sitX" yaw={-20} lookAt={1200} emo="warm" A={{sh: 50, el: 60, hand: 'hold'}} />
    <Dastarkhan x={1200} y={1020} w={700} />
  </Feast> : <Chu camp={false}><Herd x0={960} y0={760} n={7} s={0.42} gait="gallop" v={GAIT_V.gallop * 0.5} seed={13} spread={1800} wrap={2600} dust /></Chu>}</Camera>{LT()}</>; }},
  // 028 Хайдар батылданып сұрайды
  {s: '028', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 620]}><Chu>
    <Qasym x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo="warm" />
    <Haidar x={760} y={Y} s={SC} yaw={40} lookAt={1200} pitch={-0.15} emo="think" A={{sh: [[0, 10], [10, 50]], el: 50, hand: 'palmUp'}} />
  </Chu></Camera>{LT()}</> },
  // 029 Қасым жас жігітке жылы қарайды
  {s: '029', r: () => <><Camera z={[1.55, 1.6]} focus={[1100, 600]}><Chu>
    <Qasym x={1200} y={Y} s={SC} yaw={-40} lookAt={760} pitch={0.15} emo="warm" A={{sh: [[0, 15], [wf('029', 'Ал жылқы'), 60]], el: 30, hand: 'palmUp'}} />
    <Haidar x={760} y={Y} s={SC} yaw={40} lookAt={1200} emo="think" />
  </Chu></Camera>{LT()}</> },
  // 030 Қасым екі тұлпарды мойнынан сипайды
  {s: '030', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 640]}><Chu camp={false}>
    <Pair x={1100} />
    <Qasym x={760} y={Y} s={SC} yaw={45} lookAt={1100} emo="proud" A={{sh: [[0, 60], [20, 100], [40, 90], [60, 100]], el: 20, hand: 'open'}} />
  </Chu></Camera>{LT()}</> },
  // 031 Саид хан риза болып, аттың жалынан сипайды
  {s: '031', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 640]}><Chu camp={false}>
    <Pair x={1100} />
    <Said x={1560} y={Y} s={SC} yaw={-45} lookAt={1100} emo={[[0, 'surprised'], [20, 'joy']]} A={{sh: [[0, 60], [20, 105], [40, 95], [60, 105]], el: 20, hand: 'open'}} />
    <Qasym x={720} y={Y} s={SC} yaw={45} lookAt={1500} emo="warm" />
  </Chu></Camera>{LT()}</> },
  // E04 Саид хан күледі
  {s: 'E04', r: () => <><Camera z={[1.8, 1.85]} focus={[1520, 560]}><Chu camp={false}>
    <Pair x={1100} />
    <Said x={1560} y={Y} s={SC} yaw={-30} lookAt={700} emo="laugh" pitch={-0.15} A={{sh: 40, el: 70, hand: 'fist'}} />
  </Chu></Camera>{LT()}</> },
  // 032 қолжазба, қамыс қалам
  {s: '032', r: () => <><Camera z={[1.25, 1.4]} focus={[960, 600]}><YurtIn20 id="y32" night lamp={[1320, 760]} chest={false}>
    <Kitab20 x={900} y={720} s={1.6} write={sm(F() / (D() * 0.85))} />
  </YurtIn20></Camera>{LT('night', [1320, 700], 0, 0.6)}<KeyWord text="«Тарих-и Рашиди»" at={10} /></> },
  // 033 3-сабақ: үйір күн астында шабады
  {s: '033', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 620]}><Jailau t="gold" id="h33" horizon={600} mount="alatau" rays={1}>
    <Herd x0={960} y0={680} n={10} s={0.28} gait="gallop" seed={21} spread={2200} wrap={2600} dust />
    <Herd x0={960} y0={850} n={4} s={0.5} gait="gallop" seed={23} spread={2000} wrap={2800} dust />
  </Jailau></Camera>{LT('gold', [1500, 250], 0.4)}</> },
  // 034 Төлеу саусағын бүгіп мақтанады
  {s: '034', r: () => <><Camera z={[1.25, 1.3]} focus={[960, 640]}><Chu>
    <Akzhol75 x={1260} y={Y} s={SC} yaw={-40} lookAt={760} emo="calm" A={{sh: 18, el: 28, hand: 'grip'}} item={ST} />
    <Toleu61 x={760} y={Y} s={SC} yaw={40} lookAt={1260} emo={[[0, 'surprised'], [wf('034', 'Онда'), 'proud']]} A={{sh: [[0, 20], [wf('034', 'үш'), 70]], el: [[0, 30], [wf('034', 'үш'), 80]], hand: F() < wf('034', 'үш') ? 'open' : 'point'}} B={{sh: 40, el: 70, hand: 'fist'}} />
  </Chu></Camera>{LT()}</> },
  // E05 Төлеу: «Хе-хе!»
  {s: 'E05', r: () => <><Camera z={[1.8, 1.85]} focus={[780, 560]}><Chu>
    <Toleu61 x={760} y={Y} s={SC} yaw={40} lookAt={1260} emo="laugh" A={{sh: 30, el: 90, hand: 'fist'}} B={{sh: 30, el: 90, hand: 'fist'}} />
  </Chu></Camera>{LT()}</> },
  // 035 Айша күледі, Ақжол басын шайқайды
  {s: '035', r: () => <><Camera z={[1.15, 1.2]} focus={[1060, 640]}><Chu>
    <Toleu61 x={700} y={Y} s={SC} yaw={40} lookAt={1200} emo="flustered" />
    <Aisha66 x={1080} y={Y} s={SC} yaw={-35} lookAt={700} emo={[[0, 'sly'], [wf('035', 'Ешқашан'), 'laugh']]} A={{sh: 30, el: 80, hand: 'open'}} />
    <Akzhol75 x={1380} y={Y} s={SC} lookAt={700} emo="smile" yaw={-40 + Math.sin(F() * 0.25) * 8} A={{sh: 18, el: 28, hand: 'grip'}} item={ST} />
  </Chu></Camera>{LT()}</> },
  // E06 Айша: «Хи-хи...»
  {s: 'E06', r: () => <><Camera z={[1.85, 1.9]} focus={[1080, 560]}><Chu>
    <Aisha66 x={1080} y={Y} s={SC} yaw={-30} lookAt={700} emo="laugh" A={{sh: 60, el: 120, hand: 'open'}} />
  </Chu></Camera>{LT()}</> },
  // 036 Қасым мен Саид хан қол алысады
  {s: '036', r: () => { const g = wf('036', 'дос'); return <><Camera z={[1.25, 1.32]} focus={[960, 620]}><Chu>
    <Haidar x={1520} y={Y} s={SC * 0.92} yaw={-35} lookAt={960} emo="think" />
    <Qasym x={780} y={Y} s={SC} yaw={40} lookAt={1140} emo={[[0, 'stern'], [g, 'warm']]} A={{sh: [[0, 20], [g, 62]], el: [[0, 30], [g, 12]], hand: 'open'}} />
    <Said x={1140} y={Y} s={SC} yaw={-40} lookAt={780} emo={[[0, 'think'], [g + 10, 'warm']]} A={{sh: [[0, 20], [g + 6, 62]], el: [[0, 30], [g + 6, 12]], hand: 'open'}} />
  </Chu></Camera>{LT()}</>; }},
  // 037 екі хан дастарханға қайта отырады; Хайдар бақылайды
  {s: '037', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 640]}><Feast>
    <Qasym x={760} y={900} s={1.05} pose="sitX" yaw={25} lookAt={1180} emo="joy" />
    <Said x={1180} y={900} s={1.05} pose="sitX" yaw={-25} lookAt={760} emo="warm" A={{sh: 40, el: 50, hand: 'palmUp'}} />
    <Haidar x={1420} y={900} s={0.95} pose="sitX" yaw={-30} lookAt={1000} emo="think" />
    <Dastarkhan x={960} y={1010} w={1000} />
  </Feast></Camera>{LT('gold', [960, 700], 0, 0.55)}</> },
  // 038 4-сабақ: дастархан, қымыз, бауырсақ (жақын)
  {s: '038', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 860]}><Feast><Dastarkhan x={960} y={1010} w={1000} /></Feast></Camera>{LT('gold', [960, 700], 0, 0.55)}</> },
  // 039 қолжазба + «1 000 000?»
  {s: '039', r: () => <><Camera z={[1.25, 1.35]} focus={[960, 600]}><YurtIn20 id="y39" night lamp={[1320, 760]} chest={false}>
    <Kitab20 x={900} y={720} s={1.6} write={1} /></YurtIn20></Camera>{LT('night', [1320, 700], 0, 0.6)}<KeyWord text="1 000 000?" at={wf('039', 'миллион')} /></> },
  // 040 Есен тастарды қатарлап санайды
  {s: '040', r: () => { const n = Math.min(12, Math.floor(F() / 8)); return <><Camera z={[1.35, 1.4]} focus={[900, 720]}><Chu>
    <Esen11 x={760} y={Y - 30} s={SC} pose="crouch" yaw={40} lookAt={1000} pitch={0.3} emo="think" A={{sh: [[0, 60], [8, 80], [16, 60]], el: 30, hand: 'pinch'}} />
    {Array.from({length: n}).map((_, i) => <ellipse key={i} cx={880 + (i % 6) * 36} cy={1000 + Math.floor(i / 6) * 26} rx={13} ry={9} fill={['#A8A098', '#8A8278', '#C0B8AC'][i % 3]} stroke="#4A443C" strokeWidth={1.6} />)}
  </Chu></Camera>{LT()}<NameTag name="ЕСЕН" role="12 жаста" at={8} /></>; }},
  // E07 Есен: «Һм...»
  {s: 'E07', r: () => <><Camera z={[1.9, 1.95]} focus={[780, 720]}><Chu>
    <Esen11 x={760} y={Y - 30} s={SC} pose="crouch" yaw={30} lookAt={1000} pitch={0.1} emo="think" A={{sh: 100, el: 150, hand: 'point'}} />
  </Chu></Camera>{LT()}</> },
  // 041 Ақжол немересінің қасына отырады
  {s: '041', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 700]}><Chu>
    <Esen11 x={800} y={Y - 30} s={SC} pose="crouch" yaw={40} lookAt={1100} emo="think" />
    <Akzhol75 x={1120} y={Y - 40} s={SC} pose="sitX" yaw={-30} lookAt={800} emo={[[0, 'warm'], [wf('041', 'Бірақ'), 'proud']]} A={{sh: [[0, 30], [wf('041', 'Құмырсқадай'), 80]], el: 40, hand: 'open'}} />
  </Chu></Camera>{LT()}</> },
  // 042 Төлеу қойлардың арасында адасып, басын қасиды
  {s: '042', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 680]}><Chu camp={false}>
    {Array.from({length: 14}).map((_, i) => <Sheep key={i} x={300 + (i % 7) * 220 + Math.sin(F() * 0.03 + i) * 30} y={860 + Math.floor(i / 7) * 120 + (i % 2) * 20} s={0.55} facing={i % 2 ? 1 : -1} walk={i % 3 === 0 ? 1 : 0} />)}
    <Toleu61 x={960} y={Y} s={SC} yaw={[[0, 40], [30, -40], [60, 30]] as any} lookAt={F() < 30 ? 1400 : 500} emo={[[0, 'surprised'], [40, 'flustered']]} A={{sh: [[0, 30], [20, 160]], el: [[0, 30], [20, 140]], hand: 'open'}} />
  </Chu></Camera>{LT()}</> },
  // 043 ауылдар, үйірлер, көштер — биіктен
  {s: '043', r: () => { const f = F(); return <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Jailau t="gold" id="h43" horizon={520} mount="alatau" camp="none" fore={false}>
    {/* алыста: шағын ауылдар мен жайылған үйірлер */}
    {[[120, 556], [430, 548], [760, 560], [1180, 552], [1520, 558], [1820, 550]].map(([x, y], i) => <g key={'fa' + i}>{[0, 1, 2].map((k) => <Yurt20 key={k} x={x + k * 46} y={y + (k % 2) * 4} s={0.16} band={['#B8302A', '#2A5A8A', '#3A6A3A'][(i + k) % 3]} smoke={k === 1} />)}</g>)}
    <Herd x0={500} y0={575} n={14} s={0.1} gait="graze" seed={11} spread={700} depth={20} />
    <Herd x0={1400} y0={580} n={16} s={0.1} gait="graze" seed={12} spread={800} depth={24} />
    <Herd x0={960} y0={600} n={12} s={0.14} gait="walk" seed={13} spread={1600} depth={30} wrap={2400} />
    <Herd x0={960} y0={640} n={18} s={0.16} gait="graze" seed={14} spread={1900} depth={40} />
    {/* орта жоспар: үлкен, әдемі ақ үйлер мен хан ордасы */}
    {([[180, 760, 0.7, false, '#2A5A8A'], [560, 740, 0.78, false, '#B8302A'], [1000, 750, 1.0, true, '#B8302A'], [1440, 740, 0.78, false, '#3A6A3A'], [1800, 760, 0.7, false, '#2A5A8A']] as [number, number, number, boolean, string][]).map(([x, y, sc, orda, band], i) => <Yurt20 key={'y' + i} x={x} y={y} s={sc} orda={orda} band={band} smoke flag={orda ? '#3A8A4A' : undefined} />)}
    {/* үйлердің маңында жайылған жылқылар, алдында баяу өтетін үйір */}
    <Herd x0={960} y0={800} n={9} s={0.26} gait="graze" seed={23} spread={1900} depth={50} />
    <Herd x0={960} y0={900} n={7} s={0.36} gait="walk" dir={-1} seed={33} spread={2300} depth={90} wrap={2800} dust />
  </Jailau></Camera>{LT('gold', [1500, 250], 0.4)}</>; }},
  // 044 5-сабақ: телефонда «1 000 000»
  {s: '044', r: () => <><svg width={1920} height={1080}><defs><radialGradient id="p44"><stop offset="0" stopColor="#3A4A6A" /><stop offset="1" stopColor="#0A0E18" /></radialGradient></defs><rect width={1920} height={1080} fill="url(#p44)" /></svg>
    <g transform={`translate(960,${600}) scale(${1.2 + F() * 0.001})`}><Phone text="1 000 000" sub="көрді · ұнатты" /></g>
    <g opacity={sm((F() - D() * 0.5) / 15)}><text x={1420} y={420} fontFamily="Rubik" fontWeight={900} fontSize={140} fill="#E8A13A" stroke="#14100C" strokeWidth={8} paintOrder="stroke">?</text></g></> },
];
