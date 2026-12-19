// 4. Сауран (1470, қыс) + 5. Жеңіліс пен жеңіс (1470-жж.) (037–065)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Tu, Campfire} from '../ep14/props14';
import {Stamp, Horde as Horde14} from '../ep14/sets14';
import {Sepia, Betpaq} from '../ep15/sets15';
import {Aul} from '../ep16/sets16';
import {Land, Yurt13} from '../ep13/sets';
import {Rock} from '../ep17/sets17';
import {SauranOut, SauranFar, KarizLine, KarizCut, Pass, Clash, Troop, Qylysh, NanTuz} from './sets18';
import {Akzhol, Toleu, Qarabai, Kerey, Zhanibek, Erenshi, Mahmud, Buryndyq, Shaybani, Sheber, Ride, Folk, Y, SC} from './common18';

const run = (x0: number, v: number) => x0 + F() * v;
const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
// Сауран алдындағы жазық: артта қала, алдыңғы жоспарда салт аттылар
const Field: React.FC<{id?: string; children?: React.ReactNode; t?: 'day' | 'dawn' | 'sunset'}> = ({id = 'fd', children, t = 'day'}) => <Land t={t} id={id} horizon={660} mount={false}>
  <SauranFar x={1250} y={668} s={0.5} />
  {children}
</Land>;
const Army: React.FC<{x0?: number; y?: number; n?: number}> = ({x0 = 200, y = 860, n = 7}) => <>{Array.from({length: n}).map((_, i) => <Horse key={i} x={x0 + i * 150 + (i % 2) * 40} y={y + (i % 2) * 26} s={0.3} head={20 + (i % 3) * 15} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226', '#8A5A34'][i % 5]} saddle="kz" bridle reins="up" name={'ar' + i} tailSwish={1} />)}
  {Array.from({length: n}).map((_, i) => <Folk key={'f' + i} i={380 + i} kind="man" x={x0 + i * 150 + (i % 2) * 40 - 5} y={y + (i % 2) * 26 - 112 + 0.3 * 1.12 * 150} s={0.3 * 1.12} pose="ride" yaw={70} shadow={false} emo="determined" A={{sh: i % 3 === 0 ? 150 : 40, el: 20, hand: 'grip'}} />)}</>;
// кәріз құдығы — ірі: шебер ішінде (dy — қанша төмен), Төлеу шетінде
const Hole: React.FC<{dy: number; toleuLean?: number; sheberEmo?: string | [number, string][]; toleuEmo?: string | [number, string][]; sheberArm?: object; id?: string; muddy?: boolean}> = ({dy, toleuLean = 0, sheberEmo = 'warm', toleuEmo = 'surprised', sheberArm, id = 'kh', muddy}) =>
  <KarizLine id={id} city={false}>
    <defs><clipPath id={`${id}c`}><path d="M 0 0 L 1920 0 L 1920 905 Q 960 935 0 905 Z" /></clipPath></defs>
    <g transform="translate(900,960)">
      <path d="M -460 30 Q -400 -120 -190 -140 Q 0 -150 190 -140 Q 400 -120 460 30 Q 0 110 -460 30 Z" fill="#B89A6A" stroke="#6A5034" strokeWidth={4} />
      <ellipse cx={0} cy={-62} rx={230} ry={60} fill="#8A6E48" stroke="#5A4026" strokeWidth={4} /><ellipse cx={0} cy={-58} rx={170} ry={40} fill="#1A100A" />
    </g>
    <path d="M 900 300 L 900 900" stroke="#C8A870" strokeWidth={6} />
    <g clipPath={`url(#${id}c)`}><Sheber x={900} y={1000 + dy} s={SC} yaw={10} lookAt={1300} pitch={-0.2} emo={sheberEmo} A={{sh: 160, el: 10, hand: 'grip'}} B={{sh: 150, el: 15, hand: 'grip'}} {...(sheberArm ?? {})} /></g>
    <path d="M 730 902 Q 900 940 1070 902" stroke="#8A6E48" strokeWidth={10} fill="none" />
    <Toleu x={1400} y={Y} s={SC} yaw={-35} lookAt={900} hinge={toleuLean} pitch={0.15 + toleuLean / 200} emo={toleuEmo} A={{sh: 20 + toleuLean, el: 30, hand: 'open'}} B={{sh: 25 + toleuLean, el: 30, hand: 'open'}} />
    {muddy && <g>{[0, 1, 2].map((i) => <circle key={i} cx={870 + i * 22} cy={1000 + dy - 300 + i * 6} r={7} fill="#5A4026" opacity={0} />)}</g>}
  </KarizLine>;

export const shotsB: ShotDef[] = [
  // 037 [1470] Сауранның алдындағы жазық; Еренші сұлтан атта
  {s: '037', r: () => <><Camera z={[1.05, 1.2]} focus={[900, 660]}><Field id="f37">
    <Army x0={180} y={850} n={7} />
    <Ride who={Erenshi} x={run(1300, -0.6)} y={1010} s={0.7} facing={-1} walk={1} name="e37" horse={{coat: '#E8E0D0', mane: '#8A8070'}} p={{emo: 'determined', lookAt: 300}} />
    <Tu x={1580} y={1060} h={560} c="#B82A2A" />
  </Field></Camera><NameTag name="ЕРЕНШІ СҰЛТАН" role="Жәнібектің үлкен ұлы" at={wf('037', 'Еренші')} dur={100} c="#8A1E1E" align="right" /><Stamp kind="дерек" /></>},
  // 038 ЕРЕНШІ қылышын көтеріп, әскерге бұрылады; Төлеу мен Ақжол әскерде
  {s: '038', r: () => <Camera z={[1.35, 1.4]} focus={[960, 600]}><Field id="f37">
    <Army x0={120} y={850} n={4} />
    <Ride who={Toleu} x={420} y={990} s={0.62} name="t38" horse={{coat: '#8A5A34', head: 30}} p={{emo: 'determined', lookAt: 1300}} />
    <Ride who={Akzhol} x={760} y={1010} s={0.64} name="a38" horse={{coat: '#6A4428', head: 25}} p={{emo: 'calm', lookAt: 1300}} />
    <Ride who={Erenshi} x={1350} y={1010} s={0.7} facing={-1} name="e37" horse={{coat: '#E8E0D0', mane: '#8A8070', head: 10}} p={{item: <Qylysh />, emo: [[0, 'determined'], [wf('038', 'қорғауға'), 'stern']], lookAt: 400, A: {sh: [[0, 60], [12, 160], [wf('038', 'қорғауға'), 120]], el: [[0, 40], [12, 10]], hand: 'hold'}}} />
  </Field></Camera>},
  // 039 алыстағы шайқас: шаң, аттар; қан жоқ
  {s: '039', r: () => <><Camera z={[1.0, 1.08]} focus={[960, 620]}><Land t="day" id="f39" horizon={640} mount={false}>
    <SauranFar x={1500} y={648} s={0.34} />
    <Clash y={760} meet={0.25 + F() / 300} n={28} flagL="#B82A2A" flagR="#123A2E" />
  </Land></Camera><Stamp kind="дерек" src="«Нұсрат-наме», «Шайбани-наме»" /></>},
  // 040 сепия: Шайбани бір уыс адаммен қашады
  {s: '040', r: () => <><Sepia id="sp40"><Camera z={[1.1, 1.15]} focus={[960, 640]}><Betpaq t="day" id="b40">
    <Ride who={Shaybani} x={run(1300, -3)} y={960} s={0.56} facing={-1} walk={2} name="sh40" horse={{coat: '#2A1E18'}} p={{emo: 'angry', lookAt: 0}} />
    {[0, 1, 2].map((i) => <Ride key={i} who={(p) => <Folk i={400 + i} kind="man" {...p} />} x={run(1560 + i * 180, -3)} y={900 - i * 20} s={0.46 - i * 0.04} facing={-1} walk={2} name={'r40' + i} horse={{coat: ['#6A4428', '#4A3226', '#9A7A52'][i]}} p={{emo: 'tired'}} />)}
  </Betpaq></Camera></Sepia><KeyWord text="→ БҰХАРА" at={wf('040', 'Бұхараға')} dur={70} x={380} y={220} size={60} stagger={0} /><Stamp kind="дерек" /></>},
  // E08 ТӨЛЕУ «Ха-ха! Жеңдік!»
  {s: 'E08', r: () => <Camera z={[1.9, 1.95]} focus={[620, 520]}><Field id="f37">
    <Ride who={Toleu} x={620} y={1000} s={0.72} name="t41" horse={{coat: '#8A5A34', head: 10}} p={{emo: 'laugh', lookAt: 1600, pitch: [[0, -0.1], [6, 0], [12, -0.1], [18, 0]], A: {sh: [[0, 60], [6, 165]], el: 10, hand: 'fist'}}} />
  </Field></Camera>},
  // 041 ТӨЛЕУ қуанып, ат үстінде қолын көтереді
  {s: '041', r: () => <Camera z={[1.45, 1.5]} focus={[800, 600]}><Field id="f37">
    <Ride who={Toleu} x={620} y={1000} s={0.72} name="t41" horse={{coat: '#8A5A34', head: 10}} p={{emo: 'joy', lookAt: 1600, A: {sh: [[0, 165], [wf('041', 'Оның'), 95]], el: [[0, 10], [wf('041', 'Оның'), 5]], hand: [[0, 'fist'], [wf('041', 'Оның'), 'point']] as unknown as 'fist'}}} />
    <Ride who={Akzhol} x={1100} y={1020} s={0.66} name="a41" horse={{coat: '#6A4428', head: 25}} p={{emo: 'calm', lookAt: 1700}} />
  </Field></Camera>},
  // 042 АҚЖОЛ алысқа, Шайбанидің шаңына қарап
  {s: '042', r: () => <Camera z={[1.9, 1.95]} focus={[1080, 560]}><Field id="f37">
    <Ride who={Akzhol} x={1100} y={1020} s={0.66} name="a41" horse={{coat: '#6A4428', head: 25}} p={{emo: [[0, 'think'], [wf('042', 'жеңілгенде'), 'sad']], lookAt: 1800, pitch: 0.04}} />
  </Field></Camera>},
  // 043 5-сабақ: бос далада Шайбанидің жалғыз туы
  {s: '043', r: () => <Camera z={[1.0, 1.15]} focus={[1100, 640]}><Betpaq t="dusk" id="b43">
    <g transform="rotate(-8,1100,1000)"><Tu x={1100} y={1000} h={460} c="#123A2E" /></g>
  </Betpaq></Camera>},
  // 044 [1470] Сауранның қақпасы ашылады
  {s: '044', r: () => <><Camera z={[1.25, 1.5]} focus={[960, 500]}><SauranOut id="s44" gate={sm((F() - 20) / 80)} /></Camera><Stamp kind="дерек" src="ортағасыр сипаттамасы, археология" />
    <KeyWord text="ЖЕТІ ҚАБАТ ҚАБЫРҒА · ОР" at={wf('044', 'жеті')} dur={110} y={300} size={60} stagger={0} /></>},
  // 045 ҚАРАБАЙ атпен қақпаға ұмтылады
  {s: '045', r: () => <Camera z={[1.3, 1.35]} focus={[900, 640]}><SauranOut id="s44" gate={1}>
    <Ride who={Qarabai} x={run(300, 3.2)} y={1010} s={0.68} walk={2} name="q45" horse={{coat: '#3A2418', head: 0}} p={{emo: 'greedy', lookAt: 1200, A: {sh: [[0, 60], [12, 150]], el: 20, hand: 'fist'}}} />
  </SauranOut></Camera>},
  // E09 ҚАРАБАЙ «Һа-ха!» — қызығып күледі
  {s: 'E09', r: () => <Camera z={[1.9, 1.95]} focus={[900, 690]}><SauranOut id="s44" gate={1}>
    <Ride who={Qarabai} x={900} y={1010} s={0.68} name="q45" horse={{coat: '#3A2418', head: 10}} p={{emo: 'laugh', lookAt: 1200, pitch: [[0, -0.1], [6, 0], [12, -0.1]], A: {sh: 150, el: 20, hand: 'fist'}}} />
  </SauranOut></Camera>},
  // E10 ЕРЕНШІ «Әй!» — қатаң айқай
  {s: 'E10', r: () => <Camera z={[1.9, 1.95]} focus={[1230, 690]}><SauranOut id="s44" gate={1}>
    <Ride who={Erenshi} x={1250} y={1010} s={0.7} facing={-1} name="e46" horse={{coat: '#E8E0D0', mane: '#8A8070', head: 0}} p={{emo: 'rage', lookAt: 600, A: {sh: [[0, 40], [5, 100]], el: [[0, 40], [5, 5]], hand: 'open'}}} />
  </SauranOut></Camera>},
  // 046 ЕРЕНШІ Қарабайдың алдын кеседі
  {s: '046', r: () => <Camera z={[1.4, 1.45]} focus={[1000, 620]}><SauranOut id="s44" gate={1}>
    <Ride who={Qarabai} x={720} y={1010} s={0.68} name="q45" horse={{coat: '#3A2418', head: 40}} p={{emo: [[0, 'surprised'], [wf('046', 'ұры'), 'ashamed']], lookAt: 1250}} />
    <Ride who={Erenshi} x={1250} y={1010} s={0.7} facing={-1} name="e46" horse={{coat: '#E8E0D0', mane: '#8A8070', head: 0}} p={{emo: [[0, 'angry'], [wf('046', 'Бүгін'), 'stern']], lookAt: 700, A: {sh: [[0, 100], [wf('046', 'Бүгін'), 50]], el: [[0, 5], [wf('046', 'Бүгін'), 40]], hand: [[0, 'open'], [wf('046', 'Бүгін'), 'point']] as unknown as 'open'}}} />
  </SauranOut></Camera>},
  // 047 қала адамдары қақпа алдында нан-тұз ұстап тұр
  {s: '047', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 620]}><SauranOut id="s44" gate={1}>
    <Folk i={471} kind="oldman" x={960} y={Y - 40} s={1.05} yaw={-10} lookAt={600} emo="worried" A={{sh: 60, el: 40, hand: 'hold'}} B={{sh: 60, el: 40, hand: 'hold'}} />
    <g transform="translate(1000,650)"><NanTuz s={0.85} /></g>
    <Folk i={472} kind="man" x={700} y={Y - 60} s={1.0} yaw={15} lookAt={960} emo="worried" />
    <Folk i={473} kind="woman" x={1220} y={Y - 60} s={1.0} yaw={-15} lookAt={960} emo="worried" A={{sh: 20, el: 110, ab: 20, hand: 'chest'}} />
    <Folk i={474} kind="boy" x={1380} y={Y - 50} s={1.0} yaw={-20} lookAt={960} emo="surprised" />
    <Folk i={475} kind="oldwoman" x={560} y={Y - 50} s={1.0} yaw={20} lookAt={960} emo="worried" />
  </SauranOut></Camera><Stamp kind="дерек" src="кейін Сығанақ — Бұрындыққа" /></>},
  // 048 6-сабақ: Еренші қала ақсақалынан нан-тұз алады (аттан түскен)
  {s: '048', r: () => <Camera z={[1.4, 1.45]} focus={[960, 640]}><SauranOut id="s44" gate={1}>
    <Folk i={471} kind="oldman" x={1120} y={Y - 40} s={1.05} yaw={-30} lookAt={800} emo="moved" A={{sh: 60, el: 40, hand: 'hold'}} B={{sh: 60, el: 40, hand: 'hold'}} item={<g transform="rotate(-90) translate(20,30)"><NanTuz s={0.8} /></g>} />
    <Erenshi x={800} y={Y - 30} s={1.05} yaw={30} lookAt={1120} pitch={0.08} emo="warm" A={{sh: 55, el: 30, hand: 'open'}} B={{sh: 50, el: 30, hand: 'open'}} />
    <Horse x={330} y={1030} s={0.86} head={70} coat="#E8E0D0" mane="#8A8070" saddle="kz" bridle reins="down" name="e48" tailSwish={1} />
  </SauranOut></Camera>},
  // 049 қала сыртындағы кәріз құдықтары → жердің кесігі
  {s: '049', r: () => { const t = wf('049', 'Археологтар'); return <>{F() < t ? <Camera z={[1.0, 1.12]} focus={[860, 700]}><KarizLine id="k49" winch={2} /></Camera> : <KarizCut id="kc49" />}<Stamp kind="дерек" src="Сауран, археология" /></>; }},
  // 050 ШЕБЕР құдыққа арқанмен түсіп жатыр; Төлеу таңырқап қарайды
  {s: '050', r: () => <><Camera z={[1.2, 1.25]} focus={[1050, 640]}><Hole dy={sm(F() / 120) * 260} toleuLean={sm(F() / 60) * 24} toleuEmo="surprised" /></Camera><NameTag name="ШЕБЕР" role="Сауранның кәрізшісі" at={8} dur={80} c="#2A4A3A" /></>},
  // E11 ТӨЛЕУ «Ой-бу...» — таңғалады
  {s: 'E11', r: () => <Camera z={[1.6, 1.65]} focus={[1250, 600]}><Hole dy={260} toleuLean={30} toleuEmo="shock" /></Camera>},
  // 051 ТӨЛЕУ құдықтың аузына еңкейеді
  {s: '051', r: () => <Camera z={[1.3, 1.35]} focus={[1100, 640]}><Hole dy={260 - sm(F() / 90) * 60} toleuLean={30 + sm(F() / 40) * 12} toleuEmo={[[0, 'surprised'], [wf('051', 'Ешкім'), 'think']]} sheberEmo="calm" /></Camera>},
  // 052 ШЕБЕР жымиып құдықтан шығады; қолында балшық
  {s: '052', r: () => { const k = sm(F() / 100); return <Camera z={[1.3, 1.35]} focus={[1050, 600]}><Hole dy={200 - k * 210} toleuLean={30 - k * 28} toleuEmo={[[0, 'think'], [wf('052', 'Маған'), 'moved']]} sheberEmo="warm"
    sheberArm={k > 0.95 ? {A: {sh: 50, el: 60, hand: 'palmUp'}, B: {sh: 20, el: 30, hand: 'relax'}, pitch: 0} : undefined} /></Camera>; }},
  // E12 ШЕБЕР «Һе-һе...» — жылы күлкі
  {s: 'E12', r: () => <Camera z={[2.1, 2.15]} focus={[920, 520]}><Hole dy={-10} toleuLean={2} sheberEmo="laugh" sheberArm={{A: {sh: 50, el: 60, hand: 'palmUp'}, B: {sh: 20, el: 30, hand: 'relax'}, pitch: [[0, -0.05], [6, 0.03], [12, -0.05]]}} /></Camera>},
  // 053 7-сабақ: кәріз кесігі, су ағады, алыста бақ
  {s: '053', r: () => <Camera z={[1.0, 1.08]} focus={[960, 640]}><KarizCut id="kc53" label={false} /></Camera>},
  // 054 [1470-жж.] сепия: Шайбанидің жаңа әскері
  {s: '054', r: () => <><Sepia id="sp54"><Camera z={[1.0, 1.1]} focus={[960, 600]}><Land t="day" id="l54" horizon={640}>
    <Horde14 y={760} n={46} spread={1900} />
  </Land></Camera></Sepia><Stamp kind="дерек" /></>},
  // 055 кешкі дала; шаршаған жауынгерлер қайтып келеді (Созақ түбіндегі жеңіліс)
  {s: '055', r: () => <><Camera z={[1.1, 1.15]} focus={[960, 640]}><Land t="sunset" id="l55" horizon={620} mount>
    <Ride who={Mahmud} x={run(1500, -0.7)} y={960} s={0.55} facing={-1} walk={1} name="m55" horse={{coat: '#4A3226', head: 70}} p={{emo: 'tired', lookAt: 0, pitch: 0.2}} />
    <Ride who={Buryndyq} x={run(1760, -0.7)} y={920} s={0.5} facing={-1} walk={1} name="b55" horse={{coat: '#9A7A52', head: 70}} p={{emo: 'sad', lookAt: 0, pitch: 0.2}} />
    {[0, 1, 2].map((i) => <Folk key={i} i={550 + i} kind="man" x={run(620 + i * 210, -0.6)} y={1040 + (i % 2) * 20} s={0.95} pose="walk" walkSp={0.06} yaw={-60} emo="tired" pitch={0.2} />)}
  </Land></Camera>
    <NameTag name="МАХМҰД СҰЛТАН" role="Жәнібектің ұлы" at={wf('055', 'Махмұд')} dur={80} c="#1E3A6A" />
    <NameTag name="БҰРЫНДЫҚ" role="Керейдің ұлы" at={wf('055', 'Бұрындық')} dur={80} x={90} y={300} c="#2E5AA0" align="right" /><Stamp kind="дерек" src="нақты жылы белгісіз" /></>},
  // E13 ТӨЛЕУ «А-а-а!» — ызаланып қылышын лақтырады
  {s: 'E13', r: () => { const k = sm(F() / 14); return <Camera z={[1.7, 1.75]} focus={[900, 600]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    <Toleu x={900} y={Y} s={SC} yaw={20} lookAt={1300} pitch={-0.15} emo="rage" A={{sh: [[0, 150], [10, 60]], el: [[0, 20], [10, 10]], hand: k < 0.6 ? 'hold' : 'open'}} item={k < 0.6 ? <Qylysh /> : undefined} />
    {k >= 0.6 && <g transform={`translate(${1200 + (1 - k) * -200},${1010}) rotate(${10 + (1 - k) * 100})`}><Qylysh s={1.2} /></g>}
  </Land></Camera>; }},
  // 056 ТӨЛЕУ тасқа отырады; қылыш жерде
  {s: '056', r: () => <Camera z={[1.5, 1.55]} focus={[1000, 640]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    <g transform="translate(1250,1030) rotate(8)"><Qylysh s={1.2} /></g>
    <Toleu x={1000} y={880} s={1.0} pose="sitX" yaw={10} lookAt={900} pitch={[[0, 0.1], [wf('056', 'ешқашан'), -0.05]]} emo={[[0, 'sad'], [wf('056', 'ешқашан'), 'angry']]} A={{sh: 20, el: 120, ab: 20, hand: 'fist'}} B={{sh: 25, el: 110, hand: 'fist'}} />
  </Land></Camera>},
  // 057 АҚЖОЛ қылышты көтеріп, Төлеуге ұсынады
  {s: '057', r: () => { const p = wf('057', 'Тұр'); const up = F() > p; return <Camera z={[1.45, 1.5]} focus={[960, 620]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    <Toleu x={1000} y={880} s={1.0} pose="sitX" yaw={-10} lookAt={1350} pitch={0.08} emo={[[0, 'sad'], [p, 'surprised']]} />
    {!up && <g transform="translate(1250,1030) rotate(8)"><Qylysh s={1.2} /></g>}
    <Akzhol x={1400} y={Y} s={SC} yaw={-30} lookAt={1000} hinge={up ? 0 : 30} emo={[[0, 'warm'], [p, 'determined']]} A={{sh: up ? 70 : 50, el: up ? 20 : 10, hand: up ? 'hold' : 'open'}} item={up ? <Qylysh /> : undefined} />
  </Land></Camera>; }},
  // 058 ТӨЛЕУ қылышты алып, жерге сызады
  {s: '058', r: () => { const L = [wf('058', 'асықтық'), wf('058', 'Тарап'), wf('058', 'Жаудың')]; return <Camera z={[1.6, 1.65]} focus={[1040, 700]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    {L.map((t, i) => F() > t && <path key={i} d={`M ${1150 + i * 40} 1030 l ${Math.min(1, (F() - t) / 12) * 26} ${Math.min(1, (F() - t) / 12) * -60}`} stroke="#4A3220" strokeWidth={6} strokeLinecap="round" />)}
    <Toleu x={1000} y={880} s={1.0} pose="sitX" yaw={20} lookAt={1200} pitch={0.22} emo="think" A={{sh: 55 + Math.sin(F() * 0.25) * 6, el: 30, hand: 'hold'}} item={<g transform="rotate(70)"><Qylysh /></g>} />
  </Land></Camera>; }},
  // 059 АҚЖОЛ Төлеудің иығынан қағады
  {s: '059', r: () => <Camera z={[1.5, 1.55]} focus={[1100, 600]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    <Toleu x={1000} y={880} s={1.0} pose="sitX" yaw={20} lookAt={1300} pitch={-0.05} emo={[[0, 'think'], [wf('059', 'Енді'), 'determined']]} A={{sh: 30, el: 40, hand: 'hold'}} item={<g transform="rotate(60)"><Qylysh sheath /></g>} />
    <Akzhol x={1250} y={Y} s={SC} yaw={-30} lookAt={1000} emo="warm" A={{sh: [[0, 60], [10, 80], [16, 74], [22, 80]], el: [[0, 20], [10, 12]], hand: 'open'}} />
  </Land></Camera>},
  // 060 [1470-жж.] Соғұлық асуы: Бұрындықтың туы алға
  {s: '060', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 640]}><Pass id="p60">
    <Clash y={820} meet={0.35 + F() / 160} n={26} flagL="#2E5AA0" flagR="#123A2E" />
  </Pass></Camera><NameTag name="СОҒҰЛЫҚ АСУЫ" role="1470-жылдар" at={8} dur={90} x={90} y={300} c="#6A5C4A" /><KeyWord text="ШАЙБАНИ ЖЕҢІЛДІ" at={wf('060', 'Бұл жолы')} dur={80} y={180} size={64} stagger={0} c="#CDE4FF" /><Stamp kind="дерек" /></>},
  // 061 8-сабақ: жерге сызылған үш сызық
  {s: '061', r: () => <Camera z={[2.6, 2.7]} focus={[1190, 980]}><Land t="sunset" id="l56" horizon={620} mount>
    <Rock x={1000} y={1000} s={0.8} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${1150 + i * 40} 1030 l 26 -60`} stroke="#4A3220" strokeWidth={6} strokeLinecap="round" />)}
    <g transform="translate(1260,1040) rotate(4)"><Qylysh s={1.1} sheath /></g>
  </Land></Camera>},
  // 062 [1470-жж.] түн; киіз үйдің алдында ақ ту
  {s: '062', r: () => <><Camera z={[1.05, 1.15]} focus={[960, 620]}><Aul t="night" id="a62" n={3} far={8}>
    <Yurt13 x={960} y={860} s={0.8} night smoke={false} />
    <Tu x={1420} y={1030} h={520} c="#F4F0E6" />
    <Campfire x={500} y={1000} s={0.8} />
  </Aul></Camera><Stamp kind="дерек" /></>},
  // E14 ЖӘНІБЕК «Ыһ...» — үнсіз жылау
  {s: 'E14', r: () => <Camera z={[1.9, 1.95]} focus={[1150, 730]}><Aul t="night" id="a62" n={3} far={8}>
    <Yurt13 x={960} y={860} s={0.8} night smoke={false} />
    <Zhanibek x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-15} lookAt={900} pitch={[[0, 0.2], [8, 0.26], [16, 0.2], [24, 0.26]]} emo="cry" A={{sh: 40, el: 120, ab: 20, hand: 'chest'}} />
  </Aul></Camera>},
  // 063 ЖӘНІБЕК киіз үйдің алдында жалғыз отыр
  {s: '063', r: () => <Camera z={[1.5, 1.55]} focus={[1100, 640]}><Aul t="night" id="a62" n={3} far={8}>
    <Yurt13 x={960} y={860} s={0.8} night smoke={false} />
    <Tu x={1420} y={1030} h={520} c="#F4F0E6" />
    <Zhanibek x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-15} lookAt={700} pitch={0.15} emo={[[0, 'sad'], [wf('063', 'Ал ұлым'), 'cry']]} A={{sh: 25, el: 60, hand: 'relax'}} />
  </Aul></Camera>},
  // 064 КЕРЕЙ Жәнібектің қасына отырып, иығына қолын қояды
  {s: '064', r: () => <Camera z={[1.6, 1.65]} focus={[1060, 620]}><Aul t="night" id="a62" n={3} far={8}>
    <Yurt13 x={960} y={860} s={0.8} night smoke={false} />
    <Zhanibek x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-15} lookAt={900} pitch={0.15} emo="cry" />
    <Kerey x={930} y={Y - 30} s={1.05} pose="sitX" yaw={30} lookAt={1180} emo="sad" A={{sh: 72, el: 8, hand: 'open'}} />
  </Aul></Camera>},
  // 065 9-сабақ: екі қарт ағайын қатар отыр, алыста от
  {s: '065', r: () => <Camera z={[1.05, 1.1]} focus={[960, 640]}><Aul t="night" id="a62" n={3} far={8}>
    <Yurt13 x={960} y={860} s={0.8} night smoke={false} />
    <Campfire x={1600} y={960} s={0.6} />
    <Zhanibek x={1180} y={Y - 30} s={1.05} pose="sitX" yaw={-10} lookAt={1600} pitch={0.08} emo="sad" />
    <Kerey x={930} y={Y - 30} s={1.05} pose="sitX" yaw={20} lookAt={1600} emo="sad" A={{sh: 72, el: 8, hand: 'open'}} />
  </Aul></Camera>},
];
