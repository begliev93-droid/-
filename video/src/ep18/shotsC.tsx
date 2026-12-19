// 6. Жаңа ұрпақ (1471–1474) + 7. Кешкі Сауран (066–083, E15–E19)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag} from '../lib/p2/overlay';
import {F, wf} from './h';
import {Tu, Dagger, AqKiiz} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {Sepia} from '../ep15/sets15';
import {Aul} from '../ep16/sets16';
import {AyazIn, Land, Yurt13} from '../ep13/sets';
import {SauranOut, SauranFar, Garden, KarizLine, WinterAul, SnowFall, Staff, Qumyra, Kese, Besik, Swaddle, MudHouse} from './sets18';
import {Akzhol, Ana, Toleu, Buryndyq, Shaybani, Musa, Sheber, Aisha, Folk, Y, SC} from './common18';

const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
// қазақы дастарқан (жерге жайылған): бауырсақ, ет, кесе
const Dast: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => <g transform={`translate(${x},${y})`}>
  <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 + 50} 70 L ${-w / 2 - 50} 70 Z`} fill="#B8302A" stroke="#5A1410" strokeWidth={4} />
  <path d={`M ${-w / 2 + 20} 12 L ${w / 2 - 20} 12 L ${w / 2 + 24} 60 L ${-w / 2 - 24} 60 Z`} fill="none" stroke="#E8B04B" strokeWidth={4} />
  {Array.from({length: 5}).map((_, i) => <g key={i} transform={`translate(${-w / 2 + 110 + i * (w - 220) / 4},34)`}>
    <ellipse cx={0} cy={0} rx={60} ry={14} fill="#F4F0E6" stroke="#5A5650" strokeWidth={2} />
    {i % 2 === 0 ? Array.from({length: 6}).map((__, j) => <ellipse key={j} cx={-30 + (j % 3) * 30} cy={-8 - Math.floor(j / 3) * 10} rx={14} ry={9} fill="#D9A25A" stroke="#7A4A1A" strokeWidth={2} />)
      : <path d="M -40 -4 Q 0 -34 40 -4 Z" fill="#9A5A3A" stroke="#4A2410" strokeWidth={2} />}
    <g transform="translate(70,-2)"><Kese s={0.7} /></g></g>)}
</g>;
// бесікті үй іші (072–073, 077–079)
const Home: React.FC<{children?: React.ReactNode; rock?: number; awake?: number; smile?: number; dagger?: boolean; id?: string}> = ({children, rock = 0.6, awake = 0, smile = 0, dagger, id = 'hm'}) => <AyazIn id={id}>
  <Besik x={960} y={1000} s={1.0} rock={rock} dagger={dagger ? <g transform="rotate(90)"><Dagger sheath s={1.1} /></g> : undefined}><Swaddle x={40} y={-10} s={1.0} awake={awake} smile={smile} /></Besik>
  {children}
</AyazIn>;
// кәріз құдығы, шығыр (082–083, E18–E19)
const Winch: React.FC<{shake?: number; sheberEmo?: string | [number, string][]; aishaEmo?: string | [number, string][]; lean?: number}> = ({shake = 0, sheberEmo = 'calm', aishaEmo = 'worried', lean = 10}) => { const f = F(); const sx = Math.sin(f * 1.7) * 14 * shake;
  return <KarizLine id="k82" city={false}>
    <g transform="translate(960,980)">
      <path d="M -420 30 Q -360 -110 -170 -130 Q 0 -140 170 -130 Q 360 -110 420 30 Q 0 100 -420 30 Z" fill="#B89A6A" stroke="#6A5034" strokeWidth={4} />
      <ellipse cx={0} cy={-58} rx={210} ry={54} fill="#8A6E48" stroke="#5A4026" strokeWidth={4} /><ellipse cx={0} cy={-54} rx={150} ry={36} fill="#1A100A" />
      <path d="M -260 -40 L 0 -560 L 260 -40 M 0 -560 L 0 -60" stroke="#6A4A2A" strokeWidth={16} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={-560} r={26} fill="#5A3A1E" />
      <path d={`M 0 -536 Q ${sx * 0.5} -300 ${sx} -60`} stroke="#C8A870" strokeWidth={6} fill="none" />
    </g>
    <Sheber x={600} y={Y} s={SC} yaw={30} lookAt={960} hinge={lean} emo={sheberEmo} A={{sh: 60, el: 40, hand: 'grip'}} B={{sh: 50, el: 50, hand: 'grip'}} />
    <Aisha x={1380} y={Y} s={SC * 0.95} yaw={-30} lookAt={960} hinge={lean} emo={aishaEmo} A={{sh: 20, el: 110, ab: 20, hand: 'chest'}} />
  </KarizLine>; };

export const shotsC: ShotDef[] = [
  // 066 [1471] бақ, арық: Айша құмыраға су толтырып отыр; Ақжол келеді
  {s: '066', r: () => { const w = Math.min(F(), 150); return <><Camera z={[1.15, 1.25]} focus={[1000, 640]}><Garden id="g66">
    <Aisha x={1160} y={Y - 40} s={SC} pose="kneel" yaw={-20} lookAt={F() < wf('066', 'Айшамен') ? 1100 : 600} pitch={[[0, 0.3], [wf('066', 'Айшамен'), 0.05]]} emo={[[0, 'calm'], [wf('066', 'Айшамен'), 'surprised']]} A={{sh: 60, el: 20, hand: 'hold'}} item={<g transform="rotate(80) translate(40,-10)"><Qumyra s={0.8} water /></g>} />
    <Akzhol x={200 + w * 2.6} y={Y} s={SC} pose={w < 150 ? 'walk' : 'stand'} walkSp={0.07} yaw={40} lookAt={1160} emo={[[0, 'calm'], [wf('066', 'Айшамен'), 'warm']]} />
  </Garden></Camera><NameTag name="АЙША" role="кәрізші шебердің қызы" at={wf('066', 'Айшамен')} dur={90} x={1830} c="#2A8A8A" align="right" /></>; }},
  // 067 АЙША кесемен су ұсынады, күле сұрайды
  {s: '067', r: () => <Camera z={[1.55, 1.6]} focus={[960, 560]}><Garden id="g66">
    <Akzhol x={720} y={Y} s={SC} yaw={30} lookAt={1180} emo="warm" A={{sh: [[0, 20], [40, 45]], el: [[0, 30], [40, 60]], hand: 'open'}} />
    <Aisha x={1180} y={Y} s={SC} yaw={-30} lookAt={720} head={-6} emo={[[0, 'smile'], [wf('067', 'Қабырғаның'), 'sly']]} A={{sh: 55, el: 45, hand: 'hold'}} item={<g transform="rotate(-60) translate(10,0)"><Kese s={1.2} /></g>} B={{sh: 15, el: 20, hand: 'relax'}} />
  </Garden></Camera>},
  // E15 АЙША «Хи-хи...» — ұялып күледі, бетін жартылай жабады
  {s: 'E15', r: () => <Camera z={[2.2, 2.25]} focus={[1180, 500]}><Garden id="g66">
    <Aisha x={1180} y={Y} s={SC} yaw={-20} lookAt={900} pitch={[[0, 0.05], [6, 0.12], [12, 0.05]]} emo="laugh" A={{sh: 55, el: 45, hand: 'hold'}} item={<g transform="rotate(-60) translate(10,0)"><Kese s={1.2} /></g>} B={{sh: 40, el: 140, ab: 20, hand: 'open'}} />
  </Garden></Camera>},
  // 068 АҚЖОЛ кесені алып ішеді, ұялып жымияды
  {s: '068', r: () => { const d = wf('068', 'Бірақ'); return <Camera z={[1.55, 1.6]} focus={[960, 560]}><Garden id="g66">
    <Akzhol x={720} y={Y} s={SC} yaw={30} lookAt={F() < d ? 900 : 1180} pitch={F() < d ? -0.15 : 0.05} emo={[[0, 'embarrassed'], [d, 'warm'], [wf('068', 'сүйеді'), 'smile']]} A={{sh: F() < d ? 95 : 50, el: F() < d ? 120 : 60, hand: 'hold'}} item={<g transform="rotate(-80) translate(10,0)"><Kese s={1.2} full={F() < d} /></g>} />
    <Aisha x={1180} y={Y} s={SC} yaw={-30} lookAt={720} emo={[[0, 'smile'], [wf('068', 'сүйеді'), 'flustered']]} A={{sh: 20, el: 100, ab: 20, hand: 'chest'}} />
  </Garden></Camera>; }},
  // 069 күзгі той: дала мен қала бір дастарханда, барлық жастағылар
  {s: '069', r: () => <Camera z={[1.05, 1.12]} focus={[960, 680]}><Aul t="sunset" id="a69" n={3} far={10}>
    <MudHouse x={1560} y={840} s={0.8} />
    <Yurt13 x={420} y={830} s={0.6} felt="#F8F2E4" />
    <Dast x={960} y={930} w={1000} />
    {[['oldman', 520, 30], ['woman', 680, 20], ['man', 820, 10], ['girl', 1110, -10], ['oldwoman', 1260, -20], ['man', 1400, -30]].map(([k, x, yw], i) => <Folk key={i} i={690 + i} kind={k as 'man'} x={x as number} y={905} s={0.82} pose="sitX" yaw={yw as number} lookAt={960} emo={i % 2 ? 'laugh' : 'joy'} A={{sh: 30 + (i % 3) * 20, el: 60, hand: i % 2 ? 'palmUp' : 'relax'}} />)}
    <Ana x={960} y={895} s={0.8} pose="sitX" yaw={0} lookAt={1100} emo="moved" />
    <Akzhol x={1590} y={Y + 10} s={0.95} yaw={-20} lookAt={1700} emo="joy" />
    <Aisha x={1720} y={Y + 10} s={0.92} yaw={-30} lookAt={1590} emo="smile" />
    <Sheber x={300} y={Y + 10} s={0.95} yaw={30} lookAt={960} emo="laugh" A={{sh: 40, el: 60, hand: 'palmUp'}} />
    <Toleu x={160} y={Y + 10} s={0.95} yaw={30} lookAt={300} emo="joy" />
  </Aul></Camera>},
  // 070 [1471] қыс: қардағы жалғыз таяқ, Төлеу басын иеді
  {s: '070', r: () => <><Camera z={[1.1, 1.2]} focus={[960, 640]}><WinterAul id="w70">
    <g transform="translate(1100,860)"><path d="M -180 30 Q 0 -60 180 30 Z" fill="#F4F6FA" stroke="#B8C4D4" strokeWidth={3} /></g>
    <g transform="translate(1100,780) rotate(-4)"><Staff /></g>
    <Toleu x={780} y={Y} s={SC} yaw={25} lookAt={1100} pitch={0.3} emo="sad" A={{sh: 15, el: 30, hand: 'relax'}} B={{sh: 15, el: 30, hand: 'relax'}} />
    <SnowFall n={110} />
  </WinterAul></Camera><NameTag name="ЖОЛБАСШЫ ҚАРТ" role="Бетпақдаланың жолбасшысы" at={wf('070', 'Жолбасшы')} dur={80} /></>},
  // E16 ТӨЛЕУ «Ех, ата...» — көзіне жас
  {s: 'E16', r: () => <Camera z={[2.1, 2.15]} focus={[800, 500]}><WinterAul id="w70">
    <Toleu x={780} y={Y} s={SC} yaw={25} lookAt={1100} pitch={0.25} emo="cry" A={{sh: 30, el: 130, ab: 20, hand: 'chest'}} />
    <SnowFall n={110} />
  </WinterAul></Camera>},
  // 071 ТӨЛЕУ таяқты алады
  {s: '071', r: () => { const t = sm((F() - 10) / 40); return <Camera z={[1.4, 1.45]} focus={[960, 600]}><WinterAul id="w70">
    <g transform="translate(1100,860)"><path d="M -180 30 Q 0 -60 180 30 Z" fill="#F4F6FA" stroke="#B8C4D4" strokeWidth={3} /></g>
    {t < 1 && <g transform="translate(1100,780) rotate(-4)"><Staff /></g>}
    <Toleu x={780 + t * 180} y={Y} s={SC} pose={t > 0 && t < 1 ? 'walk' : 'stand'} walkSp={0.05} yaw={25} lookAt={t < 1 ? 1100 : 1500} pitch={t < 1 ? 0.25 : -0.05} emo={[[0, 'sad'], [wf('071', 'Енді'), 'determined']]}
      A={{sh: t < 1 ? 50 : 50, el: t < 1 ? 20 : 5, hand: t < 1 ? 'open' : 'hold'}} item={t >= 1 ? <g transform="rotate(25)"><Staff /></g> : undefined} />
    <SnowFall n={110} />
  </WinterAul></Camera>; }},
  // 072 [1473] үй іші: бесік, Анасы, Ақжол, Айша; Сырым
  {s: '072', r: () => <><Camera z={[1.25, 1.3]} focus={[960, 640]}><Home id="h72" awake={0}>
    <Aisha x={1300} y={Y - 30} s={SC} pose="kneel" yaw={-30} lookAt={960} pitch={0.2} emo="warm" />
    <Akzhol x={1560} y={Y} s={SC} yaw={-30} lookAt={960} pitch={0.15} emo="moved" />
    <Ana x={620} y={Y - 30} s={SC} pose="kneel" yaw={30} lookAt={960} pitch={0.2} emo={[[0, 'warm'], [wf('072', 'Сырым'), 'moved']]} A={{sh: 50, el: 40, hand: 'open'}} />
  </Home></Camera><NameTag name="СЫРЫМ" role="Ақжол мен Айшаның тұңғышы" at={wf('072', 'Сырым')} dur={90} x={1830} y={300} c="#B82A2A" align="right" /></>},
  // E17 АНАСЫ «Ай, құлыным...»
  {s: 'E17', r: () => <Camera z={[1.8, 1.85]} focus={[780, 700]}><Home id="h72" awake={1} smile={1}>
    <Ana x={620} y={Y - 30} s={SC} pose="kneel" yaw={30} lookAt={960} pitch={0.25} emo="moved" A={{sh: 40, el: 120, ab: 20, hand: 'chest'}} />
  </Home></Camera>},
  // 073 АНАСЫ бесікті тербетеді
  {s: '073', r: () => <Camera z={[1.55, 1.6]} focus={[860, 640]}><Home id="h72" rock={1.2} awake={F() > 60 ? 1 : 0}>
    <Ana x={620} y={Y - 30} s={SC} pose="kneel" yaw={30} lookAt={1000} pitch={0.25} emo={[[0, 'warm'], [wf('073', 'тоғысты'), 'moved']]} A={{sh: [[0, 60], [20, 70], [40, 60], [60, 70], [80, 60], [100, 70]], el: 10, hand: 'open'}} />
  </Home></Camera>},
  // 074 [1473–1474] сепия: Жәнібектің қызыл туы түсіріледі
  {s: '074', r: () => { const k = sm((F() - 20) / 120); return <><Sepia id="sp74"><Camera z={[1.1, 1.2]} focus={[960, 600]}><Land t="sunset" id="l74" horizon={660}>
    <Yurt13 x={720} y={860} s={0.8} />
    <g transform={`rotate(${k * 62},1200,1040)`}><Tu x={1200} y={1040} h={560} c="#B82A2A" /></g>
    <Folk i={741} kind="man" x={1330} y={Y} s={SC} yaw={-30} lookAt={1200} pitch={0.25} emo="sad" A={{sh: 40, el: 30, hand: 'grip'}} />
    {[0, 1, 2].map((i) => <Folk key={i} i={742 + i} kind={(['oldman', 'woman', 'man'] as const)[i]} x={300 + i * 150} y={Y - 20} s={1.0} yaw={20} lookAt={1200} pitch={0.2} emo="sad" />)}
  </Land></Camera></Sepia><Stamp kind="дерек" src="1473–1474-тен ерте емес (болжам)" /></>; }},
  // 075 сепия: Бұрындық ақ киізде
  {s: '075', r: () => <><Sepia id="sp75"><Camera z={[1.1, 1.15]} focus={[960, 600]}><Aul t="day" id="a75" n={3} far={8}>
    <g transform={`translate(0,${-sm(F() / 80) * 120})`}><AqKiiz x={960} y={860} w={560} d={80} />
      <Buryndyq x={960} y={830} s={0.95} pose="sitX" yaw={0} lookAt={960} emo="determined" /></g>
    {[0, 1, 2, 3, 4, 5].map((i) => <Folk key={i} i={750 + i} kind={(['man', 'oldman', 'man', 'boy', 'man', 'oldman'] as const)[i]} x={420 + i * 216} y={Y + (i % 2) * 20} s={1.0} yaw={i < 3 ? 20 : -20} lookAt={960} emo="joy" A={{sh: i % 2 ? 150 : 120, el: 20, hand: 'grip'}} B={{sh: i % 2 ? 140 : 130, el: 20, hand: 'grip'}} />)}
  </Aul></Camera></Sepia><NameTag name="БҰРЫНДЫҚ ХАН" role="Керейдің ұлы" at={wf('075', 'Бұрындық')} dur={90} c="#2E5AA0" /><Stamp kind="дерек" src="Керейдің өлген жылы — даулы" /></>},
  // 076 сепия: ноғай Мұса мен Шайбани дастарқанда
  {s: '076', r: () => <><Sepia id="sp76"><Camera z={[1.3, 1.35]} focus={[960, 640]}><Aul t="sunset" id="a76" n={2} far={6}>
    <Dast x={960} y={950} w={520} />
    <Musa x={700} y={905} s={1.0} pose="sitX" yaw={30} lookAt={1220} emo={[[0, 'sly'], [wf('076', 'тартты'), 'smile']]} A={{sh: 50, el: 50, hand: 'palmUp'}} />
    <Shaybani x={1220} y={905} s={1.0} pose="sitX" yaw={-30} lookAt={700} emo="sly" A={{sh: 40, el: 70, hand: 'hold'}} item={<g transform="rotate(-70)"><Kese s={1.1} /></g>} />
  </Aul></Camera></Sepia><NameTag name="МҰСА МЫРЗА" role="ноғай" at={wf('076', 'Мұса')} dur={80} /><Stamp kind="дерек" /></>},
  // 077 АҚЖОЛ қанжарды анасына көрсетеді
  {s: '077', r: () => <Camera z={[1.5, 1.55]} focus={[960, 600]}><Home id="h77" rock={0.3} awake={1}>
    <Akzhol x={1300} y={Y} s={SC} yaw={-30} lookAt={720} emo="think" A={{sh: 60, el: 40, hand: 'hold'}} item={<Dagger sheath s={1.2} />} />
    <Ana x={680} y={Y - 30} s={SC} pose="kneel" yaw={30} lookAt={1300} emo="calm" />
  </Home></Camera>},
  // 078 АНАСЫ қанжарды алып, бесіктің доғасына іледі
  {s: '078', r: () => { const g = wf('078', 'Бірақ'); const hung = F() > g + 30; return <Camera z={[1.5, 1.55]} focus={[960, 560]}><Home id="h77" rock={0.3} awake={1} dagger={hung}>
    <Akzhol x={1300} y={Y} s={SC} yaw={-30} lookAt={960} emo={[[0, 'think'], [wf('078', 'сөзінде'), 'moved']]} A={{sh: 15, el: 30, hand: 'relax'}} />
    <Ana x={F() > g ? 820 : 680} y={F() > g ? Y : Y - 30} s={SC} pose={F() > g ? 'stand' : 'kneel'} yaw={20} lookAt={F() > g ? 960 : 1300} pitch={F() > g ? -0.15 : 0} emo={[[0, 'warm'], [g, 'stern'], [wf('078', 'ашумен'), 'warm']]}
      A={{sh: F() > g ? 140 : 55, el: F() > g ? 30 : 40, hand: hung ? 'open' : 'hold'}} item={hung ? undefined : <Dagger sheath s={1.2} />} />
  </Home></Camera>; }},
  // 079 10-сабақ: бесік пен қанжар ірі
  {s: '079', r: () => <Camera z={[2.0, 2.1]} focus={[960, 640]}><Home id="h77" rock={0.5} awake={0} dagger /></Camera>},
  // 080 кешкі Сауран: пікірге шақыру
  {s: '080', r: () => <Camera z={[1.0, 1.08]} focus={[960, 540]}><SauranOut t="sunset" id="s80" gate={1} /></Camera>},
  // 081 Сырдың жағасы, күн бату
  {s: '081', r: () => <Camera z={[1.05, 1.12]} focus={[960, 560]}><Land t="sunset" id="l81" horizon={620}>
    <SauranFar x={1150} y={690} s={0.75} dusk />
    <path d="M 0 800 Q 600 760 960 800 T 1920 790 L 1920 920 Q 1400 890 960 930 T 0 920 Z" fill="#E8A26A" opacity={0.9} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${200 + i * 360 + (F() * 0.6) % 120} ${840 + (i % 2) * 40} l 90 0`} stroke="#FFE2B0" strokeWidth={4} opacity={0.6} />)}
    <path d="M 0 1080 L 0 960 Q 120 930 240 970 L 300 1080 Z M 1920 1080 L 1920 950 Q 1780 930 1660 980 L 1600 1080 Z" fill="#3A2A1E" opacity={0.85} />
  </Land></Camera>},
  // 082 Төлеу кәріз құдығына арқанмен түседі; Шебер мен Айша қарап тұр
  {s: '082', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 620]}><Winch sheberEmo="calm" aishaEmo={[[0, 'smile'], [wf('082', 'Алғашқы'), 'worried']]} />
    <defs><clipPath id="c82"><path d="M 0 0 L 1920 0 L 1920 930 Q 960 950 0 930 Z" /></clipPath></defs>
    <g clipPath="url(#c82)"><Toleu x={960} y={Y - 60 + sm((F() - 20) / 120) * 360} s={SC} yaw={0} lookAt={960} pitch={-0.25} emo="determined" A={{sh: 165, el: 10, hand: 'grip'}} B={{sh: 160, el: 15, hand: 'grip'}} /></g>
  </Camera><NameTag name="ТӨЛЕУ" role="кәрізші шәкірті" at={8} dur={70} /></>},
  // 083 құдық аузы ірі: арқан тербеледі, астан айқай
  {s: '083', r: () => <Camera z={[1.6, 1.65]} focus={[960, 640]}><Winch shake={F() > wf('083', 'бақа') ? 1 : 0.2} sheberEmo={[[0, 'calm'], [wf('083', 'бақа'), 'surprised']]} aishaEmo={[[0, 'worried'], [wf('083', 'Ойбай'), 'laugh']]} lean={22} /></Camera>},
  // E18 ТӨЛЕУ «Ойбай-ау! Шығарыңдар!» — арқан қатты селкілдейді, Төлеу асығыс шығады
  {s: 'E18', r: () => { const up = sm(F() / 40); return <Camera z={[1.5, 1.55]} focus={[960, 600]}><Winch shake={1.4} sheberEmo="laugh" aishaEmo="laugh" lean={18} />
    <defs><clipPath id="c18"><path d="M 0 0 L 1920 0 L 1920 930 Q 960 950 0 930 Z" /></clipPath></defs>
    <g clipPath="url(#c18)"><Toleu x={960} y={Y + 300 - up * 340} s={SC} yaw={0} lookAt={960} pitch={-0.2} emo="scared" A={{sh: 165, el: 10, hand: 'grip'}} B={{sh: 160, el: 15, hand: 'grip'}} /></g>
  </Camera>; }},
  // E19 ШЕБЕР «Ха-ха! Бақа да кәріздің шебері!» — күліп, Төлеудің иығынан қағады
  {s: 'E19', r: () => <Camera z={[1.45, 1.5]} focus={[900, 600]}><KarizLine id="k82" city={false}>
    <Sheber x={700} y={Y} s={SC} yaw={30} lookAt={1000} emo="laugh" pitch={[[0, -0.08], [6, 0], [12, -0.08], [18, 0]]} A={{sh: [[0, 70], [10, 85], [16, 78], [22, 85]], el: 15, hand: 'open'}} />
    <Toleu x={1010} y={Y} s={SC} yaw={-25} lookAt={700} emo="embarrassed" hinge={12} A={{sh: 20, el: 120, ab: 20, hand: 'chest'}} />
    <Aisha x={1340} y={Y} s={SC * 0.95} yaw={-30} lookAt={1010} emo="laugh" A={{sh: 40, el: 140, ab: 20, hand: 'open'}} />
    <g transform={`translate(${1130 + F() * 3},${1000 - Math.abs(Math.sin(F() * 0.25)) * 80}) scale(2.2)`}><ellipse cx={0} cy={0} rx={18} ry={11} fill="#5A8A3A" stroke="#2A4A1A" strokeWidth={2} /><circle cx={10} cy={-8} r={4} fill="#F4F0C0" /></g>
  </KarizLine></Camera>},
];
