// 2. Таңдау + 3. Ұлы көш (028–055)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {AyazIn} from '../ep13/sets';
import {Sheep, Horse} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf} from './h';
import {Land, Yurt13} from '../ep13/sets';
import {Thought} from '../ep13/props';
import {Camel2, Dombra, Torsyq, StickBundle, Stick, Campfire, Dust, Desert} from './props14';
import {HMap, Winter, ChuValley, YurtFrame, Stamp} from './sets14';
import {Kerey, Zhanibek, Akzhol, Ana, Azhe, Asan, Zhigit, Aqsaqal1, Aqsaqal2, Ride, Y, SC} from './common14';

type P = Record<string, unknown>;
// Ақжолдың үйі (киіз үй іші)
const Home: React.FC<{an?: P; ak?: P; elders?: boolean; children?: React.ReactNode}> = ({an = {}, ak = {}, elders, children}) => <AyazIn id="hm">
  {elders && <><Aqsaqal1 x={420} y={Y - 20} s={SC} pose="sitX" yaw={35} emo="think" /><Aqsaqal2 x={1500} y={Y - 20} s={SC} pose="sitX" yaw={-35} emo="stern" /></>}
  {!elders && <><Ana x={720} y={Y} s={SC} pose="kneel" yaw={30} lookAt={1200} emo="worried" {...an} /><Akzhol x={1200} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={720} emo="determined" {...ak} /></>}
  {children}
</AyazIn>;
// көш тізбегі (түйелер алыстан жақынға), шаң, қой
const Caravan: React.FC<{n?: number; base?: number; sp?: number}> = ({n = 6, base = 600, sp = 0}) => <>{Array.from({length: n}).map((_, i) => { const k = 0.16 + i * 0.03;
  return <Camel2 key={i} x={1500 - i * 230 - F() * sp * 0.4} y={base + i * 22} s={k} walk={1} ph={i * 0.7} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} c={i % 2 ? '#A87A4E' : '#C0905E'} rope={false} />; })}</>;
// Бетпақдала көші
const DesertTrek: React.FC<{children?: React.ReactNode}> = ({children}) => <Desert horizon={560}>
  {Array.from({length: 5}).map((_, i) => <Camel2 key={i} x={1700 - i * 170} y={600 + i * 10} s={0.12 + i * 0.015} walk={0.6} ph={i} load={(['felt', 'yurt'] as const)[i % 2]} rope={false} />)}
  {children}
</Desert>;
// кешкі қос (жігіттер)
const Camp: React.FC<{children?: React.ReactNode}> = ({children}) => <Land t="sunset" id="cp" horizon={760}>
  <Yurt13 x={260} y={800} s={0.6} /><Camel2 x={1650} y={800} s={0.38} facing={-1} />
  {children}
</Land>;

export const shotsB: ShotDef[] = [
  // 028 қыс: хабар ауылдан ауылға тарайды (шабарман)
  {s: '028', r: () => <Camera z={[1.0, 1.04]} focus={[960, 600]}><Winter>
    {[200, 560, 1500, 1760].map((x, i) => <Yurt13 key={i} x={x} y={640 + (i % 2) * 20} s={0.32} band={['#7A2A2A', '#2A6A5A'][i % 2]} smoke />)}
    <Ride who={Zhigit as never} x={1500 - F() * 4} y={930} s={0.8} facing={-1} walk={2} name="msg" p={{n: 2, emo: 'determined'} as never} horse={{coat: '#B88A5A'}} />
  </Winter></Camera>},
  // 029 ЖӘНІБЕК қыстауда ауыл адамдарына айтады
  {s: '029', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 620]}><Winter id="w29">
    <Yurt13 x={1600} y={660} s={0.42} smoke />
    <Aqsaqal1 x={360} y={Y} s={SC} yaw={35} lookAt={1100} emo="think" />
    <Zhigit n={3} x={600} y={Y + 10} s={SC} yaw={35} lookAt={1100} emo="surprised" />
    <Zhanibek x={1150} y={Y} s={SC} yaw={-30} lookAt={500} emo="determined" A={{sh: [[0, 20], [15, 140]], el: [[0, 30], [15, 20]], hand: 'open'}} />
    <Kerey x={1450} y={Y} s={SC} yaw={-30} lookAt={500} emo="calm" />
  </Winter></Camera><KeyWord text="ЕРКІН ӨМІР" at={wf('029', 'еркін')} dur={70} y={170} /></>},
  // 030 ақсақалдар бас қосты
  {s: '030', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><Home elders><Akzhol x={960} y={Y + 20} s={SC} pose="kneel" yaw={0} emo="worried" /></Home></Camera>},
  // 031 АНАСЫ: «Белгісіз жерге қалай көшеміз?»
  {s: '031', r: () => <Camera z={[1.45, 1.5]} focus={[780, 660]}><Home an={{emo: 'worried', A: {sh: 40, el: 115, ab: 20, hand: 'chest'}}} /></Camera>},
  // 032 АҚЖОЛ: «Жолдың соңында өз жеріміз болады»
  {s: '032', r: () => <Camera z={[1.45, 1.5]} focus={[1160, 660]}><Home ak={{emo: 'pleading', A: {sh: 50, el: 30, ab: 10, hand: 'palmUp'}}} /></Camera>},
  // 033 ана ұзақ үнсіз, сосын басын изейді
  {s: '033', r: () => <Camera z={[1.7, 1.75]} focus={[760, 600]}><Home an={{emo: [[0, 'sad'], [45, 'moved']], pitch: [[0, 0.25], [45, 0.25], [55, 0.0], [65, 0.25], [75, 0]]}} /></Camera>},
  // 034 АНАСЫ: «Жарайды, балам»
  {s: '034', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><Home an={{emo: 'warm', A: {sh: 60, el: 20, hand: 'open'}}} ak={{emo: 'moved'}} /></Camera>},
  // 035 ауылға қарт келді — Асан қайғы
  {s: '035', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 640]}><Land t="day" id="s35" horizon={600}>
    <Yurt13 x={350} y={800} s={0.7} smoke /><Yurt13 x={1650} y={730} s={0.42} band="#2A6A5A" />
    <Horse x={1480} y={980} s={0.62} facing={-1} coat="#C8C0B0" mane="#8A8478" name="ash" head={30} saddle="kz" />
    <Asan x={1180} y={Y} s={SC} pose="walk" yaw={-50} emo="sad" item={<g transform="rotate(180)"><Dombra s={0.7} /></g>} A={{sh: 10, el: 10, hand: 'grip'}} />
    <Akzhol x={620} y={Y} s={SC} yaw={40} lookAt={1180} emo="surprised" />
  </Land></Camera><NameTag name="АСАН ҚАЙҒЫ" role="жырау, ойшыл (XV ғ.)" at={wf('035', 'Асан')} dur={110} align="right" c="#E8C060" /><Stamp kind="аңыз" at={wf('035', 'Асан')} /></>},
  // 036 аңыз: Асан Жерұйықты іздейді (желмаямен — аңыз)
  {s: '036', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Land t="sunset" id="s36" horizon={680}>
    <Camel2 x={900 - F() * 0.8} y={940} s={0.55} walk={0.8} c="#E0C8A0" rope={false} />
    <Asan x={760 - F() * 0.8} y={Y} s={SC * 0.9} pose="walk" yaw={60} emo="think" A={{sh: 10, el: 10, hand: 'grip'}} item={<g transform="rotate(180)"><Dombra s={0.7} /></g>} />
  </Land></Camera>
    <Thought x={1450} y={260} w={560} h={300} from={[900, 600]}><ChuValley id="th36" /></Thought>
    <KeyWord text="ЖЕРҰЙЫҚ" at={wf('036', 'Жерұйық')} dur={90} x={1450} y={500} size={70} /><Stamp kind="аңыз" /></>},
  // 037 АСАН: «Жерұйық — елдің бірлігінде»
  {s: '037', r: () => <Camera z={[1.35, 1.42]} focus={[960, 600]}><Land t="day" id="s37" horizon={600}>
    <Yurt13 x={1600} y={720} s={0.45} />
    <Asan x={760} y={Y} s={SC} yaw={35} lookAt={1200} emo={[[0, 'sad'], [wf('037', 'Жерұйық'), 'warm']]} A={{sh: [[0, 10], [30, 50]], el: [[0, 10], [30, 40]], hand: 'open'}} item={<g transform="rotate(170)"><Dombra s={0.7} /></g>} />
    <Akzhol x={1200} y={Y} s={SC} yaw={-35} lookAt={760} emo="think" />
  </Land></Camera>},
  // 038 Ақжол сөзді ұмытпады — ірі-орта, ой
  {s: '038', r: () => <Camera z={[1.8, 1.9]} focus={[1180, 520]}><Land t="day" id="s38" horizon={600}>
    <Akzhol x={1200} y={Y} s={SC} yaw={-25} emo="determined" />
  </Land></Camera>},
  // 039 ТОҚТА — Ақжол екі жолдың айрығында: артта ауыл, алда дала
  {s: '039', r: () => <Camera z={[1.0, 1.0]} focus={[960, 560]}><Land t="sunset" id="s39" horizon={620}>
    <Yurt13 x={260} y={720} s={0.5} smoke /><Yurt13 x={470} y={730} s={0.35} band="#2A6A5A" />
    <path d="M 960 1080 Q 900 800 640 700 M 960 1080 Q 1100 800 1600 660" stroke="#C8A070" strokeWidth={60} fill="none" opacity={0.6} />
    <Akzhol x={960} y={Y} s={SC} yaw={0} emo="think" A={{sh: 10, el: 20}} />
  </Land></Camera>},
  // 040 көктем: киіз үйлер жығылып, түйелерге артылады
  {s: '040', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><Land t="dawn" id="s40" horizon={600}>
    <YurtFrame x={520} y={900} s={0.9} raise={1} />
    <Zhigit n={1} x={300} y={Y} s={SC} yaw={30} emo="determined" A={{sh: 150, el: 20, hand: 'grip'}} B={{sh: 140, el: 30, hand: 'grip'}} />
    <Camel2 x={1300} y={1000} s={0.62} facing={-1} load="felt" />
    <Ana x={900} y={Y} s={SC} yaw={30} emo="determined" A={{sh: 60, el: 60, hand: 'grip'}} />
    <Akzhol x={1680} y={Y} s={SC} yaw={-35} emo="determined" A={{sh: 70, el: 40, hand: 'grip'}} />
  </Land></Camera>},
  // 041 «қазақ» = еркін адам (көш панорамасы)
  {s: '041', r: () => <><Land t="dawn" id="s41" horizon={560} sun={[1650, 470]}><Caravan sp={1} /><Dust x={300} y={620} w={700} k={0.8} />
    {Array.from({length: 18}).map((_, i) => <Sheep key={i} x={500 + rnd(i) * 900} y={700 + rnd(i + 30) * 60} s={0.22} facing={-1} walk={1} c={i % 5 ? '#EDE6D6' : '#5A4A3A'} name={'s41' + i} />)}</Land>
    <KeyWord text="ҚАЗАҚ — ЕРКІН АДАМ" at={wf('041', 'еркін')} dur={140} y={190} size={84} stagger={8} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" y={300} /></>},
  // 042 3-сабақ: көш (жақын план: Ақжол түйе жетектейді)
  {s: '042', r: () => <Camera z={[1.0, 1.04]} focus={[960, 600]}><Land t="day" id="s42" horizon={560}><Caravan base={590} />
    <Camel2 x={1180} y={1000} s={0.62} walk={1} facing={-1} load="yurt" />
    <Akzhol x={700} y={1030} s={0.9} pose="walk" yaw={-55} emo="determined" A={{sh: 50, el: 20, hand: 'grip'}} />
    <Ana x={480} y={1030} s={0.88} pose="walk" yaw={-55} emo="calm" phase={10} />
  </Land></Camera>},
  // 043 Ұлы көш — таң панорамасы
  {s: '043', r: () => <Camera z={[1.0, 1.06]} focus={[960, 640]}><Land t="dawn" id="s43" horizon={560} sun={[1650, 470]}>
    <Caravan sp={1} /><Dust x={300} y={620} w={700} k={0.8} />
    {Array.from({length: 22}).map((_, i) => <Sheep key={i} x={500 + rnd(i) * 900} y={700 + rnd(i + 30) * 60} s={0.22} facing={-1} walk={1} c={i % 5 ? '#EDE6D6' : '#5A4A3A'} name={'s43' + i} />)}
    <Horse x={1350} y={830} s={0.42} facing={-1} walk={1} coat="#7A4A2A" name="h43" />
    <Camel2 x={1180} y={1000} s={0.62} walk={1} facing={-1} load="yurt" />
    <Akzhol x={700} y={1030} s={0.9} pose="walk" yaw={-55} emo="determined" A={{sh: 50, el: 20, hand: 'grip'}} />
    <Ana x={480} y={1030} s={0.88} pose="walk" yaw={-55} emo="worried" phase={10} />
    <Dust x={1300} y={1000} w={500} k={0.6} />
  </Land></Camera>},
  // 044 алда — Бетпақдала (карта → шөл)
  {s: '044', r: () => F() < 70 ? <HMap zoom={[1000, 560, 1.6]} hi={['bet']} route={Math.min(0.6, F() / 100)} pins={['sygnak']} />
    : <Camera z={[1.0, 1.05]} focus={[960, 600]}><DesertTrek /></Camera>},
  // 045 АҚЖОЛ: «Апа, суымыз таусылып барады»
  {s: '045', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><DesertTrek>
    <Ana x={700} y={Y} s={SC} pose="walk" yaw={50} emo="tired" walkSp={0.1} />
    <Akzhol x={1100} y={Y} s={SC} yaw={-30} lookAt={700} emo="worried" item={<g transform="rotate(90) translate(0,-10)"><Torsyq s={0.55} /></g>} A={{sh: 30, el: 60, hand: 'grip'}} />
  </DesertTrek></Camera>},
  // 046 КЕРЕЙ: «Алдымен — балалар мен қарттар!» — төбеде тұрып
  {s: '046', r: () => <Camera z={[1.1, 1.15]} focus={[960, 520]}><Desert horizon={700} id="d46">
    <path d="M 500 1080 Q 960 760 1420 1080 Z" fill="#C8985A" />
    <Kerey x={960} y={900} s={1.1} yaw={10} emo="determined" A={{sh: [[0, 20], [15, 140]], el: [[0, 30], [15, 20]], hand: 'open'}} />
    <Zhigit n={1} x={300} y={1080} s={1.2} yaw={35} lookAt={960} emo="tired" /><Azhe x={1620} y={1080} s={1.2} yaw={-35} lookAt={960} emo="tired" />
  </Desert></Camera>},
  // 047 Ақжол торсығын әжеге ұсынады
  {s: '047', r: () => <Camera z={[1.3, 1.3]} focus={[960, 640]}><Desert horizon={560} id="d47">
    <Camel2 x={1650} y={760} s={0.42} facing={-1} load="felt" head={20} />
    <Azhe x={760} y={Y} s={SC} yaw={30} lookAt={1150} emo="tired" pose="kneel" A={{sh: [[0, 20], [40, 60]], el: [[0, 20], [40, 30]], hand: 'open'}} />
    <Akzhol x={1150} y={Y} s={SC} yaw={-35} lookAt={760} emo="warm" A={{sh: [[0, 20], [25, 62]], el: [[0, 40], [25, 18]], hand: 'grip'}} item={<g transform="rotate(90) translate(0,-10)"><Torsyq s={0.6} /></g>} />
  </Desert></Camera>},
  // 048 ӘЖЕ: «Айналайын, балам. Жолың ақ болсын»
  {s: '048', r: () => <Camera z={[1.6, 1.65]} focus={[800, 640]}><Desert horizon={560} id="d48">
    <Azhe x={760} y={Y} s={SC} yaw={30} lookAt={1150} emo="moved" pose="kneel" A={{sh: 120, el: 40, ab: 20, hand: 'open'}} B={{sh: 115, el: 45, hand: 'open'}} />
    <Akzhol x={1150} y={Y} s={SC} yaw={-35} lookAt={760} emo="warm" pitch={0.2} />
  </Desert></Camera>},
  // 049 4-сабақ: әлсіздерді күтіп, көмектесіп келе жатқан көш
  {s: '049', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><DesertTrek>
    <Azhe x={760} y={Y} s={SC} pose="walk" yaw={50} emo="tired" walkSp={0.08} />
    <Akzhol x={900} y={Y} s={SC} pose="walk" yaw={50} emo="warm" walkSp={0.08} phase={5} A={{sh: 60, el: 40, hand: 'open'}} />
    <Kerey x={1300} y={Y} s={SC} yaw={-30} lookAt={800} emo="warm" />
  </DesertTrek></Camera>},
  // 050 кешкі қоста жігіттер таласып қалды
  {s: '050', r: () => <Camera z={[1.2, 1.28]} focus={[960, 620]}><Camp>
    <Zhigit n={1} x={760} y={Y + 40} s={1.25} yaw={35} lookAt={1180} emo="rage" A={{sh: [[0, 30], [10, 80]], el: [[0, 40], [10, 10]], hand: 'point'}} />
    <Zhigit n={2} x={1180} y={Y + 40} s={1.25} yaw={-35} lookAt={760} emo="angry" A={{sh: 40, el: 60, hand: 'fist'}} />
  </Camp></Camera>},
  // 051 ЖӘНІБЕК: «Тоқтаңдар! Ақжол, бір бау шыбық әкел»
  {s: '051', r: () => <Camera z={[1.1, 1.15]} focus={[960, 600]}><Camp>
    <Zhigit n={1} x={560} y={Y + 40} s={1.2} yaw={35} lookAt={960} emo="angry" />
    <Zhanibek x={960} y={Y + 30} s={1.3} yaw={0} emo="stern" A={{sh: 150, el: 20, hand: 'open'}} />
    <Zhigit n={2} x={1360} y={Y + 40} s={1.2} yaw={-35} lookAt={960} emo="angry" />
    <Akzhol x={1680} y={Y + 50} s={1.15} yaw={-40} lookAt={960} emo="surprised" />
  </Camp></Camera>},
  // 052 бір тал шыбықты сындырады, сосын бау көтереді
  {s: '052', r: () => <Camera z={[1.45, 1.5]} focus={[960, 520]}><Camp>
    <Zhanibek x={960} y={Y + 30} s={1.3} yaw={10} emo="determined" A={{sh: 70, el: 50, hand: 'grip'}} B={{sh: 70, el: 50, hand: 'grip'}}
      item={F() < wf('052', 'Сосын') ? <g transform="rotate(90)"><Stick len={180} broken={Math.min(1, Math.max(0, (F() - 30) / 8))} /></g> : <g transform="rotate(180)"><StickBundle s={0.8} /></g>} />
  </Camp></Camera>},
  // 053 ЖӘНІБЕК: «Кәне, енді мынаны сындырып көріңдер!» — төменнен
  {s: '053', r: () => <Camera z={[1.15, 1.15]} focus={[960, 520]}><Camp>
    <Zhigit n={1} x={380} y={Y + 40} s={1.2} yaw={45} lookAt={960} emo="surprised" />
    <Zhigit n={3} x={1560} y={Y + 40} s={1.2} yaw={-45} lookAt={960} emo="suspicious" />
    <Zhanibek x={960} y={Y + 30} s={1.4} yaw={10} lookAt={1400} emo="determined" A={{sh: 160, el: 10, hand: 'grip'}} item={<g transform="rotate(180)"><StickBundle s={0.8} /></g>} />
    <Zhigit n={2} x={1340} y={Y + 60} s={1.25} yaw={-50} lookAt={960} emo="think" />
  </Camp></Camera>},
  // 054 ең мықты жігіт бар күшімен иеді — бау сынбады
  {s: '054', r: () => <Camera z={[1.4, 1.45]} focus={[960, 600]}><Camp>
    <Zhigit n={1} x={960} y={Y + 30} s={1.3} yaw={15} emo={{knit: 1, press: 0.9, lid: 0.6, blush: 0.8, sweat: 1, jaw: 0.1}} A={{sh: 75, el: 70, hand: 'grip'}} B={{sh: 75, el: 70, hand: 'grip'}} item={<g transform="rotate(90)"><StickBundle s={0.8} bend={0.3 + Math.sin(F() * 0.4) * 0.1} /></g>} />
    <Zhanibek x={1500} y={Y + 40} s={1.2} yaw={-35} lookAt={960} emo="calm" />
  </Camp></Camera>},
  // 055 ЖӘНІБЕК: «Бірге болсаңдар — ешкім сындыра алмайды»
  {s: '055', r: () => <><Camera z={[1.25, 1.3]} focus={[960, 560]}><Camp>
    <Zhigit n={1} x={560} y={Y + 40} s={1.2} yaw={35} lookAt={960} emo="ashamed" />
    <Zhanibek x={960} y={Y + 30} s={1.3} yaw={0} emo="warm" A={{sh: 60, el: 30, ab: 10, hand: 'palmUp'}} B={{sh: 60, el: 30, hand: 'palmUp'}} />
    <Zhigit n={2} x={1360} y={Y + 40} s={1.2} yaw={-35} lookAt={960} emo="ashamed" />
  </Camp></Camera><KeyWord text="БІРГЕ — БЕРІК" at={wf('055', 'Бірге')} dur={80} y={170} /></>},
];
export {Kerey, Campfire, Aqsaqal2};
