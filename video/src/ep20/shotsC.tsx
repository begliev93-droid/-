// 5. Қасқа жол (дәстүр) + 6. Шебер мен шәкірт (1516): 045–066, E08–E12
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {Jailau, KarizAul, YurtIn20, Scale} from './sets20';
import {Well} from '../ep15/sets15';
import {Qasym, Akzhol75, Akzhol79, Aisha66, Toleu61, Toleu65, Syrym43, Esen11, Esen15, Kuandyq, Bi, Elder20, Folk, Light20, Y, SC, Staff, Spade} from './common20';
import {sm} from './shotsA';

const LT = (t: any = 'gold', sun: [number, number] = [1500, 250], haze = 0.25, vig = 0.45) => <Light20 id="lt" t={t} sun={sun} haze={haze} vig={vig} />;
const ST = <g transform="translate(0,-90)"><Staff r={-6} /></g>;
const BST = <g transform="translate(0,-90)"><Staff r={-4} /></g>;
// билер кеңесі: орда ішінде шеңбер болып отырған билер
const Council: React.FC<{children?: React.ReactNode; qasym?: boolean; empty?: boolean}> = ({children, qasym = true, empty}) => <YurtIn20 id="cn" orda lamp={[960, 760]} chest={false}>
  {[0, 1, 2, 3].map((i) => <Elder20 key={i} i={i + 10} x={[330, 560, 1360, 1590][i]} y={880} s={0.98} pose="sitX" yaw={i < 2 ? 30 : -30} lookAt={960} emo={['think', 'calm', 'stern', 'think'][i]} A={i === 1 ? {sh: [[0, 30], [30, 60], [60, 30]], el: 50, hand: 'palmUp'} : undefined} />)}
  {qasym && !empty && <Qasym x={960} y={880} s={1.0} pose="sitX" yaw={0} lookAt={560} emo="think" />}
  {children}
</YurtIn20>;
// ауыл алаңы: би, дауласушылар, жұрт (түрлі жас)
const Dau: React.FC<{children?: React.ReactNode; split?: number}> = ({children, split = 0}) => <KarizAul id="ka" split={split}>
  {[[200, 'oldwoman', 30], [330, 'man', 35], [1620, 'woman', -35], [1740, 'boy', -40], [1840, 'oldman', -35]].map(([x, k, yw], i) => <Folk key={i} i={600 + i} kind={k as any} x={x as number} y={Y - 20} s={SC * 0.92} yaw={yw as number} lookAt={960} emo="think" />)}
  {children}
</KarizAul>;
const BiAt = (x: number, extra: any = {}) => <Bi x={x} y={Y} s={SC} yaw={0} lookAt={960} emo="stern" A={{sh: 18, el: 28, hand: 'grip'}} item={BST} {...extra} />;

export const shotsC: ShotDef[] = [
  // 045 билер кеңесі; «Қасым ханның қасқа жолы»
  {s: '045', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 640]}><Council /></Camera>{LT('gold', [960, 700], 0, 0.55)}<KeyWord text="«Қасым ханның қасқа жолы»" at={wf('045', 'Қасым ханның қасқа')} dur={110} size={70} y={330} /></> },
  // 046 билер, ақсақалдар (ауызша дәстүр)
  {s: '046', r: () => <><Camera z={[1.25, 1.3]} focus={[560, 640]}><Council qasym={false} /></Camera>{LT('gold', [960, 700], 0, 0.55)}<KeyWord text="АҢЫЗ / ДӘСТҮР" at={10} size={60} y={1000} accent="#E8A13A" /></> },
  // 047 Қасым билердің сөзін мұқият тыңдайды
  {s: '047', r: () => <><Camera z={[1.5, 1.55]} focus={[960, 600]}><Council /></Camera>{LT('gold', [960, 700], 0, 0.55)}</> },
  // 048 ауыл: бидің алдында Төлеу мен Қуандық
  {s: '048', r: () => <><Camera z={[1.0, 1.05]} focus={[960, 640]}><Dau>
    {BiAt(960)}
    <Toleu61 x={640} y={Y} s={SC} yaw={30} lookAt={960} emo="angry" A={{sh: [[0, 20], [wf('048', 'Қуандық'), 90]], el: 10, hand: 'point'}} item={undefined} B={{sh: 20, el: 30, hand: 'grip'}} itemB={<Spade r={0} s={0.9} />} />
    <Kuandyq x={1290} y={Y} s={SC} yaw={-30} lookAt={640} emo="suspicious" />
  </Dau></Camera>{LT()}<NameTag name="ҚУАНДЫҚ" role="көрші, бақшашы" at={wf('048', 'Қуандық')} align="right" /></> },
  // 049 Қуандық ашуланып қолын сілтейді
  {s: '049', r: () => <><Camera z={[1.4, 1.45]} focus={[1180, 620]}><Dau>
    {BiAt(960)}
    <Kuandyq x={1290} y={Y} s={SC} yaw={-35} lookAt={640} emo="angry" A={{sh: [[0, 40], [10, 120], [20, 60], [30, 130]], el: [[0, 30], [10, 10]], hand: 'open'}} B={{sh: 40, el: 90, hand: 'fist'}} />
  </Dau></Camera>{LT()}</> },
  // E08 Қуандық: «Һы!»
  {s: 'E08', r: () => <><Camera z={[1.9, 1.95]} focus={[1290, 560]}><Dau>
    <Kuandyq x={1290} y={Y} s={SC} yaw={-40} lookAt={640} emo="disgust" pitch={-0.15} A={{sh: 50, el: 100, hand: 'fist'}} />
  </Dau></Camera>{LT()}</> },
  // 050 би салмақты сөйлейді
  {s: '050', r: () => <><Camera z={[1.35, 1.4]} focus={[960, 600]}><Dau>
    <Toleu61 x={600} y={Y} s={SC} yaw={30} lookAt={960} emo="worried" />
    {BiAt(960, {yaw: [[0, 0], [wf('050', 'Төлеу'), -30]], lookAt: 600, A: {sh: [[0, 18], [10, 50], [wf('050', 'Төлеу'), 18]], el: 28, hand: 'grip'}, B: {sh: [[0, 20], [10, 60], [40, 20]], el: 40, hand: 'open'}})}
    <Kuandyq x={1320} y={Y} s={SC} yaw={-30} lookAt={960} emo="ashamed" />
  </Dau></Camera>{LT()}<NameTag name="БИ" role="ақсақал, 80-ге таяу" at={8} align="right" /></> },
  // 051 Төлеу күстенген қолдарын көрсетеді
  {s: '051', r: () => <><Camera z={[1.45, 1.5]} focus={[700, 600]}><Dau>
    {BiAt(1080)}
    <Toleu61 x={700} y={Y} s={SC} yaw={30} lookAt={1080} emo="pleading" A={{sh: [[0, 20], [10, 75]], el: [[0, 30], [10, 70]], hand: 'palmUp'}} B={{sh: [[0, 20], [10, 75]], el: [[0, 30], [10, 70]], hand: 'palmUp'}} />
  </Dau></Camera>{LT()}</> },
  // E09 Төлеу: «Ойбай!»
  {s: 'E09', r: () => <><Camera z={[1.9, 1.95]} focus={[700, 560]}><Dau>
    <Toleu61 x={700} y={Y} s={SC} yaw={30} lookAt={1080} emo="pleading" pitch={-0.2} A={{sh: 150, el: 40, hand: 'open'}} B={{sh: 150, el: 40, hand: 'open'}} />
  </Dau></Camera>{LT()}</> },
  // 052 би таяғымен жерге екі қатар сызық сызады
  {s: '052', r: () => { const g = wf('052', 'Аптасына'); return <><Camera z={[1.2, 1.25]} focus={[960, 680]}><Dau>
    <Toleu61 x={600} y={Y} s={SC} yaw={30} lookAt={960} emo={[[0, 'proud'], [g, 'think']]} />
    <Bi x={960} y={Y} s={SC} yaw={20} lookAt={1100} hinge={16 * sm((F() - (g - 10)) / 12)} emo="stern" A={{sh: [[0, 18], [g - 10, 45]], el: [[0, 28], [g, 5]], hand: 'grip'}} item={<g transform={`translate(0,-90) rotate(${-6 + Math.sin(F() * 0.2) * (F() > g ? 10 : 0)})`}><Staff /></g>} />
    {[0, 1].map((k) => <path key={k} d={`M 1040 ${1030 + k * 24} l ${Math.max(0, Math.min(1, (F() - g - k * 30) / 30)) * 220} 0`} stroke="#5A3A1E" strokeWidth={6} strokeLinecap="round" />)}
    <Kuandyq x={1360} y={Y} s={SC} yaw={-30} lookAt={960} emo={[[0, 'worried'], [g + 30, 'surprised']]} />
  </Dau></Camera>{LT()}</>; }},
  // 053 Қуандық қолын ұсынады
  {s: '053', r: () => <><Camera z={[1.35, 1.4]} focus={[1000, 620]}><Dau>
    <Toleu61 x={760} y={Y} s={SC} yaw={30} lookAt={1240} emo="think" />
    <Kuandyq x={1240} y={Y} s={SC} yaw={-35} lookAt={760} emo={[[0, 'ashamed'], [wf('053', 'Ертең'), 'warm']]} A={{sh: [[0, 20], [wf('053', 'Төлеу'), 62]], el: [[0, 30], [wf('053', 'Төлеу'), 12]], hand: 'open'}} />
  </Dau></Camera>{LT()}</> },
  // 054 Төлеу күлімсіреп қол алысады
  {s: '054', r: () => <><Camera z={[1.35, 1.4]} focus={[1000, 620]}><Dau>
    <Toleu61 x={820} y={Y} s={SC} yaw={35} lookAt={1180} emo={[[0, 'sly'], [20, 'joy']]} A={{sh: 62, el: 12, hand: 'open'}} B={{sh: [[0, 20], [wf('054', 'балаларыңды'), 120]], el: 40, hand: 'point'}} />
    <Kuandyq x={1180} y={Y} s={SC} yaw={-35} lookAt={820} emo="joy" A={{sh: 62, el: 12, hand: 'open'}} />
  </Dau></Camera>{LT()}</> },
  // E10 Қуандық: «Хе...»
  {s: 'E10', r: () => <><Camera z={[1.9, 1.95]} focus={[1180, 560]}><Dau>
    <Kuandyq x={1180} y={Y} s={SC} yaw={-35} lookAt={820} emo="laugh" A={{sh: 62, el: 12, hand: 'open'}} />
  </Dau></Camera>{LT()}</> },
  // 055 Ақжол мен Есен шетте қарап тұр
  {s: '055', r: () => <><Camera z={[1.3, 1.35]} focus={[860, 620]}><Dau>
    <Akzhol75 x={980} y={Y} s={SC} yaw={-25} lookAt={700} emo="warm" A={{sh: 18, el: 28, hand: 'grip'}} item={ST} B={{sh: [[0, 20], [20, 80]], el: 30, hand: 'open'}} />
    <Esen11 x={700} y={Y} s={SC} yaw={35} lookAt={980} pitch={-0.15} emo="think" />
  </Dau></Camera>{LT()}</> },
  // 056 6-сабақ: су екі арыққа бөлінеді
  {s: '056', r: () => <><Camera z={[1.1, 1.15]} focus={[1000, 820]}><KarizAul id="ka" split={sm(F() / 60)} /></Camera>{LT()}</> },
  // 057 Қасым билермен бір деңгейде отыр
  {s: '057', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 620]}><Council>
    <g /></Council></Camera>{LT('gold', [960, 700], 0, 0.55)}</>, },
  // 058 7-сабақ: таразы тепе-тең
  {s: '058', r: () => <><svg width={1920} height={1080}><defs><radialGradient id="s58"><stop offset="0" stopColor="#F2DEB0" /><stop offset="1" stopColor="#8A6A44" /></radialGradient></defs><rect width={1920} height={1080} fill="url(#s58)" /></svg>
    <Camera z={[1.0, 1.05]} focus={[960, 640]}><Scale x={960} y={960} s={1.6} tilt={Math.sin(F() * 0.08) * 10 * Math.max(0, 1 - F() / 80)} /></Camera></> },
  // 059 1516: жайлау, қартайған Ақжол, бойы өскен Есен
  {s: '059', r: () => <><Camera z={[1.05, 1.12]} focus={[960, 640]}><Jailau t="gold" id="j59" horizon={600} mount="alatau" camp="aul">
    <Akzhol79 x={760} y={Y} s={SC} yaw={30} lookAt={1200} emo="warm" A={{sh: 18, el: 28, hand: 'grip'}} item={ST} />
    <Esen15 x={1200 - Math.min(F(), 60) * 3} y={Y} s={SC} yaw={-40} pose={F() < 60 ? 'walk' : 'stand'} lookAt={760} emo="joy" />
  </Jailau></Camera>{LT()}<NameTag name="ЕСЕН" role="15 жаста" at={20} align="right" /></> },
  // 060 Есен әкесінің қылышына қол созады
  {s: '060', r: () => <><Camera z={[1.35, 1.4]} focus={[960, 620]}><Jailau t="gold" id="j59" horizon={600} mount="alatau" camp="aul">
    <Syrym43 x={1120} y={Y} s={SC} yaw={-35} lookAt={800} emo={[[0, 'smile'], [wf('060', 'Қылышыңызды'), 'think']]} />
    <Esen15 x={800} y={Y} s={SC} yaw={40} lookAt={1120} emo="determined" hinge={10 * sm((F() - (wf('060', 'Қылышыңызды'))) / 12)} A={{sh: [[0, 20], [wf('060', 'Қылышыңызды'), 55]], el: [[0, 30], [wf('060', 'Қылышыңызды'), 15]], hand: 'open'}} />
  </Jailau></Camera>{LT()}<NameTag name="СЫРЫМ" role="43 жаста, жүзбасы" at={10} align="right" /></> },
  // 061 Сырым ұлының иығынан ұстайды
  {s: '061', r: () => <><Camera z={[1.4, 1.45]} focus={[960, 600]}><Jailau t="gold" id="j59" horizon={600} mount="alatau" camp="aul">
    <Esen15 x={840} y={Y} s={SC} yaw={40} lookAt={1100} emo={[[0, 'sad'], [wf('061', 'Қылыштан'), 'think']]} />
    <Syrym43 x={1100} y={Y} s={SC} yaw={-40} lookAt={840} pitch={0.1} emo="warm" A={{sh: [[0, 20], [12, 80]], el: [[0, 30], [12, 30]], hand: 'open'}} />
  </Jailau></Camera>{LT()}</> },
  // 062 Төлеу құдыққа еңкейіп, құлағын төсейді
  {s: '062', r: () => { const g = wf('062', 'Тыңдашы'); return <><Camera z={[1.2, 1.25]} focus={[960, 680]}><KarizAul id="k62">
    <Well x={960} y={1010} s={0.8} />
    <Toleu65 x={740} y={Y} s={SC} yaw={40} lookAt={960} hinge={40 * sm((F() - (g)) / 12)} emo={[[0, 'joy'], [g, 'think']]} A={{sh: [[0, 60], [g, 20]], el: 30, hand: 'grip'}} item={<Spade r={-20} s={0.9} />} B={{sh: [[0, 20], [g, 150]], el: [[0, 30], [g, 120]], hand: 'open'}} />
    <Esen15 x={1220} y={Y} s={SC} yaw={-40} lookAt={960} hinge={25 * sm((F() - (g + 10)) / 12)} emo="think" />
  </KarizAul></Camera>{LT()}</>; }},
  // 063 Есеннің көзі жайнап кетеді
  {s: '063', r: () => <><Camera z={[1.8, 1.85]} focus={[1220, 560]}><KarizAul id="k62">
    <Well x={960} y={1010} s={0.8} />
    <Esen15 x={1220} y={Y} s={SC} yaw={-40} lookAt={800} emo="joy" A={{sh: 40, el: 90, hand: 'point'}} />
  </KarizAul></Camera>{LT()}</> },
  // E11 Есен: «Ой!»
  {s: 'E11', r: () => <><Camera z={[2.0, 2.05]} focus={[1220, 600]}><KarizAul id="k62">
    <Esen15 x={1220} y={Y} s={SC} yaw={-30} lookAt={800} emo="surprised" pitch={-0.1} />
  </KarizAul></Camera>{LT()}</> },
  // 064 Төлеу күректі Есенге ұсынады
  {s: '064', r: () => { const g = wf('064', 'Енді'); const given = F() > g + 20; return <><Camera z={[1.3, 1.35]} focus={[960, 620]}><KarizAul id="k62">
    <Well x={960} y={1010} s={0.8} />
    <Toleu65 x={760} y={Y} s={SC} yaw={40} lookAt={1160} emo="warm" A={{sh: given ? 20 : [[0, 30], [g, 70]], el: given ? 30 : 20, hand: given ? 'relax' : 'grip'}} item={given ? undefined : <Spade r={-10} s={0.9} />} />
    <Esen15 x={1160} y={Y} s={SC} yaw={-40} lookAt={760} emo={given ? 'proud' : 'think'} A={{sh: given ? 30 : [[0, 20], [g, 55]], el: 30, hand: given ? 'grip' : 'open'}} item={given ? <Spade r={-10} s={0.9} /> : undefined} />
  </KarizAul></Camera>{LT()}</>; }},
  // 065 Ақжол мен Айша киіз үйдің алдында отыр
  {s: '065', r: () => <><Camera z={[1.2, 1.25]} focus={[960, 640]}><Jailau t="gold" id="j65" horizon={600} mount="alatau">
    <g transform="translate(0,0)"><Yt /></g>
    <Akzhol79 x={820} y={Y - 40} s={SC} pose="sitX" yaw={30} lookAt={1600} emo="warm" A={{sh: [[0, 20], [20, 80]], el: 20, hand: 'point'}} />
    <Aisha66 x={1060} y={Y - 40} s={SC} pose="sitX" yaw={20} lookAt={1600} emo="smile" />
    <Esen15 x={1640} y={Y - 60} s={SC * 0.8} yaw={-30} emo="proud" A={{sh: 30, el: 30, hand: 'grip'}} item={<Spade r={-10} s={0.9} />} />
  </Jailau></Camera>{LT()}</> },
  // E12 Ақжол: «Хе-хе...»
  {s: 'E12', r: () => <><Camera z={[1.9, 1.95]} focus={[820, 720]}><Jailau t="gold" id="j65" horizon={600} mount="alatau"><Yt />
    <Akzhol79 x={820} y={Y - 40} s={SC} pose="sitX" yaw={30} lookAt={1300} emo="laugh" />
  </Jailau></Camera>{LT()}</> },
  // 066 8-сабақ: Есен кішкентай балаларға құдықты көрсетеді
  {s: '066', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 660]}><KarizAul id="k62">
    <Well x={960} y={1010} s={0.8} />
    <Esen15 x={760} y={Y} s={SC} yaw={30} lookAt={1100} hinge={14} emo="warm" A={{sh: [[0, 40], [20, 90]], el: 20, hand: 'point'}} B={{sh: 20, el: 20, hand: 'grip'}} itemB={<Spade r={-5} s={0.9} />} />
    {[0, 1, 2].map((i) => <Folk key={i} i={700 + i} kind={i === 1 ? 'girl' : 'boy'} x={1140 + i * 150} y={Y - 20} s={SC * 0.8} yaw={-40} lookAt={960} hinge={10} emo={['surprised', 'joy', 'think'][i]} />)}
  </KarizAul></Camera>{LT()}</> },
];
// Ақжолдың киіз үйі (065)
import {Yurt20} from '../lib/s2/world';
function Yt() { return <Yurt20 x={940} y={900} s={0.9} band="#8A2A1E" open={1} smoke />; }
