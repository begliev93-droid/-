// 8. Шығай ханның қазасы (1582) + 9. Одақтың бағасы + 10. Аманат және финал: 064–082, E15–E18
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Shigai, Tauekel, Esim, Abdolla, Erbol, Zhomart58, Bakai, Guard, Warrior, Elder, Folk, BukharaW, Envoy,
  cam, P3d, R3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, KeyWord, look, fidget, guards3, folk3, troops3, elders3,
  YurtIn20, Jailau, Palace, Banner, Raise, Sepia, Shadow, Dolly, Bed, Lamp, Spade, Shaft3d, KarizAul, Staff, Tent3d} from './common22';
import {STAFF} from './shotsA';

const kk = () => F() / D();
// қазып жатқан адам (күрек қолында, ырғақпен)
const digger = (C: React.FC<any>, X: number, Z: number, hd: number, ph = 0, emo = 'determined'): ReturnType<typeof P3d> => ({X, Z, hd, r: (p) => { const d = Math.sin(F() * 0.16 + ph);
  return <C x={p.x} y={p.y} s={p.k} yaw={Math.max(-90, Math.min(90, p.yaw))} emo={emo} hinge={18 + d * 12} A={{sh: 40 + d * 28, el: 40, hand: 'hold'}} item={<g transform="rotate(-20)"><Spade s={1.1} /></g>} B={{sh: 30 + d * 22, el: 60, hand: 'grip'}} />; }});
const karizObjs = (): ReturnType<typeof scatter> => [...scatter(220, 2600, 75), Shaft3d(0, 600, 1.1), Shaft3d(-700, 1100), Shaft3d(-1300, 1600), Shaft3d(700, 300), ...aul3(1200, 2200, 5, 900, 75, {smoke: true}), ...herd3(-1600, 2200, 5, 400, 75)];

export const shotsD: ShotDef[] = [
  // 064 СЕПИЯ 2D: бос орда — бос тақ, тақта сүйеулі таяқ, бүктелген ақ киіз; камера баяу жылжиды
  {s: '064', r: () => { const k = kk(); return <Sepia id="sp64" k={0.75}><Dolly k={k} dx={150} z={[1.02, 1.12]} fy={700} back={<YurtIn20 id="i64" orda chest={false} />}
    mid={<g><path d="M 700 900 L 1220 900 L 1240 960 L 680 960 Z" fill="#F2EEE2" stroke="#8A7A5A" strokeWidth={4} /><path d="M 700 920 L 1230 920" stroke="#C8B88A" strokeWidth={3} />
      <g transform="translate(1130,960) rotate(-14)"><Staff r={0} /></g>{[260, 1660].map((x, i) => <Guard key={i} i={160 + i} x={x} y={1010} s={1.05} yaw={i ? -30 : 30} emo="sad" pitch={0.1} />)}</g>} /><Light20 id="l64" t="gold" sun={[960, 300]} vig={0.7} /></Sepia>; } },
  // 065 ЕСТЕЛІК 2D: Шығай төсекте, Тәуекел тізе бүгіп отыр; шырақ
  {s: '065', r: () => { const k = kk(); return <Sepia id="sp65" k={0.4}><Camera z={[1.15, 1.35]} focus={[880, 720]}><YurtIn20 id="i65" night orda chest={false}>
    <Bed x={900} y={960} s={1.1}><g transform="translate(-300,-58)"><Shigai x={0} y={0} s={0.95} pose="sitX" lean={-16} yaw={40} emo="warm" A={{sh: [[0, 10], [50, 50]], el: 40, hand: 'open'}} /></g></Bed>
    <Tauekel x={1300} y={1020} s={1.1} pose="kneel" yaw={-50} emo="sad" head={look(65, 0, 6)} /><Lamp x={560} y={990} s={1.1} id="lp65" /></YurtIn20></Camera><Light20 id="l65" t="night" sun={[560, 820]} vig={0.65} /></Sepia>; } },
  // E15 ІРІ: Шығай «Аһ...» — көзін жұмып, басын жастыққа қояды
  {s: 'E15', r: () => <Sepia id="spe15" k={0.4}><Camera z={[2.3, 2.35]} focus={[620, 700]}><YurtIn20 id="ie15" night orda chest={false}><Bed x={900} y={960} s={1.1}><g transform="translate(-300,-58)"><Shigai x={0} y={0} s={0.95} pose="sitX" lean={[[0, -16], [30, -26]]} yaw={40} emo="tired" blink={1} /></g></Bed><Lamp x={1100} y={990} s={1.1} id="lpe15" /></YurtIn20></Camera><Light20 id="le15" t="night" sun={[1100, 820]} vig={0.7} /></Sepia> },
  // 066 2D ІРІ: Тәуекел әкесінің қолын маңдайына тигізеді
  {s: '066', r: () => <Sepia id="sp66" k={0.4}><Camera z={[1.6, 1.75]} focus={[1000, 700]}><YurtIn20 id="i66" night orda chest={false}>
    <Bed x={900} y={960} s={1.1}><g transform="translate(-300,-58)"><Shigai x={0} y={0} s={0.95} pose="sitX" lean={-16} yaw={50} emo="warm" A={{sh: 75, el: 10, hand: 'open'}} /></g></Bed>
    <Tauekel x={1240} y={1020} s={1.1} pose="kneel" yaw={-55} emo="cry" pitch={[[0, 0], [30, 0.2]]} A={{sh: [[0, 30], [30, 90]], el: [[0, 40], [30, 130]], hand: 'hold'}} /><Lamp x={1550} y={990} s={1.1} id="lp66" /></YurtIn20></Camera><Light20 id="l66" t="night" sun={[1550, 820]} vig={0.65} /></Sepia> },
  // E16 ІРІ: Тәуекел «Ох...» — басын иіп, иығы дірілдейді
  {s: 'E16', r: () => <Sepia id="spe16" k={0.4}><Camera z={[2.2, 2.25]} focus={[1240, 640]}><YurtIn20 id="ie16" night orda chest={false}><Tauekel x={1240} y={1020} s={1.1} pose="kneel" yaw={-40} emo="cry" pitch={0.22} lean={[[0, 4], [8, 8], [16, 4], [24, 8], [32, 4]]} A={{sh: 40, el: 120, hand: 'chest'}} /><Lamp x={1550} y={990} s={1.1} id="lpe16" /></YurtIn20></Camera><Light20 id="le16" t="night" sun={[1550, 820]} vig={0.7} /></Sepia> },
  // 067 2D: Тәуекел ақ киізге көтеріледі; алдыңғы планда жас Есім қарап тұр
  {s: '067', r: () => { const k = kk(); return <><Camera z={[1.15, 1.0]} focus={[960, 640]}><Raise id="r67" grab={k * 3} lift={(k - 0.3) / 0.5} center={((p: any) => <Tauekel {...p} />) as any} kerey={{emo: 'determined'}} four={[Warrior, Elder, Warrior, Elder].map((W, i) => (p: any) => <W i={i + 171} {...p} />) as any} /></Camera>
    <Esim x={1650} y={1140} s={1.3} yaw={-35} emo="moved" head={look(67, 0, 8)} A={{sh: fidget(67)}} /><KeyWord text="ДЕРЕК" at={wf('067', 'Тәуекел')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l67" t="gold" sun={[1500, 260]} vig={0.4} />
    <NameTag name="ТӘУЕКЕЛ ХАН" role="1582–1598" at={wf('067', 'Тәуекел')} align="right" y={200} /></>; } },
  // 068 3D: рәсімнен кейін Есім ағасының жанында сұрайды; артта жұрт тарап жатыр
  {s: '068', r: () => { const k = kk(); const c = cam(k, {ang: [30, 15], dist: [650, 580], h: 280, cz: 300}); return <Sc id="s68" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 68), Y3d(0, 1500, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}), ...guards3(-330, 1300, 2, 660, 180, 68), ...folk3(-600, 1100, 8, 500, 68, 40), ...folk3(700, 1100, 8, 500, 69, 320),
    P3d(Esim, -120, 300, 110, {emo: 'sad', head: look(68, 0, 6), A: {sh: fidget(68)}}), P3d(Tauekel, 160, 330, 250, {emo: 'calm', head: look(69, 0, 6)})]} />; } },
  // 069 2D: Тәуекел інісін құшақтайды
  {s: '069', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 580]}><Jailau t="gold" id="j69" camp="orda">
    <Esim x={1010} y={1050} s={1.05} yaw={-20} emo="moved" A={{sh: 60, el: 40, hand: 'open'}} /><Tauekel x={900} y={1060} s={1.15} yaw={40} emo="warm" A={{sh: [[0, 20], [20, 80]], el: [[0, 30], [20, 70]], hand: 'open'}} B={{sh: [[0, 20], [20, 70]], el: 60, hand: 'open'}} /></Jailau></Camera><Light20 id="l69" t="gold" sun={[1500, 260]} vig={0.45} /></> },
  // 070 7-САБАҚ 3D КРАН жоғары: орда, жаңа хан туы, күзет, жұрт — камера көтеріліп кең көрініс ашады
  {s: '070', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 15], dist: [1200, 2400], h: [300, 1100], cz: 900, hy: 450}); return <Sc id="s70" t="gold" mount="blue" c={c} objs={[...scatter(260, 3200, 70), Y3d(0, 1500, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 2800, 10, 2000, 70, {smoke: true}),
    T3d(-450, 1000, 1.3), T3d(450, 1000, 1.3, '#B8302A'), ...guards3(-660, 1150, 5, 330, 180, 70), ...folk3(-900, 600, 12, 500, 70, 60), ...folk3(900, 600, 12, 500, 71, 300), P3d(Tauekel, 0, 1050, 180, {emo: 'determined'}), P3d(Esim, 200, 1000, 200, {emo: 'calm'})]} />; } },
  // 071 2D: Бұхара сарайы — қазақ елшісі Абдолланың алдында тағзым етеді
  {s: '071', r: () => { const k = kk(); return <><Camera z={[1.0, 1.2]} focus={[960, 640]}><Palace id="pl71">
    {[620, 1300].map((x, i) => <Guard key={i} i={180 + i} bukhara x={x} y={820} s={0.78} yaw={i ? -25 : 25} head={look(180 + i, 0, 10)} />)}
    <Abdolla x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="proud" A={{sh: [[0, 20], [60, 50]], el: 40, hand: 'palmUp'}} B={{sh: 28, el: 40, hand: 'relax'}} />
    {[280, 1640].map((x, i) => <BukharaW key={'v' + i} i={182 + i} x={x} y={960} s={0.95} yaw={i ? -40 : 40} emo="sly" A={{sh: fidget(182 + i)}} />)}
    <Envoy x={960} y={1060} s={1.15} yaw={-170 as any} pose="bow" hinge={30} emo="ashamed" /></Palace></Camera><KeyWord text="ДЕРЕК: зерттеушілер" at={wf('071', 'Зерттеушілер')} size={52} y={1000} accent="#E8A13A" /><Light20 id="l71" t="gold" sun={[960, 200]} vig={0.5} /></>; } },
  // 072 3D: лагерь, бұхар әмірлері атта тәкаппар өтеді; Ербол ренжіп қарайды
  {s: '072', r: () => { const k = kk(); const c = cam(k, {ang: [-30, -10], dist: [900, 800], h: 300, cz: 300}); return <Sc id="s72" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 72), Tent3d(900, 1500, 1.4), Tent3d(-600, 1800, 1.3, '#7A2A3A'), T3d(700, 1200, 1.3, '#2A8A5A'),
    ...[0, 1].map((i) => R3d(((p: any) => <BukharaW i={190 + i} {...p} />) as any, 1200 - k * 1400 - i * 300, 700 + i * 160, 270, 'walk', {coat: ['#E4E0D8', '#C8A46A'][i], tack: {blanket: '#1E6A4A', orn: '#D9AE4A'}}, {emo: 'proud'}, 0.95, 'b72' + i)),
    P3d(Erbol, -100, 300, 150, {emo: 'angry', head: look(72, 20, 14), A: {sh: 20, el: 90, hand: 'fist'}}), P3d(Zhomart58, -320, 360, 130, {emo: 'stern'})]} />; } },
  // 073 2D: Жомарт ұлының иығына қол қояды
  {s: '073', r: () => <><Camera z={[1.45, 1.55]} focus={[960, 600]}><Jailau t="gold" id="j73" camp="none"><Tent3dFlat />
    <Zhomart58 x={820} y={1040} s={1.15} yaw={40} emo="warm" A={{sh: 66, el: 24, hand: 'open'}} /><Erbol x={1100} y={1050} s={1.12} yaw={-30} emo="think" head={look(73, 0, 6)} /></Jailau></Camera><Light20 id="l73" t="gold" sun={[1500, 260]} vig={0.5} /></> },
  // 074 8-САБАҚ 3D: Жомарт пен Ербол өз ауылына, өз туының астына қайтады (камера ілеседі)
  {s: '074', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [40, 20], dist: [1300, 1100], h: 380, cx: -400 + k * 500, cz: 600}); return <Sc id="s74" t="gold" mount="blue" c={c} objs={[...scatter(240, 2800, 74), ...aul3(600, 1800, 6, 900, 74, {smoke: true}), T3d(300, 1300, 1.3, '#2A7AB8'),
    R3d(Zhomart58, -800 + f * 2.5, 600, 70, 'walk', {coat: '#7A4A2A'}, {emo: 'calm'}, 0.95, 'z74'), R3d(Erbol, -1000 + f * 2.5, 750, 70, 'walk', {coat: '#5A3A26', blaze: 'star'}, {emo: 'smile'}, 0.95, 'e74'), ...herd3(1500, 1200, 8, 500, 74)]} />; } },
  // 075 2D: күз, кәріз басы, су сылдырайды; Бақай жұмыс істеп жатыр (камера панорама)
  {s: '075', r: () => { const k = kk(); const f = F(); const d = Math.sin(f * 0.16); return <KarizAul t="gold" id="ka75" pan={-80 + 160 * k}>
    <Bakai x={1100} y={1010} s={0.95} yaw={-30} emo="calm" hinge={18 + d * 12} A={{sh: 40 + d * 28, el: 40, hand: 'hold'}} item={<g transform="rotate(-20)"><Spade s={1.1} /></g>} B={{sh: 30 + d * 22, el: 60, hand: 'grip'}} />
    <Zhomart58 x={500 + 200 * sm(k * 1.5)} y={1020} s={0.98} yaw={40} pose={k < 0.66 ? 'walk' : 'stand'} emo="calm" /><Erbol x={300 + 200 * sm(k * 1.5)} y={1030} s={0.98} yaw={40} pose={k < 0.66 ? 'walk' : 'stand'} emo="think" /></KarizAul>; } },
  // 076 3D жақын: Жомарт күректі алып, Бақайға көмектеседі
  {s: '076', r: () => { const k = kk(); const c = cam(k, {ang: [-40, -10], dist: [750, 650], h: 280, cz: 600}); return <Sc id="s76" t="gold" mount="blue" c={c} objs={[...karizObjs(), digger(Zhomart58, -200, 560, 120, 0, 'calm'), digger(Bakai, 220, 600, 240, 1.6, 'smile'), P3d(Erbol, 0, 900, 180, {emo: 'think', head: look(76, 0, 10)})]} />; } },
  // E17 ІРІ: Жомарт «Һм...» — тоқтап, күрекке сүйеніп, ұлына қарайды
  {s: 'E17', r: () => { const k = kk(); const c = cam(k, {ang: [-20, -14], dist: [430, 410], h: 320, cx: -200, cz: 560}); return <Sc id="se17" t="gold" mount="blue" c={c} objs={[...karizObjs(), P3d(Zhomart58, -200, 560, 160, {emo: 'think', A: {sh: 20, el: 30, hand: 'hold'}, item: <Spade s={1.1} />, head: [[0, 0], [20, 25]]})]} />; } },
  // 077 3D: Ербол да күрек алады — үшеуі бірге қазады; камера айналады
  {s: '077', r: () => { const k = kk(); const c = cam(k, {ang: [10, 50], dist: [850, 750], h: 300, cz: 600}); return <Sc id="s77" t="gold" mount="blue" c={c} objs={[...karizObjs(), digger(Zhomart58, -200, 560, 120, 0, 'calm'), digger(Bakai, 220, 600, 240, 1.6, 'smile'), digger(Erbol, 0, 820, 180, 3.1, 'determined')]} />; } },
  // 078 9-САБАҚ 2D: шырақ жарығы; киізге ұрпақтардың көлеңкесі түседі (Шығай — Тәуекел — Есім; Жомарт — Ербол)
  {s: '078', r: () => { const k = kk(); return <><Camera z={[1.0, 1.12]} focus={[960, 600]}><YurtIn20 id="i78" night chest={false}>
    <Shadow id="sh78" o={0.7} blur={5}><g transform="translate(0,-60) scale(1.05,1)"><Shigai x={380} y={900} s={1.0} yaw={40} {...STAFF} emo="calm" /><Tauekel x={620} y={900} s={1.05} yaw={40} emo="calm" /><Esim x={820} y={900} s={0.95} yaw={40} emo="calm" />
      <Zhomart58 x={1150} y={900} s={1.0} yaw={40} emo="calm" A={{sh: 50, el: 20, hand: 'open'}} /><Erbol x={1380} y={900} s={1.02} yaw={40} emo="calm" /></g></Shadow>
    <Lamp x={960} y={1010} s={1.2} id="lp78" /></YurtIn20></Camera><Light20 id="l78" t="night" sun={[960, 820]} vig={0.6} /></>; } },
  // 079 3D: Бақай күрекке сүйеніп күледі; Жомарт пен Ербол жымияды
  {s: '079', r: () => { const k = kk(); const c = cam(k, {ang: [20, 5], dist: [650, 600], h: 290, cx: 100, cz: 650}); return <Sc id="s79" t="gold" mount="blue" c={c} objs={[...karizObjs(),
    P3d(Bakai, 220, 600, 200, {emo: 'laugh', A: {sh: 20, el: 30, hand: 'hold'}, item: <Spade s={1.1} />, B: {sh: [[0, 10], [40, 40], [80, 20]], el: 60, hand: 'open'}}), P3d(Zhomart58, -200, 560, 140, {emo: 'smile', head: look(79, 0, 8)}), P3d(Erbol, 0, 820, 170, {emo: 'laugh'})]} />; } },
  // E18 ІРІ: Бақай «Ха-ха!» — басын шалқайтып күледі
  {s: 'E18', r: () => { const k = kk(); const c = cam(k, {ang: [10, 6], dist: [420, 410], h: 320, cx: 220, cz: 600}); return <Sc id="se18" t="gold" mount="blue" c={c} objs={[...karizObjs(), P3d(Bakai, 220, 600, 190, {emo: 'laugh', pitch: [[0, 0], [8, -0.16], [16, -0.06], [24, -0.16]], A: {sh: 20, el: 30, hand: 'hold'}, item: <Spade s={1.1} />, B: {sh: 60, el: 100, hand: 'open'}})]} />; } },
  // 080 10-САБАҚ 2D: кешкі дала, ауылдар; Жомарт пен Ербол ауылға қарай жүріп барады; камера алыстайды
  {s: '080', r: () => { const k = kk(); return <><Camera z={[1.35, 1.0]} focus={[900, 680]}><Jailau t="dusk" id="j80" camp="aul" rays={0.5}>
    <Zhomart58 x={820 + 120 * k} y={1000} s={0.9} yaw={20} pose="walk" walkSp={0.12} emo="calm" A={{sh: 10, el: 10, hand: 'hold'}} item={<Spade s={1.0} />} /><Erbol x={1000 + 120 * k} y={1010} s={0.9} yaw={20} pose="walk" walkSp={0.12} emo="smile" /></Jailau></Camera><Light20 id="l80" t="dusk" sun={[1450, 520]} vig={0.5} /></>; } },
  // 081 ПІКІРГЕ ЖАЗ 3D: төбеде Тәуекел мен Есім кешкі далаға қарап тұр; камера арттан айналады
  {s: '081', r: () => { const k = kk(); const c = cam(k, {ang: [170, 200], dist: [900, 800], h: 300, cz: 0}); return <Sc id="s81" t="dusk" mount="snow" sun={[1450, 470]} rays={0.6} c={c} objs={[...scatter(240, 2800, 81), ...aul3(0, -1800, 9, 1500, 81, {smoke: true}), ...herd3(-1200, -1200, 8, 500, 81),
    P3d(Tauekel, -120, 0, 0, {emo: 'calm', head: look(81, 0, 10)}), P3d(Esim, 120, 40, 10, {emo: 'calm', head: look(82, 0, 10)})]} />; } },
  // 082 ЖАЗЫЛ 2D: кешкі дала, камера алыстап, күн батады
  {s: '082', r: () => <><Camera z={[1.25, 1.0]} focus={[960, 640]}><Jailau t="dusk" id="j82" camp="orda" rays={0.7}>
    <Tauekel x={880} y={1000} s={0.85} yaw={-160 as any} emo="calm" /><Esim x={1040} y={1005} s={0.78} yaw={-160 as any} emo="calm" /></Jailau></Camera><Light20 id="l82" t="dusk" sun={[1450, 520]} vig={0.55} /></> },
];
// 073 артқы планы: бұхар шатырлары (2D)
import {Tent} from './sets22';
const Tent3dFlat: React.FC = () => <g>{[[400, 800, 0.8], [1500, 790, 0.9]].map(([x, y, s], i) => <Tent key={i} x={x} y={y} s={s} c={i ? '#7A2A3A' : undefined} />)}</g>;
