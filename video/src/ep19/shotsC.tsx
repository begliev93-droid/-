// 4. Қыс жорығы (1508–1509) + 5. Қасымның жеңісі (1510) (041–064, E10–E14)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Campfire} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {Lantern} from '../ep15/sets15';
import {Staff, Troop, Qylysh} from '../ep18/sets18';
import {SnowSteppe, SnowBattle, SnowPuff, ArbaUi, Manuscript, Qalam, Inkpot, HoofFelt, Banner, Grade} from './sets19';
import {sm} from './shotsA';
import {Akzhol74, Toleu60, Syrym35, Bekbolat65, QasymW, Shaybani50, Ruzbihan, Warrior, Ride, Y, SC} from './common19';

const COLD = <Grade tint="#2A4A7A" k={0.22} cold grain={0.06} />;
const COLDB = <Grade tint="#2A4A7A" k={0.22} cold grain={0.07} bars={70} />;
// жылқы үйірі қарда шабады
const Herd: React.FC<{x0: number; y: number; v: number; n?: number; s?: number; dir?: 1 | -1}> = ({x0, y, v, n = 9, s = 0.16, dir = 1}) => <>{Array.from({length: n}).map((_, i) => { const x = x0 + F() * v - i * 110 * dir * s / 0.16 + (i % 3) * 30; const yy = y + (i % 3) * 22 * s / 0.16;
  return <Horse key={i} x={x} y={yy} s={s * (0.9 + (i % 2) * 0.15)} facing={dir} walk={3} head={-10} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226', '#8A5A34', '#B8A080', '#3A2A20'][i % 7]} saddle="none" reins="none" name={'hd' + i} tailSwish={1} phase={i * 6} />; })}</>;
// ауыл төбесі: қыс, алыста арба-үйлер
const Hill: React.FC<{id?: string; children?: React.ReactNode; banner?: number; raid?: boolean}> = ({id = 'hl', children, banner = 0, raid}) => <SnowSteppe id={id} t="storm" snow={0.45} drift={0.5}>
  {[0, 1, 2].map((i) => <ArbaUi key={i} x={260 + i * 260} y={700 + (i % 2) * 8} s={0.22} i={i} smoke={i === 1} />)}
  {raid && <><Herd x0={900} y={690} v={2.2} n={8} s={0.09} /><Troop x0={760 + F() * 2.2} y={700} n={5} s={0.32} v={0} c="#3A2420" /></>}
  {banner > 0 && <g opacity={banner}><Banner x={1700} y={720} h={260} c="#2A6A4A" s={0.6} /></g>}
  {children}
</SnowSteppe>;
// Қасымның кеңесі: қардағы сызба
const SnowMap: React.FC<{k: number}> = ({k}) => { const L = (d: string, a: number) => <path d={d} stroke="#5A6A84" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - sm(k * 3 - a))} />;
  return <g transform="translate(960,960)"><ellipse cx={0} cy={0} rx={360} ry={70} fill="#E8EEF4" />
    {L('M -300 -10 Q -100 -40 60 0 T 320 -10', 0)}{L('M -200 30 Q -120 10 -60 40', 1)}{L('M 100 -40 l 40 30 l 40 -30 M 140 -10 l 0 40', 1.5)}{L('M -40 -20 l 30 10 l -30 10', 2)}</g>; };
const Council: React.FC<{k?: number; children?: React.ReactNode}> = ({k = 1, children}) => <SnowSteppe id="cn" t="day" snow={0.3} drift={0.3} ravine>
  <SnowMap k={k} />
  {children}
</SnowSteppe>;

export const shotsC: ShotDef[] = [
  // 041 [1508–1509, қыс] Шайбанидің әскері қатқан Сырдариядан өтеді
  {s: '041', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 640]}><SnowSteppe id="s41" t="storm" river snow={0.7} drift={0.7}>
    <Troop x0={200 + F() * 1.5} y={720} n={9} s={0.45} v={0} c="#3A2420" flag="#6A1E2A" />
    <Troop x0={-80 + F() * 1.8} y={800} n={7} s={0.6} v={0} c="#2A1A16" />
    <Ride who={Shaybani50} x={300 + F() * 2} y={1040} s={0.6} facing={1} walk={1.2} name="sh41" horse={{coat: '#E8E0D0'}} p={{emo: 'stern', lookAt: 1600}} />
  </SnowSteppe></Camera><Stamp kind="дерек" />{COLDB}</>},
  // 042 Ибн Рузбихан от басында жазып отыр
  {s: '042', r: () => <><Camera z={[1.25, 1.35]} focus={[900, 640]}><SnowSteppe id="s42" t="dusk" snow={0.25} drift={0.2}>
    <Campfire x={600} y={990} s={0.8} />
    <Ruzbihan x={980} y={Y} s={SC} pose="sitX" yaw={-20} lookAt={900} pitch={0.35} emo="think" A={{sh: [[0, 60], [20, 68], [40, 60], [60, 68]], el: 60, hand: 'pinch'}} B={{sh: 50, el: 70, hand: 'open'}}
      item={<g transform="rotate(-60)"><Qalam s={0.9} /></g>} />
    <g transform="translate(1000,930)"><Manuscript x={0} y={0} s={0.42} r={-6} write={sm(F() / 120)} /></g>
    <Inkpot x={1180} y={1000} s={1} />
  </SnowSteppe></Camera><NameTag name="ИБН РУЗБИХАН" role="Шайбанидің сарай тарихшысы" at={wf('042', 'Ибн')} dur={100} c="#3A5A7A" /><Grade tint="#E08060" k={0.1} grain={0.06} /></>},
  // 043 РУЗБИХАН: арбадағы киіз үйлер тізбегі, сансыз жылқы
  {s: '043', r: () => <><Camera z={[1.0, 1.12]} focus={[960, 600]} focus2={[1100, 620]}><SnowSteppe id="s43" t="day" snow={0.2} drift={0.4}>
    {[0, 1, 2, 3, 4, 5].map((i) => <ArbaUi key={i} x={-100 + i * 300 + F() * 0.8} y={720 + i * 4} s={0.26} i={i} smoke={i % 2 === 0} walk={1} roll={F() * 2} />)}
    <Herd x0={200} y={860} v={0.9} n={10} s={0.14} />
    {[0, 1, 2].map((i) => <ArbaUi key={'n' + i} x={200 + i * 760 + F() * 1.1} y={1060} s={0.6} i={i + 3} walk={1} roll={F() * 3} />)}
  </SnowSteppe></Camera><Stamp kind="дерек" src="Рузбихан сипаттамасы (мазмұны)" />{COLD}</>},
  // 044 жорық: жасақтар ауылды шауып, мал айдап кетеді (алыстан, қан жоқ)
  {s: '044', r: () => <><Camera z={[1.0, 1.15]} focus={[960, 640]} shake={[40, 80]} shakeAmp={6}><SnowSteppe id="s44" t="storm" snow={0.6} drift={0.8}>
    {[0, 1].map((i) => <ArbaUi key={i} x={1500 + i * 220} y={700} s={0.22} i={i} puller="none" />)}
    <Herd x0={1300} y={760} v={-3.2} n={11} s={0.13} dir={-1} />
    <Troop x0={1700} y={790} n={7} s={0.5} v={3.4} dir={-1} c="#3A2420" flag="#6A1E2A" />
    <SnowPuff x={1400 - F() * 3.2} y={790} w={420} id="p44" />
  </SnowSteppe></Camera><Stamp kind="дерек" />{COLDB}</>},
  // 045 ТӨЛЕУ таяғымен төбеге шығып айқайлайды
  {s: '045', r: () => <><Camera z={[1.35, 1.4]} focus={[700, 600]} shake={[4]}><Hill id="h45" raid>
    <Toleu60 x={640} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'shock'], [wf('045', 'Бекболаттың'), 'scared']]} A={{sh: [[0, 60], [6, 140]], el: 20, hand: 'grip'}} item={<g transform="translate(0,-40)"><Staff /></g>} />
  </Hill></Camera><NameTag name="ТӨЛЕУ" role="≈ 58 жаста" at={8} dur={60} x={1830} y={300} c="#3A6A5A" align="right" />{COLD}</>},
  // E10 ТӨЛЕУ «А-а-а!» — дүрбелең
  {s: 'E10', r: () => <Camera z={[2.3, 2.35]} focus={[640, 500]} shake={[2, 14]} shakeAmp={8}><Hill id="h45" raid>
    <Toleu60 x={640} y={Y} s={SC} yaw={20} lookAt={1300} emo="scared" A={{sh: 160, el: 30, hand: 'grip'}} B={{sh: 150, el: 40, hand: 'open'}} item={<g transform="translate(0,-40)"><Staff /></g>} />
  </Hill></Camera>},
  // 046 СЫРЫМ атқа қарғып мінеді
  {s: '046', r: () => { const k = sm(F() / 18); return <><Camera z={[1.3, 1.35]} focus={[1000, 620]}><Hill id="h46" raid>
    <Horse x={1100} y={1020} s={0.6} facing={1} head={-15} coat="#4A2E1E" saddle="kz" bridle reins="up" name="sy" tailSwish={1} snort={1} />
    <Syrym35 x={900 + k * 180} y={Y - k * 185} s={SC * (1 - k * 0.0)} pose={k > 0.9 ? 'ride' : 'run'} yaw={70} lookAt={1600} emo="determined" A={{sh: 110, el: 30, hand: 'grip'}} shadow={k < 0.5} />
  </Hill></Camera><NameTag name="СЫРЫМ" role="≈ 35 жаста, жүзбасы" at={8} dur={60} c="#2E4A6A" />{COLD}</>; }},
  // 047 АҚЖОЛ ұлының тізгінінен ұстайды
  {s: '047', r: () => <><Camera z={[1.2, 1.25]} focus={[900, 600]}><Hill id="h47">
    <Ride who={Syrym35} x={1150} y={1020} s={0.6} facing={1} name="sy" horse={{coat: '#4A2E1E', head: -20, snort: 1}} p={{emo: [[0, 'angry'], [wf('047', 'Қасым'), 'surprised']], lookAt: 600}} />
    <Akzhol74 x={760} y={Y} s={SC} yaw={30} lookAt={1150} pitch={-0.1} emo={[[0, 'stern'], [wf('047', 'Қасым'), 'determined']]} A={{sh: [[0, 40], [8, 95]], el: [[0, 50], [8, 10]], hand: 'grip'}} B={{sh: 20, el: 40, hand: 'fist'}} />
  </Hill></Camera><NameTag name="АҚЖОЛ" role="≈ 71 жаста" at={8} dur={70} x={90} y={300} c="#E8A13A" />{COLD}</>},
  // 048 СЫРЫМ тістеніп алысқа қарайды
  {s: '048', r: () => <Camera z={[1.55, 1.6]} focus={[1100, 620]}><Hill id="h47" raid>
    <Ride who={Syrym35} x={1150} y={1020} s={0.6} facing={1} name="sy" horse={{coat: '#4A2E1E', head: -20}} p={{emo: 'pleading', lookAt: 1800, head: -20}} />
  </Hill></Camera>},
  // E11 СЫРЫМ «Ех!» — санын бір ұрады
  {s: 'E11', r: () => <Camera z={[1.8, 1.85]} focus={[1150, 620]}><Hill id="h47">
    <Ride who={Syrym35} x={1150} y={1020} s={0.6} facing={1} name="sy" horse={{coat: '#4A2E1E', head: -20}} p={{emo: 'angry', lookAt: 600, pitch: 0.2, A: {sh: [[0, 90], [8, 30]], el: 40, hand: 'fist'}}} />
  </Hill></Camera>},
  // 049 АҚЖОЛ тізгінді жібермейді; алыста Қасымның туы көрінеді
  {s: '049', r: () => <><Camera z={[1.15, 1.25]} focus={[960, 600]} focus2={[1200, 560]}><Hill id="h47" banner={sm((F() - 30) / 40)}>
    <Ride who={Syrym35} x={1150} y={1020} s={0.6} facing={1} name="sy" horse={{coat: '#4A2E1E', head: 10}} p={{emo: [[0, 'sad'], [40, 'surprised']], lookAt: 1700}} />
    <Akzhol74 x={760} y={Y} s={SC} yaw={30} lookAt={1150} emo={[[0, 'warm'], [wf('049', 'асыққан'), 'stern']]} A={{sh: 95, el: 10, hand: 'grip'}} />
  </Hill></Camera>{COLD}</>},
  // 050 қолжазба ашылады — миниатюралар
  {s: '050', r: () => <><rect width={1920} height={1080} fill="#2A1C12" /><Camera z={[1.0, 1.15]} focus={[960, 560]}>
    <rect x={0} y={700} width={1920} height={380} fill="#5A3A22" /><Manuscript x={960} y={640} s={2.6} write={1} mini={F() > 150 ? 'battle' : 'arba'} />
    <Inkpot x={1640} y={900} s={2} /><g transform="translate(1500,880) rotate(-20)"><Qalam s={3} /></g>
    <g transform="translate(320,860)"><Lantern s={1.4} /></g>
  </Camera><Stamp kind="дерек" src="«Михман-наме-йи Бұхара», 1509" /><Grade tint="#F0A060" k={0.12} grain={0.08} leak="#FFC080" /></>},
  // 051 5-сабақ: түн, тарихшы шырақ жанында жазады
  {s: '051', r: () => <><Camera z={[1.1, 1.18]} focus={[960, 620]}><SnowSteppe id="s51" t="night" snow={0.15} drift={0.2}>
    <g transform="translate(700,880)"><Lantern s={1.2} /></g>
    <Ruzbihan x={960} y={Y} s={SC} pose="sitX" yaw={-15} lookAt={900} pitch={0.35} emo="think" A={{sh: [[0, 60], [20, 68], [40, 60], [60, 68], [80, 60]], el: 60, hand: 'pinch'}} item={<g transform="rotate(-60)"><Qalam s={0.9} /></g>} />
    <g transform="translate(990,930)"><Manuscript x={0} y={0} s={0.42} r={-6} /></g>
  </SnowSteppe></Camera><Grade tint="#203060" k={0.15} grain={0.07} /></>},
  // 052 [1510] Қасымның туы боранда желбірейді; Қасым атта
  {s: '052', r: () => <><Camera z={[1.2, 1.05]} focus={[1000, 520]}><SnowSteppe id="s52" t="storm" snow={0.8} drift={0.9} hills>
    <Banner x={1250} y={1040} h={780} c="#2A6A4A" s={1} wave={2} />
    <Ride who={QasymW} x={860} y={1060} s={0.7} facing={1} name="q52" horse={{coat: '#2A1E18', head: 5}} p={{emo: 'determined', lookAt: 1600, pitch: -0.05}} />
    {[0, 1, 2, 3, 4].map((i) => <Ride key={i} who={(p) => <Warrior i={i} winter {...p} />} x={200 + i * 120} y={860 + (i % 2) * 12} s={0.28} facing={1} name={'w52' + i} horse={{coat: ['#6A4428', '#9A7A52', '#4A3226', '#8A5A34', '#2A1E18'][i]}} p={{emo: 'stern'}} />)}
  </SnowSteppe></Camera><Stamp kind="дерек" /><NameTag name="ҚАСЫМ СҰЛТАН" role="≈ 60 жаста" at={wf('052', 'Қасым')} dur={80} c="#4A6A2A" />{COLDB}</>},
  // 053 ҚАСЫМ қарға таяқпен сызба сызады
  {s: '053', r: () => <><Camera z={[1.15, 1.25]} focus={[960, 680]}><Council k={F() / 150}>
    <QasymW x={760} y={Y} s={SC} hinge={20} yaw={30} lookAt={960} pitch={0.35} emo={[[0, 'think'], [wf('053', 'Біз'), 'determined']]} A={{sh: [[0, 60], [30, 80], [60, 55], [90, 80], [120, 60]], el: 20, hand: 'hold'}} item={<path d="M 0 -10 L 0 190" stroke="#6A4A2A" strokeWidth={7} strokeLinecap="round" />} />
    <Syrym35 x={1180} y={Y} s={SC} yaw={-30} lookAt={960} pitch={0.3} emo="think" />
    <Toleu60 x={1420} y={Y - 30} s={SC * 0.95} yaw={-30} lookAt={960} pitch={0.25} emo="surprised" item={<g transform="translate(0,-40)"><Staff /></g>} A={{sh: 35, el: 45, hand: 'grip'}} />
    <Bekbolat65 x={1640} y={Y - 50} s={SC * 0.9} yaw={-35} lookAt={960} emo="calm" />
  </Council></Camera>{COLD}</>},
  // 054 тұяққа киіз орау: ірі план + жауынгерлер
  {s: '054', r: () => { const w = sm((F() - 20) / 70); return <><Camera z={[1.0, 1.06]} focus={[960, 600]}><SnowSteppe id="s54" t="day" snow={0.3} drift={0.3} hills={false}>
    <HoofFelt x={760} y={1020} s={1.4} wrap={w} coat="#4A2E1E" />
    <Warrior i={5} winter x={1150} y={Y} s={SC * 1.1} pose="kneel" yaw={-35} lookAt={760} pitch={0.35} emo="determined" A={{sh: [[0, 70], [15, 85], [30, 70], [45, 85], [60, 70]], el: 40, hand: 'grip'}} B={{sh: 60, el: 50, hand: 'grip'}} />
    <QasymW x={1600} y={Y - 40} s={SC * 0.9} yaw={-30} lookAt={900} emo="stern" A={{sh: [[0, 20], [wf('054', 'Қар'), 60]], el: 70, hand: 'point'}} />
  </SnowSteppe></Camera>
    <KeyWord text="ТҰЯҚҚА — КИІЗ" at={wf('054', 'киіз')} dur={80} y={170} size={70} stagger={0} />{COLD}</>; }},
  // 055 ҚАСЫМ Сырымның иығына қолын салады
  {s: '055', r: () => <><Camera z={[1.55, 1.6]} focus={[960, 560]}><Council k={1}>
    <QasymW x={800} y={Y} s={SC} yaw={30} lookAt={1150} emo={[[0, 'calm'], [wf('055', 'Белгіні'), 'stern']]} A={{sh: [[0, 30], [10, 92]], el: [[0, 40], [10, 5]], hand: 'open'}} />
    <Syrym35 x={1150} y={Y} s={SC} yaw={-30} lookAt={800} emo="determined" />
  </Council></Camera>{COLD}</>},
  // 056 СЫРЫМ әкесіне қарап, басын изейді
  {s: '056', r: () => <><Camera z={[1.4, 1.45]} focus={[1050, 560]}><Council k={1}>
    <Syrym35 x={1150} y={Y} s={SC} yaw={[[0, -30], [wf('056', 'Бұл'), 30]]} lookAt={F() > wf('056', 'Бұл') ? 1600 : 800} pitch={[[0, 0], [8, 0.18], [16, 0]]} emo={[[0, 'determined'], [wf('056', 'асықпаймын'), 'smile']]} A={{sh: 60, el: 120, hand: 'chest'}} />
    <Akzhol74 x={1560} y={Y} s={SC} yaw={-30} lookAt={1150} emo={[[0, 'calm'], [wf('056', 'асықпаймын'), 'warm']]} />
  </Council></Camera>{COLD}</>},
  // 057 ШАЙҚАС: өзектен шыққан жасақ, қар бұрқағы (алыстан, қансыз)
  {s: '057', r: () => <><Camera z={[1.0, 1.12]} focus={[960, 640]} shake={[30, 70, 120]} shakeAmp={7}><SnowSteppe id="s57" t="storm" snow={0.7} drift={0.8} ravine>
    <SnowBattle meet={sm(F() / 120)} horizon={600} win={sm((F() - 150) / 60)} />
  </SnowSteppe></Camera><Stamp kind="дерек" />{COLDB}</>},
  // E12 ТӨЛЕУ «Ура-а!» — таяғын бұлғайды
  {s: 'E12', r: () => <Camera z={[2.1, 2.15]} focus={[700, 520]}><Hill id="h58">
    <Toleu60 x={700} y={Y} s={SC} yaw={30} lookAt={1300} pitch={-0.15} emo="laugh" A={{sh: [[0, 120], [8, 165], [16, 130], [24, 165]], el: 10, hand: 'grip'}} B={{sh: 150, el: 20, hand: 'open'}} item={<g transform="translate(0,-40)"><Staff /></g>} />
  </Hill></Camera>},
  // 058 ТӨЛЕУ: жылқылар қайтады
  {s: '058', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 620]}><Hill id="h58">
    <Herd x0={1900} y={820} v={-3} n={9} s={0.2} dir={-1} />
    <SnowPuff x={1900 - F() * 3} y={850} w={380} id="p58" />
    <Toleu60 x={560} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'joy'], [wf('058', 'Бекболат'), 'surprised']]} A={{sh: [[0, 150], [wf('058', 'Бекболат'), 100]], el: 10, hand: 'point'}} />
    <Bekbolat65 x={300} y={Y} s={SC} yaw={30} lookAt={1300} emo="surprised" />
  </Hill></Camera>{COLD}</>},
  // E13 БЕКБОЛАТ «Ха-ха!» — қуанып күледі
  {s: 'E13', r: () => <Camera z={[2.2, 2.25]} focus={[640, 500]}><Hill id="h58">
    <Bekbolat65 x={640} y={Y} s={SC} yaw={30} lookAt={1300} pitch={-0.1} emo="laugh" A={{sh: 40, el: 120, hand: 'open'}} />
  </Hill></Camera>},
  // 059 БЕКБОЛАТ торы биесін құшақтайды, қасында құлын
  {s: '059', r: () => <><Camera z={[1.4, 1.45]} focus={[900, 640]}><Hill id="h59">
    <Horse x={1050} y={1010} s={0.55} facing={-1} head={40} coat="#8A4A2A" mane="#3A1A10" saddle="none" reins="none" name="tory" tailSwish={1} />
    <Horse x={1420} y={1020} s={0.3} facing={-1} head={10} coat="#9A5A34" saddle="none" reins="none" name="qulyn" tailSwish={1} walk={0.3} />
    <Bekbolat65 x={760} y={Y} s={SC} yaw={40} lookAt={1000} pitch={0.1} emo={[[0, 'joy'], [wf('059', 'Құлынымен'), 'moved']]} A={{sh: 100, el: 40, hand: 'open'}} B={{sh: 90, el: 60, hand: 'open'}} />
  </Hill></Camera>{COLD}</>},
  // 060 6-сабақ: жоғарыдан — өзек ішінде жасырынған жасақ, қардағы сызба
  {s: '060', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 700]}><SnowSteppe id="s60" t="day" snow={0.3} drift={0.4} ravine horizon={480}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Ride key={i} who={(p) => <Warrior i={i} winter {...p} />} x={240 + i * 200} y={880 + (i % 2) * 24} s={0.26} facing={1} name={'r60' + i} horse={{coat: ['#6A4428', '#9A7A52', '#4A3226', '#8A5A34', '#2A1E18', '#B8A080', '#3A2A20'][i], head: 40}} p={{emo: 'calm'}} />)}
    <Troop x0={1900 - F() * 1.2} y={560} n={8} s={0.28} v={0} dir={-1} c="#3A2420" flag="#6A1E2A" />
  </SnowSteppe></Camera>{COLD}</>},
  // 061 СЫРЫМ ентігіп: «артынан өтейік!»
  {s: '061', r: () => <><Camera z={[1.35, 1.4]} focus={[1100, 560]}><SnowSteppe id="s61" t="dusk" snow={0.3} drift={0.4} river>
    <Ride who={Syrym35} x={1150} y={1040} s={0.62} facing={-1} name="sy" horse={{coat: '#4A2E1E', head: -10, snort: 1}} p={{emo: [[0, 'joy'], [wf('061', 'Қазір'), 'determined']], lookAt: 600, A: {sh: [[0, 40], [wf('061', 'Сырдариядан'), 130]], el: 20, hand: 'point'}}} />
    <Ride who={QasymW} x={640} y={1040} s={0.62} facing={1} name="q61" horse={{coat: '#2A1E18'}} p={{emo: 'calm', lookAt: 1150}} />
  </SnowSteppe></Camera>{COLD}</>},
  // E14 ҚАСЫМ «Хм.» — қатаң
  {s: 'E14', r: () => <Camera z={[1.8, 1.85]} focus={[660, 620]}><SnowSteppe id="s61" t="dusk" snow={0.3} drift={0.4} river>
    <Ride who={QasymW} x={640} y={1040} s={0.62} facing={1} name="q61" horse={{coat: '#2A1E18'}} p={{emo: 'stern', lookAt: 1150, pitch: 0.1}} />
  </SnowSteppe></Camera>},
  // 062 ҚАСЫМ қылышын қынына салады
  {s: '062', r: () => { const k = sm((F() - 40) / 40); return <><Camera z={[1.5, 1.55]} focus={[700, 520]}><SnowSteppe id="s61" t="dusk" snow={0.3} drift={0.4} river>
    <Ride who={QasymW} x={640} y={1040} s={0.62} facing={1} name="q61" horse={{coat: '#2A1E18'}} p={{emo: [[0, 'stern'], [wf('062', 'Өзеннің'), 'calm']], lookAt: 1150, item: k < 0.95 ? <g transform={`rotate(${-50 + k * 120})`}><Qylysh /></g> : undefined, A: {sh: 90 - k * 70, el: 30, hand: 'hold'}}} />
    <Ride who={Syrym35} x={1150} y={1040} s={0.62} facing={-1} name="sy" horse={{coat: '#4A2E1E'}} p={{emo: [[0, 'surprised'], [wf('062', 'Өзеннің'), 'think']], lookAt: 600}} />
  </SnowSteppe></Camera>{COLD}</>; }},
  // 063 ҚАСЫМ атын кері бұрады; жасақ соңынан ереді
  {s: '063', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 600]}><SnowSteppe id="s63" t="dusk" snow={0.25} drift={0.4} river>
    <Ride who={QasymW} x={1100 - F() * 1.2} y={1040} s={0.55} facing={-1} walk={1} name="q63" horse={{coat: '#2A1E18'}} p={{emo: 'calm'}} />
    {[0, 1, 2, 3].map((i) => <Ride key={i} who={(p) => <Warrior i={i} winter {...p} />} x={1400 + i * 170 - F() * 1.2} y={980 + (i % 2) * 16} s={0.36} facing={-1} walk={1} name={'w63' + i} horse={{coat: ['#6A4428', '#9A7A52', '#4A3226', '#8A5A34'][i], phase: i * 5}} p={{emo: 'calm'}} />)}
  </SnowSteppe></Camera>{COLD}</>},
  // 064 7-сабақ: жасақ кешкі қарлы далада үйге қайтады (сұлба)
  {s: '064', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 560]}><SnowSteppe id="s64" t="dusk" snow={0.15} drift={0.3}>
    <Troop x0={1700 - F() * 0.9} y={760} n={12} s={0.42} v={0} dir={-1} c="#2A2030" flag="#2A6A4A" />
    {[0, 1, 2].map((i) => <ArbaUi key={i} x={200 + i * 260} y={720} s={0.2} i={i} smoke />)}
  </SnowSteppe></Camera><Grade tint="#E08070" k={0.12} grain={0.05} bars={60} leak="#FFB090" /></>},
];
