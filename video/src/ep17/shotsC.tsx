// 6. Батыстағы көлеңке + 7. 1465 жылдың құпиясы + 8. Кешкі ауыл (062–082)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {KeyWord, NameTag} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {Orda13} from '../lib/p2/scenery13';
import {F, wf} from './h';
import {Tu, AqKiiz, Camel2} from '../ep14/props14';
import {HMap, Stamp, Book, YurtFrame} from '../ep14/sets14';
import {Folk} from '../ep14/kosh14';
import {Sepia, Betpaq} from '../ep15/sets15';
import {Aul, HayStack} from '../ep16/sets16';
import {Council, FeltField, Asyqs, TwoPanels, DustVeil} from './sets17';
import {Raise} from './shotsA';
import {Kerey, Zhanibek, Akzhol, Ana, Zholbasshy, Toleu, Qarabai, Qyz, Shaybani, Haidar, Ride, Y, SC} from './common17';

const run = (x0: number, v: number) => x0 + F() * v;
const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
const SYR = ['sygnak', 'sauran', 'turk', 'sozaq', 'otyrar'];
// түнгі дала (сепия ішінде)
const NightSteppe: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'ns'}) => <Aul t="night" id={id} n={0} far={0}>{children}</Aul>;
// карта үстіндегі хан ордасы: Керей мен Жәнібек картаға үңіледі
const MapTent: React.FC<{id?: string; k?: Record<string, unknown>; zh?: Record<string, unknown>}> = ({id = 'mt', k = {}, zh = {}}) => <Council id={id}>
  <Kerey x={760} y={Y} s={SC} yaw={30} lookAt={960} pitch={0.15} emo="think" {...k} />
  <Zhanibek x={1170} y={Y} s={SC} yaw={-30} lookAt={960} pitch={0.12} emo="determined" {...zh} />
  <g transform="translate(960,985)"><rect x={-330} y={-60} width={660} height={120} rx={12} fill="#E8D4A8" stroke="#6A4A24" strokeWidth={5} />
    <path d="M -300 30 Q -100 -40 120 -10 Q 220 0 300 -40" stroke="#3A7AA8" strokeWidth={8} fill="none" />
    {[-200, -110, -20, 80, 200].map((x, i) => <circle key={i} cx={x} cy={i % 2 ? -14 : 8} r={10} fill="#16100C" />)}</g>
</Council>;

export const shotsC: ShotDef[] = [
  // 062 [1468] сепия: жас Шайбани түнде шауып бара жатыр
  {s: '062', r: () => <><Sepia id="sp62"><Camera z={[1.1, 1.15]} focus={[960, 640]}><NightSteppe id="c62">
    <Ride who={Shaybani} x={run(1700, -2.2)} y={900} s={0.5} facing={-1} walk={2} name="r62" p={{emo: 'determined'}} />
    <DustVeil k={0.7} />
  </NightSteppe></Camera></Sepia><NameTag name="МҰХАММЕД ШАЙБАНИ" role="Әбілқайырдың немересі, 17 жаста" at={wf('062', 'Мұхаммед')} dur={110} c="#8A6A3A" /><Stamp kind="дерек" /></>},
  // 063 сепия: Шайбанидің туы
  {s: '063', r: () => <><Sepia id="sp63"><Camera z={[1.05, 1.15]} focus={[960, 600]}><Aul t="dawn" id="c63" n={0} far={0}>
    <Tu x={960} y={900} h={600} c="#123A2E" />
    {Array.from({length: 7}).map((_, i) => <Ride key={i} who={Shaybani} x={300 + i * 210} y={880 + (i % 2) * 30} s={0.32} facing={1} name={'r63' + i} />)}
  </Aul></Camera></Sepia><Stamp kind="дерек" /></>},
  // 064 КАРТА: Сырдария қалалары; керуен
  {s: '064', r: () => { const t = (w: string) => F() > wf('064', w); const pins = ['Сығанақ', 'Сауран', 'Түркістан', 'Созақ', 'Отырар'].map((w, i) => t(w) ? SYR[i] : '').filter(Boolean);
    return <><HMap hi={['syr']} pins={pins} zoom={[840, 700, 2.0]} />
      <KeyWord text="ҚЫСТАУ · ЕГІС · КЕРУЕН" at={wf('064', 'қыстаулар')} dur={110} y={960} size={60} stagger={0} /></>; }},
  // 065 ЖӘНІБЕК картаны нұсқайды
  {s: '065', r: () => <Camera z={[1.35, 1.4]} focus={[1000, 700]}><MapTent id="c65" zh={{emo: 'determined', A: {sh: 70, el: 20, hand: 'point'}, pitch: [[0, 0.12], [wf('065', 'Қаланы'), 0]]}} /></Camera>},
  // 066 КЕРЕЙ картаның үстіне қолын қояды
  {s: '066', r: () => <Camera z={[1.35, 1.4]} focus={[920, 700]}><MapTent id="c65" k={{emo: [[0, 'calm'], [wf('066', 'Әуелі'), 'determined']], A: {sh: [[0, 20], [wf('066', 'Бірақ'), 60]], el: [[0, 30], [wf('066', 'Бірақ'), 30]], hand: 'open'}}} /></Camera>},
  // 067 жылқы үйірі, жаттығатын жігіттер
  {s: '067', r: () => <Camera z={[1.05, 1.1]} focus={[960, 640]}><Aul t="day" id="c67" n={3} far={10}>
    {Array.from({length: 6}).map((_, i) => <Horse key={i} x={run(-300 + i * 230, 2.2)} y={820 + (i % 3) * 20} s={0.24} facing={1} walk={2} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226', '#C8A070', '#3A2A22'][i]} saddle="none" bridle={false} reins="none" name={'h67' + i} />)}
    <Ride who={Akzhol} x={run(200, 1.6)} y={960} s={0.42} walk={2} name="r67a" p={{emo: 'determined'}} />
    <Ride who={Toleu} x={run(-150, 1.6)} y={990} s={0.42} walk={2} name="r67b" p={{emo: 'joy'}} horse={{coat: '#9A7A52'}} />
  </Aul></Camera>},
  // 068 КАРТА: Сырдария; ДЕРЕК
  {s: '068', r: () => <><HMap hi={['syr']} pins={SYR} arrows={[[1250, 620, 860, 730, '#2E6AB0'], [520, 330, 760, 680, '#123A2E']]} zoom={[860, 620, 1.5]} /><Stamp kind="дерек" src="кейінгі жылдар" /></>},
  // 069 8-сабақ: киіз үйдің керегесі бекітіледі
  {s: '069', r: () => <Camera z={[1.25, 1.3]} focus={[960, 700]}><Aul t="day" id="c69" n={3} far={8}>
    <YurtFrame x={960} y={960} s={0.75} raise={Math.min(1, F() / 150)} />
    <Akzhol x={620} y={Y} s={SC} yaw={30} lookAt={960} emo="determined" A={{sh: 45, el: 20, hand: 'relax'}} />
    <Toleu x={1320} y={Y} s={SC} yaw={-30} lookAt={960} emo="joy" A={{sh: 45, el: 20, hand: 'relax'}} />
  </Aul></Camera>},
  // 070 ТӨЛЕУ Жолбасшының жеңінен тартады
  {s: '070', r: () => <Camera z={[1.7, 1.75]} focus={[1000, 540]}><Aul t="sunset" id="c70" n={3} far={8}>
    <Toleu x={850} y={Y} s={SC} yaw={30} lookAt={1150} emo={[[0, 'joy'], [wf('070', 'Бауырсақпен'), 'laugh']]} A={{sh: 70, el: 20, hand: 'grip'}} />
    <Zholbasshy x={1150} y={Y} s={SC} yaw={-30} lookAt={850} emo="smile" A={{sh: 20, el: 15, hand: 'grip'}} item={<Staff />} />
  </Aul></Camera>},
  // 071 ЖОЛБАСШЫ Төлеудің жанына отырады
  {s: '071', r: () => <Camera z={[1.7, 1.75]} focus={[1000, 770]}><Aul t="sunset" id="c70" n={3} far={8}>
    <Toleu x={850} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1150} emo="think" />
    <Zholbasshy x={1150} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={850} emo="warm" A={{sh: 55, el: 30, hand: 'palmUp'}} />
  </Aul></Camera>},
  // 072 [1465?] КІТАП; тарихшылардың пікірі
  {s: '072', r: () => <><Book s={0.92} /><KeyWord text="1465 ?" at={wf('072', 'бір мың')} dur={150} y={950} size={90} stagger={0} /><Stamp kind="дерек" src="тарихшылардың пікірі" /></>},
  // 073 монтаж: көш, Бетпақдала, Шу, ақ киіз
  {s: '073', r: () => { const seg = Math.min(3, Math.floor(F() / 55));
    return [<Camera key={0} z={[1.0, 1.05]} focus={[960, 640]}><Aul t="dawn" id="c73a" n={0} far={4}>{[0, 1, 2, 3].map((i) => <Camel2 key={i} x={run(200 + i * 260, 1)} y={800} s={0.22} walk={1} ph={i} load={(['yurt', 'felt', 'chest', 'felt'] as const)[i]} rope={false} />)}</Aul></Camera>,
      <Camera key={1} z={[1.0, 1.05]} focus={[960, 640]}><Betpaq t="day" id="c73b">{[0, 1, 2].map((i) => <Camel2 key={i} x={run(400 + i * 300, 0.8)} y={800} s={0.22} walk={1} ph={i} load="felt" rope={false} />)}</Betpaq></Camera>,
      <Camera key={2} z={[1.0, 1.05]} focus={[960, 640]}><Aul t="day" id="c73c" n={8} far={20} /></Camera>,
      <Camera key={3} z={[1.2, 1.25]} focus={[960, 640]}><Raise id="c73d" lift={1} cheer={0} /></Camera>][seg]; }},
  // 074 9-сабақ: Шу алқабы, ауылдар өсіп жатыр
  {s: '074', r: () => <Camera z={[1.0, 1.12]} focus={[960, 620]}><Aul t="day" id="c74" n={5 + Math.min(4, Math.floor(F() / 70))} far={14 + Math.min(20, Math.floor(F() / 15))} /></Camera>},
  // 075 10-сабақ: екі сурет қатар — ыдыраған ұлыс / ақ киіз
  {s: '075', r: () => <TwoPanels la="Бектер таласты — ел тарады" ra="Жол берді — ел өсті"
    left={<Sepia id="c75s"><Orda13 light={0.5}><Haidar x={960} y={772} s={0.8} pose="sitThrone" yaw={0} emo="worried" A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40, hand: 'relax'}} />
      <Folk i={751} kind="man" x={420} y={Y} s={SC} yaw={20} lookAt={1500} emo="angry" A={{sh: 80, el: 15, hand: 'point'}} /><Folk i={752} kind="man" x={1500} y={Y} s={SC} yaw={-20} lookAt={420} emo="angry" A={{sh: 60, el: 70, hand: 'fist'}} /></Orda13></Sepia>}
    right={<Raise id="c75r" lift={1} cheer={0} />} />},
  // 076 күн батуы; Ақжол мен анасы; балалар ойнап жүр
  {s: '076', r: () => <Camera z={[1.15, 1.2]} focus={[960, 680]}><Aul t="sunset" id="c76" n={4} far={10}>
    <Asyqs x={1350} y={1000} s={1} />
    <Qyz x={1250} y={Y - 30} s={SC * 0.9} pose="crouch" yaw={30} lookAt={1400} emo="laugh" />
    <Folk i={761} kind="boy" x={1500} y={Y - 30} s={SC * 0.9} pose="crouch" yaw={-30} lookAt={1300} emo="joy" />
    <Akzhol x={run(400, 0.4)} y={Y} s={SC} pose="walk" walkSp={0.07} yaw={30} lookAt={1300} emo="calm" />
    <Ana x={run(620, 0.4)} y={Y} s={SC} pose="walk" walkSp={0.07} yaw={30} lookAt={1300} emo="warm" />
  </Aul></Camera>},
  // 077 АҚЖОЛ анасына қарайды
  {s: '077', r: () => <Camera z={[1.8, 1.85]} focus={[960, 540]}><Aul t="sunset" id="c77" n={3} far={8}>
    <Akzhol x={830} y={Y} s={SC} yaw={30} lookAt={1100} emo={[[0, 'think'], [wf('077', 'жүрегім'), 'warm']]} A={{sh: [[0, 15], [wf('077', 'жүрегім'), 40]], el: [[0, 20], [wf('077', 'жүрегім'), 100]], ab: 20, hand: 'chest'}} />
    <Ana x={1100} y={Y} s={SC} yaw={-30} lookAt={830} emo="warm" />
  </Aul></Camera>},
  // 078 АНАСЫ жымияды
  {s: '078', r: () => <Camera z={[2.1, 2.15]} focus={[1100, 520]}><Aul t="sunset" id="c77" n={3} far={8}>
    <Ana x={1100} y={Y} s={SC} yaw={-30} lookAt={830} emo="warm" A={{sh: 75, el: 25, hand: 'open'}} />
  </Aul></Camera>},
  // 079 Керей Шу жағасында; ПІКІРГЕ ЖАЗ
  {s: '079', r: () => <><Camera z={[1.25, 1.35]} focus={[900, 620]}><Aul t="sunset" id="c79" n={6} far={16}>
    <Kerey x={880} y={Y} s={SC} yaw={-15} lookAt={300} emo="think" A={{sh: 15, el: 95, ab: 10, hand: 'relax'}} />
  </Aul></Camera>
    <KeyWord text="ЖАЙЫЛЫМ?" at={wf('079', 'жайылым')} dur={150} x={1450} y={220} size={56} stagger={0} />
    <KeyWord text="СЫРДАРИЯ?" at={wf('079', 'Сырдария')} dur={130} x={1450} y={330} size={56} stagger={0} />
    <KeyWord text="ЕСКІ КЕК?" at={wf('079', 'ескі')} dur={110} x={1450} y={440} size={56} stagger={0} /></>},
  // 080 ЖАЗЫЛ батырмасы + қоңырау; Шу алқабы
  {s: '080', r: () => <Camera z={[1.0, 1.08]} focus={[960, 600]}><Aul t="sunset" id="c80" n={7} far={20} /></Camera>},
  // 081 Төлеу ақ киіздің ортасында отыр
  {s: '081', r: () => <Camera z={[1.4, 1.45]} focus={[960, 720]}><FeltField id="c81" t="sunset" crowd={false}>
    <AqKiiz x={965} y={960} w={600} d={90} sag={10} />
    <Toleu x={965} y={950} s={0.95} pose="sitX" yaw={0} emo="proud" A={{sh: 40, el: 50, hand: 'fist'}} B={{sh: 40, el: 50, hand: 'fist'}} />
    <Qarabai x={560} y={Y} s={SC} yaw={30} lookAt={965} emo="laugh" />
    <Folk i={811} kind="man" x={1380} y={Y} s={SC} yaw={-30} lookAt={965} emo="smile" />
  </FeltField></Camera>},
  // 082 ТӨЛЕУ көкке ұшады; пішен маясына түседі
  {s: '082', r: () => { const t = wf('082', 'Жоғары'); const f = F() - t; const up = f < 0 ? 0 : f < 40 ? Math.sin((f / 40) * Math.PI) * 140 : f < 120 ? Math.sin(((f - 40) / 80) * Math.PI) * 420 : 0; const fall = f >= 120;
    return <Camera z={[1.15, 1.2]} focus={[960, 600]}><FeltField id="c81" t="sunset" crowd={false}>
      <HayStack x={1600} y={960} s={0.7} />
      <AqKiiz x={965} y={960} w={600} d={90} sag={10} />
      {!fall ? <Toleu x={965 + Math.max(0, f - 40) * 2.2 * (f > 40 ? 1 : 0)} y={950 - up} s={0.95} pose="sitX" yaw={0} emo={f > 60 ? 'scared' : 'joy'} A={{sh: f > 40 ? 160 : 40, el: 10, hand: 'open'}} B={{sh: f > 40 ? 160 : 40, el: 10, hand: 'open'}} />
        : <Toleu x={1600} y={900} s={0.9} pose="sitX" yaw={-20} emo="shock" A={{sh: 150, el: 20, hand: 'open'}} B={{sh: 140, el: 20, hand: 'open'}} />}
      <Qarabai x={560} y={Y} s={SC} yaw={30} lookAt={965} emo="laugh" A={{sh: 150, el: 15, hand: 'grip'}} B={{sh: 150, el: 15, hand: 'grip'}} />
      <Folk i={811} kind="man" x={1380} y={Y} s={SC} yaw={-30} lookAt={965} emo="laugh" A={{sh: 150, el: 15, hand: 'grip'}} B={{sh: 150, el: 15, hand: 'grip'}} />
    </FeltField></Camera>; }},
];
