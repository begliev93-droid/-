// 7. Ханның қазасы (1518/1521) + 8. Аманат және финал: 067–086, E13–E18
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {KeyWord} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {Jailau, YurtIn20, KarizAul, Herd, Throne} from './sets20';
import {Banner} from '../ep19/sets19';
import {Sepia, Well} from '../ep15/sets15';
import {MudHouse} from '../ep18/sets18';
import {Campfire, Dagger} from '../ep14/props14';
import {Syrym47h, Akzhol84, Aisha75, Toleu70, Syrym47, Esen20, Elder20, Light20, Yurt20, Y, SC, Staff, Spade} from './common20';
import {sm} from './shotsA';

const LT = (t: any = 'gold', sun: [number, number] = [1500, 250], haze = 0.25, vig = 0.45) => <Light20 id="lt" t={t} sun={sun} haze={haze} vig={vig} />;
const ST = <g transform="translate(0,-90)"><Staff r={-6} /></g>;
const Borik = () => <g transform="translate(10,-10)"><path d="M -26 0 Q -28 -40 0 -46 Q 28 -40 26 0 Z" fill="#7A2A1E" stroke="#2A1208" strokeWidth={2} /><rect x={-30} y={-6} width={60} height={14} rx={6} fill="#3A2A1A" /></g>;
// түнгі киіз үй, ортада от (ошақ)
const Night: React.FC<{children?: React.ReactNode; chest?: boolean; open?: number}> = ({children, chest = true, open = 0}) => <YurtIn20 id="nt" night chest={chest} open={open} lamp={[960, 900]}>
  <Campfire x={960} y={1040} s={0.8} />{children}</YurtIn20>;
// қанжар (қынында) — екі қолға ұстатылады
const DG = (glint = 0, r = -90) => <g transform={`rotate(${r})`}><Dagger sheath glint={glint} s={1.1} /></g>;

export const shotsD: ShotDef[] = [
  // 067 бос орда, ақ ту желбірейді
  {s: '067', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Jailau t="grey" id="j67" horizon={620} mount="alatau" g="dry" rays={0}>
    <Yurt20 x={960} y={800} s={0.95} orda flag="#F2F0EA" />
    <Banner x={1360} y={900} h={560} c="#F2F0EA" s={0.9} />
  </Jailau></Camera>{LT('grey', [1500, 250], 0.3, 0.6)}</> },
  // 068 сепия: Жайық бойы, Сарайшық
  {s: '068', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Sepia id="sp68"><Jailau t="day" id="j68" horizon={560} mount="none" river fore={false}>
    {[[620, 650, 0.6], [820, 640, 0.7], [1040, 652, 0.62], [1240, 644, 0.55], [1440, 656, 0.5]].map(([x, y, s], i) => <MudHouse key={i} x={x} y={y} s={s} door={i % 2 === 0} />)}
  </Jailau></Sepia></Camera><KeyWord text="САРАЙШЫҚ" at={10} size={70} y={180} /><KeyWord text="АҢЫЗ / ДӘСТҮР" at={20} size={44} y={980} /></> },
  // 069 Сырым ордадан оралады, бөрігін қолына алған
  {s: '069', r: () => <><Camera z={[1.15, 1.2]} focus={[900, 620]}><Jailau t="grey" id="j69" horizon={620} mount="alatau" g="dry">
    <Yurt20 x={1500} y={880} s={0.9} band="#8A2A1E" smoke />
    <Akzhol84 x={1260} y={Y} s={SC} yaw={-30} lookAt={700} emo="sad" A={{sh: 18, el: 28, hand: 'grip'}} item={ST} />
    <Syrym47h x={500 + Math.min(F(), 70) * 3.2} y={Y} s={SC} yaw={40} pose={F() < 70 ? 'walk' : 'stand'} lookAt={1260} emo="sad" A={{sh: 20, el: 70, hand: 'hold'}} item={<Borik />} />
  </Jailau></Camera>{LT('grey', [1500, 250], 0.3, 0.6)}</> },
  // E13 Сырым: «Аһ...»
  {s: 'E13', r: () => <><Camera z={[1.9, 1.95]} focus={[730, 560]}><Jailau t="grey" id="j69" horizon={620} mount="alatau" g="dry">
    <Syrym47h x={724} y={Y} s={SC} yaw={30} lookAt={1260} pitch={0.2} emo="sad" A={{sh: 20, el: 70, hand: 'hold'}} item={<Borik />} />
  </Jailau></Camera>{LT('grey', [1500, 250], 0.3, 0.6)}</> },
  // 070 Ақжол отқа қарап
  {s: '070', r: () => <><Camera z={[1.35, 1.4]} focus={[800, 700]}><Night>
    <Akzhol84 x={720} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={960} pitch={0.2} emo={[[0, 'sad'], [wf('070', 'Біз'), 'determined']]} A={{sh: 40, el: 70, hand: 'grip'}} item={ST} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 071 Есен ақырын сұрайды
  {s: '071', r: () => <><Camera z={[1.4, 1.45]} focus={[1200, 740]}><Night>
    <Akzhol84 x={720} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={1220} emo="sad" />
    <Esen20 x={1220} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={720} pitch={0.1} emo="worried" />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}<KeyWord text="ЕСЕН · 20 жаста" at={8} size={40} y={1000} /></> },
  // 072 Айша, жылы орамалмен
  {s: '072', r: () => <><Camera z={[1.4, 1.45]} focus={[1000, 740]}><Night>
    <Aisha75 x={1000} y={1010} s={1.26} pose="sitX" yaw={-20} lookAt={1240} emo="warm" A={{sh: [[0, 30], [20, 60]], el: 60, hand: 'palmUp'}} />
    <Esen20 x={1300} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={1000} emo="sad" />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // E14 Айша: «Ох...»
  {s: 'E14', r: () => <><Camera z={[2.0, 2.05]} focus={[1000, 760]}><Night>
    <Aisha75 x={1000} y={1010} s={1.26} pose="sitX" yaw={-15} lookAt={1240} pitch={0.25} emo="sad" A={{sh: 40, el: 120, hand: 'chest'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 073 сепия: бос тақ, бірнеше ту
  {s: '073', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Sepia id="sp73"><YurtIn20 id="t73" orda chest={false}>
    <Throne x={960} y={940} s={1.1} />
    {[-1, 1].map((sd, i) => <Banner key={i} x={960 + sd * 420} y={980} h={640} c={['#2A6A4A', '#8A1E2A'][i]} s={0.8} />)}
    {[-1, 1].map((sd, i) => <Banner key={'b' + i} x={960 + sd * 640} y={1000} h={600} c={['#2A4A8A', '#6A4A1E'][i]} s={0.7} />)}
  </YurtIn20></Sepia></Camera></> },
  // 074 билер кеңесі ханның жоқтығында да жиналады
  {s: '074', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 640]}><YurtIn20 id="cn" orda lamp={[960, 760]} chest={false}>
    {[0, 1, 2, 3, 4].map((i) => <Elder20 key={i} i={i + 10} x={[330, 560, 960, 1360, 1590][i]} y={880} s={0.98} pose="sitX" yaw={[30, 30, 0, -30, -30][i]} lookAt={960} emo={['think', 'calm', 'stern', 'think', 'determined'][i]} A={i === 2 ? {sh: [[0, 30], [30, 60], [60, 30]], el: 50, hand: 'palmUp'} : undefined} />)}
  </YurtIn20></Camera>{LT('gold', [960, 700], 0, 0.55)}</> },
  // 075 1521 күз: Ақжол көне сандықты ашады
  {s: '075', r: () => { const o = sm(F() / (D() * 0.6)); return <><Camera z={[1.15, 1.25]} focus={[1500, 740]}><Night open={o}>
    <Akzhol84 x={1340} y={1010} s={1.3} pose="kneel" yaw={50} lookAt={1640} hinge={18} emo="moved" A={{sh: [[0, 40], [20, 90]], el: 30, hand: 'open'}} B={{sh: [[0, 40], [20, 85]], el: 30, hand: 'open'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</>; }},
  // 076 Ақжол ескі қанжарды екі қолымен ұсынады
  {s: '076', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 740]}><Night chest={false}>
    <Akzhol84 x={760} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={1180} emo="moved" A={{sh: 72, el: 20, hand: 'hold'}} B={{sh: 70, el: 22, hand: 'hold'}} item={DG(0.6)} />
    <Esen20 x={1180} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={760} emo="surprised" />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 077 Есен қанжарды ұстауға бата алмайды
  {s: '077', r: () => <><Camera z={[1.6, 1.65]} focus={[1120, 700]}><Night chest={false}>
    <Akzhol84 x={760} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={1180} emo="warm" A={{sh: 72, el: 20, hand: 'hold'}} item={DG(0.3)} />
    <Esen20 x={1180} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={760} emo="moved" A={{sh: [[0, 20], [20, 45], [35, 30]], el: 40, hand: 'open'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // E15 Есен: «Аһ...»
  {s: 'E15', r: () => <><Camera z={[2.0, 2.05]} focus={[1180, 760]}><Night chest={false}>
    <Esen20 x={1180} y={1010} s={1.32} pose="sitX" yaw={-30} lookAt={760} pitch={0.15} emo="moved" A={{sh: 30, el: 110, hand: 'chest'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 078 Ақжол Есеннің қолын қанжардың үстіне жабады
  {s: '078', r: () => <><Camera z={[1.4, 1.45]} focus={[960, 740]}><Night chest={false}>
    <Esen20 x={1120} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={820} emo="moved" A={{sh: 66, el: 20, hand: 'hold'}} item={DG(0.4)} />
    <Akzhol84 x={800} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={1120} emo={[[0, 'warm'], [wf('078', 'ұмытпа'), 'stern']]} A={{sh: 64, el: 14, hand: 'open'}} B={{sh: [[0, 30], [wf('078', 'ар-намысымыз'), 100]], el: 60, hand: 'chest'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 079 Есен қанжарды кеудесіне басады
  {s: '079', r: () => <><Camera z={[1.55, 1.6]} focus={[1140, 680]}><Night chest={false}>
    <Esen20 x={1140} y={1010} s={1.32} pose="sitX" yaw={-25} lookAt={800} emo="determined" A={{sh: [[0, 60], [15, 40]], el: [[0, 20], [15, 120]], hand: 'hold'}} item={<g transform="rotate(-60)">{DG(0.5)}</g>} />
    <Akzhol84 x={800} y={1010} s={1.32} pose="sitX" yaw={35} lookAt={1140} emo="moved" />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // E16 Ақжол: «Һм...»
  {s: 'E16', r: () => <><Camera z={[2.0, 2.05]} focus={[800, 760]}><Night chest={false}>
    <Akzhol84 x={800} y={1010} s={1.32} pose="sitX" yaw={30} lookAt={1140} pitch={0.15} emo="moved" />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 080 Сырым есік алдында тұр, жымияды
  {s: '080', r: () => <><Camera z={[1.3, 1.35]} focus={[600, 700]}><Night chest={false}>
    <rect x={360} y={420} width={300} height={560} fill="#1A2244" /><rect x={360} y={420} width={300} height={560} fill="none" stroke="#B8863A" strokeWidth={14} />
    <Syrym47h x={510} y={Y} s={SC} yaw={30} lookAt={1100} emo={[[0, 'think'], [wf('080', 'Енді'), 'warm']]} A={{sh: [[0, 10], [wf('080', 'Есен'), 45]], el: 30, hand: 'palmUp'}} />
    <Esen20 x={1160} y={1010} s={1.32} pose="sitX" yaw={-35} lookAt={510} emo="moved" A={{sh: 40, el: 110, hand: 'hold'}} item={<g transform="rotate(-60)">{DG(0.3)}</g>} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 081 Айша Ақжолдың иығына қолын қояды
  {s: '081', r: () => <><Camera z={[1.45, 1.5]} focus={[900, 720]}><Night chest={false}>
    <Akzhol84 x={820} y={1010} s={1.32} pose="sitX" yaw={30} lookAt={1300} emo="moved" />
    <Aisha75 x={1010} y={1010} s={1.26} pose="sitX" yaw={-30} lookAt={820} emo="moved" A={{sh: [[0, 30], [14, 85]], el: [[0, 50], [14, 40]], hand: 'open'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // E17 Айша: «Ох...»
  {s: 'E17', r: () => <><Camera z={[2.0, 2.05]} focus={[1010, 760]}><Night chest={false}>
    <Aisha75 x={1010} y={1010} s={1.26} pose="sitX" yaw={-25} lookAt={820} pitch={0.2} emo="cry" A={{sh: 40, el: 120, hand: 'chest'}} />
  </Night></Camera>{LT('night', [960, 900], 0, 0.6)}</> },
  // 082 10-сабақ: төрт ұрпақтың көлеңкесі киіз үй қабырғасында
  {s: '082', r: () => <><svg width={1920} height={1080}><defs><radialGradient id="sh82" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stopColor="#F2B870" /><stop offset="1" stopColor="#4A2A1A" /></radialGradient>
    <pattern id="kr82" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M 0 0 L 60 60 M 60 0 L 0 60" stroke="#8A5A2A" strokeWidth={4} opacity={0.5} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#sh82)" /><rect width={1920} height={1080} fill="url(#kr82)" opacity={0.6} />
    <g opacity={0.82} fill="#1A0C06">{[[480, 1.06, 0.95], [820, 1.0, 1.05], [1160, 1.04, 1.0], [1460, 0.75, 1.0]].map(([x, h], i) => <g key={i} transform={`translate(${x},1080) scale(${h})`} opacity={sm((F() - i * 15) / 20)}>
      <ellipse cx={0} cy={-660} rx={58} ry={66} /><path d="M -60 -720 Q 0 -790 60 -720 Z" /><path d="M -110 0 L -120 -420 Q -110 -580 0 -590 Q 110 -580 120 -420 L 110 0 Z" /></g>)}</g></svg></> },
  // 083 таң: Төлеу кәріз басында күрегіне сүйеніп тұр
  {s: '083', r: () => <><Camera z={[1.05, 1.12]} focus={[960, 640]}><KarizAul id="k83" t="dawn">
    <Well x={900} y={1010} s={0.8} />
    <Toleu70 x={1180} y={Y} s={SC} yaw={-30} lookAt={700} emo="calm" hinge={6} A={{sh: 25, el: 35, hand: 'grip'}} item={<Spade r={-4} s={0.95} />} />
  </KarizAul></Camera>{LT('dawn', [420, 500], 0.35)}<KeyWord text="ТӨЛЕУ · 70 жаста" at={8} size={40} y={1000} /></> },
  // 084 Есен қанжарын белбеуіне қыстырып, күрек алып жүгіреді; Төлеу күледі
  {s: '084', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 640]}><KarizAul id="k83" t="dawn">
    <Well x={900} y={1010} s={0.8} />
    <Toleu70 x={1180} y={Y} s={SC} yaw={-30} lookAt={700} emo={[[0, 'sly'], [wf('084', 'Кәріз'), 'laugh']]} A={{sh: [[0, 25], [20, 120], [40, 100]], el: 60, hand: 'point'}} B={{sh: 25, el: 35, hand: 'grip'}} itemB={<Spade r={-4} s={0.95} />} />
    <Esen20 x={100 + F() * 4.4} y={Y} s={SC} yaw={70} pose="run" walkSp={0.3} emo="joy" A={{sh: 150, el: 150, hand: 'grip'}} item={<Spade r={180} />} />
  </KarizAul></Camera>{LT('dawn', [420, 500], 0.35)}</> },
  // E18 Төлеу: «Ха-ха!»
  {s: 'E18', r: () => <><Camera z={[1.9, 1.95]} focus={[1180, 560]}><KarizAul id="k83" t="dawn">
    <Toleu70 x={1180} y={Y} s={SC} yaw={-30} lookAt={700} emo="laugh" pitch={-0.15} B={{sh: 25, el: 35, hand: 'grip'}} itemB={<Spade r={-4} s={0.95} />} A={{sh: 50, el: 120, hand: 'fist'}} />
  </KarizAul></Camera>{LT('dawn', [420, 500], 0.35)}</> },
  // 085 кешкі дала, жылқы үйірі
  {s: '085', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 600]}><Jailau t="dusk" id="j85" horizon={620} mount="alatau" rays={1}>
    <Herd x0={960} y0={700} n={11} s={0.28} gait="trot" seed={31} spread={2200} wrap={2600} dust />
    <Herd x0={960} y0={860} n={4} s={0.48} gait="walk" seed={33} spread={1800} wrap={2800} />
  </Jailau></Camera>{LT('dusk', [1450, 510], 0.4)}</> },
  // 086 жазылу: түнгі дала, ауыл оттары
  {s: '086', r: () => <><Camera z={[1.0, 1.05]} focus={[960, 600]}><Jailau t="night" id="j86" horizon={640} mount="alatau" camp="aul" /></Camera>{LT('night', [1500, 170], 0.2, 0.6)}</> },
];
export {Akzhol84, Esen20};
