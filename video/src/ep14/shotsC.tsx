// 6. Көш басталды (083–100)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {KeyWord} from '../lib/p2/overlay';
import {Sheep, Horse} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf} from './h';
import {Land, Yurt13} from '../ep13/sets';
import {Camel2, Dust, Tu} from './props14';
import {HMap, SyrBank, YurtFrame, Qulpytas, Stamp, Fortress} from './sets14';
import {Orda} from './shotsA';
import {Kerey, Zhanibek, Akzhol, Ana, Azhe, Uazir, Zhigit, Salyqshy, Taxman, Ride, Y, SC} from './common14';

// таңғы көш панорамасы
const Caravan: React.FC<{sp?: number}> = ({sp = 1}) => <>{Array.from({length: 7}).map((_, i) => { const k = 0.15 + i * 0.03;
  return <Camel2 key={i} x={1650 - i * 230 + F() * sp * 0.3} y={600 + i * 22} s={k} walk={1} ph={i * 0.7} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} c={i % 2 ? '#A87A4E' : '#C0905E'} rope={false} facing={1} />; })}</>;
const Herd: React.FC = () => <>{Array.from({length: 22}).map((_, i) => <Sheep key={i} x={400 + rnd(i) * 1000 + F() * 0.3} y={700 + rnd(i + 30) * 60} s={0.22} walk={1} c={i % 5 ? '#EDE6D6' : '#5A4A3A'} name={'h' + i} />)}</>;
const Pouch: React.FC = () => <g><path d="M -16 -10 Q -22 20 0 26 Q 22 20 16 -10 Z" fill="#8A5A2E" stroke="#3A2410" strokeWidth={2} /><path d="M -14 -10 L 14 -10" stroke="#B82A2A" strokeWidth={4} /></g>;
// зират (таң алдында)
const Grave: React.FC<{children?: React.ReactNode}> = ({children}) => <SyrBank t="dawn" id="gr" yurts={false}>
  <Qulpytas x={1100} y={980} s={1.2} />
  <Qulpytas x={1500} y={880} s={0.6} /><Qulpytas x={300} y={880} s={0.55} />
  {children}
</SyrBank>;

export const shotsC: ShotDef[] = [
  // 083 түн, көктем: киіз үйлер жығылады, түйелерге жүк артылады
  {s: '083', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><Land t="night" id="s83" horizon={600}>
    <YurtFrame x={520} y={900} s={0.9} raise={Math.max(0, 1 - F() / 90)} />
    <Zhigit n={1} x={300} y={Y} s={SC} yaw={30} emo="determined" A={{sh: 150, el: 20, hand: 'grip'}} B={{sh: 140, el: 30, hand: 'grip'}} />
    <Camel2 x={1300} y={1000} s={0.62} facing={-1} load="felt" />
    <Ana x={900} y={Y} s={SC} yaw={30} emo="determined" A={{sh: 60, el: 60, hand: 'grip'}} />
    <Akzhol x={1680} y={Y} s={SC} yaw={-35} emo="determined" A={{sh: 70, el: 40, hand: 'grip'}} />
    {Array.from({length: 6}).map((_, i) => <YurtFrame key={i} x={1200 + i * 120} y={660} s={0.12} raise={0.4} />)}
  </Land></Camera>},
  // 084 уәзір қамалға шауып келеді
  {s: '084', r: () => <Camera z={[1.0, 1.05]} focus={[960, 620]}><Land t="dawn" id="s84" horizon={620}>
    <Fortress x={1350} y={760} s={0.6} gate={1} />
    <Ride who={Uazir} x={500 + F() * 3} y={980} s={0.8} walk={2} name="uz" p={{emo: 'scared'}} horse={{coat: '#3A2A20'}} />
  </Land></Camera>},
  // 085 УӘЗІР: «Олар кетіп барады! Әскер жіберейік!»
  {s: '085', r: () => <Camera z={[1.4, 1.45]} focus={[780, 600]}><Orda ab={{emo: 'stern'}}>
    <Uazir x={640} y={Y} s={SC} yaw={30} lookAt={960} emo="scared" A={{sh: [[0, 20], [10, 80]], el: [[0, 30], [10, 10]], hand: 'point'}} lean={8} />
  </Orda></Camera>},
  // 086 ӘБІЛҚАЙЫР: «Кетсін. Шөл оларды өзі жұтады» — шаршаған
  {s: '086', r: () => <Camera z={[1.9, 1.95]} focus={[960, 470]}><Orda guards={false} light={0.35} ab={{emo: [[0, 'angry'], [wf('086', 'Кетсін'), 'tired']], pitch: 0.12, A: {sh: 30, el: 80, hand: 'relax'}}} /></Camera>},
  // 087 карта: әлсіреген ұлыс
  {s: '087', r: () => <><HMap zoom={[760, 420, 1.2]} hi={['dk']} pins={['sygnak']} /><Stamp kind="дерек" src="тарихшылардың пікірі" /></>},
  // 088 таң алдында: Ақжол әкесінің құлпытасы алдында
  {s: '088', r: () => <Camera z={[1.0, 1.08]} focus={[1000, 640]}><Grave><Akzhol x={850} y={Y} s={SC} pose="kneel" yaw={35} lookAt={1100} emo="sad" /></Grave></Camera>},
  // 089 АҚЖОЛ: «Сені ұятқа қалдырмаймын»
  {s: '089', r: () => <Camera z={[1.8, 1.85]} focus={[880, 560]}><Grave><Akzhol x={850} y={Y} s={SC} pose="kneel" yaw={35} lookAt={1100} emo={[[0, 'cry'], [wf('089', 'ұятқа'), 'determined']]} A={{sh: 20, el: 100, hand: 'grip'}} /></Grave></Camera>},
  // 090 ірі план: бір уыс топырақ қалтаға, кеудеге
  {s: '090', r: () => <Camera z={[2.2, 2.3]} focus={[880, 640]}><Grave><Akzhol x={850} y={Y} s={SC} pose="kneel" yaw={30} emo="moved" A={{sh: [[0, 60], [50, 30]], el: [[0, 30], [50, 120]], ab: 15, hand: 'grip'}} item={<g transform="rotate(180)"><Pouch /></g>} /></Grave></Camera>},
  // 091 9-сабақ: Ақжол орнынан тұрады
  {s: '091', r: () => <Camera z={[1.1, 1.04]} focus={[960, 620]}><Grave><Akzhol x={850} y={Y} s={SC} yaw={20} emo="determined" A={{sh: 30, el: 110, ab: 15, hand: 'chest'}} /></Grave></Camera>},
  // 092 таң шапағындағы ұлы көш; «қазақ — еркін адам»
  {s: '092', r: () => <><Land t="dawn" id="s92" horizon={560} sun={[1700, 470]}><Caravan /><Dust x={300} y={620} w={700} k={0.8} /><Herd />
    <Horse x={600} y={830} s={0.42} walk={1} coat="#7A4A2A" name="h92" />
    <Camel2 x={760} y={1000} s={0.62} walk={1} load="yurt" />
    <Akzhol x={1200} y={1030} s={0.9} pose="walk" yaw={55} emo="determined" />
    <Ana x={1420} y={1030} s={0.88} pose="walk" yaw={55} emo="calm" phase={10} />
  </Land><KeyWord text="ҚАЗАҚ — ЕРКІН АДАМ" at={wf('092', 'еркін')} dur={150} y={190} size={84} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" y={300} /></>},
  // 093 КЕРЕЙ атта, төбеде, қолын көтереді (төменнен)
  {s: '093', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 500]}><Land t="dawn" id="s93" horizon={760} sun={[1500, 700]}>
    <path d="M 300 1080 Q 960 720 1620 1080 Z" fill="#6A6A3A" />
    <Tu x={700} y={940} h={600} c="#2E6AB0" s={0.9} />
    <Ride who={Kerey} x={1000} y={930} s={0.95} name="ker" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'determined', A: {sh: 160, el: 20, hand: 'open'}}} />
  </Land></Camera><KeyWord text="ӨЗ ТАҒДЫРЫМЫЗДЫҢ ИЕСІМІЗ" at={wf('093', 'бүгіннен')} dur={110} y={170} size={60} stagger={0} /></>},
  // 094 ЖӘНІБЕК қарт әжені атына мінгізеді
  {s: '094', r: () => <Camera z={[1.25, 1.3]} focus={[960, 600]}><Land t="dawn" id="s94" horizon={600}><Caravan sp={0} />
    <Horse x={1150} y={1000} s={0.65} facing={-1} coat="#2A1E18" name="zhh" saddle="kz" />
    <Azhe x={1150} y={1000 - 300 * 0.65 + 150 * 0.65 * 1.12} s={0.65 * 1.12} pose="ride" yaw={-60} emo="moved" shadow={false} />
    <Zhanibek x={800} y={Y} s={SC} yaw={30} lookAt={1150} emo="warm" A={{sh: 100, el: 30, hand: 'open'}} />
  </Land></Camera>},
  // 095 10-сабақ: адамдар бір-біріне қол ұшын береді
  {s: '095', r: () => <Camera z={[1.0, 1.05]} focus={[960, 620]}><Land t="dawn" id="s95" horizon={580}><Caravan />
    <Akzhol x={520} y={Y} s={SC} pose="walk" yaw={55} emo="warm" A={{sh: 60, el: 20, hand: 'grip'}} />
    <Azhe x={700} y={Y} s={SC} pose="walk" yaw={55} walkSp={0.1} emo="moved" phase={4} />
    <Zhigit n={2} x={1100} y={Y} s={SC} pose="walk" yaw={55} emo="determined" A={{sh: 45, el: 40, hand: 'open'}} lookAt={700} />
    <Zhigit n={3} x={1380} y={Y} s={SC} pose="walk" yaw={55} emo="warm" phase={9} />
  </Land></Camera>},
  // 096 Ақжол артына қарайды: Сырдария таң шапағында
  {s: '096', r: () => <Camera z={[1.4, 1.5]} focus={[1100, 600]}><SyrBank t="dawn" id="s96"><Akzhol x={1250} y={Y} s={SC} yaw={-20} emo="moved" A={{sh: 20, el: 110, ab: 15, hand: 'chest'}} /></SyrBank></Camera>},
  // 097 көш көкжиекке жылжиды; камера кері шегінеді
  {s: '097', r: () => <Camera z={[1.25, 1.0]} focus={[1100, 600]}><Land t="dawn" id="s97" horizon={600} sun={[1700, 520]}><Caravan sp={1.5} /><Dust x={400} y={640} w={900} k={0.7} /><Herd /></Land></Camera>},
  // 098 Ақжол топырақ қалтасын ұстап тұр — ПІКІРГЕ ЖАЗ
  {s: '098', r: () => <Camera z={[1.5, 1.55]} focus={[960, 560]}><Land t="dawn" id="s98" horizon={620}><Caravan sp={0.5} /><Akzhol x={960} y={Y} s={SC} yaw={10} emo="warm" A={{sh: 40, el: 120, ab: 15, hand: 'grip'}} item={<g transform="rotate(180)"><Pouch /></g>} /></Land></Camera>},
  // 099 ЖАЗЫЛ — көш панорамасы
  {s: '099', r: () => <Land t="day" id="s99" horizon={560}><Caravan /><Dust x={300} y={620} w={700} k={0.6} /><Herd /></Land>},
  // 100 бос ауыл: салықшылар жалғыз қойға қарап тұр
  {s: '100', r: () => <Camera z={[1.0, 1.06]} focus={[960, 640]}><SyrBank t="day" id="s100" yurts={false}>
    {[[400, 860], [900, 800], [1450, 850], [1700, 780]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={160 * (y / 900)} ry={30 * (y / 900)} fill="none" stroke="#7A6A3A" strokeWidth={6} opacity={0.6} />)}
    <Sheep x={1150} y={990} s={0.7} facing={-1} name="last" />
    <Salyqshy x={700} y={Y} s={SC} yaw={30} lookAt={1150} emo="surprised" A={{sh: 30, el: 100, hand: 'relax'}} />
    <Taxman x={480} y={Y} s={SC} yaw={30} lookAt={1150} emo="think" A={{sh: 40, el: 120, hand: 'open'}} />
  </SyrBank></Camera>},
];
