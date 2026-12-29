// 7. Он екі жыл күту + 8. Ұлы жорық + 9. Бұхара түбінде (1598): 049–067, E11–E16.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Tauekel, TauekelW, Esim33, Erbol42, Zhomart74, Daulet, Saule, Warrior, BukharaW, Guard,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, troops3, army3,
  YurtIn20, Jailau, Map20, Palace, Bed, Lamp, Volley, TopArmy, AerialField, Tent3d, Samarkand, EmptyThrone, BattleHaze, Dagger,
  osc, walk3, life3, drill3, btroops3, In3, Wall3d} from './common23';
import {Spear} from '../ep22/cast22';
import {Ride20} from '../lib/s2/ride';

const kk = () => F() / D();
const TH = {coat: '#221A16', blaze: 'star' as const, socks: 2, tack: {blanket: '#24402E', orn: '#C8CCD2'}};
const EH = {coat: '#E8E0D0', dapple: true, tack: {blanket: '#6A1E24', orn: '#D9AE4A'}}; // Есімнің боз аты
const BH = {coat: '#8A5A2E', blaze: 'blaze' as const, socks: 1}; // Ерболдың торы аты
const SV = (c: React.ReactNode) => <svg width={1920} height={1080} viewBox="0 0 1920 1080">{c}</svg>;
const Flag = <g transform="translate(0,-40)"><Spear x={0} y={0} s={1.2} flag="#2A7AB8" /></g>;
// Бұхара түбі: қабырға + шатырлар + әскер
const siege = (f: number, seed: number) => [...scatter(220, 3200, seed), Wall3d(0, 2800, 2, {city: 'bukhara', gate: 1, defenders: 1, dmg: 0.4}), Wall3d(-2900, 2900, 2, {city: 'bukhara', defenders: 1, seed: 8}), Wall3d(2900, 2900, 2, {city: 'bukhara', defenders: 1, seed: 9}),
  Tent3d(-1300, -300, 1.1, '#2A7AB8'), Tent3d(1200, -500, 1.1, '#8A1E24'), Tent3d(-500, -900, 1.2, '#2A7AB8'), T3d(-900, -200, 1.2), T3d(800, -400, 1.2, '#B8302A')];

export const shotsC: ShotDef[] = [
  // 049 3D: жайлау — жылқы үйірі желіп өтеді, жігіттер жаттығады (қол сермейді), алыстан хабаршы шауып келеді; камера айналады
  {s: '049', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-50, 30], dist: [1600, 1300], h: [400, 300], cz: 600}); return <Sc id="s49" t="day" mount="snow" c={c} objs={[...scatter(260, 3200, 49), ...aul3(0, 2900, 8, 2000, 49, {smoke: true}),
    ...herd3(-1800 + f * 10, 1600, 12, 500, 49, 'trot', 90), ...drill3(0, 400, 6, 260, 49), R3d(Warrior as any, 1800 - f * 30, 900, 270, 'gallop', {coat: '#6A4A2E'}, {i: 95, emo: 'determined'} as any, 0.9, 'msg')]} />; } },
  // 050 3D ІШКІ: Бұхара сарайы — тақ бос, әмірлер дауласады (қолдарын сермейді)
  {s: '050', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [1100, 900], h: 240, cz: 250});
    return <In3 c={c} back={<Palace id="pl50" throne={false} dark={0.2} />} objs={[Any3d(0, 650, (p) => <EmptyThrone x={p.x} y={p.y} s={p.k} />),
      ...[0, 1, 2, 3, 4].map((i) => P3d(BukharaW as any, -420 + i * 210, 250 + (i % 2) * 120, i < 2 ? 100 : i > 2 ? 260 : 180, {i: 60 + i, emo: i % 2 ? 'angry' : 'suspicious', voice: undefined, A: {sh: osc(20, 90, 30 + i * 6, 900, i * 5), el: osc(30, 80, 26 + i * 4), hand: i % 2 ? 'point' : 'open'}, head: look(60 + i, 0, 18)} as any)),
      ...guards3(-640, 560, 2, 0, 135, 50, true, -260), ...guards3(640, 560, 2, 0, 225, 51, true, -260)]} />; } },
  // 051 3D: Тәуекел ордасының алдында атқа отырып, қолын көтереді; артында тулар мен жүздеген салт атты; камера айналады
  {s: '051', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [35, -35], dist: [1500, 1200], h: [260, 200], cz: 400}); return <Sc id="s51" t="gold" mount="snow" c={c} objs={[...scatter(260, 3200, 51), Y3d(-900, 1800, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}),
    R3d(Tauekel, 0, 200, 180, 'stand', TH, {emo: 'determined', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 20], [Math.round(D() * 0.6), 30], [Math.round(D() * 0.7), 150]], el: 10, hand: 'fist'}}, 1, 'tau51'), T3d(-300, 500, 1.3, '#2A7AB8', 700),
    ...army3({X: 0, Z: 1000, rows: 5, cols: 12, dx: 280, dz: 380, hd: 180, gait: 0, f, flagEvery: 10, seed: 51})]} />; } },
  // 052 3D: Есім сұлтан сауытпен келеді (жүріп келеді), Тәуекелге қарай; камера оның артынан бүйіріне
  {s: '052', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-60, -20], dist: [1000, 850], h: 240, cz: 350}); return <><Sc id="s52" t="gold" mount="snow" c={c} objs={[...scatter(260, 3000, 52), Y3d(0, 1900, 2.4, {orda: true, flag: '#2A7AB8'}),
    walk3(Esim33, -500, 300, 90, Math.min(f, D() * 0.6), 2.4, {emo: 'determined', voice: 'ЕСІМ', A: {sh: fidget(52)}, B: {sh: [[0, 10], [60, 60]], el: 30, hand: 'fist'}}), P3d(Tauekel, 240, 340, 270, {emo: 'calm', head: look(52, 0, 6)}),
    H3d(500, 700, 200, {gait: 'graze', ...TH}), ...guards3(-600, 900, 4, 400, 180, 52)]} /><NameTag name="ЕСІМ СҰЛТАН" role="Тәуекелдің інісі, 33 жаста" at={8} /></>; } },
  // E11 (2D): Есім «Хе-хе!»
  {s: 'E11', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><g><Jailau t="gold" id="e11j" camp="orda" mount="alatau" /><Esim33 x={960} y={1000} s={1.2} yaw={-25} emo="laugh" A={{sh: 30, el: 100, hand: 'chest'}} /></g></Camera><Light20 id="le11" t="gold" sun={[1500, 300]} /></> },
  // 053 3D жақын: Тәуекел інісінің иығынан қағады; камера екеуін айналады
  {s: '053', r: () => { const k = kk(); const c = cam(k, {ang: [20, 60], dist: [700, 620], h: 260, cz: 330}); return <Sc id="s53" t="gold" mount="snow" c={c} objs={[...scatter(260, 3000, 53), Y3d(0, 1900, 2.4, {orda: true, flag: '#2A7AB8'}),
    P3d(Tauekel, 120, 340, 270, {emo: 'smile', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 30], [20, 95], [40, 85], [52, 95], [64, 85]], el: 10, hand: 'open'}}), P3d(Esim33, -110, 320, 90, {emo: 'joy', head: look(53, 0, 5)})]} />; } },
  // 054 3D: ауыл; он төрт жасар Дәулет әкесінің үзеңгісіне жармасады; Сәуле мен Жомарт қарап тұр
  {s: '054', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 10], dist: [950, 820], h: 220, cz: 300}); return <><Sc id="s54" t="dawn" mount="snow" sun={[400, 420]} rays={0.5} c={c} objs={[...scatter(260, 3000, 54), ...aul3(0, 1900, 7, 1700, 54, {smoke: true}), ...life3(0, 1500, 6, 900, 54, F()),
    R3d(Erbol42, 100, 380, 250, 'stand', BH, {emo: 'calm', head: look(54, 0, 6)}, 1, 'eb54'), P3d(Daulet, -60, 280, 90, {emo: 'worried', voice: 'ДӘУЛЕТ', A: {sh: 120, el: 30, hand: 'grip'}, B: {sh: 110, el: 40, hand: 'grip'}}),
    P3d(Saule, -420, 640, 120, {emo: 'worried', A: {sh: 40, el: 100, hand: 'chest'}}), P3d(Zhomart74, -620, 560, 110, {emo: 'calm', head: look(55, 0, 6)})]} />
    <NameTag name="ДӘУЛЕТ" role="Ерболдың ұлы, 14 жаста" at={6} /></>; } },
  // E12 (2D): Дәулет «Ой...» — басын салбыратады
  {s: 'E12', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><g><Jailau t="dawn" id="e12j" camp="aul" mount="alatau" /><Daulet x={960} y={1000} s={1.3} yaw={-15} emo="sad" pitch={0.15} A={{sh: 6, hand: 'relax'}} /></g></Camera><Light20 id="le12" t="dawn" sun={[400, 400]} /></> },
  // 055 3D: Ербол аттан еңкейіп, ұлының иығына қол қояды; камера төменнен
  {s: '055', r: () => { const k = kk(); const c = cam(k, {ang: [60, 30], dist: [800, 720], h: 160, cz: 320}); return <Sc id="s55" t="dawn" mount="snow" sun={[400, 420]} rays={0.5} c={c} objs={[...scatter(260, 3000, 55), ...aul3(0, 1900, 7, 1700, 55, {smoke: true}),
    R3d(Erbol42, 100, 380, 250, 'stand', BH, {emo: 'warm', voice: 'ЕРБОЛ', A: {sh: [[0, 20], [30, 80]], el: 20, hand: 'open'}}, 1, 'eb55'), P3d(Daulet, -60, 300, 70, {emo: 'sad', pitch: [[0, 0.12], [Math.round(D() * 0.7), -0.05]], A: {sh: 6}})]} />; } },
  // 056 САБАҚ 7 (ТӨБЕДЕН): ауылдан шыққан қалың қол
  {s: '056', r: () => { const k = kk(); return <><g transform={`translate(960,540) scale(${1.1 + k * 0.2}) rotate(${4 - 6 * k})`}><AerialField id="a56" g="green" road="M -3000 100 Q -900 -40 0 20 Q 1000 80 3000 -20" river="M -3000 700 Q -800 560 300 640 Q 1500 720 3000 600" />
    <TopArmy x={-300 + F() * 2.6} y={-160} a={-2} rows={14} cols={6} v={2.6} gait={1} flagEvery={18} seed={56} /><TopArmy x={-500 + F() * 2.6} y={140} a={-3} rows={12} cols={5} v={2.6} gait={1} flagEvery={18} seed={57} /></g><Light20 id="l56" t="dawn" sun={[300, 200]} /></>; } },
  // 057 КАРТА: Ташкент → Ақсы → Әндіжан; сосын Самарқанға
  {s: '057', r: () => { const k = kk(); return <><Map20 zoom={[1050, 900, 2.2]} zoom2={[980, 930, 2.6]} zk={sm(k)} pins={['tashkent', 'aksy', 'andijan', 'samar', 'bukhara', 'turk']} hi={['tashkent', 'aksy', 'andijan']} khan={1}
    routes={[{pts: [[43.30, 68.27], [41.31, 69.28]], c: '#2A7AB8', prog: sm(k * 3), w: 8}, {pts: [[41.31, 69.28], [41.0, 71.55], [40.78, 72.34]], c: '#2A7AB8', prog: sm(k * 2.2 - 0.6), w: 8}]} /><Light20 id="l57" t="day" grain={false} vig={0.3} /></>; } },
  // 058 2D: Самарқан — көк күмбездер, қақпаға қазақ салт аттылары кіреді; камера жақындайды
  {s: '058', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.0, 1.2]} focus={[960, 640]}><Samarkand id="sm58">
    {Array.from({length: 8}).map((_, i) => <Ride20 key={i} who={(i % 2 ? Warrior : Erbol42) as any} x={1900 - ((i * 260 + f * 3) % 1800)} y={1000 + (i % 2) * 40} s={0.5} facing={-1} gait="walk" horse={{coat: ['#8A5A2E', '#221A16', '#C8A070', '#6A4A2E'][i % 4]}} p={{i: 110 + i, emo: 'determined'} as any} name={'r58' + i} />)}</Samarkand></Camera>
    {SV(<Light20 id="l58" t="day" sun={[1500, 200]} />)}</>; } },
  // 059 3D (артта Самарқан): Ербол атта тұрып, күмбездерге таңдана қарайды; камера оны айналады
  {s: '059', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 25], dist: [800, 700], h: 220, cz: 300});
    return <In3 c={c} back={<Samarkand id="sm59" />} par={0.35} zb={1.08} objs={[R3d(Erbol42, 0, 360, 20, 'stand', BH, {emo: 'surprised', voice: 'ЕРБОЛ', A: {sh: [[0, 20], [40, 100]], el: 10, hand: 'point'}, pitch: -0.1}, 1, 'eb59'),
      R3d(Warrior as any, -420, 600, 30, 'walk', {coat: '#6A4A2E'}, {i: 96, emo: 'calm'} as any, 0.9, 'w59'), R3d(Warrior as any, 420, 700, 10, 'walk', {coat: '#B8A080'}, {i: 97, emo: 'joy'} as any, 0.9, 'w59b')]} />; } },
  // E13 (2D): Ербол «Апырай!» — Самарқан аясында
  {s: 'E13', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Samarkand id="e13"><Erbol42 x={960} y={1000} s={1.2} yaw={-20} emo="surprised" A={{sh: 130, el: 140, hand: 'open'}} pitch={-0.1} /></Samarkand></Camera></> },
  // 060 3D (Самарқан қақпасы): Тәуекел туды Есімге ұсынады; жиырма мың жігіт — артта сап түзеген
  {s: '060', r: () => { const k = kk(); const give = sm(k * 2.2 - 0.6); const c = cam(k, {ang: [30, -20], dist: [850, 750], h: 240, cz: 320});
    return <In3 c={c} back={<Samarkand id="sm60" near />} par={0.3} zb={1.08} objs={[P3d(Tauekel, 160, 340, 270, {emo: 'determined', voice: 'ТӘУЕКЕЛ', A: {sh: 40 + 30 * give, el: 20, hand: 'hold'}, item: give < 0.95 ? Flag : undefined}),
      P3d(Esim33, -130, 320, 90, {emo: 'calm', A: {sh: 30 + 40 * give, el: 20, hand: 'hold'}, item: give >= 0.95 ? Flag : undefined, head: look(60, 0, 5)}), ...troops3(0, 1000, 12, 900, 60, 180)]} />; } },
  // 061 (2D жақын): Есім туды ұстап, басын иеді
  {s: '061', r: () => <><Camera z={[1.55, 1.7]} focus={[960, 560]}><Samarkand id="sm61" near><Esim33 x={960} y={1010} s={1.15} yaw={30} emo="warm" voice="ЕСІМ" pitch={[[0, 0], [20, 0.14], [60, 0.14], [80, 0.02]]} A={{sh: 15, el: 40, hand: 'hold'}} item={Flag} /></Samarkand></Camera></> },
  // 062 САБАҚ 8 (3D жоғарыдан): екі қол екі жаққа бөлінеді — Есім Самарқанда, Тәуекел Бұхараға
  {s: '062', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-8, 14], dist: [2300, 2500], h: [330, 420], cz: 400}); return <Sc id="s62" t="gold" mount="none" c={c} objs={[...scatter(260, 4000, 62),
    ...army3({X: -300 - f * 4, Z: 400, rows: 3, cols: 8, dx: 260, dz: 360, hd: 270, gait: 1, vx: -4, f: 0, flagEvery: 8, seed: 62}), ...army3({X: 300 + f * 4, Z: 400, rows: 3, cols: 8, dx: 260, dz: 360, hd: 90, gait: 1, vx: 4, f: 0, flagEvery: 8, seed: 63})]} />; } },
  // 063 3D (биіктен айналу): Бұхара қоршауы — шатырлар, қабырғадан жебе, қорғаушылар
  {s: '063', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-25, 20], dist: [2600, 2300], h: [800, 600], cz: 900}); return <><Sc id="s63" t="gold" mount="none" c={c} objs={[...siege(f, 63), ...army3({X: 0, Z: 1500, rows: 3, cols: 12, dx: 280, dz: 360, hd: 0, gait: 0, f, flagEvery: 9, seed: 64}), ...troops3(-600, 400, 8, 500, 63, 0)]} />
    {SV(<Volley x0={960} y0={300} x1={900} y1={700} n={24} k={(F() % 36) / 36} />)}<BattleHaze id="bh63" k={0.5} /><NameTag name="БҰХАРА" role="қаланы Пірмұхаммед қорғады" at={wf('063', 'Пірмұхаммед') - 6} align="right" /></>; } },
  // 064 3D: қоршау лагері; Ербол ханға келіп тізе бүгеді; айналада шаршаған жауынгерлер отыр
  {s: '064', r: () => { const k = kk(); const c = cam(k, {ang: [40, 10], dist: [950, 820], h: 240, cz: 200}); return <Sc id="s64" t="dusk" mount="none" sun={[1500, 470]} rays={0.4} c={c} objs={[...siege(F(), 64),
    P3d(Tauekel, 160, 260, 250, {emo: 'stern', head: look(64, 0, 6)}), P3d(Erbol42, -100, 240, 70, {pose: 'kneel', emo: 'tired', voice: 'ЕРБОЛ', A: {sh: [[0, 20], [40, 60], [100, 30]], el: 40, hand: 'open'}}),
    ...[0, 1, 2, 3].map((i) => P3d(Warrior as any, -700 + i * 420, 700 + (i % 2) * 200, 180 + i * 40, {i: 100 + i, pose: 'sitX', emo: 'tired', head: look(100 + i, 0, 10)} as any)), H3d(-500, 400, 120, {gait: 'stand', ...BH, head: 30})]} />; } },
  // 065 3D: Тәуекел қабырғадан көзін алмайды — камера оның АРҚАСЫНАН, алда Бұхара
  {s: '065', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 8], dist: [1250, 1050], h: 260, cz: 500}); return <Sc id="s65" t="dusk" mount="none" sun={[1400, 470]} rays={0.5} c={c} objs={[...siege(F(), 65),
    P3d(Tauekel, -200, 300, 60, {emo: 'stern', voice: 'ТӘУЕКЕЛ', head: look(65, 0, 4)})]} />; } },
  // E14 (2D): «Һмм...» — Тәуекел қабағын түйеді
  {s: 'E14', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 500]}><g><Jailau t="dusk" id="e14j" camp="none" mount="hills" /><Tauekel x={960} y={1000} s={1.15} yaw={-20} emo="stern" A={{sh: 10, hand: 'fist'}} /></g></Camera><Light20 id="le14" t="dusk" sun={[1500, 500]} /></> },
  // E15 3D: шайқаста — «Аһ!»: Тәуекел атта шайқалып кетеді (камера селк етеді)
  {s: 'E15', r: () => { const f = F(); const c = cam(0, {ang: 20 + Math.sin(f * 2) * 3, dist: 800, h: 220, cz: 300}); return <><Sc id="e15" t="dusk" mount="none" c={c} objs={[...siege(f, 66), R3d(TauekelW, 0, 300, 250, 'stand', TH, {emo: 'shock', voice: 'ТӘУЕКЕЛ', A: {sh: 40, el: 120, hand: 'chest'}, lean: 10}, 1, 'tauE15')]} /><BattleHaze id="bh15" k={0.6} /></>; } },
  // 066 3D: жаралы хан атта теңселеді, жігіттер жанынан демейді (қан жоқ); сосын әскер кері бұрылады
  {s: '066', r: () => { const k = kk(); const f = F(); const t1 = Math.round(D() * 0.5); const back = f > t1; const c = cam(k, {ang: [30, 70], dist: [1100, 1700], h: [240, 600], cz: 300});
    return <><Sc id="s66" t="dusk" mount="none" sun={[1400, 470]} c={c} objs={[...siege(f, 66), R3d(TauekelW, 0, 300 - (back ? (f - t1) * 4 : 0), back ? 180 : 250, back ? 'walk' : 'stand', TH, {emo: 'tired', lean: [[0, 4], [30, 14], [60, 8]], A: {sh: 30, el: 110, hand: 'chest'}}, 1, 'tau66'),
      P3d(Erbol42, -230, 300 - (back ? (f - t1) * 4 : 0), back ? 180 : 70, {pose: back ? 'walk' : 'stand', emo: 'worried', A: {sh: 80, el: 30, hand: 'open'}}), P3d(Warrior as any, 240, 360 - (back ? (f - t1) * 4 : 0), back ? 180 : 250, {i: 105, pose: back ? 'walk' : 'stand', emo: 'worried', A: {sh: 80, el: 30, hand: 'open'}} as any),
      ...(back ? army3({X: 0, Z: 900 - (f - t1) * 6, rows: 3, cols: 10, dx: 280, dz: 360, hd: 180, gait: 1, f, flagEvery: 9, seed: 66}) : [])]} /><BattleHaze id="bh66" k={0.4} /></>; } },
  // 067 2D ІШКІ (түн, шатыр): Тәуекел төсекте жартылай жатыр, Ербол тізе бүгіп тыңдайды; шам жыпылықтайды; камера баяу жақындайды
  {s: '067', r: () => <><Camera z={[1.1, 1.4]} focus={[900, 700]}><YurtIn20 id="y67" night lamp={[1500, 500]}>
    <Bed x={900} y={960} s={1.1}><g transform="translate(-300,-58)"><TauekelW x={0} y={0} s={0.95} pose="sitX" lean={-16} yaw={40} emo="tired" voice="ТӘУЕКЕЛ" A={{sh: [[0, 10], [60, 40], [140, 30]], el: 50, hand: 'open'}} blink /></g></Bed>
    <Erbol42 x={1380} y={1010} s={1.05} pose="kneel" yaw={-45} emo="sad" head={look(67, 0, 4)} pitch={0.06} /></YurtIn20></Camera><Lamp x={1500} y={500} id="lm67" /></> },
  // E16 (2D): Ербол «Ох...» — бетін басады
  {s: 'E16', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><YurtIn20 id="e16" night lamp={[1500, 500]}><Erbol42 x={960} y={1010} s={1.2} pose="kneel" yaw={-20} emo="sad" A={{sh: 130, el: 150, hand: 'open'}} pitch={0.15} /></YurtIn20></Camera><Lamp x={1500} y={500} id="lm16e" /></> },
];
