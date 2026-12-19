// 4. Ыдыраған ұлыс (1468) + 5. Есік пен заң (032–061)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse, Sheep} from '../lib/ayaz/animals';
import {Orda13} from '../lib/p2/scenery13';
import {F, wf} from './h';
import {Campfire, Dagger, Camel2} from '../ep14/props14';
import {HMap, Stamp} from '../ep14/sets14';
import {Folk} from '../ep14/kosh14';
import {Cow} from '../ep14/kosh14';
import {Sepia} from '../ep15/sets15';
import {CouncilIn} from '../ep16/shotsB';
import {Aul, Cart} from '../ep16/sets16';
import {Council, HungryKosh, Baursaq, Nan, Asyqs, DustVeil} from './sets17';
import {CouncilScene} from './shotsA';
import {Kerey, Zhanibek, Akzhol, Ana, Zholbasshy, Toleu, Qarabai, Zhanbai, Bekbolat, Salyqshy, Qyz, Haidar, Ride, Y, SC} from './common17';

const run = (x0: number, v: number) => x0 + F() * v;
const Whip: React.FC = () => <g><path d="M 0 -10 L 0 90" stroke="#4A2E18" strokeWidth={8} strokeLinecap="round" /><path d="M 0 90 Q 40 160 10 230" stroke="#2A1A10" strokeWidth={4} fill="none" /></g>;
const Stick: React.FC = () => <path d="M 0 -30 L 0 230" stroke="#6A4A2A" strokeWidth={7} strokeLinecap="round" />;
// ауыл ортасы (күндіз): Керей ордасының алды
const AulDay: React.FC<{id?: string; children?: React.ReactNode; t?: 'day' | 'dawn' | 'sunset'}> = ({id = 'ad', children, t = 'day'}) => <Aul t={t} id={id} n={4} far={10}>{children}</Aul>;
// босқындар жолы (ауылдың батыс шеті, таң)
export const Edge: React.FC<{id?: string; children?: React.ReactNode; kosh?: boolean}> = ({id = 'eg', children, kosh = true}) => <Aul t="dawn" id={id} n={2} far={6}>
  {kosh && <HungryKosh x0={80} v={0.3} s={0.42} y={800} n={5} />}
  {children}
</Aul>;
// салықшы мен қызы
export const SalyqPair: React.FC<{x: number; s?: number; sal?: Record<string, unknown>; qyz?: Record<string, unknown>}> = ({x, s = SC, sal = {}, qyz = {}}) => <>
  <Qyz x={x - 150 * s / SC} y={Y} s={s} yaw={30} lookAt={x - 600} emo="worried" A={{sh: 50, el: 20, hand: 'grip'}} {...qyz} />
  <Salyqshy x={x} y={Y} s={s} yaw={-30} lookAt={x - 600} emo="ashamed" pitch={0.12} B={{sh: 40, el: 20, hand: 'grip'}} {...sal} />
</>;

export const shotsB: ShotDef[] = [
  // 032 [1468] Бекболат аттан қарғып түседі
  {s: '032', r: () => { const k = Math.min(1, F() / 70); return <Camera z={[1.15, 1.2]} focus={[960, 640]}><AulDay id="b32">
    {k < 1 ? <Ride who={Bekbolat} x={-200 + k * 1100} y={930} s={0.45} walk={2} name="r32" p={{emo: 'worried'}} />
      : <><Horse x={900} y={930} s={0.45} facing={1} head={40} saddle="kz" bridle reins="down" name="r32" /><Bekbolat x={1150} y={Y} s={SC} pose="run" walkSp={0.2} yaw={50} emo="worried" /></>}
  </AulDay></Camera>; }},
  // 033 БЕКБОЛАТ Керейдің алдында тізерлейді
  {s: '033', r: () => <Camera z={[1.5, 1.55]} focus={[960, 580]}><AulDay id="b32">
    <Kerey x={1250} y={Y} s={SC} yaw={-30} lookAt={700} emo={[[0, 'calm'], [wf('033', 'Әбілқайыр'), 'shock']]} />
    <Bekbolat x={720} y={Y} s={SC} pose="kneel" yaw={35} lookAt={1250} emo="worried" A={{sh: 35, el: 110, ab: 20, hand: 'chest'}} />
  </AulDay></Camera>},
  // 034 [1468] КАРТА: Әбілқайыр ұлысы; ДЕРЕК
  {s: '034', r: () => <><HMap hi={['dk']} pins={['sygnak']} zoom={[720, 380, 1.2 + Math.min(1, F() / 200) * 0.2]} /><KeyWord text="ӘБІЛҚАЙЫР ҰЛЫСЫ" at={10} dur={110} y={180} size={70} stagger={0} /><Stamp kind="дерек" src="деректер әртүрлі" /></>},
  // 035 сепия: тақта Шайх-Хайдар, дауласқан бектер
  {s: '035', r: () => <><Sepia id="sp35"><Camera z={[1.05, 1.12]} focus={[960, 600]}><Orda13 light={0.6}>
    <Haidar x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="worried" A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40, hand: 'relax'}} />
    <Folk i={351} kind="man" x={420} y={Y} s={SC} yaw={20} lookAt={1500} emo="angry" A={{sh: 80, el: 15, hand: 'point'}} />
    <Folk i={352} kind="man" x={1500} y={Y} s={SC} yaw={-20} lookAt={420} emo="angry" A={{sh: 60, el: 70, hand: 'fist'}} />
    <Folk i={353} kind="oldman" x={1250} y={Y + 10} s={SC * 0.95} pose="walk" walkSp={0.08} yaw={60} emo="stern" />
    <DustVeil k={0.6} />
  </Orda13></Camera></Sepia><NameTag name="ШАЙХ-ХАЙДАР" role="Әбілқайырдың ұлы" at={wf('035', 'Шайх')} dur={100} c="#8A6A3A" /></>},
  // 036 ҚАРАБАЙ қамшысын көтереді
  {s: '036', r: () => <Camera z={[1.7, 1.75]} focus={[760, 520]}><AulDay id="b36">
    <Qarabai x={760} y={Y} s={SC} yaw={25} lookAt={1300} emo={[[0, 'angry'], [wf('036', 'малын'), 'rage']]} A={{sh: [[0, 60], [wf('036', 'Олар'), 160]], el: [[0, 40], [wf('036', 'Олар'), 15]], hand: 'hold'}} item={<Whip />} />
    <Folk i={361} kind="man" x={1250} y={Y} s={SC * 0.95} yaw={-25} lookAt={760} emo="angry" A={{sh: 60, el: 70, hand: 'fist'}} />
  </AulDay></Camera>},
  // 037 АҚЖОЛ әкесінің қанжарын алады
  {s: '037', r: () => { const g = wf('037', 'Мен де'); return <Camera z={[2.0, 2.05]} focus={[960, 520]}><AulDay id="b36">
    <Akzhol x={960} y={Y} s={SC} yaw={20} lookAt={1300} emo={[[0, 'sad'], [g, 'angry']]} A={{sh: [[0, 15], [g, 30]], el: [[0, 20], [g, 45]], hand: 'hold'}} item={<Dagger sheath={false} glint={F() > g ? 1 : 0} />} />
  </AulDay></Camera>; }},
  // 038 АНАСЫ ұлының білегінен ұстайды
  {s: '038', r: () => <Camera z={[1.7, 1.75]} focus={[1000, 540]}><AulDay id="b36">
    <Akzhol x={900} y={Y} s={SC} yaw={30} lookAt={1300} emo={[[0, 'angry'], [wf('038', 'Кек'), 'sad']]} A={{sh: 25, el: 35, hand: 'hold'}} item={<Dagger sheath={false} />} />
    <Ana x={1180} y={Y} s={SC} yaw={-30} lookAt={900} emo="worried" A={{sh: 70, el: 30, hand: 'grip'}} B={{sh: 30, el: 115, hand: 'chest'}} />
  </AulDay></Camera>},
  // 039 КЕРЕЙ қолын көтереді; жұрт тынышталады
  {s: '039', r: () => <Camera z={[1.3, 1.35]} focus={[960, 600]}><AulDay id="b39">
    <Kerey x={960} y={Y} s={SC} yaw={0} lookAt={960} emo="stern" A={{sh: [[0, 20], [8, 150]], el: [[0, 30], [8, 15]], hand: 'open'}} />
    <Qarabai x={500} y={Y} s={SC} yaw={30} lookAt={960} emo={[[0, 'angry'], [40, 'stern']]} A={{sh: 20, el: 30, hand: 'hold'}} item={<Whip />} />
    <Akzhol x={1420} y={Y} s={SC} yaw={-30} lookAt={960} emo={[[0, 'angry'], [40, 'sad']]} />
    <Folk i={391} kind="woman" x={1700} y={Y - 30} s={SC * 0.9} yaw={-30} lookAt={960} emo="worried" />
  </AulDay></Camera>},
  // 040 4-сабақ: түн; от сөнеді
  {s: '040', r: () => <Camera z={[1.4, 1.5]} focus={[960, 760]}><CouncilIn id="b40" fire={Math.max(0.25, 0.9 - F() / 400)}>
    <Akzhol x={700} y={Y} s={SC} pose="sitX" yaw={30} lookAt={960} emo="sad" A={{sh: 20, el: 40, hand: 'hold'}} item={<Dagger sheath />} />
  </CouncilIn></Camera>},
  // 041 таң; батыстан арық түйелер, жаяу адамдар
  {s: '041', r: () => <Camera z={[1.05, 1.1]} focus={[700, 640]}><Edge id="b41">
    <Akzhol x={1500} y={Y} s={SC} yaw={-30} lookAt={400} emo={[[0, 'stern'], [wf('041', 'жау емес'), 'surprised']]} />
  </Edge></Camera>},
  // 042 [1468] КАРТА: көш жебелері Шуға; 200 000
  {s: '042', r: () => { const k = Math.min(1, F() / 150); return <><HMap hi={['dk', 'chu']} pins={['chu']} many={k} zoom={[960, 500, 1.05]} /><KeyWord text="200 000" at={wf('042', 'екі жүз')} dur={150} x={1350} y={830} size={120} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>; }},
  // 043 салықшы: жыртық шапан, арық; қолында қызы
  {s: '043', r: () => <><Camera z={[1.4, 1.45]} focus={[1000, 600]}><Edge id="b41" kosh={false}>
    <Camel2 x={run(300, 0.25)} y={800} s={0.2} walk={1} c="#A88A62" load="felt" rope={false} head={-10} />
    <Qyz x={run(760, 0.25)} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={40} emo="tired" A={{sh: 50, el: 20, hand: 'grip'}} />
    <Salyqshy x={run(960, 0.25)} y={Y} s={SC} pose="walk" walkSp={0.06} yaw={40} emo="tired" B={{sh: 40, el: 20, hand: 'grip'}} />
  </Edge></Camera><NameTag name="САЛЫҚШЫ" role="1-бөлімдегі ханның адамы" at={wf('043', 'салықшы')} dur={100} c="#C84A3A" /></>},
  // 044 АҚЖОЛ салықшыға қарсы шығады
  {s: '044', r: () => <Camera z={[1.6, 1.65]} focus={[960, 560]}><Edge id="b41" kosh={false}>
    <Akzhol x={700} y={Y} s={SC} yaw={30} lookAt={1250} emo={[[0, 'shock'], [wf('044', 'Әкемнің'), 'angry']]} A={{sh: [[0, 10], [wf('044', 'Әкемнің'), 85]], el: [[0, 20], [wf('044', 'Әкемнің'), 10]], hand: 'point'}} />
    <SalyqPair x={1250} sal={{lookAt: 700, emo: 'ashamed'}} />
  </Edge></Camera>},
  // 045 САЛЫҚШЫ басын төмен салады
  {s: '045', r: () => <Camera z={[2.0, 2.05]} focus={[1150, 520]}><Edge id="b41" kosh={false}>
    <SalyqPair x={1250} sal={{lookAt: 700, emo: [[0, 'ashamed'], [wf('045', 'Тек'), 'sad']], pitch: [[0, 0.12], [wf('045', 'Тек'), 0.2]], A: {sh: [[0, 10], [wf('045', 'Тек'), 40]], el: [[0, 20], [wf('045', 'Тек'), 40]], hand: 'open'}}} qyz={{lookAt: 1250}} />
  </Edge></Camera>},
  // 046 Ақжолдың қолы қанжарда; Төлеу жүгіріп келеді
  {s: '046', r: () => { const t = wf('046', 'Сол сәтте'); return <Camera z={[1.35, 1.4]} focus={[960, 600]}><Edge id="b41" kosh={false}>
    <Akzhol x={700} y={Y} s={SC} yaw={30} lookAt={1250} emo="angry" A={{sh: 15, el: 60, ab: 10, hand: 'grip'}} />
    <SalyqPair x={1250} />
    {F() > t && <Toleu x={Math.max(1000, 300 + (F() - t) * 9)} y={Y + 20} s={SC} pose={F() - t < 75 ? 'run' : 'stand'} walkSp={0.22} yaw={40} lookAt={1100} emo="joy" A={{sh: 40, el: 60, hand: 'hold'}} item={<Baursaq s={1.2} />} />}
  </Edge></Camera>; }},
  // 047 ТӨЛЕУ бауырсақты қызға береді
  {s: '047', r: () => <Camera z={[2.0, 2.05]} focus={[1080, 600]}><Edge id="b41" kosh={false}>
    <Toleu x={950} y={Y + 20} s={SC} pose="crouch" yaw={35} lookAt={1110} emo="warm" A={{sh: 80, el: 15, hand: 'hold'}} item={<Baursaq s={1.2} />} />
    <Qyz x={1150} y={Y} s={SC} yaw={-30} lookAt={950} emo={[[0, 'worried'], [wf('047', 'тойдым'), 'embarrassed']]} A={{sh: [[0, 20], [wf('047', 'тойдым'), 60]], el: 20, hand: 'open'}} />
    <Salyqshy x={1380} y={Y} s={SC} yaw={-30} lookAt={1000} emo="moved" />
  </Edge></Camera>},
  // 048 АҚЖОЛ қанжардан қолын алып, салықшыға нан ұсынады
  {s: '048', r: () => <Camera z={[1.6, 1.65]} focus={[1000, 560]}><Edge id="b41" kosh={false}>
    <Akzhol x={760} y={Y} s={SC} yaw={30} lookAt={1250} emo={[[0, 'sad'], [wf('048', 'Әкем'), 'warm']]} A={{sh: [[0, 20], [20, 80]], el: [[0, 50], [20, 15]], hand: 'hold'}} item={<Nan s={1.3} />} />
    <SalyqPair x={1250} sal={{lookAt: 760, emo: [[0, 'ashamed'], [30, 'shock']], pitch: 0.04}} />
  </Edge></Camera>},
  // 049 САЛЫҚШЫ жылап, нанды кеудесіне басады
  {s: '049', r: () => <Camera z={[2.1, 2.15]} focus={[1220, 520]}><Edge id="b41" kosh={false}>
    <Salyqshy x={1250} y={Y} s={SC} yaw={-30} lookAt={760} pitch={0.1} emo={[[0, 'moved'], [wf('049', 'Балам'), 'cry']]} A={{sh: 35, el: 120, ab: 20, hand: 'hold'}} item={<Nan s={1.3} />} />
  </Edge></Camera>},
  // 050 5-сабақ: Ақжол, анасы, салықшы және қызы
  {s: '050', r: () => <Camera z={[1.25, 1.3]} focus={[960, 680]}><Edge id="b41" kosh={false}>
    <Ana x={520} y={Y} s={SC} yaw={30} lookAt={1250} emo="warm" />
    <Akzhol x={780} y={Y} s={SC} yaw={30} lookAt={1250} emo="warm" />
    <Toleu x={1010} y={Y + 15} s={SC} yaw={25} lookAt={1150} emo="joy" />
    <SalyqPair x={1300} sal={{lookAt: 780, emo: 'moved', A: {sh: 35, el: 120, ab: 20, hand: 'hold'}}} qyz={{emo: 'joy', A: {sh: 60, el: 80, hand: 'hold'}}} />
  </Edge></Camera>},
  // 051 алқап толы көш; малдар араласқан
  {s: '051', r: () => <Camera z={[1.0, 1.08]} focus={[960, 640]}><Aul t="day" id="b51" n={7} far={30}>
    {Array.from({length: 10}).map((_, i) => <Sheep key={i} x={200 + i * 160 + Math.sin(F() * 0.02 + i) * 15} y={860 + (i % 3) * 30} s={0.22} facing={i % 2 ? 1 : -1} graze={1} name={'s51' + i} />)}
    {[0, 1, 2].map((i) => <Cow key={i} x={500 + i * 420} y={930} s={0.3} facing={i % 2 ? -1 : 1} />)}
    {[0, 1].map((i) => <Horse key={i} x={300 + i * 1200} y={960} s={0.32} facing={i ? -1 : 1} head={70} saddle="none" bridle={false} reins="none" name={'h51' + i} tailSwish={1} />)}
    <KeyWord text="200 000 АДАМ" at={wf('051', 'Екі жүз')} dur={90} y={190} stagger={0} />
  </Aul></Camera>},
  // 052 ЖАНБАЙ хан ордасына келеді
  {s: '052', r: () => <Camera z={[1.45, 1.5]} focus={[1150, 660]}><CouncilScene id="b52" k={{lookAt: 1500, emo: 'think'}} qa={{x: 380}} ja={{pose: 'stand', x: 1400, y: Y, emo: 'worried', A: {sh: 70, el: 30, hand: 'open'}, B: {sh: 60, el: 30, hand: 'open'}}} /></Camera>},
  // 053 ҚАРАБАЙ қолын сілтейді
  {s: '053', r: () => <Camera z={[1.8, 1.85]} focus={[560, 780]}><CouncilScene id="b52" qa={{x: 560, emo: 'angry', A: {sh: [[0, 40], [wf('053', 'Есікті'), 120]], el: [[0, 50], [wf('053', 'Есікті'), 20]], hand: 'open'}}} ja={{pose: 'stand', x: 1400, y: Y}} /></Camera>},
  // 054 КЕРЕЙ отырған жерінен тұрады
  {s: '054', r: () => <Camera z={[1.6, 1.65]} focus={[960, 540]}><CouncilScene id="b52" k={{pose: F() < 20 ? 'sitX' : 'stand', y: F() < 20 ? 880 : Y, s: F() < 20 ? 1.0 : SC, emo: 'determined', A: {sh: 50, el: 40, hand: 'palmUp'}}} qa={{x: 380}} ja={{pose: 'stand', x: 1450, y: Y}} /></Camera>},
  // 055 ЖӘНІБЕК жерге таяқпен жайылым шекараларын сызады
  {s: '055', r: () => { const k = Math.min(1, F() / 120); return <Camera z={[1.5, 1.55]} focus={[1000, 700]}><AulDay id="b55">
    <path d={`M 700 1000 L ${700 + 600 * k} ${1000 - 40 * k}`} stroke="#5A3A1E" strokeWidth={6} strokeLinecap="round" />
    {k > 0.4 && <path d="M 900 985 L 960 1050 M 1150 975 L 1200 1050" stroke="#5A3A1E" strokeWidth={6} strokeLinecap="round" opacity={(k - 0.4) * 1.6} />}
    <Zhanibek x={560 + 600 * k} y={Y} s={SC} yaw={30} pitch={0.22} emo="determined" A={{sh: 30, el: 10, hand: 'hold'}} item={<g transform="rotate(-25)"><Stick /></g>} />
    <Kerey x={1500} y={Y} s={SC} yaw={-30} lookAt={1000} emo="calm" />
  </AulDay></Camera>; }},
  // 056 билер кеңесі; ДЕРЕК
  {s: '056', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 640]}><Council id="b56">
    {[0, 1, 2].map((i) => <Folk key={i} i={560 + i} kind="oldman" x={620 + i * 340} y={900 - (i === 1 ? 20 : 0)} s={1.0} pose="sitX" yaw={i === 0 ? 30 : i === 2 ? -30 : 0} lookAt={960} emo="calm" />)}
    <Folk i={565} kind="man" x={380} y={Y} s={SC} yaw={30} lookAt={960} emo="worried" A={{sh: 60, el: 40, hand: 'open'}} />
    <Folk i={566} kind="man" x={1560} y={Y} s={SC} yaw={-30} lookAt={960} emo="stern" />
  </Council></Camera><KeyWord text="БИЛЕР" at={wf('056', 'билер')} dur={80} y={190} stagger={0} /><Stamp kind="дерек" src="деректер аз" /></>},
  // 057 6-сабақ: жайылымдар бөлінген алқап
  {s: '057', r: () => <Camera z={[1.0, 1.06]} focus={[960, 620]}><Aul t="day" id="b57" n={6} far={20}>
    {[540, 1060, 1500].map((x, i) => <path key={i} d={`M ${x} 760 L ${x + 80} 1080`} stroke="#B89A5A" strokeWidth={5} strokeDasharray="20 14" />)}
    {Array.from({length: 9}).map((_, i) => <Sheep key={i} x={200 + (i % 3) * 90 + Math.floor(i / 3) * 520} y={880 + (i % 2) * 30} s={0.22} facing={1} graze={1} name={'s57' + i} />)}
  </Aul></Camera>},
  // 058 балалар асық ойнап жатыр; қыз шетте тұр
  {s: '058', r: () => <Camera z={[1.45, 1.5]} focus={[960, 680]}><AulDay id="b58">
    <Asyqs x={800} y={1010} s={1.2} />
    <Folk i={581} kind="boy" x={650} y={Y} s={SC} pose="crouch" yaw={30} lookAt={800} emo="joy" />
    <Folk i={582} kind="boy" x={960} y={Y} s={SC} pose="crouch" yaw={-30} lookAt={800} emo="joy" />
    <Folk i={583} kind="girl" x={1120} y={Y} s={SC} yaw={-20} lookAt={1500} emo="sly" A={{sh: 50, el: 20, hand: 'open'}} />
    <Qyz x={1500} y={Y} s={SC} yaw={-30} lookAt={800} emo="sad" />
  </AulDay></Camera>},
  // 059 ТӨЛЕУ қызды қолынан ұстап, ойынға әкеледі
  {s: '059', r: () => <Camera z={[1.5, 1.55]} focus={[1050, 600]}><AulDay id="b58">
    <Asyqs x={800} y={1010} s={1.2} />
    <Folk i={581} kind="boy" x={650} y={Y} s={SC} pose="crouch" yaw={30} lookAt={1200} emo="surprised" />
    <Toleu x={run(1450, -1.2)} y={Y} s={SC} pose="walk" walkSp={0.1} yaw={-35} lookAt={650} emo="determined" B={{sh: 30, el: 10, hand: 'grip'}} />
    <Qyz x={run(1600, -1.2)} y={Y} s={SC} pose="walk" walkSp={0.12} yaw={-35} emo="embarrassed" A={{sh: 40, el: 10, hand: 'grip'}} />
  </AulDay></Camera>},
  // 060 ЖОЛБАСШЫ жымияды
  {s: '060', r: () => <Camera z={[2.0, 2.05]} focus={[1300, 520]}><AulDay id="b58">
    <Zholbasshy x={1300} y={Y} s={SC} yaw={-30} lookAt={800} emo="warm" A={{sh: 20, el: 15, hand: 'grip'}} item={<path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />} />
  </AulDay></Camera>},
  // 061 7-сабақ: балалар бірге ойнайды
  {s: '061', r: () => <Camera z={[1.3, 1.35]} focus={[900, 700]}><AulDay id="b58">
    <Asyqs x={800} y={1010} s={1.2} />
    <Folk i={581} kind="boy" x={620} y={Y} s={SC} pose="crouch" yaw={30} lookAt={850} emo="joy" />
    <Qyz x={850} y={Y} s={SC} pose="crouch" yaw={20} lookAt={800} emo="joy" />
    <Folk i={582} kind="boy" x={1060} y={Y} s={SC} pose="crouch" yaw={-30} lookAt={850} emo="laugh" />
    <Toleu x={1300} y={Y} s={SC} yaw={-25} lookAt={850} emo="joy" />
  </AulDay></Camera>},
];
