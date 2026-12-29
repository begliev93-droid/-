// 4. Солтүстіктегі бекіністер + 5. Ташкент халқы (1588) + 6. Мәскеуге елші (1594–1595): 026–048, E07–E10.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Tauekel, Erbol27, Erbol42, Zhomart59, Zhomart74, Daulet, Bakai, Qul, Stepanov, Tilmash, Baker, Smith, Warrior, Russ, Elder, Guard,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, troops3,
  YurtIn20, Jailau, Map20, Spade, Shaft3d, Dastarkhan, Lamp, Bow, Musket, Scroll, Nan, Seal, SnowSteppe, Pine, Ostrog, Sledge, Snow, Bazaar,
  osc, walk3, life3, russ3, In3, Wall3d} from './common23';
import {Caravan20} from '../ep20/sets20';
import {Folk} from '../ep14/kosh14';

const kk = () => F() / D();
const TH = {coat: '#221A16', blaze: 'star' as const, socks: 2, tack: {blanket: '#24402E', orn: '#C8CCD2'}};
const SV = (c: React.ReactNode) => <svg width={1920} height={1080} viewBox="0 0 1920 1080">{c}</svg>;
// Тәуекелдің ордасы (ішкі, кейіпкерсіз) + тақ
const OrdaBack = (id: string) => <YurtIn20 id={id} orda lamp={[1450, 480]} />;
const Seat3 = (X: number, Z: number) => Any3d(X, Z, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -200 0 L -180 -60 L 180 -60 L 200 0 Z" fill="#8A1E24" stroke="#3A0A10" strokeWidth={4} /><path d="M -170 -60 L -150 -260 Q 0 -320 150 -260 L 170 -60 Z" fill="#A8323E" stroke="#3A0A10" strokeWidth={4} /><path d="M -150 -260 Q 0 -320 150 -260" stroke="#D9AE4A" strokeWidth={8} fill="none" /></g>);
// Сібір: қарлы орман, бекініс (2D)
const Siberia: React.FC<{id: string; build?: number; pan?: number; children?: React.ReactNode}> = ({id, build = 1, pan = 0, children}) => <SnowSteppe t="day" id={id} horizon={620} snow={1} hills={false}>
  <g transform={`translate(${-pan},0)`}>{Array.from({length: 14}).map((_, i) => <Pine key={i} x={i * 170 - 100} y={640 + (i % 3) * 8} s={0.55 + (i % 2) * 0.1} seed={i} />)}
    <Ostrog x={1120} y={700} s={0.7} build={build} />{Array.from({length: 7}).map((_, i) => <Pine key={'n' + i} x={i * 340 - 60} y={1060} s={1.3} seed={i + 5} />)}</g>{children}</SnowSteppe>;

export const shotsB: ShotDef[] = [
  // 026 КАРТА → СІБІР: солтүстікте Түмен, Тобыл белгіленеді; сосын ағаш бекініс бой көтереді (бөрене тасып жатқан адамдар)
  {s: '026', r: () => { const k = kk(); const f = F(); if (k < 0.5) { const q = k * 2; return <><Map20 zoom={[700, 300, 0.95]} zoom2={[880, 160, 1.35]} zk={sm(q)} pins={['moscow', 'tumen', 'tobol', 'isker', 'turk', 'tashkent']} hi={['tumen', 'tobol']} khan={1}
      routes={[{pts: [[55.75, 37.62], [56.8, 60.6], [57.15, 65.53], [58.2, 68.25]], c: '#8A1E1A', prog: sm(q * 1.5), w: 7}]} /><Light20 id="l26" t="day" grain={false} vig={0.3} /></>; }
    const q = (k - 0.5) * 2; return <><Camera z={[1.0, 1.15]} focus={[1000, 600]}><Siberia id="sb26" build={0.4 + 0.6 * q}>
      {[0, 1, 2].map((i) => <Russ key={i} i={i + 1} x={200 + ((f * 2 + i * 300) % 900)} y={900 + i * 30} s={0.8} yaw={60} pose="walk" emo="tired" A={{sh: 150, el: 30, hand: 'hold'}} item={<rect x={-160} y={-30} width={320} height={22} rx={10} fill="#7A5A3A" stroke="#2A1A0E" strokeWidth={3} />} />)}</Siberia></Camera>
      {SV(<Snow n={90} wind={2} />)}<Light20 id="l26b" t="grey" sun={[1500, 200]} /></>; } },
  // 027 СІБІР (2D панорама): шана, күзеттегі мылтықшылар; шанада тұтқын жас сұлтан (Ораз-Мұхаммед) — жүзі көрінбейді, басы салбыраған
  {s: '027', r: () => { const k = kk(); const f = F(); const x = 1500 - f * 3; return <><Camera z={[1.1, 1.25]} focus={[1000, 640]}><Siberia id="sb27" pan={k * 160}>
    <Sledge x={x} y={930} s={1.1} dir={-1} load={false} /><Warrior i={77} x={x + 10} y={880} s={0.85} pose="sitX" yaw={-130} emo="sad" pitch={0.15} />
    {[0, 1, 2, 3].map((i) => <Russ key={i} i={i + 5} x={x - 320 + i * 220 + (i > 1 ? 420 : 0)} y={960 + (i % 2) * 20} s={0.95} pose="walk" walkSp={0.12} yaw={-60} emo="stern" />)}</Siberia></Camera>
    {SV(<Snow n={110} wind={3} />)}<Light20 id="l27" t="grey" sun={[1500, 200]} /></>; } },
  // 028 3D: кәріз басы; Бақай күрекке сүйеніп әңгімелейді, қасында жігіттер жер қазып жатыр (күрек тербеледі); камера айналады
  {s: '028', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 25], dist: [1000, 850], h: 250, cz: 300}); return <><Sc id="s28" t="day" mount="snow" c={c} objs={[...scatter(220, 2600, 28), Shaft3d(-500, 600), Shaft3d(100, 1300), Shaft3d(700, 2000), ...aul3(0, 2600, 6, 1500, 28, {smoke: true}),
    P3d(Bakai, 80, 300, 200, {emo: 'smile', voice: 'БАҚАЙ', B: {sh: 20, el: 30, hand: 'hold'}, itemB: <g transform="rotate(-170) translate(0,-60)"><Spade s={1.1} /></g>, A: {sh: [[0, 20], [40, 60], [80, 30], [140, 70], [200, 25]], el: 60, hand: 'open'}, head: look(28, -10, 8)}),
    P3d(Zhomart59, -200, 380, 140, {emo: 'calm', head: look(29, 0, 6), A: {sh: fidget(29)}}),
    P3d(Warrior as any, 420, 700, 250, {i: 81, emo: 'tired', hinge: 30, A: {sh: osc(40, 110, 30), el: 30, hand: 'hold'}, item: <g transform="rotate(160)"><Spade s={1} /></g>} as any),
    P3d(Warrior as any, -520, 900, 120, {i: 82, emo: 'calm', hinge: 26, A: {sh: osc(110, 40, 34, 900, 9), el: 30, hand: 'hold'}, item: <g transform="rotate(160)"><Spade s={1} /></g>} as any)]} />
    <NameTag name="БАҚАЙ" role="кәріз шебері, Төлеудің немересі" at={wf('028', 'Жомарт') + 6} /></>; } },
  // E07 (2D жақын): Бақай «Хе-хе!» — иығы селкілдейді
  {s: 'E07', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="day" id="e7" camp="aul" mount="alatau"><Bakai x={960} y={1000} s={1.2} yaw={-20} emo="laugh" A={{sh: [[0, 20], [6, 30], [12, 20], [18, 30]], el: 100, hand: 'chest'}} /></Jailau></Camera><Light20 id="le7" t="day" sun={[1500, 300]} /></> },
  // 029 3D: Жомарт солтүстікке бұрылады — камера оның АРҚАСЫНАН, алыста бос көкжиек; жел шөпті жапырады
  {s: '029', r: () => { const k = kk(); const c = cam(k, {ang: [-35, 5], dist: [700, 900], h: [220, 280], cz: 300}); return <Sc id="s29" t="grey" mount="snow" c={c} objs={[...scatter(260, 3200, 29), Shaft3d(-500, 900),
    P3d(Zhomart59, 0, 300, 10, {emo: 'stern', voice: 'ЖОМАРТ', head: look(30, 0, 6), A: {sh: fidget(30)}}), P3d(Bakai, -260, 260, 40, {emo: 'worried', B: {sh: 20, el: 30, hand: 'hold'}, itemB: <g transform="rotate(-170) translate(0,-60)"><Spade s={1.1} /></g>})]} />; } },
  // 030 САБАҚ 3 (3D): камера жоғары көтеріледі — оңтүстікте қала, солтүстікте бос дала
  {s: '030', r: () => { const k = kk(); const c = cam(k, {ang: [180, 215], dist: [900, 1900], h: [250, 700], cz: 400}); return <Sc id="s30" t="gold" mount="snow" c={c} objs={[...scatter(300, 4000, 30), Shaft3d(-500, 600), Shaft3d(100, 1300),
    P3d(Zhomart59, 0, 300, 10, {emo: 'think', head: look(31, 0, 10)}), P3d(Bakai, -260, 260, 40, {emo: 'calm'}), ...aul3(0, -1500, 8, 1600, 30, {smoke: true}), ...herd3(1500, -800, 8, 500, 30), ...life3(0, -900, 8, 900, 30, F())]} />; } },
  // 031 2D: Ташкент базары; ұста соғып жатыр, наубайшы нан жапты; жұрт салыққа наразы — жұдырық көтереді
  {s: '031', r: () => { const k = kk(); const f = F(); const up = sm(k * 2.5 - 0.8); return <><Camera z={[1.0, 1.15]} focus={[960, 640]} focus2={[1060, 620]}><Bazaar id="bz31" forge={1}>
    <Smith x={420} y={960} s={1.0} yaw={30} emo="angry" A={{sh: up > 0.5 ? 150 : osc(40, 130, 20), el: 20, hand: 'fist'}} />
    <Baker x={1500} y={960} s={1.0} yaw={-30} emo="angry" A={{sh: 150 * up, el: 20, hand: 'fist'}} />
    {Array.from({length: 7}).map((_, i) => { const kinds = ['man', 'woman', 'oldman', 'man', 'boy', 'oldwoman', 'man'] as const; return <Folk key={i} i={200 + i} kind={kinds[i]} x={640 + i * 120} y={1000 + (i % 2) * 30} s={0.95} yaw={i % 2 ? -20 : 20} emo={i % 3 ? 'angry' : 'worried'} head={look(200 + i, 0, 14)} A={{sh: i % 2 ? 150 * up : fidget(i), el: 20, hand: 'fist'}} />; })}</Bazaar></Camera></>; } },
  // 032 3D: Ташкент қабырғасы алдында Тәуекел атта, жасағына бұйрық береді; жігіттер бас изейді; камера айналады
  {s: '032', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 20], dist: [1700, 1450], h: [520, 420], cz: 500}); return <Sc id="s32" t="gold" mount="none" c={c} objs={[...scatter(220, 3000, 32), Wall3d(0, 2600, 1.8, {city: 'tashkent', gate: 0.2}), Wall3d(-2600, 2700, 1.8, {city: 'tashkent', seed: 7}),
    R3d(Tauekel, 0, 900, 180, 'stand', TH, {emo: 'stern', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 30], [40, 90], [100, 90], [140, 40]], el: 10, hand: 'point'}}, 1, 'tau32'),
    ...troops3(-750, 350, 6, 260, 32, 20), ...troops3(750, 350, 6, 260, 33, 340), ...life3(-1200, 1500, 6, 400, 32, F())]} />; } },
  // 033 2D: базар қайта тынышталды — наубайшы балаға нан береді, сауда жүріп жатыр; камера алыстайды
  {s: '033', r: () => { const k = kk(); const f = F(); return <><Camera z={[1.35, 1.0]} focus={[1100, 640]}><Bazaar id="bz33" forge={0.5}>
    <Smith x={420} y={960} s={1.0} yaw={30} emo="calm" A={{sh: osc(40, 130, 22), el: 20, hand: 'fist'}} /><Baker x={1300} y={960} s={1.0} yaw={-30} emo="smile" A={{sh: 60, el: 40, hand: 'hold'}} item={<g transform="translate(0,-10)"><Nan s={1} /></g>} />
    <Folk i={230} kind="boy" x={1100} y={980} s={0.9} yaw={30} emo="joy" A={{sh: 60, el: 30, hand: 'open'}} />
    {Array.from({length: 5}).map((_, i) => <Folk key={i} i={240 + i} kind={(['woman', 'man', 'oldman', 'girl', 'man'] as const)[i]} x={((i * 400 + f * (i % 2 ? 2 : -2)) % 2200 + 2200) % 2200 - 140} y={1040} s={1} pose="walk" yaw={i % 2 ? 70 : -70} emo="calm" />)}</Bazaar></Camera></>; } },
  // 034 3D: ауыл; Ербол ыстық нанды сындырып, әкесіне ұсынады; камера айналады
  {s: '034', r: () => { const k = kk(); const half = k > 0.35; const c = cam(k, {ang: [35, -15], dist: [850, 720], h: 230, cz: 300}); return <Sc id="s34" t="gold" mount="blue" c={c} objs={[...scatter(220, 2600, 34), ...aul3(0, 1800, 6, 1500, 34, {smoke: true}), ...life3(0, 1300, 5, 800, 34, F()),
    P3d(Erbol27, -140, 300, 90, {emo: 'joy', voice: 'ЕРБОЛ', A: {sh: half ? 60 : 30, el: 40, hand: 'hold'}, B: {sh: half ? 50 : 30, el: 40, hand: 'hold'}, item: <Nan s={0.9} half={half ? 1 : 0} />}),
    P3d(Zhomart59, 160, 320, 270, {emo: 'smile', head: look(34, 0, 6), A: {sh: fidget(34)}})]} />; } },
  // E08 (2D жақын): Ербол «Ха-ха!»
  {s: 'E08', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="gold" id="e8" camp="aul" mount="alatau"><Erbol27 x={960} y={1000} s={1.2} yaw={20} emo="laugh" A={{sh: 50, el: 40, hand: 'hold'}} item={<Nan s={0.9} half={1} steam={0.6} />} /></Jailau></Camera><Light20 id="le8" t="gold" sun={[1500, 300]} /></> },
  // 035 (2D): Жомарт нанды алып жымияды
  {s: '035', r: () => { const k = kk(); return <><Camera z={[1.55, 1.7]} focus={[880, 560]}><Jailau t="gold" id="j35" camp="aul" mount="alatau"><Erbol27 x={1300} y={1010} s={1.15} yaw={-45} emo="smile" />
    <Zhomart59 x={780} y={1000} s={1.15} yaw={35} emo="smile" voice="ЖОМАРТ" A={{sh: [[0, 20], [30, 50]], el: 50, hand: 'hold'}} item={<Nan s={0.9} half={1} steam={0.4} />} head={look(35, 6, 5)} /></Jailau></Camera><Light20 id="l35" t="gold" sun={[1500, 300]} /></>; } },
  // 036 САБАҚ 4 (2D кең): базар — жауынгерлер нанды сатып алып жатыр, бала жүгіреді
  {s: '036', r: () => { const f = F(); return <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Bazaar id="bz36" forge={0.6}><Baker x={1200} y={960} s={0.95} yaw={-30} emo="smile" A={{sh: 60, el: 40, hand: 'hold'}} item={<Nan s={1} />} />
    <Warrior i={90} x={980} y={990} s={0.95} yaw={40} emo="smile" A={{sh: 60, el: 30, hand: 'open'}} /><Warrior i={91} x={820} y={1000} s={0.95} yaw={30} emo="calm" A={{sh: fidget(91)}} head={look(91, 0, 12)} />
    <Folk i={260} kind="boy" x={(f * 5) % 2200 - 100} y={1050} s={0.9} pose="run" yaw={70} emo="joy" /><Smith x={420} y={960} s={1.0} yaw={30} emo="calm" A={{sh: osc(40, 130, 22), el: 20, hand: 'fist'}} /></Bazaar></Camera></>; } },
  // 037 3D: Тәуекелдің ордасы; елшілер жолға жиналады — түйелер, аттар, күзет; Құлмұхаммед атқа қонуға келеді
  {s: '037', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [50, 10], dist: [1700, 1300], h: [400, 280], cz: 600}); return <Sc id="s37" t="day" mount="snow" c={c} objs={[...scatter(260, 3200, 37), Y3d(0, 1700, 2.6, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 2800, 8, 2000, 37, {smoke: true}), T3d(-450, 1400, 1.3), T3d(450, 1400, 1.3, '#B8302A'),
    ...guards3(-300, 1350, 2, 600, 180, 37), H3d(-200, 600, 90, {gait: 'stand', coat: '#C8A070', head: 10}), H3d(150, 700, 90, {gait: 'stand', coat: '#6A4A2E', blaze: 'star', head: -5}), H3d(500, 760, 90, {gait: 'graze', coat: '#E8E0D0', dapple: true}),
    walk3(Qul, -400, 400, 90, f, 1.6, {emo: 'determined', B: {sh: 30, el: 60, hand: 'hold'}, itemB: <Scroll s={0.6} open={0} />}), ...folk3(0, 1100, 8, 700, 37, 180), ...life3(800, 400, 5, 500, 37, f)]} />; } },
  // 038 3D ІШКІ: орда; Тәуекел саусағын бүгіп санайды (1, 2, 3), Құлмұхаммед тыңдайды; камера айналады
  {s: '038', r: () => { const k = kk(); const t = Math.round(D() / 4); const c = cam(k, {ang: [25, -30], dist: [900, 780], h: 250, cz: 300});
    return <In3 c={c} back={OrdaBack('o38')} objs={[Seat3(0, 600), P3d(Tauekel, 0, 560, 180, {pose: 'sitThrone', emo: 'determined', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 20], [t, 60], [2 * t, 65], [3 * t, 70]], el: [[0, 40], [t, 90], [2 * t, 95], [3 * t, 100]], hand: 'point'}, head: look(38, 0, 6)}),
      P3d(Qul, -160, 160, 30, {emo: 'calm', hinge: 6, B: {sh: 30, el: 60, hand: 'hold'}, itemB: <Scroll s={0.6} open={0} />, head: look(39, 0, 5)}), ...guards3(-500, 500, 2, 0, 135, 38, false, -260), ...guards3(500, 500, 2, 0, 225, 39, false, -260),
      P3d(Erbol42, 380, 160, 300, {emo: 'calm', head: look(40, 0, 8), A: {sh: fidget(40)}})]} />; } },
  // 039 (2D жақын): Құлмұхаммед хатты ұстап сұрайды
  {s: '039', r: () => <><Camera z={[1.6, 1.75]} focus={[960, 560]}><YurtIn20 id="y39" orda lamp={[1450, 480]}><Qul x={960} y={1010} s={1.1} yaw={-30} emo="surprised" voice="ҚҰЛМҰХАММЕД" A={{sh: 50, el: 70, hand: 'hold'}} item={<Scroll s={0.7} open={1} seal={false} />} head={look(41, 0, 5)} /></YurtIn20></Camera>
    <NameTag name="ҚҰЛМҰХАММЕД" role="Тәуекел ханның елшісі" at={6} /></> },
  // 040 3D ІШКІ (төмен, дастарқан деңгейінде): Тәуекел хатқа мөрін басады
  {s: '040', r: () => { const k = kk(); const f = F(); const press = sm((k - 0.55) * 6) * (1 - sm((k - 0.8) * 6)); const c = cam(k, {ang: [-20, 15], dist: [750, 650], h: [300, 340], cz: 300});
    return <In3 c={c} back={OrdaBack('o40')} objs={[Any3d(0, 300, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><Dastarkhan x={0} y={0} w={600} kymyz={0} /><g transform="translate(0,-60) rotate(90)"><Scroll open={1} seal={k > 0.75} /></g></g>),
      P3d(Tauekel, 0, 520, 180, {emo: 'proud', voice: 'ТӘУЕКЕЛ', hinge: 10 + 14 * press, A: {sh: 40 + 20 * press, el: 30, hand: 'hold'}, item: <g transform="translate(0,10)"><Seal s={0.9} /></g>, head: look(42, 0, 5)}),
      P3d(Qul, -340, 280, 60, {pose: 'kneel', emo: 'calm', head: -10}), ...guards3(-480, 700, 2, 960, 180, 42)]} />; } },
  // E09 (2D): Құлмұхаммед «Һм...» — басын изейді
  {s: 'E09', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><YurtIn20 id="e9" orda lamp={[1450, 480]}><Qul x={960} y={1010} s={1.15} yaw={-25} emo="calm" pitch={[[0, 0], [8, 0.15], [16, 0], [24, 0.12]]} A={{sh: 40, el: 90, hand: 'chest'}} /></YurtIn20></Camera></> },
  // 041 3D: Мәскеу елшілері ордаға кіреді — Степанов пен тілмаш алда, артында мылтықшылар; екі жағында қазақ күзеті мен жұрт; камера жанынан ілеседі
  {s: '041', r: () => { const k = kk(); const f = F(); const z = -200 + f * 2; const c = cam(k, {ang: [-70, -40], dist: [1300, 1100], h: 300, cz: z + 300});
    return <><Sc id="s41" t="day" mount="snow" c={c} objs={[...scatter(260, 3200, 41), Y3d(0, 2300, 2.6, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 3200, 8, 2000, 41, {smoke: true}), T3d(-450, 2000, 1.3), T3d(450, 2000, 1.3, '#B8302A'),
      ...guards3(-500, 400, 5, 0, 90, 41, false, 380), ...guards3(500, 400, 5, 0, 270, 43, false, 380), ...folk3(-1000, 1000, 8, 300, 41, 90), ...folk3(1000, 1000, 8, 300, 42, 270),
      walk3(Stepanov, -60, -200, 0, f, 2, {emo: 'proud', head: look(43, 0, 10)}), walk3(Tilmash, 140, -260, 0, f, 2, {emo: 'calm', head: look(44, 0, 10)}),
      ...[0, 1, 2, 3].map((i) => walk3(Russ as any, -200 + (i % 2) * 360, -650 - Math.floor(i / 2) * 260, 0, f, 2, {i: i + 10, emo: 'stern', walkSp: 0.13} as any))]} />
      <NameTag name="ВЕЛЬЯМИН СТЕПАНОВ" role="Мәскеу патшасының елшісі, 1595" at={wf('041', 'Вельямин') - 4} /></>; } },
  // 042 3D ІШКІ: Степанов тағзым етеді; камера оның арқасынан бүйіріне қарай айналады
  {s: '042', r: () => { const k = kk(); const t = D(); const bw = Math.min(sm(F() / 15), 1 - sm((F() - t * 0.3) / (t * 0.1))); const c = cam(k, {ang: [40, 18], dist: [1050, 900], h: 250, cz: 320});
    return <In3 c={c} back={OrdaBack('o42')} objs={[Seat3(0, 640), P3d(Tauekel, 0, 600, 180, {pose: 'sitThrone', emo: 'calm', head: look(45, 0, 5)}), ...guards3(-520, 560, 2, 0, 135, 45, false, -260), ...guards3(520, 560, 2, 0, 225, 46, false, -260),
      P3d(Stepanov, -40, 120, 0, {emo: 'smile', voice: 'СТЕПАНОВ', hinge: 5 + 30 * bw, A: {sh: [[0, 10], [15, 40], [Math.round(t * 0.4), 10], [Math.round(t * 0.6), 45], [Math.round(t * 0.8), 20]], el: 60, hand: 'chest'}, head: look(46, 0, 6)}),
      P3d(Tilmash, 200, 60, 340, {emo: 'calm', hinge: 10, head: look(47, 0, 6)}), ...russ3(-560, 220, 2, 1120, 0, 47)]} />; } },
  // 043 3D ІШКІ (кері ракурс): Тәуекелдің беті — сыпайы, бірақ салқын; алдыңғы қабатта Степанов арқасымен
  {s: '043', r: () => { const k = kk(); const c = cam(k, {ang: [-14, 6], dist: [640, 580], h: 270, cz: 360});
    return <In3 c={c} back={<YurtIn20 id="o43" orda lamp={[1450, 480]} />} objs={[P3d(Tauekel, 0, 620, 180, {pose: 'sitThrone', emo: 'calm', voice: 'ТӘУЕКЕЛ', A: {sh: [[0, 10], [40, 40], [90, 30]], el: 60, hand: 'palmUp'}, head: look(48, 0, 4)}),
      P3d(Stepanov, -240, 150, 10, {emo: 'calm', head: look(49, 0, 6)}), P3d(Tilmash, 260, 90, 340, {emo: 'calm'}), ...guards3(-400, 400, 2, 0, 135, 48, false, -200), ...guards3(400, 400, 2, 0, 225, 49, false, -200)]} />; } },
  // 044 2D: елшілер керуені далаға шығады; камера ілеседі
  {s: '044', r: () => { const k = kk(); return <><Camera z={[1.1, 1.0]} focus={[1100, 640]} focus2={[860, 640]}><Jailau t="gold" id="j44" camp="none" mount="hills"><Caravan20 y={760} x0={1700 - F() * 2.2} dir={-1} s={0.5} n={6} />
    <Caravan20 y={880} x0={2100 - F() * 2.6} dir={-1} s={0.62} n={4} /></Jailau></Camera><Light20 id="l44" t="gold" sun={[300, 300]} /></>; } },
  // 045 3D: ауыл; Ербол мылтықтың атылғанын қолымен көрсетіп әңгімелейді (бум!), Жомарт пен бала Дәулет тыңдайды
  {s: '045', r: () => { const k = kk(); const t = D(); const c = cam(k, {ang: [-30, 25], dist: [950, 800], h: 230, cz: 300}); return <><Sc id="s45" t="gold" mount="blue" c={c} objs={[...scatter(220, 2600, 45), ...aul3(0, 1900, 6, 1600, 45, {smoke: true}), ...life3(0, 1300, 6, 800, 45, F()),
    P3d(Erbol42, -40, 300, 160, {emo: [[0, 'surprised'], [Math.round(t * 0.5), 'joy']], voice: 'ЕРБОЛ', A: {sh: [[0, 40], [20, 90], [Math.round(t * 0.35), 90], [Math.round(t * 0.4), 140], [Math.round(t * 0.6), 60]], el: [[0, 60], [20, 10]], hand: 'point'}, B: {sh: [[0, 40], [20, 80]], el: 40, hand: 'grip'}}),
    P3d(Zhomart74, 240, 420, 250, {emo: 'think', head: look(50, 0, 6), A: {sh: fidget(50)}}), P3d(Daulet, -320, 480, 120, {emo: 'surprised', head: look(51, 0, 10)}, 0.9)]} />
    <NameTag name="ДӘУЛЕТ" role="Ерболдың ұлы, 11 жаста" at={Math.round(D() * 0.55)} align="right" /></>; } },
  // E10 (2D жақын): Ербол «Апырай-ай!»
  {s: 'E10', r: () => <><Camera z={[1.9, 2.0]} focus={[960, 520]}><Jailau t="gold" id="e10" camp="aul" mount="alatau"><Erbol42 x={960} y={1000} s={1.2} yaw={-20} emo="surprised" A={{sh: 120, el: 120, hand: 'open'}} B={{sh: 110, el: 120, hand: 'open'}} /></Jailau></Camera><Light20 id="le10" t="gold" sun={[1500, 300]} /></> },
  // 046 (2D): Жомарт ұлының садағын қолына алып қарайды
  {s: '046', r: () => { const k = kk(); return <><Camera z={[1.5, 1.7]} focus={[900, 560]}><Jailau t="dusk" id="j46" camp="aul" mount="alatau"><Erbol42 x={1320} y={1010} s={1.15} yaw={-45} emo="calm" />
    <Zhomart74 x={780} y={1000} s={1.15} yaw={30} emo="think" voice="ЖОМАРТ" A={{sh: [[0, 30], [40, 60]], el: 60, hand: 'hold'}} item={<g transform="rotate(-30)"><Bow s={0.7} /></g>} head={look(52, 6, 5)} /></Jailau></Camera><Light20 id="l46" t="dusk" sun={[1500, 520]} /></>; } },
  // 047 САБАҚ 5: КАРТА — Мәскеу, Қазақ хандығы, Бұхара: бірнеше жол
  {s: '047', r: () => { const k = kk(); return <><Map20 zoom={[700, 420, 0.9]} zoom2={[760, 460, 1.0]} zk={sm(k)} pins={['moscow', 'turk', 'tashkent', 'bukhara', 'kashgar']} hi={['turk']} khan={1}
    routes={[{pts: [[43.30, 68.27], [51.0, 55.0], [55.75, 37.62]], c: '#2A7AB8', prog: sm(k * 1.5), w: 6}, {pts: [[43.30, 68.27], [39.77, 64.42]], c: '#2A7AB8', prog: sm(k * 1.5 - 0.3), w: 6}, {pts: [[43.30, 68.27], [39.47, 75.99]], c: '#2A7AB8', prog: sm(k * 1.5 - 0.5), w: 6}]} /><Light20 id="l47" t="day" grain={false} vig={0.3} /></>; } },
  // 048 САБАҚ 6 (3D): орыс мылтықшысы атып көрсетеді (түтін), қазақ жігіттері қызыға қарайды; камера айналады
  {s: '048', r: () => { const k = kk(); const f = F(); const fire = (f % 60) / 60; const c = cam(k, {ang: [30, -25], dist: [900, 780], h: 220, cz: 300}); return <Sc id="s48" t="day" mount="snow" c={c} objs={[...scatter(220, 2600, 48), ...aul3(0, 2200, 6, 1600, 48, {smoke: true}),
    P3d(Russ as any, 0, 300, 90, {i: 20, emo: 'stern', A: {sh: 85, el: 5, hand: 'hold'}, B: {sh: 70, el: 30, hand: 'grip'}, item: <g transform="rotate(-90) translate(0,0)"><Musket s={0.9} smoke={fire < 0.4 ? 1 - fire * 2.5 : 0} /></g>} as any),
    P3d(Erbol42, -300, 420, 120, {emo: 'surprised', head: look(53, 0, 8), A: {sh: fidget(53)}}), P3d(Warrior as any, 280, 520, 230, {i: 93, emo: 'surprised', head: look(54, 0, 8)} as any), P3d(Warrior as any, -80, 700, 190, {i: 94, emo: 'think', head: look(55, 0, 8)} as any)]} />; } },
];
