// 5. Есеннің аманаты (1581, қыс) + 6. Сырдария бойы (1581–1582) + 7. Шешуші жорық (1582): 043–063, E10–E14
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Shigai, Tauekel, Erbol, Zhomart58, Ulzhan73, Bakai, Guard, Warrior, Elder, Folk,
  cam, P3d, R3d, Y3d, T3d, Any3d, Hearth3d, Trace3d, Bush3d, aul3, herd3, sm, Light20, scatter, Sc, Stage3, Back3, Camera, NameTag, KeyWord, look, fidget, guards3, folk3, troops3, elders3, Cam3, O3,
  army3, TopArmy, AerialField, YurtIn20, Jailau, Map20, Banner, Ride20, Dust20, Sepia, Lamp, Dagger, Spade, Shaft3d, Crop3d, FallenFlag3d, Air, Volley} from './common22';
import {STAFF} from './shotsA';

const kk = () => F() / D();
// қысқы сахна: ақ жер, сұр аспан
const Win: React.FC<{c: Cam3; objs: O3[]; id: string}> = ({c, objs, id}) => <><Back3 cam={c} id={id + 'b'} t="grey" mount="snow" gc={['#E6EAEE', '#C4CCD4']} /><Stage3 cam={c} objs={objs} /><Light20 id={id + 'l'} t="grey" sun={[1400, 300]} haze={0.35} vig={0.5} /></>;
// қазан: үш аяқ, қазан, астында от
const Qazan = (X: number, Z: number): O3 => Any3d(X, Z, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -120 0 L -60 -200 M 120 0 L 60 -200 M 0 20 L 0 -210" stroke="#3A2A1E" strokeWidth={10} /><path d="M -100 -150 Q -100 -60 0 -56 Q 100 -60 100 -150 Z" fill="#2A2420" stroke="#0E0A08" strokeWidth={4} /><path d="M -104 -150 L 104 -150" stroke="#4A423A" strokeWidth={10} /><path d="M -60 -210 L 60 -210" stroke="#3A2A1E" strokeWidth={8} /></g>);
const Water3d = (X: number, Z: number, R = 900): O3 => Any3d(X, Z, (p) => <ellipse cx={p.x} cy={p.y} rx={R * p.k} ry={R * p.k * Math.max(0.05, p.fo)} fill="#5A8EAA" stroke="#A8D0E0" strokeWidth={3} />);
// бүлінген өлке: тапталған егін, көмілген кәріз құдықтары, бос жұрт
const ruined = (): O3[] => [...scatter(220, 2600, 47), Crop3d(-400, 500, 1), Crop3d(500, 900, 0.8), Crop3d(-200, 1300, 1), Shaft3d(-1100, 900), Shaft3d(-1500, 1600), Trace3d(900, 1800), Trace3d(1400, 1400), Bush3d(-1800, 600, '#8A8A4A')];
const kzArmy = (f: number, Z = 2400, rows = 5, cols = 14, seed = 2, gait: 0 | 1 | 2 = 0, vz = 0) => army3({X: 0, Z, rows, cols, dx: 300, dz: 420, hd: 180, gait, vz, f, flagEvery: 20, seed});

export const shotsC: ShotDef[] = [
  // 043 СЕПИЯ 3D: қысқы ауыл, жұрт киіз үйдің алдында басын иіп тұр; камера жоғарыдан баяу түседі
  {s: '043', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 10], dist: [1800, 1300], h: [900, 360], cz: 700}); return <Sepia id="sp43" k={0.7}><Win id="w43" c={c} objs={[...aul3(0, 2000, 7, 1500, 43, {smoke: true}), Y3d(0, 1300, 2.0, {smoke: true}),
    ...folk3(0, 900, 14, 700, 43, 0, 'sad'), ...elders3(0, 700, 4, 220, 43, 0)]} /></Sepia>; } },
  // 044 2D: Ұлжан шырақтың жанында отыр; камера жақындайды
  {s: '044', r: () => <><Camera z={[1.2, 1.45]} focus={[860, 700]}><YurtIn20 id="i44" night chest><Lamp x={700} y={990} s={1.4} id="lp44" /><Ulzhan73 x={920} y={1030} s={1.4} pose="kneel" yaw={-20} emo="cry" pitch={0.08} A={{sh: [[0, 20], [60, 60]], el: 100, hand: 'chest'}} /></YurtIn20></Camera><Light20 id="l44" t="night" sun={[620, 820]} vig={0.65} /></> },
  // E10 ІРІ: Ұлжан «Аһ...» — көзін жұмып, басын шайқайды
  {s: 'E10', r: () => <><Camera z={[2.2, 2.25]} focus={[920, 700]}><YurtIn20 id="ie10" night chest><Lamp x={700} y={990} s={1.4} id="lpe10" /><Ulzhan73 x={920} y={1030} s={1.4} pose="kneel" yaw={-20} emo="cry" head={[[0, 0], [15, -12], [30, 10], [45, 0]]} blink={1} /></YurtIn20></Camera><Light20 id="le10" t="night" sun={[620, 820]} vig={0.7} /></> },
  // 045 2D: Жомарт белдегі қанжарды ұстайды; Ербол қасында (камера екеуінің арасына жылжиды)
  {s: '045', r: () => { const k = kk(); return <><Camera z={[1.4, 1.5]} focus={[880 + 120 * k, 620]}><YurtIn20 id="i45" night chest={false}><Lamp x={1500} y={990} s={1.0} id="lp45" />
    <Zhomart58 x={860} y={1030} s={1.15} yaw={30} emo="moved" A={{sh: 26, el: 96, hand: 'hold'}} item={<g transform="translate(0,6) rotate(8)"><Dagger sheath s={1.3} /></g>} /><Erbol x={1180} y={1040} s={1.12} yaw={-35} emo="sad" head={look(45, 0, 6)} A={{sh: 50, el: 110, hand: 'chest'}} /></YurtIn20></Camera><Light20 id="l45" t="night" sun={[1500, 800]} vig={0.6} /></>; } },
  // 046 КАРТА: Сырдария бойы — Түркістан, Сауран, Сығанақ, Отырар; бекіністер қолдан қолға өтеді (жебелер екі жаққа)
  {s: '046', r: () => { const k = kk(); return <><Map20 zoom={[960, 760, 1.8]} zoom2={[980, 770, 2.3]} zk={sm(k)} pins={['turk', 'sauran', 'sygnak', 'otyrar', 'tashkent']} hi={['turk', 'sauran']}
    routes={[{pts: [[41.31, 69.28], [42.85, 68.30], [43.30, 68.27]], c: '#8A1E1A', prog: sm(k * 2), w: 6}, {pts: [[44.08, 67.40], [43.36, 67.92], [43.30, 68.27]], c: '#2A7AB8', prog: sm(k * 2 - 0.5), w: 6}]} />
    <KeyWord text="ДЕРЕК" at={wf('046', 'Түркістан')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l46" t="day" sun={[1500, 200]} vig={0.35} grain /></>; } },
  // 047 3D төмен: тапталған егін, көмілген кәріз, бос жұрт; камера жер бетімен баяу жылжиды
  {s: '047', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 5], dist: [900, 1100], h: [150, 260], cx: -200 + 400 * k, cz: 300}); return <Sc id="s47" t="grey" g="dry" mount="blue" c={c} haze={0.35} objs={[...ruined(), ...herd3(1800, 2400, 3, 300, 47)]} />; } },
  // 048 3D: Бақай күрекпен көмілген құдықты аршып жатыр (күрек қолында, топырақ лақтырады); камера айналады
  {s: '048', r: () => { const k = kk(); const f = F(); const dig = Math.sin(f * 0.16); const c = cam(k, {ang: [-40, 10], dist: [700, 620], h: 280, cx: -1100, cz: 900}); return <><Sc id="s48" t="gold" g="dry" mount="blue" c={c} objs={[...ruined(),
    P3d(Bakai, -1000, 820, 250, {emo: 'stern', hinge: 20 + dig * 14, A: {sh: 40 + dig * 30, el: 40, hand: 'hold'}, item: <g transform="rotate(-20)"><Spade s={1.1} /></g>, B: {sh: 30 + dig * 25, el: 60, hand: 'grip'}})]} />
    <NameTag name="БАҚАЙ" role="кәрізші, Төлеудің немересі" at={6} /></>; } },
  // E11 3D жақын: Бақай «Хе-хе!» — күрекке сүйеніп, маңдайын сүртеді
  {s: 'E11', r: () => { const k = kk(); const c = cam(k, {ang: [-10, -4], dist: [430, 410], h: 300, cx: -1000, cz: 820}); return <Sc id="se11" t="gold" g="dry" mount="blue" c={c} objs={[...ruined(),
    P3d(Bakai, -1000, 820, 200, {emo: 'laugh', A: {sh: 20, el: 30, hand: 'hold'}, item: <Spade s={1.1} />, B: {sh: [[0, 20], [10, 150]], el: [[0, 30], [10, 100]], hand: 'open'}})]} />; } },
  // 049 3D: Жомарт атпен шауып келіп, Бақайдың жанында тоқтайды; Бақай бұрылады
  {s: '049', r: () => { const k = kk(); const a = sm(k * 1.8); const c = cam(k, {ang: [20, -10], dist: [1100, 850], h: 300, cx: -900, cz: 800}); return <Sc id="s49" t="gold" g="dry" mount="blue" c={c} objs={[...ruined(),
    R3d(Zhomart58, -100 - 480 * a, 900, 270, a < 0.97 ? 'trot' : 'stand', {coat: '#7A4A2A', tack: {blanket: '#2A4A6A', orn: '#E2B84A'}}, {emo: 'calm', A: {sh: 30, el: 60, hand: 'grip'}}, 0.95, 'z49'),
    P3d(Bakai, -1050, 820, 120, {emo: 'smile', head: [[0, 40], [30, 0]], A: {sh: 10, el: 20, hand: 'hold'}, item: <Spade s={1.1} />})]} />; } },
  // 050 3D: Ұлжан қазан басында жігіттерге ас құяды; жігіттер кезекпен келеді
  {s: '050', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-35, -5], dist: [950, 820], h: 320, cz: 300}); return <Sc id="s50" t="dusk" mount="snow" sun={[1450, 470]} c={c} objs={[...scatter(220, 2600, 50), ...aul3(0, 1800, 5, 1100, 50, {smoke: true}), Hearth3d(0, 300, 1, true, 0.9), Qazan(0, 300),
    P3d(Ulzhan73, -220, 260, 100, {emo: 'warm', hinge: 14, A: {sh: [[0, 40], [30, 70], [60, 40], [90, 70]], el: 60, hand: 'hold'}, item: <path d="M 0 0 L 0 90 M -18 90 Q 0 118 18 90 Z" stroke="#4A2A16" strokeWidth={6} fill="#4A2A16" />}),
    ...[0, 1, 2, 3].map((i) => P3d(((p: any) => <Warrior i={100 + i} {...p} />) as any, 260 + i * 180, 200 + i * 140 - (i === 0 ? 0 : 0), 250, {emo: i % 2 ? 'smile' : 'calm', head: look(100 + i, 0, 12), A: i === 0 ? {sh: 60, el: 30, hand: 'palmUp'} : {sh: fidget(100 + i)}}))]} />; } },
  // 051 3D БИІКТЕН: иесіз жайлау, тарап жүрген мал, бос жұрттар
  {s: '051', r: () => { const k = kk(); const c = cam(k, {ang: [20, 40], dist: [2600, 2400], h: [1400, 1200], cz: 1200, hy: 420}); return <><Sc id="s51" t="grey" g="dry" mount="blue" c={c} haze={0.35} objs={[...scatter(260, 3600, 51), Trace3d(-600, 900), Trace3d(300, 1400), Trace3d(-200, 2000), Trace3d(900, 600),
    ...herd3(-1500, 1800, 4, 600, 51), ...herd3(1600, 900, 3, 500, 52), ...herd3(400, 2600, 3, 400, 53)]} /><KeyWord text="ДЕРЕК: зерттеушілер" at={wf('051', 'Деректерде')} size={52} y={1000} accent="#E8A13A" /></>; } },
  // 052 5-САБАҚ 2D: кешкі ауыл — балалар ойнайды, қарттар әңгімелеседі, жігіттер ас ішеді (тыл)
  {s: '052', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.1, 1.0]} focus={[960, 640]}><Jailau t="dusk" id="j52" camp="aul">
    {[0, 1, 2].map((i) => <Folk key={i} i={120 + i} kind={i === 1 ? 'girl' : 'boy'} x={500 + i * 140 + Math.sin(f * 0.08 + i * 2) * 120} y={980} s={0.8} pose="run" yaw={Math.cos(f * 0.08 + i * 2) > 0 ? 50 : -50} emo="joy" />)}
    <Elder i={124} x={1250} y={960} s={0.9} pose="sitX" yaw={30} emo="smile" A={{sh: fidget(124)}} /><Ulzhan73 x={1450} y={970} s={0.95} pose="sitX" yaw={-30} emo="warm" head={look(125, 0, 10)} />
    <Warrior i={126} x={1700} y={1000} s={1.0} yaw={-40} emo="smile" A={{sh: fidget(126)}} /></Jailau></Camera><Light20 id="l52" t="dusk" sun={[1450, 520]} vig={0.5} /></>; } },
  // 053 ТӨБЕДЕН: Абдолланың әскері мен қазақ жасағы бір жолға қосылады
  {s: '053', r: () => { const k = kk(); const f = F(); return <><Air k={k} x={[-200, 300]} y={[0, 0]} rot={[-6, 4]} z={[1.0, 1.3]}><AerialField id="a53" g="dry" road="M -3000 0 Q 0 -40 3000 20" river="M -3000 800 Q -500 600 3000 900" />
    <TopArmy x={-700 + f * 3} y={-120} a={0} rows={8} cols={6} v={3} gait={1} flagEvery={20} seed={53} /><TopArmy x={-900 + f * 3} y={140} a={0} rows={10} cols={6} v={3} gait={1} flagEvery={20} flag="#2A8A5A" team="mog" seed={54} /></Air>
    <KeyWord text="ДЕРЕК" at={wf('053', 'Абдолла')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l53" t="gold" sun={[1600, 200]} haze={0.1} vig={0.5} /></>; } },
  // 054 3D: Тәуекел әскердің алдымен шауып өтеді (камера ілесіп бұрылады), сарбаздар қылыштарын көтереді
  {s: '054', r: () => { const k = kk(); const X = -1400 + 2800 * k; const c = cam(k, {ang: [-25, 25], dist: 1300, h: 240, cx: X * 0.6, cz: 400}); return <Sc id="s54" t="gold" mount="snow" c={c} objs={[...scatter(240, 2800, 54),
    R3d(Tauekel, X, 400, 90, 'gallop', {coat: '#221A16', blaze: 'star', socks: 2, tack: {blanket: '#24402E', orn: '#C8CCD2'}}, {emo: 'determined', A: {sh: 150, el: 10, hand: 'open'}}, 1, 't54'), ...kzArmy(F(), 1400, 5, 14, 54)]} />; } },
  // E12 2D ІРІ, қатарлас: Тәуекел «Һа-а-ай!» — қолын көтеріп айқай салады (фон жылжиды)
  {s: 'E12', r: () => { const f = F(); return <Camera z={[1.7, 1.75]} focus={[960, 470]}><Jailau t="gold" id="je12" pan={f * 30} camp="none"><Ride20 who={Tauekel as any} x={960} y={1000} s={0.9} facing={1} gait="gallop" horse={{coat: '#221A16', blaze: 'star', socks: 2}} p={{emo: 'rage', A: {sh: 160, el: 10, hand: 'fist'}}} name="re12" /></Jailau></Camera>; } },
  // 055 3D: қарт Шығай атқа екі жігіттің көмегімен қонады; камера айналып, хан атта отырған сәтте тоқтайды
  {s: '055', r: () => { const k = kk(); const up = k > 0.55; const c = cam(k, {ang: [-50, -10], dist: [800, 720], h: 280, cz: 200}); return <Sc id="s55" t="gold" mount="snow" c={c} objs={[...scatter(240, 2800, 55), ...kzArmy(F(), 1800, 4, 12, 55),
    up ? R3d(Shigai, 0, 200, 110, 'stand', {coat: '#E4E0D8', dapple: true, tack: {blanket: '#6A1E2A', orn: '#D9AE4A'}}, {emo: 'determined', ...STAFF}, 0.95, 's55') : {X: 0, Z: 260, hd: 110, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><HorseS x={p.x} y={p.y} s={p.k * 0.86} facing={p.fc} /></g>},
    !up ? P3d(Shigai, -60, 140, 100, {emo: 'tired', hinge: 10, A: {sh: 70, el: 20, hand: 'grip'}, ...{B: STAFF.B, itemB: STAFF.itemB}}) : P3d(Warrior as any, -300, 120, 90, {i: 131, emo: 'smile'} as any),
    P3d(Warrior as any, -260, 60, 80, {i: 130, emo: 'stern', A: {sh: up ? 10 : 70, el: up ? 20 : 40, hand: 'grip'}} as any), P3d(Warrior as any, -120, 20, 60, {i: 132, emo: 'worried', A: {sh: up ? 10 : 80, el: 30, hand: 'open'}} as any)]} />; } },
  // 056 КАРТА: Түркістан → Ұлытау, Бабаның қашқан жолы
  {s: '056', r: () => { const k = kk(); return <><Map20 zoom={[960, 590, 1.5]} zoom2={[950, 560, 1.7]} zk={sm(k)} pins={['turk', 'ulytau', 'tashkent', 'sauran']} hi={['ulytau']}
    routes={[{pts: [[43.30, 68.27], [44.6, 67.6], [46.5, 67.2], [48.65, 67.0]], c: '#8A1E1A', prog: sm(k * 1.4), w: 7}, {pts: [[43.0, 68.6], [44.4, 67.9], [46.3, 67.5], [48.3, 67.2]], c: '#2A7AB8', prog: sm(k * 1.4 - 0.25), w: 7}]} />
    <KeyWord text="ДЕРЕК" at={wf('056', 'Ұлытау')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l56" t="day" sun={[1500, 200]} vig={0.35} grain /></>; } },
  // 057 2D қатарлас: Ербол шаңда шауып келеді, ентігіп айқайлайды (фон жылжиды)
  {s: '057', r: () => { const f = F(); return <><Camera z={[1.35, 1.4]} focus={[960, 560]}><Jailau t="gold" id="j57" pan={f * 26} camp="none" g="dry"><Dust20 x={600} y={1000} w={900} k={1} />
    <Ride20 who={((p: any) => <Warrior i={140} {...p} />) as any} x={420} y={990} s={0.8} facing={1} gait="gallop" horse={{coat: '#7A4A2A'}} name="w57" /><Ride20 who={Erbol as any} x={980} y={1010} s={0.9} facing={1} gait="gallop" horse={{coat: '#5A3A26', blaze: 'star'}} p={{emo: 'worried', head: -40}} name="e57" /></Jailau></Camera><Light20 id="l57" t="gold" sun={[1500, 260]} haze={0.3} vig={0.45} /></>; } },
  // E13 ІРІ: Ербол «Һух...» — ентігіп, иығы көтеріліп-түседі
  {s: 'E13', r: () => { const f = F(); return <Camera z={[2.1, 2.1]} focus={[1000, 470]}><Jailau t="gold" id="je13" pan={f * 6} camp="none" g="dry"><Ride20 who={Erbol as any} x={980} y={1010} s={0.9} facing={1} gait="walk" horse={{coat: '#5A3A26', blaze: 'star'}} p={{emo: 'tired', lean: [[0, 0], [12, 8], [24, 0], [36, 8]]}} name="ee13" /></Jailau></Camera>; } },
  // 058 3D ТӨМЕННЕН: Жомарт атта қылышын көтереді; артында әскер алға жылжиды
  {s: '058', r: () => { const k = kk(); const c = cam(k, {ang: [-15, 10], dist: [1250, 1100], h: [200, 230], cz: 0}); return <Sc id="s58" t="gold" mount="snow" c={c} objs={[...scatter(220, 2600, 58),
    R3d(Zhomart58, 0, 100, 160, 'stand', {coat: '#7A4A2A', tack: {blanket: '#2A4A6A', orn: '#E2B84A'}}, {emo: 'determined', A: {sh: [[0, 30], [20, 165]], el: [[0, 60], [20, 5]], hand: 'grip'}}, 1, 'z58'), ...kzArmy(F(), 1500, 5, 14, 58, 1, -2)]} />; } },
  // 059 ТӨБЕДЕН шайқас → кейін бос дала, құлаған ту (3D, жерге жақын)
  {s: '059', r: () => { const k = kk(); const f = F(); if (k < 0.6) { const q = k / 0.6; return <><Air k={q} x={[0, 0]} y={[0, 0]} rot={[-4, 6]} z={[1.1, 1.5]}><AerialField id="a59" g="dry" />
      <TopArmy x={-700 + q * 300} y={-100} a={0} rows={8} cols={7} v={0} gait={2} flagEvery={20} seed={59} /><TopArmy x={500 - q * 300} y={60} a={180} rows={8} cols={6} v={0} gait={2} flagEvery={20} flag="#7A1E1E" team="mog" seed={60} />
      <Volley x0={-600} y0={-200} x1={300} y1={0} n={40} k={(q * 3) % 1} h={200} /></Air><Light20 id="l59a" t="gold" sun={[1600, 200]} haze={0.35} vig={0.55} /></>; }
    const q = (k - 0.6) / 0.4; const c = cam(q, {ang: [-30, -10], dist: [900, 700], h: 180, cz: 200}); return <Sc id="s59" t="dusk" g="dry" mount="blue" sun={[1450, 470]} haze={0.35} c={c} objs={[...scatter(220, 2600, 59), FallenFlag3d(0, 200), Bush3d(-700, 900, '#7A7A4A')]} />; } },
  // 060 3D: Тәуекел атынан түсіп, жігіттеріне қарайды; жаралыны көтеріп әкеледі, аттар суарылады
  {s: '060', r: () => { const k = kk(); const c = cam(k, {ang: [25, -5], dist: [1000, 850], h: 300, cz: 300}); return <Sc id="s60" t="dusk" g="dry" mount="blue" sun={[1450, 470]} c={c} objs={[...scatter(220, 2600, 60), Water3d(900, 1600, 900),
    P3d(Tauekel, 0, 300, 200, {emo: 'stern', A: {sh: [[0, 10], [40, 70], [100, 40]], el: 20, hand: 'point'}}), {X: 220, Z: 420, hd: 90, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><HorseS x={p.x} y={p.y} s={p.k * 0.86} facing={p.fc} coat="#221A16" /></g>},
    P3d(Warrior as any, -500, 600, 60, {i: 150, pose: 'walk', emo: 'tired', A: {sh: 70, el: 20, hand: 'grip'}} as any), P3d(Warrior as any, -420, 640, 60, {i: 151, pose: 'walk', emo: 'sad', lean: 10} as any),
    P3d(Warrior as any, -800, 500, 90, {i: 152, pose: 'sitX', emo: 'tired'} as any), ...herd3(700, 1300, 6, 300, 60, 'graze')]} />; } },
  // E14 ІРІ: Тәуекел «Уф...» — терін сүртіп, ұзақ дем алады
  {s: 'E14', r: () => { const k = kk(); const c = cam(k, {ang: [-5, 0], dist: [420, 400], h: 330, cz: 300}); return <Sc id="se14" t="dusk" g="dry" mount="blue" sun={[1450, 470]} c={c} objs={[...scatter(220, 2600, 60), P3d(Tauekel, 0, 300, 180, {emo: 'tired', A: {sh: [[0, 20], [12, 150]], el: [[0, 30], [12, 110]], hand: 'open'}, pitch: [[0, 0], [20, -0.1]]})]} />; } },
  // 061 3D: шаң басқан Ербол атын суарып тұр, әкесіне айтады
  {s: '061', r: () => { const k = kk(); const c = cam(k, {ang: [-40, -20], dist: [800, 700], h: 280, cx: 300, cz: 900}); return <Sc id="s61" t="dusk" g="dry" mount="blue" sun={[1450, 470]} c={c} objs={[...scatter(220, 2600, 61), Water3d(500, 1400, 700),
    {X: 450, Z: 980, hd: 30, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><HorseS x={p.x} y={p.y} s={p.k * 0.86} facing={p.fc} coat="#5A3A26" graze /></g>},
    P3d(Erbol, 250, 900, 120, {emo: 'sad', A: {sh: 40, el: 40, hand: 'grip'}, head: look(61, 0, 8)}), P3d(Zhomart58, 80, 820, 70, {emo: 'warm'})]} />; } },
  // 062 2D екеуі: Жомарт ұлының иығынан қағады
  {s: '062', r: () => { const f = F(); const pat = (Math.floor(f / 14) % 2) * 8; return <><Camera z={[1.45, 1.55]} focus={[960, 600]}><Jailau t="dusk" id="j62" camp="none" g="dry">
    <Zhomart58 x={820} y={1040} s={1.15} yaw={40} emo="warm" A={{sh: 66 + pat, el: 24, hand: 'open'}} /><Erbol x={1100} y={1050} s={1.12} yaw={-30} emo="moved" head={look(62, 0, 6)} /></Jailau></Camera><Light20 id="l62" t="dusk" sun={[1450, 520]} vig={0.5} /></>; } },
  // 063 6-САБАҚ 3D: жеңген әскер кешке туларын көтеріп қайтады (камера баяу айналады)
  {s: '063', r: () => { const k = kk(); const c = cam(k, {ang: [30, 5], dist: [1500, 1300], h: 400, cz: 800}); return <Sc id="s63" t="dusk" mount="snow" sun={[1450, 470]} c={c} objs={[...scatter(240, 2800, 63), ...kzArmy(F(), 2000, 5, 12, 63, 1, -2.5)]} />; } },
];
import {Horse20} from '../lib/s2/horse';
const HorseS: React.FC<{x: number; y: number; s: number; facing: 1 | -1; coat?: string; graze?: boolean}> = ({x, y, s, facing, coat = '#E4E0D8', graze}) => <Horse20 x={x} y={y} s={s} facing={facing} coat={coat} dapple={coat === '#E4E0D8'} gait={graze ? 'graze' : 'stand'} name={'hs' + coat} />;
