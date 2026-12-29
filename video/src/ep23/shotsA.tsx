// 0. Ілмек + 1. Уәде мен намыс (1582–1583) + 2. Жаңа буын (1584) + 3. Ташкент қақпасы (1586): 001–025, E01–E06.
// Камера-микс: 3D айналу (кейіпкерлер бұрылады, арқасы көрінеді, жүреді) / 2D жақындау-алыстау / төбеден.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Tauekel, Esim21, Abdolla, Erbol27, Zhomart59, Saule, Ulzhan, Warrior, BukharaW, Elder, Guard,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, troops3, elders3, army3,
  YurtIn20, Jailau, Map20, Raise, Dagger, Palace, Cradle, Dastarkhan, Sepia, Lamp, TopArmy, AerialField, Volley, Dust20, GAIT_V,
  osc, walk3, life3, In3, Wall3d, CityWall, BattleHaze, Scroll, btroops3} from './common23';

const kk = () => F() / D();
// шежіре: Жәнібек → Жәдік → Шығай → Тәуекел
const Tree4: React.FC<{k: number}> = ({k}) => { const N = ['ЖӘНІБЕК ХАН', 'ЖӘДІК СҰЛТАН', 'ШЫҒАЙ ХАН', 'ТӘУЕКЕЛ'];
  return <g transform="translate(1480,250)"><rect x={-250} y={-70} width={500} height={600} rx={24} fill="#EADBB6" stroke="#6A4A2A" strokeWidth={5} opacity={0.95} />
    {N.map((t, i) => { const y = i * 140; const o = sm(k * 5 - i * 0.9); return <g key={i} opacity={o}>{i > 0 && <path d={`M 0 ${y - 104} L 0 ${y - 36}`} stroke="#6A4A2A" strokeWidth={6} />}
      <rect x={-200} y={y - 36} width={400} height={70} rx={35} fill={i === 3 ? '#8A1E24' : '#F6EED8'} stroke="#6A4A2A" strokeWidth={4} /><text x={0} y={y + 12} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={34} fill={i === 3 ? '#FFF4DC' : '#3A2414'}>{t}</text></g>; })}</g>; };
// кесек жер (алақандай)
const Clod: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -26 0 Q -30 -20 -8 -26 Q 16 -30 26 -14 Q 30 4 10 8 Q -14 10 -26 0 Z" fill="#7A5A3A" stroke="#3A2414" strokeWidth={3} /><path d="M -6 -24 q 2 -14 8 -18 M 4 -24 q 6 -10 12 -10" stroke="#6A8A3A" strokeWidth={3} fill="none" /></g>;
// Бұхара сарайы (3D ішкі сахна үшін, кейіпкерсіз)
const Hall: React.FC<{dark?: number}> = ({dark}) => <Palace id="pl23" dark={dark} throne={false} />;
const HALL_GUARDS = (f: number) => [...guards3(-620, 520, 3, 0, 180, 3, true, -260).map((o) => ({...o, hd: 135})), ...guards3(620, 520, 3, 0, 270, 4, true, -260).map((o) => ({...o, hd: 225}))];
// хан тағы (3D)
const Throne3 = (X: number, Z: number) => Any3d(X, Z, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -190 0 L -190 -360 Q 0 -470 190 -360 L 190 0 Z" fill="#7A1E2A" stroke="#3A0A10" strokeWidth={5} /><path d="M -190 -360 Q 0 -470 190 -360" stroke="#D9AE4A" strokeWidth={10} fill="none" /><path d="M -220 0 L 220 0 L 220 40 L -220 40 Z" fill="#5A3A22" /></g>);
// Тәуекелдің аты (қара көк, жұлдызды)
const TH = {coat: '#221A16', blaze: 'star' as const, socks: 2, tack: {blanket: '#24402E', orn: '#C8CCD2'}};
// төбеден қала (Ташкент)
const TopCity: React.FC<{x: number; y: number; s?: number; burn?: number}> = ({x, y, s = 1, burn = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -260 -200 L 260 -220 L 300 180 L -240 220 Z" fill="#C8A878" stroke="#5A3E22" strokeWidth={22} />{Array.from({length: 30}).map((_, i) => <rect key={i} x={-220 + (i % 6) * 76} y={-180 + Math.floor(i / 6) * 76} width={56} height={52} fill={i % 7 === 3 ? '#2E8AB0' : '#B8946A'} stroke="#6A4A2A" strokeWidth={3} />)}
  {[[-260, -200], [260, -220], [300, 180], [-240, 220]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={34} fill="#A8845A" stroke="#4A3220" strokeWidth={5} />)}{burn > 0 && <circle cx={80} cy={-40} r={60} fill="#8A8A8A" opacity={0.4 * burn} />}</g>;

export const shotsA: ShotDef[] = [
  // 001 ІЛМЕК (2D, жақындау): кешкі дала; бай киімді біреу жауынгерге алақандай кесек жер ұсынады; жауынгер қарайды, басын шайқайды
  {s: '001', r: () => { const k = kk(); const f = F(); const off = sm(k * 3 - 0.3); return <><Camera z={[1.0, 1.55]} focus={[960, 620]} focus2={[980, 560]}><Jailau t="dusk" id="j1" camp="aul" mount="alatau" rays={0.5}>
    <BukharaW i={3} x={1180} y={980} s={1.15} yaw={-45} emo={k > 0.5 ? 'sly' : 'smile'} head={look(3, 0, 6)} A={{sh: 20 + 50 * off, el: 20 + 30 * off, hand: 'palmUp'}} item={off > 0.3 ? <g transform="translate(0,-14)"><Clod s={0.9} /></g> : undefined} />
    <Warrior i={5} x={730} y={990} s={1.18} yaw={40} emo={k > 0.55 ? 'stern' : 'surprised'} head={k > 0.6 ? [[0, 0], [12, -14], [24, 14], [36, -12], [48, 10], [60, 0]].map(([a, b]) => [Math.round(0.6 * D()) + a, b]) as any : look(5, 4, 6)} pitch={k > 0.3 && k < 0.6 ? 0.12 : 0} A={{sh: fidget(5)}} /></Jailau></Camera>
    <Light20 id="l1" t="dusk" sun={[1550, 520]} vig={0.55} /></>; } },
  // 002 3D: Тәуекел хан атта, артында ту мен жасақ жүріп келеді; камера жанынан айналады — ат пен адам бұрылады
  {s: '002', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [45, -25], dist: [1500, 1050], h: [180, 230], cz: 200 - f * 1.8}); return <><Sc id="s2" t="gold" mount="snow" sun={[1450, 430]} rays={0.5} c={c} objs={[...scatter(260, 3000, 2),
    R3d(Tauekel, 0, 260 - f * 4, 180, 'walk', TH, {emo: 'determined', head: look(2, 0, 10)}, 1, 'tau'), T3d(-220, 700 - f * 4, 1.3, '#2A7AB8', 700),
    ...army3({X: 0, Z: 1200, rows: 4, cols: 9, dx: 300, dz: 420, hd: 180, gait: 1, vz: -4, f, flagEvery: 12, seed: 2})]} />
    <NameTag name="ТӘУЕКЕЛ ХАН" role="Шығай ханның ұлы, 1582 жылдан хан" at={wf('002', 'Тәуекел') - 6} /></>; } },
  // 003 КАРТА: Ташкент → Самарқан → Бұхара, жебелер; камера карта бойымен жылжиды
  {s: '003', r: () => { const k = kk(); return <><Map20 zoom={[1000, 860, 1.8]} zoom2={[900, 920, 2.6]} zk={sm(k)} pins={['tashkent', 'samar', 'bukhara', 'turk']} hi={['tashkent', 'samar', 'bukhara']} khan={1}
    routes={[{pts: [[43.30, 68.27], [41.31, 69.28], [40.28, 69.62], [39.65, 66.96], [39.77, 64.42]], c: '#2A7AB8', prog: sm(k * 1.4), w: 8}]} /><Light20 id="l3" t="day" grain={false} vig={0.3} /></>; } },
  // 004 3D: Ербол шауып келіп, атынан секіріп түседі де, әкесіне жүгіреді; ауыл тірі — жұрт жүріп жүр
  {s: '004', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.42); const ride = f < t1; const z0 = 1700 - Math.min(f, t1) * 30;
    const c = cam(k, {ang: [-30, 20], dist: [1500, 1150], h: [240, 200], cz: ride ? z0 - 600 : 700 - (f - t1) * 1.2});
    return <><Sc id="s4" t="gold" mount="blue" c={c} objs={[...scatter(240, 2800, 4), ...aul3(0, 2400, 7, 1700, 4, {smoke: true}), ...life3(0, 1500, 9, 900, 4, f), ...herd3(-1900, 2400, 6, 400, 3),
      ride ? R3d(Erbol27, 120, z0, 180, 'gallop', {coat: '#8A5A2E', blaze: 'blaze', socks: 1}, {emo: 'worried'}, 1, 'eb') : H3d(320, 900, 140, {gait: 'stand', coat: '#8A5A2E', blaze: 'blaze', socks: 1, head: -10}),
      ...(ride ? [] : [walk3(Erbol27, 160, 880, 200, f - t1, 4.2, {pose: 'run', walkSp: 0.3, emo: 'worried', voice: 'ЕРБОЛ'})]),
      P3d(Zhomart59, -180, 420, 20, {emo: 'calm', head: look(4, -10, 10), A: {sh: fidget(4)}})]} />
      <NameTag name="ЕРБОЛ" role="Жомарттың ұлы, 27 жаста" at={wf('004', 'Әке') + 6} /></>; } },
  // E01 жақын (2D): Ербол «Апырай!» — басын ұстайды
  {s: 'E01', r: () => <><Camera z={[1.9, 2.05]} focus={[960, 520]}><Jailau t="gold" id="e1" camp="aul" mount="alatau"><Erbol27 x={960} y={1000} s={1.2} yaw={-20} emo="shock" A={{sh: 150, el: 140, hand: 'open'}} pitch={-0.08} /></Jailau></Camera><Light20 id="le1" t="gold" sun={[1500, 300]} /></> },
  // 005 3D: Жомарт ұлының иығынан ұстап, екеуі ордаға қарай жүреді — камера АРТТАРЫНАН ілеседі (арқалары көрінеді), орда алдында жұрт жиналып жатыр
  {s: '005', r: () => { const k = kk(); const f = F(); const zz = 400 + f * 2.2; const c = cam(k, {ang: [18, -12], dist: [1000, 1250], h: [240, 300], cz: zz + 150, cx: 60});
    return <><Sc id="s5" t="gold" mount="blue" c={c} objs={[...scatter(240, 3000, 5), Y3d(0, 2200, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 3000, 8, 1900, 5, {smoke: true}), T3d(-420, 1900, 1.3),
      ...guards3(-300, 1900, 2, 600, 180, 5), ...folk3(0, 1700, 12, 600, 5, 180), ...life3(400, 1200, 6, 700, 6, f),
      walk3(Zhomart59, -60, 400, 0, f, 2.2, {emo: 'calm', voice: 'ЖОМАРТ', B: {sh: 70, el: 20, hand: 'open'}, head: [[0, 30], [40, 25], [D(), 15]]}), walk3(Erbol27, 120, 400, 0, f, 2.2, {emo: 'worried', head: [[0, -30], [D(), -20]]})]} />
      <NameTag name="ЖОМАРТ" role="ауыл басы, 59 жаста" at={wf('005', 'Хан') + 4} align="right" /></>; } },
  // 006 АҚ КИІЗ (2D): Тәуекелді көтереді + шежіре
  {s: '006', r: () => { const k = kk(); return <><Camera z={[1.12, 1.0]} focus={[860, 640]}><Raise id="r6" grab={k * 3} lift={(k - 0.25) / 0.5} center={((p: any) => <Tauekel {...p} />) as any} kerey={{emo: 'determined'}}
    four={[Warrior, Elder, Warrior, Elder].map((W, i) => (p: any) => <W i={i + 31} {...p} />) as any} /></Camera><Tree4 k={sm((k - 0.35) * 2)} /><Light20 id="l6" t="gold" sun={[1600, 300]} grain={false} /></>; } },
  // 007 КАРТА: Түркістан қалалары жанады → сөніп, кішкентай Африкент қана қалады
  {s: '007', r: () => { const k = kk(); const out = sm((k - 0.5) * 3); return <><Map20 zoom={[950, 820, 1.9]} zoom2={[860, 900, 2.6]} zk={sm(k)} pins={out < 0.5 ? ['turk', 'sauran', 'sygnak', 'otyrar', 'tashkent', 'bukhara'] : ['afrikent', 'bukhara', 'samar']} hi={out < 0.5 ? ['turk', 'sauran', 'sygnak', 'otyrar'] : ['afrikent']} khan={1} />
    <Light20 id="l7" t="day" grain={false} vig={0.3} /></>; } },
  // 008 3D ІШКІ: Бұхара сарайы; Абдолла тақта жымияды; камера Тәуекелдің АРҚАСЫНАН (ол тақ алдында тұр), сосын айналып бүйірден
  {s: '008', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [8, -28], dist: [1250, 980], h: 240, cz: 220});
    return <><In3 c={c} back={<Hall />} objs={[Throne3(0, 620), P3d(Abdolla, 0, 600, 180, {pose: 'sitThrone', emo: k > 0.5 ? 'sly' : 'smile', voice: 'АБДОЛЛА ХАН', A: {sh: [[0, 10], [60, 40], [120, 20]], el: 60, hand: 'palmUp'}, head: look(8, 0, 8)}),
      ...HALL_GUARDS(f), P3d(BukharaW as any, -300, 260, 120, {i: 7, emo: 'calm', head: look(7, 20, 10)} as any), P3d(BukharaW as any, 320, 300, 240, {i: 8, emo: 'sly', head: look(9, -20, 10)} as any),
      P3d(Tauekel, -230, -40, 20, {emo: 'stern', head: look(11, 0, 6), A: {sh: fidget(11)}})]} />
      <NameTag name="АБДОЛЛА ХАН" role="Бұхара ханы (Шейбани әулеті)" at={wf('008', 'Тәуекел') + 10} align="right" /></>; } },
  // 009 3D ІШКІ (кері ракурс): Тәуекелдің беті; Абдолла арқасымен; Тәуекел қолымен көрсетіп дауласады
  {s: '009', r: () => { const k = kk(); const c = cam(k, {ang: [200, 165], dist: [700, 620], h: 260, cz: 300});
    return <><In3 c={c} a0={180} back={<Palace id="pl23b" throne={false} rays={false} />} objs={[P3d(Abdolla, 60, 640, 180, {pose: 'sitThrone', emo: 'smile', head: look(12, 0, 6)}), ...guards3(-380, 120, 2, 0, 135, 3, true, -200), ...guards3(420, 120, 2, 0, 225, 4, true, -200),
      P3d(Tauekel, 40, -40, 0, {emo: [[0, 'stern'], [Math.round(D() * 0.5), 'angry']], voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 10], [40, 60], [90, 70], [140, 30], [200, 75]], el: [[0, 30], [60, 80], [140, 40], [200, 90]], hand: 'open'}, head: look(13, 0, 5)})]} /></>; } },
  // E02 (2D жақын): «Һы!» — Тәуекел ашумен басын бұрады
  {s: 'E02', r: () => <><Camera z={[2.0, 2.15]} focus={[960, 500]}><Palace id="e2" throne={false} rays={false}><Tauekel x={960} y={1000} s={1.15} yaw={[[0, -10], [10, 30]]} emo="angry" pitch={-0.06} A={{sh: 8, hand: 'fist'}} /></Palace></Camera></> },
  // 010 (2D жақын): Абдолла иығын қомдайды
  {s: '010', r: () => <><Camera z={[1.6, 1.8]} focus={[960, 560]}><Palace id="p10"><Abdolla x={960} y={1010} s={1.1} pose="sitThrone" yaw={-12} emo="sly" A={{sh: [[0, 15], [10, 45], [26, 45], [40, 15]], el: 70, hand: 'palmUp'}} B={{sh: [[0, 15], [10, 45], [26, 45], [40, 15]], el: 70, hand: 'palmUp'}} /></Palace></Camera></> },
  // E03 3D: Абдолла күледі; камера ақырын айналады, күзет басын бұрады
  {s: 'E03', r: () => { const k = kk(); const c = cam(k, {ang: [-15, -5], dist: 800, h: 200, cz: 500}); return <In3 c={c} back={<Hall />} objs={[Throne3(0, 620), P3d(Abdolla, 0, 600, 180, {pose: 'sitThrone', emo: 'laugh', voice: 'АБДОЛЛА ХАН', A: {sh: 30, el: 100, hand: 'chest'}}), ...HALL_GUARDS(F())]} />; } },
  // 011 3D ІШКІ: Тәуекел бұрылып, тақтан кетеді (камераға қарай жүреді), күзетшілер шегініп жол береді; артта Абдолла жымиып қалады
  {s: '011', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-10, 10], dist: [1000, 1150], h: 230, cz: 150 - f * 2});
    return <><In3 c={c} back={<Hall dark={0.1} />} objs={[Throne3(0, 620), P3d(Abdolla, 0, 600, 180, {pose: 'sitThrone', emo: 'sly', head: look(14, 0, 8)}), ...HALL_GUARDS(f),
      P3d(Guard as any, -160 - sm(k * 2) * 120, -220, 90, {i: 41, bukhara: true, emo: 'stern'} as any), P3d(Guard as any, 160 + sm(k * 2) * 120, -220, 270, {i: 42, bukhara: true, emo: 'stern'} as any),
      walk3(Tauekel, 40, 120, 180, f, 2.6, {emo: 'stern', voice: 'ТӘУЕКЕЛ', A: {sh: 8, hand: 'fist'}})]} /></>; } },
  // 012 3D: Бұхара қақпасынан шығады — Тәуекел мен жасағы бізге қарай шауып келеді, артта қабырға мен күмбездер
  {s: '012', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [20, -20], dist: [1500, 1300], h: [260, 160], cz: 600 - f * 6});
    return <><Sc id="s12" t="gold" mount="none" c={c} objs={[...scatter(220, 3000, 12), Wall3d(0, 2600, 1.8, {city: 'bukhara', gate: 0, defenders: 0.4}), Wall3d(-2600, 2700, 1.8, {city: 'bukhara', defenders: 0.3, seed: 2}), Wall3d(2600, 2700, 1.8, {city: 'bukhara', defenders: 0.3, seed: 3}),
      R3d(Tauekel, 0, 1600 - f * 9, 180, 'trot', TH, {emo: 'determined'}, 1, 'tau12'), T3d(-300, 2000 - f * 9, 1.2, '#2A7AB8', 650),
      ...army3({X: 0, Z: 2200, rows: 3, cols: 6, dx: 280, dz: 380, hd: 180, gait: 1, vz: -9, f, flagEvery: 9, seed: 12})]} /></>; } },
  // 013 3D: ауыл; Ербол мен Жомарт қатар жүріп келеді, камера жандарынан бірге жылжиды (трекинг)
  {s: '013', r: () => { const k = kk(); const f = F(); const x = -300 + f * 2; const c = cam(k, {ang: [-70, -45], dist: [950, 800], h: 230, cx: x, cz: 400});
    return <><Sc id="s13" t="gold" mount="blue" c={c} objs={[...scatter(260, 3000, 13), ...aul3(0, 1900, 8, 1700, 13, {smoke: true}), ...life3(0, 1400, 8, 900, 13, f), ...herd3(1800, 2200, 6, 500, 13),
      walk3(Erbol27, -300, 300, 90, f, 2, {emo: 'worried', voice: 'ЕРБОЛ', head: -25, A: {sh: osc(10, 40, 50), el: 40, hand: 'open'}}), walk3(Zhomart59, -300, 500, 90, f, 2, {emo: 'calm', head: look(15, 15, 8)})]} /></>; } },
  // 014 (2D жақын): Жомарт тоқтап, ұлына қарайды; желмен сақалы
  {s: '014', r: () => { const k = kk(); return <><Camera z={[1.55, 1.75]} focus={[900, 560]}><Jailau t="gold" id="j14" camp="aul" mount="alatau"><Erbol27 x={1350} y={1010} s={1.15} yaw={-50} emo="worried" head={-6} /><Zhomart59 x={780} y={1000} s={1.15} yaw={35} emo="calm" A={{sh: [[0, 10], [50, 55]], el: [[0, 20], [50, 70]], hand: 'open'}} head={look(16, 6, 5)} /></Jailau></Camera><Light20 id="l14" t="gold" sun={[1500, 300]} /></>; } },
  // 015 САБАҚ 1 (3D): Тәуекел төбеде жалғыз тұр, камера оның артынан айналып шығады — алдында кең дала
  {s: '015', r: () => { const k = kk(); const c = cam(k, {ang: [160, 230], dist: [900, 1250], h: [200, 320], cz: 200}); return <Sc id="s15" t="dusk" mount="snow" sun={[1200, 460]} rays={0.6} c={c}
    objs={[...scatter(260, 3000, 15), H3d(-260, 380, 120, {gait: 'graze', ...TH}), P3d(Tauekel, 0, 200, 200, {emo: 'determined', head: look(17, 0, 10), A: {sh: fidget(17)}}), ...aul3(0, -2400, 6, 1500, 15, {smoke: true})]} />; } },
  // 016 2D: киіз үй іші, бесікте сәби шалқасынан; Ұлжан әже тербетеді → сепия: оның орны бос
  {s: '016', r: () => { const k = kk(); const sep = sm((k - 0.62) * 5); return <><Camera z={[1.05, 1.3]} focus={[900, 700]}><Sepia id="sp16" k={sep}><YurtIn20 id="y16" night lamp={[1500, 520]}>
    <Cradle x={900} y={930} s={1.15} rock={1} awake={0.6} />{sep < 0.5 && <Ulzhan x={560} y={1000} s={1.05} pose="kneel" yaw={40} emo="warm" A={{sh: osc(30, 50, 50), el: 50, hand: 'open'}} head={look(18, 10, 6)} />}
    {sep < 0.5 && <Saule x={1300} y={1010} s={1.0} pose="kneel" yaw={-40} emo="smile" A={{sh: fidget(19)}} />}</YurtIn20></Sepia></Camera><Lamp x={1500} y={520} id="lm16" /></>; } },
  // 017 3D ІШКІ: Сәуле бесікті тербетіп отыр, Ербол тұр (жорыққа дайын); камера бесікті айналады
  {s: '017', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 25], dist: [900, 760], h: 300, cz: 300});
    return <><In3 c={c} back={<YurtIn20 id="y17" night lamp={[1500, 520]} />} objs={[Any3d(0, 300, (p) => <Cradle x={p.x} y={p.y} s={p.k * 1.1} rock={1} awake={0.7} />),
      P3d(Saule, -230, 300, 90, {pose: 'kneel', emo: 'warm', voice: 'СӘУЛЕ', A: {sh: osc(30, 50, 50), el: 50, hand: 'open'}, head: look(19, -10, 6)}), P3d(Erbol27, 260, 460, 230, {emo: 'calm', head: look(20, 0, 6), A: {sh: fidget(20)}})]} />
      <NameTag name="СӘУЛЕ" role="Ерболдың әйелі" at={wf('017', 'Ербол') + 8} /></>; } },
  // 018 (2D жақын): Ербол белінен иіліп, сәбидің маңдайынан сипайды
  {s: '018', r: () => { const k = kk(); return <><Camera z={[1.5, 1.7]} focus={[960, 700]}><YurtIn20 id="y18" night lamp={[1500, 520]}><Cradle x={980} y={930} s={1.2} rock={0.4} awake={1} smile={sm(k * 2)} />
    <Erbol27 x={720} y={1010} s={1.1} yaw={45} emo="warm" hinge={20 * sm(k * 2)} A={{sh: 20 + 40 * sm(k * 2), el: 30, hand: 'open'}} /><Saule x={1280} y={1010} s={1.0} pose="kneel" yaw={-40} emo="smile" /></YurtIn20></Camera></>; } },
  // E04 (2D): Сәуле «Аһ...» — бесікке еңкейеді
  {s: 'E04', r: () => <><Camera z={[1.9, 2.0]} focus={[1180, 600]}><YurtIn20 id="e4" night lamp={[1500, 520]}><Cradle x={900} y={930} s={1.2} rock={0.6} /><Saule x={1200} y={1010} s={1.05} pose="kneel" yaw={-35} emo="sad" pitch={0.1} A={{sh: 30, el: 100, hand: 'chest'}} /></YurtIn20></Camera></> },
  // 019 ТӨБЕДЕН: қазақ әскері Ташкентке қарай ағылады
  {s: '019', r: () => { const k = kk(); return <><g transform={`translate(960,540) scale(${1.3 - k * 0.25}) rotate(${-6 + 8 * k})`}><AerialField id="a19" g="dry" road="M -3000 300 Q -1000 100 0 60 Q 900 30 3000 -40" river="M -3000 -700 Q -800 -560 300 -640 Q 1500 -720 3000 -600" />
    <TopCity x={420} y={-60} s={0.8} /><TopArmy x={-900 + F() * 2.4} y={-100} a={-4} rows={12} cols={6} v={2.4} gait={2} flagEvery={20} seed={19} /><TopArmy x={-1200 + F() * 2.4} y={160} a={-6} rows={10} cols={5} v={2.4} gait={2} flagEvery={20} seed={20} /></g>
    <Light20 id="l19" t="gold" sun={[1600, 200]} haze={0.2} /></>; } },
  // 020 3D: Тәуекел әскер алдында, жігіттерге бұрылып қылышын көтереді; камера сарбаздардың арқасынан → алыста Ташкент қабырғасы
  {s: '020', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-78, -58], dist: [1500, 1300], h: [280, 240], cz: 700});
    return <><Sc id="s20" t="gold" mount="none" c={c} objs={[...scatter(220, 3000, 20), Wall3d(0, -2600, 1.8, {city: 'tashkent', gate: 1, defenders: 0.8}), Wall3d(-2500, -2700, 1.8, {city: 'tashkent', defenders: 0.6, seed: 4}),
      R3d(Tauekel, 0, 300, 0, 'stand', TH, {emo: 'determined', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 20], [40, 150], [D(), 160]], el: 10, hand: 'grip'}, item: <g transform="rotate(180) translate(0,-20)"><Dagger s={2.2} /></g>}, 1, 'tau20'),
      ...army3({X: 300, Z: 2300, rows: 3, cols: 9, dx: 300, dz: 400, hd: 180, gait: 0, f, flagEvery: 9, seed: 21})]} /></>; } },
  // E05 3D жақын: «Һа-а-ай!» — Тәуекел шаба жөнеледі, жанынан жасақ ағып өтеді
  {s: 'E05', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [80, 60], dist: 900, h: 200, cz: -f * 30}); return <Sc id="e5" t="gold" mount="none" c={c} objs={[...scatter(220, 3000, 22),
    R3d(Tauekel, 0, 300 - f * 36, 180, 'gallop', TH, {emo: 'angry', voice: 'ТӘУЕКЕЛ', A: {sh: 150, el: 10, hand: 'fist'}}, 1, 'tauE5'), ...army3({X: -300, Z: 800, rows: 2, cols: 4, dx: 300, dz: 400, hd: 180, gait: 2, vz: -36, f, flagEvery: 4, seed: 23})]} />; } },
  // 021 3D: шабуыл — қабырғадан жебе жауады; сосын әскер кері бұрылады (шаң, түтін)
  {s: '021', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.45); const back = f > t1; const c = cam(k, {ang: [165, 145], dist: [2700, 2400], h: [650, 500], cz: -1000});
    return <><Sc id="s21" t="gold" mount="none" c={c} objs={[...scatter(200, 3000, 24), Wall3d(0, -2600, 2, {city: 'tashkent', gate: 1, defenders: 1, dmg: 0.3}), Wall3d(-2600, -2700, 2, {city: 'tashkent', defenders: 1, seed: 5}), Wall3d(2600, -2700, 2, {city: 'tashkent', defenders: 1, seed: 6}),
      ...army3({X: 0, Z: back ? -1600 + (f - t1) * 14 : 200 - f * 14, rows: 4, cols: 10, dx: 300, dz: 380, hd: back ? 180 : 0, gait: 2, f, flagEvery: 12, seed: 25}),
      ...btroops3(0, -2300, 10, 900, 25, 180)]} /><svg width={1920} height={1080} viewBox="0 0 1920 1080">{!back && <Volley x0={960} y0={300} x1={900} y1={820} n={30} k={(F() % 30) / 30} />}</svg><BattleHaze id="bh21" k={0.5 + 0.5 * k} /></>; } },
  // 022 3D: кешкі ауыл; шаң басқан Ербол атын жетектеп келеді, басы салбыраған; камера жанынан бірге жүреді
  {s: '022', r: () => { const k = kk(); const f = F(); const z = 200 - f * 1.8; const c = cam(k, {ang: [-60, -30], dist: [900, 800], h: 220, cz: z + 100});
    return <><Sc id="s22" t="dusk" mount="blue" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(260, 3000, 26), ...aul3(0, -1600, 7, 1600, 26, {smoke: true}), ...life3(0, -1200, 6, 900, 26, f),
      walk3(Erbol27, 0, 200, 180, f, 1.8, {emo: 'sad', voice: 'ЕРБОЛ', walkSp: 0.1, pitch: 0.1, B: {sh: 40, el: 10, hand: 'grip'}}), H3d(160, 320 - f * 1.8, 180, {gait: 'walk', coat: '#8A5A2E', blaze: 'blaze', socks: 1, head: 20}),
      walk3(Warrior as any, -420, 500, 180, f, 1.6, {i: 61, emo: 'tired', walkSp: 0.1} as any), walk3(Warrior as any, 420, 600, 180, f, 1.7, {i: 62, emo: 'tired', walkSp: 0.1} as any)]} /><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Dust20 x={960} y={900} w={900} k={0.5} /></svg></>; } },
  // E06 (2D жақын): Ербол «Уф...» — ауыр дем алып, маңдайын сүртеді
  {s: 'E06', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="dusk" id="e6" camp="aul" mount="alatau"><Erbol27 x={960} y={1000} s={1.2} yaw={-25} emo="tired" A={{sh: 120, el: 150, hand: 'open'}} pitch={0.08} /></Jailau></Camera><Light20 id="le6" t="dusk" sun={[1500, 520]} /></> },
  // 023 3D: Жомарт ұлының атының тізгінін алады; камера екеуін баяу айналады
  {s: '023', r: () => { const k = kk(); const c = cam(k, {ang: [30, -20], dist: [900, 760], h: 230, cz: 300}); return <><Sc id="s23" t="dusk" mount="blue" sun={[1450, 470]} rays={0.4} c={c} objs={[...scatter(260, 3000, 27), ...aul3(0, 1800, 6, 1500, 27, {smoke: true}),
    H3d(220, 420, 230, {gait: 'stand', coat: '#8A5A2E', blaze: 'blaze', socks: 1, head: 10}), P3d(Zhomart59, 60, 300, 120, {emo: 'warm', voice: 'ЖОМАРТ', B: {sh: [[0, 10], [30, 70]], el: 20, hand: 'grip'}, head: look(28, 0, 6)}),
    P3d(Erbol27, -200, 280, 70, {emo: 'sad', head: look(29, 0, 6), pitch: [[0, 0.1], [Math.round(D() * 0.6), -0.02]]})]} /></>; } },
  // 024 3D ІШКІ: шатыр, кеш; Тәуекел картаға үңіледі, жас Есім жазып отыр; камера дастарқанды айнала жүреді
  {s: '024', r: () => { const k = kk(); const c = cam(k, {ang: [-50, 50], dist: [950, 820], h: 360, cz: 300});
    return <><In3 c={c} back={<YurtIn20 id="y24" night orda lamp={[1450, 500]} />} par={0.35} objs={[Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><Dastarkhan x={0} y={0} w={700} kymyz={0} /><g transform="translate(0,-30) scale(1.1)"><Scroll open={1} seal={false} r={90} /></g></g>),
      P3d(Tauekel, 0, 520, 180, {emo: 'think', voice: 'ТӘУЕКЕЛ', hinge: 14, A: {sh: [[0, 40], [60, 60], [120, 35], [180, 65]], el: 30, hand: 'point'}, head: look(30, 0, 8)}),
      P3d(Esim21, -320, 260, 100, {pose: 'kneel', emo: 'calm', A: {sh: 40, el: osc(60, 80, 16), hand: 'pinch'}, pitch: 0.12}), ...guards3(-420, 760, 2, 840, 180, 30)]} />
      <NameTag name="ЕСІМ СҰЛТАН" role="Тәуекелдің інісі" at={wf('024', 'Есім') + 6} /></>; } },
  // 025 САБАҚ 2 (2D макро): Есімнің қолындағы қағазға сызықтар түседі; шам жыпылықтайды
  {s: '025', r: () => { const k = kk(); return <><Camera z={[1.4, 1.65]} focus={[960, 640]}><YurtIn20 id="y25" night orda lamp={[1450, 500]}><Esim21 x={700} y={1010} s={1.2} pose="kneel" yaw={40} emo="think" A={{sh: 40, el: osc(60, 80, 16), hand: 'pinch'}} pitch={0.12} />
    <g transform="translate(1020,760) scale(2.2)"><Scroll open={1} seal={false} r={0} /></g></YurtIn20></Camera><Lamp x={1450} y={500} id="lm25" /></>; } },
];
