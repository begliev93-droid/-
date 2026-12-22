// 0. Ілмек + 1. Хан ордасы (1512) + 2. Сайрам (1513): 001–021, E01, E02
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {GAIT_V} from '../lib/s2/horse';
import {Jailau, Herd, Caravan20, SairamFar, SairamGate, YurtIn20, Coin, Carpet, Phone, OldPhoto, BrickWall} from './sets20';
import {Manuscript} from '../ep19/sets19';
import {Qasym, Akzhol75, Aisha66, Toleu61, Syrym39, Esen11, Kattabek, Warrior20, Elder20, Folk, Ride20, Light20, Map20, Y, SC, Staff, Whip, Spade, Key, Pouch, Asyq, Yurt20} from './common20';

export const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const LT = (t: any = 'gold', sun: [number, number] = [1500, 250], haze = 0.25, vig = 0.45) => <Light20 id="lt" t={t} sun={sun} haze={haze} vig={vig} />;
// төбе: Төлеу мен Ақжол, төменде көш
const Hill: React.FC<{children?: React.ReactNode}> = ({children}) => <Jailau t="gold" id="hl" horizon={560} mount="alatau" camp="aul" campX={200} fore={false}>
  <Caravan20 y={700} x0={1750} s={0.34} v={0.9} n={9} />
  <path d="M -100 1100 Q 300 800 960 840 Q 1500 860 2020 820 L 2020 1100 Z" fill="#B89A5A" /><path d="M -100 1100 Q 300 800 960 840 Q 1500 860 2020 820" stroke="#8A7040" strokeWidth={4} fill="none" />
  {children}
</Jailau>;
// хан ордасының алды: ақсақалдар, халық (түрлі жас)
const OrdaFront: React.FC<{children?: React.ReactNode; folk?: boolean}> = ({children, folk = true}) => <Jailau t="gold" id="of" horizon={600} mount="alatau" fore>
  <Yurt20 x={980} y={760} s={1.05} orda smoke flag="#2A7AB8" />
  <Yurt20 x={260} y={690} s={0.45} band="#2A6A8A" /><Yurt20 x={1720} y={694} s={0.5} smoke />
  {folk && <>{[[300, 'oldwoman', 0.8], [390, 'man', 0.82], [460, 'girl', 0.78], [1500, 'woman', 0.8], [1580, 'boy', 0.78], [1660, 'oldman', 0.82]].map(([x, k, s], i) => <Folk key={i} i={i + 200} kind={k as any} x={x as number} y={840} s={s as number} yaw={i < 3 ? 40 : -40} lookAt={960} emo="calm" />)}</>}
  {children}
</Jailau>;
const elders = (lookAt: number) => <>{[0, 1, 2].map((i) => <Elder20 key={i} i={i} x={360 + i * 170} y={Y - 10} s={SC * 0.95} yaw={40} lookAt={lookAt} emo={['calm', 'think', 'warm'][i]} A={i === 1 ? {sh: 30, el: 70, hand: 'grip'} : undefined} item={i === 1 ? <Staff r={-10} /> : undefined} />)}
  {[3, 4].map((i) => <Elder20 key={i} i={i} x={1290 + (i - 3) * 190} y={Y - 10} s={SC * 0.95} yaw={-40} lookAt={lookAt} emo={['think', 'calm'][i - 3]} />)}</>;

export const shotsA: ShotDef[] = [
  // 001 «ең қымбат байлығың не?» — алтын, кілем, телефон, ескі фото → далада шауып бара жатқан үйір
  {s: '001', r: () => { const d = D(); const seg = (i: number) => sm((F() - d * i * 0.15) / 12) * (1 - sm((F() - d * (i + 1) * 0.15) / 10)); const herd = sm((F() - d * 0.6) / 20);
    return <><svg width={1920} height={1080}><defs><radialGradient id="sp1"><stop offset="0" stopColor="#5A3A22" /><stop offset="1" stopColor="#120A06" /></radialGradient></defs><rect width={1920} height={1080} fill="url(#sp1)" /></svg>
      {[<Coin s={1.2} r={F() * 0.6} />, <Carpet s={1.1} />, <Phone s={1.2} />, <OldPhoto s={1.3} r={-4} />].map((el, i) => <g key={i} opacity={seg(i)} transform={`translate(960,${540 + (1 - seg(i)) * 30}) scale(${0.85 + seg(i) * 0.15})`}>{el}</g>)}
      <g opacity={herd}><Camera z={[1.0, 1.08]} focus={[960, 600]}><Jailau t="gold" id="h1" horizon={600} mount="alatau" rays={0.8}>
        <Herd x0={200} y0={700} n={12} s={0.34} gait="gallop" seed={3} spread={1800} wrap={2600} dust />
        <Herd x0={500} y0={860} n={5} s={0.52} gait="gallop" seed={9} spread={1600} wrap={2800} dust /></Jailau></Camera>{LT('gold', [1500, 250], 0.4)}</g></>; }},
  // 002 қолжазба ашылады: «оның сөзін бір жігіт жазып қалдырды»
  {s: '002', r: () => <><Camera z={[1.25, 1.4]} focus={[960, 600]}><YurtIn20 id="y2" night lamp={[1320, 760]} chest={false}>
    <Manuscript x={900} y={720} s={1.6} mini="none" write={sm(F() / (D() * 0.8))} /></YurtIn20></Camera>{LT('night', [1320, 700], 0, 0.6)}</> },
  // 003 Қасым хан ақ боз атта, таң; бейдж
  {s: '003', r: () => <><Camera z={[1.05, 1.18]} focus={[900, 640]}><Jailau t="dawn" id="j3" horizon={640} mount="alatau" rays={1} camp="orda" campX={420} pan={F() * GAIT_V.walk * 0.88}>
    <Ride20 who={Qasym} x={900} y={960} s={0.88} gait="walk" name="q3" horse={{coat: '#E2DCD0', points: 'self', dapple: true, mane: '#F2EEE6', blaze: 'none'}} p={{emo: 'calm', lookAt: 1400}} />
    {[0, 1].map((i) => <Ride20 key={i} who={(p: any) => <Warrior20 i={i} {...p} />} x={600 - i * 260} y={930 - i * 20} s={0.74} gait="walk" name={'w3' + i} horse={{coat: ['#5A3A26', '#2A1E18'][i]}} p={{emo: 'stern'}} />)}
  </Jailau></Camera>{LT('dawn', [420, 520], 0.35)}</> },
  // 004 Төлеу төбеден көшке нұсқайды
  {s: '004', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 560]}><Hill>
    <Toleu61 x={620} y={1000} s={SC} yaw={60} lookAt={1600} emo={[[0, 'surprised'], [wf('004', 'Осылай'), 'worried']]} A={{sh: [[0, 20], [8, 95]], el: 8, hand: 'point'}} B={{sh: 20, el: 40, hand: 'relax'}} />
  </Hill></Camera>{LT()}<NameTag name="ТӨЛЕУ" role="кәрізші шебер, 61 жаста" at={8} /></> },
  // E01 Төлеу: «Ойпыр-ай!»
  {s: 'E01', r: () => <><Camera z={[1.7, 1.75]} focus={[640, 640]}><Hill>
    <Toleu61 x={620} y={1000} s={SC} yaw={45} lookAt={1600} emo="shock" A={{sh: 150, el: 40, hand: 'open'}} B={{sh: 150, el: 40, hand: 'open'}} pitch={-0.1} />
  </Hill></Camera>{LT()}</> },
  // 005 Ақжол таяғына сүйеніп, көшке қарап жымияды
  {s: '005', r: () => <><Camera z={[1.1, 1.16]} focus={[860, 600]}><Hill>
    <Toleu61 x={560} y={1000} s={SC} yaw={50} lookAt={1000} emo="worried" />
    <Akzhol75 x={1060} y={1000} s={SC} yaw={30} lookAt={1700} emo={[[0, 'calm'], [wf('005', 'Ел'), 'warm']]} A={{sh: 18, el: 28, hand: 'grip'}} item={<g transform="translate(0,-90)"><Staff r={-6} /></g>} />
  </Hill></Camera>{LT()}<NameTag name="АҚЖОЛ" role="ақсақал, 75 жаста" at={8} align="right" /></> },
  // 006 КАРТА: хандық кеңейеді
  {s: '006', r: () => <Map20 khanGrow={sm(F() / (D() * 0.8))} pins={['sygnak', 'sauran', 'turk', 'ulytau', 'chu', 'taraz', 'saray']} hi={['chu']} zoom={[1000, 520, 1.0]} zoom2={[1080, 540, 1.12]} zk={F() / D()} tag="1512 · шекара — шамамен" /> },
  // 007 Қасым хан ақсақалдардың ортасында
  {s: '007', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 640]}><OrdaFront>{elders(960)}
    <Qasym x={960} y={Y} s={SC} yaw={0} emo={[[0, 'calm'], [wf('007', 'Жайылым'), 'stern']]} A={{sh: [[0, 10], [20, 40], [50, 55]], el: 40, hand: 'palmUp'}} />
  </OrdaFront></Camera>{LT()}<NameTag name="ҚАСЫМ ХАН" role="Қазақ хандығының ханы, ≈67 жаста" at={10} c="#3A9A5A" /></> },
  // 008 Сырым (сауытты жүзбасы) алаңдап айтады
  {s: '008', r: () => <><Camera z={[1.35, 1.4]} focus={[1000, 620]}><OrdaFront folk={false}>{elders(1200)}
    <Qasym x={1320} y={Y} s={SC} yaw={-40} lookAt={700} emo="think" />
    <Syrym39 x={760} y={Y} s={SC} yaw={45} lookAt={1320} emo="worried" A={{sh: 30, el: 60, hand: 'open'}} />
  </OrdaFront></Camera>{LT()}<NameTag name="СЫРЫМ" role="Ақжолдың ұлы, жүзбасы" at={8} /></> },
  // 009 Қасым қамшымен жерге сызық сызады; жаршы атқа қонып, шаба жөнеледі
  {s: '009', r: () => { const g = wf('009', 'Бұл сөз'); const rd = F() - g; return <><Camera z={[1.1, 1.15]} focus={[960, 620]}><OrdaFront folk={false}>{elders(960)}
    {rd > -20 && <Ride20 who={(p: any) => <Warrior20 i={4} {...p} />} x={1300 + Math.max(0, rd) * 22} y={830} s={0.55} gait={rd > 0 ? 'gallop' : 'stand'} name="jr" horse={{coat: '#3A2A20', dust: true}} p={{emo: 'determined'}} />}
    <Qasym x={960} y={Y} s={SC} yaw={20} lookAt={1300} emo="stern" A={{sh: [[0, 20], [20, 70], [40, 40], [60, 70]], el: [[0, 30], [40, 10]], hand: 'grip'}} item={<Whip />} hinge={8} />
    <path d={`M 860 1040 L ${860 + Math.min(1, F() / 50) * 260} 1050`} stroke="#5A3A1E" strokeWidth={6} strokeLinecap="round" />
  </OrdaFront></Camera>{LT()}</>; }},
  // 010 Төлеу күрегін иығына салып, жаңа келгендерге қарай жүгіреді
  {s: '010', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Jailau t="gold" id="j10" horizon={600} mount="alatau" camp="aul">
    {[1250, 1500, 1720].map((x, i) => <g key={i}><Folk i={300 + i} kind={(['man', 'woman', 'boy'] as const)[i]} x={x} y={860 + i * 10} s={0.85} yaw={-30} emo="calm" pose={i === 2 ? 'walk' : 'stand'} /></g>)}
    <Toleu61 x={300 + F() * 4} y={Y} s={SC} yaw={70} pose="run" walkSp={0.32} emo="joy" A={{sh: 160, el: 150, hand: 'grip'}} item={<Spade r={180} />} />
  </Jailau></Camera>{LT()}</> },
  // 011 Есен бұртиып келеді, бос дорба
  {s: '011', r: () => <><Camera z={[1.25, 1.3]} focus={[900, 680]}><OrdaFront folk={false}>
    <Aisha66 x={1240} y={Y} s={SC} yaw={-35} lookAt={800} emo="warm" />
    <Esen11 x={500 + Math.min(F(), 60) * 4.5} y={Y} s={SC} yaw={50} pose={F() < 60 ? 'walk' : 'stand'} lookAt={1240} emo="sad" A={{sh: 40, el: 50, hand: 'hold'}} item={<Pouch empty />} />
  </OrdaFront></Camera>{LT()}<NameTag name="ЕСЕН" role="Сырымның ұлы, 11 жаста" at={8} /></> },
  // 012 Айша немересінің басынан сипайды
  {s: '012', r: () => <><Camera z={[1.55, 1.6]} focus={[1000, 650]}><OrdaFront folk={false}>
    <Esen11 x={830} y={Y} s={SC} yaw={40} lookAt={1240} pitch={-0.15} emo={[[0, 'sad'], [wf('012', 'Олар'), 'calm']]} />
    <Aisha66 x={1080} y={Y} s={SC} yaw={-40} lookAt={830} pitch={0.15} emo="warm" A={{sh: [[0, 60], [10, 95], [30, 85], [50, 95]], el: [[0, 50], [10, 40]], hand: 'open'}} />
  </OrdaFront></Camera>{LT()}<NameTag name="АЙША" role="Ақжолдың жұбайы, 66 жаста" at={8} align="right" /></> },
  // 013 Ақжол: ескі мен жаңа ауылдың балалары бірге асық ойнайды
  {s: '013', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 680]}><OrdaFront folk={false}>
    <Akzhol75 x={1560} y={Y} s={SC} yaw={-40} lookAt={800} emo="warm" A={{sh: 18, el: 28, hand: 'grip'}} item={<g transform="translate(0,-90)"><Staff r={-6} /></g>} />
    {[[560, 'boy', 40, 'crouch'], [740, 'girl', -30, 'stand'], [900, 'boy', -40, 'crouch'], [1100, 'boy', -40, 'stand']].map(([x, k, yw, ps], i) => <Folk key={i} i={500 + i} kind={k as any} x={x as number} y={Y - 30} s={SC * 0.95} yaw={yw as number} lookAt={740} pose={ps as any} emo={i % 2 ? 'joy' : 'laugh'} A={ps === 'crouch' ? {sh: 80, el: 20, hand: 'pinch'} : {sh: 40, el: 60, hand: 'open'}} />)}
    {[0, 1, 2, 3, 4].map((i) => <Asyq key={i} x={680 + i * 40} y={995 + (i % 2) * 6} s={1.4} r={i * 30 + F() * (i === 2 ? 6 : 0)} />)}
  </OrdaFront></Camera>{LT()}</> },
  // 014 1-сабақ: балалар бірге ойнайды (жалпы план)
  {s: '014', r: () => <><Camera z={[1.0, 1.05]} focus={[960, 640]}><Jailau t="gold" id="j14" horizon={600} mount="alatau" camp="aul">
    {Array.from({length: 8}).map((_, i) => <Folk key={i} i={520 + i} kind={i % 3 === 0 ? 'girl' : 'boy'} x={420 + i * 150 + Math.sin(F() * 0.05 + i) * 30} y={900 + (i % 2) * 40} s={0.95} yaw={i % 2 ? -40 : 40} pose={i % 4 === 1 ? 'run' : 'stand'} emo={i % 2 ? 'joy' : 'laugh'} />)}
  </Jailau></Camera>{LT()}</> },
  // 015 Сайрам: қабырға, күмбездер, бақтар; ЖЫЛ 1513
  {s: '015', r: () => <><Camera z={[1.0, 1.1]} focus={[920, 560]}><SairamFar id="s15" t="gold">
    {[0, 1, 2, 3].map((i) => <Ride20 key={i} who={(p: any) => i === 0 ? <Qasym {...p} /> : <Warrior20 i={i} {...p} />} x={250 + F() * GAIT_V.walk * 0.5 + i * 200} y={980 - (i % 2) * 40} s={0.5} gait="walk" name={'s15' + i} horse={{coat: ['#E2DCD0', '#5A3A26', '#2A1E18', '#8A5A34'][i], points: i === 0 ? 'self' : 'black'}} p={{emo: 'calm'}} />)}
  </SairamFar></Camera>{LT('gold', [1500, 250], 0.35)}</> },
  // 016 КАРТА: Сайрам — Ташкент — Самарқанд, керуен жолы
  {s: '016', r: () => <Map20 pins={['sairam', 'tashkent', 'samar', 'bukhara', 'turk', 'otyrar']} hi={['sairam']} zoom={[880, 820, 2.0]} routes={[{pts: [[42.3, 69.77], [41.31, 69.28], [40.4, 68.0], [39.65, 66.96]], prog: sm(F() / (D() * 0.7)), c: '#C8862A'}]} tag="керуен жолы" /> },
  // 017 Қаттабек қақпа алдында кілтті ұсынады
  {s: '017', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 620]}><SairamGate id="g17" open={0.1}>
    <Kattabek x={1180} y={Y} s={SC} yaw={-40} lookAt={760} hinge={6} emo={[[0, 'pleading'], [wf('017', 'Тек'), 'worried']]} A={{sh: [[0, 30], [14, 70]], el: 30, hand: 'hold'}} item={<Key r={-90} />} B={{sh: 40, el: 70, hand: 'open'}} />
    <Qasym x={720} y={Y} s={SC} yaw={40} lookAt={1180} emo="calm" />
    <Warrior20 i={0} x={420} y={Y} s={SC} yaw={30} emo="stern" />
  </SairamGate></Camera>{LT('gold', [1600, 180])}<NameTag name="ҚАТТАБЕК" role="Сайрамның билеушісі" at={8} align="right" c="#3A8AAA" /></> },
  // 018 Қасым кілтті алмай, Қаттабектің қолын қайта жабады
  {s: '018', r: () => <><Camera z={[1.45, 1.5]} focus={[960, 640]}><SairamGate id="g17" open={0.1}>
    <Kattabek x={1100} y={Y} s={SC} yaw={-40} lookAt={820} emo={[[0, 'worried'], [wf('018', 'Даланың'), 'joy']]} A={{sh: 70, el: 30, hand: 'hold'}} item={<Key r={-90} />} />
    <Qasym x={820} y={Y} s={SC} yaw={40} lookAt={1100} emo="warm" A={{sh: [[0, 20], [15, 72]], el: 30, hand: 'open'}} />
  </SairamGate></Camera>{LT('gold', [1600, 180])}</> },
  // 019 Сырым әкесіне бұрылады
  {s: '019', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 640]}><SairamGate id="g17" open={0.6} bazaar={0.3}>
    <Syrym39 x={1100} y={Y} s={SC} yaw={-30} lookAt={760} emo="joy" A={{sh: [[0, 10], [10, 80]], el: 40, hand: 'fist'}} />
    <Akzhol75 x={760} y={Y} s={SC} yaw={30} lookAt={1100} emo="calm" A={{sh: 18, el: 28, hand: 'grip'}} item={<g transform="translate(0,-90)"><Staff r={-6} /></g>} />
  </SairamGate></Camera>{LT('gold', [1600, 180])}</> },
  // E02 Сырым күледі
  {s: 'E02', r: () => <><Camera z={[1.8, 1.82]} focus={[1100, 600]}><SairamGate id="g17" open={0.6} bazaar={0.3}>
    <Syrym39 x={1100} y={Y} s={SC} yaw={-30} lookAt={760} emo="laugh" pitch={-0.12} A={{sh: 60, el: 60, hand: 'fist'}} />
  </SairamGate></Camera>{LT('gold', [1600, 180])}</> },
  // 020 Ақжол ашылған қақпаға қарайды; базар жанданады
  {s: '020', r: () => <><Camera z={[1.05, 1.12]} focus={[960, 600]}><SairamGate id="g17" open={sm(F() / 60) * 0.4 + 0.6} bazaar={sm(F() / 90)}>
    <Akzhol75 x={560} y={Y} s={SC} yaw={30} lookAt={960} emo="warm" A={{sh: 18, el: 28, hand: 'grip'}} item={<g transform="translate(0,-90)"><Staff r={-6} /></g>} />
    <Syrym39 x={330} y={Y} s={SC} yaw={40} lookAt={560} emo="think" />
  </SairamGate></Camera>{LT('gold', [1600, 180])}</> },
  // 021 2-сабақ: кірпіш қабырға қаланады, қақпа ашылады
  {s: '021', r: () => { const k = sm(F() / (D() * 0.6)); return <><svg width={1920} height={1080}><defs><linearGradient id="b21" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2D8A8" /><stop offset="1" stopColor="#B88A5A" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#b21)" /></svg>
    <Camera z={[1.0, 1.06]} focus={[960, 600]}><BrickWall k={k} y={980} />
      <g opacity={sm((F() - D() * 0.65) / 20)}><path d="M 860 980 L 860 700 Q 960 640 1060 700 L 1060 980 Z" fill="#FFE8B0" /><path d="M 860 980 L 860 700 Q 960 640 1060 700 L 1060 980" stroke="#5A3A1E" strokeWidth={6} fill="none" /></g></Camera>{LT('gold', [960, 700], 0, 0.5)}</>; }},
];
