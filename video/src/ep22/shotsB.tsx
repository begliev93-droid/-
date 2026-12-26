// 3. Бұхарамен одақ (1581) + 4. Жас буынға сенім (1581): 022–042, E05–E09
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {ArbaUi} from '../ep19/sets19';
import {Shigai, Tauekel, Esim, Abdolla, Erbol, Zhomart58, Ulzhan73, Esen80, Guard, Warrior, Elder, Folk, BukharaW,
  cam, P3d, R3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, KeyWord, look, fidget, guards3, folk3, troops3, elders3,
  army3, TopArmy, AerialField, YurtIn20, Jailau, Map20, Palace, Banner, Ride20, Khojent, AppleTree, Apple3d, Tent3d, Bed, Lamp, Dolly, Dagger} from './common22';
import {STAFF} from './shotsA';

const kk = () => F() / D();
// Бұхара сарайы: Абдолла тақта, екі жағында бұхар күзеті, кеңесшілер
const Hall: React.FC<{children?: React.ReactNode; ab?: Record<string, unknown>; dark?: number}> = ({children, ab = {}, dark}) => <Palace id="pl22" dark={dark}>
  {[620, 1300].map((x, i) => <Guard key={i} i={40 + i} bukhara x={x} y={820} s={0.78} yaw={i ? -25 : 25} head={look(40 + i, 0, 10)} emo="stern" />)}
  <Abdolla x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="proud" A={{sh: 26, el: 40, hand: 'relax'}} B={{sh: 28, el: 40, hand: 'relax'}} {...ab} />
  {[300, 1620].map((x, i) => <BukharaW key={'v' + i} i={50 + i} x={x} y={960} s={0.95} yaw={i ? -40 : 40} head={look(50 + i, 0, 14)} A={{sh: fidget(50 + i)}} />)}{children}</Palace>;
// Ходжент маңындағы бірлескен лагерь (3D): киіз үйлер + бұхар шатырлары, екі жақтың сарбаздары, от
const camp = (f: number) => [...scatter(240, 2800, 30), ...aul3(-900, 1800, 5, 700, 30, {smoke: true}), Tent3d(900, 1600, 1.4), Tent3d(1500, 2100, 1.3, '#7A2A3A'), Tent3d(500, 2400, 1.2),
  T3d(-300, 1300, 1.3, '#2A7AB8'), T3d(700, 1300, 1.3, '#2A8A5A'), Hearth3d(-200, 700, 1, true), Hearth3d(600, 800, 1, true),
  ...troops3(-700, 900, 6, 300, 31, 90), ...troops3(900, 1000, 6, 300, 32, 270, true), ...herd3(-2000, 2200, 6, 400, 33)];

export const shotsB: ShotDef[] = [
  // 022 КАРТА: Бұхара → Самарқанд → Ташкент, одақ жебесі
  {s: '022', r: () => { const k = kk(); return <><Map20 zoom={[930, 900, 1.5]} zoom2={[950, 890, 1.9]} zk={sm(k)} pins={['bukhara', 'samar', 'tashkent', 'turk', 'khojent']} hi={['bukhara', 'turk']}
    routes={[{pts: [[39.77, 64.42], [39.65, 66.96], [40.28, 69.62], [41.31, 69.28]], c: '#2A8A5A', prog: sm(k * 1.3), w: 7}, {pts: [[43.30, 68.27], [42.3, 69.0], [41.31, 69.28]], c: '#2A7AB8', prog: sm(k * 1.3 - 0.2), w: 7}]} />
    <KeyWord text="ДЕРЕК" at={wf('022', 'Абдолла')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l22" t="day" sun={[1500, 200]} vig={0.35} grain /></>; } },
  // 023 2D: Бұхара сарайы, Абдолла тақта; алдыңғы планда Шығай мен Тәуекел; камера тақтқа жақындайды
  {s: '023', r: () => <><Camera z={[1.0, 1.22]} focus={[960, 600]}><Hall ab={{A: {sh: [[0, 26], [40, 60], [90, 40]], el: 50, hand: 'palmUp'}}}>
    <Shigai x={560} y={1060} s={1.15} yaw={40} emo="calm" {...STAFF} head={look(23, 0, 8)} /><Tauekel x={1380} y={1070} s={1.2} yaw={-150 as any} emo="stern" /></Hall></Camera><Light20 id="l23" t="gold" sun={[960, 200]} vig={0.5} />
    <NameTag name="АБДОЛЛА ХАН" role="Бұхара ханы" at={8} align="right" /></> },
  // E05 ІРІ ПЛАН: Абдолла «Ха-ха!» — иығы селкілдеп күледі
  {s: 'E05', r: () => <><Camera z={[2.1, 2.2]} focus={[960, 540]}><Hall ab={{emo: 'laugh', A: {sh: [[0, 30], [8, 50], [16, 40], [24, 52]], el: 80, hand: 'open'}, lean: [[0, 0], [8, -5], [16, 0], [24, -5]]}} /></Camera><Light20 id="le5" t="gold" sun={[960, 200]} vig={0.55} /></> },
  // 024 2D кері ракурс: Шығай таяғына сүйеніп сөйлейді; артта алыста Абдолла; камера алыстайды
  {s: '024', r: () => <><Camera z={[1.5, 1.25]} focus={[700, 560]}><Hall><Shigai x={640} y={1080} s={1.4} yaw={25} emo="determined" {...STAFF} /><Tauekel x={300} y={1080} s={1.35} yaw={30} emo="stern" head={look(24, 10, 8)} /></Hall></Camera><Light20 id="l24" t="gold" sun={[960, 200]} vig={0.5} /></> },
  // 025 2D ДӘЛІЗ, бірге жүру: Тәуекел әкесіне сыбырлайды; камера қатарлас жылжиды; қабырға бойында бұхар күзеті
  {s: '025', r: () => { const k = kk(); const x = 500 + 700 * k; return <><Camera z={[1.25, 1.25]} focus={[x + 100, 600]}><Palace id="pl25" throne={false} dark={0.25} rays={false}>
    {[200, 700, 1200, 1700].map((gx, i) => <Guard key={i} i={60 + i} bukhara x={gx} y={860} s={0.8} yaw={20} head={look(60 + i, 0, 10)} />)}
    <Shigai x={x} y={1040} s={1.1} yaw={60} pose="walk" walkSp={0.09} emo="calm" {...STAFF} /><Tauekel x={x + 260} y={1050} s={1.15} yaw={50} pose="walk" walkSp={0.09} emo="suspicious" head={-50} lean={6} /></Palace></Camera><Light20 id="l25" t="gold" sun={[960, 200]} vig={0.55} /></>; } },
  // 026 2D орта: Шығай тоқтап, ұлына жымияды
  {s: '026', r: () => <><Camera z={[1.6, 1.7]} focus={[1050, 560]}><Palace id="pl26" throne={false} dark={0.25} rays={false}>
    <Shigai x={1000} y={1040} s={1.1} yaw={40} emo="smile" {...STAFF} head={[[0, 0], [20, 30]]} /><Tauekel x={1280} y={1050} s={1.15} yaw={-40} emo="think" /></Palace></Camera><Light20 id="l26" t="gold" sun={[960, 200]} vig={0.55} /></> },
  // 027 2D КЕҢ: Ходжент — өзен, бақтар, қақпа; камера оңға панорама жасайды
  {s: '027', r: () => { const k = kk(); return <><Khojent id="k27" pan={-100 + 260 * k} /><KeyWord text="ДЕРЕК: Хафиз Таныш" at={wf('027', 'Ходжент')} size={52} y={1000} accent="#E8A13A" /><NameTag name="ХОДЖЕНТ" role="Сырдария бойындағы қала" at={wf('027', 'Ходжент')} align="right" y={180} /></>; } },
  // 028 2D: орда көші Ходжентке кіреді — арба-үйлер, салт аттылар (оңнан солға өтеді), камера ілесе жылжиды
  {s: '028', r: () => { const f = F(); return <Khojent id="k28" pan={f * 1.2} near>
    {[0, 1, 2].map((i) => <ArbaUi key={i} x={2100 - f * 3.2 - i * 620} y={1000} s={0.7} facing={-1} puller={i % 2 ? 'camel' : 'ox'} walk={1} i={i + 5} />)}
    {[0, 1, 2, 3].map((i) => <Ride20 key={'r' + i} who={((p: any) => <Warrior i={70 + i} {...p} />) as any} x={1700 - f * 3.2 - i * 300} y={1060 + (i % 2) * 20} s={0.62} facing={-1} gait="walk" horse={{coat: ['#7A4A2A', '#E4E0D8', '#221A16', '#C8A46A'][i]}} name={'k28' + i} />)}</Khojent>; } },
  // 029 3D: Ербол бақтың арасымен атпен жүреді, басын көтеріп алмаға қарайды; камера айналады
  {s: '029', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 20], dist: [900, 780], h: 300, cz: 300}); return <Sc id="s29" t="gold" g="green" mount="blue" c={c} objs={[...scatter(200, 2400, 29),
    ...[-700, -350, 350, 700].flatMap((x, i) => [Apple3d(x, 0 + (i % 2) * 120, i + 1, 1.3), Apple3d(x, 700, i + 5, 1.3), Apple3d(x, 1400, i + 9, 1.3)]),
    R3d(Erbol, 0, 200 + k * 300, 0, 'walk', {coat: '#A0522D', blaze: 'blaze'}, {emo: 'joy', head: [[0, 0], [40, 30], [100, -20]], pitch: -0.15}, 0.95, 'e29'), R3d(Zhomart58, -160, 0 + k * 300, 0, 'walk', {coat: '#5A3A26'}, {emo: 'calm'}, 0.95, 'z29')]} />; } },
  // E06 2D жақын: Ербол «Апырай-ай!» — алма ағашына қарап, қолын созады
  {s: 'E06', r: () => <><Camera z={[1.5, 1.6]} focus={[900, 560]}><Khojent id="ke6" near><AppleTree x={1250} y={1060} s={1.6} seed={7} />
    <Erbol x={880} y={1060} s={1.25} yaw={40} emo="surprised" pitch={-0.2} A={{sh: [[0, 20], [15, 130]], el: 20, hand: 'open'}} /></Khojent></Camera></> },
  // 030 3D: бірлескен лагерь; Ербол бұхар сарбаздарына қарап тұр; камера жылжып жақындайды
  {s: '030', r: () => { const k = kk(); const c = cam(k, {ang: [15, -5], dist: [1400, 900], h: [380, 260], cx: 200, cz: 500}); return <Sc id="s30" t="gold" mount="blue" c={c} objs={[...camp(F()),
    P3d(Erbol, 0, 420, 90, {emo: 'suspicious', head: look(30, 0, 10), A: {sh: fidget(30)}}), P3d(Zhomart58, -250, 450, 90, {emo: 'calm', A: {sh: 20, el: 70, hand: 'grip'}})]} />; } },
  // 031 3D кері: Жомарт өз туына қарайды (артта қазақ туы желбірейді)
  {s: '031', r: () => { const k = kk(); const c = cam(k, {ang: [200, 230], dist: [700, 640], h: 300, cx: -250, cz: 450}); return <Sc id="s31" t="gold" mount="blue" c={c} objs={[...camp(F()),
    P3d(Erbol, 0, 420, 270, {emo: 'think'}), P3d(Zhomart58, -250, 450, 290, {emo: 'warm', head: [[0, 0], [40, -40]], A: {sh: [[0, 10], [40, 60]], el: 10, hand: 'point'}})]} />; } },
  // 032 3-САБАҚ: ТӨБЕДЕН — екі әскер (қазақ көк ту, бұхар жасыл ту) бір жолға қосылады
  {s: '032', r: () => { const k = kk(); return <><g transform={`translate(960,540) scale(${1.2 + k * 0.3}) rotate(${-8 + 10 * k}) translate(${-k * 160},0)`}><AerialField id="a32" g="gold" road="M -3000 200 Q -800 0 0 40 Q 1200 80 3000 0" river="M -3000 900 Q -1000 700 0 820 Q 1300 980 3000 760" />
    <TopArmy x={-400 + F() * 2} y={-260 + 200 * k} a={20} rows={10} cols={5} v={2} gait={1} flagEvery={25} seed={2} /><TopArmy x={-300 + F() * 2} y={300 - 200 * k} a={-20} rows={10} cols={5} v={2} gait={1} flagEvery={25} flag="#2A8A5A" team="mog" seed={3} /></g>
    <Light20 id="l32" t="gold" sun={[1600, 200]} haze={0.1} vig={0.5} /></>; } },
  // 033 2D кең: орда іші — Шығай Тәуекелге ту ұсынады, ақсақалдар мен күзет қарап тұр
  {s: '033', r: () => { const k = kk(); return <><Camera z={[1.0, 1.15]} focus={[960, 620]}><YurtIn20 id="o33" orda chest={false}>
    {[150, 1770].map((x, i) => <Guard key={i} i={80 + i} x={x} y={1000} s={1.05} yaw={i ? -30 : 30} head={look(80 + i, 0, 10)} />)}
    {[380, 1540].map((x, i) => <Elder key={'e' + i} i={81 + i} x={x} y={960} s={0.9} yaw={i ? -40 : 40} emo="think" head={look(82 + i, 0, 14)} A={{sh: fidget(82 + i)}} />)}
    <Banner x={960} y={1000} h={560} c="#2A7AB8" s={0.85} /><Shigai x={760} y={1000} s={1.0} yaw={40} emo="calm" A={{sh: [[0, 10], [30, 70]], el: [[0, 20], [30, 40]], hand: 'grip'}} lean={6} />
    <Tauekel x={1180} y={1010} s={1.08} yaw={-40} emo="moved" A={{sh: [[0, 10], [40, 60]], el: 40, hand: 'grip'}} /></YurtIn20></Camera><KeyWord text="ДЕРЕК" at={wf('033', 'Тәуекелге')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l33" t="gold" sun={[960, 300]} vig={0.55} /></>; } },
  // 034 2D жақын: Шығай туды екі қолымен береді (ту сабы әкеден ұлға ауысады)
  {s: '034', r: () => { const k = kk(); const bx = 900 + 160 * sm(k * 1.5); return <><Camera z={[1.45, 1.55]} focus={[960, 600]}><YurtIn20 id="o34" orda chest={false}>
    <Banner x={bx} y={1000} h={560} c="#2A7AB8" s={0.85} /><Shigai x={760} y={1000} s={1.0} yaw={40} emo="warm" A={{sh: [[0, 60], [60, 40]], el: 30, hand: 'grip'}} B={{sh: [[0, 66], [60, 30]], el: 30, hand: 'grip'}} lean={6} />
    <Tauekel x={1200} y={1010} s={1.08} yaw={-40} emo="moved" A={{sh: [[0, 30], [50, 58]], el: 40, hand: 'grip'}} /></YurtIn20></Camera><Light20 id="l34" t="gold" sun={[960, 300]} vig={0.55} /></>; } },
  // 035 2D: Тәуекел туды ұстап, тізе бүгеді (камера төмен түседі)
  {s: '035', r: () => <><Camera z={[1.35, 1.5]} focus={[1080, 640]} focus2={[1080, 700]}><YurtIn20 id="o35" orda chest={false}>
    <Banner x={1140} y={1000} h={560} c="#2A7AB8" s={0.85} /><Shigai x={760} y={1000} s={1.0} yaw={40} emo="warm" {...STAFF} /><Tauekel x={1220} y={1010} s={1.08} yaw={-40} pose="kneel" emo="determined" A={{sh: 60, el: 30, hand: 'grip'}} /></YurtIn20></Camera><Light20 id="l35" t="gold" sun={[960, 300]} vig={0.55} /></> },
  // 036 3D: орда сыртында Тәуекел туды алып әскерге қарай жүреді; алдыңғы планда Есім артынан қарап тұр
  {s: '036', r: () => { const k = kk(); const c = cam(k, {ang: [-20, -5], dist: [700, 640], h: 260, cx: -200, cz: 100}); return <><Sc id="s36" t="gold" mount="blue" c={c} objs={[...scatter(220, 2600, 36), Y3d(-1300, 900, 2.2, {orda: true, flag: '#8A1E24'}),
    ...army3({X: 400, Z: 2600, rows: 3, cols: 10, dx: 300, dz: 420, hd: 180, gait: 0, f: F(), flagEvery: 15, seed: 36}),
    P3d(Tauekel, 200, 500 + k * 700, 20, {pose: 'walk', emo: 'determined', B: {sh: 60, el: 20, hand: 'grip'}}), Any3d(240, 500 + k * 700, (p) => <Banner x={p.x} y={p.y} h={520} c="#2A7AB8" s={p.k * 0.8} />),
    P3d(Esim, -200, 100, 30, {emo: 'sad', head: look(36, 0, 6), A: {sh: fidget(36)}})]} /><NameTag name="ЕСІМ СҰЛТАН" role="Шығайдың кенже ұлы" at={6} /></>; } },
  // E07 2D ІРІ: Есім «Хе-хе!» — ұялып күледі, бөркін түзейді (қолы бөрікке)
  {s: 'E07', r: () => <><Camera z={[2.0, 2.05]} focus={[960, 640]}><Jailau t="gold" id="je7" camp="orda"><Esim x={960} y={1060} s={1.1} yaw={-20} emo="laugh" A={{sh: [[0, 10], [10, 150]], el: [[0, 20], [10, 60]], hand: 'open'}} /></Jailau></Camera><Light20 id="le7" t="gold" sun={[1500, 260]} vig={0.5} /></> },
  // 037 2D екеуі: Шығай жымиып, Есімнің иығына қолын қояды
  {s: '037', r: () => <><Camera z={[1.4, 1.5]} focus={[960, 620]}><Jailau t="gold" id="j37" camp="orda">
    <Shigai x={820} y={1040} s={1.1} yaw={40} emo="smile" A={{sh: [[0, 10], [20, 62]], el: [[0, 20], [20, 26]], hand: 'open'}} {...{B: STAFF.B, itemB: STAFF.itemB}} /><Esim x={1080} y={1050} s={1.02} yaw={-30} emo="smile" head={look(37, 0, 6)} /></Jailau></Camera><Light20 id="l37" t="gold" sun={[1500, 260]} vig={0.45} /></> },
  // 038 2D ІШКІ: Есен төсекте, Ұлжан қасында, шырақ; камера баяу жылжиды
  {s: '038', r: () => { const k = kk(); return <><Dolly k={k} dx={140} z={[1.02, 1.12]} fy={720} back={<YurtIn20 id="i38" night chest />}
    mid={<g><Bed x={900} y={900} s={1.1}><g transform="translate(-300,-58)"><Esen80 x={0} y={0} s={0.95} pose="sitX" lean={-12} yaw={40} emo="tired" A={{sh: [[0, 10], [60, 30]], el: 40, hand: 'open'}} /></g></Bed>
      <Ulzhan73 x={1300} y={960} s={1.05} pose="kneel" yaw={-50} emo="sad" head={look(38, 0, 8)} /><Lamp x={560} y={930} s={1} id="lp38" /></g>} /><Light20 id="l38" t="night" sun={[560, 800]} vig={0.65} />
    <NameTag name="ЕСЕН" role="Жомарттың әкесі, 80 жаста" at={wf('038', 'Есен')} /></>; } },
  // 039 2D ІРІ: Есен Жомарттың қолын ұстап сөйлейді
  {s: '039', r: () => <><Camera z={[1.5, 1.7]} focus={[900, 760]} focus2={[930, 780]}><YurtIn20 id="i39" night chest={false}>
    <Bed x={900} y={980} s={1.1}><g transform="translate(-300,-58)"><Esen80 x={0} y={0} s={0.95} pose="sitX" lean={-8} yaw={60} emo="warm" A={{sh: 72, el: 8, hand: 'hold'}} /></g></Bed>
    <Zhomart58 x={1300} y={1040} s={1.08} pose="kneel" yaw={-55} emo="moved" A={{sh: 66, el: 14, hand: 'palmUp'}} /><Lamp x={1520} y={1010} s={1} id="lp39" /></YurtIn20></Camera><Light20 id="l39" t="night" sun={[1520, 800]} vig={0.6} /></> },
  // E08 ІРІ: Есен «Һм...» — көзін жұмып басын изейді
  {s: 'E08', r: () => <><Camera z={[2.3, 2.35]} focus={[640, 640]}><YurtIn20 id="ie8" night chest={false}><Bed x={900} y={980} s={1.1}><g transform="translate(-300,-58)"><Esen80 x={0} y={0} s={0.95} pose="sitX" lean={-8} yaw={50} emo="tired" pitch={[[0, 0], [15, 0.14], [30, 0.04]]} blink={1} /></g></Bed><Lamp x={1100} y={1010} s={1} id="lpe8" /></YurtIn20></Camera><Light20 id="le8" t="night" sun={[1100, 800]} vig={0.65} /></> },
  // 040 3D: ауыл сыртында Жомарт Ерболға тізгін ұсынады; артта жылқы үйірі жайылып жүр
  {s: '040', r: () => { const k = kk(); const c = cam(k, {ang: [-45, -20], dist: [900, 760], h: 300, cz: 200}); return <Sc id="s40" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 40), ...aul3(-800, 2200, 6, 1200, 40, {smoke: true}), ...herd3(900, 1800, 14, 700, 40),
    P3d(Zhomart58, -150, 200, 90, {emo: 'stern', A: {sh: [[0, 20], [30, 70]], el: 20, hand: 'grip'}}), P3d(Erbol, 180, 230, 270, {emo: 'surprised', A: {sh: [[0, 10], [50, 60]], el: 30, hand: 'open'}}),
    {X: 0, Z: 480, hd: 90, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><HorseQ x={p.x} y={p.y} s={p.k * 0.9} facing={p.fc} /></g>}]} />; } },
  // 041 3D: Ербол тізгінді алып атқа қонады да, жылқыға қарай желдіреді; камера ілеседі
  {s: '041', r: () => { const k = kk(); const run = sm((k - 0.35) * 1.6); const c = cam(k, {ang: [-20, 30], dist: [900, 1100], h: 320, cx: run * 700, cz: 300}); return <Sc id="s41" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 41), ...herd3(1400, 1300, 14, 700, 41, 'graze'),
    k < 0.35 ? P3d(Erbol, 180, 300, 90, {emo: 'joy', A: {sh: 60, el: 30, hand: 'grip'}}) : R3d(Erbol, 180 + run * 900, 300, 90, run > 0.05 ? 'trot' : 'stand', {coat: '#5A3A26', blaze: 'star'}, {emo: 'joy', A: {sh: 40, el: 60, hand: 'grip'}}, 0.95, 'e41'),
    P3d(Zhomart58, -150, 200, 60, {emo: 'smile', head: look(41, 20, 10)})]} />; } },
  // E09 2D қатарлас: Ербол «Ха-ха!» — желдіріп келе жатып күледі (фон жылжиды)
  {s: 'E09', r: () => { const f = F(); return <Camera z={[1.4, 1.4]} focus={[960, 600]}><Jailau t="gold" id="je9" pan={f * 14} camp="aul"><Ride20 who={Erbol as any} x={960} y={1000} s={0.9} facing={1} gait="trot" horse={{coat: '#5A3A26', blaze: 'star'}} p={{emo: 'laugh', A: {sh: 40, el: 60, hand: 'grip'}}} name="re9" /></Jailau></Camera>; } },
  // 042 4-САБАҚ: 3D биіктен — Ербол жігіттерімен үйірді өріске айдап барады
  {s: '042', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [30, 10], dist: [2200, 2000], h: [1100, 900], cz: 800, hy: 400}); return <Sc id="s42" t="gold" mount="blue" c={c} objs={[...scatter(260, 3200, 42), ...herd3(0, 1200, 20, 600, 42, 'trot', 90, f, 3),
    R3d(Erbol, -900 + f * 3, 1000, 90, 'trot', {coat: '#5A3A26', blaze: 'star'}, {emo: 'joy'}, 0.95, 'e42'), ...[0, 1, 2].map((i) => R3d(((p: any) => <Warrior i={90 + i} {...p} />) as any, -1300 + f * 3 - i * 250, 1500 + i * 200, 90, 'trot', {coat: ['#E4E0D8', '#7A4A2A', '#221A16'][i]}, {}, 0.95, 'w42' + i))]} />; } },
];
// тізгіні ұсынылған ер-тоқымды ат
import {Horse20} from '../lib/s2/horse';
const HorseQ: React.FC<{x: number; y: number; s: number; facing: 1 | -1}> = ({x, y, s, facing}) => <Horse20 x={x} y={y} s={s} facing={facing} coat="#5A3A26" blaze="star" gait="stand" name="hq40" />;
