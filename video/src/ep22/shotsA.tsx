// 0. Ілмек + 1. Ақ киіз (1580) + 2. Кек пе, жоспар ма?: 001–021, E01–E04. Камера-микс: 3D айналу / 2D жақындау-алыстау / төбеден.
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {F, D, wf} from './h';
import {Shigai, Tauekel, Esim, Erbol, Zhomart58, Ulzhan73, Bi, Guard, Warrior, Elder, Folk,
  cam, P3d, R3d, Y3d, T3d, Any3d, Hearth3d, aul3, herd3, sm, Light20, scatter, Sc, Camera, NameTag, KeyWord, look, fidget, guards3, folk3, troops3, elders3,
  army3, YurtIn20, Jailau, Map20, Raise, Staff, Dagger, Tu20, Yurt20, Banner} from './common22';

const kk = () => F() / D();
// Шығайдың таяғы — қолында (hold)
export const STAFF = {B: {sh: 6, el: 4, hand: 'hold' as const}, itemB: <g transform="translate(0,-90)"><Staff r={0} /></g>, lean: 7};
// шежіре ағашы: Жәнібек → Жәдік → Шығай
const Tree: React.FC<{k: number}> = ({k}) => { const N: [string, number, number][] = [['ЖӘНІБЕК ХАН', 0, 0], ['ЖӘДІК СҰЛТАН', 0, 150], ['ШЫҒАЙ', 0, 300]];
  return <g transform="translate(1420,330)"><rect x={-260} y={-80} width={520} height={480} rx={24} fill="#EADBB6" stroke="#6A4A2A" strokeWidth={5} opacity={0.95} />
    {N.map(([t, x, y], i) => { const o = sm(k * 4 - i * 0.8); return <g key={i} opacity={o}>{i > 0 && <path d={`M 0 ${y - 110} L 0 ${y - 40}`} stroke="#6A4A2A" strokeWidth={6} />}
      <rect x={-200} y={y - 40} width={400} height={74} rx={37} fill={i === 2 ? '#8A1E24' : '#F6EED8'} stroke="#6A4A2A" strokeWidth={4} /><text x={0} y={y + 10} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={36} fill={i === 2 ? '#FFF4DC' : '#3A2414'}>{t}</text></g>; })}</g>; };
// карта-орам (дастарқан үстінде)
export const MapScroll: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -260 -20 L 260 -20 L 300 40 L -300 40 Z" fill="#E8D6A8" stroke="#6A4A2A" strokeWidth={4} />
  <path d="M -220 20 Q -60 -10 40 14 Q 140 30 250 0" stroke="#4E86A4" strokeWidth={6} fill="none" /><circle cx={-80} cy={0} r={9} fill="#8A1E1A" /><circle cx={120} cy={22} r={9} fill="#3A2A1A" /><path d="M -60 -6 L 100 14" stroke="#8A1E1A" strokeWidth={3} strokeDasharray="10 6" />
  <ellipse cx={-300} cy={10} rx={16} ry={34} fill="#D8C494" stroke="#6A4A2A" strokeWidth={3} /><ellipse cx={300} cy={10} rx={16} ry={34} fill="#D8C494" stroke="#6A4A2A" strokeWidth={3} /></g>;
// орда іші: Шығай тақта, екі жағында күзет, ақсақалдар
const OrdaIn: React.FC<{children?: React.ReactNode; id: string; shigai?: Record<string, unknown>}> = ({children, id, shigai = {}}) => <YurtIn20 id={id} orda chest={false}>
  {[250, 1670].map((x, i) => <Guard key={i} i={i + 1} x={x} y={1000} s={1.08} yaw={i ? -30 : 30} head={look(i + 3, 0, 12)} emo="stern" />)}
  <Shigai x={960} y={840} s={0.92} pose="sitThrone" yaw={0} emo="calm" {...STAFF} lean={4} {...shigai} />{children}</YurtIn20>;
// жиын: орда, тулар, ақсақалдар, күзет, халық (3D)
const gathering = (f: number): React.ComponentProps<typeof Sc>['objs'] => [...scatter(260, 3000, 5), Y3d(0, 1500, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 2800, 9, 1900, 5, {smoke: true}),
  T3d(-450, 1000, 1.3), T3d(450, 1000, 1.3, '#B8302A'), ...guards3(-330, 1150, 2, 660, 180, 1), ...elders3(0, 500, 6, 230, 2), ...folk3(-1100, 900, 9, 500, 3, 120), ...folk3(1100, 900, 9, 500, 4, 240), ...troops3(0, 2000, 8, 900, 5, 180), ...herd3(-2200, 2400, 6, 400, 8)];

export const shotsA: ShotDef[] = [
  // 001 ІРІ ПЛАН (2D): кешкі дала, қарт қол таяққа сүйенеді; камера баяу жақындайды, қол дірілдейді, сақал желмен
  {s: '001', r: () => { const k = kk(); return <><Camera z={[1.55, 1.95]} focus={[1080, 700]} focus2={[1040, 640]}><Jailau t="dusk" id="j1" camp="aul" mount="alatau" rays={0.5}>
    <Shigai x={1060} y={1020} s={1.15} yaw={-25} emo="tired" {...STAFF} head={look(1, -6, 8)} pitch={[[0, 0.1], [90, 0.02], [200, 0.08]]} /></Jailau></Camera><Light20 id="l1" t="dusk" sun={[1500, 520]} vig={0.55} /></>; } },
  // 002 3D: Шығай киіз үйден баяу шығып, бірнеше қадам жүреді; есікте күзет; камера жанынан айналады
  {s: '002', r: () => { const k = kk(); const c = cam(k, {ang: [35, -10], dist: [1250, 950], h: [260, 220], cz: 500}); const z = 900 - 380 * sm(k * 1.2);
    return <><Sc id="s2" t="dusk" mount="snow" sun={[1450, 470]} rays={0.6} c={c} objs={[...scatter(240, 2600, 2), Y3d(0, 1150, 2.2, {orda: true, smoke: true, flag: '#8A1E24'}), ...guards3(-260, 1000, 2, 520, 180, 2), ...aul3(0, 2600, 7, 1700, 2, {smoke: true}),
      P3d(Shigai, 40, z, 180, {pose: k < 0.75 ? 'walk' : 'stand', walkSp: 0.09, emo: 'calm', ...STAFF, head: look(2, 0, 10)}), ...herd3(1500, 2000, 5, 400, 3)]} />
      <NameTag name="ШЫҒАЙ СҰЛТАН" role="Жәдік сұлтанның ұлы, ≈80 жаста" at={wf('002', 'Шығай') - 10} /></>; } },
  // 003 3D төменнен: Тәуекел атта; артында әскер жүріп келеді (тоқтап тұрмайды)
  {s: '003', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 25], dist: [1700, 1400], h: [160, 200], cz: 0}); return <><Sc id="s3" t="gold" mount="snow" c={c} objs={[...scatter(220, 2600, 3),
    R3d(Tauekel, 0, 60 - k * 120, 170, 'walk', {coat: '#221A16', blaze: 'star', socks: 2, tack: {blanket: '#24402E', orn: '#C8CCD2'}}, {emo: 'determined', head: look(3, 0, 12)}, 1, 'tau'),
    T3d(-420, 400, 1.4, '#2A7AB8', 700), ...army3({X: 0, Z: 2600, rows: 4, cols: 12, dx: 300, dz: 420, hd: 170, gait: 1, vz: -3, f: F(), flagEvery: 20, seed: 4}), ...army3({X: 0, Z: 4300, rows: 4, cols: 16, dx: 300, dz: 420, hd: 170, gait: 1, vz: -3, f: F(), flagEvery: 20, seed: 5})]} />
    <NameTag name="ТӘУЕКЕЛ СҰЛТАН" role="Шығайдың ұлы, әскер басы" at={wf('003', 'Тәуекел') - 6} align="right" /></>; } },
  // 004 3D: Ербол желдіртіп келіп, атын тоқтатады; Жомарт қарсы алады; камера жақындайды
  {s: '004', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 8], dist: [1500, 900], h: [300, 230], cz: 300}); const arrive = sm(k * 1.6); const Z = 1700 - 1450 * arrive;
    return <><Sc id="s4" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 4), ...aul3(0, 2300, 6, 1500, 4, {smoke: true}), ...folk3(900, 1100, 5, 300, 6, 220),
      R3d(Erbol, -150, Z, 180, arrive < 0.98 ? 'trot' : 'stand', {coat: '#A0522D', blaze: 'blaze', tack: {blanket: '#8A3A1A', orn: '#E2B84A'}}, {emo: arrive < 0.98 ? 'determined' : 'worried', A: arrive >= 0.98 ? {sh: 60, el: 30, hand: 'open'} : undefined}, 0.95, 'erb'),
      P3d(Zhomart58, 280, 150, 200, {emo: 'calm', head: look(4, -10, 10), A: {sh: fidget(4)}})]} /><NameTag name="ЕРБОЛ" role="Жомарттың ұлы, 24 жаста" at={wf('004', 'Әке') + 6} /></>; } },
  // E01 2D орта план: Ербол «Апырай!» — қолын басына апарады
  {s: 'E01', r: () => <><Camera z={[1.35, 1.5]} focus={[900, 560]}><Jailau t="gold" id="je1" camp="aul"><Erbol x={900} y={1030} s={1.2} yaw={20} emo="shock" A={{sh: [[0, 20], [8, 150]], el: [[0, 30], [8, 150]], hand: 'open'}} B={{sh: [[0, 10], [10, 140]], el: [[0, 30], [10, 140]], hand: 'open'}} /></Jailau></Camera><Light20 id="le1" t="gold" sun={[1500, 260]} vig={0.4} /></> },
  // 005 3D: Жомарт белінде қанжар; камера арқасынан ауылға қарап, бетіне қарай айналады
  {s: '005', r: () => { const k = kk(); const c = cam(k, {ang: [160, 215], dist: [700, 640], h: 300, cx: 0, cz: 0}); return <><Sc id="s5" t="gold" mount="blue" c={c} objs={[...scatter(240, 2600, 5), ...aul3(0, -1500, 8, 1500, 9, {smoke: true}), ...folk3(0, -900, 7, 500, 9, 0),
    P3d(Zhomart58, 0, 0, 0, {emo: 'calm', A: {sh: 20, el: 70, hand: 'grip'}, head: look(5, 0, 14)}), P3d(Erbol, 260, 120, 340, {emo: 'worried', head: look(6, -10, 10)})]} />
    <NameTag name="ЖОМАРТ" role="ауыл басы, 56 жаста" at={wf('005', 'Қорықпа')} /></>; } },
  // 006 2D: Ұлжан немерелерін құшақтайды; камера жақындайды, балалар жабысады
  {s: '006', r: () => { const k = kk(); return <><Camera z={[1.1, 1.35]} focus={[860, 620]}><Jailau t="gold" id="j6" camp="aul">
    <Folk i={61} kind="boy" x={760} y={1010} s={1.0} yaw={30} emo="worried" head={look(61, 10, 12)} /><Folk i={62} kind="girl" x={1060} y={1015} s={0.95} yaw={-40} emo="scared" head={look(62, -10, 12)} />
    <Ulzhan73 x={900} y={1000} s={1.1} yaw={10} emo="worried" A={{sh: 50, el: 60, hand: 'open'}} B={{sh: 50, el: 60, hand: 'open'}} />
    <Zhomart58 x={1500} y={1020} s={1.1} yaw={-35} emo="calm" A={{sh: fidget(7)}} /></Jailau></Camera><Light20 id="l6" t="gold" sun={[1500, 260]} vig={0.45} />
    <NameTag name="ҰЛЖАН" role="Жомарттың анасы, 70-тен асқан" at={8} /></>; } },
  // 007 2D: Жомарт анасының қолын ұстайды; камера алыстайды — айналада жиналған жұрт көрінеді
  {s: '007', r: () => { const k = kk(); return <><Camera z={[1.45, 1.1]} focus={[960, 640]}><Jailau t="gold" id="j7" camp="aul">
    {[260, 420, 1500, 1680].map((x, i) => <Folk key={i} i={70 + i} kind={(['man', 'woman', 'oldman', 'woman'] as const)[i]} x={x} y={900} s={0.75} yaw={i < 2 ? 30 : -30} head={look(70 + i, 0, 16)} A={{sh: fidget(70 + i)}} />)}
    <Ulzhan73 x={860} y={1010} s={1.1} yaw={25} emo="sad" A={{sh: 60, el: 20, hand: 'palmUp'}} /><Zhomart58 x={1080} y={1020} s={1.12} yaw={-30} emo="warm" A={{sh: 62, el: 18, hand: 'hold'}} /></Jailau></Camera><Light20 id="l7" t="gold" sun={[1500, 260]} vig={0.4} /></>; } },
  // 008 3D КРАН: биіктен түсіп жиынға жақындайды; билер, сұлтандар, күзет, жұрт
  {s: '008', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 10], dist: [2600, 1500], h: [1300, 420], cz: 600, hy: 420}); return <><Sc id="s8" t="gold" mount="blue" c={c} objs={gathering(F())} />
    <KeyWord text="ДЕРЕК" at={wf('008', 'Хақназар')} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 009 2D: Шығай (сол жақта, баяу жақындау) + шежіре ағашы
  {s: '009', r: () => { const k = kk(); return <><Camera z={[1.0, 1.12]} focus={[600, 620]}><Jailau t="gold" id="j9" camp="orda" campX={300}>
    <Shigai x={560} y={1020} s={1.25} yaw={30} emo="calm" {...STAFF} head={look(9, 0, 10)} /><Guard i={9} x={180} y={1000} s={1.0} yaw={40} /></Jailau></Camera><Tree k={k} /><Light20 id="l9" t="gold" sun={[1500, 260]} vig={0.4} /></>; } },
  // 010 3D: би қолын кеудесіне қойып сөйлейді; камера екеуін айналады
  {s: '010', r: () => { const k = kk(); const c = cam(k, {ang: [-50, -15], dist: [800, 700], h: 280, cx: 0, cz: 400}); return <><Sc id="s10" t="gold" mount="blue" c={c} objs={[...gathering(F()).slice(0, 40),
    P3d(Bi, -140, 400, 110, {emo: 'warm', A: {sh: 60, el: 110, hand: 'chest'}}), P3d(Shigai, 160, 420, 250, {emo: 'calm', ...STAFF, head: look(10, 0, 8)})]} /><NameTag name="БИ" role="ел ақсақалы" at={6} /></>; } },
  // 011 2D ТӨМЕННЕН: Шығай таяғына сүйеніп сөйлейді, камера жақындайды
  {s: '011', r: () => <><Camera z={[1.35, 1.65]} focus={[960, 520]}><Jailau t="gold" id="j11" camp="orda" horizon={700}><Shigai x={960} y={1060} s={1.3} yaw={-10} emo="determined" {...STAFF} lean={4} /></Jailau></Camera><Light20 id="l11" t="gold" sun={[1500, 260]} vig={0.45} /></> },
  // E02 ІРІ ПЛАН: Шығай «Ух...» — басын сәл төмен түсіріп, таяққа салмақ салады
  {s: 'E02', r: () => <><Camera z={[2.0, 2.1]} focus={[960, 600]}><Jailau t="gold" id="je2" camp="orda" horizon={700}><Shigai x={960} y={1060} s={1.3} yaw={-15} emo="tired" {...STAFF} lean={[[0, 4], [20, 11]]} pitch={[[0, 0], [20, 0.16]]} /></Jailau></Camera><Light20 id="le2" t="gold" sun={[1500, 260]} vig={0.5} /></> },
  // 012 2D: ақ киізге көтеру; алдыңғы планда Ербол таңданып қарап тұр
  {s: '012', r: () => { const k = kk(); return <><Camera z={[1.15, 1.0]} focus={[960, 640]}><Raise id="r12" grab={k * 3} lift={(k - 0.3) / 0.5} center={((p: any) => <Shigai {...p} />) as any} kerey={{emo: 'calm'}} four={[Warrior, Elder, Warrior, Elder].map((W, i) => (p: any) => <W i={i + 21} {...p} />) as any} /></Camera>
    <Erbol x={230} y={1140} s={1.35} yaw={35} emo="amazed" head={look(12, 0, 8)} A={{sh: fidget(12)}} /><Light20 id="l12" t="gold" sun={[1500, 260]} vig={0.4} /></>; } },
  // 013 3D жақын: Ербол әкесіне сыбырлайды; артта жұрт ақ киізді көтеріп тұр
  {s: '013', r: () => { const k = kk(); const c = cam(k, {ang: [20, 32], dist: [560, 500], h: 260, cx: -800, cz: 300}); return <Sc id="s13" t="gold" mount="blue" c={c} objs={[...gathering(F()),
    P3d(Erbol, -880, 300, 110, {emo: 'surprised', A: {sh: 40, el: 120, hand: 'open'}, lean: 6}), P3d(Zhomart58, -700, 330, 250, {emo: 'calm', head: look(13, 0, 8)})]} />; } },
  // 014 3D кері ракурс: Жомарт ұлына қарап жауап береді
  {s: '014', r: () => { const k = kk(); const c = cam(k, {ang: [-35, -45], dist: [520, 480], h: 270, cx: -790, cz: 320}); return <Sc id="s14" t="gold" mount="blue" c={c} objs={[...gathering(F()),
    P3d(Erbol, -880, 300, 110, {emo: 'surprised', head: look(14, 0, 8)}), P3d(Zhomart58, -700, 330, 250, {emo: 'warm'})]} />; } },
  // 015 1-САБАҚ: 3D кең план — хан жұртқа қарайды, жұрт тағзым етеді (баяу айналу)
  {s: '015', r: () => { const k = kk(); const c = cam(k, {ang: [10, -10], dist: [1700, 1550], h: [520, 480], cz: 600}); return <Sc id="s15" t="gold" mount="blue" c={c} objs={[...gathering(F()),
    P3d(Shigai, 0, 1050, 180, {emo: 'warm', ...STAFF, A: {sh: [[0, 10], [40, 70], [120, 60]], el: 20, hand: 'palmUp'}})]} />; } },
  // 016 КАРТА: Ташкент, Түркістан, Сауран (жақындау)
  {s: '016', r: () => { const k = kk(); return <><Map20 zoom={[980, 800, 1.6]} zoom2={[1010, 830, 2.4]} zk={sm(k)} pins={['tashkent', 'turk', 'sauran', 'sairam']} hi={['tashkent']} khan={1} />
    <KeyWord text="ДЕРЕК" at={wf('016', 'Баба')} size={56} y={1000} accent="#E8A13A" /><Light20 id="l16" t="day" sun={[1500, 200]} vig={0.35} grain /></>; } },
  // 017 2D орда ішінде: Тәуекел алға шығып, қылышының сабын ұстайды; камера оған жақындайды
  {s: '017', r: () => { const k = kk(); const x = 1500 - 260 * sm(k * 2); return <><Camera z={[1.0, 1.3]} focus={[1240, 640]}><OrdaIn id="o17" shigai={{lookAt: 1400, emo: 'worried'}}>
    <Esim x={620} y={1000} s={0.95} yaw={30} emo="worried" head={look(17, 10, 10)} /><Tauekel x={x} y={1010} s={1.12} yaw={-40} pose={k < 0.5 ? 'walk' : 'stand'} emo="angry" A={{sh: 34, el: 100, hand: 'grip'}} /></OrdaIn></Camera><Light20 id="l17" t="gold" sun={[960, 300]} vig={0.55} /></>; } },
  // E03 ІРІ ПЛАН: Тәуекел «Һы!» — тісін қысып
  {s: 'E03', r: () => <><Camera z={[2.1, 2.2]} focus={[1240, 540]}><OrdaIn id="oe3"><Tauekel x={1240} y={1010} s={1.12} yaw={-30} emo="angry" A={{sh: 34, el: 100, hand: 'grip'}} head={[[0, 0], [6, -12]]} /></OrdaIn></Camera><Light20 id="le3" t="gold" sun={[960, 300]} vig={0.6} /></> },
  // 018 2D кері ракурс: Шығай тұрмай, қолын көтереді (Тәуекелдің иығы сыртынан)
  {s: '018', r: () => <><Camera z={[1.3, 1.45]} focus={[960, 560]}><OrdaIn id="o18" shigai={{A: {sh: [[0, 10], [14, 95]], el: [[0, 20], [14, 10]], hand: 'open'}, emo: 'stern'}}>
    <Tauekel x={1450} y={1060} s={1.35} yaw={-150 as any} emo="angry" /></OrdaIn></Camera><Light20 id="l18" t="gold" sun={[960, 300]} vig={0.55} /></> },
  // 019 2D орта: Тәуекел қылышын қынына салады (қол қынға дейін түседі)
  {s: '019', r: () => <><Camera z={[1.4, 1.55]} focus={[1180, 560]}><OrdaIn id="o19"><Tauekel x={1200} y={1010} s={1.12} yaw={-30} emo={[[0, 'angry'], [30, 'sad']]} A={{sh: [[0, 34], [30, 10]], el: [[0, 100], [30, 40]], hand: 'grip'}} head={[[0, 0], [30, -14]]} /></OrdaIn></Camera><Light20 id="l19" t="gold" sun={[960, 300]} vig={0.55} /></> },
  // 020 2D: Шығай дастарқандағы картаға еңкейіп, алақанын қояды; Тәуекел мен Есім қарап тұр (камера жанынан жылжиды)
  {s: '020', r: () => { const k = kk(); return <><Camera z={[1.25, 1.35]} focus={[880 + 160 * k, 700]}><YurtIn20 id="o20" orda chest={false}>
    <Esim x={560} y={1000} s={0.95} yaw={30} emo="curious" head={look(20, 0, 10)} lean={5} /><MapScroll x={960} y={960} s={1.1} />
    <Shigai x={1170} y={1000} s={1.02} yaw={-35} emo="determined" hinge={26} A={{sh: [[0, 20], [20, 70]], el: 20, hand: 'open'}} itemB={STAFF.itemB} B={STAFF.B} />
    <Tauekel x={1500} y={1010} s={1.1} yaw={-40} emo="think" head={look(21, 0, 10)} A={{sh: 20, el: 80, hand: 'grip'}} /></YurtIn20></Camera><Light20 id="l20" t="gold" sun={[960, 300]} vig={0.55} /></>; } },
  // E04 ІРІ ПЛАН: Шығай «Һм...» — сақалын сипап ойланады
  {s: 'E04', r: () => <><Camera z={[2.0, 2.15]} focus={[1170, 590]}><YurtIn20 id="oe4" orda chest={false}><Shigai x={1170} y={1000} s={1.02} yaw={-25} emo="think" A={{sh: [[0, 60], [30, 75], [60, 62]], el: 120, hand: 'pinch'}} {...{B: STAFF.B, itemB: STAFF.itemB}} /></YurtIn20></Camera><Light20 id="le4" t="gold" sun={[960, 300]} vig={0.55} /></> },
  // 021 2-САБАҚ: 3D кеш, орда сыртында күзет, ішінде шырақ; камера баяу айналады
  {s: '021', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [1500, 1350], h: 380, cz: 900}); return <Sc id="s21" t="dusk" mount="snow" sun={[1450, 470]} c={c} objs={[...scatter(240, 2600, 21), Y3d(0, 1300, 2.3, {orda: true, smoke: true, flag: '#8A1E24'}),
    ...guards3(-300, 1100, 2, 600, 180, 21), Hearth3d(-700, 700, 1, true), ...troops3(-700, 900, 5, 260, 22, 90), ...herd3(1300, 1700, 6, 400, 21)]} />; } },
];
