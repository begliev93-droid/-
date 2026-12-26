// 6. Сарыарқа (1560-жж.) + 7. Жолда қалған елші (1573) + 8. Опасыз келіссөз: 053–075, E13–E16
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {GAIT_V} from '../lib/s2/horse';
import {Haq30, Haq72, Zhomart36, Zhomart56, Zhomart56h, Esen60, Esen79, Ulzhan55, Scribe, Warrior, Elder, NogaiW,
  cam, P3d, H3d, R3d, Y3d, T3d, Any3d, Hearth3d, Bush3d, Kurgan3d, Air, Sepia, Dolly, aul3, herd3, sm, Light20, scatter, O3,
  army3, TopArmy, AerialField, TopYurt, Volley, Letter, YurtIn20, Throne, Kitab20, Map20, Tu20, Staff, Dust20} from './common21';
import {Sc} from './shotsA';
import {Bow} from '../ep15/sets15';

const kk = () => F() / D();
// шатыр (Баба сұлтанның): ақ, қызыл жиек, ұшы сүйір
export const Tent: React.FC<{x: number; y: number; s: number; empty?: boolean}> = ({x, y, s, empty}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={330} ry={26} fill="rgba(0,0,0,0.25)" />
    <path d="M -300 0 L -260 -220 L 0 -420 L 260 -220 L 300 0 Z" fill="#F2ECDE" stroke="#5A4A3A" strokeWidth={4} /><path d="M 0 -420 L 260 -220 L 300 0 L 60 0 Z" fill="#D8CCB4" />
    <path d="M -260 -220 L 260 -220" stroke="#9A1E24" strokeWidth={18} /><path d="M -300 -10 L 300 -10" stroke="#9A1E24" strokeWidth={12} />
    <path d={empty ? `M -60 0 L -40 -150 L 40 -150 L ${60 + Math.sin(f * 0.1) * 20} 0 Z` : 'M -50 0 L -40 -150 L 40 -150 L 50 0 Z'} fill={empty ? '#3A2A1A' : '#8A1E24'} stroke="#3A1A10" strokeWidth={3} />
    <path d="M 0 -420 L 0 -520" stroke="#5A3A1E" strokeWidth={8} />{!empty && <path d={`M 0 -516 Q 50 ${-510 + Math.sin(f * 0.2) * 8} 90 -500 L 0 -470 Z`} fill="#3A6A3A" />}</g>; };
const steppe = (seed: number, g: 'gold' | 'dry' | 'dusk' = 'gold') => scatter(260, 3200, seed, g);
// Сарыарқа: сай, бұталы дала
const ravine = (): O3[] => [Any3d(0, 2200, (p) => <g transform={`translate(${p.x},${p.y})`}><path d={`M ${-3000 * p.k} 0 Q ${-1000 * p.k} ${40 * p.k} 0 ${10 * p.k} Q ${1200 * p.k} ${-20 * p.k} ${3000 * p.k} ${20 * p.k} L ${3000 * p.k} ${70 * p.k} Q 0 ${90 * p.k} ${-3000 * p.k} ${60 * p.k} Z`} fill="#6A5A34" opacity={0.7} /></g>),
  ...[-1600, -900, 700, 1500, 2300].map((x, i) => Bush3d(x, 1700 + i * 140, '#5A6A34', 1.4))];

export const shotsC: ShotDef[] = [
  // 053 1560-жж.: карта — Сарыарқа, Есіл, Тобыл; Көшім шабуылы тойтарылады
  {s: '053', r: () => { const k = kk(); return <><Map20 zoom={[1000, 260, 1.0]} zoom2={[1050, 200, 1.35]} zk={k} pins={['isker', 'saryarka', 'ulytau', 'turk']} hi={['saryarka']} khan={1}
    routes={[{pts: [[58.0, 68.6], [55.0, 68.8], [52.5, 69.5]], c: '#3A3A2A', prog: sm(k * 2), w: 10}, {pts: [[50.0, 70.0], [52.8, 69.2], [54.8, 68.9]], c: '#2A7AB8', prog: sm(k * 2 - 0.8), w: 12}]} tag="1560-жж.: Сарыарқаның солтүстігі" />
    <KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /><NameTag name="КӨШІМ" role="Сібір ханы" at={wf('053', 'Көшім')} align="right" /></>; } },
  // 054 жау келе жатқан дала; Жомарт атта, артында жүз жігіт — айналып түсіру
  {s: '054', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 25], dist: [1200, 1000], h: 220, cz: 200}); return <><Sc id="s54" t="day" mount="blue" g="dry" c={c} objs={[...steppe(81, 'dry'), ...ravine(),
    R3d(Zhomart36, 0, 0, 100, 'stand', {coat: '#221A16', tack: {blanket: '#2A5A8A'}}, {emo: 'determined', A: {sh: [[0, 40], [20, 150]], el: 20, hand: 'point'}}, 1, 'zh'),
    ...army3({X: -300, Z: 2300, rows: 6, cols: 12, dx: 380, dz: 300, hd: 100, gait: 0, f: 0, seed: 41, flagEvery: 12}), ...[[-500, 500, 3], [400, 700, 5], [-900, 900, 1]].map(([x, z, i]) => R3d(Warrior as any, x, z, 100, 'stand', {coat: ['#7A4A2A', '#E4E0D8', '#A0522D'][i % 3], dapple: i === 5}, {i, emo: 'determined'} as any, 0.9, 'w54' + i)),
    Any3d(0, 9000, (p) => <Dust20 x={p.x} y={p.y} w={1800} k={1.4} />)]} /><NameTag name="ЖОМАРТ" role="36 жаста, жүзбасы" at={8} /></>; } },
  // E13 Жомарт: «Һа-а-ай!» — төменнен, ат шаба жөнеледі
  {s: 'E13', r: () => { const k = kk(); const c = cam(k, {ang: [-20, -5], dist: [800, 1000], h: 160, cx: F() * 18, cz: 100}); return <Sc id="e13" t="day" mount="blue" g="dry" c={c} objs={[...steppe(83, 'dry'),
    R3d(Zhomart36, F() * 18, 100, 90, 'gallop', {coat: '#221A16', dust: true, tack: {blanket: '#2A5A8A'}}, {emo: 'rage', A: {sh: 160, el: 10, hand: 'grip'}}, 1, 'zh2'),
    ...army3({X: -400 + F() * 18, Z: 2200, rows: 3, cols: 8, dx: 320, dz: 400, hd: 90, gait: 2, f: 0, seed: 43}), R3d(Warrior as any, -500 + F() * 18, 600, 90, 'gallop', {coat: '#E4E0D8', dapple: true, dust: true}, {i: 2, emo: 'rage'} as any, 0.9, 'w13a'), R3d(Warrior as any, -900 + F() * 18, 900, 90, 'gallop', {coat: '#A0522D', points: 'self', dust: true}, {i: 5, emo: 'determined'} as any, 0.9, 'w13b')]} />; } },
  // 055 Хақназар төбе басында — камера көтеріліп айналады
  {s: '055', r: () => { const k = kk(); const c = cam(k, {ang: [20, -25], dist: [1400, 1100], h: [100, 500], cz: 200}); return <Sc id="s55" t="day" mount="blue" g="dry" c={c} objs={[...steppe(85, 'dry'), Kurgan3d(0, 300, 900, 260, '#A8986A'),
    {X: 0, Z: 300, Y: 270, hd: 200, r: (p) => <Haq30 x={p.x} y={p.y} s={p.k} yaw={p.yaw} emo="stern" A={{sh: [[0, 20], [20, 100]], el: 10, hand: 'open'}} />}, {X: 300, Z: 330, Y: 250, r: (p) => <Tu20 x={p.x} y={p.y} s={p.k * 1.2} />}]} />; } },
  // 056 шайқас: төбеден — екі әскер, шаң, жау шегінеді
  {s: '056', r: () => { const k = kk(); return <><Air k={k} x={[300, 900]} y={[-60, 0]} rot={[-8, 4]} z={[1.1, 0.95]}><AerialField id="a56" g="dry" />
    <TopArmy x={-150} y={-150} rows={14} cols={8} dx={46} dy={110} v={4} seed={51} flagEvery={25} />
    <g transform={`translate(${780 + 3 * F()},40) scale(-1,1)`}><TopArmy x={0} y={0} rows={10} cols={7} dx={46} dy={110} v={-2 + 5 * sm(k * 2)} team="sib" seed={53} flagEvery={25} flag="#3A3A2A" /></g></Air>
    <Light20 id="l56" t="day" sun={[1600, 200]} haze={0.3} vig={0.5} /><KeyWord text="ҚАЙТА ЖАҢҒЫРТУ" at={10} size={44} y={1010} accent="#E8A13A" /></>; } },
  // 057 Жомарт ентігін басып (шаң, аттың үстінде)
  {s: '057', r: () => { const k = kk(); const c = cam(k, {ang: [-20, -5], dist: [760, 680], h: 300, cx: 0, cz: 0}); return <Sc id="s57" t="day" mount="blue" g="dry" haze={0.5} c={c} objs={[...steppe(87, 'dry'),
    R3d(Zhomart36, 0, 0, 120, 'stand', {coat: '#221A16', snort: 1, tack: {blanket: '#2A5A8A'}}, {emo: 'angry', A: {sh: 40, el: 60, hand: 'grip'}}, 1, 'zh3'), Any3d(-400, 1800, (p) => <Dust20 x={p.x} y={p.y} w={1600} k={1.6} />)]} />; } },
  // E14 Жомарт: «Һух...»
  {s: 'E14', r: () => { const c = cam(kk(), {ang: -8, dist: 520, h: 420, cx: 0, cz: 0}); return <Sc id="e14" t="day" mount="blue" g="dry" haze={0.5} c={c} objs={[...steppe(87, 'dry'), R3d(Zhomart36, 0, 0, 140, 'stand', {coat: '#221A16', snort: 1}, {emo: 'tired'}, 1, 'zh4')]} />; } },
  // 058 Хақназар жебесін қорамсаққа салады
  {s: '058', r: () => { const k = kk(); const c = cam(k, {ang: [15, -5], dist: [620, 560], h: 260, cx: 0, cz: 300}); return <Sc id="s58" t="day" mount="blue" g="dry" c={c} objs={[...steppe(85, 'dry'), Kurgan3d(0, 900, 900, 200, '#A8986A'), P3d(Zhomart36, -380, 420, 110, {emo: 'think'}),
    P3d(Haq30, 120, 300, 230, {emo: 'calm', A: {sh: [[0, 60], [D() * 0.5, -20]], el: [[0, 90], [D() * 0.5, 150]], hand: 'hold'}, item: <path d="M 0 -150 L 0 120 M -8 -150 L 0 -175 L 8 -150 Z" stroke="#4A3220" strokeWidth={5} fill="#8A9098" />})]} />; } },
  // 059 шекарадағы обаның басында ту (6-сабақ), күн бата
  {s: '059', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 30], dist: [1600, 1400], h: [200, 450], cz: 500}); return <Sc id="s59" t="dusk" mount="blue" g="dusk" sun={[1450, 450]} rays={0.6} c={c} objs={[...steppe(89, 'dusk'), Kurgan3d(0, 500, 1100, 300, '#8A6A44'),
    {X: 0, Z: 500, Y: 310, r: (p) => <Tu20 x={p.x} y={p.y} s={p.k * 1.4} />}, ...herd3(1500, 2000, 6, 400, 9)]} />; } },
  // 060 Ұлжан Жомартты құшақтайды (ауыл)
  {s: '060', r: () => { const k = kk(); const c = cam(k, {ang: [25, -15], dist: [720, 640], h: 280, cx: 0, cz: 300}); return <Sc id="s60" t="gold" mount="snow" c={c} objs={[...steppe(91), ...aul3(0, 1800, 5, 900, 5, {smoke: true}), H3d(-700, 600, 100, {coat: '#221A16', tack: {blanket: '#2A5A8A'}}),
    P3d(Ulzhan55, -60, 300, 120, {emo: 'moved', A: {sh: 70, el: 80, hand: 'open'}, B: {sh: 60, el: 80, hand: 'open'}}), P3d(Zhomart36, 80, 320, 250, {emo: 'warm', A: {sh: 50, el: 60, hand: 'open'}}), P3d(Esen60, 450, 500, 220, {emo: 'smile', item: undefined})]} />; } },
  // E15 Ұлжан: «Аһ...»
  {s: 'E15', r: () => { const c = cam(kk(), {ang: [-6, 4], dist: 420, h: 240, cx: -60, cz: 300}); return <Sc id="e15" t="gold" mount="snow" c={c} objs={[...steppe(91), P3d(Ulzhan55, -60, 300, 170, {emo: 'moved', A: {sh: 30, el: 120, hand: 'chest'}})]} />; } },
  // 061 алпысқа таяу Есен жымияды
  {s: '061', r: () => { const k = kk(); const c = cam(k, {ang: [-15, 0], dist: [600, 520], h: 260, cx: 450, cz: 500}); return <Sc id="s61" t="gold" mount="snow" c={c} objs={[...steppe(91), ...aul3(0, 1800, 5, 900, 5, {smoke: true}), P3d(Esen60, 450, 500, 200, {emo: 'smile'}), P3d(Zhomart36, 80, 320, 140, {emo: 'warm'})]} />; } },
  // 062 1573: карта — Мәскеу → Қазақ ордасы
  {s: '062', r: () => { const k = kk(); return <><Map20 zoom={[500, 250, 0.62]} zoom2={[700, 300, 0.75]} zk={k} pins={['moscow', 'isker', 'turk', 'saray']} hi={['moscow']} khan={1}
    routes={[{pts: [[55.7, 37.7], [55.0, 45.0], [55.4, 55.0], [56.5, 62.0], [55.0, 66.0]], c: '#6A2A2A', prog: sm(k * 1.5), w: 9}]} tag="1573: Третьяк Чебуков" />
    <KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 063 жолда қалған хат, жел ұшырған мөр (төмен, жерге жақын)
  {s: '063', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 10], dist: [420, 360], h: 90, cx: 0, cz: 0}); return <><Sc id="s63" t="dusk" g="dusk" mount="blue" sun={[1450, 470]} c={c} objs={[...steppe(93, 'dusk'),
    Any3d(0, 40, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k}, ${p.k * 0.45})`}><Letter x={0} y={-60} s={1.2} open={0.9} /></g>), Any3d(240 + F() * 2, -60, (p) => <circle cx={p.x} cy={p.y - 14 * p.k} r={20 * p.k} fill="#9A1A1A" stroke="#5A0A0A" strokeWidth={3} />)]} />
    <KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 064 орда: Жомарт хабар әкеледі (тізе бүгіп)
  {s: '064', r: () => { const k = kk(); return <><Dolly k={k} dx={180} z={[1.05, 1.15]} fy={660} back={<YurtIn20 id="i64" orda chest={false} />}
    mid={<g><Throne x={1250} y={860} s={1.0} /><Haq72 x={1250} y={860} s={1.0} pose="sitThrone" yaw={-20} emo="worried" /><Zhomart56 x={700} y={1010} s={1.15} pose="kneel" yaw={50} emo="sad" A={{sh: [[0, 20], [30, 60]], el: 30, hand: 'open'}} /></g>} /><Light20 id="l64" t="gold" sun={[960, 200]} vig={0.6} /></>; } },
  // 065 Хақназар хатшыға нұсқайды
  {s: '065', r: () => { const k = kk(); return <><Dolly k={k} dx={-160} z={[1.15, 1.25]} fy={700} back={<YurtIn20 id="i65" orda chest={false} />}
    mid={<g><Haq72 x={1250} y={1010} s={1.15} yaw={-40} emo="determined" A={{sh: [[0, 20], [20, 80]], el: 10, hand: 'point'}} /><Scribe x={640} y={1010} s={1.1} pose="sitX" yaw={40} pitch={0.10} emo="think" A={{sh: [[0, 50], [20, 56], [40, 50], [60, 56]], el: 80, hand: 'pinch'}} />
      <g transform="translate(860,960) scale(0.5)"><Kitab20 x={0} y={0} s={1} write={sm(k * 1.5)} /></g></g>} /><Light20 id="l65" t="gold" sun={[960, 200]} vig={0.6} /></>; } },
  // 066 шабарман атқа қонып, шаба жөнеледі (7-сабақ) — айналу
  {s: '066', r: () => { const k = kk(); const x = Math.max(0, F() - 40) * 14; const c = cam(k, {ang: [-40, 40], dist: [1300, 1600], h: 260, cx: [0, 1200]}); return <Sc id="s66" t="gold" mount="blue" c={c} objs={[...steppe(95), ...aul3(-400, 2000, 4, 800, 9, {smoke: true}),
    R3d(Warrior as any, x, 200, 90, F() < 40 ? 'stand' : 'gallop', {coat: '#A0522D', points: 'self', dust: true, tack: {blanket: '#2A5A8A'}}, {i: 7, emo: 'determined'} as any, 0.95, 'cr')]} />; } },
  // 067 1570-жж. соңы: карта — Бұхара, Ташкент, Түркістан
  {s: '067', r: () => { const k = kk(); return <><Map20 zoom={[1000, 900, 1.3]} zoom2={[1000, 880, 1.5]} zk={k} pins={['bukhara', 'tashkent', 'turk', 'samar', 'sauran']} hi={['bukhara', 'tashkent']} khan={1} tag="1570-жж. соңы" />
    <KeyWord text="АБДОЛЛА ХАН ⟷ БАБА СҰЛТАН" at={wf('067', 'Бұхарадағы')} size={50} y={190} accent="#E8A13A" /></>; } },
  // 068 1580: Баба сұлтанның шатыры алыстан (кешкі дала)
  {s: '068', r: () => { const k = kk(); const c = cam(k, {ang: [10, -10], dist: [2200, 1700], h: 260, cz: 1500}); return <><Sc id="s68" t="dusk" g="dusk" mount="snow" sun={[1450, 460]} c={c} objs={[...steppe(97, 'dusk'), Any3d(0, 2400, (p) => <Tent x={p.x} y={p.y} s={p.k * 1.6} />),
    ...army3({X: 0, Z: 3300, rows: 2, cols: 10, dx: 320, dz: 400, hd: 100, gait: 0, f: 0, team: 'mog', seed: 71, flagEvery: 6, flag: '#3A6A3A'})]} /><KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 069 Жомарт ханның атының тізгінін ұстайды
  {s: '069', r: () => { const k = kk(); const c = cam(k, {ang: [-25, -5], dist: [900, 800], h: 280, cx: 0, cz: 300}); return <><Sc id="s69" t="gold" mount="snow" c={c} objs={[...steppe(99), ...aul3(0, 2200, 5, 1000, 11, {smoke: true}),
    H3d(100, 300, 90, {coat: '#E4E0D8', dapple: true, blaze: 'blaze', tack: {blanket: '#1E4A6A', orn: '#E2B84A'}, reins: 'down'}), P3d(Zhomart56, 420, 260, 250, {emo: 'worried', A: {sh: 50, el: 30, hand: 'grip'}}), P3d(Haq72, -350, 360, 120, {emo: 'calm'})]} />
    <NameTag name="ЖОМАРТ" role="56 жаста" at={8} /></>; } },
  // 070 қартайған Хақназар атқа қонады
  {s: '070', r: () => { const k = kk(); const c = cam(k, {ang: [20, -15], dist: [1000, 900], h: 240, cx: 0, cz: 300}); const up = sm((k - 0.25) * 3);
    return <Sc id="s70" t="gold" mount="snow" c={c} objs={[...steppe(99), ...aul3(0, 2200, 5, 1000, 11, {smoke: true}),
      up < 0.5 ? H3d(100, 300, 90, {coat: '#E4E0D8', dapple: true, blaze: 'blaze', tack: {blanket: '#1E4A6A', orn: '#E2B84A'}}) : R3d(Haq72, 100 + Math.max(0, k - 0.7) * 1200, 300, 90, k > 0.7 ? 'walk' : 'stand', {coat: '#E4E0D8', dapple: true, blaze: 'blaze', tack: {blanket: '#1E4A6A', orn: '#E2B84A'}}, {emo: 'determined'}, 0.9, 'hq'),
      ...(up < 0.5 ? [P3d(Haq72, -150, 260, 100, {emo: 'determined', A: {sh: 80 * up * 2, el: 20, hand: 'grip'}})] : []), P3d(Zhomart56, 450, 220, 240, {emo: 'worried'})]} />; } },
  // 071 сепия: бос шатыр, құлаған ту — БАЯУ АЛЫСТАУ
  {s: '071', r: () => { const k = kk(); const c = cam(k, {ang: [0, 12], dist: [700, 2000], h: [200, 900], cz: 0}); return <><Sepia id="sp71" k={0.9}><Sc id="s71" t="grey" g="dry" mount="blue" sun={false} c={c} objs={[...steppe(101, 'dry'), Any3d(0, 300, (p) => <Tent x={p.x} y={p.y} s={p.k * 1.4} empty />),
    Any3d(500, 100, (p) => <g transform={`translate(${p.x},${p.y}) rotate(80) scale(${p.k})`}><Tu20 x={0} y={0} h={520} c="#1E4A6A" /></g>)]} /></Sepia><KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 072 Жомарт жерге тізерлеп, бөркін алады
  {s: '072', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 10], dist: [700, 600], h: 240, cx: 0, cz: 200}); return <Sc id="s72" t="grey" g="dry" mount="blue" sun={false} c={c} objs={[...steppe(103, 'dry'), Any3d(200, 1600, (p) => <Tent x={p.x} y={p.y} s={p.k * 1.4} empty />),
    P3d(Zhomart56, 0, 200, 170, {pose: k < 0.3 ? 'stand' : 'kneel', hatOff: sm((k - 0.3) * 3), emo: 'cry', A: {sh: [[0, 10], [D() * 0.35, 80]], el: 90, hand: 'hold'}})]} />; } },
  // E16 Жомарт: «Ох...»
  {s: 'E16', r: () => { const c = cam(kk(), {ang: [-6, 4], dist: 460, h: 160, cx: 0, cz: 200}); return <Sc id="e16" t="grey" g="dry" mount="blue" sun={false} c={c} objs={[...steppe(103, 'dry'), P3d(Zhomart56h, 0, 200, 180, {pose: 'kneel', emo: 'cry', pitch: 0.12})]} />; } },
  // 073 сексенге таяу Есен таяғына сүйенген
  {s: '073', r: () => { const k = kk(); const c = cam(k, {ang: [25, 10], dist: [700, 620], h: 260, cx: 300, cz: 300}); return <><Sc id="s73" t="grey" g="dry" mount="blue" sun={false} c={c} objs={[...steppe(103, 'dry'), P3d(Zhomart56h, -100, 200, 140, {pose: 'kneel', emo: 'sad'}),
    P3d(Esen79, 300, 300, 230, {emo: 'sad', B: {sh: 16, el: 20, hand: 'grip'}, itemB: <g transform="translate(0,-90)"><Staff r={-6} /></g>})]} /><NameTag name="ЕСЕН" role="79 жаста" at={8} /></>; } },
  // 074 бірнеше ту қайта көтеріледі (Шығай хан)
  {s: '074', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 15], dist: [1600, 1400], h: [200, 350], cz: 600}); return <><Sc id="s74" t="dawn" g="gold" mount="snow" sun={[420, 420]} rays={0.6} c={c} objs={[...steppe(105), ...army3({X: 0, Z: 2000, rows: 4, cols: 14, dx: 300, dz: 400, hd: 100, gait: 0, f: 0, seed: 77}),
    ...[-900, -300, 300, 900].map((x, i) => Any3d(x, 700, (p) => <g transform={`translate(${p.x},${p.y}) rotate(${80 * (1 - sm(k * 2 - i * 0.2))}) scale(${p.k * 1.2})`}><Tu20 x={0} y={0} h={560} c={['#2A7AB8', '#B8302A', '#2A6A4A', '#D9AE4A'][i]} /></g>))]} />
    <KeyWord text="ДЕРЕК" at={10} size={56} y={1000} accent="#E8A13A" /><NameTag name="ШЫҒАЙ ХАН" role="1580–1582" at={wf('074', 'Шығай')} /></>; } },
  // 075 түнгі от, жұлдыздар; Есен мен Жомарт (8-сабақ)
  {s: '075', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 20], dist: [1100, 1000], h: 300, cz: 200}); return <Sc id="s75" t="night" g="night" mount="snow" sun={[1500, 170]} c={c} objs={[...scatter(200, 2600, 107, 'night'), Hearth3d(0, 200, 1, true),
    P3d(Esen79, -280, 250, 120, {pose: 'sitX', emo: 'think'}), P3d(Zhomart56h, 280, 260, 240, {pose: 'sitX', emo: 'sad'})]} />; } },
];
