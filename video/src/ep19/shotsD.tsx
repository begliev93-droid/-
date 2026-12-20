// 6. Мерв (1510) + 7. Жаңа хан (1511) + 8. Кешкі той (065–085, E15–E18)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13} from '../lib/p2/scenery13';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Campfire, Camel2} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {Sepia} from '../ep15/sets15';
import {Land, Yurt13} from '../ep13/sets';
import {SnowSteppe, Samarkand, Palace, Map19, ArbaUi, Banner, Grade} from './sets19';
import {sm} from './shotsA';
import {Akzhol74, Toleu60, Syrym38, Son10, Aisha65, QasymKhan, Buryndyq70, Warrior, Ride, Folk, Crowd, Y, SC} from './common19';

// қысқы түн, от басы (067–069)
const Fire: React.FC<{children?: React.ReactNode}> = ({children}) => <SnowSteppe id="f67" t="night" snow={0.2} drift={0.2}>
  {[0, 1].map((i) => <ArbaUi key={i} x={1500 + i * 260} y={700} s={0.24} i={i} puller="none" smoke />)}
  <Campfire x={960} y={990} s={1.1} />
  {children}
</SnowSteppe>;
// 1511: жазғы дала, хан ордасы, халық
const Steppe: React.FC<{id?: string; t?: 'day' | 'sunset'; children?: React.ReactNode}> = ({id = 'st', t = 'day', children}) => <Land t={t} id={id} horizon={620} mount>
  {[0, 1, 2, 3, 4].map((i) => <Yurt13 key={i} x={180 + i * 380} y={640 + (i % 2) * 10} s={0.3} smoke={i % 2 === 0} />)}
  {children}
</Land>;
export const Raise: React.FC<{children?: React.ReactNode; cheer?: number}> = ({children, cheer = 99999}) => <Steppe id="rs">
  <Crowd n={14} x0={120} x1={1800} y0={760} y1={840} s0={0.5} s1={0.62} yaw={0} lookAt={960} seed={5} cheer={cheer} />
  {children}
</Steppe>;
// той: кешкі дала, оттар, бәйге аттары
const Toi: React.FC<{children?: React.ReactNode; race?: boolean}> = ({children, race}) => <Steppe id="toi" t="sunset">
  {[0, 1, 2].map((i) => <Campfire key={i} x={300 + i * 650} y={700} s={0.3} />)}
  {race && [0, 1, 2, 3].map((i) => <Horse key={i} x={((F() * (6 + i)) + i * 400) % 2400 - 240} y={690 + i * 10} s={0.13} walk={3.4} head={-10} coat={['#6A4428', '#2A1E18', '#9A7A52', '#B8A080'][i]} saddle="kz" bridle reins="up" name={'bg' + i} phase={i * 5} />)}
  {children}
</Steppe>;

export const shotsD: ShotDef[] = [
  // 065 [1510] КАРТА: Мәуереннахр — Хорасан, Иран шаһы Исмаил
  {s: '065', r: () => <><Map19 pins={['samar', 'bukhara', 'merv', 'herat']} hi={['mav', 'hor']} zoom={[900, 780, 1.35]} arrows={[[600, 1060, 700, 900, '#2A6A2A'], [1000, 700, 740, 880, '#8A1E2A']]} />
    <KeyWord text="ШАҺ ИСМАИЛ" at={wf('065', 'Исмаил')} dur={70} x={560} y={180} size={64} stagger={0} c="#D8F0C8" /><Stamp kind="дерек" /></>},
  // 066 [1510, желтоқсан] сепия: Мерв — құлаған ту, бос тақ
  {s: '066', r: () => <><Sepia id="sp66"><Camera z={[1.05, 1.2]} focus={[960, 600]}><Palace id="pm" dark={0.25}>
    <Banner x={1300} y={1000} h={500} c="#6A1E2A" fallen={sm((F() - 30) / 60)} wave={0.3} />
  </Palace></Camera></Sepia><Stamp kind="дерек" src="Мерв, 1510" /><Grade tint="#1A1010" k={0.15} grain={0.09} bars={70} /></>},
  // 067 АҚЖОЛ от басында Сырымға айтады
  {s: '067', r: () => <><Camera z={[1.2, 1.25]} focus={[960, 640]}><Fire>
    <Akzhol74 x={640} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1250} emo={[[0, 'think'], [wf('067', 'Барлық'), 'sad']]} A={{sh: [[0, 30], [wf('067', 'солтүстікте'), 70], [wf('067', 'оңтүстікте'), 90], [wf('067', 'үйде'), 50]], el: 60, hand: 'palmUp'}} />
    <Syrym38 x={1250} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={640} emo="calm" />
  </Fire></Camera><NameTag name="АҚЖОЛ" role="≈ 73 жаста" at={8} dur={70} x={90} y={300} c="#E8A13A" /><Grade tint="#F09050" k={0.1} grain={0.06} /></>},
  // E15 АҚЖОЛ «Аһ...» — терең күрсінеді
  {s: 'E15', r: () => <Camera z={[2.0, 2.05]} focus={[660, 720]}><Fire>
    <Akzhol74 x={640} y={Y} s={SC} pose="sitX" yaw={30} lookAt={960} pitch={0.25} emo={{bi: 0.5, lid: 0.6, sm: -0.1}} />
  </Fire></Camera>},
  // 068 СЫРЫМ отқа ойлана қарайды
  {s: '068', r: () => <Camera z={[1.8, 1.85]} focus={[1230, 720]}><Fire>
    <Syrym38 x={1250} y={Y} s={SC} pose="sitX" yaw={-35} lookAt={960} pitch={0.25} emo={[[0, 'think'], [wf('068', 'жас'), 'sad']]} />
  </Fire></Camera>},
  // 069 8-сабақ: от ұшқындары аспанға ұшады
  {s: '069', r: () => <><Camera z={[1.6, 2.0]} focus={[960, 820]} focus2={[960, 600]}><Fire>
    {Array.from({length: 30}).map((_, i) => { const p = ((F() * 0.006 + i / 30) % 1); return <circle key={i} cx={960 + Math.sin(p * 9 + i) * 60 + (i % 5 - 2) * 20} cy={950 - p * 700} r={2 + (i % 3)} fill="#FFC060" opacity={1 - p} />; })}
  </Fire></Camera><Grade tint="#F09050" k={0.1} grain={0.07} /></>},
  // 070 [1511] ауылдар Қасымның ордасына көшіп келеді
  {s: '070', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Steppe id="s70">
    <Banner x={1500} y={760} h={300} c="#2A6A4A" s={0.7} />
    {[0, 1, 2, 3].map((i) => <ArbaUi key={i} x={-200 + i * 300 + F() * 1.1} y={860 + (i % 2) * 30} s={0.34} i={i} walk={1} roll={F() * 3} />)}
    {[0, 1].map((i) => <Camel2 key={i} x={-500 + i * 200 + F() * 1.1} y={950} s={0.42} walk={1} load="yurt" ph={i} />)}
  </Steppe></Camera><Stamp kind="дерек" /><Grade tint="#F0D090" k={0.06} grain={0.05} /></>},
  // 071 БҰРЫНДЫҚ ордада жалғыз
  {s: '071', r: () => <><Camera z={[1.25, 1.35]} focus={[960, 580]}><Orda13 light={0.5}>
    <Buryndyq70 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} lookAt={1300} pitch={0.15} emo={[[0, 'sad'], [wf('071', 'Мұны'), 'think']]} A={{sh: 26, el: 40, hand: 'relax'}} B={{sh: 28, el: 40, hand: 'relax'}} />
  </Orda13></Camera><NameTag name="БҰРЫНДЫҚ ХАН" role="≈ 70 жаста" at={8} dur={70} c="#2E5AA0" /><Grade tint="#20283A" k={0.15} grain={0.06} /></>},
  // E16 БҰРЫНДЫҚ «Аһ-һ...» — басын төмен түсіреді
  {s: 'E16', r: () => <Camera z={[2.1, 2.15]} focus={[960, 470]}><Orda13 light={0.45}>
    <Buryndyq70 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} pitch={[[0, 0.1], [20, 0.35]]} emo={{bi: 0.7, lid: 0.4, sm: -0.3}} A={{sh: 26, el: 40, hand: 'relax'}} />
  </Orda13></Camera>},
  // 072 сепия: шағын керуен оңтүстікке, Самарқандқа кетеді
  {s: '072', r: () => <><Sepia id="sp72"><Camera z={[1.0, 1.06]} focus={[960, 600]}><Samarkand t="dusk" id="sm72">
    {[0, 1].map((i) => <Camel2 key={i} x={300 + i * 220 + F() * 1.2} y={990} s={0.4} walk={1} load="chest" ph={i} />)}
    <Ride who={Buryndyq70} x={600 + F() * 1.2} y={1000} s={0.45} facing={1} walk={1} name="b72" horse={{coat: '#E8E0D0'}} p={{emo: 'sad'}} />
  </Samarkand></Camera></Sepia><Stamp kind="дерек" src="жылдары әртүрлі: 1511–1513" /></>},
  // 073 9-сабақ: бос тақ, күн сәулесі
  {s: '073', r: () => <><Camera z={[1.1, 1.25]} focus={[960, 600]}><Orda13 light={0.8} /></Camera>
    <path d="M 700 0 L 900 0 L 1240 1080 L 900 1080 Z" fill="#FFF0C0" opacity={0.18 + 0.04 * Math.sin(F() * 0.05)} style={{mixBlendMode: 'screen'}} /><Grade tint="#E8C080" k={0.08} grain={0.06} /></>},
  // 074 ақсақалдар Қасымға ту ұсынады; барлық жастағы халық
  {s: '074', r: () => { const k = sm((F() - 30) / 50); return <><Camera z={[1.0, 1.1]} focus={[960, 620]}><Raise>
    <QasymKhan x={1060} y={Y} s={SC} yaw={-20} lookAt={760} emo={[[0, 'calm'], [50, 'moved']]} A={{sh: 40 + k * 50, el: 50 - k * 30, hand: 'grip'}} />
    <Akzhol74 x={760} y={Y} s={SC} yaw={30} lookAt={1060} emo="warm" A={{sh: 60 + k * 20, el: 30, hand: 'grip'}} />
    <Folk i={95} kind="oldman" x={540} y={Y - 10} s={SC} yaw={30} lookAt={1060} emo="warm" />
    <g transform={`translate(${900 + k * 60},${Y - 120})`}><Banner x={0} y={0} h={560} c="#2A6A4A" s={0.9} /></g>
  </Raise></Camera><NameTag name="ҚАСЫМ ХАН" role="1511" at={wf('074', 'Қасымды')} dur={110} c="#2A5A3A" /><Stamp kind="дерек" src="«Тарих-и Рашиди», Дулати" at={wf('074', 'Дулатидің')} /><Grade tint="#F0D090" k={0.06} grain={0.05} leak="#FFE0A0" /></>; }},
  // 075 ҚАСЫМ туды ұстап, халыққа қарап тұр
  {s: '075', r: () => <><Camera z={[1.35, 1.45]} focus={[960, 520]}><Raise>
    <QasymKhan x={960} y={Y} s={SC} yaw={0} lookAt={960} emo={[[0, 'moved'], [wf('075', 'жүгім'), 'determined']]} A={{sh: 100, el: 40, hand: 'grip'}} B={{sh: [[0, 20], [wf('075', 'менің'), 60]], el: [[0, 30], [wf('075', 'менің'), 130]], hand: 'chest'}} />
    <g transform={`translate(1060,${Y - 120})`}><Banner x={0} y={0} h={560} c="#2A6A4A" s={0.9} /></g>
  </Raise></Camera><Grade tint="#F0D090" k={0.06} grain={0.05} /></>},
  // 076 ҚАСЫМ: «сонда ғана мен ханмын» — халық қошеметтейді (кері ракурс)
  {s: '076', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 620]}><Steppe id="r76">
    <Crowd n={16} x0={140} x1={1780} y0={800} y1={1000} s0={0.75} s1={1.0} yaw={0} lookAt={960} seed={9} cheer={wf('076', 'ханмын')} />
  </Steppe></Camera><Grade tint="#F0D090" k={0.06} grain={0.05} /></>},
  // 077 АЙША Ақжолдың қасында
  {s: '077', r: () => <><Camera z={[1.45, 1.5]} focus={[960, 560]}><Raise>
    <Aisha65 x={800} y={Y} s={SC} yaw={35} lookAt={1150} emo="warm" />
    <Akzhol74 x={1150} y={Y} s={SC} yaw={-30} lookAt={800} emo={[[0, 'surprised'], [40, 'smile']]} />
  </Raise></Camera><NameTag name="АЙША" role="≈ 65 жаста" at={8} dur={70} c="#2A6A7A" /></>},
  // 078 АҚЖОЛ күлімсірейді; алыста Сырым жасағымен
  {s: '078', r: () => <Camera z={[1.3, 1.35]} focus={[1050, 560]}><Raise>
    <Ride who={Syrym38} x={1650} y={860} s={0.3} facing={-1} name="sy78" horse={{coat: '#4A2E1E'}} p={{emo: 'proud'}} />
    <Aisha65 x={800} y={Y} s={SC} yaw={35} lookAt={1150} emo="smile" />
    <Akzhol74 x={1150} y={Y} s={SC} yaw={-30} lookAt={800} emo={[[0, 'laugh'], [wf('078', 'ұлымыз'), 'proud']]} A={{sh: [[0, 20], [wf('078', 'ұлымыз'), 110]], el: 10, hand: 'point'}} />
  </Raise></Camera>},
  // E17 АЙША «Хе-хе...» — жылы күледі
  {s: 'E17', r: () => <Camera z={[2.2, 2.25]} focus={[800, 500]}><Raise>
    <Aisha65 x={800} y={Y} s={SC} yaw={35} lookAt={1150} emo="laugh" A={{sh: 40, el: 130, hand: 'open'}} />
  </Raise></Camera>},
  // 079 АҚЖОЛ Сырым мен немересіне қарайды
  {s: '079', r: () => <><Camera z={[1.25, 1.3]} focus={[960, 600]}><Raise>
    <Akzhol74 x={700} y={Y} s={SC} yaw={30} lookAt={1200} emo={[[0, 'warm'], [wf('079', 'Міне'), 'moved']]} A={{sh: [[0, 30], [wf('079', 'Міне'), 70]], el: 40, hand: 'palmUp'}} />
    <Syrym38 x={1200} y={Y} s={SC} yaw={-30} lookAt={700} emo="moved" />
    <Son10 x={1420} y={Y} s={SC} yaw={-30} lookAt={700} emo="smile" />
  </Raise></Camera><NameTag name="СЫРЫМНЫҢ ҰЛЫ" role="10 жаста" at={wf('079', 'Міне')} dur={70} x={1240} y={300} c="#2E4A6A" /></>},
  // 080 СЫРЫМ ұлын атқа отырғызып, туға нұсқайды
  {s: '080', r: () => <Camera z={[1.3, 1.35]} focus={[1000, 560]}><Raise>
    <Horse x={1100} y={1010} s={0.5} facing={1} head={20} coat="#4A2E1E" saddle="kz" bridle reins="down" name="sy80" tailSwish={1} />
    <Son10 x={1080} y={Y - 165} s={SC * 0.95} pose="ride" yaw={60} lookAt={1700} emo="joy" shadow={false} />
    <Syrym38 x={800} y={Y} s={SC} yaw={30} lookAt={1100} emo="warm" A={{sh: [[0, 60], [wf('080', 'Бір'), 130]], el: 10, hand: 'point'}} />
    <g transform="translate(1650,860)"><Banner x={0} y={0} h={420} c="#2A6A4A" s={0.6} /></g>
  </Raise></Camera>},
  // 081 10-сабақ: Қасым хан кедей отаудың табалдырығында
  {s: '081', r: () => <><Camera z={[1.2, 1.28]} focus={[960, 620]}><Steppe id="s81">
    <Yurt13 x={1250} y={1000} s={0.95} patched doorOpen={1} />
    <Folk i={97} kind="oldwoman" x={1000} y={Y} s={SC} yaw={-20} lookAt={700} emo={[[0, 'surprised'], [60, 'moved']]} />
    <QasymKhan x={680} y={Y} s={SC} yaw={30} lookAt={1000} pose={F() > 50 ? 'bow' : 'stand'} emo="warm" A={{sh: 35, el: 95, hand: 'chest'}} />
  </Steppe></Camera><Grade tint="#F0D090" k={0.06} grain={0.05} /></>},
  // 082 кешкі дала, той оттары
  {s: '082', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 560]}><Toi /></Camera><Grade tint="#E08060" k={0.1} grain={0.05} leak="#FFB080" /></>},
  // 083 жазылу: Сырдария, күн батуы
  {s: '083', r: () => <><Camera z={[1.0, 1.05]} focus={[960, 560]}><Toi race /></Camera><Grade tint="#E08060" k={0.1} grain={0.05} /></>},
  // 084 ТӨЛЕУ белін буып, бәйгеге дайындалады
  {s: '084', r: () => <Camera z={[1.25, 1.3]} focus={[800, 600]}><Toi race>
    <Toleu60 x={760} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'determined'], [wf('084', 'бәйгеге'), 'proud']]} A={{sh: [[0, 30], [20, 45], [40, 30], [60, 45]], el: 110, hand: 'grip'}} B={{sh: 30, el: 110, hand: 'grip'}} />
    <Horse x={1300} y={1010} s={0.5} facing={-1} head={30} coat="#B8A080" saddle="kz" bridle reins="down" name="th" tailSwish={1} />
  </Toi></Camera>},
  // 085 Сырым мен немересі Төлеуді атқа көтереді; Айша мен Ақжол күледі
  {s: '085', r: () => { const k = sm((F() - wf('085', 'Тек')) / 40); return <Camera z={[1.15, 1.2]} focus={[1000, 600]}><Toi race>
    <Horse x={1200} y={1010} s={0.5} facing={-1} head={30} coat="#B8A080" saddle="kz" bridle reins="down" name="th" tailSwish={1} />
    <Toleu60 x={1060} y={Y - k * 36} s={SC} yaw={30} lookAt={1300} emo={[[0, 'proud'], [wf('085', 'Тек'), 'embarrassed'], [wf('085', 'Өзім'), 'laugh']]} A={{sh: 40 + k * 90, el: 30, hand: 'open'}} B={{sh: 65, el: 15, hand: 'grip'}} />
    <Syrym38 x={900} y={Y} s={SC} yaw={30} lookAt={1060} hinge={12} emo="laugh" A={{sh: 70, el: 30, hand: 'open'}} B={{sh: 60, el: 40, hand: 'open'}} />
    <Son10 x={1460} y={Y} s={SC} yaw={-30} lookAt={1100} emo="laugh" A={{sh: 120, el: 20, hand: 'open'}} />
    <Aisha65 x={420} y={Y} s={SC} yaw={30} lookAt={1100} emo="laugh" />
    <Akzhol74 x={620} y={Y} s={SC} yaw={30} lookAt={1100} emo="laugh" />
  </Toi></Camera>; }},
  // E18 ТӨЛЕУ «Ой-ой-ой!» — ат кенет шауып кетеді, Төлеу мойнына жабысады
  {s: 'E18', r: () => <><Camera z={[1.3, 1.3]} focus={[960, 600]} shake={[2]}><Toi>
    <Ride who={Toleu60} x={1200 - F() * 9} y={1010} s={0.5} facing={-1} walk={3.4} name="th" horse={{coat: '#B8A080', head: -15}} p={{emo: 'scared', lean: 30, A: {sh: 150, el: 40, hand: 'open'}, B: {sh: 80, el: 30, hand: 'grip'}}} />
    <Aisha65 x={420} y={Y} s={SC} yaw={30} lookAt={900} emo="laugh" />
    <Akzhol74 x={620} y={Y} s={SC} yaw={30} lookAt={900} emo="laugh" A={{sh: 40, el: 120, hand: 'open'}} />
  </Toi></Camera></>},
];
