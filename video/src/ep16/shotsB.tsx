// 3. Түнгі күзет + 4. Тұтқын + 5. Хан қазасы (037–075)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Campfire, Dombra, EsenTent} from '../ep14/props14';
import {Stamp} from '../ep14/sets14';
import {AyazIn} from '../ep13/sets';
import {Folk} from '../ep14/kosh14';
import {Sepia, Lantern, Dabyl} from '../ep15/sets15';
import {Aul, Qozy, NightPlain, Rope} from './sets16';
import {Staff} from './shotsA';
import {Kerey, Zhanibek, AkzholK as Akzhol, Zholbasshy, Qarabai, Zhanbai, Asan, Bekbolat, Shabarman, Ride, Y, SC} from './common16';

const run = (x0: number, v: number) => x0 + F() * v;
const Flag: React.FC<{c?: string}> = ({c = '#2E6AB0'}) => <g><path d="M 0 -40 L 0 260" stroke="#5A3A1E" strokeWidth={7} strokeLinecap="round" transform="rotate(-10)" /><path d="M -6 -40 Q 50 -30 90 -40 L 84 30 Q 50 24 -2 30 Z" fill={c} stroke="#16100C" strokeWidth={2} transform="rotate(-10)" /></g>;
// ауыл түнде (от, күзет)
const NightAul: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'na'}) => <Aul t="night" id={id} n={4} far={6}><Campfire x={1500} y={900} s={0.6} />{children}</Aul>;
// кеңес үйі (іші, от)
export const CouncilIn: React.FC<{children?: React.ReactNode; id?: string; fire?: number}> = ({children, id = 'ci', fire = 0.9}) => <AyazIn night id={id}><Campfire x={960} y={1010} s={fire} glow={1.3} />{children}</AyazIn>;
// барымташылар (ай жарығындағы сұлбалар)
const Raiders: React.FC<{x0: number; y: number; s: number; v?: number; n?: number}> = ({x0, y, s, v = 1, n = 5}) => <g opacity={0.9}>{Array.from({length: n}).map((_, i) => <Ride key={i} who={Bekbolat} x={x0 + i * 140 * s / 0.3 + F() * v} y={y + (i % 2) * 20} s={s} walk={v ? 1 : 0} name={'rd' + i} horse={{coat: '#1A1612', mane: '#0A0806'}} p={{emo: 'stern', yaw: 40}} />)}
  <rect x={0} y={0} width={1920} height={1080} fill="#0A1030" opacity={0} /></g>;
const Watch1: React.FC<React.ComponentProps<typeof Bekbolat>> = (p) => <Folk i={481} kind="man" {...p} />;
const Watch2: React.FC<React.ComponentProps<typeof Bekbolat>> = (p) => <Folk i={487} kind="man" {...p} />;
// қолы артына байланған
const bound = {A: {sh: -25, el: 25, ab: 10, hand: 'fist' as const}, B: {sh: -25, el: 25, hand: 'fist' as const}};

export const shotsB: ShotDef[] = [
  // 037 жігіттер сапта; Жәнібек атта, олардың алдынан өтеді
  {s: '037', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><Aul t="day" id="b37" n={3} far={6}>
    {[0, 1, 2, 3, 4].map((i) => <Folk key={i} i={370 + i} kind="man" x={420 + i * 170} y={Y - 60} s={SC * 0.9} yaw={20} lookAt={1300} emo="determined" A={{sh: 10, el: 15, hand: 'grip'}} item={<path d="M 0 -300 L 0 120" stroke="#6A4A2A" strokeWidth={6} />} />)}
    <Akzhol x={1270} y={Y - 60} s={SC * 0.9} yaw={20} lookAt={1500} emo="determined" />
    <Ride who={Zhanibek} x={run(1750, -2.2)} y={1040} s={0.72} facing={-1} walk={1} name="zh37" horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'stern', lookAt: 800}} />
  </Aul></Camera>},
  // 038 ЖӘНІБЕК тауды нұсқайды
  {s: '038', r: () => <Camera z={[1.45, 1.5]} focus={[1050, 560]}><Aul t="day" id="b37" n={3} far={6}>
    <Ride who={Zhanibek} x={1150} y={1000} s={0.72} facing={-1} name="zh38" horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'stern', lookAt: 300, A: {sh: [[0, 20], [15, 110]], el: 5, hand: 'point'}}} />
  </Aul></Camera>},
  // 039 АҚЖОЛ: «Түсінікті, сұлтан!»
  {s: '039', r: () => <Camera z={[2.1, 2.15]} focus={[900, 520]}><Aul t="day" id="b37" n={3} far={6}>
    <Akzhol x={900} y={Y} s={SC} yaw={30} lookAt={1500} pitch={[[0, 0], [6, 0.15], [14, 0]]} emo="determined" A={{sh: 35, el: 105, ab: 15, hand: 'chest'}} />
  </Aul></Camera>},
  // 040 Қозыбасы: тау басы, түн; ДЕРЕК: орны даулы
  {s: '040', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 560]}><Qozy id="b40" /></Camera><KeyWord text="ҚОЗЫБАСЫ" at={6} dur={100} y={170} stagger={0} /><Stamp kind="дерек" src="нақты орны — даулы" /></>},
  // 041 түнгі алқап: салт аттылардың сұлбасы жылқыға қарай жасырынып келеді
  {s: '041', r: () => <Camera z={[1.0, 1.08]} focus={[960, 640]}><NightPlain id="b41" herd={8}>
    <Raiders x0={-500} y={720} s={0.26} v={1.6} n={6} />
  </NightPlain></Camera>},
  // 042 АҚЖОЛ жартастың тасасынан сығалайды; сыбырлайды
  {s: '042', r: () => <Camera z={[1.6, 1.65]} focus={[700, 700]}><Qozy id="b42" valley={<g>{Array.from({length: 5}).map((_, i) => <circle key={i} cx={1100 + i * 90 + F() * 0.8} cy={700 + (i % 2) * 8} r={7} fill="#0A0A10" />)}</g>}>
    <Akzhol x={640} y={1000} s={SC} pose="crouch" yaw={35} lookAt={1300} pitch={-0.05} emo={{bi: 0.6, knit: 0.6, lid: 0.9, sm: -0.2}} A={{sh: 70, el: 60, hand: 'open'}} />
  </Qozy></Camera>},
  // 043 Ақжолдың ірі планы; қолы қанжарына барады
  {s: '043', r: () => <Camera z={[2.2, 2.25]} focus={[700, 700]}><Qozy id="b42">
    <Akzhol x={700} y={1000} s={SC} pose="crouch" yaw={30} lookAt={1400} emo={[[0, 'worried'], [wf('043', 'Немесе'), 'think']]} A={{sh: [[0, 20], [wf('043', 'Жалғыз'), 10]], el: [[0, 30], [wf('043', 'Жалғыз'), 70]], ab: 25, hand: 'grip'}} />
  </Qozy></Camera>},
  // 044 АҚЖОЛ қанжардан қолын алып, атына мінеді
  {s: '044', r: () => { const f = F(); const on = f > 50; return <Camera z={[1.5, 1.55]} focus={[860, 640]}><Qozy id="b44">
    {!on && <><Horse x={1050} y={1000} s={0.62} facing={-1} coat="#8A5A34" saddle="kz" bridle head={20} name="ah44" /><Akzhol x={760} y={1000} s={SC} yaw={[[0, 30], [20, 35]]} lookAt={1050} emo="determined" A={{sh: [[0, 10], [15, 40]], el: 30, hand: 'open'}} /></>}
    {on && <Ride who={Akzhol} x={1000 - (f - 50) * 3} y={990} s={0.62} facing={-1} walk={1} name="ah44r" horse={{coat: '#8A5A34'}} p={{emo: 'determined'}} />}
  </Qozy></Camera>; }},
  // 045 салт атты Ақжол түнгі алқаппен шабады
  {s: '045', r: () => <Camera z={[1.1, 1.15]} focus={[960, 680]}><NightPlain id="b45" herd={0}>
    <Ride who={Akzhol} x={run(1900, -9)} y={940} s={0.55} facing={-1} walk={2} name="ah45" horse={{coat: '#8A5A34'}} p={{emo: 'determined', lean: 14}} />
  </NightPlain></Camera>},
  // 046 3-САБАҚ: Ақжол ауылға жетеді
  {s: '046', r: () => <Camera z={[1.2, 1.25]} focus={[960, 640]}><NightAul id="b46">
    <Ride who={Akzhol} x={Math.max(1100, run(1900, -6))} y={1000} s={0.62} facing={-1} walk={F() < 130 ? 1 : 0} name="ah46" horse={{coat: '#8A5A34'}} p={{emo: 'determined', A: {sh: [[0, 20], [140, 100]], el: 10, hand: 'point'}}} />
    <Zhanibek x={700} y={Y} s={SC} yaw={30} lookAt={1100} emo={[[0, 'calm'], [120, 'surprised']]} />
  </NightAul></Camera>},
  // 047 ЖӘНІБЕК: «Жарайсың, Ақжол! Жігіттер, атқа!» — атқа қарғып мінеді
  {s: '047', r: () => { const f = F(); const on = f > wf('047', 'атқа'); return <Camera z={[1.4, 1.45]} focus={[900, 600]}><NightAul id="b46">
    <Ride who={Akzhol} x={1350} y={1000} s={0.62} facing={-1} name="ah47" horse={{coat: '#8A5A34'}} p={{emo: 'proud'}} />
    {!on && <><Horse x={500} y={1000} s={0.62} coat="#2A1E18" mane="#151010" saddle="kz" bridle head={20} name="zh47" /><Zhanibek x={800} y={Y} s={SC} yaw={30} lookAt={1350} emo="proud" A={{sh: [[0, 20], [20, 120]], el: 10, hand: 'fist'}} /></>}
    {on && <Ride who={Zhanibek} x={600} y={1000} s={0.62} name="zh47r" horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'stern', A: {sh: 110, el: 10, hand: 'point'}}} />}
  </NightAul></Camera>; }},
  // 048 екі жақтан шырақты салт аттылар; дабыл
  {s: '048', r: () => { const f = F(); return <Camera z={[1.05, 1.1]} focus={[960, 640]}><NightPlain id="b48" herd={6}>
    <Raiders x0={700} y={720} s={0.24} v={0} n={5} />
    {[0, 1, 2, 3].map((i) => <Ride key={'l' + i} who={i % 2 ? Watch1 : Watch2} x={run(-200 + i * 90, 3)} y={760 + i * 25} s={0.3} walk={1} name={'gl' + i} horse={{coat: '#3A2A1E'}} p={{emo: 'stern', A: {sh: 90, el: 10, hand: 'hold'}, item: <Lantern s={0.5} />}} />)}
    {[0, 1, 2, 3].map((i) => <Ride key={'r' + i} who={i % 2 ? Watch2 : Watch1} x={run(2100 - i * 90, -3)} y={760 + i * 25} s={0.3} facing={-1} walk={1} name={'gr' + i} horse={{coat: '#2A2018'}} p={{emo: 'stern', A: {sh: 90, el: 10, hand: 'hold'}, item: <Lantern s={0.5} />}} />)}
    <Dabyl x={960} y={1060} s={1.2} hit={Math.max(0, 1 - (f % 24) / 10)} />
  </NightPlain></Camera>; }},
  // 049 бір ат сүрінеді; жас жігіт шөпке құлайды
  {s: '049', r: () => { const f = F(); const fall = Math.min(1, Math.max(0, (f - wf('049', 'сүрініп')) / 14)); return <Camera z={[1.4, 1.45]} focus={[900, 700]} shake={[wf('049', 'жерге'), wf('049', 'жерге') + 8]} shakeAmp={6}><NightPlain id="b49" herd={0}>
    <Raiders x0={-300} y={760} s={0.3} v={-6} n={3} />
    {fall < 1 ? <Ride who={Bekbolat} x={run(400, 4)} y={990} s={0.6} walk={1} name="bk49" horse={{coat: '#1A1612', head: -10 - fall * 30}} p={{emo: 'scared', lean: fall * 30}} />
      : <><Horse x={1300 + (f - wf('049', 'жерге')) * 6} y={990} s={0.6} walk={1} coat="#1A1612" saddle="kz" bridle name="bk49h" /><Bekbolat x={900} y={1010} s={SC} pose="crouch" yaw={20} lean={30} emo={{bi: 0.8, knit: 0.6, sm: -0.4, lid: 0.4}} A={{sh: 40, el: 60, hand: 'open'}} /></>}
  </NightPlain></Camera>; }},
  // 050 таң; тұтқын Жәнібектің алдында (NameTag Бекболат)
  {s: '050', r: () => <><Camera z={[1.3, 1.35]} focus={[960, 620]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Zhanibek x={600} y={Y} s={SC} yaw={30} lookAt={1100} emo="stern" />
    <Folk i={501} kind="man" x={1450} y={Y} s={SC} yaw={-30} lookAt={1100} emo="stern" A={{sh: 50, el: 20, hand: 'grip'}} />
    <Bekbolat x={1150} y={Y} s={SC} yaw={-30} lookAt={600} pitch={0.15} emo="ashamed" {...bound} />
  </Aul></Camera><NameTag name="БЕКБОЛАТ" role="Әбілқайыр ұлысынан (жиынтық бейне)" at={wf('050', 'тұтқынды')} dur={130} align="right" /></>},
  // 051 АҚЖОЛ таңырқап жақындайды: «Бекболат?.. Сен бе?»
  {s: '051', r: () => <Camera z={[1.6, 1.65]} focus={[1000, 560]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Bekbolat x={1200} y={Y} s={SC} yaw={-30} lookAt={800} pitch={[[0, 0.15], [30, 0]]} emo={[[0, 'ashamed'], [20, 'surprised']]} {...bound} />
    <Akzhol x={Math.min(820, run(560, 3))} y={Y} s={SC} pose={F() < 85 ? 'walk' : 'stand'} walkSp={0.1} yaw={30} lookAt={1200} emo={[[0, 'surprised'], [wf('051', 'Біз Сығанақта'), 'warm']]} A={{sh: [[0, 10], [wf('051', 'Біз'), 50]], el: 40, hand: 'palmUp'}} />
  </Aul></Camera>},
  // 052 БЕКБОЛАТ басын төмен салады
  {s: '052', r: () => <Camera z={[2.1, 2.15]} focus={[1150, 520]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Bekbolat x={1150} y={Y} s={SC} yaw={-30} lookAt={800} pitch={[[0, 0], [wf('052', 'Бектер'), 0.25]]} emo={[[0, 'sad'], [wf('052', 'Бектер'), 'ashamed']]} {...bound} />
  </Aul></Camera>},
  // 053 ҚАРАБАЙ қабағын түйеді
  {s: '053', r: () => <Camera z={[1.9, 1.95]} focus={[820, 540]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Qarabai x={820} y={Y} s={SC} yaw={30} lookAt={1300} emo="angry" A={{sh: [[0, 20], [20, 80]], el: 10, hand: 'point'}} />
  </Aul></Camera>},
  // 054 ЖӘНІБЕК Ақжолға бұрылады
  {s: '054', r: () => <Camera z={[1.6, 1.65]} focus={[900, 560]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Zhanibek x={700} y={Y} s={SC} yaw={[[0, 30], [10, 35]]} lookAt={1120} emo="think" A={{sh: [[0, 10], [15, 45]], el: 50, hand: 'palmUp'}} />
    <Akzhol x={1120} y={Y} s={SC} yaw={-30} lookAt={700} emo="worried" />
  </Aul></Camera>},
  // 055 АҚЖОЛ Бекболаттың жанына тұрады
  {s: '055', r: () => <Camera z={[1.55, 1.6]} focus={[1000, 580]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Zhanibek x={560} y={Y} s={SC} yaw={30} lookAt={1000} emo="think" />
    <Akzhol x={Math.max(1000, run(1150, -1.5))} y={Y} s={SC} yaw={-30} lookAt={560} emo="determined" A={{sh: [[0, 10], [30, 50]], el: 40, hand: 'palmUp'}} />
    <Bekbolat x={1280} y={Y} s={SC} yaw={-30} lookAt={1000} pitch={0.1} emo="sad" {...bound} />
  </Aul></Camera>},
  // 056 4-САБАҚ: Жәнібек ойланып, басын изейді
  {s: '056', r: () => <Camera z={[1.9, 1.95]} focus={[760, 560]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Zhanibek x={760} y={Y} s={SC} yaw={30} lookAt={1300} pitch={[[0, 0], [40, 0.12], [55, 0], [70, 0.1], [85, 0]]} emo={[[0, 'think'], [60, 'warm']]} A={{sh: 35, el: 120, hand: 'pinch'}} />
  </Aul></Camera>},
  // 057 ЖӘНІБЕК: «Шешіңдер…» — қолын шешеді; атын әкеледі
  {s: '057', r: () => { const f = F(); const free = f > 30; return <Camera z={[1.4, 1.45]} focus={[1000, 600]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Zhanibek x={650} y={Y} s={SC} yaw={30} lookAt={1150} emo="warm" A={{sh: [[0, 20], [wf('057', 'Ауылыңа'), 60]], el: 30, hand: 'palmUp'}} />
    <Bekbolat x={1150} y={Y} s={SC} yaw={-30} lookAt={650} pitch={[[0, 0.1], [40, 0]]} emo={[[0, 'surprised'], [wf('057', 'есігіміз'), 'moved']]} {...(free ? {A: {sh: 10, el: 20, hand: 'relax' as const}, B: {sh: 10, el: 20, hand: 'relax' as const}} : bound)} />
    
    <Folk i={571} kind="man" x={1380} y={Y} s={SC} yaw={-30} lookAt={1150} emo="calm" A={{sh: 40, el: 20, hand: 'grip'}} />
    <Horse x={run(1900, -2)} y={990} s={0.62} facing={-1} walk={F() < 120 ? 1 : 0} coat="#1A1612" saddle="kz" bridle head={15} name="bk57" />
  </Aul></Camera>; }},
  // 058 БЕКБОЛАТ атқа мініп, артына бұрылып қарайды
  {s: '058', r: () => <Camera z={[1.5, 1.55]} focus={[1000, 560]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Ride who={Bekbolat} x={1050} y={990} s={0.66} facing={1} name="bk58" horse={{coat: '#1A1612'}} p={{emo: 'determined', yaw: -150, lookAt: 500, A: {sh: [[0, 30], [20, 100]], el: 30, hand: 'open'}}} />
  </Aul></Camera>},
  // 059 5-САБАҚ: Бекболат шауып кетеді; Ақжол қол бұлғайды
  {s: '059', r: () => { const f = F(); return <Camera z={[1.15, 1.2]} focus={[960, 640]}><Aul t="dawn" id="b59" n={4} far={6}>
    <Ride who={Bekbolat} x={run(1100, 5)} y={900} s={0.4} walk={2} name="bk59" horse={{coat: '#1A1612'}} p={{emo: 'joy'}} />
    <Akzhol x={600} y={Y} s={SC} yaw={30} lookAt={1600} emo="warm" A={{sh: 140 + Math.sin(f * 0.3) * 20, el: 20, hand: 'open'}} />
  </Aul></Camera>; }},
  // 060 ҚАРАБАЙ күңкілдеп, бас шайқайды
  {s: '060', r: () => <Camera z={[2.0, 2.05]} focus={[960, 540]}><Aul t="dawn" id="b59" n={4} far={6}>
    <Qarabai x={960} y={Y} s={SC} yaw={-20} lookAt={1600} head={[[0, 0], [10, -10], [20, 10], [30, -8], [40, 0]]} emo={[[0, 'suspicious'], [wf('060', 'Бірақ'), 'stern']]} A={{sh: 20, el: 110, ab: 30, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
  </Aul></Camera>},
  // 061 қар ери бастаған алқап; шабарман шауып келеді
  {s: '061', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Aul t="day" id="b61" n={4} far={6}>
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={(i * 263) % 1900} cy={780 + (i % 4) * 70} rx={90 + (i % 3) * 40} ry={14} fill="#F2F4F6" opacity={0.85} />)}
    <Ride who={Shabarman} x={run(1950, -6)} y={960} s={0.55} facing={-1} walk={2} name="sh61" horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'worried', A: {sh: 100, el: 10, hand: 'hold'}, item: <Flag />}} />
  </Aul></Camera>},
  // 062 ШАБАРМАН аттан түсіп, тізерлейді: «Есен-Бұға хан дүние салды!»
  {s: '062', r: () => <><Camera z={[1.5, 1.55]} focus={[1000, 600]}><Aul t="day" id="b61" n={4} far={6}>
    <Horse x={1450} y={990} s={0.62} facing={-1} coat="#E0D8C8" mane="#6A6458" saddle="kz" bridle head={25} name="sh62" />
    <Shabarman x={1080} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={600} emo="sad" A={{sh: 30, el: 20, hand: 'hold'}} item={<Flag />} />
    <Kerey x={560} y={Y} s={SC} yaw={30} lookAt={1080} emo={[[0, 'calm'], [wf('062', 'Есен-Бұға'), 'shock']]} /><Zhanibek x={340} y={Y} s={SC} yaw={30} lookAt={1080} emo={[[0, 'calm'], [wf('062', 'дүние'), 'shock']]} />
  </Aul></Camera><NameTag name="ШАБАРМАН" role="моғол ордасының хабаршысы" at={6} dur={80} align="right" /></>},
  // 063 сепия: Есен-Бұғаның бос тағы, көк ту түсіріледі; ДЕРЕК
  {s: '063', r: () => { const k = Math.min(1, F() / 120); return <><Sepia id="sp63"><Camera z={[1.1, 1.2]} focus={[960, 560]}><EsenTent>
    <g transform={`translate(1300,1000) rotate(${-k * 70})`}><path d="M 0 0 L 0 -560" stroke="#5A3A1E" strokeWidth={12} /><path d="M 0 -560 Q 120 -540 200 -560 L 190 -420 Q 110 -440 0 -420 Z" fill="#2E6AB0" stroke="#16100C" strokeWidth={4} /></g>
  </EsenTent></Camera></Sepia><KeyWord text="866 һ. ≈ 1462 ЖЫЛ" at={wf('063', 'һижраның')} dur={120} y={170} stagger={0} /><KeyWord text="ДОСМҰХАММЕД" at={wf('063', 'Досмұхаммед')} dur={70} y={300} size={56} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>; }},
  // 064 кеңес үйі: Керей, Жәнібек, Қарабай, Жанбай, Жолбасшы, Ақжол
  {s: '064', r: () => <Camera z={[1.1, 1.15]} focus={[960, 700]}><CouncilIn id="b64">
    <Qarabai x={380} y={Y} s={SC} pose="sitX" yaw={30} lookAt={960} emo="worried" /><Zhanbai x={620} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={30} lookAt={960} emo="worried" />
    <Kerey x={1260} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={-30} lookAt={960} emo="think" /><Zhanibek x={1500} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={960} emo="think" />
    <Zholbasshy x={1720} y={Y + 10} s={SC} pose="sitX" yaw={-35} lookAt={960} emo="calm" /><Akzhol x={170} y={Y + 10} s={SC} pose="sitX" yaw={35} lookAt={960} emo="worried" />
  </CouncilIn></Camera>},
  // 065 ҚАРАБАЙ уайымды
  {s: '065', r: () => <Camera z={[2.0, 2.05]} focus={[500, 680]}><CouncilIn id="b64">
    <Qarabai x={500} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1300} emo={[[0, 'worried'], [wf('065', 'Тағы'), 'scared']]} A={{sh: [[0, 20], [20, 50]], el: 50, hand: 'palmUp'}} />
  </CouncilIn></Camera>},
  // 066 ЖАНБАЙ отқа қарап отыр
  {s: '066', r: () => <Camera z={[2.0, 2.05]} focus={[700, 660]}><CouncilIn id="b64">
    <Zhanbai x={700} y={Y - 30} s={SC} pose="sitX" yaw={30} lookAt={960} pitch={0.12} emo="worried" />
  </CouncilIn></Camera>},
  // 067 оттың ірі планы; адамдардың бетінде көлеңке
  {s: '067', r: () => <Camera z={[1.8, 1.9]} focus={[960, 860]}><CouncilIn id="b67" fire={1.3}>
    <Zhanbai x={600} y={Y + 20} s={SC} pose="sitX" yaw={30} lookAt={960} pitch={0.15} emo="sad" /><Kerey x={1320} y={Y + 20} s={SC} pose="sitX" yaw={-30} lookAt={960} pitch={0.15} emo="think" />
  </CouncilIn></Camera>},
  // 068 КЕРЕЙ баяу сөйлейді; бәрі оған қарайды
  {s: '068', r: () => <Camera z={[1.8, 1.85]} focus={[1260, 640]}><CouncilIn id="b64">
    <Kerey x={1260} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={-30} lookAt={600} emo={[[0, 'think'], [wf('068', 'Енді'), 'determined']]} A={{sh: [[0, 20], [wf('068', 'Енді'), 60]], el: 40, hand: 'palmUp'}} />
    <Zhanibek x={1500} y={Y} s={SC} pose="sitX" yaw={-50} lookAt={1260} emo="calm" />
  </CouncilIn></Camera>},
  // 069 ЖӘНІБЕК орнынан тұрады
  {s: '069', r: () => <Camera z={[1.5, 1.55]} focus={[1300, 600]}><CouncilIn id="b64">
    <Kerey x={1060} y={Y - 30} s={SC * 0.95} pose="sitX" yaw={-30} lookAt={1400} emo="warm" />
    <Zhanibek x={1400} y={F() < 20 ? Y : Y} s={SC} pose={F() < 15 ? 'sitX' : 'stand'} yaw={-30} lookAt={700} emo="determined" B={{sh: [[0, 10], [wf('069', 'Бәріміз'), 75]], el: 10, hand: 'open'}} />
  </CouncilIn></Camera>},
  // 070 Қарабай Жанбайға жақындайды
  {s: '070', r: () => <Camera z={[1.5, 1.55]} focus={[700, 600]}><CouncilIn id="b64">
    <Zhanbai x={900} y={Y} s={SC} pose={F() < 40 ? 'sitX' : 'stand'} yaw={-30} lookAt={500} emo="surprised" />
    <Qarabai x={Math.min(560, run(380, 3))} y={Y} s={SC} pose={F() < 60 ? 'walk' : 'stand'} walkSp={0.1} yaw={30} lookAt={900} emo="determined" />
  </CouncilIn></Camera>},
  // 071 ҚАРАБАЙ қолын созып тұр
  {s: '071', r: () => <Camera z={[1.7, 1.75]} focus={[760, 580]}><CouncilIn id="b64">
    <Zhanbai x={960} y={Y} s={SC} yaw={-30} lookAt={600} emo="surprised" />
    <Qarabai x={600} y={Y} s={SC} yaw={30} lookAt={960} emo="warm" A={{sh: [[0, 20], [15, 70]], el: 10, hand: 'open'}} />
  </CouncilIn></Camera>},
  // 072 ЖАНБАЙ қолын қысады; екеуі құшақтасады
  {s: '072', r: () => { const hug = F() > wf('072', 'Қолың'); return <Camera z={[1.8, 1.85]} focus={[780, 560]}><CouncilIn id="b64">
    <Zhanbai x={hug ? 880 : 940} y={Y} s={SC} yaw={-30} lookAt={640} emo={[[0, 'moved'], [wf('072', 'Қолың'), 'joy']]} A={{sh: hug ? 78 : 70, el: hug ? 12 : 10, hand: 'open'}} />
    <Qarabai x={hug ? 680 : 620} y={Y} s={SC} yaw={30} lookAt={900} emo="joy" A={{sh: hug ? 78 : 70, el: hug ? 12 : 10, hand: 'open'}} />
  </CouncilIn></Camera>; }},
  // 073 6-САБАҚ: бәрі бір-бірінің иығынан ұстайды
  {s: '073', r: () => <Camera z={[1.15, 1.2]} focus={[960, 640]}><CouncilIn id="b73">
    {[[300, 'akzhol'], [520, 'qarabai'], [740, 'zhanbai'], [1180, 'kerey'], [1400, 'zhanibek'], [1620, 'zholbasshy']].map(([x, k], i) => { const P = ({akzhol: Akzhol, qarabai: Qarabai, zhanbai: Zhanbai, kerey: Kerey, zhanibek: Zhanibek, zholbasshy: Zholbasshy} as Record<string, typeof Akzhol>)[k as string];
      return <P key={i} x={x as number} y={Y} s={SC} yaw={i < 3 ? 25 : -25} lookAt={960} emo="warm" A={{sh: 60, el: 10, hand: 'open'}} />; })}
  </CouncilIn></Camera>},
  // 074 ЖОЛБАСШЫ таяғына сүйеніп, жымияды
  {s: '074', r: () => <Camera z={[2.0, 2.05]} focus={[1100, 540]}><CouncilIn id="b64">
    <Zholbasshy x={1100} y={Y} s={SC} yaw={-30} lookAt={600} emo="warm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} B={{sh: [[0, 10], [20, 40]], el: 60, hand: 'palmUp'}} />
  </CouncilIn></Camera>},
  // 075 АСАН ҚАЙҒЫ домбырамен; АҢЫЗ
  {s: '075', r: () => <><Camera z={[1.8, 1.85]} focus={[960, 720]}><CouncilIn id="b75">
    <Asan x={960} y={Y + 20} s={SC} pose="sitX" yaw={-15} emo="warm" B={{sh: [[0, 40], [10, 48], [20, 40], [30, 48], [40, 40]], el: 70, hand: 'open'}} A={{sh: 40, el: 60, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.6} /></g>} />
  </CouncilIn></Camera><Stamp kind="аңыз" src="Асан қайғы — аңыз" /></>},
];
