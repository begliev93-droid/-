// 10. Аманат және финал: 068–078, E17–E18.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D} from './h';
import {Esim33, Erbol42, Zhomart74, Daulet, Saule, Bakai, Warrior,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, look, fidget, guards3, folk3,
  YurtIn20, Map20, Bed, Lamp, Sepia, Dagger, Spade, Shaft3d, Jailau,
  osc, walk3, life3, In3, Wall3d} from './common23';
import {Spear} from '../ep22/cast22';

const kk = () => F() / D();
const BH = {coat: '#8A5A2E', blaze: 'blaze' as const, socks: 1};
const DG = <g transform="rotate(90) translate(0,-10)"><Dagger s={1.3} sheath /></g>;

export const shotsD: ShotDef[] = [
  // 068 СЕПИЯ: бос шатыр, төсек бос, қылыш пен ту ілулі; камера баяу алыстайды
  {s: '068', r: () => <><Sepia id="sp68" k={0.9}><Camera z={[1.3, 1.05]} focus={[900, 640]}><YurtIn20 id="y68" night lamp={[1500, 500]}><Bed x={900} y={960} s={1.1} empty />
    <g transform="translate(1250,560) rotate(-30)"><Dagger s={3} sheath /></g><g transform="translate(560,980)"><Spear x={0} y={0} s={1.8} flag="#2A7AB8" /></g></YurtIn20></Camera></Sepia><Lamp x={1500} y={500} id="lm68" k={0.5} /></> },
  // 069 САБАҚ 9 (3D): Есім Ташкент қабырғасы алдында, күзет пен жұрт; камера айналып көтеріледі (кеш)
  {s: '069', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-30, 30], dist: [1200, 1600], h: [240, 520], cz: 500}); return <Sc id="s69" t="dusk" mount="none" sun={[1400, 470]} rays={0.5} c={c} objs={[...scatter(240, 3200, 69),
    Wall3d(0, 1900, 1.6, {city: 'tashkent', gate: 0.3, defenders: 0.5}), Wall3d(-2300, 2000, 1.6, {city: 'tashkent', defenders: 0.4, seed: 11}), P3d(Esim33, 0, 400, 180, {emo: 'think', head: look(69, 0, 10), A: {sh: fidget(69)}}),
    ...guards3(-300, 700, 2, 600, 180, 69), ...life3(0, 1100, 8, 900, 69, f)]} />; } },
  // 070 КАРТА: Ташкент, Түркістан, Сауран, Отырар, Сайрам, Сығанақ — қазақ туы; Самарқан сөнеді
  {s: '070', r: () => { const k = kk(); return <><Map20 zoom={[980, 820, 1.9]} zoom2={[990, 800, 2.3]} zk={sm(k)} pins={['tashkent', 'turk', 'sauran', 'otyrar', 'sairam', 'sygnak', 'samar', 'bukhara']} hi={['tashkent', 'turk', 'sauran', 'otyrar', 'sairam', 'sygnak']} khan={1} /><Light20 id="l70" t="day" grain={false} vig={0.3} /></>; } },
  // 071 3D: кешкі ауыл; Ербол атынан түсіп жаяу келеді, Жомарт пен Дәулет күтіп тұр; камера жанынан ілеседі
  {s: '071', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-60, -30], dist: [1000, 850], h: 230, cz: 400 - f * 1.4}); return <Sc id="s71" t="dusk" mount="snow" sun={[1450, 470]} rays={0.5} c={c} objs={[...scatter(260, 3000, 71), ...aul3(0, 1500, 7, 1700, 71, {smoke: true}), ...life3(0, 1100, 5, 900, 71, f),
    walk3(Erbol42, 0, 800, 180, f, 1.6, {emo: 'sad', voice: 'ЕРБОЛ', walkSp: 0.1}), H3d(200, 900 - f * 1.6, 180, {gait: 'walk', ...BH, head: 20}),
    P3d(Zhomart74, -120, 160, 0, {emo: 'sad', head: look(71, 0, 6)}), P3d(Daulet, 140, 140, 0, {emo: 'worried', head: look(72, 0, 8)}), P3d(Saule, 380, 260, 250, {emo: 'sad', A: {sh: 40, el: 100, hand: 'chest'}})]} />; } },
  // 072 3D: Жомарт белінен қанжарды шешіп, Ерболға ұсынады; камера екеуін баяу айналады
  {s: '072', r: () => { const k = kk(); const give = sm(k * 2 - 0.4); const c = cam(k, {ang: [40, -20], dist: [800, 700], h: 250, cz: 320}); return <Sc id="s72" t="dusk" mount="snow" sun={[1450, 470]} rays={0.5} c={c} objs={[...scatter(260, 3000, 72), ...aul3(0, 1700, 6, 1600, 72, {smoke: true}),
    P3d(Zhomart74, 130, 340, 270, {emo: 'warm', voice: 'ЖОМАРТ', A: {sh: 20 + 55 * give, el: 30 - 20 * give, hand: 'hold'}, item: DG, head: look(73, 0, 4)}), P3d(Erbol42, -130, 320, 90, {emo: 'sad', hinge: 8, head: look(74, 0, 4)}),
    P3d(Daulet, -260, 620, 60, {emo: 'calm', head: look(75, 0, 6)})]} />; } },
  // E17 (2D): Жомарт «Һм...» — басын изейді
  {s: 'E17', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="dusk" id="e17" camp="aul" mount="alatau"><Zhomart74 x={960} y={1000} s={1.2} yaw={25} emo="warm" pitch={[[0, 0], [8, 0.12], [16, 0.02]]} A={{sh: 60, el: 20, hand: 'hold'}} item={DG} /></Jailau></Camera><Light20 id="le17" t="dusk" sun={[1500, 520]} /></> },
  // 073 (2D): Ербол қанжарды екі қолымен алып, маңдайына тигізеді
  {s: '073', r: () => { const k = kk(); const up = sm(k * 2 - 0.3); return <><Camera z={[1.55, 1.75]} focus={[960, 540]}><Jailau t="dusk" id="j73" camp="aul" mount="alatau"><Zhomart74 x={1380} y={1010} s={1.1} yaw={-45} emo="warm" />
    <Erbol42 x={880} y={1000} s={1.15} yaw={25} emo="warm" voice="ЕРБОЛ" pitch={0.08 * up} A={{sh: 60 + 90 * up, el: 40 + 100 * up, hand: 'hold'}} B={{sh: 60 + 90 * up, el: 40 + 100 * up, hand: 'hold'}} item={DG} /></Jailau></Camera><Light20 id="l73" t="dusk" sun={[1500, 520]} /></>; } },
  // 074 3D жақын: Дәулет қанжарға қарап сұрайды; камера оның артынан бетіне қарай айналады
  {s: '074', r: () => { const k = kk(); const c = cam(k, {ang: [150, 210], dist: [700, 620], h: 220, cz: 320}); return <Sc id="s74" t="dusk" mount="snow" sun={[1450, 470]} c={c} objs={[...scatter(260, 3000, 74), ...aul3(0, -1500, 6, 1600, 74, {smoke: true}),
    P3d(Erbol42, 120, 240, 300, {emo: 'warm', A: {sh: 50, el: 40, hand: 'hold'}, item: DG}), P3d(Daulet, -80, 380, 160, {emo: 'surprised', voice: 'ДӘУЛЕТ', head: look(76, 0, 4), pitch: 0.05})]} />; } },
  // 075 3D: кәріз басы; қарт Бақай күректі Дәулетке ұсынып күледі; камера айналады
  {s: '075', r: () => { const k = kk(); const give = sm(k * 2 - 0.5); const c = cam(k, {ang: [-35, 20], dist: [900, 780], h: 240, cz: 320}); return <Sc id="s75" t="dusk" mount="snow" sun={[1450, 470]} rays={0.4} c={c} objs={[...scatter(220, 2600, 75), Shaft3d(-400, 500), Shaft3d(200, 1200), ...aul3(0, 2200, 6, 1500, 75, {smoke: true}),
    P3d(Bakai, 140, 320, 250, {emo: 'laugh', voice: 'БАҚАЙ', A: {sh: 30 + 50 * give, el: 30, hand: 'hold'}, item: give < 0.9 ? <g transform="rotate(170) translate(0,-40)"><Spade s={1.1} /></g> : undefined}),
    P3d(Daulet, -120, 300, 90, {emo: give > 0.9 ? 'joy' : 'surprised', A: {sh: 30 + 40 * give, el: 30, hand: 'hold'}, item: give >= 0.9 ? <g transform="rotate(170) translate(0,-40)"><Spade s={1.1} /></g> : undefined}),
    P3d(Erbol42, -380, 620, 70, {emo: 'smile', head: look(77, 0, 6)})]} />; } },
  // E18 (2D): Бақай «Ха-ха!»
  {s: 'E18', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="dusk" id="e18" camp="aul" mount="alatau"><Bakai x={960} y={1000} s={1.2} yaw={-20} emo="laugh" A={{sh: [[0, 20], [6, 30], [12, 20], [18, 30]], el: 100, hand: 'chest'}} /></Jailau></Camera><Light20 id="le18" t="dusk" sun={[1500, 520]} /></> },
  // 076 САБАҚ 10 (3D, көтерілу): кешкі дала — ауылдар, үйір, жұрт өз ісінде; Дәулет кәріз қазып жатыр
  {s: '076', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-20, 20], dist: [900, 2200], h: [220, 900], cz: 400}); return <Sc id="s76" t="dusk" mount="snow" sun={[1450, 470]} rays={0.6} c={c} objs={[...scatter(300, 4000, 76), Shaft3d(-400, 500), Shaft3d(200, 1200), Shaft3d(800, 1900),
    P3d(Daulet, 0, 360, 200, {emo: 'determined', hinge: 26, A: {sh: osc(40, 110, 30), el: 30, hand: 'hold'}, item: <g transform="rotate(160)"><Spade s={1} /></g>}), P3d(Bakai, -260, 420, 140, {emo: 'smile', head: look(78, 0, 8)}),
    ...aul3(0, 2400, 10, 2400, 76, {smoke: true}), ...herd3(-1800, 1600, 10, 600, 76), ...life3(400, 1400, 8, 1000, 76, f)]} />; } },
  // 077 3D: кешкі от басы — отбасы (Жомарт, Ербол, Сәуле, Дәулет); камера айналады
  {s: '077', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 40], dist: [900, 800], h: 300, cz: 300}); return <Sc id="s77" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 3000, 77), Hearth3d(0, 300, 1, true), Y3d(0, 1200, 2.2, {smoke: true}),
    P3d(Zhomart74, -260, 360, 90, {pose: 'sitX', emo: 'warm', head: look(79, 0, 6)}), P3d(Erbol42, 260, 360, 270, {pose: 'sitX', emo: 'calm', A: {sh: 40, el: 60, hand: 'hold'}, item: DG}),
    P3d(Saule, 120, 560, 210, {pose: 'kneel', emo: 'smile'}), P3d(Daulet, -110, 560, 150, {pose: 'sitX', emo: 'joy', head: look(80, 0, 10)})]} />; } },
  // 078 2D: кешкі дала, ту желмен; камера баяу алыстайды
  {s: '078', r: () => <><Camera z={[1.2, 1.0]} focus={[960, 600]}><Jailau t="dusk" id="j78" camp="orda" mount="alatau" rays={0.6} /></Camera><Light20 id="l78" t="dusk" sun={[1500, 520]} /></> },
];
