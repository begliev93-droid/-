// 0. Ілмек + 1. Құлаған тақ (1469–1471) + 2. Қашқын сұлтан + 3. Неге қала? (001–036)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13, Bazaar13} from '../lib/p2/scenery13';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Tu, Campfire, Dagger, Camel2} from '../ep14/props14';
import {HMap, Stamp} from '../ep14/sets14';
import {Sepia, Betpaq} from '../ep15/sets15';
import {Aul} from '../ep16/sets16';
import {Land} from '../ep13/sets';
import {Council} from '../ep17/sets17';
import {SauranOut, SauranFar, Turkestan, SheikhRoom, Troop, FeltRoll, Qylysh, SnowFall, Poplar} from './sets18';
import {Akzhol, Ana, Toleu, Bekbolat, Qarabai, Kerey, Zhanibek, Erenshi, Mahmud, Buryndyq, Shaybani, ShaybaniBro, Haidar, Sheikh, Mazid, Ride, Folk, Y, SC} from './common18';

const run = (x0: number, v: number) => x0 + F() * v;
const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const Whip: React.FC = () => <g><path d="M 0 -10 L 0 90" stroke="#4A2E18" strokeWidth={8} strokeLinecap="round" /><path d="M 0 90 Q 40 160 10 230" stroke="#2A1A10" strokeWidth={4} fill="none" /></g>;
// кешкі ауыл, от басы (009–012)
export const FireCamp: React.FC<{id?: string; children?: React.ReactNode}> = ({id = 'fc', children}) => <Aul t="sunset" id={id} n={4} far={14}>
  <Campfire x={960} y={990} s={1.1} />
  {children}
</Aul>;
// Төлеу атта, қылыш: dawn, алыста Сауран
const HookPlain: React.FC<{id?: string; children?: React.ReactNode}> = ({id = 'hp', children}) => <Land t="dawn" id={id} horizon={650} mount={false}>
  <SauranFar x={1380} y={660} s={0.42} />
  {[0, 1, 2, 3].map((i) => <Horse key={i} x={160 + i * 140} y={720 + (i % 2) * 10} s={0.12} head={60} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226'][i]} saddle="kz" bridle reins="down" name={'hh' + i} tailSwish={1} />)}
  {children}
</Land>;
// кеңес (026–030): Керей ортада, Жәнібек оңда, ұлдары артта, Қарабай солда
export const Council18: React.FC<{id?: string; k?: object; zh?: object; qa?: object; sons?: boolean; extra?: React.ReactNode}> = ({id = 'c26', k = {}, zh = {}, qa = {}, sons = true, extra}) => <Council id={id}>
  {sons && <><Buryndyq x={760} y={890} s={0.9} yaw={15} lookAt={960} emo="calm" A={{sh: 20, el: 30, hand: 'relax'}} />
    <Erenshi x={1180} y={892} s={0.9} yaw={-15} lookAt={960} emo="determined" />
    <Mahmud x={1400} y={895} s={0.88} yaw={-25} lookAt={960} emo="calm" /></>}
  <Kerey x={960} y={900} s={1.0} pose="sitX" yaw={0} lookAt={960} emo="calm" A={{sh: 25, el: 60, hand: 'relax'}} B={{sh: 25, el: 60, hand: 'relax'}} {...k} />
  <Zhanibek x={1340} y={Y - 30} s={1.05} pose="sitX" yaw={-35} lookAt={960} emo="determined" {...zh} />
  <Qarabai x={520} y={Y - 20} s={1.08} pose="sitX" yaw={35} lookAt={960} emo="stern" {...qa} />
  {extra}
</Council>;

export const shotsA: ShotDef[] = [
  // 001 Сауранның қабырғасы, ор; алыста атты әскер; камера баяу жақындайды
  {s: '001', r: () => <Camera z={[1.0, 1.22]} focus={[960, 470]}><SauranOut id="s1" t="day">
    <Troop x0={-80} y={780} n={7} v={0.6} s={0.55} flag="#2E6AB0" />
  </SauranOut></Camera>},
  // 002 «Күшпен бе, ақылмен бе?» — қақпаға жақын
  {s: '002', r: () => <><Camera z={[1.7, 1.85]} focus={[960, 470]}><SauranOut id="s1" t="day" /></Camera>
    <KeyWord text="КҮШПЕН БЕ?" at={wf('002', 'күшпен')} dur={110} x={480} y={250} size={84} stagger={0} c="#FFD0C0" />
    <KeyWord text="АҚЫЛМЕН БЕ?" at={wf('002', 'ақылмен')} dur={100} x={1440} y={250} size={84} stagger={0} /></>},
  // 003 КАРТА: Сырдария, қалалар жарқырайды
  {s: '003', r: () => { const P = ['sygnak', 'sauran', 'turk', 'sozaq', 'otyrar']; const n = Math.min(5, Math.floor(F() / 22) + 1);
    return <><HMap hi={['syr']} pins={P.slice(0, n)} zoom={[820, 650, 1.35 + Math.min(1, F() / 220) * 0.15]} /><KeyWord text="СЫРДАРИЯ ҚАЛАЛАРЫ" at={20} dur={140} y={170} size={64} stagger={0} /></>; }},
  // E01 ТӨЛЕУ «Һей-һей!» — ат үстінде қылышын көтеріп айқайлайды
  {s: 'E01', r: () => <Camera z={[1.9, 1.95]} focus={[880, 560]}><HookPlain id="hp">
    <Ride who={Toleu} x={900} y={1000} s={0.72} facing={1} name="t4" horse={{coat: '#8A5A34', head: 0}} p={{item: <Qylysh glint={1} />, emo: 'joy', lookAt: 1500, pitch: -0.12, A: {sh: [[0, 60], [8, 165]], el: [[0, 40], [8, 10]], hand: 'hold'}}} />
  </HookPlain></Camera>},
  // 004 ТӨЛЕУ: «Қақпаны бұзасың…» — қылышпен қаланы нұсқайды
  {s: '004', r: () => <><Camera z={[1.45, 1.5]} focus={[1000, 620]}><HookPlain id="hp">
    <Ride who={Toleu} x={900} y={1000} s={0.72} facing={1} name="t4" horse={{coat: '#8A5A34'}} p={{item: <Qylysh />, emo: [[0, 'joy'], [wf('004', 'Қақпаны'), 'proud']], lookAt: 1500, A: {sh: [[0, 150], [wf('004', 'Қақпаны'), 100]], el: [[0, 10], [wf('004', 'Қақпаны'), 5]], hand: 'hold'}}} />
  </HookPlain></Camera><NameTag name="ТӨЛЕУ" role="≈ 20 жаста" at={8} dur={80} c="#3A6A5A" /></>},
  // E02 АҚЖОЛ «Һм-һм...» — күлімсірейді
  {s: 'E02', r: () => <Camera z={[2.1, 2.15]} focus={[640, 560]}><HookPlain id="hp">
    <Akzhol x={640} y={Y} s={SC} yaw={35} lookAt={1100} pitch={-0.06} emo="smile" A={{sh: 20, el: 30, hand: 'relax'}} />
  </HookPlain></Camera>},
  // 005 АҚЖОЛ Төлеудің ат тізгінін ұстайды
  {s: '005', r: () => <><Camera z={[1.4, 1.45]} focus={[860, 620]}><HookPlain id="hp">
    <Ride who={Toleu} x={1000} y={1000} s={0.72} facing={1} name="t4" horse={{coat: '#8A5A34', head: 40}} p={{emo: [[0, 'proud'], [wf('005', 'ертең'), 'surprised']], lookAt: 600, A: {sh: 30, el: 40, hand: 'grip'}}} />
    <Akzhol x={600} y={Y} s={SC} yaw={30} lookAt={1000} emo={[[0, 'smile'], [wf('005', 'Асықпа'), 'warm']]} A={{sh: [[0, 20], [12, 72]], el: [[0, 30], [12, 10]], hand: 'grip'}} B={{sh: 20, el: 40, hand: 'relax'}} />
  </HookPlain></Camera><NameTag name="АҚЖОЛ" role="≈ 33 жаста" at={8} dur={80} x={90} y={300} c="#E8A13A" /></>},
  // 006 [1469] сепия: тақ қайта-қайта ауысады
  {s: '006', r: () => { const who = Math.floor(F() / 40) % 3; return <><Sepia id="sp6"><Camera z={[1.05, 1.12]} focus={[960, 600]}><Orda13 light={0.6}>
    {who === 0 && <Haidar x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="proud" A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40, hand: 'relax'}} />}
    {who === 1 && <Folk i={61} kind="man" x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="worried" />}
    {who === 2 && <Folk i={62} kind="oldman" x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="suspicious" />}
    <Folk i={63} kind="man" x={420} y={Y} s={SC} yaw={20} lookAt={960} emo="stern" A={{sh: 30, el: 100, hand: 'fist'}} />
    <Folk i={64} kind="man" x={1500} y={Y} s={SC} yaw={-20} lookAt={960} emo="suspicious" />
  </Orda13></Camera></Sepia><Stamp kind="дерек" /></>; }},
  // 007 [1469] сепия: Шайх-Хайдар тақта, бектер теріс айналып кетеді
  {s: '007', r: () => <><Sepia id="sp7"><Camera z={[1.05, 1.15]} focus={[960, 600]}><Orda13 light={0.6}>
    <Haidar x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo={[[0, 'proud'], [wf('007', 'Бірақ'), 'worried']]} A={{sh: [[0, 28], [wf('007', 'Бірақ'), 60]], el: [[0, 38], [wf('007', 'Бірақ'), 20]], hand: 'open'}} B={{sh: 26, el: 40, hand: 'relax'}} />
    {[0, 1, 2].map((i) => { const t0 = wf('007', 'Бірақ') + i * 10; const go = F() > t0; return <Folk key={i} i={71 + i} kind={i === 1 ? 'oldman' : 'man'} x={go ? 420 + i * 520 - (F() - t0) * (i === 2 ? -2 : 2) : 420 + i * 540} y={Y - (i === 1 ? 30 : 0)} s={SC * (i === 1 ? 0.92 : 1)}
      pose={go ? 'walk' : 'stand'} walkSp={0.09} yaw={go ? (i === 2 ? 60 : -60) : (i === 2 ? -20 : 20)} lookAt={go ? undefined : 960} emo={go ? 'disgust' : 'stern'} />; })}
  </Orda13></Camera></Sepia><NameTag name="ШАЙХ-ХАЙДАР" role="Әбілқайырдың ұлы, хан" at={wf('007', 'Шайх')} dur={100} c="#8A6A3A" /><Stamp kind="дерек" /></>},
  // 008 КАРТА: төрт жақтан жебелер
  {s: '008', r: () => { const a = (w: string) => F() > wf('008', w); return <><HMap hi={['dk']} zoom={[820, 380, 1.1]}
    arrows={[...(a('Сібір') ? [[1300, 60, 860, 320, '#6A4A8A'] as [number, number, number, number, string]] : []), ...(a('ноғай') ? [[80, 520, 520, 380, '#B85A2A'] as [number, number, number, number, string]] : []), ...(a('Керей') ? [[1300, 620, 920, 430, '#2E6AB0'] as [number, number, number, number, string]] : [])]} />
    <KeyWord text="ИБАҚ — Сібір ханы" at={wf('008', 'Сібір')} dur={160} x={1420} y={200} size={46} stagger={0} />
    <KeyWord text="МҰСА мен ЯМҒҰРШЫ — ноғай" at={wf('008', 'ноғай')} dur={140} x={430} y={760} size={46} stagger={0} />
    <KeyWord text="КЕРЕЙ мен ЖӘНІБЕК" at={wf('008', 'Керей')} dur={100} x={1440} y={860} size={50} stagger={0} c="#CDE4FF" /><Stamp kind="дерек" src="ортағасыр жылнамалары" /></>; }},
  // 009 ҚАРАБАЙ қуанып қамшысын сілтейді
  {s: '009', r: () => <Camera z={[1.7, 1.75]} focus={[640, 600]}><FireCamp id="fc">
    <Qarabai x={640} y={Y} s={SC} yaw={25} lookAt={1200} emo={[[0, 'joy'], [wf('009', 'бәріміз'), 'laugh']]} A={{sh: [[0, 60], [10, 150], [20, 120], [30, 160]], el: [[0, 40], [10, 20]], hand: 'grip'}} item={<Whip />} />
    <Kerey x={1250} y={Y - 30} s={1.05} pose="sitX" yaw={-30} lookAt={640} emo="calm" />
  </FireCamp></Camera>},
  // E03 ҚАРАБАЙ «Ха-ха-ха!» — қарқылдап күледі
  {s: 'E03', r: () => <Camera z={[2.2, 2.25]} focus={[640, 520]}><FireCamp id="fc">
    <Qarabai x={640} y={Y} s={SC} yaw={25} lookAt={1200} pitch={[[0, -0.1], [5, 0], [10, -0.1], [15, 0], [20, -0.1], [25, 0]]} emo="laugh" A={{sh: 40, el: 110, ab: 15, hand: 'chest'}} />
  </FireCamp></Camera>},
  // 010 КЕРЕЙ от басында, салмақты
  {s: '010', r: () => <><Camera z={[1.8, 1.85]} focus={[1220, 640]}><FireCamp id="fc">
    <Kerey x={1250} y={Y - 30} s={1.05} pose="sitX" yaw={-30} lookAt={640} emo={[[0, 'calm'], [wf('010', 'Жау'), 'stern']]} A={{sh: [[0, 25], [wf('010', 'ортақ'), 55]], el: [[0, 60], [wf('010', 'ортақ'), 35]], hand: 'palmUp'}} />
  </FireCamp></Camera><NameTag name="КЕРЕЙ ХАН" role="қартайған" at={8} dur={80} c="#2E6AB0" align="right" /></>},
  // E04 ҚАРАБАЙ «Хм?» — таңырқайды
  {s: 'E04', r: () => <Camera z={[2.2, 2.25]} focus={[640, 520]}><FireCamp id="fc">
    <Qarabai x={640} y={Y} s={SC} yaw={25} lookAt={1200} head={[[0, 0], [6, 12]]} roll={[[0, 0], [6, 0.08]]} emo="surprised" A={{sh: 30, el: 120, ab: 20, hand: 'relax'}} />
  </FireCamp></Camera>},
  // 011 ҚАРАБАЙ: «Онда неге бірігеміз?»
  {s: '011', r: () => <Camera z={[1.5, 1.55]} focus={[900, 620]}><FireCamp id="fc">
    <Qarabai x={640} y={Y} s={SC} yaw={25} lookAt={1250} emo="think" A={{sh: 45, el: 50, hand: 'palmUp'}} B={{sh: 40, el: 50, hand: 'palmUp'}} />
    <Kerey x={1250} y={Y - 30} s={1.05} pose="sitX" yaw={-30} lookAt={640} emo="warm" />
  </FireCamp></Camera>},
  // 012 КЕРЕЙ Шу алқабындағы ауылдарды нұсқайды (кең)
  {s: '012', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><FireCamp id="fc">
    <Qarabai x={640} y={Y} s={SC} yaw={30} lookAt={1700} emo="think" />
    <Kerey x={1250} y={Y - 30} s={1.05} pose="sitX" yaw={-10} lookAt={1700} emo="determined" A={{sh: [[0, 30], [wf('012', 'ертең'), 95]], el: [[0, 50], [wf('012', 'ертең'), 5]], hand: 'point'}} />
  </FireCamp></Camera>},
  // 013 1-сабақ: одақ әскерлері әр жаққа тарап кетеді
  {s: '013', r: () => <Camera z={[1.05, 1.1]} focus={[960, 560]}><Land t="day" id="a13" horizon={620}>
    <Troop x0={900} y={720} n={7} dir={-1} v={1.6} s={0.5} c="#3A2A4A" flag="#6A4A8A" />
    <Troop x0={1020} y={760} n={7} dir={1} v={1.6} s={0.55} c="#4A2A1A" flag="#B85A2A" />
    <Troop x0={960} y={680} n={5} dir={1} v={0.5} s={0.35} c="#1E2A3A" flag="#2E6AB0" k={0.8} />
  </Land></Camera>},
  // 014 [1471] сепия: құлаған ту, бос тақ
  {s: '014', r: () => { const k = sm(F() / 40); return <><Sepia id="sp14"><Camera z={[1.0, 1.12]} focus={[960, 640]}><Orda13 light={0.5}>
    <g transform={`rotate(${k * 78},1400,1060)`}><Tu x={1400} y={1060} h={700} c="#123A2E" /></g>
  </Orda13></Camera></Sepia><Stamp kind="дерек" src="кей деректе — 1470" /></>; }},
  // 015 БЕКБОЛАТ ойлы, Ақжолмен қатар (киіз үй алдында)
  {s: '015', r: () => <><Camera z={[1.45, 1.5]} focus={[960, 740]}><Aul t="day" id="a15" n={4} far={10}>
    <Bekbolat x={760} y={Y - 30} s={1.05} pose="sitX" yaw={25} lookAt={1200} emo="think" A={{sh: 30, el: 130, ab: 20, hand: 'relax'}} />
    <Akzhol x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-25} lookAt={760} emo="calm" />
  </Aul></Camera><NameTag name="БЕКБОЛАТ" role="≈ 27 жаста" at={8} dur={80} c="#4A6A8A" /></>},
  // 016 АҚЖОЛ әкесінің қанжарына қарайды
  {s: '016', r: () => <Camera z={[1.8, 1.85]} focus={[1120, 740]}><Aul t="day" id="a15" n={4} far={10}>
    <Bekbolat x={760} y={Y - 30} s={1.05} pose="sitX" yaw={25} lookAt={1180} emo="calm" />
    <Akzhol x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-15} lookAt={1100} pitch={0.18} emo={[[0, 'think'], [wf('016', 'Ал елдің'), 'determined']]} A={{sh: 40, el: 85, hand: 'hold'}} item={<Dagger sheath glint={0} />} />
  </Aul></Camera>},
  // E05 АНАСЫ «Ех...» — киіз басып отырып, жұмсақ күрсінеді
  {s: 'E05', r: () => <Camera z={[1.8, 1.85]} focus={[1080, 740]}><Aul t="day" id="a17" n={3} far={8}>
    <FeltRoll x={800} y={1000} s={0.9} roll={F() * 0.08} />
    <Ana x={1150} y={Y - 20} s={SC} pose="kneel" yaw={-35} lookAt={700} pitch={[[0, 0.1], [12, 0.18]]} emo="warm" A={{sh: 50, el: 30, hand: 'open'}} B={{sh: 55, el: 30, hand: 'open'}} />
  </Aul></Camera>},
  // 017 АНАСЫ киіз басады (шиге оралған киізді домалатады)
  {s: '017', r: () => { const r = F() * 0.12; return <><Camera z={[1.35, 1.4]} focus={[900, 720]}><Aul t="day" id="a17" n={3} far={8}>
    <FeltRoll x={800} y={1000} s={0.9} roll={r} />
    <Ana x={1150} y={Y - 20} s={SC} pose="kneel" yaw={-35} lookAt={760} pitch={0.12} emo="warm" A={{sh: 52 + Math.sin(r) * 10, el: 25, hand: 'open'}} B={{sh: 56 + Math.sin(r) * 10, el: 25, hand: 'open'}} />
    <Akzhol x={520} y={Y} s={SC} yaw={30} lookAt={1150} emo="calm" />
  </Aul></Camera><NameTag name="АНАСЫ" role="≈ 57 жаста" at={8} dur={80} c="#B8402A" align="right" /></>; }},
  // 018 2-сабақ: Анасы, Ақжол, Бекболат; жайылған жаңа киіз
  {s: '018', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><Aul t="day" id="a18" n={4} far={10}>
    <path d="M 600 960 L 1320 960 L 1400 1040 L 520 1040 Z" fill="#EDE4D0" stroke="#9A8A68" strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${640 + i * 190} 1000 q 40 -24 80 0 q -40 24 -80 0`} fill="none" stroke="#B82A2A" strokeWidth={5} />)}
    <Ana x={1450} y={Y} s={SC} yaw={-25} lookAt={960} emo="warm" />
    <Akzhol x={460} y={Y} s={SC} yaw={25} lookAt={960} emo="calm" />
    <Bekbolat x={300} y={Y - 30} s={1.05} yaw={30} lookAt={960} emo="think" />
  </Aul></Camera>},
  // 019 [1470] сепия: екі жас жігіт шөлде шауып келеді
  {s: '019', r: () => <><Sepia id="sp19"><Camera z={[1.1, 1.15]} focus={[960, 640]}><Betpaq t="day" id="b19">
    <Ride who={Shaybani} x={run(1700, -5)} y={950} s={0.55} facing={-1} walk={2} name="sh19" horse={{coat: '#2A1E18'}} p={{emo: 'determined', lookAt: 0}} />
    <Ride who={ShaybaniBro} x={run(1980, -5)} y={900} s={0.48} facing={-1} walk={2} name="sb19" horse={{coat: '#8A5A34'}} p={{emo: 'tired', lookAt: 0}} />
  </Betpaq></Camera></Sepia><NameTag name="МҰХАММЕД ШАЙБАНИ" role="Әбілқайырдың немересі, 19 жаста" at={wf('019', 'Шайбани')} dur={110} c="#123A2E" /><Stamp kind="дерек" /></>},
  // 020 Түркістан, Қожа Ахмет Ясауи кесенесі: әкім мен Шайбани
  {s: '020', r: () => <><Camera z={[1.1, 1.3]} focus={[960, 560]}><Turkestan id="tk20">
    <Mazid x={720} y={Y} s={SC} yaw={30} lookAt={1250} emo={[[0, 'sly'], [wf('020', 'көмек'), 'think']]} A={{sh: 30, el: 100, ab: 20, hand: 'chest'}} />
    <Shaybani x={1250} y={Y} s={SC} yaw={-25} lookAt={720} emo={[[0, 'proud'], [wf('020', 'көмек'), 'pleading']]} A={{sh: [[0, 20], [wf('020', 'көмек'), 55]], el: [[0, 30], [wf('020', 'көмек'), 30]], hand: 'palmUp'}} />
  </Turkestan></Camera>
    <NameTag name="ТҮРКІСТАН" role="Қожа Ахмет Ясауи кесенесі" at={6} dur={90} x={90} y={300} c="#2E8AB0" />
    <NameTag name="МҰХАММЕД-МАЗИД ТАРХАН" role="Темір әулетінің әкімі" at={wf('020', 'Мұхаммед')} dur={100} c="#2A6A4A" /><Stamp kind="дерек" /></>},
  // 021 шейхтің үйі: дастархан, шейх пен жас Шайбани (АҢЫЗ)
  {s: '021', r: () => <><Camera z={[1.05, 1.15]} focus={[960, 640]}><SheikhRoom id="sr">
    <Sheikh x={640} y={930} s={1.05} pose="sitX" yaw={30} lookAt={1300} emo="calm" A={{sh: 30, el: 70, hand: 'relax'}} />
    <Shaybani x={1320} y={930} s={1.05} pose="sitX" yaw={-30} lookAt={640} emo="calm" />
  </SheikhRoom></Camera><Stamp kind="аңыз" src="Шайбани сарайының жазбалары" /></>},
  // 022 ШЕЙХ дастарханның шетін бүктейді
  {s: '022', r: () => { const t = wf('022', 'шетінен'); const k = sm((F() - t) / 45); return <><Camera z={[1.55, 1.6]} focus={[800, 640]}><SheikhRoom id="sr" fold={k * 0.35}>
    <Sheikh x={640} y={930} s={1.05} pose="sitX" yaw={30} lookAt={1100} hinge={k * 18} pitch={0.15 * k} emo="calm" A={{sh: 30 + k * 40, el: 70 - k * 50, hand: k > 0.3 ? 'grip' : 'relax'}} />
    <Shaybani x={1320} y={930} s={1.05} pose="sitX" yaw={-30} lookAt={640} emo="think" />
  </SheikhRoom></Camera><NameTag name="ШЕЙХ" role="аңыз бойынша" at={8} dur={70} c="#2E6A5A" /><Stamp kind="аңыз" /></>; }},
  // 023 ШАЙБАНИ көзін қысып, жоғары қарайды
  {s: '023', r: () => <Camera z={[1.8, 1.85]} focus={[1240, 740]}><SheikhRoom id="sr" fold={0.35}>
    <Shaybani x={1320} y={930} s={1.05} pose="sitX" yaw={-20} lookAt={600} pitch={[[0, 0], [wf('023', 'Алдымен'), -0.15]]} emo={[[0, 'think'], [wf('023', 'Алдымен'), {lid: 0.62, squint: 0.6, sm: 0.25, asym: 0.5}]]} A={{sh: 30, el: 100, ab: 25, hand: 'fist'}} />
  </SheikhRoom></Camera>},
  // E06 ШАЙБАНИ «Һм.» — суық мысқыл
  {s: 'E06', r: () => <Camera z={[2.1, 2.15]} focus={[1300, 720]}><SheikhRoom id="sr" fold={0.35}>
    <Shaybani x={1320} y={930} s={1.05} pose="sitX" yaw={-15} lookAt={600} pitch={-0.1} emo="sly" />
  </SheikhRoom></Camera>},
  // 024 КАРТА: Шайбани Сырдария қалаларынан бастады
  {s: '024', r: () => <><HMap hi={['syr']} pins={['sygnak', 'sauran', 'turk', 'otyrar']} zoom={[820, 680, 1.4]} arrows={F() > 30 ? [[760, 1000, 860, 740, '#123A2E'], [720, 1000, 700, 650, '#123A2E']] : []} />
    <KeyWord text="ШЕТТЕН БАСТАУ" at={wf('024', 'Бірақ')} dur={110} y={170} size={64} stagger={0} c="#CDEFD8" /><Stamp kind="дерек" /></>},
  // 025 3-сабақ: дастарханның шеті бүктеліп жатыр (ірі план)
  {s: '025', r: () => <Camera z={[2.0, 2.05]} focus={[960, 860]}><SheikhRoom id="sr" fold={0.35 + sm(F() / 200) * 0.5} lamp={false} /></Camera>},
  // 026 [1470] кеңес: Керей, Жәнібек, ұлдары, ақсақалдар
  {s: '026', r: () => <><Camera z={[1.05, 1.12]} focus={[960, 640]}><Council18 /></Camera>
    <NameTag name="ЕРЕНШІ" role="Жәнібектің үлкен ұлы" at={wf('026', 'Сұрақ')} dur={80} x={90} y={300} c="#8A1E1E" align="right" />
    <NameTag name="БҰРЫНДЫҚ" role="Керейдің ұлы" at={wf('026', 'Сұрақ')} dur={80} c="#2E5AA0" /></>},
  // 027 ҚАРАБАЙ қолын сілтейді
  {s: '027', r: () => <Camera z={[1.8, 1.85]} focus={[580, 760]}><Council18 qa={{emo: [[0, 'disgust'], [wf('027', 'Қабырғаның'), 'scared']], A: {sh: [[0, 30], [8, 85], [20, 60]], el: [[0, 50], [8, 10]], hand: 'open'}, B: {sh: [[0, 20], [wf('027', 'тұншығып'), 60]], el: [[0, 40], [wf('027', 'тұншығып'), 140]], ab: 10, hand: 'chest'}}} /></Camera>},
  // 028 ЖӘНІБЕК саусағын бүгіп санайды
  {s: '028', r: () => { const c = (w: string) => F() > wf('028', w); const n = [c('қыста'), c('Қылышыңды'), c('ұстасы')].filter(Boolean).length;
    return <Camera z={[1.8, 1.85]} focus={[1320, 720]}><Council18 zh={{emo: 'determined', lookAt: 520, A: {sh: 60, el: 60, hand: n >= 2 ? 'point' : 'open'}, B: {sh: 55, el: 70, hand: n >= 1 ? 'fist' : 'open'}}} /></Camera>; }},
  // 029 КАРТА: керуен жолы Сырдария бойымен
  {s: '029', r: () => { const k = Math.min(1, F() / 160); return <><HMap hi={['syr']} pins={['sygnak', 'sauran', 'turk', 'otyrar']} zoom={[820, 650, 1.3]} arrows={[[1120, 880, 1120 - 690 * k, 880 - 410 * k, '#C8862A']]} />
    <KeyWord text="НАН" at={wf('029', 'Нанды')} dur={60} x={560} y={420} size={60} stagger={0} />
    <KeyWord text="ЖІБЕК ЖОЛЫ" at={wf('029', 'жібек')} dur={110} x={1300} y={420} size={60} stagger={0} c="#FFE0A0" /></>; }},
  // 030 КЕРЕЙ басын изейді; ұлдары тыңдап отыр
  {s: '030', r: () => <Camera z={[1.45, 1.5]} focus={[980, 620]}><Council18 k={{emo: 'warm', head: [[0, 0], [10, 0]], pitch: [[0, 0], [8, 0.1], [16, 0], [24, 0.1], [32, 0]], A: {sh: [[0, 25], [wf('030', 'Ерсіз'), 50]], el: [[0, 60], [wf('030', 'Ерсіз'), 40]], hand: 'palmUp'}}} /></Camera>},
  // 031 4-сабақ: дала мен қала адамдары бір базарда
  {s: '031', r: () => <Camera z={[1.05, 1.1]} focus={[960, 640]}><Bazaar13>
    <Folk i={311} kind="man" x={420} y={Y} s={SC} yaw={30} lookAt={800} emo="smile" A={{sh: 60, el: 40, hand: 'palmUp'}} />
    <Folk i={312} kind="oldman" x={760} y={Y - 10} s={SC} yaw={-30} lookAt={420} emo="warm" A={{sh: 60, el: 30, hand: 'open'}} />
    <Folk i={313} kind="woman" x={1180} y={Y} s={SC} yaw={20} lookAt={1500} emo="smile" />
    <Folk i={314} kind="boy" x={1350} y={Y + 10} s={SC} yaw={30} lookAt={1500} emo="joy" />
    <Camel2 x={1650} y={1000} s={0.34} facing={-1} load="chest" />
  </Bazaar13></Camera>},
  // 032 [1470] қыс; Түркістанның алдында Керейдің туы
  {s: '032', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 600]}><Turkestan id="tk32" snow t="day">
    <Tu x={420} y={1050} h={620} c="#2E6AB0" />
    <Ride who={Kerey} x={run(260, 0.5)} y={1010} s={0.6} walk={1} name="k32" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'determined', lookAt: 1200}} />
    <Troop x0={-60} y={900} n={6} v={0.5} s={0.6} flag="#2E6AB0" />
    <SnowFall n={80} />
  </Turkestan></Camera><Stamp kind="дерек" /></>},
  // 033 сепия: әкім Шайбаниге қақпаны нұсқайды; Шайбани оңтүстікке кетеді
  {s: '033', r: () => { const g = wf('033', 'Шайбани Мәуереннахрға'); const go = Math.max(0, F() - g); return <><Sepia id="sp33"><Camera z={[1.15, 1.2]} focus={[960, 640]}><Turkestan id="tk33">
    <Mazid x={720} y={Y} s={SC} yaw={30} lookAt={1300} emo="stern" A={{sh: [[0, 20], [wf('033', 'кетуге'), 95]], el: [[0, 30], [wf('033', 'кетуге'), 5]], hand: 'point'}} />
    {go === 0 ? <Shaybani x={1250} y={Y} s={SC} yaw={-25} lookAt={720} emo={[[0, 'surprised'], [wf('033', 'кетуге'), 'angry']]} A={{sh: 20, el: 40, hand: 'fist'}} />
      : <Ride who={Shaybani} x={1250 + go * 4} y={1010} s={0.6} walk={1} name="sh33" horse={{coat: '#2A1E18'}} p={{emo: 'angry', lookAt: 1900}} />}
  </Turkestan></Camera></Sepia><Stamp kind="дерек" /></>; }},
  // E07 АҚЖОЛ «Пф!» — менсінбей
  {s: 'E07', r: () => <Camera z={[2.0, 2.05]} focus={[1080, 690]}><Turkestan id="tk32" snow>
    <Ride who={Akzhol} x={1060} y={1030} s={0.64} name="a34" horse={{coat: '#6A4428', head: 20}} p={{emo: 'disgust', lookAt: 1500, head: [[0, 0], [6, -12]], A: {sh: 30, el: 50, hand: 'grip'}}} />
    <SnowFall n={50} />
  </Turkestan></Camera>},
  // 034 АҚЖОЛ Керейдің қасында, Түркістанның қабырғасына қарап (атпен)
  {s: '034', r: () => <Camera z={[1.4, 1.45]} focus={[860, 640]}><Turkestan id="tk32" snow>
    <Ride who={Kerey} x={620} y={1010} s={0.62} name="k34" horse={{coat: '#E0D8C8', mane: '#6A6458', head: 30}} p={{emo: 'calm', lookAt: 1200}} />
    <Ride who={Akzhol} x={1060} y={1030} s={0.64} name="a34" horse={{coat: '#6A4428', head: 20}} p={{emo: 'angry', lookAt: 1500, A: {sh: [[0, 40], [wf('034', 'Бүгін'), 85]], el: [[0, 50], [wf('034', 'Бүгін'), 5]], hand: 'point'}}} />
    <SnowFall n={60} />
  </Turkestan></Camera>},
  // 035 КЕРЕЙ атының басын бұрады
  {s: '035', r: () => { const t = wf('035', 'Ондайға'); const turn = F() > t; return <Camera z={[1.6, 1.65]} focus={[700, 600]}><Turkestan id="tk32" snow>
    <Ride who={Kerey} x={620} y={1010} s={0.62} facing={turn ? -1 : 1} walk={turn ? 1 : 0} name="k34" horse={{coat: '#E0D8C8', mane: '#6A6458', head: 30}} p={{emo: [[0, 'stern'], [t, 'calm']], lookAt: turn ? 0 : 1100}} />
    <SnowFall n={60} />
  </Turkestan></Camera>; }},
  // 036 [1470] КАРТА: Созақ, Қаратаудың етегі
  {s: '036', r: () => <><HMap pins={['sozaq']} zoom={[960, 610, 1.6 + Math.min(1, F() / 150) * 0.2]} /><NameTag name="МАХМҰД СҰЛТАН" role="Жәнібектің ұлы — Созақты алды" at={wf('036', 'Махмұд')} dur={90} c="#1E3A6A" /><Stamp kind="дерек" /></>},
];
export {Poplar};
