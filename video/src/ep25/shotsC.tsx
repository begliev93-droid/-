// 6. Шатқал мен ор + 7. Орбұлақ шайқасы (1643): 034–049, E10–E13.
// Бағыт: жау +Z жақтан (шатқал ішінен) келеді, ор Z=0 тұсында, қазақ сарбаздары Z<0, беттері +Z-ке (hd 0). Камера бүйірден/алдынан — арқа көрсетпейміз.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Zhangir, Zhalantos, Daulet59, Aqan30, Warrior, Dz,
  cam, P3d, R3d, T3d, Any3d, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, osc, walk3,
  Spade, Musket, Gorge, army3, Dust20, BattleHaze, Volley, Trench3d, Smoke3d, DZ_FLAG} from './common25';
import {kk, ZH_H, JT_H, gorge3, cliffMen, dzRiders, muskets3, rocks3, foot3, gunAim, AIM} from './kit25';

// қазушылар: күрекпен жер қазады (еңкейіп-тікейіп)
const diggers3 = (X: number, Z: number, n: number, dx: number, seed: number) => Array.from({length: n}).map((_, i) => P3d(((p: any) => <Warrior i={seed * 10 + i} {...p} />) as any, X + i * dx, Z + (i % 2) * 90, (i % 2 ? 20 : -20),
  {emo: 'determined', hinge: 15 + 11 * Math.sin(F() * 0.185 + i * 1.7), A: {sh: osc(20, 70, 34, 900, i * 9), el: 30, hand: 'hold'}, B: {sh: osc(30, 80, 34, 900, i * 9), el: 50, hand: 'hold'}, item: <g transform="rotate(180)"><Spade s={0.8} /></g>, head: look(seed * 10 + i, 0, 8)} as any));
// 2D ор үйіндісі (алдыңғы план)
const Rampart: React.FC<{y?: number; night?: boolean}> = ({y = 1000, night}) => <g><path d={`M -20 ${y} Q 300 ${y - 90} 700 ${y - 70} Q 1100 ${y - 100} 1500 ${y - 80} Q 1800 ${y - 70} 1940 ${y - 20} L 1940 1100 L -20 1100 Z`} fill={night ? '#3A2E24' : '#7A5A3A'} stroke="#3A2A1E" strokeWidth={5} />
  {Array.from({length: 30}).map((_, i) => <circle key={i} cx={i * 66} cy={y - 40 - (i % 3) * 12} r={7 + (i % 4) * 2} fill={night ? '#2A2018' : '#5A3E26'} />)}</g>;
export const shotsC: ShotDef[] = [
  // 034 3D ТҮН: Орбұлақ шатқалы; сарбаздар күрекпен ор қазады; от жоқ, тек ай; камера айналады
  {s: '034', r: () => { const k = kk(); const c = cam(k, {ang: [40, 70], dist: [1500, 1250], h: [700, 560], cz: 0});
    return <><Sc id="s34" t="night" g="night" mount="blue" sun={false} c={c} objs={[...scatter(200, 3500, 34, 'night' as any), ...gorge3(c, 900, -800, 3800, true, 0.2 + 0.8 * k), ...diggers3(-600, -180, 7, 190, 34), ...diggers3(-500, 160, 5, 230, 35)]} />
      <NameTag name="ОРБҰЛАҚ" role="Жоңғар Алатауындағы тар шатқал" at={wf('034', 'Орбұлақ') - 6} c="#6A8A9A" /><Light20 id="l34" t="night" vig={0.6} /></>; } },
  // 035 2D түн: Ақан күрегіне сүйеніп, әкесіне қарайды
  {s: '035', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 580]}><Gorge t="night" id="g35"><Rampart y={1030} night />
    <Aqan30 x={860} y={1010} s={1.12} yaw={30} emo="flustered" voice="АҚАН" A={{sh: 20, el: 30, hand: 'hold'}} item={<g transform="rotate(180) translate(0,-40)"><Spade s={0.9} /></g>} B={{sh: [[0, 10], [40, 40]], el: 40, hand: 'palmUp'}} head={look(43, 6, 5)} />
    <Daulet59 x={1250} y={1010} s={1.1} yaw={-35} emo="calm" hinge={10} A={{sh: osc(30, 60, 34), el: 30, hand: 'hold'}} item={<g transform="rotate(180)"><Spade s={0.9} /></g>} head={look(44, -6, 4)} /></Gorge></Camera><Light20 id="l35" t="night" vig={0.5} /></> },
  // E10 жақын: Ақан «Уһ!» — белін жазып, тікейеді
  {s: 'E10', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 540]}><Gorge t="night" id="e10"><Aqan30 x={960} y={1010} s={1.2} yaw={15} emo="flustered" hinge={Math.max(0, 18 - F() * 0.9)} pitch={[[0, 0.06], [20, -0.08]]} A={{sh: 20, el: 90, hand: 'fist'}} B={{sh: 20, el: 90, hand: 'fist'}} /></Gorge></Camera><Light20 id="le10" t="night" vig={0.5} /></> },
  // 036 2D: Дәулет күрекпен жерді нығыздайды, сөйлеп тұрып
  {s: '036', r: () => <><Camera z={[1.55, 1.65]} focus={[1000, 580]}><Gorge t="night" id="g36"><Rampart y={1030} night />
    <Daulet59 x={1020} y={1010} s={1.12} yaw={-25} emo="stern" voice="ДӘУЛЕТ" hinge={5 + 5 * Math.sin(F() * 0.21)} A={{sh: osc(30, 50, 30), el: 30, hand: 'hold'}} item={<g transform="rotate(180)"><Spade s={0.9} /></g>} B={{sh: 20, el: 40}} head={look(45, -4, 5)} />
    <Aqan30 x={700} y={1010} s={1.1} yaw={35} emo="think" A={{sh: 14, el: 30, hand: 'hold'}} item={<g transform="rotate(180) translate(0,-40)"><Spade s={0.9} /></g>} head={look(46, 4, 4)} /></Gorge></Camera><Light20 id="l36" t="night" vig={0.5} /></> },
  // 037 3D түн: Ақан күліп, күрекке қайта жабысады; жанындағы сарбаздар күледі
  {s: '037', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 10], dist: [1050, 950], h: 240, cz: 250});
    return <><Sc id="s37" t="night" g="night" mount="blue" sun={false} c={c} objs={[...scatter(200, 3000, 37, 'night' as any), ...gorge3(c, 900, 700, 3800, true, 0), Trench3d(0, 450, 1200, 0.9, true),
      P3d(Aqan30, 0, 300, 180, {emo: 'laugh', voice: 'АҚАН', hinge: 12 + 8 * Math.sin(F() * 0.21), A: {sh: osc(30, 70, 30), el: 30, hand: 'hold'}, B: {sh: osc(40, 80, 30), el: 50, hand: 'hold'}, item: <g transform="rotate(180)"><Spade s={0.8} /></g>, head: look(47, 0, 8)} as any),
      ...[-1, 1, 2].map((d, i) => P3d(((p: any) => <Warrior i={80 + i} {...p} />) as any, d * 260, 360 + i * 40, 180 + d * 25, {emo: 'laugh', A: {sh: 20, el: 110, hand: 'chest'}, head: look(80 + i, 0, 10)} as any))]} /><Light20 id="l37" t="night" vig={0.55} /></>; } },
  // 038 3D таң алдында: жартысы ордың артында мылтықпен, қалғандары жартастарда жасырынған; камера жоғарыдан баяу
  {s: '038', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [130, 100], dist: [2200, 1900], h: [900, 700], cz: 300});
    return <><Sc id="s38" t="dawn" mount="snow" sun={[1300, 460]} c={c} objs={[...scatter(200, 3500, 38, 'dry' as any), ...gorge3(c, 900, -800, 3800, false, 1),
      ...muskets3(-620, -160, 7, 200, 0, 38, f, -999, true, 0.95), ...cliffMen(-1050, -200, 6, 180, 90, 3, 1500), ...cliffMen(1050, -200, 6, 180, 270, 4, 1500)]} /><Light20 id="l38" t="dawn" sun={[1300, 460]} vig={0.5} /></>; } },
  // 039 САБАҚ 6 (3D): жоғарыдан шатқал — ор, жартастар, тар жол; камера айналады
  {s: '039', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-160, -120], dist: [2800, 2500], h: [1500, 1300], cz: 800});
    return <Sc id="s39" t="dawn" mount="snow" sun={[1300, 460]} c={c} objs={[...scatter(200, 3800, 39, 'dry' as any), ...gorge3(c, 900, -800, 3800, false, 1), ...muskets3(-620, -160, 7, 200, 0, 39, f, -999, true, 0.95),
      ...cliffMen(-1050, 0, 5, 200, 90, 5, 1500), ...cliffMen(1050, 0, 5, 200, 270, 6, 1500)]} />; } },
  // 040 САБАҚ 7 (3D): жартас басында сарбаздар тас үйіп, төменге қарайды
  {s: '040', r: () => { const k = kk(); const c = cam(k, {ang: [50, 80], dist: [900, 1000], h: [1600, 1700], cx: -1000, cz: 200, hy: 560});
    return <Sc id="s40" t="dawn" mount="snow" sun={[1300, 460]} c={c} objs={[...scatter(200, 3500, 40, 'dry' as any), ...gorge3(c, 900, -800, 3800, false, 1),
      ...cliffMen(-1080, 0, 5, 140, 90, 7, 1500), ...[0, 1, 2, 3, 4].map((i) => ({X: -1180 + (i % 2) * 60, Z: 80 + i * 90, Y: 1500, r: (p: any) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -50 0 Q -60 -40 -10 -56 Q 40 -60 54 -20 Q 56 6 10 8 Q -30 10 -50 0 Z" fill="#8A8478" stroke="#3A2A1E" strokeWidth={4} /></g>}))]} />; } },
  // 041 3D: Жәңгір үйіндінің үстінде сөйлейді; артында тізілген мылтықшылар; камера алдынан төменнен
  {s: '041', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [160, 200], dist: [1000, 800], h: [160, 200], cz: -100});
    return <Sc id="s41" t="dawn" mount="snow" sun={[1200, 460]} rays={0.5} c={c} objs={[...scatter(200, 3500, 41, 'dry' as any), ...gorge3(c, 1000, -1600, 2400, false, 1),
      P3d(Zhangir, 0, 60, 0, {emo: 'determined', voice: 'ЖӘҢГІР', A: {sh: [[0, 30], [40, 110], [100, 80], [D() - 40, 110]], el: 20, hand: 'fist'}, head: look(48, 0, 12)} as any, 1.05), T3d(-180, -40, 1.3, '#1E3A6A', 700),
      ...muskets3(-700, -260, 8, 200, 0, 41, f, -999, false), ...muskets3(-600, -480, 7, 200, 0, 42, f, -999, false)]} />; } },
  // E11 жақын: Жәңгір «Һа-а-ай!» — жұдырығын көтеріп айқайлайды (қол бетті жаппайды)
  {s: 'E11', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Gorge t="dawn" id="e11"><Zhangir x={960} y={1010} s={1.2} yaw={-15} emo="angry" A={{sh: 105, el: 25, hand: 'fist'}} pitch={-0.06} /></Gorge></Camera><Light20 id="le11" t="dawn" sun={[1300, 460]} /></> },
  // 042 3D: жоңғар атты әскері шатқалға кіріп, ордың алдында тығылады; мылтықтар гүрс етеді; түтін; камера бүйірден
  {s: '042', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [80, 100], dist: [2000, 1700], h: [380, 320], cz: 700});
    const adv = Math.min(f, 60); return <><Sc id="s42" t="dawn" mount="snow" sun={[1200, 460]} c={c} objs={[...scatter(200, 3800, 42, 'dry' as any), ...gorge3(c, 900, -800, 4200, false, 1),
      ...muskets3(-620, -180, 7, 200, 0, 43, f, 60), ...dzRiders(0, 700 + 900 - adv * 15, 5, 5, 280, 300, 180, 42, f < 60 ? 'gallop' : 'stand', 0, 0, f < 60 ? 'angry' : 'shock'),
      T3d(-300, 2200 - adv * 15, 1.3, DZ_FLAG, 700)]} /><BattleHaze id="bh42" k={sm((f - 60) / 40) * 0.6} /></>; } },
  // 043 2D: ор артында Дәулет пен Ақан; Ақан көздейді, Дәулет иығынан ұстап «Енді!» — атады
  {s: '043', r: () => { const f = F(); const fire = Math.round(D() * 0.82); const sm1 = f >= fire && f < fire + 24 ? 1 - (f - fire) / 24 : 0; return <><Camera z={[1.5, 1.6]} focus={[960, 600]} shake={[fire]}><Gorge t="dawn" id="g43" dust={0.6}>
    <Aqan30 x={1000} y={1080} s={1.15} yaw={70} emo="determined" {...AIM} item={gunAim(sm1)} head={look(49, 0, 2)} />
    <Daulet59 x={700} y={1080} s={1.12} yaw={55} emo="stern" voice="ДӘУЛЕТ" A={{sh: 64, el: 16, hand: 'open'}} B={{sh: [[0, 20], [fire - 10, 20], [fire, 70]], el: 20, hand: 'point'}} head={look(50, 0, 3)} /><Rampart y={1010} /></Gorge></Camera><Light20 id="l43" t="dawn" sun={[1300, 460]} /></>; } },
  // E12 жақын: Ақан «Ух!» — мылтық тебеді, түтін
  {s: 'E12', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 540]} shake={[2]}><Gorge t="dawn" id="e12"><Aqan30 x={960} y={1060} s={1.2} yaw={55} emo="shock" {...AIM} pitch={[[0, -0.08], [12, 0]]} item={gunAim(Math.max(0, 1 - F() / 24))} /><Rampart y={1000} /></Gorge></Camera><Light20 id="le12" t="dawn" sun={[1300, 460]} /></> },
  // 044 3D: жартастан тас домалайды, жебелер жауады; жоңғарлар жан-жаққа қарайды
  {s: '044', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-35, -10], dist: [1600, 1400], h: [420, 380], cz: 900});
    return <><Sc id="s44" t="dawn" mount="snow" sun={[1200, 460]} c={c} objs={[...scatter(200, 3800, 44, 'dry' as any), ...gorge3(c, 900, -800, 4200, false, 1),
      ...cliffMen(-1050, 400, 6, 180, 90, 8, 1500, true), ...cliffMen(1050, 400, 6, 180, 270, 9, 1500, true), ...rocks3(-900, 1100, 6, 44, f), ...rocks3(900, 1100, 6, 45, f),
      ...dzRiders(0, 700, 4, 5, 280, 300, 180, 44, 'stand', 0, 0, 'shock').map((o, i) => ({...o, hd: 180 + Math.sin(f * 0.08 + i) * 60}))]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Volley x0={200} y0={200} x1={1000} y1={800} n={24} k={(f % 40) / 40} /><Volley x0={1720} y0={200} x1={900} y1={800} n={24} k={((f + 20) % 40) / 40} /></svg></>; } },
  // 045 3D: Жәңгір жасырынған жасақпен жаудың артынан шабады; шаң, абыр-сабыр
  {s: '045', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [65, 35], dist: [1600, 1300], h: [300, 260], cz: 2600 - f * 5});
    return <><Sc id="s45" t="dawn" mount="snow" sun={[1200, 460]} c={c} objs={[...scatter(220, 4200, 45, 'dry' as any), ...gorge3(c, 1000, 600, 4800, false, 0),
      R3d(Zhangir, 0, 3400 - f * 9, 180, 'gallop', ZH_H, {emo: 'angry', A: {sh: 120, el: 10, hand: 'grip'}}, 1, 'zh45'), T3d(-220, 3600 - f * 9, 1.3, '#1E3A6A', 700),
      ...army3near(f), ...dzRiders(0, 1200, 3, 5, 280, 300, 0, 46, 'stand', 0, 0, 'shock')]} /><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={960} y={760} w={1400} k={0.9} /></svg><BattleHaze id="bh45" k={0.4} /></>; } },
  // 046 3D: шатқал аузынан Жалаңтөстің жасыл туы мен әскері көрінеді; жоңғарлар шегінеді
  {s: '046', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-70, -40], dist: [2600, 2200], h: [600, 450], cz: 3600});
    return <><Sc id="s46" t="gold" mount="snow" sun={[1300, 420]} rays={0.5} c={c} objs={[...scatter(220, 5000, 46), ...gorge3(c, 900, 800, 6000, false, 0),
      R3d(Zhalantos, -200, 5600 - f * 6, 180, 'gallop', JT_H, {emo: 'determined', A: {sh: 110, el: 20, hand: 'grip'}}, 1.05, 'jt46'), T3d(-420, 5800 - f * 6, 1.4, '#3A6A2A', 800),
      ...army3({X: 0, Z: 6400 - f * 6, rows: 5, cols: 10, dx: 260, dz: 380, hd: 180, gait: 2, f: 0, flagEvery: 12, flag: '#3A6A2A', seed: 46}),
      ...dzRiders(1500 + f * 8, 3600, 3, 5, 260, 300, 90, 47, 'gallop', 0, 0, 'fear')]} />
      <NameTag name="ЖАЛАҢТӨС" role="Самарқаннан 20 мың әскер" at={wf('046', 'Жалаңтөс') - 6} c="#3A6A2A" align="right" /></>; } },
  // 047 3D: Жалаңтөс атта, Жәңгірмен қатар; артта жеңген сарбаздар
  {s: '047', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 20], dist: [1000, 850], h: 220, cz: 300});
    return <Sc id="s47" t="gold" mount="snow" sun={[1300, 420]} c={c} objs={[...scatter(220, 3500, 47), ...gorge3(c, 1000, 1200, 4000, false, 0),
      R3d(Zhalantos, 160, 300, 200, 'stand', JT_H, {emo: 'laugh', voice: 'ЖАЛАҢТӨС', A: {sh: [[0, 30], [30, 70], [60, 50]], el: 30, hand: 'open'}, head: look(51, -10, 8)}, 1, 'jt47'),
      R3d(Zhangir, -180, 280, 160, 'stand', ZH_H, {emo: 'smile', head: look(52, 10, 8)}, 1, 'zh47'), ...foot3(0, 900, 10, 700, 47, 180, 'joy')]} />; } },
  // E13 жақын: Жалаңтөс «Ха-ха-ха!» — басын шалқайтып күледі
  {s: 'E13', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Gorge t="day" id="e13"><Zhalantos x={960} y={1010} s={1.2} yaw={-20} emo="laugh" pitch={-0.1} A={{sh: [[0, 20], [6, 26], [12, 20], [18, 26]], el: 90, hand: 'chest'}} /></Gorge></Camera><Light20 id="le13" t="day" sun={[1400, 300]} /></> },
  // 048 2D: Жәңгір күліп, Жалаңтөсті құшақтайды
  {s: '048', r: () => { const f = F(); const g = Math.min(1, f / 30); return <><Camera z={[1.55, 1.7]} focus={[960, 560]}><Gorge t="day" id="g48">
    <Zhangir x={880 - 40 * g} y={1010} s={1.12} yaw={55} emo="laugh" voice="ЖӘҢГІР" A={{sh: 40 + 40 * g, el: 20 + 60 * g, hand: 'open'}} B={{sh: 40 + 30 * g, el: 60, hand: 'open'}} head={look(53, 4, 4)} />
    <Zhalantos x={1100 - 40 * g} y={1010} s={1.1} yaw={-55} emo="laugh" A={{sh: 40 + 40 * g, el: 20 + 60 * g, hand: 'open'}} head={look(54, -4, 4)} /></Gorge></Camera><Light20 id="l48" t="day" sun={[1400, 300]} /></>; } },
  // 049 САБАҚ 8 (3D): ор үстінде сарбаздар мылтық пен туды көтереді; камера жоғары көтеріледі
  {s: '049', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [170, 150], dist: [1100, 1600], h: [200, 700], cz: -100});
    return <Sc id="s49" t="gold" mount="snow" sun={[1300, 420]} rays={0.6} c={c} objs={[...scatter(220, 3500, 49), ...gorge3(c, 1000, -1600, 2400, false, 1), T3d(0, -60, 1.4, '#1E3A6A', 800), T3d(-500, -160, 1.3, '#3A6A2A', 700),
      ...Array.from({length: 14}).map((_, i) => P3d(((p: any) => <Warrior i={90 + i} {...p} />) as any, -800 + i * 120, -200 - (i % 3) * 90, 0, {emo: 'joy', A: {sh: osc(120, 160, 30, 900, i * 5), el: 10, hand: 'hold'}, item: <g transform="rotate(180)"><Musket s={0.8} /></g>, head: look(90 + i, 0, 10)} as any))]} />; } },
];
// Жәңгірдің артындағы жасақ (шауып келеді)
function army3near(f: number) { return Array.from({length: 10}).map((_, i) => R3d(((p: any) => <Warrior i={100 + i} {...p} />) as any, (i % 5 - 2) * 260 + (i > 4 ? 130 : 0), 3700 + Math.floor(i / 5) * 320 - f * 9, 180, 'gallop',
  {coat: ['#8A5A2E', '#221A16', '#C8A070', '#6A4A2E', '#9A8A7A'][i % 5], phase: i / 10}, {emo: 'angry'}, 0.9, 'a45' + i)); }
