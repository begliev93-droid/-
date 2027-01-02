// 7. Сатқындық (1627) + 8. Сайрам шайқасы + 9. Қатаған (аңыз): 039–055, E11–E15.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Esim60, Erbol72, Daulet43, Saule67, Aqan, Tursyn, Warrior, Bi, Oirat, Katagan, Guard,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, army3,
  YurtIn20, Jailau, Sepia, Dust20, BattleHaze, Volley, TopArmy, AerialField, FallenFlag3d, Folk,
  osc, walk3, life3, In3, Wall3d, Turkestan, Yasawi3d, Carpet3d, EmptyCamp3d} from './common24';
import {Kosh} from '../ep14/kosh14';
import {STAFF} from '../ep22/shotsA';
import {EH, BH, ORDA, biRing} from './shotsA';

const kk = () => F() / D();
const KTH = {coat: '#2A1E18', mane: '#0E0A08', socks: 1};
// қашқан жұрт (2D): әйелдер, қариялар, балалар екі жаққа жүгіреді
const Flee: React.FC<{f: number; seed: number; n?: number}> = ({f, seed, n = 8}) => <>{Array.from({length: n}).map((_, i) => { const kd = (['woman', 'oldman', 'boy', 'girl', 'oldwoman', 'man'] as const)[i % 6]; const dir = i % 2 ? 1 : -1;
  const x = ((300 + i * 230 + dir * f * (kd === 'boy' || kd === 'girl' ? 7 : 4.5)) % 2200 + 2200) % 2200 - 140; return <Folk key={i} i={seed + i} kind={kd} x={x} y={960 + (i % 3) * 30} s={0.78} pose="run" walkSp={0.3} yaw={dir * 70} emo="shock" />; })}</>;

export const shotsC: ShotDef[] = [
  // 039 1627 3D: шығыстағы дала; Есімнің жасағы ойраттарға қарсы шабады; камера жанынан
  {s: '039', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-75, -55], dist: [2300, 1900], h: [420, 320], cz: 0});
    return <><Sc id="s39" t="gold" mount="snow" c={c} objs={[...scatter(220, 3200, 39, 'dry'), R3d(Esim60, -200, -900 + f * 16, 0, 'gallop', EH, {emo: 'angry', A: {sh: 150, el: 10, hand: 'fist'}}, 1, 'es39'),
      ...army3({X: 0, Z: -1500 + f * 16, rows: 3, cols: 9, dx: 280, dz: 360, hd: 0, gait: 2, f, flagEvery: 9, seed: 39}),
      ...army3({X: 0, Z: 1500 - f * 10, rows: 3, cols: 9, dx: 280, dz: 360, hd: 180, gait: 2, team: 'mog', f, flagEvery: 9, flag: '#C8A04A', seed: 40}),
      P3d(((p: any) => <Oirat i={1} {...p} />) as any, 900, 600 - f * 6, 180, {pose: 'run', emo: 'angry', A: {sh: 140, el: 20, hand: 'fist'}} as any)]} /><BattleHaze id="bh39" k={0.4} />
      <NameTag name="ОЙРАТТАР" role="яғни қалмақтар (жоңғарлар)" at={wf('039', 'ойраттар') - 6} align="right" /></>; } },
  // 040 3D: Есім жоқта — Тұрсынның жасағы Түркістанға кіреді; ордада абыр-сабыр, жұрт қашады
  {s: '040', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [20, 0], dist: [2300, 2000], h: [460, 380], cz: 900});
    return <><Sc id="s40" t="dusk" mount="none" sun={[1550, 470]} rays={0.3} c={c} objs={[...scatter(200, 3200, 40), Yasawi3d(400, 2600, 1.6, 0.6), Wall3d(-1800, 2300, 1.6, {city: 'tashkent', gate: 0, seed: 9}),
      R3d(Tursyn, -400, 400 + f * 12, 0, 'gallop', KTH, {emo: 'angry'}, 1, 'tu40'), ...army3({X: -400, Z: -300 + f * 12, rows: 3, cols: 6, dx: 280, dz: 360, hd: 0, gait: 2, f, flagEvery: 6, flag: '#9A1E1E', seed: 41}),
      ...Array.from({length: 9}).map((_, i) => walk3(((p: any) => <Folk i={400 + i} kind={(['woman', 'oldman', 'boy', 'girl', 'oldwoman'] as const)[i % 5]} {...p} />) as any, 200 + (i % 3) * 260, 1500 + Math.floor(i / 3) * 200, i % 2 ? 60 : 120, f, 4.6, {pose: 'run', walkSp: 0.3, emo: 'shock'}))]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={760} y={880} w={1200} k={0.7} /></svg><Light20 id="l40" t="dusk" sun={[1550, 470]} vig={0.5} /></>; } },
  // 041 2D: Түркістан көшесі, түтін; Сәуле немересі Ақанды қора артына итереді
  {s: '041', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.45, 1.6]} focus={[960, 600]}><Turkestan id="tk41" t="dusk" near smoke={0.8}><Flee f={f} seed={41} n={5} />
    <Saule67 x={1080} y={1010} s={1.05} yaw={-35} emo="worried" voice="СӘУЛЕ" A={{sh: [[0, 20], [10, 80], [40, 90], [70, 60]], el: 10, hand: 'open'}} B={{sh: fidget(41), el: 40}} head={[[0, 40], [30, -20], [60, 20]]} />
    <Aqan x={820 - sm(k * 3) * 40} y={1010} s={1.0} yaw={45} emo="shock" A={{sh: 30, el: 60, hand: 'open'}} /></Turkestan></Camera><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={960} y={920} w={1400} k={0.5} /></svg>
    <NameTag name="АҚАН" role="Дәулеттің ұлы, 15 жаста" at={wf('041', 'Ақан') + 10} align="right" /></>; } },
  // 042 2D жақын: Ақан әжесінің қолынан ұстап, тастамайды
  {s: '042', r: () => { const k = kk(); return <><Camera z={[1.7, 1.85]} focus={[960, 560]}><Turkestan id="tk42" t="dusk" near smoke={0.6}>
    <Saule67 x={1140} y={1010} s={1.05} yaw={-40} emo="worried" A={{sh: 50, el: 20, hand: 'open'}} head={look(42, -6, 6)} />
    <Aqan x={820} y={1010} s={1.0} yaw={45} emo="determined" voice="АҚАН" A={{sh: [[0, 30], [20, 70]], el: 10, hand: 'grip'}} B={{sh: [[0, 20], [40, 60]], el: 40, hand: 'open'}} /></Turkestan></Camera></>; } },
  // E11 (2D жақын): Ақан «Ой!» — шошиды
  {s: 'E11', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 540]}><Turkestan id="e11" t="dusk" near smoke={0.6}><Aqan x={960} y={1010} s={1.1} yaw={25} emo="shock" A={{sh: 60, el: 120, hand: 'open'}} pitch={-0.06} /></Turkestan></Camera></> },
  // 043 3D түн: хабаршы шауып, шығыстағы әскердің лагеріне жетеді; от басында жігіттер орындарынан тұрады
  {s: '043', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.55); const z = 600 + (1 - Math.min(f, t1) / t1) * 1200; const c = cam(k, {ang: [-30, 10], dist: [1300, 1050], h: 260, cz: 500});
    return <><Sc id="s43" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 3000, 43, 'night'), Hearth3d(-200, 200, 1, true), Hearth3d(600, 900, 1, true),
      R3d(Warrior as any, 200, z, 180, f < t1 ? 'gallop' : 'stand', BH, {i: 88, emo: 'worried', A: {sh: [[0, 20], [t1, 120]], el: 10, hand: 'open'}} as any, 1, 'ms43'),
      ...[-450, -200, 50].map((x, i) => P3d(Warrior as any, x, 380 + i * 30, 160 + i * 10, {i: 43 + i, pose: f > t1 ? 'stand' : 'sitX', emo: f > t1 ? 'shock' : 'calm', head: look(43 + i, 0, 8)} as any)), ...aul3(0, -1800, 5, 1500, 43)]} /><Light20 id="l43" t="night" vig={0.6} /></>; } },
  // 044 3D түн: Дәулет атынан түсіп, ханға жүгіреді
  {s: '044', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [35, 10], dist: [950, 820], h: 240, cz: 300});
    return <Sc id="s44" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 2600, 44, 'night'), Hearth3d(-360, 500, 1, true), H3d(420, 700, 200, {gait: 'stand', ...BH}),
      walk3(Daulet43, 300, 600, 220, Math.min(f, Math.round(D() * 0.4)), 3.4, {pose: f < Math.round(D() * 0.4) ? 'run' : 'stand', walkSp: 0.28, emo: 'worried', voice: 'ДӘУЛЕТ', A: {sh: [[0, 40], [30, 80]], el: 20, hand: 'open'}}),
      P3d(Esim60, -160, 300, 70, {emo: [[0, 'calm'], [Math.round(D() * 0.5), 'shock']], head: look(44, 10, 6)}), ...guards3(-600, 600, 2, 200, 120, 44)]} />; } },
  // E12 (2D жақын): Дәулет «Аһ!» — басын ұстайды
  {s: 'E12', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 520]}><Jailau t="night" id="e12" camp="none" mount="alatau"><Daulet43 x={960} y={1000} s={1.15} yaw={-20} emo="sad" A={{sh: 150, el: 140, hand: 'open'}} pitch={0.08} /></Jailau></Camera><Light20 id="le12" t="night" vig={0.6} /></> },
  // 045 3D түн: Есім атқа қонып, туды көтеруге бұйырады; жасақ атқа қонады
  {s: '045', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-25, 15], dist: [1600, 1350], h: [280, 300], cz: 500});
    return <Sc id="s45" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 3000, 45, 'night'), Hearth3d(-600, 700, 0.6, true),
      R3d(Esim60, 0, 300, 160, 'stand', EH, {emo: 'angry', voice: 'ЕСІМ', A: {sh: [[0, 30], [30, 150], [D(), 155]], el: 10, hand: 'fist'}, head: look(45, 0, 8)}, 1, 'es45'),
      T3d(-260, 500, 1.3 * (0.6 + 0.4 * sm(k * 2)), '#2A7AB8', 700), ...army3({X: 0, Z: 1300, rows: 3, cols: 8, dx: 280, dz: 360, hd: 180, gait: 0, f, flagEvery: 8, seed: 45})]} />; } },
  // E13 3D (түн): Есім «Һа-а-ай!» — шаба жөнеледі
  {s: 'E13', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [80, 60], dist: 900, h: 200, cz: -f * 30});
    return <Sc id="e13" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 3000, 46, 'night'), R3d(Esim60, 0, 300 - f * 36, 180, 'gallop', EH, {emo: 'angry', voice: 'ЕСІМ', A: {sh: 105, el: 25, hand: 'fist'}}, 1, 'esE13'),
      ...army3({X: -300, Z: 800, rows: 2, cols: 4, dx: 300, dz: 400, hd: 180, gait: 2, vz: -36, f, flagEvery: 4, seed: 47})]} />; } },
  // 046 ТӨБЕДЕН: Сайрам маңы — екі әскер беттеседі
  {s: '046', r: () => { const k = kk(); const f = F(); return <><g transform={`translate(960,540) scale(${1.25 - k * 0.2}) rotate(${-4 + 6 * k})`}><AerialField id="a46" g="dry" road="M -3000 200 Q -800 120 0 60 Q 900 0 3000 -60" />
    <TopArmy x={-1100 + f * 3} y={-60} a={-2} rows={12} cols={7} v={3} gait={2} flagEvery={18} seed={46} /><TopArmy x={1100 - f * 3} y={60} a={178} rows={11} cols={6} v={3} gait={2} flagEvery={18} flag="#9A1E1E" seed={47} /></g>
    <Light20 id="l46" t="gold" sun={[1600, 200]} haze={0.25} /><NameTag name="САЙРАМ" role="1627 жылғы шайқас" at={wf('046', 'Сайрам') - 6} /></>; } },
  // 047 3D: шаң басылады; жерде Тұрсынның қызыл туы жатыр; Есімнің жасағы баяу өтеді
  {s: '047', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-15, 15], dist: [1200, 1000], h: [260, 220], cz: 300});
    return <><Sc id="s47" t="dusk" mount="none" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(220, 3000, 47, 'dry'), FallenFlag3d(0, 0, '#9A1E1E'),
      ...army3({X: 0, Z: 1400 - f * 2, rows: 2, cols: 8, dx: 280, dz: 360, hd: 180, gait: 1, vz: -2, f, flagEvery: 6, seed: 48}),
      R3d(Esim60, -500, 600 - f * 2, 150, 'walk', EH, {emo: 'sad', head: [[0, 20], [60, 40]], pitch: 0.1}, 1, 'es47')]} /><BattleHaze id="bh47" k={0.5 - 0.3 * k} /></>; } },
  // 048 2D: Түркістан; Дәулет жүгіріп келіп, Ақанды құшақтайды; Сәуле жанында
  {s: '048', r: () => { const k = kk(); const g = sm(k * 2.5); return <><Camera z={[1.4, 1.6]} focus={[960, 600]}><Turkestan id="tk48" near>
    <Daulet43 x={1300 - g * 320} y={1010} s={1.1} pose={g < 0.9 ? 'run' : 'stand'} yaw={-40} emo={g < 0.9 ? 'worried' : 'joy'} voice="ДӘУЛЕТ" hinge={g > 0.9 ? 12 : 0} A={{sh: 40 + 30 * g, el: 20 + 80 * g, hand: 'open'}} B={{sh: 40 + 30 * g, el: 20 + 80 * g, hand: 'open'}} />
    <Aqan x={880} y={1010} s={1.0} yaw={45} emo="joy" A={{sh: 60 * g, el: 70, hand: 'open'}} /><Saule67 x={600} y={1010} s={1.0} yaw={40} emo="warm" A={{sh: 30, el: 100, hand: 'chest'}} /></Turkestan></Camera></>; } },
  // 049 2D жақын: Ақан әкесіне мақтанышпен қарайды
  {s: '049', r: () => <><Camera z={[1.8, 1.95]} focus={[900, 560]}><Turkestan id="tk49" near><Aqan x={860} y={1010} s={1.05} yaw={35} emo="joy" voice="АҚАН" pitch={-0.08} A={{sh: [[0, 20], [20, 40]], el: 80, hand: 'fist'}} />
    <Daulet43 x={1220} y={1010} s={1.1} yaw={-35} emo="warm" A={{sh: 50, el: 40, hand: 'open'}} head={look(49, -4, 4)} /></Turkestan></Camera></> },
  // E14 (2D жақын): Сәуле «Аһ...» — жеңілдеп, кеудесін басады
  {s: 'E14', r: () => <><Camera z={[1.95, 2.05]} focus={[960, 520]}><Turkestan id="e14" near><Saule67 x={960} y={1010} s={1.1} yaw={20} emo="warm" A={{sh: 30, el: 110, hand: 'chest'}} B={{sh: 30, el: 110, hand: 'chest'}} pitch={0.05} /></Turkestan></Camera></> },
  // 050 САБАҚ 6 (3D): отбасы бірге үйге қарай жүреді; камера айналып, бетін көрсетеді
  {s: '050', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [150, 210], dist: [1000, 900], h: 240, cz: 200 + f * 1.2});
    return <Sc id="s50" t="dusk" mount="blue" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(240, 3000, 50), Yasawi3d(0, 2800, 1.6, 0.6), ...life3(0, 1800, 7, 1000, 50, f),
      walk3(Daulet43, -120, 200, 0, f, 1.2, {emo: 'warm', head: look(50, 20, 8), B: {sh: 40, el: 40, hand: 'open'}}), walk3(Aqan, 40, 220, 0, f, 1.2, {emo: 'smile', head: look(51, -10, 8)}), walk3(Saule67, 200, 180, 0, f, 1.2, {emo: 'warm', head: look(52, -20, 8)})]} />; } },
  // 051 СЕПИЯ (3D): түнерген аспан, бос қалған қоныс; камера баяу жылжиды
  {s: '051', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [1600, 1400], h: 320, cz: 400});
    return <Sepia id="sp51" k={0.9}><Sc id="s51" t="grey" mount="blue" sun={false} c={c} objs={[...scatter(220, 3000, 51, 'dry'), ...[[-500, 200], [300, 500], [-100, 1000], [700, 1200], [-800, 1400]].map(([x, z], i) => EmptyCamp3d(x, z, i + 1))]} /></Sepia>; } },
  // 052 3D ІШКІ: орда; қарт Ербол би таяғына сүйеніп, ханның алдында тұр; билер отыр
  {s: '052', r: () => { const k = kk(); const c = cam(k, {ang: [25, -15], dist: [1100, 900], h: 280, cz: 300});
    return <><In3 c={c} back={ORDA('y52')} par={0.35} objs={[Carpet3d(0, 400, 560), P3d(Esim60, 0, 700, 180, {pose: 'sitThrone', emo: 'stern', head: look(52, 0, 6)}),
      P3d(Erbol72, 0, 220, 10, {emo: 'sad', voice: 'ЕРБОЛ', head: look(53, 0, 6), ...STAFF, A: {sh: [[0, 10], [40, 50], [100, 30], [160, 55]], el: 40, hand: 'palmUp'}} as any), ...biRing(0, 420, 8, 470, 90, 0), ...guards3(-640, 840, 2, 1280, 180, 52)]} />
      <NameTag name="ЕРБОЛ БИ" role="71 жаста" at={wf('052', 'Хан') + 4} /></>; } },
  // 053 2D жақын: Есім ұзақ үнсіз тұрады, сосын басын изейді
  {s: '053', r: () => { const k = kk(); return <><Camera z={[1.6, 1.8]} focus={[960, 520]}><YurtIn20 id="y53" orda lamp={[1450, 480]}><Esim60 x={960} y={1010} s={1.12} pose="sitThrone" yaw={-10} emo={k < 0.5 ? 'stern' : 'think'} voice="ЕСІМ" head={look(54, 0, 4)} pitch={[[0, 0], [Math.round(D() * 0.7), 0.12], [Math.round(D() * 0.85), 0.02]]} A={{sh: fidget(54), el: 40}} /></YurtIn20></Camera></>; } },
  // E15 (2D жақын): Есім «Ех...» — көзін жұмып, күрсінеді
  {s: 'E15', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 500]}><YurtIn20 id="e15" orda lamp={[1450, 480]}><Esim60 x={960} y={1010} s={1.12} pose="sitThrone" yaw={10} emo="sad" pitch={0.1} A={{sh: 20, el: 60}} /></YurtIn20></Camera></> },
  // 054 СЕПИЯ (2D): көш алысқа кетеді — әйелдер, балалар, қариялар
  {s: '054', r: () => { const k = kk(); return <Sepia id="sp54" k={0.9}><Camera z={[1.1, 1.0]} focus={[960, 640]}><Jailau t="dusk" id="j54" camp="none" mount="karatau"><Kosh sp={0.8} near={false} mid far seed={54} /></Jailau></Camera></Sepia>; } },
  // 055 САБАҚ 7 (3D): Есім ауылды аралайды — балалар ойнайды, қариялар отыр; хан тоқтап қарайды
  {s: '055', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-30, 30], dist: [1300, 1100], h: 280, cz: 500});
    return <Sc id="s55" t="gold" mount="blue" c={c} objs={[...scatter(240, 3000, 55), ...aul3(0, 2000, 7, 1600, 55, {smoke: true}), ...life3(0, 900, 12, 800, 55, f),
      walk3(Esim60, -500, 300, 70, Math.min(f, 90), 1.6, {emo: f > 90 ? 'warm' : 'calm', head: look(55, 20, 10)}), ...guards3(-700, 100, 2, 160, 70, 55)]} />; } },
];
