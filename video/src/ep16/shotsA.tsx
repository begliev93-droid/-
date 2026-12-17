// 0. Ілмек + 1. Жаңа қоныс + 2. «Қазақ» деген ат (001–036)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {EsenTent, Tu} from '../ep14/props14';
import {HMap, Stamp, Book, YurtFrame} from '../ep14/sets14';
import {Orda} from '../ep14/shotsA';
import {Folk} from '../ep14/kosh14';
import {Sepia, Tostagan} from '../ep15/sets15';
import {Aul, TallGrass, HayStack, Grave, Reeds, Fish, Scythe} from './sets16';
import {Kerey, Zhanibek, AkzholK as Akzhol, Ana, EsenBuga, Guard14, Zholbasshy, Toleu, Qarabai, Qutlyq, MogBoy1, MogBoy2, Ride, Y, SC} from './common16';

export const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
const Stick: React.FC = () => <path d="M 0 -120 L 0 300" transform="rotate(30)" stroke="#5A3A1E" strokeWidth={8} strokeLinecap="round" />;
const run = (x0: number, v: number) => x0 + F() * v;
// Шу жағасы: өзен алдында, қамыс шоғырлары
export const Bank: React.FC<{t?: 'day' | 'sunset' | 'dawn'; id?: string; children?: React.ReactNode; n?: number}> = ({t = 'day', id = 'bk', children, n = 3}) => <Aul t={t} id={id} n={n} far={6}>
  <Reeds x={120} y={720} s={0.7} /><Reeds x={1820} y={730} s={0.8} />
  {children}
</Aul>;
// шалғын + жылқылар + төбеде зират
export const Meadow: React.FC<{id?: string; trampled?: number; children?: React.ReactNode; grave?: boolean; herd?: boolean}> = ({id = 'md', trampled = 0, children, grave = true, herd = true}) => { const f = F();
  return <Aul t="day" id={id} n={0} far={5}>
    {grave && <Grave x={1600} y={640} s={0.55} />}
    {herd && [0, 1, 2, 3].map((i) => <Horse key={i} x={760 + i * 150 + Math.sin(f * 0.02 + i) * 10} y={800 + (i % 2) * 40} s={0.32} facing={i % 2 ? 1 : -1} head={70} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226'][i]} saddle="none" bridle={false} reins="none" name={'mh' + i} tailSwish={1} />)}
    <TallGrass y0={780} trampled={trampled} seed={3} />
    {children}
  </Aul>; };

export const shotsA: ShotDef[] = [
  // 001 Шу алқабы таңертең: ақ үйлер, түтін, жылқы; камера баяу жақындайды
  {s: '001', r: () => <Camera z={[1.0, 1.15]} focus={[960, 640]}><Aul t="dawn" id="a1" n={6} far={10}>
    {[0, 1, 2].map((i) => <Horse key={i} x={400 + i * 520} y={900 + (i % 2) * 40} s={0.34} facing={i % 2 ? -1 : 1} head={70} coat={['#6A4428', '#2A1E18', '#9A7A52'][i]} saddle="none" bridle={false} reins="none" name={'h1' + i} tailSwish={1} />)}
  </Aul></Camera>},
  // 002 Есен-Бұғаның ордасы: хан тақта, Керей мен Жәнібек алдында
  {s: '002', r: () => <Camera z={[1.05, 1.12]} focus={[960, 600]}><EsenTent>
    <EsenBuga x={960} y={830} s={0.9} pose="sitThrone" yaw={0} lookAt={960} emo="suspicious" A={{sh: 25, el: 50, hand: 'relax'}} B={{sh: 25, el: 50, hand: 'relax'}} />
    <Guard14 x={360} y={Y} s={SC} yaw={20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} /><Guard14 x={1560} y={Y} s={SC} yaw={-20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <Kerey x={720} y={Y + 40} s={SC * 1.08} yaw={150} lookAt={960} emo="calm" /><Zhanibek x={1200} y={Y + 40} s={SC * 1.08} yaw={-150} lookAt={960} emo="determined" />
  </EsenTent></Camera>},
  // 003 ЕСЕН-БҰҒА: «Шу мен Қозыбасы — сендердікі. Бірақ…» — саусағын көтереді
  {s: '003', r: () => <><Camera z={[1.7, 1.75]} focus={[960, 520]}><EsenTent>
    <EsenBuga x={960} y={830} s={0.95} pose="sitThrone" yaw={-12} lookAt={600} emo={[[0, 'calm'], [wf('003', 'Бірақ'), 'stern']]} A={{sh: [[0, 25], [wf('003', 'Бірақ'), 70]], el: [[0, 50], [wf('003', 'Бірақ'), 60]], hand: 'point'}} B={{sh: 25, el: 50, hand: 'relax'}} />
  </EsenTent></Camera><NameTag name="ЕСЕН-БҰҒА ХАН" role="Моғолстан билеушісі" at={10} dur={100} c="#E2B83A" /></>},
  // 004 КЕРЕЙ қолын кеудесіне қойып, басын иеді
  {s: '004', r: () => <Camera z={[1.7, 1.75]} focus={[900, 540]}><EsenTent>
    <Zhanibek x={1250} y={Y} s={SC} yaw={30} lookAt={1700} emo="determined" />
    <Kerey x={880} y={Y} s={SC} yaw={30} lookAt={1600} pitch={[[0, 0], [wf('004', 'Бізге'), 0.18]]} emo="calm" A={{sh: 35, el: 105, ab: 15, hand: 'chest'}} />
  </EsenTent></Camera>},
  // 005 КАРТА: Шу мен Қозыбасы жасыл; ДЕРЕК
  {s: '005', r: () => <><HMap hi={['mog', 'chu']} route={1} pins={['chu', 'kozy']} zoom={[1250, 620, 1.3 + Math.min(1, F() / 200) * 0.4]} /><KeyWord text="ШУ · ҚОЗЫБАСЫ" at={wf('005', 'Шу мен')} dur={110} y={170} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>},
  // 006 КАРТА: батыс шетінде «қалқан», батыстан Әбілқайырдың қаупі, шығыста Жүніс
  {s: '006', r: () => { const k = Math.min(1, F() / 90); return <><HMap hi={['mog', 'chu', 'dk']} pins={['chu', 'kozy']} arrows={k > 0.2 ? [[620, 380, 620 + 560 * k, 380 + 200 * k, '#B82A2A']] : []} zoom={[1150, 560, 1.15]} />
    <g transform="translate(1270,610)" opacity={k}><path d="M 0 -70 L 56 -50 L 50 20 Q 30 60 0 76 Q -30 60 -50 20 L -56 -50 Z" fill="#2E6AB0" stroke="#16100C" strokeWidth={5} opacity={0.85} /><path d="M 0 -40 L 0 40 M -26 0 L 26 0" stroke="#F2C860" strokeWidth={8} /></g>
    <KeyWord text="БАТЫС ҚАЛҚАНЫ" at={wf('006', 'қалқаны')} dur={90} y={170} stagger={0} /><KeyWord text="ЖҮНІС ХАН" at={wf('006', 'Жүніс')} dur={70} x={1500} y={300} size={54} stagger={0} /><Stamp kind="дерек" src="тарихшылардың пікірі" /></>; }},
  // 007 ЕСКЕ ТҮСІРУ (сепия): Әбілқайыр ордасында, алдында шабарман тізерлеген
  {s: '007', r: () => <Sepia id="sp7"><Camera z={[1.05, 1.12]} focus={[960, 580]}><Orda ab={{emo: 'stern', lookAt: 900}}>
    <Folk i={71} kind="man" x={1180} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={960} emo="worried" />
  </Orda></Camera></Sepia>},
  // 008 ӘБІЛҚАЙЫР: «Онда Шу бойында-ақ жұтамыз» — жұдырығын түйеді
  {s: '008', r: () => <Sepia id="sp8"><Camera z={[2.3, 2.35]} focus={[960, 470]}><Orda guards={false} ab={{emo: [[0, 'sly'], [wf('008', 'Онда'), 'angry']], yaw: -12, pitch: -0.06, A: {sh: [[0, 30], [wf('008', 'Онда'), 70]], el: [[0, 40], [wf('008', 'Онда'), 100]], hand: 'fist'}}} /></Camera></Sepia>},
  // 009 Шу жағасы: Ақжол мен анасы жаңа тігілген үйдің алдында
  {s: '009', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><Bank id="a9" n={4}>
    <Akzhol x={760} y={Y} s={SC} yaw={30} lookAt={1600} emo="calm" /><Ana x={1060} y={Y} s={SC} yaw={20} lookAt={1600} emo="calm" />
  </Bank></Camera>},
  // 010 АҚЖОЛ қуанып, өзенді нұсқайды
  {s: '010', r: () => <Camera z={[1.6, 1.65]} focus={[900, 560]}><Bank id="a9" n={4}>
    <Ana x={1180} y={Y} s={SC} yaw={-30} lookAt={800} emo="warm" />
    <Akzhol x={800} y={Y - Math.max(0, Math.sin(F() * 0.22)) * 24 * (F() < 40 ? 1 : 0)} s={SC} yaw={[[0, 35], [wf('010', 'Енді су'), -25]]} lookAt={1180} emo="joy" A={{sh: [[0, 20], [8, 95]], el: [[0, 20], [8, 5]], hand: 'open'}} B={{sh: [[0, 15], [10, 120]], el: 20, hand: 'open'}} />
  </Bank></Camera>},
  // 011 АНАСЫ: «Асықпа, балам…» — күлімсіреп, бірақ байсалды
  {s: '011', r: () => <Camera z={[2.1, 2.15]} focus={[1100, 520]}><Bank id="a9" n={4}>
    <Ana x={1120} y={Y} s={SC} yaw={-30} lookAt={700} emo={[[0, 'warm'], [wf('011', 'Бірақ'), 'worried']]} A={{sh: [[0, 15], [20, 55]], el: 40, hand: 'palmUp'}} />
  </Bank></Camera>},
  // 012 алқаптың панорамасы → заставка
  {s: '012', r: () => <Camera z={[1.25, 1.0]} focus={[960, 600]}><Aul t="sunset" id="a12" n={7} far={12} /></Camera>},
  // 013 киіз үй тігу: кереге, уық, шаңырақ көтеріледі
  {s: '013', r: () => { const k = Math.min(1, F() / 120); return <Camera z={[1.2, 1.25]} focus={[960, 620]}><Aul t="day" id="a13" n={3} far={6}>
    <YurtFrame x={960} y={900} s={1.0} raise={k} />
    <Folk i={131} kind="man" x={700} y={Y} s={SC} yaw={30} lookAt={960} emo="determined" A={{sh: [[0, 120], [60, 150]], el: 20, hand: 'grip'}} B={{sh: 140, el: 20, hand: 'grip'}} />
    <Folk i={132} kind="man" x={1220} y={Y} s={SC} yaw={-30} lookAt={960} emo="determined" A={{sh: [[0, 120], [60, 150]], el: 20, hand: 'grip'}} B={{sh: 140, el: 20, hand: 'grip'}} />
    <Folk i={133} kind="woman" x={420} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={30} lookAt={960} emo="joy" />
    <Folk i={134} kind="boy" x={run(1500, -1.2)} y={Y} s={SC} pose="run" walkSp={0.2} yaw={-40} emo="joy" />
  </Aul></Camera>; }},
  // 014 ТӨЛЕУ өзен жағасында секіреді: «суда балық ойнап жүр!»
  {s: '014', r: () => { const f = F(); return <Camera z={[1.5, 1.55]} focus={[960, 620]}><Bank id="a14" n={2}>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1100 + i * 180 + Math.sin(f * 0.1 + i) * 30},${672 + Math.abs(Math.sin(f * 0.15 + i * 2)) * -40})`}><Fish s={0.5} r={-20 + Math.sin(f * 0.2 + i) * 20} /></g>)}
    <Toleu x={900} y={Y - Math.max(0, Math.sin(f * 0.25)) * 40} s={SC} yaw={30} lookAt={1300} emo="joy" A={{sh: 85, el: 5, hand: 'point'}} B={{sh: [[0, 20], [8, 140]], el: 20, hand: 'open'}} />
  </Bank></Camera>; }},
  // 015 АҚЖОЛ баланың белбеуінен ұстап қалады
  {s: '015', r: () => <Camera z={[1.7, 1.75]} focus={[940, 600]}><Bank id="a14" n={2}>
    <Toleu x={1060} y={Y} s={SC} yaw={[[0, 35], [20, -20]]} lookAt={760} lean={8} emo={[[0, 'joy'], [20, 'surprised']]} />
    <Akzhol x={760} y={Y} s={SC} yaw={35} lookAt={1060} lean={-6} emo="worried" A={{sh: 55, el: 30, hand: 'grip'}} B={{sh: 40, el: 60, hand: 'point'}} />
  </Bank></Camera>},
  // 016 жылқы үйірі биік шөпті таптап жүр
  {s: '016', r: () => <Camera z={[1.25, 1.3]} focus={[960, 680]}><Meadow id="a16" trampled={Math.min(1, F() / 90)} /></Camera>},
  // 017 ҚҰТЛЫҚ жүгіріп келеді (NameTag)
  {s: '017', r: () => <><Camera z={[1.3, 1.35]} focus={[1000, 640]}><Meadow id="a16" trampled={1}>
    <Qutlyq x={run(1700, -3)} y={Y} s={SC} pose="run" walkSp={0.2} yaw={-40} emo="angry" A={{sh: 60, el: 40, hand: 'hold'}} item={<Stick />} />
  </Meadow></Camera><NameTag name="ҚҰТЛЫҚ" role="моғол малшысы (жиынтық бейне)" at={wf('017', 'Құтлық') - 10} dur={130} align="right" /></>},
  // 018 ҚҰТЛЫҚ таяғын сілтеп, жылқыны қуады
  {s: '018', r: () => { const f = F(); return <Camera z={[1.6, 1.65]} focus={[1000, 600]}><Meadow id="a16" trampled={1} herd={false}>
    <Horse x={run(600, -1.5)} y={900} s={0.5} facing={-1} walk={1} head={20} coat="#6A4428" saddle="none" bridle={false} reins="none" name="h18" />
    <Qutlyq x={1100} y={Y} s={SC} yaw={-35} lookAt={500} emo="angry" A={{sh: 90 + Math.sin(f * 0.4) * 40, el: 20, hand: 'hold'}} item={<Stick />} B={{sh: 40, el: 70, hand: 'fist'}} />
  </Meadow></Camera>; }},
  // 019 ҚАРАБАЙ атпен келіп, кеудесін керіп тұрады
  {s: '019', r: () => <Camera z={[1.35, 1.4]} focus={[960, 560]}><Meadow id="a16" trampled={1} herd={false}>
    <Qutlyq x={1350} y={Y} s={SC} yaw={-35} lookAt={700} emo="angry" A={{sh: 25, el: 25, hand: 'hold'}} item={<Stick />} />
    <Ride who={Qarabai} x={Math.min(700, run(300, 4))} y={990} s={0.72} walk={F() < 100 ? 1 : 0} name="qr19" horse={{coat: '#3A2418'}} p={{emo: 'angry', lookAt: 1350, A: {sh: [[0, 20], [60, 75]], el: 40, hand: 'point'}}} />
  </Meadow></Camera>},
  // 020 ҚҰТЛЫҚ төбедегі ескі зиратты нұсқайды
  {s: '020', r: () => <Camera z={[1.4, 1.45]} focus={[1200, 560]}><Meadow id="a16" trampled={1} herd={false}>
    <Qutlyq x={1100} y={Y} s={SC} yaw={[[0, -30], [wf('020', 'зиратын') - 10, 35]]} lookAt={1600} emo={[[0, 'angry'], [wf('020', 'Мен осы'), 'sad']]} A={{sh: [[0, 25], [wf('020', 'зиратын'), 110]], el: 5, hand: 'point'}} />
  </Meadow></Camera>},
  // 021 екі жақта жігіттер; жұрт шуы жоқ
  {s: '021', r: () => <Camera z={[1.2, 1.25]} focus={[960, 620]}><Meadow id="a16" trampled={1} herd={false}>
    {[0, 1, 2].map((i) => <Folk key={'a' + i} i={210 + i} kind="man" x={260 + i * 140} y={Y - (i % 2) * 20} s={SC * (0.92 + (i % 2) * 0.05)} yaw={35} lookAt={1500} emo="angry" A={{sh: 30, el: 60, hand: 'fist'}} />)}
    {[0, 1, 2].map((i) => <Folk key={'b' + i} i={220 + i} kind={i === 1 ? 'oldman' : 'man'} x={1380 + i * 140} y={Y - (i % 2) * 20} s={SC * (0.92 + (i % 2) * 0.05)} yaw={-35} lookAt={400} emo="angry" A={{sh: 30, el: 60, hand: 'fist'}} />)}
    <Qarabai x={720} y={Y} s={SC} yaw={30} lookAt={1250} emo="angry" A={{sh: 20, el: 110, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
    <Qutlyq x={1220} y={Y} s={SC} yaw={-30} lookAt={720} emo="angry" A={{sh: 25, el: 25, hand: 'hold'}} item={<Stick />} />
  </Meadow></Camera>},
  // 022 КЕРЕЙ атпен ортаға келеді: «Қарабай, тоқта»
  {s: '022', r: () => <Camera z={[1.3, 1.35]} focus={[960, 600]}><Meadow id="a16" trampled={1} herd={false}>
    <Qarabai x={560} y={Y} s={SC} yaw={30} lookAt={960} emo={[[0, 'angry'], [30, 'surprised']]} />
    <Qutlyq x={1420} y={Y} s={SC} yaw={-30} lookAt={960} emo="angry" A={{sh: 25, el: 25, hand: 'hold'}} item={<Stick />} />
    <Ride who={Kerey} x={Math.min(960, run(600, 5))} y={1000} s={0.72} walk={F() < 70 ? 1 : 0} name="kr22" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'stern', lookAt: 560, A: {sh: [[0, 20], [70, 80]], el: 10, hand: 'open'}}} />
  </Meadow></Camera>},
  // 023 КЕРЕЙ аттан түсіп, Құтлыққа құрметпен қарайды
  {s: '023', r: () => <Camera z={[1.6, 1.65]} focus={[1050, 560]}><Meadow id="a16" trampled={1} herd={false}>
    <Horse x={600} y={990} s={0.7} facing={1} coat="#E0D8C8" mane="#6A6458" saddle="kz" bridle head={15} name="kh23" />
    <Kerey x={920} y={Y} s={SC} yaw={30} lookAt={1300} pitch={0.08} emo="warm" A={{sh: 35, el: 105, ab: 15, hand: 'chest'}} />
    <Qutlyq x={1300} y={Y} s={SC} yaw={-30} lookAt={920} emo={[[0, 'suspicious'], [40, 'surprised']]} A={{sh: 25, el: 25, hand: 'hold'}} item={<Stick />} />
  </Meadow></Camera>},
  // 024 ҚҰТЛЫҚ таяғын түсіреді; жымияды
  {s: '024', r: () => <Camera z={[2.0, 2.05]} focus={[1180, 530]}><Meadow id="a16" trampled={1} herd={false}>
    <Qutlyq x={1200} y={Y} s={SC} yaw={-30} lookAt={800} emo={[[0, 'suspicious'], [wf('024', 'көршім'), 'warm']]} A={{sh: [[0, 25], [30, 8]], el: [[0, 25], [30, 10]], hand: 'hold'}} item={<Stick />} B={{sh: [[0, 10], [wf('024', 'көршіме'), 60]], el: 30, hand: 'palmUp'}} />
  </Meadow></Camera>},
  // 025 Қарабай орақпен шөп шабады; Құтлық қамысты нұсқайды
  {s: '025', r: () => { const f = F(); return <Camera z={[1.3, 1.35]} focus={[960, 640]}><Aul t="day" id="a25" n={0} far={4}>
    <Reeds x={1600} y={760} s={0.9} n={18} />
    <HayStack x={420} y={860} s={0.6} />
    <Qarabai x={760} y={Y} s={SC} yaw={30} lean={10} emo="determined" A={{sh: 40 + Math.sin(f * 0.18) * 35, el: 30, hand: 'hold'}} item={<Scythe r={20} />} B={{sh: 60 + Math.sin(f * 0.18) * 30, el: 40, hand: 'grip'}} />
    <Qutlyq x={1280} y={Y} s={SC} yaw={[[0, -30], [wf('025', 'Ал Құтлық'), 35]]} lookAt={1700} emo="warm" A={{sh: [[0, 20], [wf('025', 'Ал Құтлық'), 95]], el: 5, hand: 'point'}} />
    <TallGrass y0={900} n={60} seed={9} />
  </Aul></Camera>; }},
  // 026 1-САБАҚ: Қарабай мен Құтлық пішен маясының жанында қымыз ішеді
  {s: '026', r: () => <Camera z={[1.35, 1.4]} focus={[960, 680]}><Aul t="sunset" id="a26" n={0} far={4}>
    <HayStack x={960} y={800} s={0.9} />
    <Qarabai x={720} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1200} emo="warm" A={{sh: [[0, 40], [60, 75]], el: [[0, 70], [60, 110]], hand: 'hold'}} item={<Tostagan r={100} s={0.8} />} />
    <Qutlyq x={1200} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={720} emo="joy" A={{sh: 45, el: 80, hand: 'hold'}} item={<Tostagan r={95} s={0.8} />} />
  </Aul></Camera>},
  // 027 ЖОЛБАСШЫ таяғына сүйеніп, басын изейді
  {s: '027', r: () => <Camera z={[2.0, 2.05]} focus={[900, 540]}><Aul t="sunset" id="a26" n={0} far={4}>
    <HayStack x={1500} y={800} s={0.7} />
    <Zholbasshy x={900} y={Y} s={SC} yaw={30} lookAt={1400} pitch={[[0, 0], [20, 0.12], [35, 0], [50, 0.1]]} emo="warm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
  </Aul></Camera>},
  // 028 ҚАРАБАЙ күліп, Құтлықтың иығынан қағады
  {s: '028', r: () => <Camera z={[1.7, 1.75]} focus={[960, 560]}><Aul t="sunset" id="a26" n={0} far={4}>
    <HayStack x={960} y={800} s={0.9} />
    <Qutlyq x={1150} y={Y} s={SC} yaw={-30} lookAt={800} emo={[[0, 'warm'], [30, 'joy']]} />
    <Qarabai x={800} y={Y} s={SC} yaw={30} lookAt={1150} emo="joy" A={{sh: [[0, 30], [20, 85], [30, 75], [40, 85]], el: 10, hand: 'open'}} />
  </Aul></Camera>},
  // 029 Төлеу көзін сүртіп, Жолбасшыға жүгіріп келеді; алыста балалар
  {s: '029', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><Bank id="a29" n={3}>
    <MogBoy1 x={1650} y={Y - 140} s={SC * 0.7} yaw={-30} lookAt={900} emo="sly" A={{sh: 80, el: 10, hand: 'point'}} />
    <MogBoy2 x={1780} y={Y - 150} s={SC * 0.68} yaw={-30} lookAt={900} emo="joy" />
    <Zholbasshy x={500} y={Y} s={SC} yaw={30} lookAt={1000} emo="calm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Toleu x={run(1300, -3)} y={Y} s={SC} pose="run" walkSp={0.2} yaw={-40} emo={{bi: 0.9, sm: -0.5, lid: 0.6, tear: 0.8}} A={{sh: 40, el: 130, hand: 'fist'}} />
  </Bank></Camera>},
  // 030 ТӨЛЕУ: «Біз қаңғыбаспыз ба?» — ерні дірілдейді
  {s: '030', r: () => <Camera z={[1.8, 1.85]} focus={[880, 600]}><Bank id="a29" n={3}>
    <Zholbasshy x={620} y={Y} s={SC} yaw={30} lookAt={1000} emo="worried" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Toleu x={1000} y={Y} s={SC} yaw={-30} lookAt={620} pitch={-0.1} emo={{bi: 0.9, sm: -0.6, lid: 0.5, tear: 0.7}} A={{sh: [[0, 20], [40, 50]], el: 60, hand: 'palmUp'}} />
  </Bank></Camera>},
  // 031 ЖОЛБАСШЫ баланы жанына отырғызады
  {s: '031', r: () => <Camera z={[1.7, 1.75]} focus={[900, 680]}><Bank id="a29" n={3}>
    <Zholbasshy x={760} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1060} emo="warm" A={{sh: [[0, 30], [30, 80]], el: 20, hand: 'open'}} />
    <Toleu x={1060} y={Math.min(Y, Y - 40 + F() * 2)} s={SC} pose={F() > 25 ? 'sitX' : 'stand'} yaw={-30} lookAt={760} emo={[[0, 'sad'], [60, 'surprised']]} />
  </Bank></Camera>},
  // 032 ДЕРЕК: «Тарих-и Рашиди» — кітап беті
  {s: '032', r: () => <><Book x={960} y={560} s={1} /><KeyWord text="«ҚАЗАҚ»" at={wf('032', 'қазақ')} dur={100} y={160} size={90} stagger={0} /><Stamp kind="дерек" src="М. Х. Дулати, «Тарих-и Рашиди»" /></>},
  // 033 ЖОЛБАСШЫ өзенге қарайды; күн батып барады
  {s: '033', r: () => <Camera z={[1.6, 1.65]} focus={[900, 620]}><Bank t="sunset" id="a33" n={3}>
    <Zholbasshy x={800} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1600} emo="warm" A={{sh: [[0, 20], [40, 60]], el: 40, hand: 'palmUp'}} />
    <Toleu x={1060} y={Y} s={SC} pose="sitX" yaw={-20} lookAt={800} emo="surprised" />
  </Bank></Camera>},
  // 034 ТӨЛЕУ кеудесін керіп тұрады
  {s: '034', r: () => <Camera z={[2.0, 2.05]} focus={[1000, 560]}><Bank t="sunset" id="a33" n={3}>
    <Toleu x={1000} y={Y - Math.min(30, F() * 2)} s={SC} yaw={[[0, -20], [20, 10]]} lookAt={1500} pitch={-0.08} emo={[[0, 'determined'], [wf('034', 'нағыз'), 'proud']]} A={{sh: 20, el: 110, ab: 20, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
  </Bank></Camera>},
  // 035 Төлеу мен моғол балалары жағада; бір балықты бірге көтереді
  {s: '035', r: () => <Camera z={[1.45, 1.5]} focus={[960, 640]}><Bank id="a35" n={2}>
    <Reeds x={1300} y={760} s={0.8} />
    <Toleu x={800} y={Y} s={SC} yaw={30} lookAt={1100} emo="joy" A={{sh: 110, el: 20, hand: 'grip'}} />
    <MogBoy1 x={1100} y={Y} s={SC} yaw={-30} lookAt={800} emo="joy" A={{sh: 110, el: 20, hand: 'grip'}} />
    <MogBoy2 x={1300} y={Y} s={SC} yaw={-30} lookAt={950} emo="laugh" B={{sh: 20, el: 120, hand: 'open'}} />
    <g transform="translate(955,560)"><Fish s={1.4} r={Math.sin(F() * 0.3) * 8} /></g>
  </Bank></Camera>},
  // 036 2-САБАҚ: балалар күліп жүгіреді
  {s: '036', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><Bank id="a36" n={4}>
    <Toleu x={run(400, 2.5)} y={Y} s={SC} pose="run" walkSp={0.22} yaw={40} emo="laugh" />
    <MogBoy1 x={run(220, 2.5)} y={Y - 10} s={SC} pose="run" walkSp={0.22} yaw={40} emo="joy" />
    <MogBoy2 x={run(40, 2.5)} y={Y} s={SC} pose="run" walkSp={0.24} yaw={40} emo="laugh" />
  </Bank></Camera>},
];
