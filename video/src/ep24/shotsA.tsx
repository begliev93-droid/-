// 0. Ілмек + 1. Ақ киіз (1598) + 2. Түркістандағы орда + 3. Ташкент үшін (1607): 001–019, E01–E04.
// Камера-микс: 3D айналу (кейіпкерлер бетімен/жанымен, жүреді) / 2D жақындау-алыстау / карта.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Esim33, Esim60, Erbol42, Zhomart74, Bakai, Zhalantos, Daulet23, ShahSaid, Warrior, Elder, Bi, BukharaW, Smith,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, army3, btroops3,
  YurtIn20, Jailau, Map20, Raise, Dagger, Palace, Dastarkhan, Lamp, Bow, Bazaar, Scroll, Dust20,
  osc, walk3, life3, In3, Wall3d, Yasawi3d, Turkestan, Carpet3d} from './common24';
import {STAFF} from '../ep22/shotsA';

const kk = () => F() / D();
// Есімнің ақ боз аты
export const EH = {coat: '#E4DED2', mane: '#BEB6A8', socks: 0, tack: {blanket: '#7A1E24', orn: '#D9AE4A'}};
export const BH = {coat: '#8A5A2E', blaze: 'blaze' as const, socks: 1};
// мыс қазан
export const Kazan: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -60 -40 Q -66 30 0 36 Q 66 30 60 -40 Z" fill="#B8743A" stroke="#4A2A10" strokeWidth={4} />
  <ellipse cx={0} cy={-40} rx={62} ry={14} fill="#8A5428" stroke="#4A2A10" strokeWidth={4} /><path d="M -62 -36 q -18 -4 -16 12 M 62 -36 q 18 -4 16 12" stroke="#4A2A10" strokeWidth={6} fill="none" /><path d="M -40 -10 Q -30 20 -6 26" stroke="#F2C080" strokeWidth={5} fill="none" opacity={0.5} /></g>;
// орда іші (3D) — билер шеңбері
export const ORDA = (id: string) => <YurtIn20 id={id} orda lamp={[1450, 480]} />;
export const biRing = (cx: number, cz: number, n: number, R: number, seed: number, skip = -1) => Array.from({length: n}).filter((_, i) => i !== skip).map((_, i) => { const a = (i / n) * Math.PI * 2 + 0.3;
  return P3d(((p: any) => <Bi i={seed + i} {...p} />) as any, cx + Math.sin(a) * R, cz + Math.cos(a) * R * 0.8, (a * 180) / Math.PI + 180, {pose: 'sitX', emo: 'calm', head: look(seed + i, 0, 14), A: {sh: fidget(seed + i), el: osc(20, 50, 60 + i * 7)}} as any, 0.95); });

export const shotsA: ShotDef[] = [
  // 001 ІЛМЕК 3D (түн): алыста қала өртенеді (түтін, жалын), төбеде жалғыз салт атты тоқтайды; камера айналып, бетін көрсетеді
  {s: '001', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-18, 12], dist: [1400, 1000], h: [300, 250], cz: 300});
    return <><Sc id="s1" t="night" g="night" mount="blue" sun={false} c={c} objs={[...scatter(220, 3000, 1, 'night' as any),
      Wall3d(0, 3400, 1.6, {city: 'tashkent', gate: 0, seed: 11}),
      Any3d(0, 3500, (p) => <g transform={`translate(${p.x},${p.y - 300 * p.k * 1.6}) scale(${p.k * 3.2})`}><ellipse cx={0} cy={0} rx={300} ry={70} fill="#E8642A" opacity={0.35 + 0.1 * Math.sin(f * 0.4)} />{Array.from({length: 8}).map((_, i) => { const t = ((f * 0.6 + i * 26) % 200) / 200; return <circle key={i} cx={-280 + i * 80 + t * 50} cy={-40 - t * 420} r={40 + t * 90} fill="#3A3030" opacity={0.65 * (1 - t)} />; })}
        {[-200, 60, 260].map((x, i) => <path key={i} d={`M ${x - 40} 0 Q ${x - 20} ${-90 - Math.sin(f * 0.5 + i) * 20} ${x} -150 Q ${x + 20} ${-90 - Math.cos(f * 0.5 + i) * 20} ${x + 40} 0 Z`} fill="#FF9A3A" opacity={0.8} />)}</g>),
      R3d(Esim60, 0, 300, 180, k < 0.35 ? 'walk' : 'stand', EH, {emo: k > 0.5 ? 'worried' : 'stern', head: look(1, 0, 10), A: {sh: fidget(1)}}, 1, 'es1')]} />
      <Light20 id="l1" t="night" vig={0.6} /></>; } },
  // 002 3D: Есім хан атта, ту желбірейді, артында жасақ жүріп келеді; камера төменнен жақындайды
  {s: '002', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [35, -15], dist: [1500, 950], h: [140, 200], cz: 250 - f * 1.6});
    return <><Sc id="s2" t="gold" mount="snow" sun={[1450, 430]} rays={0.5} c={c} objs={[...scatter(260, 3000, 2),
      R3d(Esim60, 0, 260 - f * 3.4, 180, 'walk', EH, {emo: 'determined', head: look(2, 0, 10)}, 1, 'es2'), T3d(-230, 600 - f * 3.4, 1.3, '#2A7AB8', 700),
      ...army3({X: 0, Z: 1200, rows: 4, cols: 9, dx: 300, dz: 420, hd: 180, gait: 1, vz: -3.4, f, flagEvery: 12, seed: 2})]} />
      <NameTag name="ЕСІМ ХАН" role="«Еңсегей бойлы ер Есім»" at={wf('002', 'Еңсегей') - 10} /></>; } },
  // 003 КАРТА: Түркістан, Ташкент, Сайрам, Сырдария → шығысқа: Жетісу, Қашқар
  {s: '003', r: () => { const k = kk(); return <><Map20 zoom={[1000, 820, 2.2]} zoom2={[1180, 860, 1.6]} zk={sm(k)} pins={['turk', 'tashkent', 'sairam', 'samar', 'bukhara', 'kyrgyz', 'kashgar']} hi={['turk', 'tashkent', 'sairam']} khan={1} /><Light20 id="l3" t="day" grain={false} vig={0.3} /></>; } },
  // 004 АҚ КИІЗ (2D): Есімді ақ киізге көтереді
  {s: '004', r: () => { const k = kk(); return <><Camera z={[1.1, 1.0]} focus={[900, 640]}><Raise id="r4" grab={k * 3} lift={(k - 0.3) / 0.5} center={((p: any) => <Esim33 {...p} />) as any} kerey={{emo: 'determined'}}
    four={[Bi, Warrior, Bi, Warrior].map((W, i) => (p: any) => <W i={i + 11} {...p} />) as any} /></Camera><Light20 id="l4" t="gold" sun={[1600, 300]} grain={false} />
    <NameTag name="ЕСІМ" role="Шығай ханның ұлы, 33 жаста" at={wf('004', 'Есімді') - 4} align="right" /></>; } },
  // 005 3D ауыл: Ербол шауып келіп атынан түседі де, таяққа сүйенген әкесіне жүгіреді
  {s: '005', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.4); const ride = f < t1; const z0 = 1500 - Math.min(f, t1) * 28;
    const c = cam(k, {ang: [-35, 15], dist: [1450, 1100], h: [240, 210], cz: ride ? z0 - 600 : 650});
    return <><Sc id="s5" t="gold" mount="blue" c={c} objs={[...scatter(240, 2800, 5), ...aul3(0, 2400, 7, 1700, 5, {smoke: true}), ...life3(0, 1500, 9, 900, 5, f), ...herd3(-1900, 2400, 6, 400, 5),
      ride ? R3d(Erbol42, 120, z0, 180, 'gallop', BH, {emo: 'angry'}, 1, 'eb5') : H3d(320, 820, 140, {gait: 'stand', ...BH, head: -10}),
      ...(ride ? [] : [walk3(Erbol42, 160, 800, 200, f - t1, 3.6, {pose: 'run', walkSp: 0.28, emo: 'angry', voice: 'ЕРБОЛ', A: {sh: osc(30, 70, 30), el: 40, hand: 'open'}})]),
      P3d(Zhomart74, -180, 380, 25, {emo: 'calm', head: look(5, -10, 10), ...STAFF} as any)]} />
      <NameTag name="ЕРБОЛ" role="Жомарттың ұлы, 42 жаста" at={wf('005', 'Әке') + 6} /></>; } },
  // E01 жақын (2D): Ербол «Апырай!» — қолын жайады
  {s: 'E01', r: () => <><Camera z={[1.9, 2.05]} focus={[960, 520]}><Jailau t="gold" id="e1" camp="aul" mount="alatau"><Erbol42 x={960} y={1000} s={1.2} yaw={-20} emo="shock" A={{sh: 70, el: 40, hand: 'open'}} B={{sh: 70, el: 40, hand: 'open'}} pitch={-0.06} /></Jailau></Camera><Light20 id="le1" t="gold" sun={[1500, 300]} /></> },
  // 006 (2D): қарт Жомарт таяғына сүйеніп, ұлына басу айтады; камера баяу жақындайды
  {s: '006', r: () => { const k = kk(); return <><Camera z={[1.35, 1.6]} focus={[860, 560]}><Jailau t="gold" id="j6" camp="aul" mount="alatau">
    <Erbol42 x={1340} y={1010} s={1.12} yaw={-50} emo="sad" head={look(6, -6, 5)} A={{sh: fidget(6)}} /><Zhomart74 x={780} y={1000} s={1.1} yaw={35} emo="calm" voice="ЖОМАРТ" {...STAFF} A={{sh: [[0, 10], [50, 50], [D(), 40]], el: [[0, 20], [50, 70]], hand: 'open'}} head={look(7, 6, 5)} /></Jailau></Camera>
    <NameTag name="ЖОМАРТ" role="ауыл ақсақалы, 74 жаста" at={wf('006', 'Тәуекел') - 6} /><Light20 id="l6" t="gold" sun={[1500, 300]} /></>; } },
  // 007 3D ІШКІ: орда; Есім билерге сөйлейді, алдында карта (шиыршық); камера шеңберді айналады
  {s: '007', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 30], dist: [1000, 850], h: 340, cz: 300});
    return <In3 c={c} back={ORDA('y7')} par={0.35} objs={[Carpet3d(0, 300, 520), Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y - 10 * p.k}) scale(${p.k * 1.3})`}><Scroll open={1} seal={false} r={90} /></g>),
      P3d(Esim33, 0, 640, 180, {emo: 'stern', voice: 'ЕСІМ', A: {sh: [[0, 30], [40, 60], [100, 40], [160, 70]], el: 30, hand: 'point'}, head: look(8, 0, 14)}), ...biRing(0, 300, 7, 430, 70, 0), ...guards3(-620, 820, 2, 1240, 180, 7)]} />; } },
  // 008 КАРТА: Самарқан сұр, Ташкент пен Түркістан ерекшеленеді
  {s: '008', r: () => { const k = kk(); const out = sm((k - 0.2) * 3); return <><Map20 zoom={[920, 860, 2.4]} zoom2={[960, 840, 2.8]} zk={sm(k)} pins={['turk', 'tashkent', 'sairam', 'samar', 'bukhara']} hi={out > 0.5 ? ['turk', 'tashkent', 'sairam'] : ['samar']} khan={1} /><Light20 id="l8" t="day" grain={false} vig={0.3} /></>; } },
  // 009 САБАҚ 1 (3D): Есім төбеде, оңтүстікке қарайды; камера жанынан айналып, кең даланы көрсетеді
  {s: '009', r: () => { const k = kk(); const c = cam(k, {ang: [120, 60], dist: [900, 1250], h: [200, 320], cz: 200});
    return <Sc id="s9" t="dusk" mount="snow" sun={[1200, 460]} rays={0.6} c={c} objs={[...scatter(260, 3000, 9), H3d(-480, 560, 120, {gait: 'graze', ...EH}), P3d(Esim33, 0, 200, 160, {emo: 'think', head: look(9, 0, 10), A: {sh: fidget(9)}}), ...aul3(0, -2400, 6, 1500, 9, {smoke: true})]} />; } },
  // 010 2D: Түркістан — Ясауи кесенесіне жақындау; базар, керуен
  {s: '010', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.0, 1.35]} focus={[960, 560]} focus2={[1000, 520]}><Turkestan id="tk10">
    {Array.from({length: 7}).map((_, i) => { const x = ((i * 290 + f * (i % 2 ? 1.6 : -1.4)) % 2200 + 2200) % 2200 - 140; return <Elder key={i} i={i + 3} x={x} y={980 + (i % 3) * 22} s={0.75} pose="walk" yaw={i % 2 ? 60 : -60} emo="calm" />; })}</Turkestan></Camera>
    <NameTag name="ТҮРКІСТАН" role="Қожа Ахмет Ясауи кесенесі" at={wf('010', 'Ясауи') - 20} /><Light20 id="l10" t="day" grain={false} vig={0.3} /></>; } },
  // 011 2D: Түркістан базары; Бақай мыс қазанды көтеріп, Ерболға мақтанады
  {s: '011', r: () => { const k = kk(); return <><Camera z={[1.3, 1.5]} focus={[900, 600]}><Bazaar id="bz11">
    <Bakai x={720} y={1010} s={1.1} yaw={40} emo="laugh" voice="БАҚАЙ" A={{sh: 18, el: 50, hand: 'hold'}} B={{sh: 18, el: 50, hand: 'hold'}} item={<g transform="translate(30,30)"><Kazan s={1.0} /></g>} head={look(11, 4, 6)} />
    <Erbol42 x={1240} y={1010} s={1.1} yaw={-45} emo="smile" A={{sh: fidget(12)}} head={look(12, -4, 5)} /></Bazaar></Camera>
    <NameTag name="БАҚАЙ" role="қарт кәрізші" at={wf('011', 'базары') - 10} /></>; } },
  // E02 (2D жақын): Бақай «Хе-хе!» — иығы селкілдейді
  {s: 'E02', r: () => <><Camera z={[1.9, 2.0]} focus={[900, 520]}><Bazaar id="e2"><Bakai x={900} y={1010} s={1.15} yaw={20} emo="laugh" A={{sh: [[0, 20], [6, 26], [12, 20], [18, 26], [24, 20]], el: 80, hand: 'chest'}} /></Bazaar></Camera></> },
  // 012 3D базар: Ербол қазанды алып көтереді, күледі; айналада саудагерлер мен жұрт
  {s: '012', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-20, 20], dist: [850, 760], h: 240, cz: 300});
    return <In3 c={c} back={<Bazaar id="bz12" />} par={0.4} objs={[...life3(0, 900, 6, 600, 12, f),
      P3d(Erbol42, 120, 300, 230, {emo: 'laugh', voice: 'ЕРБОЛ', A: {sh: [[0, 15], [30, 22]], el: [[0, 40], [30, 55]], hand: 'hold'}, B: {sh: [[0, 15], [30, 22]], el: [[0, 40], [30, 55]], hand: 'hold'}, item: <g transform="translate(30,40)"><Kazan s={0.95} /></g>}),
      P3d(Bakai, -160, 320, 120, {emo: 'smile', head: look(13, 0, 8), A: {sh: osc(20, 60, 30), el: 50, hand: 'open'}})]} />; } },
  // E03 (2D жақын): Ербол «Ха-ха!»
  {s: 'E03', r: () => <><Camera z={[1.9, 2.0]} focus={[1000, 520]}><Bazaar id="e3"><Erbol42 x={1000} y={1010} s={1.15} yaw={-20} emo="laugh" pitch={-0.08} A={{sh: 20, el: 90, hand: 'chest'}} /></Bazaar></Camera></> },
  // 013 2D (кеш): киіз үйдің алдында ақ ту (қаза белгісі); Ербол атасының қанжарын қолына алып, қарап тұр
  {s: '013', r: () => { const k = kk(); return <><Camera z={[1.1, 1.45]} focus={[900, 640]} focus2={[960, 560]}><Jailau t="dusk" id="j13" camp="aul" mount="alatau">
    <g transform="translate(560,1000)"><path d="M 0 0 L 0 -520" stroke="#5A3A1E" strokeWidth={8} /><path d={`M 0 -520 Q 90 ${-500 + Math.sin(F() * 0.1) * 10} 170 -490 L 170 -430 Q 90 -440 0 -460 Z`} fill="#F4F0E6" stroke="#8A8278" strokeWidth={2} /></g>
    <Erbol42 x={1060} y={1010} s={1.15} yaw={-20} emo="sad" pitch={0.12} A={{sh: 40, el: 70, hand: 'hold'}} B={{sh: 30, el: 80, hand: 'open'}} item={<g transform="rotate(-80)"><Dagger s={1.3} /></g>} />
    {[0, 1, 2].map((i) => <Elder key={i} i={i + 20} x={1450 + i * 150} y={990} s={0.95} yaw={-60} emo="sad" pitch={0.1} />)}</Jailau></Camera><Light20 id="l13" t="dusk" sun={[1550, 520]} vig={0.5} /></>; } },
  // 014 САБАҚ 2 (3D): Ясауи кесенесі; камера кең айналады, алдында жұрт жүріп жатыр
  {s: '014', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-35, 25], dist: [2400, 2000], h: [380, 300], cz: 800});
    return <Sc id="s14" t="gold" mount="none" sun={[1550, 420]} rays={0.5} c={c} objs={[...scatter(220, 3200, 14), Yasawi3d(0, 1600, 1.6), ...life3(0, 700, 14, 1100, 14, f), ...guards3(-300, 1350, 2, 600, 180, 14)]} />; } },
  // 015 3D: 1607 — Ташкент қақпасы ашылады, қазақ жасағы шауып кіреді, бұхар сарбаздары қашады
  {s: '015', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [160, 140], dist: [2600, 2300], h: [600, 460], cz: -900});
    return <><Sc id="s15" t="gold" mount="none" c={c} objs={[...scatter(200, 3000, 15), Wall3d(0, -2600, 2, {city: 'tashkent', gate: Math.max(0, 1 - k * 2), defenders: 0.3}), Wall3d(-2600, -2700, 2, {city: 'tashkent', defenders: 0.2, seed: 5}), Wall3d(2600, -2700, 2, {city: 'tashkent', defenders: 0.2, seed: 6}),
      ...army3({X: 0, Z: 200 - f * 13, rows: 4, cols: 9, dx: 300, dz: 380, hd: 0, gait: 2, f, flagEvery: 10, seed: 15}), ...btroops3(0, -2200 - f * 3, 9, 900, 15, 180)]} /><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={960} y={900} w={1400} k={0.6} /></svg></>; } },
  // 016 3D ІШКІ: Ташкент ордасы; жас Шах-Саид тақта, жанында Жалаңтөс батыр тұр; камера айналады
  {s: '016', r: () => { const k = kk(); const c = cam(k, {ang: [20, -25], dist: [800, 700], h: 240, cz: 480});
    return <><In3 c={c} back={<Palace id="pl16" throne={false} />} objs={[Any3d(0, 640, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -170 0 L -170 -340 Q 0 -440 170 -340 L 170 0 Z" fill="#1E3A6A" stroke="#0A1A3A" strokeWidth={5} /><path d="M -200 0 L 200 0 L 200 36 L -200 36 Z" fill="#5A3A22" /></g>),
      P3d(ShahSaid, 0, 620, 180, {pose: 'sitThrone', emo: 'calm', head: look(16, 0, 10)}), P3d(Zhalantos, 280, 560, 230, {emo: 'stern', head: look(17, -10, 8), A: {sh: 10, el: 20, hand: 'fist'}}),
      ...guards3(-560, 700, 2, 0, 135, 16, false, -200), ...guards3(560, 700, 2, 0, 225, 17, false, -200)]} />
      <NameTag name="ЖАЛАҢТӨС БАТЫР" role="Алшын руынан, Ташкенттің аталығы" at={wf('016', 'Жалаңтөс') - 10} align="right" /></>; } },
  // 017 3D: Жалаңтөс жас сұлтанмен базарды аралайды, ұстаға басын изейді; жұрт тірі
  {s: '017', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-60, -30], dist: [1000, 850], h: 240, cx: -200 + f * 1.6, cz: 400});
    return <In3 c={c} back={<Bazaar id="bz17" />} par={0.45} objs={[...life3(0, 1000, 8, 700, 17, f),
      P3d(Smith, 300, 700, 200, {emo: 'smile', A: {sh: osc(40, 120, 22), el: osc(60, 20, 22), hand: 'fist'}}),
      walk3(Zhalantos, -300, 300, 90, f, 1.6, {emo: 'calm', voice: 'ЖАЛАҢТӨС', head: [[0, -30], [60, -20], [120, 20]], A: {sh: [[0, 10], [50, 50], [100, 30]], el: 40, hand: 'open'}}),
      walk3(ShahSaid, -300, 470, 90, f, 1.6, {emo: 'think', head: look(18, -20, 10)})]} />; } },
  // 018 2D: киіз үй; Дәулет есікті ашып жүгіріп кіреді, әкесіне айтады
  {s: '018', r: () => { const k = kk(); const f = F(); const x = 1500 - sm(k * 2.5) * 380; return <><Camera z={[1.2, 1.4]} focus={[1000, 620]}><YurtIn20 id="y18" lamp={[1500, 500]} open={1 - sm(k * 3)}>
    <Daulet23 x={x} y={1010} s={1.1} pose={k < 0.35 ? 'run' : 'stand'} yaw={-40} emo="joy" voice="ДӘУЛЕТ" A={{sh: [[0, 40], [40, 80], [80, 140], [120, 80]], el: 40, hand: 'open'}} />
    <Erbol42 x={680} y={1010} s={1.1} pose="sitX" yaw={35} emo="smile" head={look(19, 10, 6)} A={{sh: 30, el: 70, hand: 'hold'}} item={<g transform="rotate(-20)"><Bow s={0.7} /></g>} /></YurtIn20></Camera>
    <NameTag name="ДӘУЛЕТ" role="Ерболдың ұлы, 23 жаста" at={wf('018', 'Әке') + 6} align="right" /></>; } },
  // E04 (2D жақын): Дәулет «Апырым-ай!» — қолымен иықтың енін көрсетеді
  {s: 'E04', r: () => <><Camera z={[1.85, 2.0]} focus={[1000, 520]}><YurtIn20 id="e4" lamp={[1500, 500]}><Daulet23 x={1000} y={1010} s={1.15} yaw={-15} emo="surprised" A={{sh: [[0, 40], [10, 95]], el: 10, hand: 'open'}} B={{sh: [[0, 40], [10, 95]], el: 10, hand: 'open'}} /></YurtIn20></Camera></> },
  // 019 3D ІШКІ: Ербол садағын жөндейді; ұлына қарап сөйлейді; камера екеуін айналады
  {s: '019', r: () => { const k = kk(); const c = cam(k, {ang: [30, -25], dist: [850, 740], h: 280, cz: 300});
    return <In3 c={c} back={<YurtIn20 id="y19" lamp={[1500, 500]} />} objs={[P3d(Erbol42, -120, 320, 80, {pose: 'sitX', emo: 'warm', voice: 'ЕРБОЛ', A: {sh: 30, el: osc(60, 80, 30), hand: 'hold'}, item: <g transform="rotate(-20)"><Bow s={0.7} /></g>, head: [[0, 20], [40, 10]]}),
      P3d(Daulet23, 200, 380, 250, {pose: 'kneel', emo: 'calm', head: look(20, 0, 6), A: {sh: fidget(20)}})]} />; } },
];
