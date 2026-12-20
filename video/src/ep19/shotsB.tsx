// 2. Шайбанидің оралуы (1480–1501) + 3. Жабылған базар (1500-жж.) (021–040, E05–E09)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {F, wf} from './h';
import {Camel2} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {Sepia, Betpaq, Bow} from '../ep15/sets15';
import {Aul} from '../ep16/sets16';
import {TwoPanels} from '../ep17/sets17';
import {Staff, FeltRoll, KarizLine, Troop, Kese} from '../ep18/sets18';
import {Shaybani as ShaybaniY} from '../ep18/cast18';
import {Samarkand, Palace, SauranBazaar, GateNear, Map19, Grade} from './sets19';
import {sm} from './shotsA';
import {Akzhol63, Toleu50, Syrym27, Aisha60, Qasym55, Shaybani50, Kopes, Warrior, Ride, Folk, Y, SC} from './common19';

// Шайбанидің сарайы
const Throne: React.FC<{children?: React.ReactNode; sh?: object; dark?: number}> = ({children, sh = {}, dark}) => <Palace id="pl" dark={dark}>
  <Shaybani50 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} lookAt={1300} emo="proud" A={{sh: 26, el: 40, hand: 'relax'}} B={{sh: 28, el: 40, hand: 'relax'}} {...sh} />
  {children}
</Palace>;
// Сауран қақпасы: керуен кері бұрылады
const Back: React.FC<{children?: React.ReactNode}> = ({children}) => { const f = F(); const t = sm((f - 20) / 50);
  return <GateNear id="gb">
    {[0, 1].map((i) => <Camel2 key={i} x={900 + i * 340 + (t > 0.99 ? (f - 70) * 1.6 : 0)} y={1000 + i * 12} s={0.5} facing={t > 0.5 ? 1 : -1} walk={t > 0.99 ? 1 : 0} load={(['chest', 'felt'] as const)[i]} ph={i * 0.7} c={i % 2 ? '#A87A4E' : '#C0905E'} />)}
    {children}
  </GateNear>; };
// бос базар (1500-жж.)
const Empty: React.FC<{children?: React.ReactNode}> = ({children}) => <SauranBazaar id="be" empty={1} forge={0}>{children}</SauranBazaar>;
// жүн мен тері тиелген арба
const Goods: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  {[[-120, -60, '#E8DCC0'], [0, -70, '#D8C8A8'], [120, -60, '#E8DCC0'], [-60, -150, '#F0E6CE'], [60, -150, '#D8C8A8']].map(([dx, dy, c], i) => <g key={i}><ellipse cx={dx as number} cy={dy as number} rx={70} ry={48} fill={c as string} stroke="#8A7A5A" strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M ${(dx as number) - 40 + k * 30} ${(dy as number) - 20} q 6 10 0 20`} stroke="#B8A888" strokeWidth={3} fill="none" />)}</g>)}
  <path d="M 200 -10 L 200 -150 Q 260 -170 300 -140 L 320 -10 Z" fill="#8A5A30" stroke="#3A2210" strokeWidth={4} /><path d="M 230 -120 q 30 20 60 0" stroke="#5A3A1E" strokeWidth={3} fill="none" />
  <path d="M 340 -10 L 330 -130 Q 390 -150 430 -120 L 450 -10 Z" fill="#A06A3A" stroke="#3A2210" strokeWidth={4} />
</g>;

export const shotsB: ShotDef[] = [
  // 021 [1480–1490] сепия: Шайбани шөлде шағын жасақпен, жеңілді — қайта тұрды
  {s: '021', r: () => <><Sepia id="sp21"><Camera z={[1.05, 1.15]} focus={[960, 560]}><Betpaq t="day" id="bt21" dunes>
    <Ride who={ShaybaniY} x={600 + F() * 1.4} y={950} s={0.5} facing={1} walk={1} name="sh21" horse={{coat: '#3A2A20'}} p={{emo: [[0, 'determined'], [wf('021', 'жеңілді'), 'angry'], [wf('021', 'қайта'), 'proud']]}} />
    <Troop x0={360 + F() * 1.4} y={900} n={6} s={0.5} v={0} c="#3A2A20" flag="#6A1E2A" />
  </Betpaq></Camera></Sepia><Stamp kind="дерек" /></>},
  // 022 КАРТА: Сырдария қалалары қолдан қолға өтеді
  {s: '022', r: () => <><Map19 pins={['sygnak', 'sauran', 'turk', 'otyrar']} hi={['syr']} zoom={[1000, 370, 1.3]} arrows={[[700, 200, 930, 300, '#2A6A4A'], [1200, 650, 1010, 380, '#8A1E2A'], [800, 230, 1120, 430, '#2A6A4A'], [1300, 700, 950, 320, '#8A1E2A']]} />
    <KeyWord text="БІРДЕ ОЛАР, БІРДЕ БІЗ" at={wf('022', 'бірде')} dur={110} y={960} size={60} stagger={0} /><Stamp kind="дерек" /></>},
  // 023 [1500] Самарқанд: Шайбанидің әскері қақпаға кіреді
  {s: '023', r: () => <><Camera z={[1.0, 1.12]} focus={[960, 620]}><Samarkand id="sm23">
    <Troop x0={-100} y={930} n={10} s={0.7} v={2.2} c="#3A2420" flag="#6A1E2A" />
    <Troop x0={-300} y={990} n={8} s={0.85} v={2.6} c="#2A1A16" />
  </Samarkand></Camera><Stamp kind="дерек" src="1500–1501" /><KeyWord text="МӘУЕРЕННАХР" at={wf('023', 'Мәуереннахрдың')} dur={90} y={170} size={78} stagger={0} /><Grade tint="#E8B070" k={0.08} grain={0.05} bars={60} /></>},
  // 024 ШАЙБАНИ тақта мысқылдайды
  {s: '024', r: () => <><Camera z={[1.4, 1.6]} focus={[960, 560]}><Throne sh={{emo: [[0, 'sly'], [wf('024', 'Енді'), 'proud'], [wf('024', 'Дала'), 'greedy']], A: {sh: [[0, 26], [wf('024', 'Енді'), 60], [wf('024', 'Дала'), 100]], el: [[0, 40], [wf('024', 'Дала'), 10]], hand: F() > wf('024', 'Дала') ? 'fist' : 'relax'}}}>
    {[0, 1].map((i) => <Warrior key={i} i={20 + i} x={[560, 1360][i]} y={Y} s={SC} yaw={i ? -20 : 20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />)}
  </Throne></Camera><NameTag name="ШАЙБАНИ" role="≈ 50 жаста, Мәуереннахр билеушісі" at={8} dur={100} c="#5A1E3A" /><Grade tint="#3A1A2A" k={0.1} grain={0.06} /></>},
  // 025 [1500] АҚЖОЛ хабаршыны тыңдайды (ауыл)
  {s: '025', r: () => <><Camera z={[1.2, 1.25]} focus={[800, 620]}><Aul t="day" id="a25" n={4} far={10}>
    <Warrior i={30} x={1250} y={Y} s={SC} yaw={-30} lookAt={600} emo="worried" A={{sh: 50, el: 60, hand: 'palmUp'}} />
    <Akzhol63 x={600} y={Y} s={SC} yaw={30} lookAt={1250} emo={[[0, 'surprised'], [wf('025', 'Енді'), 'think']]} A={{sh: 25, el: 120, hand: 'relax'}} />
  </Aul></Camera><NameTag name="АҚЖОЛ" role="≈ 63 жаста" at={8} dur={80} x={90} y={300} c="#E8A13A" /></>},
  // E05 АҚЖОЛ «Һм-һм...» — басын шайқайды
  {s: 'E05', r: () => <Camera z={[2.1, 2.15]} focus={[600, 520]}><Aul t="day" id="a25" n={4} far={10}>
    <Akzhol63 x={600} y={Y} s={SC} yaw={30} lookAt={1250} head={[[0, -10], [8, 10], [16, -10], [24, 6], [30, 0]]} emo={{sm: 0.2, bi: 0.4, lid: 0.7}} A={{sh: 25, el: 120, hand: 'relax'}} />
  </Aul></Camera>},
  // 026 ТӨЛЕУ таяғына сүйеніп
  {s: '026', r: () => <><Camera z={[1.45, 1.5]} focus={[1000, 600]}><Aul t="day" id="a25" n={4} far={10}>
    <Toleu50 x={1050} y={Y} s={SC} yaw={-25} lookAt={600} emo={[[0, 'worried'], [wf('026', 'Ол'), 'sad']]} A={{sh: 35, el: 45, hand: 'grip'}} item={<g transform="translate(0,-40)"><Staff /></g>} />
    <Akzhol63 x={600} y={Y} s={SC} yaw={30} lookAt={1050} emo="think" />
  </Aul></Camera><NameTag name="ТӨЛЕУ" role="≈ 50 жаста" at={8} dur={70} x={1830} y={300} c="#3A6A5A" align="right" /></>},
  // 027 СЫРЫМ садағын тартып көреді
  {s: '027', r: () => { const d = sm((F() - 10) / 40); return <><Camera z={[1.45, 1.5]} focus={[1240, 600]}><Aul t="day" id="a25" n={4} far={10}>
    <Akzhol63 x={600} y={Y} s={SC} yaw={30} lookAt={1300} emo="calm" />
    <Syrym27 x={1300} y={Y} s={SC} yaw={-60} lookAt={500} emo={[[0, 'determined'], [wf('027', 'отырмаймыз'), 'stern']]} A={{sh: 90, el: 0, hand: 'hold'}} B={{sh: 90, el: 40 + d * 100, hand: 'pinch'}} item={<g transform="translate(6,0)"><Bow r={180} draw={d} /></g>} />
  </Aul></Camera><NameTag name="СЫРЫМ" role="Ақжолдың ұлы, ≈ 27 жаста" at={8} dur={90} x={1830} y={300} c="#2E4A6A" align="right" /></>; }},
  // 028 3-сабақ: сепия — Шайбанидің әскері жаттығады
  {s: '028', r: () => <><Sepia id="sp28"><Camera z={[1.0, 1.08]} focus={[960, 560]}><Betpaq t="day" id="bt28">
    {[0, 1, 2, 3, 4].map((i) => { const a = F() * 0.012 + i * 1.25; return <Ride key={i} who={(p) => <Warrior i={i + 40} {...p} />} x={960 + Math.cos(a) * 560} y={880 + Math.sin(a) * 90} s={0.3 + Math.sin(a) * 0.04} facing={-Math.sin(a) > 0 ? 1 : -1} walk={2.6} name={'tr' + i} horse={{coat: '#3A2A20', phase: i * 9}} p={{emo: 'determined'}} />; })}
    <g transform="translate(960,860)"><circle r={60} fill="#E8DCC0" stroke="#3A2A1A" strokeWidth={6} /><circle r={36} fill="none" stroke="#B82A2A" strokeWidth={8} /><circle r={12} fill="#B82A2A" /><path d="M 0 60 L -30 150 M 0 60 L 30 150" stroke="#5A3A1E" strokeWidth={8} /></g>
  </Betpaq></Camera></Sepia></>},
  // 029 [1500-жж.] КАРТА: Бұхара → дала саудасына тыйым
  {s: '029', r: () => <><Map19 pins={['bukhara', 'samar', 'sauran', 'turk', 'sygnak']} hi={['mav']} zoom={[960, 540, 1.12]} ban={sm((F() - wf('029', 'тыйым')) / 20)} />
    <Stamp kind="дерек" src="Ибн Рузбихан, «Михман-наме-йи Бұхара»" at={wf('029', 'Тарихшы')} /></>},
  // 030 ШАЙБАНИ жарлыққа мөр басады
  {s: '030', r: () => { const st = wf('030', 'Сонда'); const k = sm((F() - st + 10) / 10); return <><Camera z={[1.5, 1.55]} focus={[960, 600]}><Throne sh={{emo: [[0, 'stern'], [st, 'sly']], pitch: 0.2, A: {sh: 70 + k * 10, el: 60 - k * 30, hand: 'fist'}, B: {sh: 60, el: 70, hand: 'open'}}}>
    <g transform="translate(960,760)"><rect x={-120} y={-60} width={240} height={110} rx={6} fill="#F0E2C0" stroke="#A8865A" strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -100 ${-40 + i * 18} l 180 0`} stroke="#3A2A1E" strokeWidth={3} strokeDasharray="12 4 6 4" />)}
      {F() > st && <circle cx={60} cy={30} r={20} fill="#B82A2A" opacity={0.9} />}</g>
  </Throne></Camera><Grade tint="#3A1A2A" k={0.12} grain={0.06} /></>; }},
  // E06 ШАЙБАНИ «Ха-ха-ха!» — басын шалқайтып күледі
  {s: 'E06', r: () => <><Camera z={[2.2, 2.25]} focus={[960, 470]}><Throne sh={{emo: 'laugh', pitch: -0.2, A: {sh: 40, el: 60, hand: 'open'}}} dark={0.15} /></Camera><Grade tint="#3A1A2A" k={0.15} grain={0.07} bars={60} /></>},
  // 031 КӨПЕС түйесін кері бұрады
  {s: '031', r: () => <><Camera z={[1.15, 1.2]} focus={[900, 640]}><Back>
    <Kopes x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'sad'], [wf('031', 'Жарлық'), 'ashamed']]} A={{sh: [[0, 20], [wf('031', 'Кешіріңдер'), 60]], el: 120, hand: 'chest'}} />
    <Toleu50 x={1500} y={Y} s={SC} yaw={-30} lookAt={700} emo={[[0, 'surprised'], [wf('031', 'темір'), 'worried']]} />
  </Back></Camera><NameTag name="БҰХАРА КӨПЕСІ" at={8} dur={80} c="#8A4A6A" /></>},
  // 032 ТӨЛЕУ бос кесесін ұстап қарап қалады
  {s: '032', r: () => <Camera z={[1.6, 1.65]} focus={[1400, 580]}><Back>
    <Toleu50 x={1450} y={Y} s={SC} yaw={-30} lookAt={1000} emo={[[0, 'shock'], [wf('032', 'Шайсыз'), 'pleading']]} A={{sh: 60, el: 70, hand: 'hold'}} item={<Kese s={1.1} />} />
  </Back></Camera>},
  // E07 ТӨЛЕУ «Ойбай-ау...» — басын ұстайды
  {s: 'E07', r: () => <Camera z={[2.2, 2.25]} focus={[1450, 500]}><Back>
    <Toleu50 x={1450} y={Y} s={SC} yaw={-20} lookAt={1000} emo="sad" A={{sh: 160, el: 120, hand: 'open'}} B={{sh: 150, el: 120, hand: 'open'}} />
  </Back></Camera>},
  // 033 АЙША бос базарда; ұстаның көрігі сөнген
  {s: '033', r: () => <><Camera z={[1.2, 1.25]} focus={[860, 640]}><Empty>
    <Aisha60 x={900} y={Y} s={SC} yaw={30} lookAt={1400} emo={[[0, 'worried'], [wf('033', 'Шеберхана'), 'sad']]} A={{sh: [[0, 20], [wf('033', 'Шеберхана'), 70]], el: 20, hand: 'palmUp'}} />
    <Akzhol63 x={1400} y={Y} s={SC} yaw={-30} lookAt={900} emo="worried" />
  </Empty></Camera><NameTag name="АЙША" role="Ақжолдың жұбайы, ≈ 60 жаста" at={8} dur={90} c="#2A6A7A" /></>},
  // 034 СЫРЫМ ашуланады, қамшысын қысады
  {s: '034', r: () => <Camera z={[1.55, 1.6]} focus={[1150, 600]}><Empty>
    <Akzhol63 x={700} y={Y} s={SC} yaw={30} lookAt={1200} emo="worried" />
    <Syrym27 x={1200} y={Y} s={SC} yaw={-30} lookAt={700} emo={[[0, 'angry'], [wf('034', 'Олар'), 'rage']]} A={{sh: [[0, 30], [wf('034', 'мал'), 100]], el: [[0, 60], [wf('034', 'мал'), 30]], hand: 'fist'}} B={{sh: 20, el: 40, hand: 'fist'}} />
  </Empty></Camera>},
  // E08 СЫРЫМ «Ух!» — ашумен дем шығарады
  {s: 'E08', r: () => <Camera z={[2.3, 2.35]} focus={[1200, 500]}><Empty>
    <Syrym27 x={1200} y={Y} s={SC} yaw={-30} lookAt={700} pitch={[[0, -0.1], [10, 0.1]]} emo="angry" A={{sh: 20, el: 60, hand: 'fist'}} />
  </Empty></Camera>},
  // 035 ҚАСЫМ базарға келіп, Сырымға сөйлейді
  {s: '035', r: () => <><Camera z={[1.2, 1.3]} focus={[960, 600]}><Empty>
    <Qasym55 x={760} y={Y} s={SC} yaw={30} lookAt={1250} emo={[[0, 'calm'], [wf('035', 'Бірнеше'), 'determined']]} A={{sh: [[0, 30], [wf('035', 'Бір есік'), 80], [wf('035', 'Бірнеше'), 110]], el: 20, hand: F() > wf('035', 'Бірнеше') ? 'point' : 'open'}} />
    <Syrym27 x={1250} y={Y} s={SC} yaw={-30} lookAt={760} pitch={0.1} emo={[[0, 'angry'], [wf('035', 'тарылады'), 'ashamed']]} />
  </Empty></Camera><NameTag name="ҚАСЫМ СҰЛТАН" role="енді ≈ 55 жаста" at={8} dur={80} c="#4A6A2A" /></>},
  // 036 ҚАСЫМ жүн мен теріні нұсқайды
  {s: '036', r: () => <Camera z={[1.15, 1.2]} focus={[1000, 640]}><Empty>
    <Goods x={1200} y={1010} />
    <Qasym55 x={760} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'think'], [wf('036', 'Өз'), 'smile']]} A={{sh: [[0, 30], [wf('036', 'Жүнді'), 100]], el: 10, hand: 'point'}} />
    <Syrym27 x={560} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'surprised'], [wf('036', 'теріні'), 'smile']]} />
  </Empty></Camera>},
  // 037 АЙША қыздармен киіз басады, ою қияды
  {s: '037', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 680]}><Aul t="day" id="a37" n={4} far={10}>
    <FeltRoll x={960} y={980} s={1.2} roll={F() * 0.12} />
    <Aisha60 x={620} y={Y} s={SC} pose="kneel" yaw={30} lookAt={960} pitch={0.2} emo={[[0, 'determined'], [wf('037', 'Жақсы'), 'smile']]} A={{sh: 70, el: 30, hand: 'open'}} B={{sh: 60, el: 40, hand: 'open'}} />
    {[0, 1, 2].map((i) => <Folk key={i} i={70 + i} kind={i === 2 ? 'girl' : 'woman'} x={1180 + i * 190} y={Y - i * 10} s={SC * (i === 2 ? 0.85 : 0.98)} pose="kneel" yaw={-30} lookAt={960} pitch={0.25} emo={i === 1 ? 'smile' : 'calm'} A={{sh: [[0, 60], [20, 80], [40, 60], [60, 80]], el: 30, hand: 'open'}} phase={i * 7} />)}
  </Aul></Camera></>},
  // 038 ТӨЛЕУ кәріз құдығының басында, шәкірттерімен
  {s: '038', r: () => <Camera z={[1.25, 1.3]} focus={[760, 640]}><KarizLine id="k38" winch={1}>
    <Toleu50 x={640} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'proud'], [wf('038', 'жемісін'), 'joy']]} A={{sh: [[0, 40], [wf('038', 'Бақ'), 130]], el: 30, hand: 'open'}} />
    <Folk i={81} kind="boy" x={900} y={Y - 20} s={SC * 0.88} yaw={-20} lookAt={640} emo="surprised" />
    <Aisha60 x={1450} y={Y} s={SC} yaw={-30} lookAt={640} emo="smile" />
  </KarizLine></Camera>},
  // E09 АЙША «Хи-хи...» — қолымен аузын жауып күледі
  {s: 'E09', r: () => <Camera z={[2.2, 2.25]} focus={[1450, 500]}><KarizLine id="k38" winch={1}>
    <Aisha60 x={1450} y={Y} s={SC} yaw={-30} lookAt={640} emo="laugh" A={{sh: 40, el: 140, hand: 'open'}} />
  </KarizLine></Camera>},
  // 039 екі бос базар: Сауран мен Бұхара
  {s: '039', r: () => <TwoPanels la="САУРАН" ra="БҰХАРА"
    left={<SauranBazaar id="tl" empty={1} forge={0}><Akzhol63 x={960} y={Y} s={SC} yaw={0} emo="sad" /></SauranBazaar>}
    right={<SauranBazaar id="tr" empty={1}><Kopes x={960} y={Y} s={SC} yaw={0} emo="worried" A={{sh: 30, el: 60, hand: 'palmUp'}} B={{sh: 30, el: 60, hand: 'palmUp'}} /></SauranBazaar>} />},
  // 040 4-сабақ: көп кәсіп — ұста, киізші, саудагер
  {s: '040', r: () => { const hit = Math.abs(Math.sin(F() * 0.2)); return <><Camera z={[1.0, 1.08]} focus={[960, 600]}><SauranBazaar id="b40" empty={0.45} forge={1}>
    <Folk i={90} kind="man" x={520} y={Y} s={SC} yaw={30} lookAt={260} pitch={0.25} emo="determined" A={{sh: 60 + hit * 80, el: 40, hand: 'hold'}} item={<g><path d="M 0 0 L 0 -90" stroke="#5A3A1E" strokeWidth={7} /><rect x={-22} y={-110} width={44} height={26} rx={4} fill="#4A4A50" /></g>} />
    <FeltRoll x={1020} y={990} s={0.9} roll={F() * 0.12} />
    <Aisha60 x={1240} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={1020} pitch={0.25} emo="calm" A={{sh: 70, el: 30, hand: 'open'}} />
    <Toleu50 x={1600} y={Y} s={SC} yaw={-30} lookAt={1240} emo="smile" A={{sh: 60, el: 70, hand: 'hold'}} item={<Kese s={1} full />} />
  </SauranBazaar></Camera><Grade tint="#E0B070" k={0.06} grain={0.05} /></>; }},
];
