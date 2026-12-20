// 0. Ілмек: Қылышсыз соғыс + 1. Екі сұлтан (1480-жж.) (001–020, E01–E04)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13} from '../lib/p2/scenery13';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Campfire, Camel2} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {Sepia, Lantern} from '../ep15/sets15';
import {Land, AyazIn} from '../ep13/sets';
import {SauranBazaar, GateNear, Grade, Banner} from './sets19';
import {Akzhol43, Toleu30, Bekbolat37, Ana68, Syrym7, Qasym35, Buryndyq40, Kopes, Warrior, Ride, Folk, Y, SC} from './common19';

export const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
// 1480-жж. Сауран қақпасы: Бұхара керуені кіреді
const Caravan: React.FC<{k?: number; dir?: 1 | -1; children?: React.ReactNode; stop?: boolean}> = ({k = 1, dir = 1, children, stop}) => { const f = F(); const v = stop ? 0 : 1.6 * dir;
  return <GateNear id="gn4">
    {[0, 1, 2].map((i) => <Camel2 key={i} x={(dir > 0 ? -200 : 1200) + f * v - i * 330 * dir} y={1000 + (i % 2) * 14} s={0.5} facing={dir} walk={stop ? 0 : 1} load={(['chest', 'felt', 'chest'] as const)[i]} ph={i * 0.7} c={i % 2 ? '#A87A4E' : '#C0905E'} />)}
    {children}
  </GateNear>; };
// хан ордасы: Бұрындық тақта, Қасым алдында
const Orda: React.FC<{children?: React.ReactNode; bur?: object}> = ({children, bur = {}}) => <Orda13 light={0.75}>
  <Buryndyq40 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} lookAt={1300} emo="proud" A={{sh: 26, el: 40, hand: 'relax'}} B={{sh: 28, el: 40, hand: 'relax'}} {...bur} />
  {children}
</Orda13>;
// жазғы дала: жасақ от басында
const Camp: React.FC<{id?: string; children?: React.ReactNode; t?: 'day' | 'sunset'}> = ({id = 'cp', children, t = 'sunset'}) => <Land t={t} id={id} horizon={640} mount>
  {[0, 1, 2, 3, 4, 5].map((i) => <Horse key={i} x={1250 + i * 110} y={680 + (i % 2) * 14} s={0.11} head={55} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226', '#8A5A34', '#3A2A20'][i]} saddle="kz" bridle reins="down" name={'ch' + i} tailSwish={1} />)}
  {[0, 1, 2].map((i) => <Campfire key={i} x={300 + i * 420} y={700 + i * 6} s={0.3} />)}
  {children}
</Land>;
// Анасының киіз үйі (түн): төсек, жастық, шам
const Bed: React.FC<{empty?: boolean}> = ({empty}) => <g transform="translate(700,960)">
  <rect x={-330} y={-40} width={660} height={50} rx={18} fill="#B83A2A" stroke="#5A1A12" strokeWidth={4} />
  <rect x={-320} y={-80} width={640} height={46} rx={20} fill="#E8C070" stroke="#7A5A2A" strokeWidth={4} />
  <rect x={-330} y={-200} width={170} height={130} rx={36} fill="#2E6A8A" stroke="#123A4A" strokeWidth={4} /><rect x={-300} y={-230} width={150} height={60} rx={26} fill="#E8DCC0" stroke="#7A6A4A" strokeWidth={3} />
  {empty && <path d="M -120 -84 Q 0 -110 160 -84 Q 60 -70 -120 -84 Z" fill="#F4F2EC" stroke="#B8B2A8" strokeWidth={3} />}
</g>;
const AnaHome: React.FC<{children?: React.ReactNode; empty?: boolean; id?: string}> = ({children, empty, id = 'ah'}) => <AyazIn night id={id}>
  <Bed empty={empty} />
  <g transform="translate(1180,780)"><Lantern s={1.1} glow={1} /></g>
  {children}
</AyazIn>;
// Анасы төсекте жастыққа сүйеніп отыр
const AnaBed: React.FC<{emo?: any; A?: object; pitch?: number}> = ({emo = 'warm', A, pitch = 0.1}) => <Ana68 x={480} y={930} s={SC} pose="sitX" yaw={35} lookAt={900} pitch={pitch} hinge={-8} emo={emo} A={A ?? {sh: 25, el: 50, hand: 'relax'}} B={{sh: 20, el: 60, hand: 'relax'}} />;

export const shotsA: ShotDef[] = [
  // 001 базар: тауар бірте-бірте жоғалып, дүкендер жабылады
  {s: '001', r: () => { const e = sm((F() - wf('001', 'тоқтайды') + 30) / 60); return <><Camera z={[1.0, 1.12]} focus={[980, 560]}><SauranBazaar id="b1" empty={e} forge={1 - e}>
    <Kopes x={1260} y={Y} s={SC} yaw={-30} lookAt={980} emo={[[0, 'calm'], [wf('001', 'дейді'), 'sad']]} pose={F() > wf('001', 'тоқтайды') ? 'walk' : 'stand'} walkSp={0.1} />
  </SauranBazaar></Camera>
    <KeyWord text="НАН" at={wf('001', 'Нан')} dur={60} x={420} y={200} size={78} stagger={0} />
    <KeyWord text="МАТА" at={wf('001', 'мата')} dur={56} x={800} y={200} size={78} stagger={0} />
    <KeyWord text="ТЕМІР" at={wf('001', 'темір')} dur={52} x={1180} y={200} size={78} stagger={0} />
    <KeyWord text="ЫДЫС" at={wf('001', 'ыдыс')} dur={48} x={1540} y={200} size={78} stagger={0} />
    <Grade tint="#3A2A1A" k={0.1} grain={0.06} /></>; }},
  // 002 бос базар, жел; «ҚЫЛЫШСЫЗ СОҒЫС»
  {s: '002', r: () => <><Camera z={[1.15, 1.3]} focus={[980, 600]}><SauranBazaar id="b1" empty={1} forge={0} /></Camera>
    <KeyWord text="ҚЫЛЫШСЫЗ СОҒЫС" at={6} dur={150} y={200} size={96} stagger={4} c="#FFD0C0" />
    <Grade tint="#1A2A3A" k={0.2} grain={0.07} bars={70} /></>},
  // 003 Қасым таңда төбеде, ту желбірейді
  {s: '003', r: () => <><Camera z={[1.25, 1.12]} focus={[960, 560]}><Land t="dawn" id="l3" horizon={700} mount>
    <Banner x={1180} y={940} h={520} c="#2A6A4A" s={0.9} />
    <Ride who={Qasym35} x={900} y={1000} s={0.62} facing={1} name="q3" horse={{coat: '#2A1E18', head: 10}} p={{emo: 'determined', lookAt: 1600, pitch: -0.05}} />
    {[0, 1, 2, 3].map((i) => <Ride key={i} who={(p) => <Warrior i={i} {...p} />} x={250 + i * 140} y={930 + (i % 2) * 10} s={0.3} facing={1} name={'w3' + i} horse={{coat: ['#6A4428', '#9A7A52', '#4A3226', '#8A5A34'][i]}} p={{emo: 'calm'}} />)}
  </Land></Camera><Grade tint="#E8A060" k={0.12} leak="#FFC080" grain={0.05} bars={60} /></>},
  // 004 [1480-жж.] Төлеу керуенге жүгіреді
  {s: '004', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 640]}><Caravan>
    <Toleu30 x={1500 - Math.min(F(), 90) * 3} y={Y} s={SC} pose={F() < 90 ? 'run' : 'stand'} yaw={-40} lookAt={600} emo={[[0, 'joy'], [wf('004', 'Осы'), 'surprised']]} A={F() < 90 ? undefined : {sh: 120, el: 20, hand: 'point'}} />
  </Caravan></Camera><NameTag name="ТӨЛЕУ" role="≈ 30 жаста" at={10} dur={90} c="#3A6A5A" /><Grade tint="#E0B070" k={0.08} grain={0.05} /></>},
  // E01 ТӨЛЕУ «Һей-һей!» — қос қолын көтеріп қуанады
  {s: 'E01', r: () => <Camera z={[1.9, 1.95]} focus={[1230, 520]}><Caravan>
    <Toleu30 x={1230} y={Y} s={SC} yaw={-20} lookAt={600} pitch={-0.1} emo="laugh" A={{sh: [[0, 60], [6, 165]], el: 10, hand: 'open'}} B={{sh: [[0, 60], [6, 160]], el: 10, hand: 'open'}} />
  </Caravan></Camera>},
  // 005 Ақжол керуенге ойлана қарайды
  {s: '005', r: () => <><Camera z={[1.45, 1.5]} focus={[620, 600]}><Caravan stop>
    <Akzhol43 x={560} y={Y} s={SC} yaw={30} lookAt={1100} emo={[[0, 'smile'], [wf('005', 'Бірақ'), 'think'], [wf('005', 'келмей'), 'worried']]} A={{sh: 20, el: 110, hand: 'relax'}} />
    <Toleu30 x={1230} y={Y} s={SC} yaw={-25} lookAt={560} emo={[[0, 'joy'], [wf('005', 'келмей'), 'surprised']]} />
  </Caravan></Camera><NameTag name="АҚЖОЛ" role="≈ 43 жаста" at={8} dur={80} x={90} y={300} c="#E8A13A" /></>},
  // 006 [1480-жж.] сепия: Бұрындық хан тағында, бектер иіледі
  {s: '006', r: () => <><Sepia id="sp6"><Camera z={[1.05, 1.15]} focus={[960, 600]}><Orda>
    {[0, 1, 2, 3].map((i) => <Folk key={i} i={60 + i} kind={i % 2 ? 'oldman' : 'man'} x={[360, 600, 1320, 1560][i]} y={Y} s={SC} pose={F() > 40 + i * 8 ? 'bow' : 'stand'} yaw={i < 2 ? 30 : -30} lookAt={960} emo="calm" />)}
  </Orda></Camera></Sepia><Stamp kind="дерек" src="хан болған жылы — әртүрлі" /><NameTag name="БҰРЫНДЫҚ ХАН" role="Керейдің ұлы" at={20} dur={110} c="#2E5AA0" /></>},
  // 007 Қасым сұлтан жасақ алдында
  {s: '007', r: () => <><Camera z={[1.1, 1.3]} focus={[960, 560]} focus2={[860, 520]}><Land t="day" id="l7" horizon={660} mount>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Ride key={i} who={(p) => <Warrior i={i + 2} {...p} />} x={180 + i * 220} y={800 + (i % 2) * 30} s={0.32} facing={-1} name={'w7' + i} horse={{coat: ['#6A4428', '#2A1E18', '#9A7A52', '#4A3226'][i % 4]}} p={{emo: 'determined'}} />)}
    <Banner x={1500} y={820} h={440} c="#2A6A4A" s={0.8} />
    <Ride who={Qasym35} x={900} y={1040} s={0.66} facing={1} walk={0.6} name="q7" horse={{coat: '#2A1E18'}} p={{emo: 'determined', lookAt: 1500, A: {sh: [[0, 40], [wf('007', 'батыл'), 110]], el: 20, hand: 'point'}}} />
  </Land></Camera><NameTag name="ҚАСЫМ СҰЛТАН" role="Жәнібек ханның ұлы" at={wf('007', 'Қасым')} dur={110} c="#4A6A2A" /><Stamp kind="дерек" src="«Тарих-и Рашиди», Дулати" at={wf('007', 'Тарихшы')} /><Grade tint="#E0C090" k={0.06} grain={0.05} /></>},
  // 008 БҰРЫНДЫҚ: «тақ — менікі, әскер — сенікі»
  {s: '008', r: () => <Camera z={[1.25, 1.3]} focus={[1080, 600]}><Orda bur={{emo: [[0, 'proud'], [wf('008', 'Осылай'), 'sly']], A: {sh: [[0, 26], [wf('008', 'тақ'), 70], [wf('008', 'әскер'), 100]], el: [[0, 40], [wf('008', 'әскер'), 20]], hand: 'palmUp'}}}>
    <Qasym35 x={1380} y={Y} s={SC} yaw={-35} lookAt={960} emo="calm" A={{sh: 15, el: 20, hand: 'fist'}} />
  </Orda></Camera>},
  // 009 ҚАСЫМ басын иеді, бірақ көзін тайдырмайды
  {s: '009', r: () => <Camera z={[1.9, 1.95]} focus={[1330, 520]}><Orda bur={{emo: 'suspicious'}}>
    <Qasym35 x={1380} y={Y} s={SC} yaw={-35} lookAt={960} pitch={[[0, 0], [10, 0.18], [30, 0.05]]} emo={[[0, 'calm'], [wf('009', 'елдікі'), 'determined']]} A={{sh: [[0, 15], [10, 35]], el: [[0, 20], [10, 95]], hand: 'chest'}} />
  </Orda></Camera>},
  // 010 Ақжол мен Бекболат төбеде; төменде жасақ
  {s: '010', r: () => <Camera z={[1.15, 1.2]} focus={[760, 600]}><Camp id="c10">
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Warrior key={i} i={i} x={260 + i * 190 + (i % 2) * 30} y={760 + (i % 3) * 14} s={0.38} pose={i % 3 === 0 ? 'sitX' : 'stand'} yaw={i % 2 ? 30 : -30} emo="calm" />)}
    <Qasym35 x={1040} y={782} s={0.42} yaw={20} emo="smile" />
    <Akzhol43 x={560} y={Y} s={SC} yaw={20} lookAt={1100} pitch={0.15} emo={[[0, 'calm'], [wf('010', 'Бірақ'), 'think']]} A={{sh: [[0, 20], [wf('010', 'Қасымның'), 95]], el: 10, hand: 'point'}} />
    <Bekbolat37 x={1300} y={Y} s={SC} yaw={-25} lookAt={560} emo="calm" />
  </Camp></Camera>},
  // 011 БЕКБОЛАТ: Қасым жауынгерлермен от басында, бір қазаннан
  {s: '011', r: () => <><Camera z={[1.1, 1.18]} focus={[960, 640]}><Land t="sunset" id="l11" horizon={600} mount>
    <Campfire x={960} y={960} s={1.0} />
    <g transform="translate(960,900)"><path d="M -90 -40 Q -96 40 0 50 Q 96 40 90 -40 Z" fill="#2A2420" stroke="#0A0806" strokeWidth={4} /><ellipse cx={0} cy={-40} rx={90} ry={18} fill="#4A3A2A" />{[0, 1, 2].map((k) => { const p = ((F() * 0.015 + k / 3) % 1); return <circle key={k} cx={Math.sin(p * 5 + k) * 16} cy={-60 - p * 160} r={14 + p * 30} fill="#E8E4DC" opacity={0.4 * (1 - p)} />; })}</g>
    <Qasym35 x={700} y={Y} s={SC} pose="sitX" yaw={30} lookAt={960} emo={[[0, 'laugh'], [60, 'smile']]} A={{sh: 60, el: 70, hand: 'hold'}} item={<g transform="translate(10,20)"><ellipse cx={0} cy={0} rx={26} ry={10} fill="#6A4022" /></g>} />
    {[0, 1, 2].map((i) => <Warrior key={i} i={i + 4} x={[1220, 1440, 430][i]} y={Y - (i === 1 ? 40 : 0)} s={SC * (i === 1 ? 0.92 : 1)} pose="sitX" yaw={i === 2 ? 35 : -30} lookAt={960} emo={i === 1 ? 'laugh' : 'smile'} />)}
  </Land></Camera><Grade tint="#F0A060" k={0.1} leak="#FFB070" grain={0.06} /></>},
  // 012 ҚАСЫМ атынан түсіп, атына өзі су береді
  {s: '012', r: () => <Camera z={[1.25, 1.3]} focus={[900, 640]}><Land t="day" id="l12" horizon={640} mount>
    <Horse x={1180} y={1010} s={0.62} facing={-1} head={20 + sm((F() - 10) / 30) * 42} coat="#2A1E18" saddle="kz" bridle reins="down" name="qh" tailSwish={1} />
    <g transform="translate(860,990)"><path d="M -70 -80 L 70 -80 L 56 10 L -56 10 Z" fill="#6A4A2A" stroke="#2A1A10" strokeWidth={4} /><ellipse cx={0} cy={-80} rx={70} ry={14} fill="#5A8AAA" /></g>
    <Qasym35 x={620} y={Y} s={SC} yaw={30} lookAt={1100} emo={[[0, 'determined'], [wf('012', 'сосын'), 'smile']]} A={{sh: [[0, 25], [wf('012', 'Атқа'), 55]], el: [[0, 20], [wf('012', 'Атқа'), 35]], hand: 'palmUp'}} />
    {[0, 1, 2].map((i) => <Warrior key={i} i={i + 1} x={1500 + i * 140} y={Y - 50 + i * 20} s={SC * 0.85} yaw={-30} lookAt={700} emo={i === 1 ? 'smile' : 'calm'} A={{sh: 20, el: 40, hand: 'grip'}} />)}
  </Land></Camera>},
  // E02 ҚАСЫМ «Һм...» — аттың мойнынан сипайды
  {s: 'E02', r: () => <Camera z={[2.0, 2.05]} focus={[800, 560]}><Land t="day" id="l12" horizon={640} mount>
    <Horse x={1180} y={1010} s={0.62} facing={-1} head={62} coat="#2A1E18" saddle="kz" bridle reins="down" name="qh" tailSwish={1} />
    <Qasym35 x={760} y={Y} s={SC} yaw={45} lookAt={1100} pitch={0.15} emo="warm" A={{sh: [[0, 70], [15, 90], [30, 70]], el: 30, hand: 'open'}} />
  </Land></Camera>},
  // 013 1-сабақ: жауынгерлер Қасымның соңынан ереді (күн батуы)
  {s: '013', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 560]}><Land t="sunset" id="l13" horizon={700} mount>
    <Ride who={Qasym35} x={1500 - F() * 0.8} y={940} s={0.4} facing={-1} walk={1} name="q13" horse={{coat: '#2A1E18'}} p={{emo: 'calm'}} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Ride key={i} who={(p) => <Warrior i={i} {...p} />} x={1720 + i * 170 - F() * 0.8} y={920 + (i % 2) * 18} s={0.34} facing={-1} walk={1} name={'w13' + i} horse={{coat: ['#6A4428', '#9A7A52', '#4A3226', '#8A5A34', '#2A1E18', '#B8A080'][i], phase: i * 5}} p={{emo: 'calm'}} />)}
  </Land></Camera><Grade tint="#E88050" k={0.12} leak="#FFB070" grain={0.05} bars={60} /></>},
  // 014 түн, киіз үй: Анасы төсекте, кішкентай Сырым
  {s: '014', r: () => <><Camera z={[1.05, 1.15]} focus={[760, 640]}><AnaHome>
    <AnaBed emo="tired" />
    <Syrym7 x={1000 - Math.min(F(), 50) * 2} y={Y} s={SC} pose={F() < 50 ? 'walk' : 'kneel'} yaw={-35} lookAt={480} emo="worried" />
  </AnaHome></Camera><NameTag name="АНАСЫ" role="≈ 68 жаста" at={10} dur={80} x={90} y={300} c="#B8402A" /><NameTag name="СЫРЫМ" role="Ақжолдың ұлы, 7 жаста" at={60} dur={90} x={90} y={420} c="#B82A2A" /></>},
  // 015 АНАСЫ Сырымның басынан сипайды
  {s: '015', r: () => <Camera z={[1.6, 1.65]} focus={[640, 620]}><AnaHome>
    <AnaBed emo={[[0, 'warm'], [wf('015', 'Шөлден'), 'moved']]} A={{sh: [[0, 60], [20, 75], [40, 65], [60, 75]], el: 30, hand: 'open'}} pitch={0.2} />
    <Syrym7 x={800} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={480} pitch={-0.1} emo="sad" />
  </AnaHome></Camera>},
  // E03 АНАСЫ «Аһ...» — әлсіз күрсінеді, көзін жұмады
  {s: 'E03', r: () => <Camera z={[2.0, 2.05]} focus={[540, 650]}><AnaHome>
    <AnaBed emo={{bi: 0.6, lid: 0.3, sm: 0.1}} pitch={0.05} />
  </AnaHome></Camera>},
  // 016 АНАСЫ; есікте Ақжол көз жасын сүртеді
  {s: '016', r: () => <Camera z={[1.15, 1.2]} focus={[900, 620]}><AnaHome>
    <AnaBed emo={[[0, 'moved'], [wf('016', 'кетсем'), 'sad']]} A={{sh: 40, el: 60, hand: 'palmUp'}} />
    <Syrym7 x={800} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={480} emo="sad" />
    <Akzhol43 x={1560} y={Y} s={SC} yaw={-40} lookAt={480} pitch={0.15} emo={[[0, 'sad'], [wf('016', 'кетсем'), 'cry']]} A={{sh: [[0, 20], [wf('016', 'кетсем'), 150]], el: [[0, 20], [wf('016', 'кетсем'), 140]], hand: 'relax'}} />
  </AnaHome></Camera>},
  // 017 СЫРЫМ әжесінің қолын ұстайды
  {s: '017', r: () => <Camera z={[1.8, 1.85]} focus={[700, 640]}><AnaHome>
    <AnaBed emo="moved" A={{sh: 70, el: 10, hand: 'open'}} />
    <Syrym7 x={780} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={480} pitch={-0.15} emo={[[0, 'determined'], [wf('017', 'құмды'), 'smile']]} A={{sh: 75, el: 20, hand: 'grip'}} B={{sh: 70, el: 30, hand: 'grip'}} />
  </AnaHome></Camera>},
  // 018 бос төсек, ақ орамал, шам сөнуге таяу
  {s: '018', r: () => <><Camera z={[1.1, 1.3]} focus={[760, 700]}><AnaHome empty /></Camera><rect width={1920} height={1080} fill="#06040A" opacity={0.25} /><Grade tint="#203050" k={0.2} grain={0.08} bars={70} /></>},
  // E04 АҚЖОЛ «Апа...» — жылайды
  {s: 'E04', r: () => <Camera z={[1.85, 1.9]} focus={[820, 660]}><AnaHome empty>
    <Akzhol43 x={820} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={700} pitch={0.3} emo="cry" A={{sh: 60, el: 40, hand: 'open'}} />
  </AnaHome></Camera>},
  // 019 АҚЖОЛ анасының киізін бүктеп, сандыққа салады
  {s: '019', r: () => { const k = sm((F() - 30) / 80); return <Camera z={[1.4, 1.45]} focus={[1000, 660]}><AnaHome empty>
    <g transform="translate(1330,960)"><rect x={-150} y={-120} width={300} height={130} rx={8} fill="#7A4A22" stroke="#2A1608" strokeWidth={5} /><rect x={-150} y={-120} width={300} height={24} fill="#B8863A" />{[-100, 0, 100].map((x) => <path key={x} d={`M ${x} -96 L ${x} 10`} stroke="#B8863A" strokeWidth={8} />)}</g>
    <Akzhol43 x={1000} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={1330} pitch={0.25} emo={[[0, 'sad'], [wf('019', 'Енді'), 'moved']]} A={{sh: 70 - k * 20, el: 40, hand: 'hold'}} B={{sh: 70 - k * 20, el: 40, hand: 'hold'}}
      item={<g transform={`translate(${30 + k * 60},${-10 + k * 30})`}><rect x={-60} y={-20} width={120 - k * 40} height={30 + k * 20} rx={8} fill="#E8DCC0" stroke="#8A7A5A" strokeWidth={3} /><path d="M -50 -6 l 20 10 l 20 -10 l 20 10" stroke="#B83A2A" strokeWidth={3} fill="none" /></g>} />
  </AnaHome></Camera>; }},
  // 020 2-сабақ: кешкі от, Ақжол балаларға әжесінің әңгімесін айтады
  {s: '020', r: () => <><Camera z={[1.1, 1.18]} focus={[960, 640]}><Land t="night" id="l20" horizon={620} mount>
    <Campfire x={960} y={960} s={0.9} />
    <Akzhol43 x={640} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1200} emo="warm" A={{sh: [[0, 40], [80, 90], [160, 50]], el: 60, hand: 'palmUp'}} />
    <Syrym7 x={1180} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={640} emo="smile" />
    <Folk i={21} kind="girl" x={1380} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={-30} lookAt={640} emo="surprised" />
    <Folk i={22} kind="boy" x={1560} y={Y - 50} s={SC * 0.9} pose="sitX" yaw={-35} lookAt={640} emo="joy" />
  </Land></Camera><Grade tint="#F09050" k={0.1} grain={0.06} /></>},
];
