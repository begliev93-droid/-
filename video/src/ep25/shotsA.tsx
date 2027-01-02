// 0. Ілмек + 1. Ақ киіз (1628) + 2. Жаңа жау (1635): 001–016, E01–E04.
// Камера-микс: 3D айналу (кейіпкерлер бетімен/жанымен, тірі) / 2D жақындау-алыстау / карта.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Zhangir, Batyr, Daulet44, Aqan16, Erbol72, Warrior, Elder, Bi, Dz,
  cam, P3d, R3d, H3d, T3d, Any3d, Tent3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, life3, walk3, osc, In3,
  Jailau, Map20, Raise, Dagger, Sepia, Dust20, Campfire, Stars, DZ_FLAG} from './common25';
import {STAFF} from '../ep22/shotsA';
import {ORDA, biRing} from '../ep24/shotsA';
import {kk, ZH_H, AQ_H, BT_H, gorge3, cliffMen, dzRiders, foot3} from './kit25';

const STICK = <g transform="translate(0,-10)"><path d="M 0 0 L 0 150" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" /></g>;
export const shotsA: ShotDef[] = [
  // 001 ІЛМЕК 3D (таң): тар шатқал; жартас басында бір топ жауынгер; төменде алыстан шексіз шаң — жау; камера төменнен айналады
  {s: '001', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-25, 10], dist: [2600, 2000], h: [380, 520], cz: 600});
    return <><Sc id="s1" t="dawn" mount="snow" sun={[1300, 430]} rays={0.5} c={c} objs={[...scatter(200, 4000, 1, 'dry' as any), ...gorge3(c, 900, -600, 4200, false, 0),
      ...cliffMen(-1150, -200, 7, 110, 160, 1, 1800), ...cliffMen(1150, -200, 7, 110, 200, 2, 1700),
      ...dzRiders(0, 3600 - f * 1.5, 3, 7, 200, 260, 180, 1, 'walk', 0, 0)]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={960} y={600} w={900} k={0.8} /></svg><Light20 id="l1" t="dawn" sun={[1300, 430]} vig={0.5} /></>; } },
  // 002 3D: Жәңгір атта шатқал аузында; жел, ту желбірейді; камера айналып, бетін көрсетеді
  {s: '002', r: () => { const k = kk(); const c = cam(k, {ang: [60, 15], dist: [1300, 900], h: [180, 230], cz: 300});
    return <><Sc id="s2" t="dawn" mount="snow" sun={[1400, 430]} rays={0.4} c={c} objs={[...scatter(220, 3000, 2, 'dry' as any), ...gorge3(c, 1100, 900, 4200, false, 0),
      R3d(Zhangir, 0, 300, 180, 'stand', ZH_H, {emo: 'determined', head: look(2, 0, 10), A: {sh: fidget(2)}}, 1, 'zh2'), T3d(-260, 380, 1.3, '#1E3A6A', 700),
      ...[0, 1, 2, 3].map((i) => R3d(((p: any) => <Warrior i={i + 20} {...p} />) as any, 380 + i * 170, 520 + i * 90, 190, 'stand', {coat: ['#6A4A2A', '#2A1E16', '#8A5A2E', '#9A8A7A'][i]}, {emo: 'stern', head: look(20 + i, 0, 14)}, 0.9, 'w2' + i))]} />
      <NameTag name="САЛҚАМ ЖӘҢГІР" role="Қазақ ханы" at={wf('002', 'Салқам') - 10} /><Light20 id="l2" t="dawn" sun={[1400, 430]} vig={0.4} /></>; } },
  // 003 КАРТА: Түркістан, Ташкент, Жетісу; шығыста жаңа күш — Жоңғария
  {s: '003', r: () => { const k = kk(); return <><Map20 zoom={[1250, 720, 1.5]} zoom2={[1400, 660, 1.7]} zk={sm(k)} pins={['turk', 'tashkent', 'jetisu', 'dzungar']} hi={k > 0.5 ? ['dzungar'] : ['turk', 'tashkent', 'jetisu']} khan={1} /><Light20 id="l3" t="day" grain={false} vig={0.3} /></>; } },
  // 004 АҚ КИІЗ (2D): Жәңгірді ақ киізге көтереді
  {s: '004', r: () => { const k = kk(); return <><Camera z={[1.1, 1.0]} focus={[900, 640]}><Raise id="r4" grab={k * 3} lift={(k - 0.3) / 0.5} center={((p: any) => <Zhangir {...p} />) as any} kerey={{emo: 'determined'}}
    four={[Bi, Warrior, Bi, Warrior].map((W, i) => (p: any) => <W i={i + 31} {...p} />) as any} /></Camera><Light20 id="l4" t="gold" sun={[1600, 300]} grain={false} />
    <NameTag name="ЖӘҢГІР" role="Есім ханның ұлы" at={wf('004', 'Жәңгір') - 4} align="right" /></>; } },
  // 005 3D: жұрт арасынан 16 жасар Ақан мойнын созып қарайды; қасында әкесі; алыста ақ киіз
  {s: '005', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-30, -10], dist: [800, 650], h: 220, cx: 120, cz: 380});
    return <><Sc id="s5" t="gold" mount="blue" sun={[1500, 330]} c={c} objs={[...scatter(220, 3000, 5), ...aul3(0, -1800, 5, 1200, 5, {orda: true}),
      P3d(Aqan16, 60, 420, 200, {emo: 'smile', voice: 'АҚАН', pitch: -0.08, head: [[0, -10], [30, 14], [70, 10]], A: {sh: osc(10, 24, 40), el: 30}} as any),
      P3d(Daulet44, 260, 470, 200, {emo: 'calm', head: look(5, -6, 8), A: {sh: fidget(5)}} as any), ...folk3(0, 900, 12, 700, 5, 0)]} />
      <NameTag name="АҚАН" role="Дәулеттің ұлы, 16 жаста" at={6} /><Light20 id="l5" t="gold" sun={[1500, 330]} /></>; } },
  // E01 жақын (2D): Ақан «Хе-хе!» — аузын жауып күледі
  {s: 'E01', r: () => <><Camera z={[1.9, 2.0]} focus={[940, 520]}><Jailau t="gold" id="e1" camp="orda" mount="alatau"><Aqan16 x={940} y={1000} s={1.2} yaw={25} emo="laugh" A={{sh: [[0, 40], [8, 46], [16, 40]], el: 120, hand: 'fist'}} pitch={0.04} /></Jailau></Camera><Light20 id="le1" t="gold" sun={[1500, 300]} /></> },
  // 006 (2D): Дәулет ұлының иығына қол қояды
  {s: '006', r: () => { const k = kk(); return <><Camera z={[1.35, 1.55]} focus={[960, 560]}><Jailau t="gold" id="j6" camp="orda" mount="alatau">
    <Aqan16 x={1120} y={1010} s={1.1} yaw={-30} emo="calm" head={look(6, -8, 5)} A={{sh: fidget(6)}} />
    <Daulet44 x={800} y={1000} s={1.12} yaw={35} emo="warm" voice="ДӘУЛЕТ" A={{sh: [[0, 10], [30, 62]], el: [[0, 20], [30, 24]], hand: 'open'}} B={{sh: [[0, 6], [60, 30], [100, 20]], el: 60, hand: 'open'}} head={look(7, 4, 5)} /></Jailau></Camera>
    <NameTag name="ДӘУЛЕТ" role="Ерболдың ұлы, 44 жаста" at={wf('006', 'Балам') + 4} /><Light20 id="l6" t="gold" sun={[1500, 300]} /></>; } },
  // 007 3D ІШКІ: орда; Жәңгір ақ киізден түсіп, билерге сөйлейді; камера шеңберді айналады
  {s: '007', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-35, 30], dist: [1000, 860], h: 330, cz: 300});
    return <In3 c={c} back={ORDA('y7')} par={0.35} objs={[Any3d(0, 300, (p) => <ellipse cx={p.x} cy={p.y} rx={300 * p.k} ry={300 * p.k * p.fo} fill="#F4EEDC" stroke="#B8A88A" strokeWidth={4 * p.k} />),
      walk3(((p: any) => <Zhangir {...p} />) as any, 0, 360, 180, Math.min(f, 40), 3, {emo: 'determined', voice: 'ЖӘҢГІР', pose: f < 40 ? 'walk' : 'stand', A: {sh: [[0, 20], [40, 50], [100, 70], [160, 40]], el: 30, hand: f > 90 ? 'fist' : 'open'}, head: look(8, 0, 14)}),
      ...biRing(0, 300, 7, 430, 80, 0), ...guards3(-620, 820, 2, 1240, 180, 8)]} />; } },
  // 008 2D кеш: ауыл; киіз үй алдында ақ шүберек (қаза); Дәулет қанжарды кеудесіне басып тұр
  {s: '008', r: () => { const k = kk(); return <><Camera z={[1.15, 1.4]} focus={[900, 600]}><Jailau t="dusk" id="j8" camp="aul" mount="alatau">
    <g transform="translate(1380,820)"><path d="M 0 0 L 0 -300" stroke="#5A3A1E" strokeWidth={8} /><path d={`M 0 -300 Q 60 ${-290 + Math.sin(F() * 0.2) * 8} 120 -280 L 120 -220 Q 60 ${-230 + Math.sin(F() * 0.2) * 8} 0 -240 Z`} fill="#F4F0E6" stroke="#8A8070" strokeWidth={2} /></g>
    <Daulet44 x={860} y={1010} s={1.15} yaw={20} emo="sad" pitch={0.06} A={{sh: 30, el: 100, hand: 'hold'}} item={<g transform="rotate(-80)"><Dagger sheath s={1.2} /></g>} head={look(9, -6, 5)} />
    {[0, 1, 2].map((i) => <Elder key={i} i={i + 40} x={1200 + i * 150} y={990 - i * 12} s={0.9} yaw={-40} emo="sad" head={look(40 + i, -8, 6)} />)}</Jailau></Camera>
    <NameTag name="ЕРБОЛ БИ" role="дүниеден озды" at={wf('008', 'Ербол') - 4} align="right" /><Light20 id="l8" t="dusk" sun={[1550, 520]} /></>; } },
  // 009 САБАҚ 1 (3D): аласа Жәңгір биік жауынгерлердің ортасында; олар оған бас иеді; камера жанынан айналады
  {s: '009', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 20], dist: [900, 1250], h: [200, 300], cz: 300});
    return <Sc id="s9" t="gold" mount="snow" sun={[1300, 420]} rays={0.5} c={c} objs={[...scatter(240, 3000, 9), P3d(Zhangir, 0, 300, 180, {emo: 'determined', head: look(9, 0, 10), A: {sh: fidget(9)}} as any),
      ...Array.from({length: 7}).map((_, i) => P3d(((p: any) => <Warrior i={i + 50} {...p} />) as any, (i - 3) * 230, 640 + Math.abs(i - 3) * -50, 180, {emo: 'calm', hinge: 10 + (i % 2) * 6, A: {sh: 20, el: 100, hand: 'chest'}, head: look(50 + i, 0, 6)} as any, 1.08)),
      ...aul3(0, 2400, 6, 1500, 9, {orda: true})]} />; } },
  // 010 3D: ойрат ордасы — сары-қызыл шатырлар, тақта Батыр қонтайшы, екі жағында жоңғар күзеті
  {s: '010', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 10], dist: [1500, 1050], h: [320, 260], cz: 300});
    return <><Sc id="s10" t="gold" mount="snow" sun={[1550, 360]} c={c} objs={[...scatter(220, 3000, 10), ...[[-700, 700], [700, 800], [-300, 1400], [500, 1500], [-1100, 1500], [1100, 1300]].map(([x, z], i) => Tent3d(x, z, 1.1, i % 2 ? '#C8902A' : '#8A2A1E')),
      T3d(-200, 420, 1.3, DZ_FLAG, 700), T3d(200, 420, 1.3, DZ_FLAG, 700),
      P3d(Batyr, 0, 300, 180, {pose: 'sitThrone', emo: 'stern', head: look(10, 0, 10), A: {sh: fidget(10)}} as any, 1.05),
      ...Array.from({length: 8}).map((_, i) => P3d(((p: any) => <Dz i={i + 10} {...p} />) as any, (i < 4 ? -1 : 1) * (520 + (i % 4) * 160), 520 + (i % 4) * 60, 180 + (i < 4 ? 20 : -20), {emo: 'stern', head: look(60 + i, 0, 10)} as any)),
      ...dzRiders(0, 1900, 2, 8, 260, 260, 180, 10, 'stand')]} />
      <NameTag name="БАТЫР ҚОНТАЙШЫ" role="Жоңғар хандығының билеушісі" at={wf('010', 'Батыр') - 6} c="#C8902A" /><Light20 id="l10" t="gold" sun={[1550, 360]} /></>; } },
  // 011 3D: Батыр қонтайшы орнынан тұрып, қолын көтереді; әскер атқа қонып, жылжиды
  {s: '011', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [20, -25], dist: [900, 1300], h: [200, 300], cz: 500});
    return <Sc id="s11" t="gold" mount="snow" sun={[1550, 360]} c={c} objs={[...scatter(220, 3000, 11), Tent3d(-600, 200, 1.1, '#8A2A1E'), Tent3d(700, 120, 1.1, '#C8902A'),
      P3d(Batyr, 0, 300, 180, {emo: 'angry', voice: 'БАТЫР ҚОНТАЙШЫ', A: {sh: [[0, 20], [40, 160], [D(), 165]], el: [[0, 30], [40, 10]], hand: 'fist'}, head: look(11, 0, 8)} as any, 1.05), T3d(-220, 360, 1.3, DZ_FLAG, 700),
      ...dzRiders(0, 1000, 3, 8, 260, 300, 0, 11, f > 40 ? 'walk' : 'stand', Math.max(0, f - 40), 2.6, 'determined')]} />; } },
  // E02 жақын (2D): Батыр қонтайшы «Ха-ха-ха!» — басын шалқайтып күледі
  {s: 'E02', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="gold" id="e2" camp="none" mount="alatau"><Batyr x={960} y={1010} s={1.2} yaw={-15} emo="laugh" pitch={-0.1} A={{sh: [[0, 10], [6, 16], [12, 10], [18, 16]], el: 80, hand: 'fist'}} /></Jailau></Camera><Light20 id="le2" t="gold" sun={[1500, 300]} /></> },
  // 012 КАРТА: Жетісу мен Ертіс бойына жоңғар жебелері
  {s: '012', r: () => { const k = kk(); return <><Map20 zoom={[1420, 600, 1.7]} zoom2={[1400, 590, 1.8]} zk={sm(k)} pins={['dzungar', 'jetisu', 'irtysh', 'turk']} hi={['jetisu', 'irtysh']} khan={1}
    routes={[{pts: [[46.6, 85.5], [45.6, 81.5], [44.6, 77.2]], c: '#C8902A', prog: sm(k * 1.5), w: 8}, {pts: [[46.6, 85.5], [48.0, 85.0], [48.6, 84.8], [49.6, 81.5]], c: '#C8902A', prog: sm(k * 1.5 - 0.2), w: 8}]} /><Light20 id="l12" t="day" grain={false} vig={0.3} /></>; } },
  // 013 СЕПИЯ: шаң; Жәңгірдің қолы байлаулы, жоңғар салт аттылары айдап келеді → соңында түнгі ашық дала, ол жалғыз жүріп келеді
  {s: '013', r: () => { const k = kk(); const f = F(); const night = k > 0.6; const c = cam(k, {ang: [-30, 20], dist: [1000, 900], h: 220, cz: 300});
    return night ? <><Sc id="s13b" t="night" g="night" mount="blue" sun={false} c={c} objs={[...scatter(200, 3000, 13, 'night' as any), walk3(Zhangir, -300, 400, 90, f - D() * 0.6, 2.0, {emo: 'determined', hinge: 6, A: {sh: osc(4, 16, 30), el: 20}, head: look(13, 0, 12)})]} /><Light20 id="l13b" t="night" vig={0.6} /></>
      : <Sepia id="sp13" k={0.9}><Sc id="s13" t="grey" mount="blue" sun={false} c={c} objs={[...scatter(220, 3000, 13, 'dry' as any),
        walk3(Zhangir, -200, 300, 90, f, 1.6, {emo: 'angry', A: {sh: 30, el: 110, hand: 'fist'}, B: {sh: 30, el: 110, hand: 'fist'}, head: look(14, 0, 8), hinge: 8}),
        ...dzRiders(-550, 380, 1, 3, 220, 0, 90, 13, 'walk', f, 1.6, 'stern')]} /><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={800} y={880} w={800} k={0.6} /></svg></Sepia>; } },
  // 014 3D ауыл шеті: Дәулет жұртқа айқайлайды; алыстан салт атты келеді, жұрт жүгіреді
  {s: '014', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [160, 200], dist: [1100, 900], h: 220, cz: 500});
    return <Sc id="s14" t="day" mount="blue" c={c} objs={[...scatter(240, 3000, 14), ...aul3(0, -600, 6, 1100, 14, {smoke: true}),
      P3d(Daulet44, 0, 300, 20, {emo: 'joy', voice: 'ДӘУЛЕТ', A: {sh: [[0, 30], [20, 150], [60, 140]], el: 20, hand: 'open'}, head: look(15, 0, 10)} as any),
      R3d(Zhangir, 200, 2200 - f * 7, 180, 'walk', ZH_H, {emo: 'calm', hinge: 8}, 1, 'zh14'), ...life3(-200, 700, 8, 700, 14, f)]} />; } },
  // E03 жақын (2D): Дәулет «Апырай!» — таңғалып, қолдарын жайады
  {s: 'E03', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="day" id="e3" camp="aul" mount="alatau"><Daulet44 x={960} y={1000} s={1.2} yaw={-20} emo="surprised" A={{sh: 70, el: 40, hand: 'open'}} B={{sh: 70, el: 40, hand: 'open'}} pitch={-0.05} /></Jailau></Camera><Light20 id="le3" t="day" sun={[1500, 300]} /></> },
  // 015 2D түн: от басы; Жәңгір таяқпен жерге сызып, Дәулетке жаудың тәсілін көрсетеді
  {s: '015', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.3, 1.55]} focus={[960, 640]} focus2={[900, 700]}><Jailau t="night" id="j15" camp="aul" mount="alatau">
    <Campfire x={960} y={990} s={1.1} />
    <path d={`M 700 1040 L ${700 + Math.min(1, k * 1.5) * 160} 1040 M 760 1060 Q 820 ${1060 - Math.min(1, k * 1.5) * 30} 880 1050`} stroke="#2A1A10" strokeWidth={5} fill="none" />
    <Zhangir x={640} y={1010} s={1.1} yaw={40} pose="sitX" emo="think" voice="ЖӘҢГІР" A={{sh: [[0, 40], [20, 55], [40, 45], [60, 55], [80, 45]], el: 40, hand: 'hold'}} item={STICK} head={look(16, 10, 6)} />
    <Daulet44 x={1290} y={1010} s={1.1} yaw={-40} pose="sitX" emo="think" A={{sh: 20, el: 100, hand: 'chest'}} head={look(17, 8, 5)} /></Jailau></Camera><Light20 id="l15" t="night" sun={[960, 900]} vig={0.5} /></>; } },
  // E04 жақын (2D): Жәңгір «Һмм...» — от жарығында ойланып, иегін ұстайды
  {s: 'E04', r: () => <><Camera z={[2.0, 2.1]} focus={[900, 540]}><Jailau t="night" id="e4" camp="none" mount="alatau"><Campfire x={1300} y={1000} s={1.2} /><Zhangir x={900} y={1010} s={1.2} yaw={25} emo="think" A={{sh: 40, el: 140, hand: 'fist'}} head={[[0, 0], [20, 8]]} /></Jailau></Camera><Light20 id="le4" t="night" sun={[1300, 900]} vig={0.5} /></> },
  // 016 САБАҚ 2 (3D таң): Жәңгір ашық далада тұр, күн шығады; камера алыстап, айналады
  {s: '016', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [20, 70], dist: [900, 1500], h: [180, 320], cx: 60, cz: 260});
    return <Sc id="s16" t="dawn" mount="snow" sun={[1300, 450]} rays={0.7} c={c} objs={[...scatter(240, 3000, 16), walk3(Zhangir, 0, 200, 160, f, 1.4, {emo: 'determined', head: look(18, 0, 10), A: {sh: osc(6, 18, 30)}}), H3d(-420, 420, 120, {gait: 'graze', ...ZH_H})]} />; } },
];
