// 10. Есім ханның ескі жолы + 11. Ханның қазасы және аманат (1628): 056–071, E16–E18.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Esim60, Erbol72, Daulet43, Saule67, Aqan, Zhangir, Warrior, Bi, Elder, Folk,
  cam, P3d, R3d, H3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, look, fidget, guards3, folk3, army3,
  YurtIn20, Jailau, Dagger, Scroll, Lamp,
  osc, walk3, life3, In3, Turkestan, Yasawi3d, Carpet3d, EsimTomb} from './common24';
import {STAFF} from '../ep22/shotsA';
import {EH, BH, ORDA, biRing} from './shotsA';

const kk = () => F() / D();
// ескі қағаз: үстіңгі жазу ауысады (Қасымның қасқа жолы → Есімнің ескі жолы), жолдар жазылып шығады
const Code: React.FC<{k: number}> = ({k}) => { const a = sm(k * 3), b = sm((k - 0.45) * 3);
  return <g transform="translate(960,560)"><rect x={-560} y={-380} width={1120} height={760} rx={20} fill="#EADBB6" stroke="#6A4A2A" strokeWidth={6} />
    <ellipse cx={0} cy={-380} rx={600} ry={34} fill="#D8C494" stroke="#6A4A2A" strokeWidth={5} /><ellipse cx={0} cy={380} rx={600} ry={34} fill="#D8C494" stroke="#6A4A2A" strokeWidth={5} />
    <text x={0} y={-250} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={64} fill="#3A2414" opacity={a * (1 - b)}>ҚАСЫМ ХАННЫҢ ҚАСҚА ЖОЛЫ</text>
    <text x={0} y={-250} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={64} fill="#7A1E24" opacity={b}>ЕСІМ ХАННЫҢ ЕСКІ ЖОЛЫ</text>
    {['хан', 'билер', 'батырлар'].map((t, i) => <text key={t} x={-420 + i * 420} y={-150} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={44} fill="#5A3A1E" opacity={sm((k - 0.55 - i * 0.08) * 6)}>{t}</text>)}
    {Array.from({length: 7}).map((_, i) => { const L = sm(k * 2.2 - i * 0.2); return <path key={i} d={`M -460 ${-60 + i * 56} L ${-460 + 920 * L} ${-60 + i * 56}`} stroke="#3A2414" strokeWidth={5} strokeDasharray="22 10" opacity={0.7} />; })}</g>; };
// екі дауласушы мен би (3D)
const Dispute = (f: number, seed: number) => [P3d(((p: any) => <Bi i={seed} {...p} />) as any, 0, 600, 180, {pose: 'sitX', emo: 'stern', head: look(seed, 0, 10), A: {sh: [[0, 10], [60, 60], [120, 70]], el: [[0, 40], [60, 10]], hand: f < 60 ? 'open' : 'point'}} as any),
  P3d(((p: any) => <Folk i={seed + 1} kind="man" {...p} />) as any, -220, 260, 30, {emo: f < 70 ? 'angry' : 'calm', A: {sh: f < 70 ? osc(20, 70, 20) : [[0, 20], [100, 20], [130, 50]], el: 30, hand: 'open'}} as any),
  P3d(((p: any) => <Folk i={seed + 2} kind="oldman" {...p} />) as any, 220, 260, 330, {emo: f < 70 ? 'angry' : 'smile', A: {sh: f < 70 ? osc(70, 20, 24) : [[0, 20], [100, 20], [130, 50]], el: 30, hand: 'open'}} as any)];

export const shotsD: ShotDef[] = [
  // 056 3D ІШКІ: билер шеңбер жасап отыр, ортада Есім; камера төбеден айналады
  {s: '056', r: () => { const k = kk(); const c = cam(k, {ang: [-60, 30], dist: [1300, 1100], h: [600, 440], cz: 400});
    return <In3 c={c} back={ORDA('y56')} par={0.3} objs={[Carpet3d(0, 400, 620), P3d(Esim60, 0, 400, 180, {emo: 'calm', head: look(56, 0, 16), A: {sh: fidget(56)}}), ...biRing(0, 400, 10, 540, 110)]} />; } },
  // 057 2D: ескі қағаз — «Қасым ханның қасқа жолы» → «Есім ханның ескі жолы»
  {s: '057', r: () => { const k = kk(); return <><rect width={1920} height={1080} fill="#2A1E14" /><Camera z={[1.0, 1.12]} focus={[960, 560]}><Code k={k} /></Camera><Light20 id="l57" t="dusk" grain={false} vig={0.6} /></>; } },
  // 058 3D ІШКІ: Есім билерге сөйлейді — бір-біріне нұсқап, жер/жесір/құн дауын санайды
  {s: '058', r: () => { const k = kk(); const c = cam(k, {ang: [10, -25], dist: [900, 780], h: 280, cz: 350});
    return <In3 c={c} back={ORDA('y58')} par={0.35} objs={[Carpet3d(0, 400, 620), P3d(Esim60, 0, 560, 180, {emo: 'stern', voice: 'ЕСІМ', head: look(58, 0, 18), A: {sh: [[0, 30], [40, 70], [80, 40], [120, 75], [170, 50]], el: [[0, 30], [80, 60], [160, 20]], hand: F() < 120 ? 'point' : 'palmUp'}}),
      ...biRing(0, 400, 10, 540, 120, 0)]} />; } },
  // 059 2D: Ербол би шеңберде отырып сөйлейді; екі жағындағы билер басын изейді; камера баяу жақындайды
  {s: '059', r: () => { const k = kk(); return <><Camera z={[1.3, 1.5]} focus={[960, 700]}><YurtIn20 id="y59" orda lamp={[1450, 480]}>
    {[[420, 40], [700, 25], [1220, -25], [1500, -40]].map(([x, y], i) => <Bi key={i} i={130 + i} x={x} y={1010} s={1.0} pose="sitX" yaw={y} emo="calm" pitch={osc(0, 0.08, 40 + i * 6)} head={look(130 + i, 0, 6)} />)}
    <Erbol72 x={960} y={1015} s={1.1} pose="sitX" yaw={-5} emo="calm" voice="ЕРБОЛ" head={look(59, 0, 8)} A={{sh: [[0, 20], [40, 60], [100, 40]], el: 40, hand: 'palmUp'}} /></YurtIn20></Camera></>; } },
  // 060 3D ІШКІ: билер қол көтеріп, келісім береді
  {s: '060', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [1200, 1050], h: 400, cz: 400}); const up = sm((k - 0.35) * 4);
    return <In3 c={c} back={ORDA('y60')} par={0.3} objs={[Carpet3d(0, 400, 620), P3d(Esim60, 0, 400, 180, {emo: 'smile', head: look(61, 0, 18)}),
      ...Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2 + 0.3; return P3d(((p: any) => <Bi i={140 + i} {...p} />) as any, Math.sin(a) * 540, 400 + Math.cos(a) * 430, (a * 180) / Math.PI + 180, {pose: 'sitX', emo: up > 0.5 ? 'smile' : 'calm', A: {sh: 20 + 130 * sm(up * 1.6 - (i % 4) * 0.15), el: 20, hand: 'open'}, head: look(140 + i, 0, 10)} as any, 0.95); })]} />; } },
  // 061 САБАҚ 8 (3D): ауылда би дау шешеді — екі адам дауласады, би шешім айтады, екеуі татуласады
  {s: '061', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-30, 30], dist: [1000, 850], h: 280, cz: 400});
    return <Sc id="s61" t="gold" mount="blue" c={c} objs={[...scatter(240, 3000, 61), ...aul3(0, 2200, 6, 1600, 61, {smoke: true}), Carpet3d(0, 600, 260, '#2A4A6A'), ...Dispute(f, 61), ...folk3(0, 1100, 8, 500, 61, 180)]} />; } },
  // 062 САБАҚ 9 (3D): қарт Ербол Ақан мен жастарға ескі қағазды көрсетеді — үйретеді
  {s: '062', r: () => { const k = kk(); const c = cam(k, {ang: [30, -20], dist: [900, 780], h: 300, cz: 300});
    return <Sc id="s62" t="dusk" mount="blue" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(240, 3000, 62), Y3d(0, 1100, 1.6, {smoke: true}), ...aul3(0, 2400, 6, 1600, 62),
      P3d(Erbol72, 0, 400, 180, {pose: 'sitX', emo: 'warm', A: {sh: 40, el: 60, hand: 'hold'}, item: <Scroll s={0.6} open={1} seal={false} />, head: look(62, 0, 10)}),
      P3d(Aqan, -260, 160, 40, {pose: 'sitX', emo: 'think', head: look(63, 0, 6)}), ...[0, 1].map((i) => P3d(((p: any) => <Folk i={620 + i} kind="boy" {...p} />) as any, 160 + i * 200, 140 + i * 40, 330, {pose: 'sitX', emo: 'calm', head: look(64 + i, 0, 8)} as any))]} />; } },
  // 063 1628 2D: кешкі Түркістан; жұрт кесене алдында басын иеді
  {s: '063', r: () => { const k = kk(); return <><Camera z={[1.0, 1.25]} focus={[960, 560]} focus2={[1040, 520]}><Turkestan id="tk63" t="dusk">
    {Array.from({length: 12}).map((_, i) => { const kd = (['man', 'oldman', 'woman', 'boy', 'oldwoman', 'man'] as const)[i % 6]; return <Folk key={i} i={630 + i} kind={kd} x={260 + i * 125} y={1000 + (i % 2) * 26} s={0.78} yaw={i % 2 ? 160 : -160 + 0} emo="sad" pitch={0.14} />; })}</Turkestan></Camera>
    <Light20 id="l63" t="dusk" sun={[1550, 500]} vig={0.5} /></>; } },
  // 064 3D: жас Жәңгір сұлтан атта; алыста таулар; камера айналады
  {s: '064', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [60, 38], dist: [1300, 1050], h: [300, 340], cz: 300 - f * 1.4});
    return <><Sc id="s64" t="gold" mount="snow" sun={[1450, 430]} rays={0.5} c={c} objs={[...scatter(260, 3000, 64), R3d(Zhangir, 0, 300 - f * 2.4, 180, 'walk', {coat: '#5A3A22', mane: '#1A100A', blaze: 'star', socks: 2}, {emo: 'determined', head: look(64, 0, 10)}, 1, 'zh64'),
      T3d(-240, 600 - f * 2.4, 1.2, '#2A7AB8', 650), ...army3({X: 0, Z: 1300, rows: 3, cols: 7, dx: 300, dz: 400, hd: 180, gait: 1, vz: -2.4, f, flagEvery: 9, seed: 64})]} />
      <NameTag name="ЖӘҢГІР СҰЛТАН" role="Есімнің ұлы, кейін — Салқам Жәңгір хан" at={wf('064', 'Жәңгір') - 6} /></>; } },
  // 065 3D кешкі ауыл: қарт Ербол атасының қанжарын Дәулетке ұсынады
  {s: '065', r: () => { const k = kk(); const give = sm(k * 2.2 - 0.6); const c = cam(k, {ang: [30, -15], dist: [850, 750], h: 240, cz: 320});
    return <Sc id="s65" t="dusk" mount="blue" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(240, 3000, 65), Y3d(0, 1100, 1.6, {smoke: true}), ...aul3(0, 2400, 6, 1600, 65, {smoke: true}), Hearth3d(-500, 700, 1, true),
      P3d(Erbol72, -170, 320, 70, {emo: 'warm', voice: 'ЕРБОЛ', A: {sh: 30 + 50 * give, el: 30, hand: 'hold'}, item: give < 0.95 ? <g transform="rotate(-90)"><Dagger s={1.2} /></g> : undefined, head: look(65, 0, 6)}),
      P3d(Daulet43, 190, 330, 290, {emo: 'calm', hinge: 6, A: {sh: 20 + 50 * give, el: 30, hand: give > 0.9 ? 'hold' : 'open'}, item: give >= 0.95 ? <g transform="rotate(90)"><Dagger s={1.2} /></g> : undefined, head: look(66, 0, 6)}),
      P3d(Aqan, 40, 700, 200, {emo: 'think', head: look(67, 0, 8)}), P3d(Saule67, -400, 700, 160, {emo: 'warm', head: look(68, 0, 8), A: {sh: 30, el: 110, hand: 'chest'}})]} />; } },
  // E16 (2D жақын): Ербол «Һм...» — тебіреніп басын изейді
  {s: 'E16', r: () => <><Camera z={[1.95, 2.05]} focus={[960, 500]}><Jailau t="dusk" id="e16" camp="aul" mount="alatau"><Erbol72 x={960} y={1000} s={1.15} yaw={20} emo="warm" pitch={[[0, 0], [12, 0.1], [26, 0.02]]} A={{sh: 20, el: 100, hand: 'chest'}} /></Jailau></Camera><Light20 id="le16" t="dusk" sun={[1550, 520]} /></> },
  // 066 2D: Дәулет қанжарды екі қолымен алып, маңдайына тигізеді
  {s: '066', r: () => { const k = kk(); const g = sm(k * 2); return <><Camera z={[1.5, 1.7]} focus={[960, 520]}><Jailau t="dusk" id="j66" camp="aul" mount="alatau">
    <Daulet43 x={960} y={1000} s={1.15} yaw={-10} emo="warm" voice="ДӘУЛЕТ" pitch={0.1 * g} A={{sh: 40 + 70 * g, el: 60 + 70 * g, hand: 'hold'}} B={{sh: 40 + 70 * g, el: 60 + 70 * g, hand: 'open'}} item={<g transform="rotate(0)"><Dagger s={1.2} /></g>} /></Jailau></Camera><Light20 id="l66" t="dusk" sun={[1550, 520]} /></>; } },
  // E17 (2D жақын): Дәулет «Ох...» — көзіне жас алады
  {s: 'E17', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 500]}><Jailau t="dusk" id="e17" camp="aul" mount="alatau"><Daulet43 x={960} y={1000} s={1.15} yaw={15} emo="sad" pitch={0.06} A={{sh: 30, el: 100, hand: 'hold'}} item={<Dagger s={1.1} />} /></Jailau></Camera><Light20 id="le17" t="dusk" sun={[1550, 520]} /></> },
  // 067 3D: Ақан атасының қасына отырады, сұрайды
  {s: '067', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 20], dist: [800, 700], h: 240, cz: 300});
    return <Sc id="s67" t="dusk" mount="blue" sun={[1500, 470]} rays={0.4} c={c} objs={[...scatter(240, 3000, 67), Y3d(0, 1000, 1.6, {smoke: true}), Hearth3d(0, 120, 1, true),
      P3d(Erbol72, -170, 330, 80, {pose: 'sitX', emo: 'warm', head: look(69, 10, 6), A: {sh: fidget(69)}}), P3d(Aqan, 170, 340, 280, {pose: k < 0.2 ? 'stand' : 'sitX', emo: 'think', voice: 'АҚАН', head: [[0, 0], [30, -10]], A: {sh: [[0, 20], [30, 40]], el: 60, hand: 'palmUp'}})]} />; } },
  // 068 2D: Ербол немересінің басынан сипайды
  {s: '068', r: () => { const k = kk(); return <><Camera z={[1.55, 1.7]} focus={[900, 660]}><Jailau t="dusk" id="j68" camp="aul" mount="alatau">
    <Erbol72 x={740} y={1000} s={1.1} pose="sitX" yaw={35} emo="warm" voice="ЕРБОЛ" A={{sh: [[0, 30], [40, 95], [D(), 95]], el: osc(0, 20, 30), hand: 'open'}} head={look(70, 6, 5)} />
    <Aqan x={990} y={1005} s={1.0} pose="sitX" yaw={-35} emo="smile" pitch={0.06} /></Jailau></Camera><Light20 id="l68" t="dusk" sun={[1550, 520]} /></>; } },
  // E18 (2D жақын): Ақан «Хи-хи!»
  {s: 'E18', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 780]}><Jailau t="dusk" id="e18" camp="aul" mount="alatau"><Aqan x={960} y={1005} s={1.1} pose="sitX" yaw={-15} emo="laugh" A={{sh: 30, el: 110, hand: 'chest'}} /></Jailau></Camera><Light20 id="le18" t="dusk" sun={[1550, 520]} /></> },
  // 069 САБАҚ 10 (3D): үш ұрпақ ауыл шетінде тұр; камера жоғары көтеріліп, кең даланы, Түркістан жақты көрсетеді
  {s: '069', r: () => { const k = kk(); const f = F(); const c = cam(k, {ang: [-15, 15], dist: [900, 2000], h: [220, 700], cz: 200});
    return <Sc id="s69" t="dusk" mount="snow" sun={[1300, 460]} rays={0.6} c={c} objs={[...scatter(260, 3200, 69), ...aul3(0, 1600, 7, 1500, 69, {smoke: true}), ...herd3(-1600, 1200, 8, 500, 69),
      P3d(Erbol72, -200, 200, 180, {emo: 'warm', ...STAFF, head: look(71, 0, 8)} as any), P3d(Daulet43, 0, 220, 180, {emo: 'calm', head: look(72, 0, 8)}), P3d(Aqan, 180, 200, 180, {emo: 'smile', head: look(73, 0, 8)}), ...life3(0, 900, 6, 800, 69, f)]} />; } },
  // 070 ПІКІРГЕ ЖАЗ (3D түн): ауылдың оттары; камера баяу айналады
  {s: '070', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 40], dist: [1100, 950], h: 320, cz: 300});
    return <Sc id="s70" t="night" g="night" mount="snow" sun={false} c={c} objs={[...scatter(200, 3000, 70, 'night'), Hearth3d(0, 300, 1, true), Y3d(0, 1200, 2.2, {smoke: true}), ...aul3(0, 2400, 6, 1700, 70, {smoke: true}),
      P3d(Daulet43, -300, 360, 60, {pose: 'sitX', emo: 'calm', head: look(74, 0, 8)}), P3d(Aqan, 300, 380, 300, {pose: 'sitX', emo: 'smile', head: look(75, 0, 8)}), P3d(Erbol72, 0, 650, 180, {pose: 'sitX', emo: 'warm', head: look(76, 0, 8), A: {sh: osc(20, 50, 50), el: 40, hand: 'open'}})]} />; } },
  // 071 ЖАЗЫЛ: кешкі Түркістан, кесене
  {s: '071', r: () => { const k = kk(); return <><Camera z={[1.0, 1.15]} focus={[1040, 520]}><Turkestan id="tk71" t="night" /></Camera><Light20 id="l71" t="night" vig={0.5} /></>; } },
];
