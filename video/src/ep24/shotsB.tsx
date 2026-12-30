// 4. Қос билік (1611–1613) + 5. Сабыр және одақтар (1613–1618) + 6. Бір туда (1624–1625): 020–038, E05–E10.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Esim45, Erbol55, Daulet43, Tursyn, Abilgazy, Imamkuli, Abdurahim, Warrior, Bi, Kyrgyz, Katagan, BukharaW, Guard,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, army3, btroops3,
  YurtIn20, Jailau, Map20, Raise, Palace, Dastarkhan, Scroll, Seal, Samarkand, BattleHaze, Volley, Dust20, FallenFlag3d,
  osc, walk3, life3, In3, Wall3d, Turkestan, Yasawi3d, Carpet3d} from './common24';
import {Folk} from '../ep14/kosh14';
import {EH, BH, ORDA} from './shotsA';
import {P as MP} from '../lib/s2/map';

const kk = () => F() / D();
const TH = {coat: '#1E1612', mane: '#0E0A08', socks: 0, tack: {blanket: '#9A1E1E', orn: '#D9AE4A'}}; // Тұрсынның қара аты
// картадағы нүкте → экран (zoom [zx, zy, s])
const scr = (la: number, lo: number, z: [number, number, number]) => { const [x, y] = MP([la, lo]); return [960 + (x - z[0]) * z[2], 540 + (y - z[1]) * z[2]]; };
const MiniFlag: React.FC<{x: number; y: number; c: string; f: number; s?: number}> = ({x, y, c, f, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M 0 0 L 0 -120" stroke="#3A2414" strokeWidth={6} />
  <path d={`M 0 -120 Q 40 ${-128 + Math.sin(f * 0.2) * 8} 80 -116 L 80 -70 Q 40 ${-80 + Math.sin(f * 0.2 + 1) * 8} 0 -74 Z`} fill={c} stroke="#1E140C" strokeWidth={3} /></g>;
// кесе (қымыз)
const Kese: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -26 -14 Q -24 14 0 16 Q 24 14 26 -14 Z" fill="#F2ECDC" stroke="#3A2A1A" strokeWidth={3} /><ellipse cx={0} cy={-14} rx={26} ry={6} fill="#E8E0C8" stroke="#3A2A1A" strokeWidth={2} /><path d="M -22 -2 L 22 -2" stroke="#2A6A9A" strokeWidth={3} /></g>;
const OH = {coat: '#6A4A2A', mane: '#2A1A10', socks: 0};

export const shotsB: ShotDef[] = [
  // 020 1611: Самарқан түбінде шайқас (3D төбеден) → сарайда Имамқұли хатқа мөр басады (2D)
  {s: '020', r: () => { const k = kk(); const f = F(); if (k < 0.55) { const c = cam(k, {ang: [-30, -10], dist: [2600, 2300], h: [700, 560], cz: 700});
    return <><Sc id="s20" t="gold" mount="none" c={c} objs={[...scatter(200, 3200, 20), Any3d(0, 3200, (p) => <g transform={`translate(${p.x - 600 * p.k},${p.y - 700 * p.k}) scale(${p.k * 0.7})`}><Samarkand id="sm20" /></g>),
      ...army3({X: -300, Z: -300 + f * 6, rows: 3, cols: 9, dx: 280, dz: 360, hd: 0, gait: 2, f, flagEvery: 9, seed: 20}), ...btroops3(300, 1500, 14, 900, 20, 180)]} /><BattleHaze id="bh20" k={0.6} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Volley x0={900} y0={340} x1={980} y1={760} n={22} k={(f % 30) / 30} /></svg></>; }
    const q = (k - 0.55) / 0.45; return <><Camera z={[1.4, 1.65]} focus={[960, 600]}><Palace id="pl20"><Imamkuli x={960} y={1010} s={1.1} pose="sitThrone" yaw={-10} emo="smile" pitch={0.1} A={{sh: [[0, 30], [20, 50]], el: [[0, 60], [20, 90]], hand: 'hold'}} item={<g transform={`translate(0,${-20 + sm(q * 3) * 20})`}><Seal s={1} /></g>} />
      <g transform="translate(1180,900) scale(1.5)"><Scroll open={1} seal={q > 0.5} r={0} /></g></Palace></Camera>
      <NameTag name="ИМАМҚҰЛИ ХАН" role="Бұхара ханы (1611 жылдан)" at={0} align="right" /></>; } },
  // 021 1613: Ташкентте Тұрсынды ақ киізге көтереді — қатаған жігіттері
  {s: '021', r: () => { const k = kk(); return <><Camera z={[1.1, 1.0]} focus={[900, 640]}><Raise id="r21" grab={k * 3} lift={(k - 0.3) / 0.5} center={((p: any) => <Tursyn {...p} />) as any} kerey={{emo: 'proud'}}
    four={[0, 1, 2, 3].map((i) => (p: any) => <Katagan i={i + 1} {...p} />) as any} /></Camera><Light20 id="l21" t="day" sun={[1600, 300]} grain={false} />
    <NameTag name="ТҰРСЫН МҰХАММЕД" role="Ташкентте өзін хан жариялады" at={wf('021', 'Тұрсын') - 6} align="right" /></>; } },
  // 022 3D ІШКІ: Тұрсын тақта, жұдырығын түйеді; қатаған жігіттері айнала тұр; камера жанынан айналады
  {s: '022', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 20], dist: [820, 700], h: 240, cz: 470});
    return <In3 c={c} back={<Palace id="pl22" throne={false} dark={0.15} />} objs={[Any3d(0, 640, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -170 0 L -170 -340 Q 0 -440 170 -340 L 170 0 Z" fill="#2A1A22" stroke="#0A0A10" strokeWidth={5} /><path d="M -170 -340 Q 0 -440 170 -340" stroke="#C82A2A" strokeWidth={10} fill="none" /></g>),
      P3d(Tursyn, 0, 620, 180, {pose: 'sitThrone', emo: [[0, 'proud'], [Math.round(D() * 0.5), 'angry']], voice: 'ТҰРСЫН ХАН', A: {sh: [[0, 20], [40, 60], [90, 40], [140, 70]], el: [[0, 40], [60, 90]], hand: 'fist'}, head: look(22, 0, 10)}),
      ...[-460, -300, 300, 460].map((x, i) => P3d(Katagan as any, x, 560 + (i % 2) * 80, x < 0 ? 140 : 220, {i: i + 5, emo: 'stern', head: look(22 + i, 0, 10), A: {sh: fidget(22 + i)}} as any))]} />; } },
  // E05 (2D жақын): Тұрсын «Һы!» — иегін көтеріп мысқылдайды
  {s: 'E05', r: () => <><Camera z={[2.0, 2.15]} focus={[960, 520]}><Palace id="e5" throne={false} rays={false} dark={0.15}><Tursyn x={960} y={1000} s={1.15} yaw={[[0, 20], [10, -10]]} emo="proud" pitch={-0.1} A={{sh: 10, hand: 'fist'}} /></Palace></Camera></> },
  // 023 КАРТА: Түркістан мен Ташкент — екі ту, арасында жарықшақ
  {s: '023', r: () => { const k = kk(); const f = F(); const Z: [number, number, number] = [1000, 790, 2.6]; const [ax, ay] = scr(43.30, 68.27, Z), [bx, by] = scr(41.31, 69.28, Z); const cr = sm(k * 1.6 - 0.3);
    return <><Map20 zoom={Z} pins={['turk', 'tashkent', 'sairam', 'samar']} hi={['turk', 'tashkent']} khan={1} /><svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <MiniFlag x={ax - 10} y={ay - 20} c="#2A7AB8" f={f} s={1.1} /><MiniFlag x={bx + 10} y={by - 20} c="#9A1E1E" f={f} s={1.1} />
      {cr > 0 && <path d={`M ${ax + 220} ${ay - 60} L ${ax + 180} ${ay + 20} L ${ax + 240} ${ay + 80} L ${ax + 170} ${ay + 150} L ${ax + 230} ${ay + 220}`} stroke="#FFF0C0" strokeWidth={8} fill="none" strokeDasharray={`${700 * cr} 900`} strokeLinecap="round" />}
      <text x={ax - 120} y={ay - 160} fontFamily="Rubik" fontWeight={900} fontSize={44} fill="#2A7AB8" stroke="#FFF6E4" strokeWidth={6} paintOrder="stroke">ЕСІМ</text>
      <text x={bx + 30} y={by + 90} fontFamily="Rubik" fontWeight={900} fontSize={44} fill="#9A1E1E" stroke="#FFF6E4" strokeWidth={6} paintOrder="stroke">ТҰРСЫН</text></svg><Light20 id="l23" t="day" grain={false} vig={0.3} /></>; } },
  // 024 3D ауыл: Ербол шаңыраққа нұсқап ұлына айтады; Дәулет басын изейді; жұрт тірі
  {s: '024', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-30, 25], dist: [1000, 850], h: 260, cz: 400});
    return <Sc id="s24" t="gold" mount="blue" c={c} objs={[...scatter(240, 3000, 24), Y3d(0, 900, 1.6, {smoke: true}), ...aul3(0, 2400, 7, 1700, 24, {smoke: true}), ...life3(0, 1700, 7, 1000, 24, f),
      P3d(Erbol55, -200, 300, 60, {emo: 'think', voice: 'ЕРБОЛ', A: {sh: [[0, 20], [40, 110], [D(), 100]], el: 10, hand: 'point'}, head: [[0, 10], [40, -20], [80, 20]]}),
      P3d(Daulet43, 220, 320, 290, {emo: 'calm', pitch: osc(0, 0.1, 30, 900), A: {sh: fidget(24)}})]} />; } },
  // E06 (2D жақын): Ербол «Уһ...» — ауыр күрсінеді
  {s: 'E06', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="gold" id="e6" camp="aul" mount="alatau"><Erbol55 x={960} y={1000} s={1.2} yaw={-25} emo="sad" pitch={0.1} A={{sh: 20, el: 30}} /></Jailau></Camera><Light20 id="le6" t="gold" sun={[1500, 300]} /></> },
  // 025 1618 3D: таулы жол; Есім жасағымен шығысқа жүреді → Моғолстан ханы Абдурахим қарсы алады
  {s: '025', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-12, 8], dist: [1700, 1400], h: [280, 240], cz: 400, cx: 200 + f * 1.6});
    return <><Sc id="s25" t="day" mount="snow" sun={[1500, 300]} c={c} objs={[...scatter(220, 3000, 25, 'green'),
      R3d(Esim45, -200 + f * 2.4, 300, 90, k < 0.65 ? 'walk' : 'stand', EH, {emo: 'calm', head: look(25, 0, 10)}, 1, 'es25'), T3d(-420 + f * 2.4, 420, 1.2, '#2A7AB8', 650),
      ...army3({X: -900 + f * 2.4, Z: 1000, rows: 2, cols: 5, dx: 260, dz: 340, hd: 90, gait: 1, vx: 2.4, f, flagEvery: 7, seed: 25}),
      R3d(Abdurahim, 900, 320, 270, 'stand', OH, {emo: 'smile', A: {sh: [[0, 10], [Math.round(D() * 0.6), 60]], el: 30, hand: 'open'}, head: look(26, 0, 8)}, 1, 'ab25'), T3d(1150, 520, 1.1, '#C8A04A', 600),
      ...army3({X: 1500, Z: 450, rows: 2, cols: 3, dx: 260, dz: 340, hd: 270, gait: 0, team: 'mog', f, flagEvery: 5, seed: 26})]} />
      <NameTag name="АБДУРАХИМ ХАН" role="Моғолстан ханы, Есімнің қайын атасы" at={wf('025', 'Абдурахим') - 6} align="right" /></>; } },
  // 026 3D: қырғыз ауылы, ақ қалпақты жігіттер Есімді қарсы алады — сәлемдесіп, қол алысады
  {s: '026', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-20, 30], dist: [1300, 1000], h: 260, cz: 500});
    return <Sc id="s26" t="day" mount="snow" sun={[1500, 300]} c={c} objs={[...scatter(220, 3000, 26, 'green'), ...aul3(0, 2200, 8, 1700, 26, {smoke: true}), ...herd3(-1600, 1800, 8, 600, 26),
      P3d(Esim45, -150, 300, 70, {emo: 'smile', head: look(27, 0, 8), A: {sh: [[0, 10], [30, 60]], el: 20, hand: 'open'}}), H3d(-450, 420, 90, {gait: 'stand', ...EH}),
      ...Array.from({length: 7}).map((_, i) => P3d(((p: any) => <Kyrgyz i={i} {...p} />) as any, 200 + (i % 4) * 170, 280 + Math.floor(i / 4) * 220, 250 + (i % 3) * 10, {emo: i % 2 ? 'smile' : 'joy', head: look(30 + i, 0, 12), A: {sh: i === 0 ? [[0, 10], [30, 60]] : fidget(30 + i), el: 20, hand: 'open'}} as any)),
      ...life3(200, 1500, 5, 700, 26, f)]} />; } },
  // 027 3D: Дәулет шауып келіп, ханның жанына тоқтайды; алаңдап сұрайды
  {s: '027', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.35); const z = 500 + (1 - Math.min(f, t1) / t1) * 1000; const c = cam(k, {ang: [40, 10], dist: [1100, 900], h: 220, cz: 400});
    return <Sc id="s27" t="gold" mount="snow" c={c} objs={[...scatter(220, 3000, 27), P3d(Esim45, -160, 300, 60, {emo: 'calm', head: look(28, 20, 8), A: {sh: fidget(28)}}), H3d(-460, 380, 80, {gait: 'graze', ...EH}),
      R3d(Daulet43, 220, z, f < t1 ? 180 : 250, f < t1 ? 'gallop' : 'stand', BH, {emo: 'worried', voice: 'ДӘУЛЕТ', A: {sh: [[0, 20], [t1 + 10, 70]], el: 30, hand: 'open'}}, 1, 'da27'), ...guards3(-500, 800, 3, 260, 180, 27)]} />; } },
  // E07 (2D жақын): Дәулет «Ех...» — сабырсыз
  {s: 'E07', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="gold" id="e7" camp="none" mount="alatau"><Daulet43 x={960} y={1000} s={1.2} yaw={25} emo="worried" A={{sh: [[0, 20], [10, 50], [20, 30]], el: 60, hand: 'fist'}} /></Jailau></Camera><Light20 id="le7" t="gold" sun={[1500, 300]} /></> },
  // 028 2D: Есім алыстағы тауларға қарап сөйлейді; камера баяу жақындайды
  {s: '028', r: () => { const k = kk(); return <><Camera z={[1.3, 1.6]} focus={[860, 560]}><Jailau t="gold" id="j28" camp="none" mount="alatau">
    <Daulet43 x={1360} y={1010} s={1.1} yaw={-55} emo="worried" head={look(29, -6, 5)} A={{sh: fidget(29)}} /><Esim45 x={780} y={1000} s={1.12} yaw={-20} emo="calm" voice="ЕСІМ" head={[[0, -30], [Math.round(D() * 0.5), 20]]} A={{sh: [[0, 10], [60, 50], [120, 30]], el: 40, hand: 'open'}} /></Jailau></Camera>
    <Light20 id="l28" t="gold" sun={[1500, 300]} /></>; } },
  // E08 (2D жақын): Есім «Һмм...» — сақалын сипайды
  {s: 'E08', r: () => <><Camera z={[1.95, 2.05]} focus={[960, 500]}><Jailau t="gold" id="e8" camp="none" mount="alatau"><Esim45 x={960} y={1000} s={1.15} yaw={15} emo="think" A={{sh: 40, el: 140, hand: 'pinch'}} pitch={0.04} /></Jailau></Camera><Light20 id="le8" t="gold" sun={[1500, 300]} /></> },
  // 029 САБАҚ 3 (3D түн): от басында Есім ойланып отыр; камера баяу айналады
  {s: '029', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 40], dist: [900, 800], h: 300, cz: 200});
    return <Sc id="s29" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 2600, 29, 'night'), Hearth3d(0, 200, 1, true), P3d(Esim45, -40, 420, 180, {pose: 'sitX', emo: 'think', head: look(29, 0, 8), A: {sh: fidget(29), el: 60}}),
      ...[-400, 400].map((x, i) => P3d(Warrior as any, x, 300, x < 0 ? 100 : 260, {i: 29 + i, pose: 'sitX', emo: 'calm', head: look(31 + i, 0, 8)} as any)), H3d(-600, 900, 120, {gait: 'graze', ...EH})]} />; } },
  // 030 САБАҚ 4 (3D): қазақ, қырғыз, моғол жасақтары бір бағытта шабады — камера жанынан
  {s: '030', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-80, -60], dist: [2900, 2600], h: [480, 420], cz: 600 - f * 8});
    return <Sc id="s30" t="gold" mount="snow" c={c} objs={[...scatter(220, 3200, 30), ...army3({X: -800, Z: 600 - f * 8, rows: 3, cols: 3, dx: 280, dz: 360, hd: 180, gait: 2, vz: 0, f, flagEvery: 4, seed: 30}),
      ...army3({X: 0, Z: 700 - f * 8, rows: 3, cols: 3, dx: 280, dz: 360, hd: 180, gait: 2, team: 'mog', f, flagEvery: 4, seed: 31}), ...army3({X: 800, Z: 650 - f * 8, rows: 3, cols: 3, dx: 280, dz: 360, hd: 180, gait: 2, team: 'nogai', f, flagEvery: 4, seed: 32})]} />; } },
  // 031 1624 3D: екі хан қатар шабады; алыста Ақсы қамалы, бұхар әскері шегінеді
  {s: '031', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [115, 95], dist: [2200, 1900], h: [340, 300], cz: 300 - f * 14});
    return <><Sc id="s31" t="gold" mount="none" c={c} objs={[...scatter(220, 3200, 31), Wall3d(0, -3000, 1.8, {city: 'tashkent', defenders: 0.5, seed: 7}),
      R3d(Esim45, -220, 300 - f * 14, 180, 'gallop', EH, {emo: 'determined', A: {sh: 150, el: 10, hand: 'fist'}}, 1, 'es31'), R3d(Tursyn, 220, 330 - f * 14, 180, 'gallop', TH, {emo: 'determined'}, 1, 'tu31'),
      ...army3({X: 0, Z: 900 - f * 14, rows: 3, cols: 9, dx: 280, dz: 360, hd: 180, gait: 2, f, flagEvery: 9, seed: 33}), ...btroops3(0, -2300 - f * 4, 10, 900, 31, 180)]} />
      <NameTag name="АҚСЫ ҚАМАЛЫ" role="Ферғана" at={wf('031', 'Ақсы') - 10} align="right" /></>; } },
  // 032 3D: шайқастан кейін — Тұрсын мен Есім атта қатар тұр; жерде бұхардың құлаған туы
  {s: '032', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [1000, 850], h: 230, cz: 300});
    return <><Sc id="s32" t="dusk" mount="none" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(220, 3000, 32), FallenFlag3d(0, 0, '#2A4A7A'),
      R3d(Tursyn, -230, 380, 70, 'stand', TH, {emo: 'smile', voice: 'ТҰРСЫН ХАН', A: {sh: [[0, 10], [40, 50]], el: 30, hand: 'open'}, head: look(32, 0, 6)}, 1, 'tu32'),
      R3d(Esim45, 230, 400, 290, 'stand', EH, {emo: 'calm', head: look(33, 0, 6)}, 1, 'es32'), ...army3({X: 0, Z: 1500, rows: 2, cols: 8, dx: 280, dz: 360, hd: 180, gait: 0, f: F(), flagEvery: 6, seed: 34})]} /><BattleHaze id="bh32" k={0.3} /></>; } },
  // 033 (2D жақын): Есім қолын созады; Тұрсын сәл ойланып, қол алысады
  {s: '033', r: () => { const k = kk(); const g = sm(k * 2.2 - 0.6); return <><Camera z={[1.5, 1.65]} focus={[960, 560]}><Jailau t="dusk" id="j33" camp="none" mount="none">
    <Esim45 x={1200} y={1000} s={1.12} yaw={-40} emo="warm" voice="ЕСІМ" A={{sh: 20 + 55 * sm(k * 3), el: 20, hand: 'open'}} head={look(34, -4, 5)} />
    <Tursyn x={720} y={1005} s={1.1} yaw={40} emo={g > 0.5 ? 'smile' : 'suspicious'} A={{sh: 20 + 50 * g, el: 20, hand: 'open'}} head={look(35, 4, 5)} /></Jailau></Camera><Light20 id="l33" t="dusk" sun={[1550, 520]} /></>; } },
  // E09 (2D жақын): Есім «Ха-ха!» — басын шалқайта күледі
  {s: 'E09', r: () => <><Camera z={[1.95, 2.05]} focus={[960, 500]}><Jailau t="dusk" id="e9" camp="none" mount="none"><Esim45 x={960} y={1000} s={1.15} yaw={-15} emo="laugh" pitch={-0.1} A={{sh: 30, el: 80, hand: 'chest'}} /></Jailau></Camera><Light20 id="le9" t="dusk" sun={[1550, 520]} /></> },
  // 034 1625 3D ІШКІ: Түркістан ордасы; жас Әбілғазы кіріп, тағзым етеді; Есім орнынан тұрып қарсы алады
  {s: '034', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-35, 15], dist: [1100, 900], h: 280, cz: 300}); const wk = Math.min(f, Math.round(D() * 0.5));
    return <><In3 c={c} back={ORDA('y34')} par={0.35} objs={[Carpet3d(0, 400, 520),
      P3d(Esim45, 0, 680, 180, {emo: 'warm', head: look(36, 0, 8), A: {sh: [[0, 10], [60, 50]], el: 30, hand: 'open'}}),
      P3d(Abilgazy, 0, 80 + wk * 2.2, 0, {pose: f < Math.round(D() * 0.5) ? 'walk' : 'stand', emo: 'calm', hinge: f > Math.round(D() * 0.55) && f < Math.round(D() * 0.8) ? 16 : 0, A: {sh: 30, el: 100, hand: 'chest'}}),
      ...guards3(-620, 600, 2, 1240, 180, 34), ...biRingB(0, 400, 36)]} />
      <NameTag name="ӘБІЛҒАЗЫ" role="Хиуа ханзадасы, кейін — «Түрік шежіресінің» авторы" at={wf('034', 'Әбілғазы') - 6} align="right" /></>; } },
  // 035 3D ІШКІ: дастарқан басында Әбілғазы сұрайды; камера оған қарай айналады
  {s: '035', r: () => { const k = kk(); const c = cam(k, {ang: [60, 30], dist: [1050, 950], h: 260, cz: 300});
    return <In3 c={c} back={ORDA('y35')} par={0.35} objs={[Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><Dastarkhan x={0} y={0} w={700} kymyz={1} /></g>),
      P3d(Abilgazy, -260, 300, 90, {pose: 'sitX', emo: 'think', voice: 'ӘБІЛҒАЗЫ', A: {sh: [[0, 20], [30, 50], [80, 30]], el: 50, hand: 'palmUp'}, head: look(37, 0, 8)}),
      P3d(Esim45, 260, 320, 270, {pose: 'sitX', emo: 'calm', head: look(38, 0, 6), A: {sh: fidget(38)}})]} />; } },
  // E10 (2D жақын): Әбілғазы «Һм?» — басын қисайтады
  {s: 'E10', r: () => <><Camera z={[1.95, 2.05]} focus={[960, 740]}>{ORDA('e10')}<g><Abilgazy x={960} y={1010} s={1.15} pose="sitX" yaw={25} emo="surprised" A={{sh: 20, el: 40, hand: 'palmUp'}} pitch={-0.04} /></g></Camera></> },
  // 036 (2D): Есім кесені ұсынады, сабырлы жауап береді
  {s: '036', r: () => { const k = kk(); const g = sm(k * 2); return <><Camera z={[1.45, 1.6]} focus={[960, 640]}><YurtIn20 id="y36" orda lamp={[1450, 480]}>
    <Esim45 x={1180} y={1010} s={1.1} pose="sitX" yaw={-40} emo="warm" voice="ЕСІМ" A={{sh: 20 + 50 * g, el: 30, hand: 'hold'}} item={<g transform="translate(0,-6)"><Kese s={1.2} /></g>} head={look(39, -4, 5)} />
    <Abilgazy x={740} y={1010} s={1.05} pose="sitX" yaw={40} emo="think" A={{sh: 20 + 30 * sm(k * 2 - 0.6), el: 40, hand: 'open'}} head={look(40, 4, 5)} /></YurtIn20></Camera></>; } },
  // 037 2D: Әбілғазы атпен кетіп барады; артта Түркістан күмбезі; камера баяу алыстайды
  {s: '037', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.25, 1.05]} focus={[960, 600]}><Turkestan id="tk37" t="dusk">
    <g transform={`translate(${700 - f * 1.4},0)`}><Abilgazy x={0} y={1000} s={0.85} pose="walk" yaw={-70} emo="think" /></g>
    {[0, 1].map((i) => <Guard key={i} i={40 + i} x={520 - f * 1.4 - i * 140} y={1000} s={0.8} yaw={-70} />)}</Turkestan></Camera><Light20 id="l37" t="dusk" sun={[1550, 500]} vig={0.45} /></>; } },
  // 038 САБАҚ 5 (3D): екі жасақ бір ту астында, камера төбеден айналады
  {s: '038', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-40, 40], dist: [2200, 1900], h: [800, 600], cz: 900});
    return <Sc id="s38" t="gold" mount="snow" c={c} objs={[...scatter(220, 3200, 38), T3d(0, 1200, 1.8, '#2A7AB8', 900), ...army3({X: -700, Z: 1100, rows: 4, cols: 5, dx: 280, dz: 360, hd: 180, gait: 0, f, flagEvery: 7, seed: 38}),
      ...army3({X: 700, Z: 1100, rows: 4, cols: 5, dx: 280, dz: 360, hd: 180, gait: 0, f, flagEvery: 7, seed: 39})]} />; } },
];
// Әбілғазы кірген кезде отырған билер (екі жақта)
function biRingB(cx: number, cz: number, seed: number) { return [-1, 1].flatMap((d) => [0, 1, 2].map((i) => P3d(((p: any) => <Bi i={seed + i + (d > 0 ? 3 : 0)} {...p} />) as any, cx + d * 420, cz + i * 160 - 80, d > 0 ? 270 : 90, {pose: 'sitX', emo: 'calm', head: look(seed + i * 3 + d, 0, 12)} as any, 0.95))); }
