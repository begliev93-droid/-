// 0. Ілмек + 1. Жолбасшы + 2. Құдық басындағы дау (001–047)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Hand, HoldFingers} from '../lib/p2/person';
import {Horse} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf, durS} from './h';
import {Camel2, AqKiiz} from '../ep14/props14';
import {HMap, Stamp} from '../ep14/sets14';
import {Orda} from '../ep14/shotsA';
import {Kosh, Folk} from '../ep14/kosh14';
import {Betpaq, Heat, Mes, Tostagan, Well, Sepia, Storm, Saxaul} from './sets15';
import {Abulkhair, Kerey, Zhanibek, AkzholK as Akzhol, Ana, Azhe, Zholbasshy, Qarabai, Zhanbai, Nemere, ToleuAna, Ride, Y, SC, Crowd} from './common15';

const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
export const Whip: React.FC = () => <g><path d="M -5 -20 L 5 -20 L 4 50 L -4 50 Z" fill="#5A3A1E" /><path d="M 0 50 Q 24 110 -8 160 Q -30 190 -4 220" stroke="#3A2414" strokeWidth={4} fill="none" /></g>;
// көш (шөлде, күн астында): алыс + орта қатар
export const DKosh: React.FC<{sp?: number; near?: boolean; seed?: number; x0?: number}> = ({sp = 0.6, near, seed = 0, x0 = 0}) => <Kosh sp={sp} far mid near={near} seed={seed} x0={x0} />;
// құдық маңы: Қарақұдық (күндіз), артта көш түйелері
export const WellSet: React.FC<{children?: React.ReactNode; rope?: number; bucket?: number; id?: string}> = ({children, rope = 0, bucket = 0, id = 'wl'}) => <Betpaq t="day" id={id} horizon={580} bushes={false}>
  {Array.from({length: 5}).map((_, i) => <Camel2 key={i} x={150 + i * 380} y={690 + (i % 2) * 20} s={0.26} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} facing={i % 2 ? -1 : 1} c={i % 2 ? '#A87A4E' : '#C0905E'} />)}
  <Saxaul x={1780} y={760} s={0.5} />
  <Well x={960} y={820} s={0.62} rope={rope} bucket={bucket} />
  {children}
</Betpaq>;
const qp = (i: number) => ({i, kind: (['man', 'woman', 'boy', 'oldman', 'girl', 'man'] as const)[i % 6]});

export const shotsA: ShotDef[] = [
  // 001 POV: жарылған жер, аптап; қолдағы мес — бір жұтым су
  {s: '001', r: () => { const f = F(); const sw = Math.sin(f * 0.12) * 6; return <><Camera z={[1.0, 1.06]} focus={[960, 560]}><Betpaq t="noon" id="s1" horizon={560} heat={1} /></Camera>
    <Heat k={1} />
    <g transform={`translate(${sw},${Math.sin(f * 0.07) * 8})`}>
      <path d="M 1700 1100 Q 1400 820 1120 640 L 1040 720 Q 1300 920 1520 1100 Z" fill="#A8824E" stroke="#3A2A1E" strokeWidth={5} />
      <path d="M 1120 640 L 1040 720" stroke="#5A3A1E" strokeWidth={26} strokeLinecap="round" />
      <g transform={`translate(1060,660) rotate(${Math.sin(f * 0.12) * 6})`}><Hand p={[0, 0]} a={0} kind="hold" skin="#C98E62" shade="#985E40" s={3.4} />
        <g transform="translate(0,95)"><Mes s={2.3} full={0.12} /></g><HoldFingers p={[0, 0]} a={0} skin="#C98E62" shade="#985E40" s={3.4} /></g>
    </g>
    <KeyWord text="БІР ЖҰТЫМ СУ" at={wf('001', 'бір-ақ')} dur={90} y={200} size={80} stagger={0} /></>; }},
  // 002 камера кері шегінеді: шөлде созылған көш
  {s: '002', r: () => <Camera z={[1.5, 1.0]} focus={[960, 640]}><Betpaq t="noon" id="s2" horizon={600} heat={1}>
    <DKosh sp={0.5} near seed={2} />
  </Betpaq></Camera>},
  // 003 АҚЖОЛ месті анасына ұсынады; ерні кезерген
  {s: '003', r: () => <Camera z={[1.75, 1.8]} focus={[960, 600]}><Betpaq t="noon" id="s3" horizon={600} heat={0.6}>
    <Camel2 x={1700} y={800} s={0.5} facing={-1} load="felt" rope={false} />
    <Akzhol x={760} y={Y} s={SC} yaw={35} lookAt={1180} emo={[[0, 'tired'], [20, 'warm']]} A={{sh: [[0, 15], [20, 55]], el: [[0, 30], [20, 25]], hand: 'hold'}} item={<Mes r={0} full={0.15} />} />
    <Ana x={1180} y={Y} s={SC} yaw={-35} lookAt={760} emo="tired" />
  </Betpaq></Camera>},
  // 004 АНАСЫ ұлының бетін сипайды, месті кері итереді
  {s: '004', r: () => <Camera z={[1.85, 1.9]} focus={[980, 600]}><Betpaq t="noon" id="s3" horizon={600} heat={0.6}>
    <Camel2 x={1700} y={800} s={0.5} facing={-1} load="felt" rope={false} />
    <Akzhol x={820} y={Y} s={SC} yaw={35} lookAt={1140} pitch={0.1} emo={[[0, 'embarrassed'], [40, 'sad']]} A={{sh: [[0, 50], [40, 20]], el: [[0, 25], [40, 30]], hand: 'hold'}} item={<Mes full={0.15} />} />
    <Ana x={1140} y={Y} s={SC} yaw={-35} lookAt={820} pitch={0.12} emo={[[0, 'sad'], [30, 'warm']]} A={{sh: [[0, 15], [25, 70], [60, 70]], el: [[0, 20], [25, 60], [60, 40]], hand: 'open'}} B={{sh: [[0, 10], [40, 45]], el: [[0, 20], [40, 15]], hand: 'open'}} />
  </Betpaq></Camera>},
  // 005 КАРТА: Сырдариядан шығысқа көш сызығы, «БЕТПАҚДАЛА»
  {s: '005', r: () => <><HMap hi={['bet']} route={Math.min(0.55, F() / 180)} pins={['sygnak']} zoom={[1000, 560, 1.15]} /><KeyWord text="≈ 1459 ЖЫЛ" at={8} dur={90} y={170} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»; жыл — шамамен" /></>},
  // 006 карта жақындайды: шөлдің шекарасы
  {s: '006', r: () => <><HMap hi={['bet', 'syr', 'chu']} route={0.55} zoom={[1020, 520, 1.15 + Math.min(1, F() / 150) * 0.7]} /><KeyWord text="≈ 75 000 км²" at={wf('006', 'Ауданы')} dur={100} y={170} stagger={0} /><Stamp kind="дерек" src="ауданы — шамамен" /></>},
  // 007 сексеуіл, жусан, сор; жел құмды айдайды
  {s: '007', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 640]}><Betpaq t={F() < durS('007') * 0.5 ? 'noon' : 'dusk'} id="s7" horizon={580} heat={0.8}>
    <Saxaul x={700} y={900} s={1.1} /><Storm k={0.15} />
  </Betpaq></Camera><KeyWord text="«БЕТІ ЖОҚ ДАЛА»" at={10} dur={100} y={170} size={76} stagger={0} /><Stamp kind="аңыз" src="халық түсіндіруі" /></>},
  // 008 ЕСКЕ ТҮСІРУ (сепия): Әбілқайыр тақта, қолын сілтейді
  {s: '008', r: () => <Sepia id="sp8"><Camera z={[1.0, 1.1]} focus={[960, 560]}><Orda ab={{emo: 'stern', A: {sh: [[0, 28], [30, 95], [50, 70]], el: [[0, 38], [30, 5]], hand: 'open'}, lookAt: 400}} /></Camera></Sepia>},
  // 009 ӘБІЛҚАЙЫР: «Кетсін. Шөл оларды өзі жұтады.» — ащы күлкі
  {s: '009', r: () => <Sepia id="sp9"><Camera z={[2.3, 2.35]} focus={[960, 470]}><Orda guards={false} ab={{emo: [[0, 'stern'], [wf('009', 'Шөл'), 'sly']], yaw: -12, pitch: -0.08, A: {sh: 30, el: 40, hand: 'relax'}}} /></Camera></Sepia>},
  // 010 түйе тізерлеп құлайды; адамдар жүгін басқа түйеге ауыстырады
  {s: '010', r: () => { const f = F(); const k = Math.min(1, Math.max(0, (f - 30) / 40)); return <Camera z={[1.3, 1.35]} focus={[900, 680]}><Betpaq t="noon" id="s10" horizon={600} heat={0.8}>
    <Camel2 x={1400 + f * 0.8} y={830} s={0.5} walk={1} load="chest" rope={false} />
    <defs><clipPath id="cf10"><rect x={0} y={0} width={1920} height={884} /></clipPath></defs>
    <g clipPath="url(#cf10)"><g transform={`translate(0,${k * 170}) rotate(${k * -5},860,880)`}><Camel2 x={860} y={880} s={0.62} load="yurt" head={k * 50} rope={false} /></g></g>
    <ellipse cx={860} cy={884} rx={260} ry={18} fill="#B88648" opacity={0.5 * k} />
    <Folk i={3} kind="man" x={560} y={Y} s={SC} yaw={30} lookAt={860} emo={[[0, 'tired'], [40, 'shock']]} A={{sh: [[0, 10], [45, 60]], el: [[0, 20], [45, 40]], hand: 'open'}} />
    <Folk i={5} kind="woman" x={1180} y={Y} s={SC * 0.95} yaw={-30} lookAt={860} emo={[[0, 'tired'], [45, 'scared']]} A={{sh: [[0, 10], [45, 40]], el: [[0, 20], [45, 115]], ab: 20, hand: 'chest'}} />
  </Betpaq></Camera>; }},
  // 011 ЖӘНІБЕК атта, көштің бойымен шауып өтеді
  {s: '011', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><Betpaq t="noon" id="s11" horizon={600} heat={0.6}>
    <DKosh sp={0.4} seed={4} />
    <Ride who={Zhanibek} x={300 + F() * 7} y={1000} s={0.85} walk={1} name="zh11" p={{emo: 'determined', yaw: 60, A: {sh: [[0, 40], [20, 85]], el: [[0, 50], [20, 10]], hand: 'open'}}} />
  </Betpaq></Camera>},
  // 012 аптаптағы көш көкжиекке жылжиды
  {s: '012', r: () => <Camera z={[1.0, 1.08]} focus={[960, 600]}><Betpaq t="dusk" id="s12" horizon={640}>
    <Kosh sp={0.6} far mid={false} seed={1} />
    {Array.from({length: 8}).map((_, i) => <Camel2 key={i} x={200 + i * 200 + F() * 0.5} y={700 + (i % 2) * 8} s={0.16} walk={1} ph={i * 0.7} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} c="#6A4A30" />)}
  </Betpaq></Camera>},
  // 013 ЖОЛБАСШЫ көштің алдында, таяқпен
  {s: '013', r: () => <><Camera z={[1.3, 1.35]} focus={[900, 620]}><Betpaq t="day" id="s13" horizon={600}>
    <DKosh sp={0.5} seed={3} x0={-600} />
    <Zholbasshy x={500 + F() * 1.8} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={40} emo="calm" pitch={-0.05} A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} B={{sh: 5, el: 10, hand: 'relax'}} />
  </Betpaq></Camera><NameTag name="ЖОЛБАСШЫ" role="көштің жол көрсетушісі (жиынтық бейне)" at={wf('013', 'Жолбасшы') - 20} dur={130} /></>},
  // 014 КЕРЕЙ аттан түсіп, қартқа құрметпен қарайды
  {s: '014', r: () => <Camera z={[1.45, 1.5]} focus={[960, 620]}><Betpaq t="day" id="s13" horizon={600} heat={0.5}>
    <Horse x={1600} y={990} s={0.75} facing={-1} coat="#2A1E18" saddle="kz" bridle name="kh14" head={15} />
    <Kerey x={1200} y={Y} s={SC} yaw={-35} lookAt={700} pitch={0.05} emo="worried" A={{sh: 35, el: 100, ab: 15, hand: 'chest'}} />
    <Zholbasshy x={700} y={Y} s={SC} yaw={35} lookAt={1200} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
  </Betpaq></Camera>},
  // 015 ЖОЛБАСШЫ таяғымен күнді, сосын көкжиекті нұсқайды
  {s: '015', r: () => <Camera z={[1.6, 1.65]} focus={[820, 560]}><Betpaq t="day" id="s13" horizon={600} heat={0.5}>
    <Kerey x={1250} y={Y} s={SC} yaw={-35} lookAt={700} emo="think" />
    <Zholbasshy x={700} y={Y} s={SC} yaw={[[0, 35], [wf('015', 'түнде'), 20]]} lookAt={1250} pitch={[[0, -0.25], [wf('015', 'түнде'), 0]]} emo="calm"
      A={{sh: [[0, 140], [wf('015', 'түнде'), 80]], el: [[0, 5], [wf('015', 'түнде'), 5]], hand: 'point'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Betpaq></Camera>},
  // 016 АҚЖОЛ таңырқай қарайды
  {s: '016', r: () => <Camera z={[1.9, 1.95]} focus={[1100, 580]}><Betpaq t="day" id="s13" horizon={600}>
    <Zholbasshy x={700} y={Y} s={SC} yaw={35} lookAt={1150} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Akzhol x={1150} y={Y} s={SC} yaw={-35} lookAt={700} emo="surprised" A={{sh: [[0, 10], [25, 45]], el: [[0, 20], [25, 60]], hand: 'palmUp'}} head={[[0, 0], [40, -15], [70, 10]]} />
  </Betpaq></Camera>},
  // 017 ТҮН: Темірқазық; қарт қолымен бағыт көрсетеді
  {s: '017', r: () => { const hi = Math.min(1, Math.max(0, (F() - wf('017', 'Темірқазық')) / 20)); return <><Camera z={[1.0, 1.05]} focus={[960, 560]}><Betpaq t="night" id="s17" horizon={700} stars={hi}>
    <Akzhol x={760} y={Y} s={SC} yaw={30} pitch={-0.3} emo="surprised" />
    <Zholbasshy x={560} y={Y} s={SC} yaw={40} pitch={-0.3} emo="calm" A={{sh: [[0, 30], [20, 150]], el: [[0, 20], [20, 0]], hand: 'point'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Betpaq></Camera><KeyWord text="ТЕМІРҚАЗЫҚ" at={wf('017', 'Темірқазық')} dur={110} x={1380} y={300} size={70} stagger={0} /><Stamp kind="дерек" src="көшпелілер жұлдызбен бағдар алған" /></>; }},
  // 018 түнгі көш жұлдыз астында → күндіз керілген киіз көлеңкесі
  {s: '018', r: () => F() < durS('018') * 0.5
    ? <Camera z={[1.0, 1.05]} focus={[960, 600]}><Betpaq t="night" id="s18" horizon={640} stars={0.3}><DKosh sp={0.6} seed={5} /></Betpaq></Camera>
    : <Camera z={[1.25, 1.3]} focus={[960, 640]}><Betpaq t="noon" id="s18b" horizon={600} heat={1}>
      {[300, 960, 1600].map((x, j) => <g key={j}><path d={`M ${x - 230} 900 L ${x - 210} 760 M ${x + 230} 900 L ${x + 210} 760`} stroke="#5A3A1E" strokeWidth={8} /><AqKiiz x={x} y={760} w={520} /></g>)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = qp(i + 10); return <Folk key={i} i={q.i} kind={q.kind} x={180 + i * 240} y={Y - 40} s={SC * 0.8} pose={i % 2 ? 'sitX' : 'crouch'} yaw={i % 2 ? 20 : -20} emo="tired" />; })}
    </Betpaq></Camera>},
  // 019 АҚЖОЛ секіріп тұрып, көкжиекті нұсқайды: көл!
  {s: '019', r: () => <Camera z={[1.3, 1.35]} focus={[1000, 600]}><Betpaq t="noon" id="s19" horizon={600} heat={1} mirage={[1450, 612, 460]}>
    <Zholbasshy x={500} y={Y} s={SC} yaw={35} lookAt={900} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Akzhol x={900} y={Y - Math.max(0, Math.sin(F() * 0.25)) * 30 * (F() < 50 ? 1 : 0)} s={SC} yaw={35} emo="joy" A={{sh: 85, el: 5, hand: 'point'}} B={{sh: [[0, 20], [10, 130]], el: 20, hand: 'open'}} />
  </Betpaq></Camera>},
  // 020 ЖОЛБАСШЫ басын шайқайды; «көл» дірілдеп жоғалады
  {s: '020', r: () => <Camera z={[1.45, 1.5]} focus={[900, 580]}><Betpaq t="noon" id="s19" horizon={600} heat={1} mirage={[1450, 612, 460, Math.min(1, Math.max(0, (F() - wf('020', 'Сағым')) / 40))]}>
    <Zholbasshy x={560} y={Y} s={SC} yaw={30} lookAt={900} emo="calm" head={[[0, -14], [10, 14], [20, -14], [30, 14], [40, 0]]} A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Akzhol x={900} y={Y} s={SC} yaw={-30} lookAt={560} emo="surprised" />
  </Betpaq></Camera>},
  // 021 АҚЖОЛ көзін сығырайтып, әлі де қарайды
  {s: '021', r: () => <Camera z={[2.2, 2.25]} focus={[920, 520]}><Betpaq t="noon" id="s19" horizon={600} heat={1} mirage={[1450, 612, 460, 0.6]}>
    <Akzhol x={900} y={Y} s={SC} yaw={45} lookAt={1600} emo={{squint: 0.8, lid: 0.6, knit: 0.4, sm: -0.1}} A={{sh: 150, el: 140, hand: 'open'}} />
  </Betpaq></Camera>},
  // 022 қарт Ақжолдың иығына қол қояды
  {s: '022', r: () => <Camera z={[1.8, 1.85]} focus={[760, 580]}><Betpaq t="noon" id="s19" horizon={600} heat={0.8}>
    <Akzhol x={900} y={Y} s={SC} yaw={-25} lookAt={600} emo="think" />
    <Zholbasshy x={640} y={Y} s={SC} yaw={35} lookAt={900} emo="warm" A={{sh: [[0, 20], [25, 80]], el: [[0, 20], [25, 20]], hand: 'open'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Betpaq></Camera>},
  // 023 1-САБАҚ: Ақжол мен қарт көштің алдында қатар
  {s: '023', r: () => <Camera z={[1.25, 1.3]} focus={[960, 680]}><Betpaq t="day" id="s23" horizon={600}>
    <DKosh sp={0.5} seed={6} x0={-900} />
    <Zholbasshy x={600 + F() * 1.6} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={40} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Akzhol x={860 + F() * 1.6} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={40} emo="warm" phase={7} />
  </Betpaq></Camera>},
  // 024 Ақжол артына бұрылып, тағы бір қарап қояды
  {s: '024', r: () => <Camera z={[1.6, 1.65]} focus={[960, 600]}><Betpaq t="day" id="s24" horizon={600} mirage={[260, 612, 300]}>
    <Akzhol x={900 + F() * 1.3} y={Y} s={SC} pose="walk" walkSp={0.07} yaw={[[0, 40], [25, -45], [90, -45], [115, 40]]} emo={[[0, 'calm'], [30, 'think']]} />
  </Betpaq></Camera>},
  // 025 ЖӘНІБЕК атпен жақындайды
  {s: '025', r: () => <Camera z={[1.35, 1.4]} focus={[960, 620]}><Betpaq t="day" id="s23" horizon={600}>
    <Zholbasshy x={600} y={Y} s={SC} yaw={35} lookAt={1300} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Ride who={Zhanibek} x={Math.max(1300, 1900 - F() * 6)} y={1000} s={0.85} facing={-1} walk={F() < 100 ? 1 : 0} name="zh25" p={{emo: 'worried', yaw: -60}} />
  </Betpaq></Camera>},
  // 026 ЖОЛБАСШЫ аспанға қарайды; уайымды
  {s: '026', r: () => <Camera z={[2.0, 2.05]} focus={[700, 540]}><Betpaq t="day" id="s23" horizon={600}>
    <Zholbasshy x={680} y={Y} s={SC} yaw={30} pitch={[[0, 0], [30, -0.3]]} emo={[[0, 'calm'], [30, 'worried']]} A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
  </Betpaq></Camera>},
  // 027 Қарақұдық: тас қаланған шыңырау, науа, шығыр
  {s: '027', r: () => <><Camera z={[1.05, 1.12]} focus={[960, 620]}><WellSet id="s27">
    <Crowd n={10} x0={100} x1={600} y0={860} y1={960} s0={0.7} s1={0.95} yaw={40} lookAt={960} seed={2} walk={1} />
  </WellSet></Camera><KeyWord text="ҚАРАҚҰДЫҚ" at={wf('027', 'Қарақұдық')} dur={90} y={170} stagger={0} /><Stamp kind="дерек" src="далада шыңырау құдықтар болған" /></>},
  // 028 ірі план: қауға шыңыраудан баяу шығады — жартылай
  {s: '028', r: () => <Camera z={[2.2, 2.3]} focus={[980, 560]}><WellSet id="s28" rope={Math.min(1, F() / (durS('028') * 0.7))} bucket={0.5}>
    <Folk i={7} kind="man" x={1180} y={Y - 60} s={SC} yaw={-30} lookAt={980} emo="tired" A={{sh: [[0, 80], [20, 50], [40, 80], [60, 50], [80, 80]], el: [[0, 20], [20, 50], [40, 20], [60, 50], [80, 20]], hand: 'grip'}} B={{sh: [[0, 60], [20, 85], [40, 60], [60, 85], [80, 60]], el: 30, hand: 'grip'}} />
  </WellSet></Camera>},
  // 029 ҚАРАБАЙ: «Шегін!» — кеудесімен итереді
  {s: '029', r: () => <><Camera z={[1.55, 1.6]} focus={[960, 620]}><WellSet id="s29">
    <Zhanbai x={1260} y={Y} s={SC} yaw={-35} lookAt={760} lean={[[0, 0], [15, 6]]} emo="angry" />
    <Qarabai x={760 + Math.min(1, F() / 15) * 60} y={Y} s={SC} yaw={35} lookAt={1260} lean={[[0, 0], [15, -6]]} emo="rage" A={{sh: [[0, 10], [12, 60]], el: [[0, 20], [12, 10]], hand: 'point'}} />
  </WellSet></Camera><NameTag name="ҚАРАБАЙ" role="ауыл басы" at={10} dur={110} /></>},
  // 030 ЖАНБАЙ: қамшысын көтереді
  {s: '030', r: () => <><Camera z={[1.55, 1.6]} focus={[1060, 620]}><WellSet id="s29">
    <Qarabai x={800} y={Y} s={SC} yaw={35} lookAt={1260} emo="angry" />
    <Zhanbai x={1260} y={Y} s={SC} yaw={-35} lookAt={800} emo="rage" A={{sh: [[0, 15], [20, 150]], el: [[0, 20], [20, 30]], hand: 'hold'}} item={<Whip />} B={{sh: 30, el: 60, hand: 'open'}} />
  </WellSet></Camera><NameTag name="ЖАНБАЙ" role="ауыл басы" at={10} dur={110} align="right" /></>},
  // 031 екі топ қарсы-қарсы; қамшылар көтерілген
  {s: '031', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><WellSet id="s31">
    {[0, 1, 2, 3].map((i) => <Folk key={'a' + i} i={40 + i} kind="man" x={220 + i * 130} y={Y - (i % 2) * 40} s={SC * 0.9} yaw={35} lookAt={1300} emo="angry" A={{sh: 140 + i * 5, el: 25, hand: 'hold'}} item={<Whip />} />)}
    {[0, 1, 2, 3].map((i) => <Folk key={'b' + i} i={50 + i} kind="man" x={1300 + i * 130} y={Y - ((i + 1) % 2) * 40} s={SC * 0.9} yaw={-35} lookAt={600} emo="angry" A={{sh: 135 + i * 6, el: 25, hand: 'hold'}} item={<Whip />} />)}
    <Qarabai x={720} y={Y} s={SC} yaw={35} lookAt={1250} emo="rage" />
    <Zhanbai x={1220} y={Y} s={SC} yaw={-35} lookAt={720} emo="rage" A={{sh: 150, el: 30, hand: 'hold'}} item={<Whip />} />
  </WellSet></Camera>},
  // 032 АНАСЫ екі топтың ортасына шығады
  {s: '032', r: () => <Camera z={[1.4, 1.45]} focus={[960, 620]}><WellSet id="s31">
    <Qarabai x={640} y={Y} s={SC} yaw={35} lookAt={960} emo={[[0, 'rage'], [40, 'surprised']]} />
    <Zhanbai x={1300} y={Y} s={SC} yaw={-35} lookAt={960} emo={[[0, 'rage'], [40, 'surprised']]} A={{sh: [[0, 150], [50, 15]], el: [[0, 30], [50, 10]], hand: 'hold'}} item={<Whip />} />
    <Ana x={Math.min(960, 760 + F() * 6)} y={Y + 10} s={SC} yaw={[[0, 40], [30, 0]]} emo="angry" A={{sh: [[0, 20], [30, 95]], el: [[0, 20], [30, 10]], hand: 'open'}} B={{sh: [[0, 20], [30, 95]], el: [[0, 20], [30, 10]], hand: 'open'}} />
  </WellSet></Camera>},
  // 033 КЕРЕЙ атпен ортаға кіреді; бәрі жалт қарайды
  {s: '033', r: () => <Camera z={[1.2, 1.25]} focus={[960, 620]}><WellSet id="s33">
    <Qarabai x={560} y={Y} s={SC} yaw={[[0, 35], [15, -40]]} lookAt={1300} emo="surprised" />
    <Zhanbai x={1720} y={Y} s={SC} yaw={-35} lookAt={1300} emo="surprised" A={{sh: 150, el: 30, hand: 'hold'}} item={<Whip />} />
    <Ana x={900} y={Y + 10} s={SC} yaw={20} lookAt={1300} emo="surprised" />
    <Ride who={Kerey} x={Math.max(1180, 1900 - F() * 9)} y={1000} s={0.9} facing={-1} walk={F() < 70 ? 1 : 0} name="ke33" p={{emo: 'stern', yaw: -60, A: {sh: [[0, 40], [40, 110]], el: [[0, 50], [40, 10]], hand: 'open'}}} />
  </WellSet></Camera>},
  // 034 КЕРЕЙ аттан түседі; сабырлы, нық
  {s: '034', r: () => <Camera z={[1.6, 1.65]} focus={[1060, 600]}><WellSet id="s33">
    <Horse x={1620} y={990} s={0.8} facing={-1} coat="#2A1E18" saddle="kz" bridle name="ke34" head={15} />
    <Kerey x={1180} y={Y} s={SC} yaw={-20} lookAt={700} emo="stern" A={{sh: [[0, 20], [wf('034', 'Суды'), 60]], el: [[0, 20], [wf('034', 'Суды'), 30]], hand: 'palmUp'}} />
  </WellSet></Camera>},
  // 035 КЕРЕЙ саусағымен санайды; адамдар қамшыларын түсіреді
  {s: '035', r: () => { const w = [wf('035', 'балалар'), wf('035', 'қарттар'), wf('035', 'түйе'), wf('035', 'біз')]; return <Camera z={[1.25, 1.3]} focus={[960, 620]}><WellSet id="s35">
    {[0, 1, 2, 3].map((i) => <Folk key={'a' + i} i={40 + i} kind="man" x={200 + i * 130} y={Y - (i % 2) * 40} s={SC * 0.9} yaw={35} lookAt={1000} emo={[[0, 'angry'], [w[i], 'calm']]} A={{sh: [[0, 140], [w[i], 140], [w[i] + 15, 10]], el: 25, hand: 'hold'}} item={<Whip />} />)}
    {[0, 1, 2, 3].map((i) => <Folk key={'b' + i} i={50 + i} kind="man" x={1360 + i * 130} y={Y - ((i + 1) % 2) * 40} s={SC * 0.9} yaw={-35} lookAt={1000} emo={[[0, 'angry'], [w[i] + 8, 'calm']]} A={{sh: [[0, 140], [w[i] + 8, 140], [w[i] + 23, 10]], el: 25, hand: 'hold'}} item={<Whip />} />)}
    <Kerey x={1000} y={Y} s={SC} yaw={0} emo="stern" A={{sh: 70, el: [[0, 60], [w[1], 50], [w[2], 60], [w[3], 50]], hand: 'point'}} B={{sh: 40, el: 90, hand: 'open'}} />
  </WellSet></Camera>; }},
  // 036 ҚАРАБАЙ әлі де ашулы
  {s: '036', r: () => <Camera z={[2.0, 2.05]} focus={[760, 560]}><WellSet id="s33">
    <Qarabai x={760} y={Y} s={SC} yaw={30} lookAt={1300} emo="angry" A={{sh: 30, el: 70, hand: 'open'}} B={{sh: 20, el: 30, hand: 'fist'}} />
  </WellSet></Camera>},
  // 037 КЕРЕЙ Қарабайдың көзіне тік қарайды
  {s: '037', r: () => <Camera z={[1.7, 1.75]} focus={[960, 560]}><WellSet id="s33">
    <Qarabai x={760} y={Y} s={SC} yaw={30} lookAt={1160} emo={[[0, 'angry'], [wf('037', 'Адам'), 'ashamed']]} />
    <Kerey x={1160} y={Y} s={SC} yaw={-30} lookAt={760} emo="stern" A={{sh: [[0, 20], [wf('037', 'Адам'), 50]], el: 30, hand: 'palmUp'}} />
  </WellSet></Camera>},
  // 038 2-САБАҚ: аналар балаларына тостағанмен су береді
  {s: '038', r: () => <Camera z={[1.3, 1.35]} focus={[960, 640]}><WellSet id="s38">
    {[0, 1, 2].map((j) => <g key={j}>
      <Folk i={60 + j} kind="woman" x={420 + j * 520} y={Y} s={SC} yaw={35} lookAt={590 + j * 520} pitch={0.15} emo="warm" A={{sh: 55, el: 25, hand: 'hold'}} item={<Tostagan r={80} water={0.6} />} />
      <Folk i={70 + j} kind={j % 2 ? 'girl' : 'boy'} x={600 + j * 520} y={Y} s={SC * 0.95} yaw={-35} lookAt={420 + j * 520} pitch={-0.1} emo="tired" />
    </g>)}
  </WellSet></Camera>},
  // 039 Ақжолға жарты тостаған ғана су тиді
  {s: '039', r: () => <Camera z={[1.9, 1.95]} focus={[900, 580]}><WellSet id="s39">
    <Folk i={81} kind="man" x={1200} y={Y} s={SC} yaw={-35} lookAt={900} emo="tired" A={{sh: [[0, 55], [50, 15]], el: 25, hand: F() < 50 ? 'hold' : 'relax'}} item={F() < 50 ? <Tostagan r={80} water={0.25} /> : undefined} />
    <Akzhol x={900} y={Y} s={SC} yaw={35} lookAt={1200} pitch={0.15} emo="tired" A={{sh: [[0, 15], [50, 50]], el: [[0, 20], [50, 40]], hand: F() < 50 ? 'open' : 'hold'}} item={F() >= 50 ? <Tostagan r={90} water={0.25} /> : undefined} />
  </WellSet></Camera>},
  // 040 ӘЖЕ түйенің көлеңкесінде; қолы дірілдейді
  {s: '040', r: () => <Camera z={[1.45, 1.5]} focus={[1000, 740]}><Betpaq t="noon" id="s40" horizon={600} heat={0.6}>
    <Camel2 x={500} y={880} s={0.62} load="felt" rope={false} />
    <Azhe x={760} y={Y + 10} s={SC} pose="sitX" yaw={20} lookAt={1300} emo="pleading" A={{sh: 55 + Math.sin(F() * 0.9) * 3, el: 20, hand: 'palmUp'}} />
    <Akzhol x={1350} y={Y} s={SC} yaw={-30} lookAt={760} emo="tired" A={{sh: 50, el: 40, hand: 'hold'}} item={<Tostagan r={90} water={0.25} />} />
  </Betpaq></Camera>},
  // 041 Ақжолдың ірі планы: жұтынады; ойланады
  {s: '041', r: () => <Camera z={[2.5, 2.55]} focus={[1340, 500]}><Betpaq t="noon" id="s40" horizon={600}>
    <Akzhol x={1350} y={Y} s={SC} yaw={-30} lookAt={760} pitch={[[0, 0.3], [wf('041', 'Сосын'), 0]]} head={[[0, 15], [wf('041', 'Сосын'), -10]]} emo={[[0, 'think'], [wf('041', 'Сосын'), 'sad']]} A={{sh: 50, el: 40, hand: 'hold'}} item={<Tostagan r={90} water={0.25} />} />
  </Betpaq></Camera>},
  // 042 АҚЖОЛ тізерлеп, тостағанды әженің аузына тосады
  {s: '042', r: () => <Camera z={[1.7, 1.75]} focus={[880, 740]}><Betpaq t="noon" id="s40" horizon={600}>
    <Camel2 x={500} y={880} s={0.62} load="felt" rope={false} />
    <Azhe x={760} y={Y + 10} s={SC} pose="sitX" yaw={25} lookAt={1000} emo="pleading" />
    <Akzhol x={1000} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={760} emo="warm" A={{sh: 70, el: 30, hand: 'hold'}} item={<Tostagan r={100} water={0.25} />} />
  </Betpaq></Camera>},
  // 043 ӘЖЕ су ішіп, Ақжолдың басынан сипайды; көзінде жас
  {s: '043', r: () => <Camera z={[1.9, 1.95]} focus={[880, 760]}><Betpaq t="noon" id="s40" horizon={600}>
    <Camel2 x={500} y={880} s={0.62} load="felt" rope={false} />
    <Azhe x={760} y={Y + 10} s={SC} pose="sitX" yaw={25} lookAt={1000} pitch={0.1} emo="moved" A={{sh: [[0, 40], [30, 95]], el: [[0, 40], [30, 30]], hand: 'open'}} />
    <Akzhol x={1000} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={760} pitch={0.15} emo="moved" A={{sh: 30, el: 30, hand: 'hold'}} item={<Tostagan r={60} water={0} />} />
  </Betpaq></Camera>},
  // 044 Жанбай тостағанын Қарабайдың немересіне береді; Қарабай таңырқайды
  {s: '044', r: () => <Camera z={[1.5, 1.55]} focus={[960, 640]}><WellSet id="s44">
    <Qarabai x={1450} y={Y} s={SC} yaw={-30} lookAt={900} emo={[[0, 'stern'], [wf('044', 'тостағанын'), 'surprised']]} />
    <Nemere x={1150} y={Y} s={SC} yaw={-30} lookAt={800} pitch={-0.15} emo={[[0, 'sad'], [wf('044', 'ұсынды'), 'joy']]} A={{sh: [[0, 10], [wf('044', 'ұсынды'), 60]], el: 30, hand: 'open'}} />
    <Zhanbai x={820} y={Y} s={SC} yaw={30} lookAt={1150} pitch={0.15} emo="warm" A={{sh: [[0, 20], [wf('044', 'тостағанын'), 60]], el: 30, hand: 'hold'}} item={<Tostagan r={90} water={0.5} />} />
  </WellSet></Camera>},
  // 045 ҚАРАБАЙ: «Жанбай... кешір» — иығынан құшақтайды
  {s: '045', r: () => <Camera z={[1.8, 1.85]} focus={[960, 560]}><WellSet id="s44">
    <Zhanbai x={860} y={Y} s={SC} yaw={30} lookAt={1060} emo={[[0, 'surprised'], [60, 'warm']]} />
    <Qarabai x={Math.max(1060, 1200 - F() * 3)} y={Y} s={SC} yaw={-30} lookAt={860} pitch={0.08} emo={[[0, 'ashamed'], [wf('045', 'Шөл'), 'sad']]} A={{sh: [[0, 20], [40, 78]], el: [[0, 20], [40, 12]], hand: 'open'}} />
  </WellSet></Camera>},
  // 046 3-САБАҚ: құдық басында екі ауыл бірге отыр; тостаған қолдан қолға
  {s: '046', r: () => { const f = F(); const k = Math.floor(f / 45) % 4; return <Camera z={[1.25, 1.3]} focus={[960, 680]}><WellSet id="s46">
    {[0, 1, 2, 3, 4].map((i) => { const q = qp(i + 20); const give = i === k; return <Folk key={i} i={q.i} kind={q.kind} x={360 + i * 300} y={Y - (i % 2) * 30} s={SC * 0.85} pose="sitX" yaw={i < 2 ? 30 : -30} lookAt={360 + (i + 1) * 300}
      emo="warm" A={{sh: give ? 60 : 15, el: 30, hand: give ? 'hold' : 'relax'}} item={give ? <Tostagan r={90} water={0.4} /> : undefined} />; })}
    <Qarabai x={520} y={Y + 40} s={SC} pose="sitX" yaw={30} emo="smile" /><Zhanbai x={1440} y={Y + 40} s={SC} pose="sitX" yaw={-30} emo="smile" />
  </WellSet></Camera>; }},
  // 047 ЖОЛБАСШЫ оңтүстікке қарайды; көкжиекте сарғыш бұлт
  {s: '047', r: () => <Camera z={[1.5, 1.55]} focus={[960, 560]}><Betpaq t="day" id="s47" horizon={600}>
    <Storm k={0} wall={0.38} />
    <Zholbasshy x={700} y={Y} s={SC} yaw={45} lookAt={1600} pitch={-0.05} emo="worried" A={{sh: [[0, 25], [wf('047', 'Жел'), 85]], el: 10, hand: 'point'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Betpaq></Camera>},
];
