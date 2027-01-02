// 3. Одақ + 4. Білтелі мылтық + 5. Барлау (1643): 017–033, E05–E09.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Zhangir, Zhalantos, Daulet59, Aqan30, Tolganai, Erzhan5, Warrior, Dz,
  cam, P3d, R3d, H3d, T3d, Any3d, Y3d, aul3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, life3, walk3, osc, In3,
  Jailau, Map20, Samarkand, YurtIn20, Musket, Scroll, army3, AerialField, TopArmy, Yasawi3d, Dust20, DZ_FLAG} from './common25';
import {ORDA} from '../ep24/shotsA';
import {kk, ZH_H, JT_H, AQ_H, gorge3, dzRiders, muskets3, gunRest, gunAim, AIM} from './kit25';

const RAMROD = <g transform="translate(0,-6)"><path d="M 0 0 L 0 -180" stroke="#7A7E84" strokeWidth={4} strokeLinecap="round" /></g>;
export const shotsB: ShotDef[] = [
  // 017 2D Самарқан: Регистан алдында Жалаңтөс Жәңгірді қарсы алады — екеуі бір-біріне жүреді
  {s: '017', r: () => { const k = kk(); const f = F(); const m = Math.min(1, f / 90); return <><Camera z={[1.0, 1.25]} focus={[960, 640]}><Samarkand id="sm17">
    {Array.from({length: 6}).map((_, i) => <Warrior key={i} i={i + 60} x={200 + i * 300} y={930} s={0.7} yaw={i < 3 ? 60 : -60} emo="stern" head={look(60 + i, 0, 12)} />)}
    <Zhangir x={560 + 220 * m} y={1010} s={1.05} yaw={60} pose={m < 1 ? 'walk' : 'stand'} emo="warm" head={look(17, 4, 6)} A={{sh: osc(8, 20, 30)}} />
    <Zhalantos x={1400 - 220 * m} y={1010} s={1.05} yaw={-60} pose={m < 1 ? 'walk' : 'stand'} emo="smile" head={look(18, -4, 6)} A={{sh: [[0, 10], [90, 10], [110, 60]], el: 30, hand: 'open'}} /></Samarkand></Camera>
    <NameTag name="ЖАЛАҢТӨС БАҺАДҮР" role="Самарқан билеушісі" at={wf('017', 'Жалаңтөс') - 6} align="right" /><Light20 id="l17" t="day" grain={false} vig={0.3} /></>; } },
  // 018 2D жақын: Жалаңтөс Жәңгірмен қол алысады
  {s: '018', r: () => <><Camera z={[1.55, 1.7]} focus={[960, 560]}><Samarkand id="sm18" near>
    <Zhangir x={800} y={1010} s={1.1} yaw={55} emo="warm" A={{sh: 52, el: 20, hand: 'grip'}} head={look(19, 6, 4)} />
    <Zhalantos x={1130} y={1010} s={1.1} yaw={-55} emo="smile" voice="ЖАЛАҢТӨС" A={{sh: 52, el: 20, hand: 'grip'}} B={{sh: [[0, 10], [60, 40], [120, 20]], el: 60, hand: 'open'}} head={look(20, -6, 5)} /></Samarkand></Camera><Light20 id="l18" t="day" grain={false} vig={0.3} /></> },
  // E05 жақын: Жалаңтөс «Һе-һе!» — сақалын сипап күледі
  {s: 'E05', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Samarkand id="e5" near><Zhalantos x={960} y={1010} s={1.2} yaw={-20} emo="laugh" A={{sh: [[0, 30], [8, 36], [16, 30]], el: 110, hand: 'chest'}} /></Samarkand></Camera><Light20 id="le5" t="day" grain={false} vig={0.3} /></> },
  // 019 2D: Жәңгір қолын кеудесіне қояды, басын иеді
  {s: '019', r: () => <><Camera z={[1.5, 1.7]} focus={[900, 560]}><Samarkand id="sm19" near>
    <Zhangir x={880} y={1010} s={1.12} yaw={35} emo="warm" voice="ЖӘҢГІР" pitch={[[0, 0], [30, 0.1], [70, 0]]} A={{sh: 40, el: 110, hand: 'chest'}} head={look(21, 4, 4)} />
    <Zhalantos x={1250} y={1010} s={1.1} yaw={-45} emo="warm" A={{sh: fidget(22)}} head={look(22, -4, 4)} /></Samarkand></Camera><Light20 id="l19" t="day" grain={false} vig={0.3} /></> },
  // 020 КАРТА: Түркістан — Самарқан, Түркістан — қырғыз тауы — Қашғар бір сызықпен
  {s: '020', r: () => { const k = kk(); return <><Map20 zoom={[1080, 840, 1.5]} zoom2={[1120, 820, 1.55]} zk={sm(k)} pins={['turk', 'samar', 'kyrgyz', 'kashgar', 'dzungar']} hi={['turk', 'samar', 'kyrgyz', 'kashgar']} khan={1}
    routes={[{pts: [[43.30, 68.27], [39.65, 66.96]], c: '#2A7AB8', prog: sm(k * 2), w: 7}, {pts: [[43.30, 68.27], [42.4, 72.0], [41.6, 75.0], [39.47, 75.99]], c: '#2A7AB8', prog: sm(k * 2 - 0.4), w: 7}]} /><Light20 id="l20" t="day" grain={false} vig={0.3} /></>; } },
  // 021 САБАҚ 3 (3D): Жәңгір мен Жалаңтөс қатар шауып келеді, артында екі ту, екі әскер; камера алдынан бүйірге айналады
  {s: '021', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-20, 50], dist: [1300, 1000], h: [200, 260], cz: 300 - f * 3});
    return <Sc id="s21" t="gold" mount="snow" sun={[1450, 380]} rays={0.5} c={c} objs={[...scatter(260, 3000, 21),
      R3d(Zhangir, -170, 300 - f * 3, 180, 'walk', ZH_H, {emo: 'determined', head: look(23, 0, 10)}, 1, 'zh21'), R3d(Zhalantos, 170, 320 - f * 3, 180, 'walk', JT_H, {emo: 'smile', head: look(24, 0, 10)}, 1, 'jt21'),
      T3d(-420, 700 - f * 3, 1.3, '#1E3A6A', 700), T3d(420, 700 - f * 3, 1.3, '#3A6A2A', 700),
      ...army3({X: 0, Z: 1300, rows: 4, cols: 10, dx: 260, dz: 380, hd: 180, gait: 1, vz: -3, f, flagEvery: 14, seed: 21})]} />; } },
  // 022 3D Түркістан маңы: сарбаздар білтелі мылтықтан кезекпен атады, түтін; артта Ясауи кесенесі
  {s: '022', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-60, -20], dist: [1400, 1100], h: [240, 220], cz: 400});
    return <><Sc id="s22" t="day" mount="blue" sun={[1500, 300]} c={c} objs={[...scatter(220, 3000, 22), Yasawi3d(600, 3600, 1.2),
      ...muskets3(-700, 300, 8, 200, 0, 22, f, 40), ...muskets3(-700, 600, 8, 200, 0, 23, f, 110, false),
      P3d(Aqan30, 1000, 500, 300, {emo: 'stern', A: {sh: 14, el: 40, hand: 'hold'}, item: gunRest, head: look(25, 0, 10)} as any),
      ...Array.from({length: 4}).map((_, i) => Any3d(-600 + i * 400, 2400, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><rect x={-30} y={-220} width={60} height={220} fill="#C8A47A" stroke="#4A3420" strokeWidth={4} /><circle cx={0} cy={-160} r={24} fill="none" stroke="#8A1E1E" strokeWidth={8} /></g>))]} />
      <NameTag name="БІЛТЕЛІ МЫЛТЫҚ" role="оты білтемен тұтанатын қару" at={wf('022', 'білтелі') - 6} c="#8A6A3A" /><Light20 id="l22" t="day" grain={false} vig={0.3} /></>; } },
  // 023 2D: Ақан (28) мылтықты оқтап әуреленеді — сүмбімен түтікті тығыздайды
  {s: '023', r: () => { const f = F(); return <><Camera z={[1.45, 1.6]} focus={[960, 580]}><Jailau t="day" id="j23" camp="aul" mount="karatau">
    <g transform="translate(1010,1010) scale(1.1)"><Musket s={1} /><path d={`M 0 ${-300 - 60 * (0.5 + 0.5 * Math.sin(f * 0.4))} L 0 ${-560 - 60 * (0.5 + 0.5 * Math.sin(f * 0.4))}`} stroke="#7A7E84" strokeWidth={4} strokeLinecap="round" /></g>
    <Aqan30 x={880} y={1010} s={1.12} yaw={40} emo="flustered" voice="АҚАН" A={{sh: 40, el: 30, hand: 'grip'}} B={{sh: osc(120, 140, 16), el: osc(30, 10, 16), hand: 'grip'}} head={look(26, 8, 6)} />
    <Daulet59 x={1350} y={1010} s={1.1} yaw={-40} emo="smile" A={{sh: fidget(27)}} head={look(27, -6, 5)} /></Jailau></Camera>
    <NameTag name="АҚАН" role="28 жаста, мергендер жүзбасы" at={6} /><Light20 id="l23" t="day" sun={[1500, 300]} /></>; } },
  // E06 жақын: Ақан «Уф!» — ауыр дем алып, иығын түсіреді
  {s: 'E06', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="day" id="e6" camp="aul" mount="karatau"><Aqan30 x={960} y={1010} s={1.2} yaw={15} emo="flustered" pitch={[[0, -0.06], [15, 0.06]]} A={{sh: [[0, 30], [15, 8]], el: 20}} B={{sh: [[0, 30], [15, 8]], el: 20}} /></Jailau></Camera><Light20 id="le6" t="day" sun={[1500, 300]} /></> },
  // 024 2D: Дәулет (59) ұлының қолын түзетеді — мылтықты иыққа дұрыс қояды
  {s: '024', r: () => { const f = F(); const g = Math.min(1, f / 50); return <><Camera z={[1.55, 1.7]} focus={[980, 580]}><Jailau t="day" id="j24" camp="aul" mount="karatau">
    <Aqan30 x={1000} y={1010} s={1.12} yaw={-55} emo="think" A={{sh: 60 + 20 * g, el: 30 - 22 * g, hand: 'hold'}} B={{sh: 62, el: 40, hand: 'hold'}} item={gunAim()} head={look(28, 0, 3)} />
    <Daulet59 x={1280} y={1010} s={1.1} yaw={-40} emo="warm" voice="ДӘУЛЕТ" A={{sh: [[0, 20], [40, 70]], el: [[0, 30], [40, 20]], hand: 'open'}} head={look(29, -4, 5)} /></Jailau></Camera>
    <NameTag name="ДӘУЛЕТ" role="59 жаста" at={6} align="right" /><Light20 id="l24" t="day" sun={[1500, 300]} /></>; } },
  // 025 2D киіз үй іші: Толғанай кішкентай Ержанды құшағына алады, мылтықты нұсқайды
  {s: '025', r: () => <><Camera z={[1.4, 1.55]} focus={[900, 600]}><YurtIn20 id="y25" lamp={[1450, 480]}>
    <Tolganai x={820} y={1010} s={1.1} yaw={30} emo="worried" voice="ТОЛҒАНАЙ" A={{sh: [[0, 30], [30, 70]], el: 20, hand: 'point'}} B={{sh: 30, el: 90, hand: 'open'}} head={look(30, 4, 6)} />
    <Erzhan5 x={990} y={1010} s={1.1} yaw={-20} emo="smile" A={{sh: osc(20, 40, 24), el: 30, hand: 'open'}} head={look(31, 0, 10)} />
    <g transform="translate(1320,930) rotate(-70)"><Musket s={0.9} /></g></YurtIn20></Camera>
    <NameTag name="ТОЛҒАНАЙ" role="Ақанның әйелі" at={6} /><NameTag name="ЕРЖАН" role="Ақанның ұлы, 5 жаста" at={60} align="right" /></> },
  // E07 жақын: Толғанай «Ой-бай!» — қолдарын кеудесіне басады
  {s: 'E07', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><YurtIn20 id="e7" lamp={[1450, 480]}><Tolganai x={960} y={1010} s={1.2} yaw={-15} emo="shock" A={{sh: 40, el: 110, hand: 'chest'}} B={{sh: 40, el: 110, hand: 'chest'}} /></YurtIn20></Camera></> },
  // 026 2D: Ақан ұлының басынан сипап, мылтықты керегеге жоғары ілейді
  {s: '026', r: () => { const f = F(); const up = f > D() * 0.55; return <><Camera z={[1.4, 1.55]} focus={[960, 600]}><YurtIn20 id="y26" lamp={[1450, 480]}>
    <Aqan30 x={960} y={1010} s={1.12} yaw={up ? 30 : -30} emo="warm" voice="АҚАН" hinge={up ? 0 : 14} A={up ? {sh: 150, el: 20, hand: 'hold'} : {sh: 40, el: [[0, 30], [10, 50], [20, 30], [30, 50]], hand: 'open'}} item={up ? <g transform="rotate(90)"><Musket s={0.9} /></g> : undefined}
      B={up ? {sh: 10} : {sh: 14, el: 40, hand: 'hold'}} itemB={up ? undefined : gunRest} head={look(32, 0, 5)} />
    <Erzhan5 x={up ? 700 : 760} y={1010} s={1.1} yaw={30} emo="smile" pitch={-0.08} A={{sh: fidget(33)}} /></YurtIn20></Camera></>; } },
  // 027 САБАҚ 4 (3D): мылтықшылар бірге атады; түтін; камера қатарды бойлай айналады
  {s: '027', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-100, -60], dist: [900, 1100], h: 200, cx: 200, cz: 350});
    return <Sc id="s27" t="gold" mount="blue" sun={[1500, 380]} c={c} objs={[...scatter(220, 3000, 27), ...muskets3(-400, 300, 7, 200, 0, 27, f, 50), ...folk3(1100, 600, 5, 300, 27, 270)]} />; } },
  // 028 3D: шексіз жоңғар әскері жылжиды (жоғарыдан); жоңғар тулары
  {s: '028', r: () => { const k = kk(); const f = F(); return <><g transform={`translate(960,540) scale(${1.15 - k * 0.2}) rotate(${-4 + 6 * k})`}><AerialField id="a28" g="dry" road="M -3000 200 Q -1000 60 0 40 Q 900 20 3000 -40" river="M -3000 -700 Q -800 -560 300 -640 Q 1500 -720 3000 -600" />
    {[-420, -220, -20, 180, 380].map((y, i) => <TopArmy key={i} x={500 - f * 2.2 - i * 120} y={y} a={184} rows={16} cols={6} v={2.2} gait={1} flagEvery={15} flag={DZ_FLAG} team="mog" seed={28 + i} />)}</g>
    <Light20 id="l28" t="day" grain={false} vig={0.35} /></>; } },
  // 029 3D: Ақан шауып келіп, ханның алдында тоқтайды
  {s: '029', r: () => { const k = kk(); const f = F(); const t1 = 50; const z = 2200 - Math.min(f, t1) * 36; const c = cam(k, {ang: [-30, 0], dist: [1100, 900], h: 200, cz: 350});
    return <Sc id="s29" t="gold" mount="snow" sun={[1500, 380]} c={c} objs={[...scatter(240, 3000, 29), ...aul3(0, -1500, 5, 1000, 29, {orda: true}),
      R3d(Aqan30, 150, z, 180, f < t1 ? 'gallop' : 'stand', AQ_H, {emo: 'worried', voice: 'АҚАН', A: f < t1 ? {sh: 30, el: 40, hand: 'grip'} : {sh: [[0, 30], [60, 110], [D(), 100]], el: 20, hand: 'point'}}, 1, 'aq29'),
      P3d(Zhangir, -160, 280, 20, {emo: 'stern', head: look(34, 0, 6), A: {sh: fidget(34)}} as any), ...guards3(-600, 200, 3, 180, 40, 29)]} />; } },
  // E08 жақын: Ақан «Һах... һах...» — ентігіп, еңкейеді
  {s: 'E08', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 540]}><Jailau t="gold" id="e8" camp="orda" mount="alatau"><Aqan30 x={960} y={1010} s={1.2} yaw={20} emo="worried" hinge={12} pitch={[[0, 0.08], [10, 0.02], [20, 0.08], [30, 0.02]]} A={{sh: 18, el: 20}} B={{sh: 18, el: 20}} /></Jailau></Camera><Light20 id="le8" t="gold" sun={[1500, 300]} /></> },
  // 030 3D ІШКІ: орда; Жәңгір жерге жайылған картаға нұсқайды; шабарман шығып кетеді
  {s: '030', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [25, -20], dist: [950, 820], h: 380, cz: 300});
    return <In3 c={c} back={ORDA('y30')} par={0.35} objs={[Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y - 10 * p.k}) scale(${p.k * 1.6})`}><Scroll open={1} seal={false} r={90} /></g>),
      P3d(Zhangir, -120, 520, 160, {emo: 'determined', voice: 'ЖӘҢГІР', hinge: 10, A: {sh: [[0, 30], [30, 60], [90, 50], [150, 70]], el: 20, hand: 'point'}, head: look(35, 0, 8)} as any),
      P3d(Daulet59, 260, 500, 210, {emo: 'think', A: {sh: 20, el: 100, hand: 'chest'}, head: look(36, 0, 6)} as any),
      walk3(((p: any) => <Warrior i={70} {...p} />) as any, 300, 250, 100, Math.max(0, f - D() * 0.6), 5, {pose: 'run', walkSp: 0.3, emo: 'determined'}),
      ...guards3(-650, 800, 2, 1300, 180, 30)]} />; } },
  // 031 2D: Дәулет ханның жанында, қабағы түйілген
  {s: '031', r: () => <><Camera z={[1.5, 1.65]} focus={[1000, 560]}><YurtIn20 id="y31" orda lamp={[1450, 480]}>
    <Zhangir x={760} y={1010} s={1.02} yaw={40} emo="stern" head={look(37, 4, 5)} A={{sh: fidget(37)}} />
    <Daulet59 x={1160} y={1010} s={1.1} yaw={-35} emo="worried" voice="ДӘУЛЕТ" A={{sh: [[0, 20], [30, 50]], el: 40, hand: 'palmUp'}} head={look(38, -4, 5)} /></YurtIn20></Camera></> },
  // 032 3D: Жәңгір атта, алыстағы таудың тар шатқалына қарап тұр; камера артынан бүйірге шығып, бетін көрсетеді
  {s: '032', r: () => { const k = kk(); const c = cam(k, {ang: [110, 60], dist: [900, 800], h: [240, 200], cz: 400});
    return <Sc id="s32" t="gold" mount="snow" sun={[1300, 400]} rays={0.4} c={c} objs={[...scatter(240, 3500, 32), ...gorge3(c, 900, 2600, 5200, false, 0),
      R3d(Zhangir, 0, 300, 20, 'stand', ZH_H, {emo: 'determined', voice: 'ЖӘҢГІР', A: {sh: [[0, 20], [50, 70], [100, 60]], el: 20, hand: 'point'}, head: look(39, 0, 6)}, 1, 'zh32'), R3d(Daulet59, 300, 180, 20, 'stand', AQ_H, {emo: 'think'}, 1, 'dl32')]} />; } },
  // E09 жақын: Жәңгір «Һм.» — басын изейді
  {s: 'E09', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="gold" id="e9" camp="none" mount="alatau"><Zhangir x={960} y={1010} s={1.2} yaw={-25} emo="determined" pitch={[[0, 0], [8, 0.12], [18, 0]]} A={{sh: fidget(40)}} /></Jailau></Camera><Light20 id="le9" t="gold" sun={[1500, 300]} /></> },
  // 033 САБАҚ 5 (3D): барлаушылар жартас басында жатып, алыстағы шаңды бақылайды
  {s: '033', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-40, -25], dist: [1200, 1400], h: [220, 280], cx: 1100, cz: 500});
    return <><Sc id="s33" t="gold" mount="snow" sun={[1300, 400]} c={c} objs={[...scatter(240, 3500, 33), P3d(Aqan30, 300, 300, 110, {pose: 'crouch', emo: 'think', head: look(41, 0, 8), A: {sh: fidget(41)}} as any),
      P3d(((p: any) => <Warrior i={72} {...p} />) as any, 480, 420, 100, {pose: 'crouch', emo: 'stern', head: look(42, 0, 8)} as any), H3d(0, 650, 180, {gait: 'graze', ...AQ_H}),
      ...dzRiders(2700 - f * 1.5, 900, 3, 6, 240, 260, 270, 33, 'walk'), Any3d(2800, 1100, (p) => <Dust20 x={p.x} y={p.y} w={2000 * p.k * 2} k={1.3} />)]} /><Light20 id="l33" t="gold" sun={[1300, 400]} /></>; } },
];
