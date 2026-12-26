// 0. Ілмек + 1. Аманат (1522) + 2. Шашыраған ел (1523–1533): 001–025, E01–E05
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Hand} from '../lib/p2/person';
import {F, D, wf} from './h';
import {GAIT_V} from '../lib/s2/horse';
import {Akzhol85, Syrym49, Toleu74, Esen21, Ulzhan20, Tahir, HaqBoy, Haq30, ShaykhMamay, NogaiW, Warrior, Elder, Folk,
  Stage3, Back3, scatter, cam, P3d, H3d, R3d, Y3d, T3d, Any3d, Hearth3d, Trace3d, Kurgan3d, Bush3d, Air, Sepia, Dolly, Cradle, aul3, herd3, sm, Light20, Cam3, O3, T20, Grass,
  army3, AerialField, TopYurt, TopHerd, Shaft3d, Bed, Lamp, Map20, YurtIn20, Throne, Kitab20, Banner, Whip, Dagger, Spade, Staff, Tu20} from './common21';

const kk = () => F() / D();
export const Sc: React.FC<{c: Cam3; objs: O3[]; t?: T20; g?: Grass; mount?: 'snow' | 'blue' | 'none'; sun?: [number, number] | false; haze?: number; id?: string; rays?: number; vig?: number}> = ({c, objs, t = 'gold', g = 'gold', mount = 'blue', sun, haze = 0.25, id = 'sc', rays = 0, vig = 0.45}) =>
  <><Back3 cam={c} id={id + 'b'} t={t} g={g} mount={mount} sun={sun} rays={rays} /><Stage3 cam={c} objs={objs} /><Light20 id={id + 'l'} t={t} sun={sun === false ? [960, 200] : sun ?? [1500 - c.ang * 19, 260]} haze={haze} vig={vig} /></>;
// Хайдардың жазбасы (Тарих-и Рашиди, ≈1540-жж., парсыша; мазмұны: «Дешті Қыпшақта қазақтан із қалмады»)
export const HAIDAR_PAGES = {r: [['بسم الله الرحمن الرحیم', true], ['ذکر قزاقان', true], ['در آن سال عبدالرشید خان', false], ['بر قزاق لشکر کشید', false], ['و در دشت قبچاق', false], ['از قزاق اثری نماند', true], ['والله اعلم', false]] as [string, boolean][],
  l: [['قزاقان پیش از این', false], ['بسیار بودند', false], ['و خانی چون قاسم خان', false], ['در دشت نبوده است', false], ['اکنون پراکنده شدند', false], ['تمام شد', true]] as [string, boolean][]};
const Bk = (w: number, z: [number, number] = [1.0, 1.25]) => <Camera z={z} focus={[960, 560]}><rect width={1920} height={1080} fill="#2A1A10" /><rect width={1920} height={1080} fill="#6A4A2A" opacity={0.3} />
  <Kitab20 x={960} y={600} s={2.6} write={w} pages={HAIDAR_PAGES} /></Camera>;
// бос жұрт: киіз үйлердің орны, сөнген ошақтар, із
const emptyCamp = (): O3[] => [...scatter(260, 2600, 11), Trace3d(-600, 600, 260), Trace3d(300, 900, 240), Trace3d(1000, 300, 220), Trace3d(-200, 1700, 260), Trace3d(900, 1600, 240),
  Hearth3d(-600, 600), Hearth3d(300, 900), Hearth3d(1000, 300), Hearth3d(-200, 1700), Bush3d(-1400, 400), Bush3d(1500, 1200, '#7A7A4A')];
const NOGAI_CAMP = (): O3[] => [...aul3(0, 2600, 9, 1500, 7, {smoke: true, nogai: true}), Y3d(0, 3200, 2.2, {orda: true, felt: '#D8CCB0', band: '#5A2A1A', flag: '#7A3A24', smoke: true}), ...herd3(-1800, 1400, 8, 500, 4)];
// Хақназарды ақ киізге көтеру алдындағы әскер, жорық т.б. үшін ортақ әскер
export const kzArmy = (f: number, Z = 2400, rows = 6, cols = 14, seed = 2, gait: 0 | 1 | 2 = 0) => army3({X: 0, Z, rows, cols, dx: 300, dz: 420, hd: 110, gait, f, flagEvery: 22, seed});

export const shotsA: ShotDef[] = [
  // 001 кітап: қамыс қалам «із қалмады» деп жазып жатыр
  {s: '001', r: () => <>{Bk(sm(F() / (D() * 0.9)))}<Light20 id="l1" t="night" sun={[1500, 300]} vig={0.6} grain /><KeyWord text="«ОДАН ІЗ ҚАЛМАДЫ»" at={wf('001', 'одан')} dur={110} size={84} y={180} /></> },
  // 002 төбеден: кең дала, шашыраған ауылдар (бес ғасыр бұрын)
  {s: '002', r: () => { const k = kk(); return <><Air k={k} x={[-400, 300]} y={[100, -100]} rot={[-12, 6]} z={[0.95, 1.3]}><AerialField id="a2" g="gold" river="M -3000 700 Q -1200 300 0 600 Q 1300 900 3000 500" />
    {[[-800, -300], [-700, -200], [-900, -180], [600, 200], [720, 260], [650, 330], [200, -600], [300, -560], [-300, 900], [1500, -400], [1600, -320]].map(([x, y], i) => <TopYurt key={i} x={x * 0.6} y={y * 0.6} r={70 + (i % 3) * 14} smoke={i % 3 === 0} band={['#B8302A', '#2A6A8A', '#3A6A3A'][i % 3]} />)}
    <TopHerd x={-100} y={60} n={26} R={160} seed={3} /><TopHerd x={-700} y={260} n={16} R={120} seed={9} /></Air><Light20 id="l2" t="gold" sun={[1600, 200]} haze={0.1} vig={0.5} /></>; } },
  // 003 Хақназар хан атта, таң; камера төменнен айналады; артында әскер
  {s: '003', r: () => { const k = kk(); const c = cam(k, {ang: [-38, 22], dist: [1300, 1100], h: [120, 160], cz: 0}); return <Sc id="s3" t="dawn" mount="snow" sun={[420, 420]} rays={0.7} c={c} objs={[...scatter(220, 2600, 3),
    R3d(Haq30, 0, 0, 150, 'stand', {coat: '#E4E0D8', dapple: true, blaze: 'blaze', tack: {blanket: '#1E4A6A', orn: '#E2B84A'}}, {emo: 'determined', A: {sh: 46, el: 62, hand: 'grip'}}, 1, 'haq'),
    T3d(-420, 300, 1.4, '#2A7AB8', 700), ...kzArmy(F(), 3000, 4, 12, 2), ...kzArmy(F(), 4400, 4, 16, 3)]} />; } },
  // 004 бос жұрт; Есен жүгіріп келеді; камера төмендей айналады
  {s: '004', r: () => { const k = kk(); const c = cam(k, {ang: [25, -10], dist: [1700, 1300], h: [700, 300], cz: 700}); const z = 100 + 1400 * (1 - k);
    return <><Sc id="s4" t="dawn" mount="blue" sun={[420, 440]} c={c} objs={[...emptyCamp(), P3d(Esen21, -100, z, 180, {pose: k < 0.85 ? 'run' : 'stand', emo: 'worried', A: k > 0.85 ? {sh: 60, el: 20, hand: 'point'} : undefined}), P3d(Syrym49, 350, 150, 200, {emo: 'stern'})]} />
      <NameTag name="ЕСЕН" role="Сырымның ұлы, 21 жаста" at={30} /></>; } },
  // E01 Есен: «Ойпырмай!» — жақын, бос ошаққа қарап
  {s: 'E01', r: () => { const k = kk(); const c = cam(k, {ang: [-20, -8], dist: [620, 560], h: 260, cx: -100, cz: 100}); return <Sc id="e1" t="dawn" mount="blue" sun={[420, 440]} c={c} objs={[...emptyCamp(), P3d(Esen21, -100, 100, 200, {emo: 'shock', B: {sh: 30, el: 100, hand: 'open'}})]} />; } },
  // 005 Сырым бос жұртқа қарайды (бүйірден, жақын), артта бос дала
  {s: '005', r: () => { const k = kk(); const c = cam(k, {ang: [-50, -30], dist: [700, 640], h: 280, cx: 350, cz: 150}); return <><Sc id="s5" t="dawn" mount="blue" sun={[420, 440]} c={c} objs={[...emptyCamp(), P3d(Syrym49, 350, 150, 230, {emo: 'stern', A: {sh: 12, el: 20, hand: 'relax'}}), P3d(Esen21, -100, 300, 160, {emo: 'worried'})]} />
    <NameTag name="СЫРЫМ" role="жүзбасы, 49 жаста" at={8} /></>; } },
  // 006 1522: бос тақ; екі жаққа тартылған тулар
  {s: '006', r: () => { const k = kk(); return <><Dolly k={k} dx={120} z={[1.0, 1.12]} fy={620} back={<YurtIn20 id="i6" orda chest={false} />} mid={<g><Throne x={960} y={820} s={1.1} />
    {[[520, '#B8302A', -1], [700, '#2A6A4A', -1], [1220, '#2A7AB8', 1], [1400, '#6A2A6A', 1]].map(([x, c, d], i) => <g key={i} transform={`rotate(${(d as number) * (4 + 10 * sm(k * 1.4 - i * 0.1))},${x},900)`}><Banner x={x as number} y={900} h={560} c={c as string} s={0.8} /></g>)}
    {[[330, 1], [1590, -1]].map(([x, d], i) => <Elder key={i} i={i + 3} x={x} y={1000} s={1.05} yaw={(d as number) * 35} emo="worried" />)}</g>} /><Light20 id="l6" t="gold" sun={[960, 300]} vig={0.6} /></>; } },
  // 007 Ақжол төсекте; Есен тізе бүгіп отыр (шырақ)
  {s: '007', r: () => { const k = kk(); return <><Dolly k={k} dx={140} z={[1.02, 1.12]} fy={720} back={<YurtIn20 id="i7" night chest />}
    mid={<g><Bed x={900} y={900} s={1.1}><g transform="translate(-300,-58)"><Akzhol85 x={0} y={0} s={0.95} pose="sitX" lean={-14} yaw={40} emo="tired" A={{sh: [[0, 10], [40, 40]], el: 50, hand: 'open'}} blink /></g></Bed>
      <Esen21 x={1260} y={960} s={1.08} pose="kneel" yaw={-50} emo="sad" /><Lamp x={600} y={930} s={1} id="lp7" /></g>} /><Light20 id="l7" t="night" sun={[600, 800]} vig={0.65} />
    <NameTag name="АҚЖОЛ" role="85 жаста" at={10} /></>; } },
  // 008 ІРІ ПЛАН: Ақжолдың әжімді қолы Есеннің қолын ұстайды
  {s: '008', r: () => { const k = kk(); return <><Camera z={[1.5, 1.75]} focus={[930, 760]} focus2={[960, 790]}><YurtIn20 id="i8" night chest={false}>
    <Bed x={900} y={980} s={1.1}><g transform="translate(-300,-58)"><Akzhol85 x={0} y={0} s={0.95} pose="sitX" lean={-8} yaw={60} emo="warm" A={{sh: 72, el: 8, hand: 'hold'}} /></g></Bed>
    <Esen21 x={1290} y={1040} s={1.08} pose="kneel" yaw={-55} emo="moved" A={{sh: 66, el: 14, hand: 'palmUp'}} /><Lamp x={1500} y={1010} s={1} id="lp8" /></YurtIn20></Camera>
    <Light20 id="l8" t="night" sun={[1300, 700]} vig={0.7} /></>; } },
  // 009 Есен: белінде атасы табыстаған қанжар
  {s: '009', r: () => { const k = kk(); return <><Dolly k={k} dx={80} z={[1.3, 1.4]} fy={600} back={<YurtIn20 id="i9" night chest={false} />}
    mid={<g><Esen21 x={980} y={1020} s={1.25} pose="kneel" yaw={-30} emo="think" A={{sh: 8, el: 60, hand: 'hold'}} item={<g transform="translate(0,10) rotate(10)"><Dagger sheath s={1.3} /></g>} /><Lamp x={520} y={980} s={1.1} id="lp9" /></g>} /><Light20 id="l9" t="night" sun={[520, 800]} vig={0.6} /></>; } },
  // 010 Ақжол шыраққа нұсқайды
  {s: '010', r: () => { const k = kk(); return <><Dolly k={k} dx={-120} z={[1.25, 1.4]} fy={760} back={<YurtIn20 id="i10" night chest />}
    mid={<g><Bed x={900} y={900} s={1.1}><g transform="translate(-300,-58)"><Akzhol85 x={0} y={0} s={0.95} pose="sitX" lean={-10} yaw={50} emo="warm" A={{sh: [[0, 20], [20, 80]], el: 10, hand: 'point'}} /></g></Bed><Lamp x={1120} y={930} s={1.2} id="lp10" /></g>} /><Light20 id="l10" t="night" sun={[1120, 800]} vig={0.65} /></>; } },
  // 011 сепия: бос төсек, ақ киіз, шырақ сөнеді; Есен басын иіп тұр
  {s: '011', r: () => { const k = kk(); return <Sepia id="sp11" k={0.85}><Camera z={[1.05, 1.0]} focus={[960, 600]}><YurtIn20 id="i11" night chest>
    <Bed x={900} y={900} s={1.1} empty /><path d="M 520 840 Q 900 800 1300 840 L 1300 870 Q 900 840 520 870 Z" fill="#FBF7EE" opacity={0.9} />
    <Esen21 x={1400} y={980} s={1.0} yaw={-40} pitch={0.14} emo="sad" item={undefined} /><Lamp x={700} y={930} s={1} k={1 - sm((k - 0.6) * 4)} id="lp11" /></YurtIn20></Camera></Sepia>; } },
  // 012 шырақ қайта жанады; Есен оны қолына алады (1-сабақ)
  {s: '012', r: () => { const k = kk(); return <><Camera z={[1.3, 1.5]} focus={[960, 600]}><YurtIn20 id="i12" night chest={false}>
    <Esen21 x={1000} y={1060} s={1.2} yaw={-15} emo="determined" A={{sh: 70, el: 90, hand: 'palmUp'}} item={<g transform="translate(0,-10)"><Lamp x={0} y={0} s={0.5} k={sm(k * 4)} id="lp12" /></g>} /></YurtIn20></Camera><Light20 id="l12" t="night" sun={[1000, 600]} vig={0.6} /></>; } },
  // 013 1523: Тахир хан ордада, тақта; жасауылдар
  {s: '013', r: () => { const k = kk(); return <><Dolly k={k} dx={200} z={[1.0, 1.15]} fy={600} back={<YurtIn20 id="i13" orda chest={false} />}
    mid={<g><Throne x={960} y={860} s={1.0} /><Tahir x={960} y={860} s={1.02} pose="sitThrone" yaw={0} emo="stern" A={{sh: 20, el: 60, hand: 'grip'}} item={<Whip />} />
      {[300, 520, 1400, 1620].map((x, i) => <Warrior key={i} i={i + 2} x={x} y={1010} s={1.1} yaw={i < 2 ? 40 : -40} emo="stern" B={{sh: 10, el: 30, hand: 'grip'}} itemB={<Staff r={-4} />} />)}</g>} /><Light20 id="l13" t="gold" sun={[960, 200]} vig={0.6} />
    <NameTag name="ТАХИР ХАН" role="хан, 1523–1533" at={wf('013', 'Тахир')} /><KeyWord text="ДЕРЕК" at={wf('013', 'Деректер')} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 014 Тахир хан қамшысын сілтейді (төменнен)
  {s: '014', r: () => { const k = kk(); const sw = wf('014', 'малын'); return <><Camera z={[1.25, 1.4]} focus={[960, 520]} shake={[sw + 4]} shakeAmp={8}><YurtIn20 id="i14" orda chest={false}>
    <Tahir x={960} y={1060} s={1.3} yaw={-10} emo={[[0, 'angry'], [sw, 'rage']]} A={{sh: [[0, 40], [sw - 8, 150], [sw + 4, 30]], el: [[0, 70], [sw - 8, 40], [sw + 4, 10]], hand: 'grip'}} item={<Whip />} />
    {[420, 1500].map((x, i) => <Warrior key={i} i={i + 6} x={x} y={1060} s={1.2} yaw={i ? -50 : 50} emo="stern" />)}</YurtIn20></Camera><Light20 id="l14" t="gold" sun={[960, 200]} vig={0.65} /></>; } },
  // E02 Тахир: «Һы!» — жақын, ашулы
  {s: 'E02', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 620]}><YurtIn20 id="ie2" orda chest={false}><Tahir x={960} y={1100} s={1.3} yaw={-25} emo="rage" /></YurtIn20></Camera><Light20 id="le2" t="gold" sun={[600, 200]} vig={0.7} /></> },
  // 015 Сырым тізе бүгіп, батыл сөйлейді; Тахир үстінен қарайды
  {s: '015', r: () => { const k = kk(); return <><Dolly k={k} dx={160} z={[1.05, 1.15]} fy={700} back={<YurtIn20 id="i15" orda chest={false} />}
    mid={<g><Syrym49 x={700} y={1010} s={1.15} pose="kneel" yaw={50} emo="determined" A={{sh: [[0, 20], [30, 60], [70, 40]], el: 30, hand: 'open'}} /><Tahir x={1300} y={1010} s={1.2} yaw={-40} emo="suspicious" A={{sh: 10, el: 40, hand: 'grip'}} item={<Whip />} /></g>} /><Light20 id="l15" t="gold" sun={[960, 200]} vig={0.6} /></>; } },
  // E03 Сырым: «Аһ...»
  {s: 'E03', r: () => <><Camera z={[1.8, 1.9]} focus={[720, 800]}><YurtIn20 id="ie3" orda chest={false}><Syrym49 x={700} y={1100} s={1.2} pose="kneel" yaw={40} pitch={0.10} emo="sad" /></YurtIn20></Camera><Light20 id="le3" t="gold" sun={[960, 200]} vig={0.65} /></> },
  // 016 Тахир теріс бұрылады
  {s: '016', r: () => { const k = kk(); return <><Camera z={[1.3, 1.45]} focus={[1100, 520]}><YurtIn20 id="i16" orda chest={false}>
    <Syrym49 x={640} y={1060} s={1.15} pose="kneel" yaw={50} emo="stern" /><Tahir x={1250} y={1060} s={1.25} yaw={[[0, -40], [D() * 0.55, -40], [D() * 0.75, 70]]} emo="rage" A={{sh: [[0, 60], [D() * 0.4, 70], [D() * 0.6, 20]], el: 40, hand: 'point'}} /></YurtIn20></Camera><Light20 id="l16" t="gold" sun={[960, 200]} vig={0.6} /></>; } },
  // 017 1525: карта — ноғай жорығы, ауылдар шашырайды
  {s: '017', r: () => { const k = kk(); return <><Map20 zoom={[700, 420, 1.0]} zoom2={[760, 460, 1.25]} zk={k} pins={['saray', 'nogai', 'turk', 'sauran', 'ulytau', 'chu']} hi={['nogai']} khan={1} khanGrow={1 - 0.35 * sm(k * 1.5)}
    routes={[{pts: [[48.2, 53.5], [48.4, 57.5], [48.0, 61.5], [47.4, 65.0]], c: '#7A3A24', prog: sm(k * 1.6), w: 12}, {pts: [[47.4, 65.5], [45.0, 67.0], [44.0, 68.0]], c: '#5A5A5A', prog: sm(k * 2 - 0.6), w: 5}, {pts: [[47.0, 66.0], [46.0, 71.0], [44.5, 74.0]], c: '#5A5A5A', prog: sm(k * 2 - 0.7), w: 5}]} tag="1525: ноғай жорығы" />
    <KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 018 Ұлжан бесікті тербетіп отыр
  {s: '018', r: () => { const k = kk(); return <><Dolly k={k} dx={140} z={[1.05, 1.15]} fy={760} back={<YurtIn20 id="i18" chest lamp={[1500, 760]} />}
    mid={<g><Cradle x={900} y={980} s={1.2} rock={1} /><Ulzhan20 x={600} y={1000} s={1.1} pose="sitX" yaw={40} emo="worried" A={{sh: [[0, 50], [20, 60], [40, 50], [60, 60], [80, 50], [100, 60], [120, 50], [140, 60]], el: 30, hand: 'open'}} /><Esen21 x={1300} y={1000} s={1.12} yaw={-40} emo="think" /></g>} />
    <Light20 id="l18" t="gold" sun={[1500, 500]} vig={0.55} /><NameTag name="ҰЛЖАН" role="Есеннің әйелі" at={8} /></>; } },
  // E04 Ұлжан: «Ох...»
  {s: 'E04', r: () => <><Camera z={[1.7, 1.8]} focus={[700, 820]}><YurtIn20 id="ie4" chest={false}><Ulzhan20 x={600} y={1080} s={1.1} pose="sitX" yaw={30} pitch={0.08} emo="worried" B={{sh: 40, el: 120, hand: 'chest'}} /><Cradle x={950} y={1060} s={1.2} rock={1} /></YurtIn20></Camera><Light20 id="le4" t="gold" sun={[1500, 500]} vig={0.6} /></> },
  // 019 Есен бесікке еңкейеді
  {s: '019', r: () => { const k = kk(); return <><Dolly k={k} dx={-120} z={[1.2, 1.3]} fy={760} back={<YurtIn20 id="i19" chest={false} lamp={[400, 760]} />}
    mid={<g><Cradle x={900} y={1000} s={1.2} rock={0.4} smile={1} /><Esen21 x={1180} y={1030} s={1.15} yaw={-50} hinge={sm(k * 3) * 30} emo="determined" A={{sh: [[0, 10], [30, 40]], el: 40, hand: 'open'}} /><Ulzhan20 x={560} y={1030} s={1.1} pose="sitX" yaw={40} emo="moved" /></g>} /><Light20 id="l19" t="gold" sun={[400, 500]} vig={0.55} /></>; } },
  // 020 Төлеу күрегіне сүйеніп, қасарысып тұр (кәріз құдықтары, айналу)
  {s: '020', r: () => { const k = kk(); const c = cam(k, {ang: [30, -15], dist: [900, 760], h: 300, cx: 0, cz: 200}); return <><Sc id="s20" t="day" mount="snow" c={c} objs={[...scatter(200, 2400, 21), Shaft3d(-500, 500), Shaft3d(200, 1100), Shaft3d(800, 1800), Shaft3d(1300, 2600), ...aul3(-1800, 3000, 5, 900, 3, {smoke: true}),
    P3d(Toleu74, 0, 200, 190, {emo: 'stern', A: {sh: [[0, 10], [40, 70], [70, 50]], el: 20, hand: 'point'}, B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />
    <NameTag name="ТӨЛЕУ" role="кәрізші, 74 жаста" at={8} /></>; } },
  // E05 Төлеу: «Хе-хе!»
  {s: 'E05', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 0], dist: 500, h: 260, cx: 0, cz: 200}); return <Sc id="e5" t="day" mount="snow" c={c} objs={[...scatter(120, 2000, 21), Shaft3d(-500, 500), P3d(Toleu74, 0, 200, 175, {emo: 'laugh', B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />; } },
  // 021 ноғай ордасы: жас Хақназар садақ тартады, Шейх-Мамай қарап тұр (айналу)
  {s: '021', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 30], dist: [1500, 1300], h: 340, cz: 300}); return <><Sc id="s21" t="gold" mount="blue" c={c} objs={[...scatter(220, 2800, 5), ...NOGAI_CAMP(),
    R3d(HaqBoy, -200, 300, 100, 'walk', {coat: '#A0522D', points: 'self', tack: {blanket: '#5A2A1A'}}, {emo: 'determined'}, 0.8, 'hb'), P3d(ShaykhMamay, 500, 500, 210, {emo: 'proud', A: {sh: 30, el: 60, hand: 'open'}}),
    P3d(NogaiW as any, 900, 800, 220, {i: 1, emo: 'calm'} as any), P3d(NogaiW as any, -900, 900, 140, {i: 2, emo: 'calm'} as any)]} />
    <NameTag name="ХАҚНАЗАР" role="Қасым ханның ұлы (бала кезі)" at={wf('021', 'Хақназар')} /><NameTag name="ШЕЙХ-МАМАЙ" role="ноғай билеушісі" at={wf('021', 'Шейх')} align="right" /></>; } },
  // 022 1533: Тахир жалғыз атпен тауға кетеді — камера көтеріліп алыстайды
  {s: '022', r: () => { const k = kk(); const z = 400 + F() * GAIT_V.walk * 0.9 * 0.5; const c = cam(k, {ang: [10, -5], dist: [900, 2200], h: [200, 1300], cz: [0, 600]}); return <Sc id="s22" t="dusk" mount="snow" sun={[1450, 430]} rays={0.5} c={c} objs={[...scatter(260, 3000, 7, 'dusk'),
    R3d(Tahir, 0, z, 0, 'walk', {coat: '#221A16', tack: {blanket: '#5A1218'}}, {emo: 'sad'}, 0.95, 'th')]} g="dusk" />; } },
  // 023 қас қарайған дала: Есен қарап тұр, Сырым от жағып отыр
  {s: '023', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 15], dist: [1000, 850], h: 260, cz: 100}); return <Sc id="s23" t="dusk" mount="snow" sun={[1450, 450]} g="dusk" c={c} objs={[...scatter(200, 2400, 9, 'dusk'), Hearth3d(150, 150, 1, true),
    P3d(Esen21, -250, 0, 150, {emo: 'worried', A: {sh: 30, el: 30, hand: 'open'}}), P3d(Syrym49, 380, 200, 230, {pose: 'sitX', emo: 'think'}), ...herd3(-1500, 1400, 5, 400, 2)]} />; } },
  // 024 Сырым отқа отын салады (жақын)
  {s: '024', r: () => { const k = kk(); const c = cam(k, {ang: [20, 5], dist: [620, 560], h: 220, cx: 250, cz: 180}); return <Sc id="s24" t="dusk" mount="snow" g="dusk" sun={[1450, 450]} c={c} objs={[...scatter(140, 2000, 9, 'dusk'), Hearth3d(150, 150, 1, true),
    P3d(Syrym49, 380, 200, 240, {pose: 'crouch', emo: 'stern', A: {sh: [[0, 30], [40, 80], [80, 60]], el: 20, hand: 'grip'}})]} />; } },
  // 025 бос орда, сөнген от, құлаған ту (2-сабақ) — баяу айналу
  {s: '025', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 10], dist: [1500, 1300], h: [500, 320], cz: 500}); return <Sc id="s25" t="dusk" mount="snow" g="dusk" sun={[1450, 450]} c={c} objs={[...scatter(220, 2800, 15, 'dusk'), Y3d(0, 900, 2.2, {orda: true, flag: '#5A1218'}),
    Hearth3d(-200, 300), Any3d(400, 300, (p) => <g transform={`translate(${p.x},${p.y}) rotate(78) scale(${p.k})`}><Tu20 x={0} y={0} h={520} c="#5A1218" /></g>), Trace3d(-900, 900), Trace3d(1000, 1200)]} />; } },
];
