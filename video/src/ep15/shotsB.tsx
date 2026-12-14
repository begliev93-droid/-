// 3. Құмдағы құйын + 4. Қашқындар (048–081)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Hand} from '../lib/p2/person';
import {Horse} from '../lib/ayaz/animals';
import {F, wf, durS} from './h';
import {Camel2, Campfire, Dombra, Dust} from '../ep14/props14';
import {HMap, Stamp} from '../ep14/sets14';
import {Folk} from '../ep14/kosh14';
import {Betpaq, Mirage, Storm, Saxaul, Lantern, Dabyl, Tostagan, Bow, SandFlow} from './sets15';
import {DKosh} from './shotsA';
import {Kerey, Zhanibek, AkzholK as Akzhol, Ana, Asan, Zholbasshy, Toleu, ToleuAna, Qarabai, Qashqyn, Y, SC, Crowd} from './common15';

const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
export const Over: React.FC<{children: React.ReactNode}> = ({children}) => <g>{children}</g>;
const run = (x0: number, v: number) => x0 + F() * v;
// көш тоқтаған жер (күндіз): түйелер, адамдар
const Camp: React.FC<{children?: React.ReactNode; id?: string; t?: 'day' | 'dawn' | 'dusk' | 'noon'}> = ({children, id = 'cp', t = 'day'}) => <Betpaq t={t} id={id} horizon={600}>
  {Array.from({length: 6}).map((_, i) => <Camel2 key={i} x={120 + i * 340} y={700 + (i % 2) * 24} s={0.28} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} facing={i % 2 ? -1 : 1} c={i % 2 ? '#A87A4E' : '#C0905E'} />)}
  {children}
</Betpaq>;
// түнгі қос: от, киіз көлеңкелер
const NightCamp: React.FC<{children?: React.ReactNode; id?: string; fire?: [number, number, number]}> = ({children, id = 'nc', fire = [960, 980, 1]}) => <Betpaq t="night" id={id} horizon={620} bushes={false}>
  {Array.from({length: 5}).map((_, i) => <Camel2 key={i} x={160 + i * 420} y={720 + (i % 2) * 20} s={0.26} ph={i} load="none" rope={false} facing={i % 2 ? -1 : 1} c="#5A4A44" />)}
  <Campfire x={fire[0]} y={fire[1]} s={fire[2]} />
  {children}
</Betpaq>;

export const shotsB: ShotDef[] = [
  // 048 Ақжол мен ТӨЛЕУ түйенің артында; көкжиекте «көл»
  {s: '048', r: () => <Camera z={[1.4, 1.45]} focus={[960, 640]}><Betpaq t="day" id="s48" horizon={600} heat={0.8} mirage={[1500, 612, 420]}>
    <Camel2 x={500 + F() * 1.2} y={900} s={0.62} walk={1} load="chest" rope={false} />
    <Akzhol x={900 + F() * 1.2} y={Y} s={SC} pose="walk" walkSp={0.07} yaw={40} head={[[0, 0], [40, 20]]} lookAt={1500} emo={[[0, 'tired'], [50, 'surprised']]} />
    <Toleu x={1100 + F() * 1.2} y={Y} s={SC} pose="walk" walkSp={0.1} yaw={40} emo="tired" phase={9} />
  </Betpaq></Camera>},
  // 049 ТӨЛЕУ секіріп, қолынан тартады
  {s: '049', r: () => <><Camera z={[1.8, 1.85]} focus={[1000, 640]}><Betpaq t="day" id="s48" horizon={600} heat={0.8} mirage={[1500, 612, 420]}>
    <Akzhol x={860} y={Y} s={SC} yaw={30} lookAt={1100} emo="think" A={{sh: 40, el: 10, hand: 'open'}} lean={[[0, 0], [30, -4]]} />
    <Toleu x={1100} y={Y - Math.max(0, Math.sin(F() * 0.28)) * 40} s={SC} yaw={-20} lookAt={860} emo="joy" A={{sh: 60, el: 10, hand: 'grip'}} B={{sh: [[0, 140], [20, 160], [40, 140]], el: 20, hand: 'point'}} lean={6} />
  </Betpaq></Camera><NameTag name="ТӨЛЕУ" role="8 жастағы бала" at={10} dur={110} align="right" /></>},
  // 050 Ақжол артына қарайды — ешкім байқамайды; екеуі құм төбеге жүгіреді
  {s: '050', r: () => { const t0 = wf('050', 'Тез'); const f = F(); const go = f > t0; return <Camera z={[1.3, 1.35]} focus={[960, 640]}><Betpaq t="day" id="s50" horizon={600} heat={0.8} mirage={[1600, 612, 380]}>
    <DKosh sp={0.4} seed={7} x0={-1100} />
    <Akzhol x={go ? 800 + (f - t0) * 6 : 800} y={Y} s={SC} pose={go ? 'run' : 'stand'} walkSp={0.18} yaw={go ? 50 : [[0, 30], [30, -60], [70, 30]]} emo={go ? 'determined' : 'think'} />
    <Toleu x={go ? 1000 + (f - t0) * 6 : 1000} y={Y} s={SC} pose={go ? 'run' : 'stand'} walkSp={0.22} yaw={go ? 50 : -20} lookAt={go ? undefined : 800} emo="joy" phase={5} />
  </Betpaq></Camera>; }},
  // 051 екеуі құм төбеде; «көл» бір орында; көш артта кішірейген
  {s: '051', r: () => <Camera z={[1.0, 1.05]} focus={[960, 600]}><Betpaq t="day" id="s51" horizon={620} heat={1} mirage={[1500, 632, 360]}>
    {Array.from({length: 6}).map((_, i) => <Camel2 key={i} x={60 + i * 50} y={640} s={0.07} walk={1} ph={i} load="felt" rope={false} c="#6A4A30" />)}
    <path d="M 300 1080 Q 700 760 1100 800 Q 1500 840 1920 1000 L 1920 1080 Z" fill="#D8B070" />
    <Akzhol x={run(760, 1.6)} y={830} s={0.6} pose="walk" walkSp={0.12} yaw={45} emo="tired" />
    <Toleu x={run(860, 1.6)} y={830} s={0.6} pose="walk" walkSp={0.15} yaw={45} emo="tired" phase={4} />
  </Betpaq></Camera>},
  // 052 оңтүстіктен сары қабырға — құйын келе жатыр
  {s: '052', r: () => { const k = Math.min(1, F() / (durS('052') * 0.8)); return <Camera z={[1.1, 1.15]} focus={[960, 600]} shake={[60, 90]} shakeAmp={4}><Betpaq t="day" id="s52" horizon={640} dark={k * 0.3}>
    <Storm k={0} wall={0.2 + k * 0.8} />
    <path d="M 0 1080 Q 500 860 1000 900 Q 1500 940 1920 1080 Z" fill="#C89A60" />
    <Akzhol x={700} y={960} s={0.75} yaw={-30} lookAt={1600} emo={[[0, 'surprised'], [40, 'scared']]} />
    <Toleu x={560} y={960} s={0.75} yaw={-30} lookAt={1600} emo="scared" A={{sh: 40, el: 40, hand: 'grip'}} />
  </Betpaq></Camera>; }},
  // 053 АҚЖОЛ: «Қолымды ұста!» — құм екеуін орап алады
  {s: '053', r: () => <><Camera z={[1.6, 1.65]} focus={[900, 600]} shake={[0, 200]} shakeAmp={5}><Betpaq t="day" id="s53" horizon={640} dark={0.3}>
    <Akzhol x={980} y={Y} s={SC} yaw={-35} lean={8} lookAt={720} emo="scared" A={{sh: 75, el: 10, hand: 'grip'}} B={{sh: 150, el: 140, hand: 'open'}} />
    <Toleu x={720} y={Y} s={SC} yaw={35} lean={-6} lookAt={980} emo="scared" A={{sh: 75, el: 10, hand: 'grip'}} B={{sh: 150, el: 150, hand: 'open'}} />
  </Betpaq></Camera><Over><Storm k={0.45} /></Over></>},
  // 054 ТӨЛЕУ: «Көзім...» — құйын ішінде тек сұлбалар
  {s: '054', r: () => <><Camera z={[1.7, 1.75]} focus={[780, 640]} shake={[0, 200]} shakeAmp={6}><Betpaq t="day" id="s54" horizon={640} dark={0.45}>
    <Toleu x={760} y={Y} s={SC} yaw={20} pitch={0.2} emo="cry" A={{sh: 150, el: 150, hand: 'open'}} B={{sh: 150, el: 150, hand: 'open'}} />
  </Betpaq></Camera><Over><Storm k={0.6} /></Over></>},
  // 055 ірі план: Ақжолдың алақаны бос; құм ағып жатыр
  {s: '055', r: () => { const f = F(); const op = Math.min(1, Math.max(0, (f - wf('055', 'Бір сәтте')) / 15)); return <><Over>
    <rect width={1920} height={1080} fill="#8A6038" />
    <g transform={`translate(${960 + Math.sin(f * 0.3) * 6},420)`}>
      <path d="M -700 -120 L -80 -60 L -80 60 L -700 120 Z" fill="#A8824E" stroke="#3A2A1E" strokeWidth={6} />
      <Hand p={[-60, 0]} a={-90 + op * 0} kind={op > 0.5 ? 'open' : 'grip'} skin="#C98E62" shade="#985E40" s={6} />
      {op < 0.5 && <g transform={`translate(${130 + op * 300},20)`}><Hand p={[0, 0]} a={90} kind="grip" skin="#CC9468" shade="#9A6244" s={4.5} /><path d="M 10 -40 L 400 -60 L 400 60 L 10 40 Z" fill="#B86A3A" stroke="#3A2A1E" strokeWidth={5} /></g>}
    </g>
    <SandFlow x={900} y={500} w={700} />
  </Over><Over><Storm k={0.4} /></Over></>; }},
  // 056 АҚЖОЛ құйын ішінде айқайлап, айналады
  {s: '056', r: () => <><Camera z={[1.7, 1.75]} focus={[960, 560]} shake={[0, 200]} shakeAmp={5}><Betpaq t="day" id="s56" horizon={640} dark={0.4}>
    <Akzhol x={960} y={Y} s={SC} yaw={[[0, 40], [25, -40], [50, 30], [75, -50], [100, 20]]} emo="scared" A={{sh: 150, el: 130, hand: 'open'}} B={{sh: 60, el: 20, hand: 'open'}} />
  </Betpaq></Camera><Over><Storm k={0.5} /></Over></>},
  // 057 құйын басылған; Ақжол көшке сүрініп келеді
  {s: '057', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><Betpaq t="dusk" id="s57" horizon={620}>
    <Storm k={0.12} />
    {Array.from({length: 5}).map((_, i) => <Camel2 key={i} x={1250 + i * 130} y={700 + (i % 2) * 20} s={0.22} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} facing={-1} c="#9A6E48" />)}
    <Akzhol x={run(500, 1.6)} y={Y} s={SC} pose="walk" walkSp={0.06} yaw={40} pitch={0.15} lean={[[0, 4], [40, 10], [60, 4]]} emo="tired" />
  </Betpaq></Camera>},
  // 058 АНАСЫ жүгіріп келіп құшақтайды; артта Төлеудің анасы жылап отыр
  {s: '058', r: () => { const f = F(); const hug = f > 40; return <Camera z={[1.5, 1.55]} focus={[960, 620]}><Camp t="dusk" id="s58">
    <ToleuAna x={1420} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={-25} pitch={0.25} emo="cry" A={{sh: 150, el: 150, hand: 'open'}} />
    <Folk i={91} kind="oldwoman" x={1600} y={Y - 30} s={SC * 0.9} yaw={-30} lookAt={1550} emo="sad" A={{sh: 50, el: 30, hand: 'open'}} />
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1000} pitch={0.15} emo={[[0, 'tired'], [40, 'cry']]} />
    <Ana x={hug ? 940 : 1300 - f * 9} y={Y} s={SC} pose={hug ? 'stand' : 'run'} walkSp={0.16} yaw={-35} lookAt={820} emo={[[0, 'scared'], [40, 'cry']]} A={hug ? {sh: 75, el: 20, hand: 'open'} : undefined} B={hug ? {sh: 80, el: 25, hand: 'open'} : undefined} />
  </Camp></Camera>; }},
  // 059 Ақжолдың ірі планы: ерні дірілдейді; Керей мен Жәнібек жақындайды
  {s: '059', r: () => <Camera z={[1.55, 1.6]} focus={[1080, 580]}><Camp t="dusk" id="s58">
    <Kerey x={run(1500, -1.2)} y={Y} s={SC} pose="walk" walkSp={0.06} yaw={-40} emo="stern" />
    <Zhanibek x={run(1680, -1.2)} y={Y} s={SC} pose="walk" walkSp={0.06} yaw={-40} emo="stern" phase={6} />
    <Akzhol x={860} y={Y} s={SC} yaw={20} lookAt={1500} emo={{bi: 0.9, sm: -0.5, press: 0.6, lid: 0.9, jaw: 0.06 + Math.abs(Math.sin(F() * 0.8)) * 0.05}} />
  </Camp></Camera>},
  // 060 АҚЖОЛ басын төмен салып, Жәнібектің алдында
  {s: '060', r: () => <Camera z={[1.6, 1.65]} focus={[960, 600]}><Camp t="dusk" id="s58">
    <Kerey x={1450} y={Y} s={SC} yaw={-30} lookAt={800} emo="stern" />
    <Zhanibek x={1180} y={Y} s={SC} yaw={-30} lookAt={800} emo="stern" />
    <Akzhol x={800} y={Y} s={SC} yaw={30} lookAt={1180} pitch={[[0, 0.3], [wf('060', 'Сағымға'), 0.1]]} emo="ashamed" A={{sh: 15, el: 15, hand: 'relax'}} />
  </Camp></Camera>},
  // 061 4-САБАҚ: Жәнібек үнсіз Ақжолға қарайды
  {s: '061', r: () => <Camera z={[1.9, 1.95]} focus={[1120, 520]}><Camp t="dusk" id="s58">
    <Akzhol x={800} y={Y} s={SC} yaw={30} lookAt={1180} pitch={0.2} emo="ashamed" />
    <Zhanibek x={1180} y={Y} s={SC} yaw={-30} lookAt={800} emo={[[0, 'stern'], [80, 'calm']]} />
  </Camp></Camera>},
  // 062 ЖОЛБАСШЫ: «Көш жүрсін»; кейбіреулер басын изейді
  {s: '062', r: () => <Camera z={[1.35, 1.4]} focus={[960, 620]}><Camp t="dusk" id="s62">
    <Crowd n={6} x0={1250} x1={1800} y0={890} y1={960} s0={0.8} s1={0.95} yaw={-30} lookAt={700} seed={5} emo="tired" />
    <Zhanibek x={1050} y={Y} s={SC} yaw={-25} lookAt={700} emo="stern" />
    <Zholbasshy x={700} y={Y} s={SC} yaw={30} lookAt={1050} emo={{knit: 0.7, bi: -0.2, press: 0.4, lid: 0.85}} A={{sh: [[0, 25], [30, 60]], el: 30, hand: 'palmUp'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Camp></Camera>},
  // 063 ЖӘНІБЕК: «Жоқ. Көш тоқтайды.» — қолын көтереді
  {s: '063', r: () => <Camera z={[1.5, 1.55]} focus={[900, 560]}><Camp t="dusk" id="s62">
    <Zhanibek x={900} y={Y} s={SC} yaw={10} emo="determined" A={{sh: [[0, 20], [15, 160]], el: [[0, 20], [15, 10]], hand: 'open'}} />
    <Zholbasshy x={560} y={Y} s={SC} yaw={30} lookAt={900} emo={[[0, 'stern'], [80, 'surprised']]} A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    <Crowd n={6} x0={1250} x1={1800} y0={890} y1={960} s0={0.8} s1={0.95} yaw={-30} lookAt={900} seed={5} />
  </Camp></Camera>},
  // 064 түн: құм төбелерде шырақтар тізбегі; дабылшы ақырын ұрады
  {s: '064', r: () => { const f = F(); const hit = Math.max(0, 1 - (f % 30) / 12); return <Camera z={[1.1, 1.15]} focus={[960, 640]}><Betpaq t="night" id="s64" horizon={620} bushes={false}>
    <path d="M 0 760 Q 400 660 800 720 Q 1300 790 1920 690 L 1920 1080 L 0 1080 Z" fill="#2A2638" />
    {Array.from({length: 9}).map((_, i) => <g key={i}><Folk i={150 + i} kind={i % 3 ? 'man' : 'boy'} x={260 + i * 190 + Math.sin(f * 0.02 + i) * 20} y={760 + Math.sin(i * 1.3) * 30} s={0.3} pose="walk" walkSp={0.06} phase={i * 9} yaw={i % 2 ? 50 : -50} A={{sh: 80, el: 10, hand: 'hold'}} item={<g transform="rotate(-80)"><Lantern s={0.9} /></g>} /></g>)}
    <Folk i={93} kind="man" x={500} y={Y} s={SC} yaw={30} emo="determined" A={{sh: [[0, 60]].concat(Array.from({length: 12}).flatMap((_, k) => [[k * 30 + 2, 70], [k * 30 + 8, 35]])) as [number, number][], el: 40, hand: 'hold'}} item={<path d="M 0 -20 L 0 90" stroke="#5A3A1E" strokeWidth={7} />} />
    <Dabyl x={640} y={Y} s={1.5} hit={hit} />
  </Betpaq></Camera>; }},
  // 065 Ақжол жалғыз, қолында шырақ; сексеуілдің түбін іздейді
  {s: '065', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 640]}><Betpaq t="night" id="s65" horizon={620}>
    <Saxaul x={1600} y={960} s={1.1} night />
    <Akzhol x={run(500, 1.8)} y={Y} s={SC} pose="walk" walkSp={0.06} yaw={40} head={[[0, -20], [60, 25], [120, -10]]} emo="worried" A={{sh: 75, el: 15, hand: 'hold'}} item={<g transform="rotate(-75)"><Lantern s={0.6} /></g>} />
    <Storm k={0.08} />
  </Betpaq></Camera><KeyWord text="ЖЕЛ ЖАҚТАҒЫ БҰТА" at={wf('065', 'Шөлде')} dur={100} y={170} size={64} stagger={0} /></>},
  // 066 АҚЖОЛ: «Төлеу! Мен келдім!» — сексеуіл түбіне жақындайды
  {s: '066', r: () => <Camera z={[1.6, 1.65]} focus={[1100, 600]}><Betpaq t="night" id="s65" horizon={620}>
    <Saxaul x={1450} y={960} s={1.2} night />
    <Akzhol x={Math.min(1150, run(900, 2.2))} y={Y} s={SC} pose={F() < 110 ? 'walk' : 'stand'} walkSp={0.08} yaw={40} emo="worried" A={{sh: 75, el: 15, hand: 'hold'}} item={<g transform="rotate(-75)"><Lantern s={0.6} /></g>} B={{sh: 60, el: 80, hand: 'open'}} />
  </Betpaq></Camera>},
  // 067 ТӨЛЕУ сексеуіл түбінде құмға тығылған; әлсіз дауыс
  {s: '067', r: () => <Camera z={[2.1, 2.15]} focus={[1400, 760]}><Betpaq t="night" id="s65" horizon={620}>
    <Saxaul x={1450} y={960} s={1.2} night />
    <circle cx={1180} cy={900} r={320} fill="#FFC060" opacity={0.12} />
    <Toleu x={1420} y={Y} s={SC} pose="crouch" yaw={-30} lookAt={1100} pitch={-0.1} emo={{lid: 0.55, bi: 0.8, sm: -0.4, pale: 0.4, jaw: 0.1}} A={{sh: 30, el: 120, hand: 'grip'}} B={{sh: 30, el: 120, hand: 'grip'}} />
    <path d="M 1250 1010 Q 1420 960 1600 1010 L 1600 1080 L 1250 1080 Z" fill="#2A2638" />
  </Betpaq></Camera>},
  // 068 таң: Ақжол баланы арқалап келе жатыр; көш күтіп тұр
  {s: '068', r: () => { const x = run(500, 1.6); return <Camera z={[1.25, 1.3]} focus={[900, 640]}><Betpaq t="dawn" id="s68" horizon={620}>
    {Array.from({length: 5}).map((_, i) => <Camel2 key={i} x={1250 + i * 130} y={700 + (i % 2) * 20} s={0.22} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} facing={-1} />)}
    <Crowd n={7} x0={1300} x1={1850} y0={820} y1={880} s0={0.55} s1={0.65} yaw={-30} lookAt={x} seed={9} />
    <Toleu x={x - 40} y={Y - 235} s={SC * 0.95} pose="ride" yaw={40} pitch={0.3} emo={{lid: 0.3, sm: 0.1}} A={{sh: 80, el: 40, hand: 'grip'}} />
    <Akzhol x={x} y={Y} s={SC} pose="walk" walkSp={0.05} yaw={40} lean={8} pitch={0.05} emo="tired" A={{sh: -20, el: 70, hand: 'grip'}} B={{sh: -20, el: 70, hand: 'grip'}} />
  </Betpaq></Camera>; }},
  // 069 5-САБАҚ: Төлеудің анасы баласын құшақтайды; Жәнібек басын изейді
  {s: '069', r: () => <Camera z={[1.4, 1.45]} focus={[960, 620]}><Camp t="dawn" id="s69">
    <Toleu x={760} y={Y} s={SC} yaw={30} lookAt={900} emo="moved" />
    <ToleuAna x={880} y={Y} s={SC} yaw={-30} lookAt={760} pitch={0.25} emo="moved" A={{sh: 95, el: 50, hand: 'open'}} B={{sh: 95, el: 60, hand: 'open'}} />
    <Akzhol x={1180} y={Y} s={SC} yaw={20} lookAt={1450} emo="tired" />
    <Zhanibek x={1450} y={Y} s={SC} yaw={-30} lookAt={1180} pitch={[[0, 0], [40, 0.2], [60, 0], [90, 0.15]]} emo="warm" />
  </Camp></Camera>},
  // 070 көштің артында шаң; жігіттер садақ тартады
  {s: '070', r: () => <Camera z={[1.25, 1.3]} focus={[960, 620]}><Betpaq t="day" id="s70" horizon={600}>
    <Dust x={1550} y={640} w={500} k={1.4} /><Dust x={1450} y={660} w={400} k={1} />
    {[0, 1, 2].map((i) => <Folk key={i} i={100 + i} kind="man" x={500 + i * 260} y={Y - (i % 2) * 30} s={SC} yaw={45} lookAt={1550} emo="determined" A={{sh: 90, el: 0, hand: 'grip'}} item={<Bow r={90} draw={Math.min(1, F() / 30)} />} B={{sh: 90, el: 150, hand: 'pinch'}} />)}
  </Betpaq></Camera>},
  // 071 шаңнан шыққан: арық ат, жүк; ер адам, әйел, үш бала жаяу
  {s: '071', r: () => { const x = run(1700, -1.4); return <Camera z={[1.3, 1.35]} focus={[1200, 640]}><Betpaq t="day" id="s70" horizon={600}>
    <Dust x={1700} y={660} w={500} k={0.6} />
    <Horse x={x} y={900} s={0.62} facing={-1} walk={1} coat="#9A8A72" name="qh" head={25} />
    <path d={`M ${x - 80} ${740} q 80 -60 160 0 l -10 50 l -140 0 Z`} fill="#8A6A48" stroke="#3A2A1E" strokeWidth={3} />
    <Qashqyn x={x - 260} y={Y} s={SC} pose="walk" walkSp={0.05} yaw={-40} emo="tired" A={{sh: 40, el: 30, hand: 'grip'}} />
    <Folk i={111} kind="woman" x={x + 220} y={Y} s={SC} pose="walk" walkSp={0.05} yaw={-40} emo="tired" />
    <Folk i={112} kind="boy" x={x + 380} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={-40} emo="tired" />
    <Folk i={113} kind="girl" x={x + 500} y={Y} s={SC} pose="walk" walkSp={0.08} yaw={-40} emo="sad" />
  </Betpaq></Camera>; }},
  // 072 ҚАШҚЫН: «бізді қуып жібермеңіз!» — тізерлейді, қолында бала
  {s: '072', r: () => <><Camera z={[1.6, 1.65]} focus={[1000, 620]}><Betpaq t="day" id="s72" horizon={600}>
    <Zhanibek x={700} y={Y} s={SC} yaw={30} lookAt={1100} emo="stern" />
    <Folk i={114} kind="boy" x={1230} y={Y - 160} s={SC * 0.85} pose="sitX" yaw={-20} emo="sad" />
    <Qashqyn x={1150} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={700} emo="pleading" A={{sh: 50, el: 60, hand: 'open'}} B={{sh: 70, el: 40, hand: 'grip'}} />
  </Betpaq></Camera><NameTag name="ҚАШҚЫН" role="Әбілқайыр ұлысынан" at={10} dur={110} align="right" /></>},
  // 073 ҚАРАБАЙ алға шығады
  {s: '073', r: () => <Camera z={[1.45, 1.5]} focus={[960, 620]}><Betpaq t="day" id="s72" horizon={600}>
    <Zhanibek x={700} y={Y} s={SC} yaw={20} lookAt={1000} emo="stern" />
    <Qarabai x={Math.min(1000, run(820, 3))} y={Y} s={SC} yaw={-20} lookAt={700} emo="worried" A={{sh: [[0, 20], [30, 55]], el: 40, hand: 'palmUp'}} />
    <Qashqyn x={1500} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={1000} emo="scared" />
  </Betpaq></Camera>},
  // 074 ЖӘНІБЕК Қарабайға бұрылады
  {s: '074', r: () => <Camera z={[1.9, 1.95]} focus={[860, 540]}><Betpaq t="day" id="s72" horizon={600}>
    <Qarabai x={1050} y={Y} s={SC} yaw={-20} lookAt={720} emo={[[0, 'worried'], [60, 'ashamed']]} />
    <Zhanibek x={720} y={Y} s={SC} yaw={[[0, 10], [15, 35]]} lookAt={1050} emo="stern" A={{sh: 40, el: 40, hand: 'palmUp'}} />
  </Betpaq></Camera>},
  // 075 ЖӘНІБЕК қашқынның қолынан тартып, тұрғызады
  {s: '075', r: () => { const up = Math.min(1, Math.max(0, (F() - wf('075', 'Бұларға')) / 25)); return <Camera z={[1.5, 1.55]} focus={[1050, 600]}><Betpaq t="day" id="s72" horizon={600}>
    <Zhanibek x={850} y={Y} s={SC} yaw={30} lookAt={1200} emo="determined" A={{sh: [[0, 20], [20, 60], [wf('075', 'Бұларға'), 60], [wf('075', 'Бұларға') + 25, 40]], el: 20, hand: 'grip'}} />
    <Qashqyn x={1200} y={Y} s={SC} pose={up > 0.5 ? 'stand' : 'kneel'} yaw={-30} lookAt={850} emo={[[0, 'pleading'], [wf('075', 'Бұларға') + 20, 'moved']]} A={{sh: [[0, 40], [20, 65]], el: 15, hand: 'grip'}} />
    <Qarabai x={1550} y={Y} s={SC} yaw={-30} lookAt={1000} emo="think" />
  </Betpaq></Camera>; }},
  // 076 ҚАРАБАЙ жымияды; түйесін жетектеп әкеледі
  {s: '076', r: () => <Camera z={[1.4, 1.45]} focus={[960, 620]}><Betpaq t="day" id="s72" horizon={600}>
    <Camel2 x={Math.max(1000, run(1250, -1.6)) + 330} y={920} s={0.62} facing={-1} walk={F() < 120 ? 1 : 0} load="none" />
    <Qarabai x={Math.max(1000, run(1250, -1.6))} y={Y} s={SC} pose={F() < 120 ? 'walk' : 'stand'} walkSp={0.06} yaw={-35} emo={[[0, 'think'], [wf('076', 'Онда'), 'smile']]} B={{sh: 60, el: 20, hand: 'grip'}} />
    <Zhanibek x={600} y={Y} s={SC} yaw={30} lookAt={1200} emo="warm" />
  </Betpaq></Camera>},
  // 077 6-САБАҚ: қашқын балалар түйеге мінеді; Төлеу су ұсынады
  {s: '077', r: () => <Camera z={[1.4, 1.45]} focus={[960, 620]}><Betpaq t="day" id="s77" horizon={600}>
    <Camel2 x={1050} y={920} s={0.62} facing={-1} walk={1} load="none" />
    <Folk i={112} kind="boy" x={1010} y={650} s={SC * 0.8} pose="ride" yaw={-60} emo="smile" />
    <Folk i={113} kind="girl" x={1120} y={650} s={SC * 0.75} pose="ride" yaw={-60} emo="joy" />
    <Toleu x={700} y={Y} s={SC} yaw={30} lookAt={1050} pitch={-0.15} emo="warm" A={{sh: 70, el: 10, hand: 'hold'}} item={<Tostagan r={80} water={0.6} />} />
    <Qashqyn x={1450} y={Y} s={SC} yaw={-30} lookAt={1050} emo="moved" />
  </Betpaq></Camera>},
  // 078 КАРТА: көш сызығына жан-жақтан жебелер қосылады
  {s: '078', r: () => <><HMap hi={['bet', 'dk']} route={0.75} many={Math.min(1, F() / 150)} zoom={[960, 520, 1.1]} /><KeyWord text="≈ 200 000 АДАМ" at={wf('078', 'екі жүз')} dur={110} y={170} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>},
  // 079 түнгі от; Асан қайғы домбырамен; айналасында адамдар
  {s: '079', r: () => <Camera z={[1.15, 1.2]} focus={[960, 680]}><NightCamp id="s79" fire={[960, 1000, 0.9]}>
    {[0, 1, 2, 3, 4, 5].map((i) => { const L = i < 3; const k = (['oldwoman', 'boy', 'man', 'woman', 'girl', 'oldman'] as const)[i]; return <Folk key={i} i={120 + i} kind={k} x={L ? 300 + i * 170 : 1240 + (i - 3) * 170} y={Y - 40 + (i % 2) * 30} s={SC * 0.85} pose="sitX" yaw={L ? 30 : -30} lookAt={1250} emo="calm" />; })}
    <Asan x={1250} y={Y + 20} s={SC} pose="sitX" yaw={-15} emo="calm" B={{sh: 40, el: 70, hand: 'open'}} A={{sh: 40, el: 60, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.6} /></g>} />
  </NightCamp></Camera>},
  // 080 АСАН ҚАЙҒЫ: «Үміт — жеңіл жүк» — домбыраны ақырын шертеді
  {s: '080', r: () => <Camera z={[1.9, 1.95]} focus={[1250, 760]}><NightCamp id="s79" fire={[960, 1000, 0.9]}>
    <Asan x={1250} y={Y + 20} s={SC} pose="sitX" yaw={-20} emo="warm" B={{sh: [[0, 40], [10, 48], [20, 40], [30, 48], [40, 40]], el: 70, hand: 'open'}} A={{sh: 40, el: 60, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.6} /></g>} />
  </NightCamp></Camera>},
  // 081 7-САБАҚ: балалар ұйықтап жатыр, қарттар жымияды
  {s: '081', r: () => <Camera z={[1.3, 1.35]} focus={[960, 700]}><NightCamp id="s81" fire={[960, 1000, 0.8]}>
    {[0, 1, 2].map((i) => <Folk key={i} i={130 + i} kind={i % 2 ? 'girl' : 'boy'} x={420 + i * 160} y={Y} s={SC * 0.85} pose="crouch" yaw={30} pitch={0.4} roll={-0.25} emo={{lid: 0, sm: 0.15}} />)}
    <Toleu x={1260} y={Y} s={SC * 0.95} pose="crouch" yaw={-30} pitch={0.4} roll={0.25} emo={{lid: 0, sm: 0.2}} />
    <Folk i={135} kind="oldman" x={1500} y={Y - 20} s={SC * 0.9} pose="sitX" yaw={-30} lookAt={1260} emo="warm" />
    <Folk i={136} kind="oldwoman" x={260} y={Y - 20} s={SC * 0.9} pose="sitX" yaw={30} lookAt={500} emo="warm" />
    <Asan x={1700} y={Y + 20} s={SC * 0.9} pose="sitX" yaw={-20} emo="warm" A={{sh: 40, el: 60, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.6} /></g>} />
  </NightCamp></Camera>},
];
