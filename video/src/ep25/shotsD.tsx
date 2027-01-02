// 8. Жылдар соғысы (1646) + 9. Соңғы жекпе-жек (1652) + 10. Аманат: 050–067, E14–E18.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Zhangir40, Galdama, Daulet68, Aqan30, Aqan40, Tolganai, Erzhan5, Erzhan17, Warrior, Dz, Elder,
  cam, P3d, R3d, H3d, T3d, Any3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, osc, walk3, life3, folk3, In3,
  Jailau, Map20, YurtIn20, Palace, Dagger, Sepia, Turkestan, FallenFlag3d, EmptyThrone, army3, DZ_FLAG} from './common25';
import {Camel2} from '../ep14/props14';
import {kk, ZH_H, AQ_H, BT_H, dzRiders, gorge3} from './kit25';

const LANCE = <g transform="rotate(180) translate(0,-160)"><path d="M 0 -200 L 0 320" stroke="#5A3A1E" strokeWidth={7} strokeLinecap="round" /><path d="M -7 320 L 0 372 L 7 320 Z" fill="#9AA0A8" stroke="#2A2A2E" strokeWidth={2} /><path d="M -10 300 l 20 0" stroke="#8A1E1E" strokeWidth={8} /></g>;
const GALD_H = {coat: '#9A8A7A', mane: '#4A3A2A', socks: 0, tack: {blanket: '#8A2A1E', orn: '#E8C860'}};
export const shotsD: ShotDef[] = [
  // 050 3D: шекарадағы ауыл; төбеде күзетші қарап тұр; түйелі керуен жолдан бұрылып кетеді
  {s: '050', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-50, -20], dist: [1500, 1250], h: [300, 260], cz: 500});
    return <><Sc id="s50" t="gold" mount="snow" sun={[1450, 380]} c={c} objs={[...scatter(240, 3500, 50), ...aul3(-900, 1500, 5, 700, 50, {smoke: true}),
      Any3d(300, 300, (p) => <ellipse cx={p.x} cy={p.y} rx={360 * p.k} ry={120 * p.k} fill="#B89A6A" />), P3d(((p: any) => <Warrior i={110} {...p} />) as any, 300, 300, 110, {emo: 'stern', A: {sh: 14, el: 40, hand: 'hold'}, head: look(55, 0, 14)} as any),
      ...[0, 1, 2, 3].map((i) => Any3d(1200 - f * 2.2 + i * 260, 1100 + f * 1.6 - i * 60, (p) => <Camel2 x={p.x} y={p.y} s={p.k * 0.9} facing={-1} walk={f * 0.05 + i * 0.25} load={i % 2 ? 'chest' : 'felt'} />)),
      ...life3(-900, 1200, 6, 500, 50, f)]} /><Light20 id="l50" t="gold" sun={[1450, 380]} /></>; } },
  // 051 2D киіз үй: Толғанай Ақанның белдігін байлайды; Ержан (11) қарап тұр
  {s: '051', r: () => <><Camera z={[1.45, 1.6]} focus={[960, 580]}><YurtIn20 id="y51" lamp={[1450, 480]}>
    <Aqan30 x={1080} y={1010} s={1.12} yaw={-30} emo="calm" A={{sh: 14, el: 30}} B={{sh: 20, el: 30}} head={look(56, -6, 4)} />
    <Tolganai x={860} y={1010} s={1.08} yaw={45} emo="sad" voice="ТОЛҒАНАЙ" A={{sh: osc(50, 60, 20), el: osc(70, 90, 20), hand: 'pinch'}} B={{sh: 50, el: 80, hand: 'pinch'}} head={look(57, 6, 4)} />
    <Erzhan5 x={640} y={1010} s={1.3} yaw={30} emo="sad" A={{sh: fidget(58)}} head={look(58, 0, 6)} /></YurtIn20></Camera></> },
  // E14 жақын: Толғанай «Ех...» — күрсінеді
  {s: 'E14', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><YurtIn20 id="e14" lamp={[1450, 480]}><Tolganai x={960} y={1010} s={1.2} yaw={20} emo="sad" pitch={[[0, -0.04], [20, 0.08]]} A={{sh: 10, el: 60}} B={{sh: 10, el: 60}} /></YurtIn20></Camera></> },
  // 052 2D: Ақан ұлын көтеріп, әйеліне қарайды
  {s: '052', r: () => { const f = F(); const g = Math.min(1, f / 30); return <><Camera z={[1.45, 1.55]} focus={[960, 560]}><YurtIn20 id="y52" lamp={[1450, 480]}>
    <Tolganai x={1300} y={1010} s={1.08} yaw={-45} emo="sad" A={{sh: 20, el: 100, hand: 'chest'}} head={look(59, 0, 4)} />
    <Aqan30 x={960} y={1010} s={1.12} yaw={-35} emo="warm" voice="АҚАН" A={{sh: 20 + 50 * g, el: 20, hand: 'open'}} B={{sh: 10 + 40 * g, el: 20, hand: 'open'}} head={look(60, -6, 4)} />
    <Erzhan5 x={770} y={1010 - 200 * g} s={1.25} yaw={20} emo="smile" A={{sh: 40, el: 40, hand: 'open'}} B={{sh: 40, el: 40, hand: 'open'}} /></YurtIn20></Camera></>; } },
  // 053 КАРТА: шығыс шекара (Тарбағатай, Жоғарғы Ертіс) жоңғар ықпалына өтеді
  {s: '053', r: () => { const k = kk(); return <><Map20 zoom={[1420, 560, 1.8]} zoom2={[1440, 540, 2.0]} zk={sm(k)} pins={['tarbagatai', 'irtysh', 'dzungar', 'jetisu']} hi={['tarbagatai', 'irtysh']} khan={1}
    routes={[{pts: [[46.6, 85.5], [47.2, 83.0], [48.6, 84.8]], c: '#C8902A', prog: sm(k * 1.6), w: 12}]} /><Light20 id="l53" t="grey" grain={false} vig={0.35} /></>; } },
  // 054 3D: екі әскер беттескен, ортада бос алаң; камера жоғарыдан бүйірге
  {s: '054', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [100, 80], dist: [3200, 2600], h: [900, 600], cz: 0});
    return <Sc id="s54" t="grey" mount="snow" sun={false} haze={0.35} c={c} objs={[...scatter(220, 4200, 54, 'dry' as any),
      ...army3({X: 0, Z: -1100, rows: 4, cols: 12, dx: 260, dz: 340, hd: 0, gait: 0, f, flagEvery: 12, flag: '#1E3A6A', seed: 54}),
      ...dzRiders(0, 1100, 4, 12, 260, 340, 180, 54, 'stand', 0, 0, 'stern'), T3d(0, 1000, 1.5, DZ_FLAG, 800), T3d(0, -1000, 1.5, '#1E3A6A', 800)]} />; } },
  // 055 3D: 17 жасар Ержан әкесінің атының жанында; жау жаққа нұсқайды
  {s: '055', r: () => { const k = kk(); const c = cam(k, {ang: [50, 30], dist: [1000, 850], h: 240, cx: 120, cz: -950});
    return <Sc id="s55" t="grey" mount="snow" sun={false} haze={0.3} c={c} objs={[...scatter(220, 3500, 55, 'dry' as any),
      R3d(Aqan40, 0, -1000, 0, 'stand', AQ_H, {emo: 'stern', head: look(61, 20, 8)}, 1, 'aq55'),
      P3d(Erzhan17, -260, -1060, 60, {emo: 'surprised', voice: 'ЕРЖАН', A: {sh: [[0, 20], [30, 90]], el: 10, hand: 'point'}, head: look(62, -10, 8)} as any),
      ...army3({X: 0, Z: -2300, rows: 2, cols: 8, dx: 260, dz: 340, hd: 0, gait: 0, f: 0, seed: 55}), ...dzRiders(0, 1200, 2, 8, 280, 340, 180, 55, 'stand', 0, 0, 'stern')]} />; } },
  // E15 жақын: Ержан «Ой!» — таңғалады
  {s: 'E15', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="grey" id="e15" camp="none" mount="alatau"><Erzhan17 x={960} y={1010} s={1.2} yaw={25} emo="surprised" pitch={-0.05} A={{sh: 30, el: 100, hand: 'chest'}} /></Jailau></Camera><Light20 id="le15" t="grey" grain={false} /></> },
  // 056 2D: Ақан (40) алаңға қарап тұр, қабағы түйілген; ұлына сөйлейді
  {s: '056', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 560]}><Jailau t="grey" id="j56" camp="none" mount="alatau">
    <Aqan40 x={840} y={1010} s={1.12} yaw={40} emo="stern" voice="АҚАН" A={{sh: [[0, 10], [40, 30]], el: 60, hand: 'open'}} head={look(63, 6, 4)} />
    <Erzhan17 x={1180} y={1010} s={1.06} yaw={-40} emo="think" A={{sh: fidget(64)}} head={look(64, -4, 4)} /></Jailau></Camera>
    <NameTag name="АҚАН" role="40 жаста" at={6} /><NameTag name="ЕРЖАН" role="17 жаста" at={50} align="right" /><Light20 id="l56" t="grey" grain={false} /></> },
  // 057 3D: алаң ортасында екі салт атты — Жәңгір мен Ғалдама — найзаларын ұстап жақындасады; екі жақ үнсіз
  {s: '057', r: () => { const k = kk(); const f = F(); const d = Math.min(f, 120) * 2.2; const c = cam(k, {ang: [90, 60], dist: [1500, 1100], h: [260, 220], cz: 0});
    return <><Sc id="s57" t="grey" mount="snow" sun={false} haze={0.3} c={c} objs={[...scatter(220, 4000, 57, 'dry' as any),
      R3d(Zhangir40, 0, -600 + d, 0, f < 120 ? 'walk' : 'stand', ZH_H, {emo: 'determined', A: {sh: 40, el: 30, hand: 'hold'}, item: LANCE}, 1, 'zh57'),
      R3d(Galdama, 0, 600 - d, 180, f < 120 ? 'walk' : 'stand', GALD_H, {emo: 'angry', A: {sh: 40, el: 30, hand: 'hold'}, item: LANCE}, 1, 'gd57'),
      ...army3({X: 0, Z: -1500, rows: 3, cols: 12, dx: 260, dz: 340, hd: 0, gait: 0, f, seed: 57}), ...dzRiders(0, 1500, 3, 12, 260, 340, 180, 57, 'stand', 0, 0, 'stern')]} />
      <NameTag name="ҒАЛДАМА" role="17 жасар жоңғар батыры (дәстүр)" at={30} c="#C8902A" align="right" /></>; } },
  // 058 СЕПИЯ: ханның туы иіліп жерге түседі → Түркістан, кешкі күмбез
  {s: '058', r: () => { const k = kk(); const f = F(); if (k < 0.5) { const q = k / 0.5; const c = cam(q, {ang: [-20, 0], dist: [800, 700], h: 180, cz: 200});
      return <Sepia id="sp58" k={0.85}><Sc id="s58" t="grey" mount="blue" sun={false} c={c} objs={[...scatter(220, 3000, 58, 'dry' as any), q < 0.5 ? Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k}) rotate(${q * 2 * 80})`}><path d="M 0 0 L 0 -520" stroke="#4A2E18" strokeWidth={12} /><path d="M 0 -520 Q 100 -500 180 -480 L 180 -380 Q 100 -400 0 -420 Z" fill="#1E3A6A" /></g>) : FallenFlag3d(0, 300, '#1E3A6A'),
        H3d(-400, 600, 100, {gait: 'stand', ...ZH_H, head: -20})]} /></Sepia>; }
    return <><Camera z={[1.0, 1.15]} focus={[1060, 560]}><Turkestan t="dusk" id="tk58" near /></Camera><NameTag name="ТҮРКІСТАН" role="Ясауи кесенесінің маңы" at={Math.round(D() * 0.55)} /><Light20 id="l58" t="dusk" sun={[1500, 520]} grain={false} /></>; } },
  // E16 жақын: Ақан «Аһ!» — қайғырады
  {s: 'E16', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="grey" id="e16" camp="none" mount="alatau"><Aqan40 x={960} y={1010} s={1.2} yaw={15} emo="sad" pitch={[[0, -0.05], [10, 0.1]]} A={{sh: 20, el: 110, hand: 'chest'}} /></Jailau></Camera><Light20 id="le16" t="grey" grain={false} /></> },
  // 059 САБАҚ 9 (3D кеш): иесіз ат алаңда тұр, жерде сынған найза; камера айналады
  {s: '059', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 40], dist: [1000, 900], h: [200, 260], cz: 300});
    return <Sc id="s59" t="dusk" g="dry" mount="blue" sun={[1450, 470]} haze={0.35} c={c} objs={[...scatter(220, 3000, 59, 'dry' as any), H3d(0, 300, 120, {gait: 'graze', ...ZH_H}),
      Any3d(300, 400, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -260 0 L 200 -10" stroke="#5A3A1E" strokeWidth={7} /><path d="M 240 -12 L 300 -14" stroke="#5A3A1E" strokeWidth={7} /></g>)]} />; } },
  // 060 3D ІШКІ: бос тақ, бүктелген ту
  {s: '060', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 15], dist: [1000, 800], h: 300, cz: 500});
    return <In3 c={c} back={<Palace id="pl60" throne={false} dark={0.3} rays={false} />} objs={[Any3d(0, 650, (p) => <EmptyThrone x={p.x} y={p.y} s={p.k} />),
      Any3d(260, 560, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><rect x={-80} y={-30} width={160} height={30} rx={8} fill="#1E3A6A" stroke="#0E1A3A" strokeWidth={3} /><path d="M -120 -10 L 160 -10" stroke="#4A2E18" strokeWidth={10} /></g>)]} />; } },
  // 061 2D кешкі ауыл: 68 жасар Дәулет қанжарды 40 жасар Ақанға ұсынады
  {s: '061', r: () => { const f = F(); const g = Math.min(1, f / 60); return <><Camera z={[1.45, 1.6]} focus={[960, 580]}><Jailau t="dusk" id="j61" camp="aul" mount="alatau">
    <Daulet68 x={800} y={1010} s={1.1} yaw={45} emo="warm" voice="ДӘУЛЕТ" A={{sh: 20 + 50 * g, el: 30, hand: 'hold'}} item={<g transform="rotate(-90)"><Dagger s={1.2} /></g>} head={look(65, 4, 4)} />
    <Aqan40 x={1160} y={1010} s={1.12} yaw={-45} emo="moved" hinge={8} A={{sh: fidget(66)}} head={look(66, -4, 3)} /></Jailau></Camera>
    <NameTag name="ДӘУЛЕТ" role="68 жаста" at={6} /><Light20 id="l61" t="dusk" sun={[1550, 520]} /></>; } },
  // 062 2D: Ақан қанжарды екі қолымен алып, кеудесіне басады
  {s: '062', r: () => { const f = F(); const g = Math.min(1, f / 40); return <><Camera z={[1.6, 1.75]} focus={[1000, 560]}><Jailau t="dusk" id="j62" camp="aul" mount="alatau">
    <Daulet68 x={760} y={1010} s={1.1} yaw={45} emo="warm" A={{sh: 20, el: 40}} head={look(67, 4, 3)} />
    <Aqan40 x={1100} y={1010} s={1.12} yaw={-40} emo="moved" voice="АҚАН" pitch={0.08 * g} A={{sh: 60 - 20 * g, el: 60 + 50 * g, hand: 'hold'}} B={{sh: 60 - 20 * g, el: 60 + 50 * g, hand: 'hold'}} item={<g transform="rotate(0)"><Dagger s={1.2} /></g>} head={look(68, -4, 3)} /></Jailau></Camera><Light20 id="l62" t="dusk" sun={[1550, 520]} /></>; } },
  // E17 жақын: Ақан «Ох...» — көзін жұмып, күрсінеді
  {s: 'E17', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="dusk" id="e17" camp="aul" mount="alatau"><Aqan40 x={960} y={1010} s={1.2} yaw={-15} emo="moved" pitch={[[0, 0], [20, 0.08]]} A={{sh: 30, el: 110, hand: 'hold'}} item={<Dagger s={1.2} />} /></Jailau></Camera><Light20 id="le17" t="dusk" sun={[1550, 520]} /></> },
  // 063 2D: Ержан атасының қасына келіп отырады, сұрайды
  {s: '063', r: () => { const f = F(); const g = Math.min(1, f / 40); return <><Camera z={[1.5, 1.6]} focus={[960, 780]}><Jailau t="dusk" id="j63" camp="aul" mount="alatau">
    <Daulet68 x={800} y={1020} s={1.08} yaw={40} pose="sitX" emo="warm" head={look(69, 4, 4)} A={{sh: 10, el: 60}} />
    <Erzhan17 x={1300 - 200 * g} y={1020} s={1.06} yaw={-50} pose={g < 1 ? 'walk' : 'sitX'} emo="think" voice="ЕРЖАН" A={{sh: fidget(70)}} head={look(70, -4, 4)} /></Jailau></Camera><Light20 id="l63" t="dusk" sun={[1550, 520]} /></>; } },
  // 064 2D: Дәулет немересінің басынан сипайды
  {s: '064', r: () => <><Camera z={[1.55, 1.65]} focus={[960, 780]}><Jailau t="dusk" id="j64" camp="aul" mount="alatau">
    <Daulet68 x={860} y={1020} s={1.08} yaw={45} pose="sitX" emo="warm" voice="ДӘУЛЕТ" A={{sh: 70, el: [[0, 30], [15, 45], [30, 30], [45, 45], [60, 30]], hand: 'open'}} head={look(71, 4, 4)} />
    <Erzhan17 x={1100} y={1020} s={1.06} yaw={-45} pose="sitX" emo="warm" pitch={0.06} A={{sh: 10, el: 60}} head={look(72, -4, 3)} /></Jailau></Camera><Light20 id="l64" t="dusk" sun={[1550, 520]} /></> },
  // E18 жақын: Ержан «Па-шіркін!» — көзі жайнайды
  {s: 'E18', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="dusk" id="e18" camp="aul" mount="alatau"><Erzhan17 x={960} y={1010} s={1.2} yaw={-20} emo="joy" pitch={-0.05} A={{sh: 50, el: 60, hand: 'fist'}} /></Jailau></Camera><Light20 id="le18" t="dusk" sun={[1550, 520]} /></> },
  // 065 САБАҚ 10 (3D кеш): үш ұрпақ қатар тұр; айналада ауыл балалары; камера алыстайды
  {s: '065', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-15, 20], dist: [700, 1400], h: [180, 300], cz: 300});
    return <Sc id="s65" t="dusk" mount="blue" sun={[1450, 470]} rays={0.6} c={c} objs={[...scatter(220, 3000, 65), ...aul3(0, 1600, 6, 1100, 65, {smoke: true}), ...herd3(1400, 1500, 5, 400, 65),
      P3d(Daulet68, -220, 300, 180, {emo: 'warm', head: look(73, 0, 8), A: {sh: fidget(73)}} as any), P3d(Aqan40, 0, 330, 180, {emo: 'calm', head: look(74, 0, 8), A: {sh: 30, el: 100, hand: 'hold'}, item: <Dagger sheath s={1.1} />} as any),
      P3d(Erzhan17, 220, 310, 180, {emo: 'smile', head: look(75, 0, 8), A: {sh: fidget(75)}} as any), ...life3(0, 900, 8, 700, 65, f)]} />; } },
  // 066 3D ТҮН: шатқалдағы ор, үстінде жұлдыздар; камера баяу өтеді
  {s: '066', r: () => { const k = kk(); const c = cam(k, {ang: [160, 200], dist: [1800, 1600], h: [300, 260], cz: 300});
    return <><Sc id="s66" t="night" g="night" mount="blue" sun={false} c={c} objs={[...scatter(200, 3500, 66, 'night' as any), ...gorge3(c, 900, -800, 3800, true, 1)]} /><Light20 id="l66" t="night" vig={0.6} /></>; } },
  // 067 ЖАЗЫЛ: кешкі дала, хан ордасы
  {s: '067', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 540]}><Jailau t="dusk" id="j67" camp="orda" mount="alatau" rays={0.6} /></Camera><Light20 id="l67" t="dusk" sun={[1450, 470]} grain={false} /></> },
];
