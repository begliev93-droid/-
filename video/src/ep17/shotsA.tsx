// 0. Ілмек + 1. Бос тақ (1462) + 2. Хан кім? (1465) + 3. Ақ киіз (001–031)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {EsenTent, AqKiiz, Camel2, Dombra} from '../ep14/props14';
import {HMap, Stamp, Book} from '../ep14/sets14';
import {Folk} from '../ep14/kosh14';
import {Sepia} from '../ep15/sets15';
import {Aul} from '../ep16/sets16';
import {Council, FeltField, Rock, Tree17} from './sets17';
import {Kerey, Zhanibek, Akzhol, Ana, Zholbasshy, ToleuT, Qarabai, Zhanbai, Bekbolat, Asan, Shabarman, Ride, Y, SC} from './common17';

const run = (x0: number, v: number) => x0 + F() * v;
const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
// кеңес: Керей ортада отыр, екі жағында ақсақалдар; Жәнібек оң жақта
export const CouncilScene: React.FC<{id?: string; k?: Record<string, unknown>; zh?: Record<string, unknown>; qa?: Record<string, unknown>; ja?: Record<string, unknown>; extra?: React.ReactNode}> = ({id = 'c1', k = {}, zh = {}, qa = {}, ja = {}, extra}) => <Council id={id}>
  <Kerey x={960} y={880} s={1.0} pose="sitX" yaw={0} lookAt={960} emo="calm" A={{sh: 25, el: 60, hand: 'relax'}} B={{sh: 25, el: 60, hand: 'relax'}} {...k} />
  <Zhanibek x={1330} y={900} s={1.0} pose="sitX" yaw={-35} lookAt={960} emo="determined" {...zh} />
  <Qarabai x={520} y={Y} s={SC} pose="sitX" yaw={35} lookAt={960} emo="stern" {...qa} />
  <Zhanbai x={1500} y={Y + 10} s={SC} pose="sitX" yaw={-40} lookAt={960} emo="calm" {...ja} />
  {extra}
</Council>;
// ақ киіз көтеру: lift 0 — төртеуі еңкейіп бұрыштардан ұстайды (киіз жерде), 1 — бастарынан асыра көтерілген
const cl = (x: number) => Math.max(0, Math.min(1, x)); const sm = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };
const mixN = (a: number, b: number, t: number) => a + (b - a) * t;
// қолдың нүктесі — p2 Person геометриясымен бірдей есеп (hinge = белден еңкею)
const rd = (d: number) => d * Math.PI / 180;
type Hold = {x: number; y: number; s: number; h: number; bw: number; yaw: number};
const handPt = (H: Hold, hg: number, sh: number, el: number): [number, number] => {
  const S = H.s * H.h, dir = H.yaw >= 0 ? 1 : -1, bA = Math.abs(H.yaw), cB = Math.cos(rd(bA)), sB = Math.sin(rd(bA));
  const hipY = -224 + 212 * (1 - Math.cos(rd(hg * 0.5))), shY = hipY - 118, sw = 46 * H.bw, ab = 6;
  const one = (side: 'A' | 'B'): [number, number] => { const root: [number, number] = side === 'A' ? [-sw * 0.92 * cB + 4 * sB, shY + 10] : [sw * 0.92 * cB - 4 * sB, shY + 10]; const latX = side === 'A' ? -cB : cB;
    const dv = (a: number) => ({x: Math.sin(rd(a)) * Math.cos(rd(ab)) * sB + Math.sin(rd(ab)) * latX, y: Math.cos(rd(a)) * Math.cos(rd(ab))});
    const d1 = dv(sh), d2 = dv(sh + el); const lx = root[0] + d1.x * 84 + d2.x * 88, ly = root[1] + d1.y * 84 + d2.y * 88;
    const c = Math.cos(rd(hg)), sn = Math.sin(rd(hg)); const rx = lx * c - (ly - hipY) * sn, ry = hipY + lx * sn + (ly - hipY) * c;
    return [H.x + S * dir * rx, H.y + S * ry]; };
  const A = one('A'), B = one('B'); return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; };
const HB: Hold[] = [{x: 600, y: 880, s: 0.95, h: 1.02, bw: 0.9, yaw: 40}, {x: 1330, y: 880, s: 0.95, h: 0.99, bw: 0.9, yaw: -40}];
const HF: Hold[] = [{x: 500, y: 1065, s: 1.15, h: 1.06, bw: 1.08, yaw: 45}, {x: 1430, y: 1065, s: 1.15, h: 1.0, bw: 1, yaw: -45}];
// қозғалыс: grab 0→1 — еңкейіп бұрыштан ұстау; lift 0→1 — тіктеліп, бастан асыра көтеру
const HG = 44; const pose4 = (g: number, p: number) => { const hg = HG * sm(g) * (1 - sm(p / 0.3)); const wa = mixN(8, 16, sm(g)) + (p > 0 ? mixN(0, 160, sm(p)) : 0); return {hg, sh: wa + hg, el: mixN(14, 6, sm(g)) + 8 * p}; };
const qd = (a: number[], b: number[], m: number[]) => `Q ${2 * m[0] - (a[0] + b[0]) / 2} ${2 * m[1] - (a[1] + b[1]) / 2} ${b[0]} ${b[1]}`;
export const Felt4: React.FC<{bl: number[]; br: number[]; fl: number[]; fr: number[]; down: number}> = ({bl, br, fl, fr, down}) => {
  // down 1 = жерде жатыр (ортасы жерге тиеді), 0 = керілген
  const gB = 905, gF = 1000; const mB = [(bl[0] + br[0]) / 2, mixN((bl[1] + br[1]) / 2 + 22, gB, down)], mF = [(fl[0] + fr[0]) / 2, mixN((fl[1] + fr[1]) / 2 + 30, gF, down)];
  const mL = [(bl[0] + fl[0]) / 2 - 8, (bl[1] + fl[1]) / 2 + mixN(14, 34, down)], mR = [(br[0] + fr[0]) / 2 + 8, (br[1] + fr[1]) / 2 + mixN(14, 34, down)];
  const edge = `M ${bl[0]} ${bl[1]} ${qd(bl, br, mB)} ${qd(br, fr, mR)} ${qd(fr, fl, mF)} ${qd(fl, bl, mL)} Z`;
  const off = (q: number[], d: number) => [q[0], q[1] + d]; const mF2 = off(mF, 18);
  return <g>
    <path d={edge} fill="#FBF7EE" stroke="#8A7A5A" strokeWidth={4} />
    <path d={`M ${fl[0]} ${fl[1]} ${qd(fl, fr, mF)} L ${fr[0] - 2} ${fr[1] + 18} ${qd(off(fr, 18), off(fl, 18), mF2)} Z`} fill="#E8E0CC" stroke="#8A7A5A" strokeWidth={3} />
    <path d={`M ${fl[0] + 14} ${fl[1] + 9} ${qd([fl[0] + 14, fl[1] + 9], [fr[0] - 14, fr[1] + 9], off(mF, 9))}`} stroke="#B82A2A" strokeWidth={7} fill="none" />
  </g>; };
export const Raise: React.FC<{lift?: number; grab?: number; id?: string; kerey?: Record<string, unknown>; cheer?: number; holders?: boolean; center?: typeof Zhanbai; four?: (typeof Zhanbai)[]}> = ({lift = 0, grab = 1, id = 'rz', kerey = {}, cheer = 9999, holders = true, center = Kerey, four = [Zhanbai, Bekbolat, Qarabai, Akzhol]}) => {
  const p = cl(lift), g = p > 0 ? 1 : cl(grab); const P = pose4(g, p), P0 = pose4(1, 0);
  const at = (H: Hold) => handPt(H, P.hg, P.sh, P.el); const rest = (H: Hold) => handPt(H, P0.hg, P0.sh, P0.el);
  // жерде жатқан бұрыштар → қолға ілінген бұрыштар (grab 0.75→1)
  const gk = sm((g - 0.75) / 0.25); const gnd = (H: Hold, i: number) => { const r = rest(H); return [r[0] + (i % 2 ? 25 : -25), i < 2 ? 900 : 1012]; };
  const [bl, br, fl, fr] = [...HB, ...HF].map((H, i) => { const a = at(H), z = gnd(H, i); return [mixN(z[0], a[0], gk), mixN(z[1], a[1], gk)]; });
  const down = 1 - sm(p / 0.25); const cy = mixN(952, ((bl[1] + br[1]) / 2 + 22 + (fl[1] + fr[1]) / 2 + 30) / 2, 1 - down);
  const arm = {sh: P.sh, el: P.el, hand: 'grip' as const}; const up = p > 0.5;
  const who = (C: typeof Zhanbai, H: Hold, k: string, look: number) => <C key={k} x={H.x} y={H.y} s={H.s} yaw={H.yaw} hinge={P.hg} lookAt={up ? 965 : look} pitch={P.hg / 160 - (up ? 0.12 : 0)} emo={up ? 'joy' : 'determined'} A={arm} B={arm} />;
  return <FeltField id={id} cheer={cheer}>
    {holders && <>{who(four[0], HB[0], 'zb', 1100)}{who(four[1], HB[1], 'bb', 820)}</>}
    <Felt4 bl={bl} br={br} fl={fl} fr={fr} down={down} />
    {React.createElement(center, {x: 965, y: cy + 6, s: 0.8, pose: 'sitX', yaw: 0, lookAt: 960, emo: 'moved', A: {sh: 40, el: 120, ab: 20, hand: 'chest'}, B: {sh: 30, el: 50, hand: 'relax'}, ...kerey})}
    {holders && <>{who(four[2], HF[0], 'qb', 1100)}{who(four[3], HF[1], 'aj', 820)}</>}
  </FeltField>; };

export const shotsA: ShotDef[] = [
  // 001 Шу алқабы; жерде ақ киіз жатыр; камера баяу жақындайды
  {s: '001', r: () => <Camera z={[1.0, 1.25]} focus={[960, 760]}><Aul t="dawn" id="a1" n={6} far={12}>
    <AqKiiz x={960} y={900} w={560} d={80} sag={10} />
    {[0, 1].map((i) => <Horse key={i} x={300 + i * 1300} y={930} s={0.3} facing={i ? -1 : 1} head={70} coat={['#6A4428', '#2A1E18'][i]} saddle="none" bridle={false} reins="none" name={'h1' + i} tailSwish={1} />)}
  </Aul></Camera>},
  // 002 КАРТА: батыста Әбілқайыр ұлысы, шығыста Моғолстан, ортада Шу
  {s: '002', r: () => <><HMap hi={['dk', 'mog', 'chu']} pins={['chu']} zoom={[1000, 520, 1.05 + Math.min(1, F() / 240) * 0.15]} arrows={F() > 30 ? [[520, 300, 900, 520, '#B82A2A']] : []} />
    <KeyWord text="ЖАУ" at={wf('002', 'Батыста')} dur={70} x={560} y={250} size={64} stagger={0} c="#FFD0C0" /><KeyWord text="ӘЛСІРЕГЕН ОДАҚТАС" at={wf('002', 'шығыстағы')} dur={80} x={1500} y={330} size={50} stagger={0} /></>},
  // 003 Керей Шу жағасында тұр, артында жүздеген киіз үй; «5 мәселе»
  {s: '003', r: () => <><Camera z={[1.25, 1.4]} focus={[900, 600]}><Aul t="day" id="a3" n={7} far={16}>
    <Kerey x={880} y={Y} s={SC} yaw={-20} lookAt={400} emo="think" A={{sh: 10, el: 25, hand: 'relax'}} B={{sh: 15, el: 95, ab: 10, hand: 'relax'}} />
  </Aul></Camera><KeyWord text="5 МӘСЕЛЕ" at={wf('003', 'бес')} dur={90} x={1450} y={220} stagger={0} /></>},
  // 004 ТӨЛЕУ үлкен тастың үстіне шығып, хан сияқты отырады
  {s: '004', r: () => <Camera z={[1.45, 1.5]} focus={[900, 640]}><Aul t="day" id="a4" n={3} far={8}>
    <Rock x={900} y={980} s={0.9} />
    <ToleuT x={900} y={860} s={1.0} pose="sitX" yaw={10} lookAt={1300} emo={[[0, 'joy'], [wf('004', 'бұйрық'), 'proud']]} A={{sh: [[0, 30], [wf('004', 'бұйрық'), 95]], el: [[0, 40], [wf('004', 'бұйрық'), 10]], hand: 'point'}} B={{sh: 30, el: 60, hand: 'fist'}} />
    <Zholbasshy x={1400} y={Y} s={SC} yaw={-30} lookAt={900} emo="smile" A={{sh: 20, el: 15, hand: 'grip'}} item={<Staff />} />
  </Aul></Camera>},
  // 005 ЖОЛБАСШЫ Төлеуді тастан түсіреді
  {s: '005', r: () => { const k = Math.min(1, F() / 50); return <Camera z={[1.6, 1.6]} focus={[1050, 600]}><Aul t="day" id="a4" n={3} far={8}>
    <Rock x={900} y={980} s={0.9} />
    <ToleuT x={900 + k * 260} y={860 + k * 150} s={1.0} pose={k < 1 ? 'sitX' : 'stand'} yaw={20} lookAt={1250} emo="surprised" />
    <Zholbasshy x={1300} y={Y} s={SC} yaw={-30} lookAt={1000} emo="warm" A={{sh: 75, el: 20, hand: 'open'}} B={{sh: 70, el: 25, hand: 'open'}} />
  </Aul></Camera>; }},
  // 006 Керей мен Жәнібек атпен алқапты аралайды
  {s: '006', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Aul t="day" id="a6" n={5} far={12}>
    <Ride who={Kerey} x={run(300, 1.1)} y={900} s={0.42} walk={1} name="r6a" />
    <Ride who={Zhanibek} x={run(60, 1.1)} y={930} s={0.44} walk={1} name="r6b" horse={{coat: '#2A1E18'}} />
  </Aul></Camera>},
  // 007 [1462] сепия: Есен-Бұғаның бос тағы, көк ту түсіріледі
  {s: '007', r: () => <><Sepia id="sp7"><Camera z={[1.05, 1.15]} focus={[960, 600]}><EsenTent>
    <Folk i={71} kind="oldman" x={1250} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={960} emo="sad" />
    <Folk i={72} kind="woman" x={700} y={Y} s={SC} yaw={30} lookAt={960} emo="sad" A={{sh: 30, el: 115, hand: 'chest'}} />
  </EsenTent></Camera></Sepia><NameTag name="ЕСЕН-БҰҒА ХАН" role="Моғолстан ханы, қайтыс болды" at={wf('007', 'Есен')} dur={110} c="#E2B83A" /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>},
  // 008 [1462] сепия: моғол бектері дауласып тұр
  {s: '008', r: () => <Sepia id="sp8"><Camera z={[1.3, 1.35]} focus={[960, 560]}><EsenTent>
    <Shabarman x={700} y={Y} s={SC} yaw={30} lookAt={1200} emo="angry" A={{sh: 85, el: 15, hand: 'point'}} />
    <Folk i={81} kind="man" x={1220} y={Y} s={SC} yaw={-30} lookAt={700} emo="angry" A={{sh: 70, el: 40, hand: 'fist'}} />
    <Folk i={82} kind="oldman" x={960} y={Y + 20} s={SC * 0.95} yaw={0} emo="worried" A={{sh: 40, el: 60, hand: 'open'}} B={{sh: 40, el: 60, hand: 'open'}} />
  </EsenTent></Camera></Sepia>},
  // 009 ҚАРАБАЙ: «Ешкімге!» — жұдырығын түйеді
  {s: '009', r: () => <Camera z={[1.8, 1.85]} focus={[580, 780]}><CouncilScene id="c9" qa={{emo: 'angry', yaw: 30, A: {sh: [[0, 30], [8, 80]], el: [[0, 50], [8, 100]], hand: 'fist'}}} /></Camera>},
  // 010 ЖАНБАЙ алақанын көтереді
  {s: '010', r: () => <Camera z={[1.8, 1.85]} focus={[1460, 790]}><CouncilScene id="c9" ja={{emo: 'think', yaw: -40, lookAt: 500, A: {sh: 60, el: 70, hand: 'open'}}} /></Camera>},
  // 011 КЕРЕЙ ортада сабырмен отыр
  {s: '011', r: () => <><Camera z={[1.4, 1.5]} focus={[960, 720]}><CouncilScene id="c9" k={{emo: 'calm', A: {sh: [[0, 25], [wf('011', 'Үй иесі'), 55]], el: [[0, 60], [wf('011', 'Үй иесі'), 40]], hand: 'palmUp'}}} qa={{lookAt: 960}} /></Camera><NameTag name="КЕРЕЙ" role="сұлтан" at={6} dur={80} c="#2E6AB0" /></>},
  // 012 КЕРЕЙ алақанын ашып, кеңеске қарайды
  {s: '012', r: () => <Camera z={[1.9, 1.95]} focus={[960, 690]}><CouncilScene id="c9" k={{emo: 'determined', yaw: [[0, -15], [wf('012', 'ертең'), 15]], A: {sh: 60, el: 35, hand: 'palmUp'}, B: {sh: 55, el: 35, hand: 'palmUp'}}} /></Camera>},
  // 013 1-сабақ: Керей мен Жанбай (жоғарыда — плашка)
  {s: '013', r: () => <Camera z={[1.3, 1.35]} focus={[1150, 700]}><CouncilScene id="c9" k={{yaw: -30, lookAt: 1500, emo: 'warm'}} ja={{emo: 'warm', lookAt: 960, pitch: 0.12}} /></Camera>},
  // 014 [1465] алқапта ауыл көбейген, түтін көп
  {s: '014', r: () => <Camera z={[1.0, 1.1]} focus={[960, 620]}><Aul t="day" id="a14" n={8} far={26}>
    {[0, 1, 2].map((i) => <Camel2 key={i} x={run(-200 + i * 220, 0.9)} y={790 + i * 6} s={0.18} walk={1} ph={i} load={(['yurt', 'felt', 'chest'] as const)[i]} rope={false} />)}
  </Aul></Camera>},
  // 015 ШЕЖІРЕ
  {s: '015', r: () => <><Tree17 k={Math.min(1, F() / 200)} /><Stamp kind="дерек" src="тарихшылардың еңбектері" /></>},
  // 016 ҚАРАБАЙ Жәнібекті нұсқайды
  {s: '016', r: () => <Camera z={[1.4, 1.45]} focus={[900, 600]}><CouncilScene id="c16" qa={{emo: 'joy', yaw: 30, lookAt: 1330, A: {sh: 85, el: 10, hand: 'point'}}} zh={{emo: 'surprised'}} /></Camera>},
  // 017 ЖАНБАЙ Керейді нұсқайды; жұрт екіге бөлінеді
  {s: '017', r: () => <Camera z={[1.4, 1.45]} focus={[1150, 600]}><CouncilScene id="c16" ja={{emo: 'stern', yaw: -40, lookAt: 960, A: {sh: 85, el: 10, hand: 'point'}}} qa={{emo: 'angry', lookAt: 1500}} /></Camera>},
  // 018 екі топ қарсы тұр; ортасында бос орын
  {s: '018', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Council id="c18">
    {[0, 1, 2].map((i) => <Folk key={'l' + i} i={180 + i} kind="man" x={260 + i * 150} y={Y - i * 14} s={SC * (1 - i * 0.05)} yaw={40} lookAt={1600} emo="angry" A={i === 0 ? {sh: 60, el: 60, hand: 'fist'} : undefined} />)}
    {[0, 1, 2].map((i) => <Folk key={'r' + i} i={190 + i} kind="man" x={1660 - i * 150} y={Y - i * 14} s={SC * (1 - i * 0.05)} yaw={-40} lookAt={300} emo="angry" A={i === 0 ? {sh: 60, el: 60, hand: 'fist'} : undefined} />)}
    <Kerey x={860} y={880} s={0.95} pose="sitX" yaw={10} lookAt={1100} emo="worried" />
    <Zhanibek x={1090} y={890} s={0.95} pose="sitX" yaw={-10} lookAt={860} emo="worried" />
  </Council></Camera>},
  // 019 ЖӘНІБЕК орнынан тұрып, Керейге қолын созады
  {s: '019', r: () => { const st = wf('019', 'Тоқта'); return <><Camera z={[1.6, 1.65]} focus={[1150, 560]}><Council id="c18">
    <Kerey x={860} y={880} s={0.95} pose="sitX" yaw={15} lookAt={1200} emo={[[0, 'worried'], [wf('019', 'Хан'), 'moved']]} />
    <Zhanibek x={1200} y={Y} s={SC} yaw={-30} lookAt={860} emo={[[0, 'determined'], [wf('019', 'Мен ағам'), 'warm']]} A={{sh: [[st, 140], [wf('019', 'Мен ағам'), 70]], el: [[st, 10], [wf('019', 'Мен ағам'), 20]], hand: 'open'}} B={{sh: [[0, 20], [wf('019', 'қылышым'), 45]], el: [[0, 30], [wf('019', 'қылышым'), 115]], ab: 15, hand: 'chest'}} />
  </Council></Camera><NameTag name="ЖӘНІБЕК" role="сұлтан" at={10} dur={80} c="#B82A2A" align="right" /></>; }},
  // 020 КЕРЕЙ Жәнібектің иығына қолын қояды
  {s: '020', r: () => <Camera z={[1.8, 1.85]} focus={[1020, 530]}><Council id="c18">
    <Kerey x={930} y={Y} s={SC} yaw={30} lookAt={1200} emo="warm" A={{sh: 72, el: 4, hand: 'open'}} />
    <Zhanibek x={1150} y={Y} s={SC} yaw={-30} lookAt={900} emo="joy" />
  </Council></Camera>},
  // 021 Керей мен Жәнібек қатар; ДЕРЕК
  {s: '021', r: () => <><Camera z={[1.25, 1.3]} focus={[960, 600]}><Aul t="day" id="a21" n={5} far={14}>
    <Kerey x={820} y={Y} s={SC} yaw={20} lookAt={1300} emo="calm" /><Zhanibek x={1100} y={Y} s={SC} yaw={20} lookAt={1300} emo="determined" />
  </Aul></Camera><KeyWord text="АЛҒАШҚЫ ХАН" at={wf('021', 'алғашқы')} dur={80} x={500} y={200} size={64} stagger={0} /><KeyWord text="ТЕҢ БИЛЕУШІ" at={wf('021', 'тең')} dur={80} x={1420} y={200} size={64} stagger={0} /><Stamp kind="дерек" src="тарихшылардың пікірі" /></>},
  // 022 2-сабақ: Керей мен Жәнібек бір шаңырақтың астында
  {s: '022', r: () => <Camera z={[1.4, 1.45]} focus={[960, 700]}><Council id="c22">
    <Kerey x={820} y={900} s={1.0} pose="sitX" yaw={25} lookAt={1100} emo="warm" A={{sh: 40, el: 70, hand: 'palmUp'}} />
    <Zhanibek x={1100} y={900} s={1.0} pose="sitX" yaw={-25} lookAt={820} emo="warm" />
  </Council></Camera>},
  // 023 ақ киіз жайылады; бүкіл ел; «дәстүр бойынша»
  {s: '023', r: () => { const k = Math.min(1, F() / 60); return <><Camera z={[1.05, 1.15]} focus={[960, 700]}><FeltField id="f23">
    <g transform={`translate(965,900) scale(${0.3 + 0.7 * k},1) translate(-965,-900)`}><AqKiiz x={965} y={900} w={600} d={90} sag={8} /></g>
    <Folk i={231} kind="woman" x={600} y={Y} s={SC} yaw={30} lookAt={965} emo="joy" /><Folk i={232} kind="oldman" x={1340} y={Y} s={SC} yaw={-30} lookAt={965} emo="warm" A={{sh: 20, el: 15, hand: 'grip'}} />
  </FeltField></Camera><KeyWord text="ДӘСТҮР БОЙЫНША" at={wf('023', 'дәстүр бойынша')} dur={100} y={190} stagger={0} /><Stamp kind="дерек" src="этнографиялық деректер" /></>; }},
  // 024 төрт адам бұрыштарды ұстайды; есімдер
  {s: '024', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 760]}><Raise id="r24" grab={(F() - 6) / 45} /></Camera>
    <NameTag name="ЖАНБАЙ" role="ақсақал" at={wf('024', 'Жанбай')} dur={70} x={90} y={300} c="#6A8A4A" />
    <NameTag name="ҚАРАБАЙ" role="батыр" at={wf('024', 'Қарабай')} dur={70} x={90} y={860} c="#B85A2A" />
    <NameTag name="БЕКБОЛАТ" role="жаңа келген" at={wf('024', 'Бекболат')} dur={70} x={90} y={300} c="#4A6A8A" align="right" />
    <NameTag name="АҚЖОЛ" role="жастардан" at={wf('024', 'Ақжол')} dur={70} x={90} y={860} c="#E8A13A" align="right" /></>},
  // 025 ҚАРАБАЙ: «Бір, екі, үш!» — Керей көкке көтеріледі
  {s: '025', r: () => { const t = wf('025', 'үш'); const k = Math.max(0, Math.min(1, (F() - t) / 30)); const l = 0.12 * k * k * (3 - 2 * k); return <Camera z={[1.15, 1.2]} focus={[960, 700]}><Raise id="r24" lift={l} cheer={t} /></Camera>; }},
  // 026 КЕРЕЙ киіз үстінде, халыққа қарап
  {s: '026', r: () => <Camera z={[1.7, 1.75]} focus={[965, 430]}><Raise id="r24" lift={1} cheer={0} kerey={{emo: [[0, 'moved'], [wf('026', 'Бірақ'), 'determined']], A: {sh: [[0, 40], [wf('026', 'Бірақ'), 60]], el: [[0, 120], [wf('026', 'Бірақ'), 40]], ab: 20, hand: 'palmUp'}}} /></Camera>},
  // 027 КЕРЕЙ киізден түсіп, бір қарияның қолын алады
  {s: '027', r: () => <Camera z={[1.6, 1.65]} focus={[960, 560]}><FeltField id="f27" cheer={0}>
    <AqKiiz x={600} y={960} w={500} d={80} sag={8} />
    <Kerey x={880} y={Y} s={SC} yaw={30} lookAt={1200} pitch={0.08} emo="warm" A={{sh: 70, el: 20, hand: 'open'}} />
    <Folk i={271} kind="oldman" x={1160} y={Y} s={SC} yaw={-30} lookAt={880} emo="moved" A={{sh: 65, el: 25, hand: 'open'}} B={{sh: 20, el: 15, hand: 'grip'}} itemB={<path d="M 0 -20 L 0 150" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" />} />
  </FeltField></Camera>},
  // 028 3-сабақ: Керей қариямен (кеңірек)
  {s: '028', r: () => <Camera z={[1.25, 1.3]} focus={[1000, 700]}><FeltField id="f27" cheer={0}>
    <AqKiiz x={600} y={960} w={500} d={80} sag={8} />
    <Kerey x={880} y={Y} s={SC} yaw={30} lookAt={1200} emo="warm" A={{sh: 70, el: 20, hand: 'open'}} />
    <Folk i={271} kind="oldman" x={1160} y={Y} s={SC} yaw={-30} lookAt={880} emo="joy" A={{sh: 65, el: 25, hand: 'open'}} />
  </FeltField></Camera>},
  // 029 АСАН ҚАЙҒЫ (АҢЫЗ) — түйесінің қасында
  {s: '029', r: () => <><Camera z={[1.5, 1.55]} focus={[1000, 560]}><Aul t="sunset" id="a29" n={3} far={8}>
    <Camel2 x={1350} y={940} s={0.34} c="#E8DCC0" load="none" rope={false} head={10} />
    <Asan x={1000} y={Y} s={SC} yaw={-25} lookAt={600} emo="calm" A={{sh: 60, el: 30, hand: 'point'}} B={{sh: 25, el: 70, hand: 'hold'}} itemB={<g transform="rotate(150)"><Dombra s={0.6} /></g>} />
    <Kerey x={560} y={Y} s={SC} yaw={30} lookAt={1000} emo="calm" A={{sh: 35, el: 115, ab: 20, hand: 'chest'}} />
  </Aul></Camera><NameTag name="АСАН ҚАЙҒЫ" role="аңыз бойынша — ақылшы" at={6} dur={100} c="#C07A1A" align="right" /><Stamp kind="аңыз" /></>},
  // 030 Асан қайғы алысқа кетеді
  {s: '030', r: () => <><Camera z={[1.05, 1.1]} focus={[960, 640]}><Aul t="sunset" id="a29" n={3} far={8}>
    <Camel2 x={run(1300, 0.9)} y={860} s={0.22} c="#E8DCC0" walk={1} load="none" rope={false} />
    <Asan x={run(1180, 0.9)} y={880} s={0.6} pose="walk" walkSp={0.08} yaw={50} emo="calm" />
  </Aul></Camera><Stamp kind="аңыз" src="халық аңызы" /></>},
  // 031 [1465–1466] «Тарих-и Рашиди»
  {s: '031', r: () => <><Book s={0.9 + Math.min(1, F() / 200) * 0.06} /><KeyWord text="870 һ. ≈ 1465–1466" at={wf('031', 'сегіз жүз')} dur={150} y={950} size={70} stagger={0} /><Stamp kind="дерек" src="М. Х. Дулати" /></>},
];
