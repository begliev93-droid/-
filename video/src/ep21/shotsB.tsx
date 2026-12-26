// 3. Жоқ па, бар ма? (1537) + 4. Хақназар хан (1538) + 5. Ноғай мырзалары (1550-жж.): 026–052, E06–E12
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {F, D, wf} from './h';
import {GAIT_V} from '../lib/s2/horse';
import {Raise} from '../ep17/shotsA';
import {ArbaUi} from '../ep19/sets19';
import {Syrym65, Toleu86, Toleu74, Syrym49, Esen36, Ulzhan32, Zhomart13, Zhomart26, Haq30, Nogai, NogaiW, Bakai, Haidar38, Warrior, Elder, Folk,
  cam, P3d, H3d, R3d, Y3d, T3d, Any3d, Hearth3d, Bush3d, Air, Sepia, Dolly, aul3, herd3, sm, Light20, scatter, O3,
  army3, TopArmy, AerialField, TopYurt, TopHerd, Shaft3d, YurtIn20, Kitab20, Spade, Dagger, Tu20} from './common21';
import {Sc, HAIDAR_PAGES} from './shotsA';

const kk = () => F() / D();
// Ұлжанның қазаны: үш аяқ, қазан, от
const Qazan = (X: number, Z: number): O3 => Any3d(X, Z, (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -120 0 L -60 -200 M 120 0 L 60 -200 M 0 20 L 0 -210" stroke="#3A2A1E" strokeWidth={10} /><path d="M -100 -150 Q -100 -60 0 -56 Q 100 -60 100 -150 Z" fill="#2A2420" stroke="#0E0A08" strokeWidth={4} /><path d="M -104 -150 L 104 -150" stroke="#4A423A" strokeWidth={10} /><path d="M -60 -210 L 60 -210" stroke="#3A2A1E" strokeWidth={8} /></g>);
const villageObjs = (): O3[] => [...scatter(200, 2400, 31), ...aul3(0, 1800, 4, 900, 21, {smoke: true}), Hearth3d(150, 260, 1, true), Qazan(150, 260), Shaft3d(-1200, 1200), Shaft3d(-1600, 1900), ...herd3(1600, 1600, 5, 400, 7)];
// орда ішіндегі Хақназар: ақсақалдар мен батырлар шеңбері (3D)
const council = (f: number): O3[] => [...scatter(220, 2600, 41), Y3d(0, 1400, 2.4, {orda: true, smoke: true, flag: '#2A7AB8'}), ...aul3(0, 2600, 8, 1800, 41, {smoke: true}), T3d(-500, 900, 1.3), T3d(500, 900, 1.3, '#B8302A'),
  ...[-900, -650, -400, 400, 650, 900].map((x, i) => P3d((i % 2 ? Elder : Warrior) as any, x, 300 + Math.abs(x) * 0.4, x < 0 ? 120 : 240, {i: i + 4, emo: i % 3 ? 'think' : 'calm'} as any))];
// көш: арба-үй, түйе, салт аттылар (3D бойлап жүреді)
const kosh = (f: number, Z: number, x0: number, seed: number): O3[] => { const v = 3; return [
  ...[0, 1, 2].map((i) => Any3d(x0 - i * 900 + f * v, Z, (p) => p.k < 0.03 ? null : <ArbaUi x={p.x} y={p.y} s={p.k * 0.9} facing={1} puller={i % 2 ? 'camel' : 'ox'} walk={1} i={seed + i} smoke={i === 0} />)),
  ...army3({X: x0 + 600 + f * v, Z: Z - 200, rows: 1, cols: 2, dx: 300, hd: 90, gait: 1, f: 0, seed: seed + 5}), ...herd3(x0 - 2600 + f * v, Z + 300, 6, 300, seed, 'walk', 90, f, 0)]; };

export const shotsB: ShotDef[] = [
  // 026 1537: қолжазба, қамыс қалам жазып жатыр (жоғарыдан баяу айналу)
  {s: '026', r: () => { const k = kk(); return <><Camera z={[1.2, 1.5]} focus={[960, 560]} focus2={[1000, 520]}><rect width={1920} height={1080} fill="#2A1A10" /><g transform={`rotate(${-6 + 8 * k},960,600)`}><Kitab20 x={960} y={620} s={2.7} write={sm(k * 1.1)} pages={HAIDAR_PAGES} /></g></Camera>
    <Light20 id="l26" t="night" sun={[1300, 300]} vig={0.65} /><KeyWord text="ДЕРЕК: «Тарих-и Рашиди»" at={wf('026', 'Мұхаммед')} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 027 есейген Хайдар қолжазба үстінде (бөлмеде, шам)
  {s: '027', r: () => { const k = kk(); return <><Dolly k={k} dx={160} z={[1.15, 1.3]} fy={700} back={<YurtIn20 id="i27" night chest={false} lamp={[1400, 820]} />}
    mid={<g><Haidar38 x={760} y={1000} s={1.15} pose="sitX" yaw={40} pitch={0.14} emo="think" A={{sh: [[0, 50], [30, 56], [60, 50], [90, 56]], el: 80, hand: 'pinch'}} /><g transform="translate(1100,960) scale(0.8)"><Kitab20 x={0} y={0} s={1} write={1} pages={HAIDAR_PAGES} pen={false} /></g></g>} />
    <Light20 id="l27" t="night" sun={[1400, 700]} vig={0.6} /><NameTag name="МҰХАММЕД ХАЙДАР ДУЛАТИ" role="тарихшы (7-бөлімдегі жас Хайдар)" at={8} /></>; } },
  // 028 он үш жасар Жомарт қолын созады
  {s: '028', r: () => { const k = kk(); const c = cam(k, {ang: [-25, -5], dist: [760, 620], h: 260, cx: -100, cz: 200}); return <><Sc id="s28" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Zhomart13, -250, 200, 160, {emo: 'determined', A: {sh: [[0, 20], [20, 85]], el: 10, hand: 'open'}}), P3d(Esen36, 200, 300, 220, {emo: 'think'})]} />
    <NameTag name="ЖОМАРТ" role="Есеннің ұлы, 13 жаста" at={8} /></>; } },
  // E06 Жомарт-бала: «Хи-хи!»
  {s: 'E06', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 0], dist: 420, h: 200, cx: -250, cz: 200}); return <Sc id="e6" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Zhomart13, -250, 200, 175, {emo: 'laugh'})]} />; } },
  // 029 Есен ұлын құшақтайды (айналып түсіреді)
  {s: '029', r: () => { const k = kk(); const c = cam(k, {ang: [30, -20], dist: [700, 640], h: 280, cx: 0, cz: 250}); return <Sc id="s29" t="day" mount="snow" c={c} objs={[...villageObjs(),
    P3d(Esen36, 60, 260, 240, {emo: 'moved', A: {sh: 70, el: 90, hand: 'open'}, B: {sh: 60, el: 80, hand: 'open'}}), P3d(Zhomart13, -60, 230, 130, {emo: 'joy', A: {sh: 50, el: 60, hand: 'open'}})]} />; } },
  // 030 Ұлжан қазан басында, түтін
  {s: '030', r: () => { const k = kk(); const c = cam(k, {ang: [-35, -10], dist: [800, 700], h: 300, cx: 150, cz: 260}); return <><Sc id="s30" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Ulzhan32, -50, 260, 120, {emo: 'calm', A: {sh: [[0, 40], [30, 60], [60, 40]], el: 60, hand: 'grip'}})]} /></>; } },
  // 031 сексен алты жасар Төлеу кәріз басында; су сылдырайды
  {s: '031', r: () => { const k = kk(); const c = cam(k, {ang: [20, -10], dist: [760, 640], h: 260, cx: -1200, cz: 1200}); return <><Sc id="s31" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Toleu86, -1000, 1150, 220, {emo: 'proud', A: {sh: [[0, 20], [30, 80]], el: 20, hand: 'point'}, B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />
    <NameTag name="ТӨЛЕУ" role="86 жаста" at={8} /></>; } },
  // E07 Төлеу: «Ха-ха!»
  {s: 'E07', r: () => { const k = kk(); const c = cam(k, {ang: [5, -5], dist: 420, h: 220, cx: -1000, cz: 1150}); return <Sc id="e7" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Toleu86, -1000, 1150, 185, {emo: 'laugh', B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />; } },
  // 032 төбеден: даладағы шашыраңқы ауылдар, әрқайсысынан түтін
  {s: '032', r: () => { const k = kk(); return <><Air k={k} x={[0, 500]} y={[0, -200]} rot={[0, -15]} z={[1.4, 0.8]}><AerialField id="a32" g="green" river="M -3000 -600 Q -800 -200 200 -500 Q 1200 -800 3000 -300" />
    {[[-900, 300], [-800, 380], [400, -100], [500, -40], [450, 60], [1400, 500], [1500, 560], [-200, 800], [-1600, -200], [1800, -500]].map(([x, y], i) => <TopYurt key={i} x={x} y={y} r={60} smoke band={['#B8302A', '#2A6A8A', '#3A6A3A'][i % 3]} />)}
    <TopHerd x={-400} y={200} n={14} R={140} seed={4} /><TopHerd x={1000} y={300} n={12} R={120} seed={8} /></Air><Light20 id="l32" t="day" sun={[1600, 200]} vig={0.5} /><KeyWord text="ДЕРЕК" at={wf('032', 'Деректер')} size={56} y={1000} accent="#E8A13A" /></>; } },
  // 033 ауыл кешке: түтін көтеріледі, бала мен әке (3-сабақ)
  {s: '033', r: () => { const k = kk(); const c = cam(k, {ang: [-15, 25], dist: [1500, 1700], h: [300, 600], cz: 900}); return <Sc id="s33" t="gold" mount="snow" c={c} objs={[...villageObjs(), P3d(Esen36, 100, 500, 0, {emo: 'calm'}), P3d(Zhomart13, 0, 480, 20, {emo: 'calm'})]} />; } },
  // 034 1538: Хақназарды ақ киізге көтереді
  {s: '034', r: () => { const k = kk(); return <><Camera z={[1.0, 1.15]} focus={[960, 700]}><Raise id="r34" grab={k * 3} lift={(k - 0.35) / 0.5} center={Haq30 as any} four={[Warrior, Elder, Warrior, Elder].map((W, i) => (p: any) => <W i={i + 9} {...p} />) as any} /></Camera>
    <Light20 id="l34" t="gold" sun={[1500, 260]} vig={0.4} /><KeyWord text="ДЕРЕК" at={wf('034', 'Хақназар')} size={56} y={1000} accent="#E8A13A" /><NameTag name="ХАҚНАЗАР ХАН" role="Қасым ханның ұлы, 1538–1580" at={wf('034', 'Хақназар')} align="right" /></>; } },
  // 035 жас Хақназар ақсақалдар мен батырлардың алдында (айналып түсіреді)
  {s: '035', r: () => { const k = kk(); const c = cam(k, {ang: [-40, 30], dist: [1300, 1100], h: 300, cz: 300}); return <Sc id="s35" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Haq30, 0, 200, 180, {emo: 'determined', A: {sh: [[0, 20], [30, 60], [90, 40], [140, 70]], el: 40, hand: 'palmUp'}})]} />; } },
  // 036 Сырымның көзіне жас
  {s: '036', r: () => { const k = kk(); const c = cam(k, {ang: [20, 10], dist: [560, 480], h: 260, cx: -650, cz: 550}); return <Sc id="s36" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Syrym65, -650, 550, 150, {emo: 'moved', A: {sh: 30, el: 110, hand: 'chest'}})]} />; } },
  // E08 Сырым: «Һм...»
  {s: 'E08', r: () => { const c = cam(kk(), {ang: 12, dist: 420, h: 240, cx: -650, cz: 550}); return <Sc id="e8" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Syrym65, -650, 550, 160, {emo: 'moved', pitch: 0.10})]} />; } },
  // 037 Есен әкесіне қарайды
  {s: '037', r: () => { const k = kk(); const c = cam(k, {ang: [-30, -15], dist: [700, 640], h: 280, cx: -500, cz: 600}); return <Sc id="s37" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Syrym65, -700, 560, 120, {emo: 'think'}), P3d(Esen36, -350, 640, 250, {emo: 'think', A: {sh: 30, el: 40, hand: 'open'}})]} />; } },
  // 038 Сырым атқа қонады
  {s: '038', r: () => { const k = kk(); const c = cam(k, {ang: [25, -10], dist: [1000, 900], h: 240, cx: -500, cz: 700}); const up = sm((k - 0.2) * 2.5);
    return <Sc id="s38" t="gold" mount="blue" c={c} objs={[...council(F()), up < 0.5 ? H3d(-500, 800, 90, {coat: '#7A4A2A'}) : R3d(Syrym65, -500, 800, 90, 'stand', {coat: '#7A4A2A'}, {emo: 'determined'}, 0.9, 's38'),
      ...(up < 0.5 ? [P3d(Syrym65, -760, 760, 120, {emo: 'determined', A: {sh: 90 * up * 2, el: 20, hand: 'grip'}})] : []), P3d(Esen36, -100, 900, 230, {emo: 'joy'})]} />; } },
  // 039 көш, артынан екінші, үшінші көш — төбеден, сосын биіктен
  {s: '039', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 10], dist: [2400, 2000], h: [1400, 800], cz: 1500, hy: 360}); return <Sc id="s39" t="gold" mount="snow" c={c} objs={[...scatter(300, 4000, 51), ...kosh(F(), 600, -400, 1), ...kosh(F(), 1800, -2400, 7), ...kosh(F(), 3200, -4200, 13)]} />; } },
  // 040 Хақназар Сырымның қолын алады
  {s: '040', r: () => { const k = kk(); const c = cam(k, {ang: [-20, 20], dist: [760, 680], h: 280, cx: 0, cz: 260}); return <Sc id="s40" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Haq30, 160, 260, 250, {emo: 'warm', A: {sh: 62, el: 14, hand: 'open'}}), P3d(Syrym65, -160, 260, 110, {emo: 'moved', A: {sh: 60, el: 16, hand: 'open'}})]} />; } },
  // E09 Хақназар: «Ха-ха!»
  {s: 'E09', r: () => { const c = cam(kk(), {ang: [-8, 4], dist: 440, h: 240, cx: 160, cz: 260}); return <Sc id="e9" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Haq30, 160, 260, 200, {emo: 'laugh'})]} />; } },
  // 041 ауылдар бір жерге жиналады — төбеден (4-сабақ)
  {s: '041', r: () => { const k = kk(); const n = Math.floor(6 + 24 * sm(k * 1.3)); return <><Air k={k} x={[0, 0]} y={[0, 0]} rot={[0, 25]} z={[1.1, 0.7]}><AerialField id="a41" g="gold" />
    <TopYurt x={0} y={0} r={110} orda smoke />{Array.from({length: n}).map((_, i) => { const a = i * 2.4, r = 260 + (i % 6) * 110; return <TopYurt key={i} x={Math.cos(a) * r} y={Math.sin(a) * r} r={56} smoke={i % 3 === 0} band={['#B8302A', '#2A6A8A', '#3A6A3A', '#8A5A2A'][i % 4]} />; })}
    <TopHerd x={-1100} y={300} n={30} R={250} seed={6} /><TopHerd x={1000} y={-400} n={26} R={220} seed={12} /></Air><Light20 id="l41" t="gold" sun={[1600, 200]} vig={0.5} /></>; } },
  // 042 1550-жж.: ноғай ордасы, мырзалар (биіктен айналу)
  {s: '042', r: () => { const k = kk(); const c = cam(k, {ang: [30, -20], dist: [1800, 1500], h: [800, 400], cz: 1200}); return <Sc id="s42" t="gold" mount="blue" c={c} objs={[...scatter(260, 3200, 61), ...aul3(0, 2200, 10, 1700, 9, {smoke: true, nogai: true}), Y3d(0, 2600, 2.4, {orda: true, felt: '#D8CCB0', band: '#5A2A1A', flag: '#7A3A24', smoke: true}),
    ...[-300, 0, 300].map((x, i) => P3d(i === 1 ? Nogai : NogaiW as any, x, 900, 180, {i: i + 3, emo: 'calm'} as any)), ...herd3(-1800, 1400, 10, 500, 14)]} />; } },
  // 043 ноғай мырзалары Хақназарға сәлем береді (салт атты келеді)
  {s: '043', r: () => { const k = kk(); const c = cam(k, {ang: [-30, 10], dist: [1500, 1250], h: 320, cz: 500}); const z = 1700 - 900 * sm(k * 1.4); return <><Sc id="s43" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Haq30, 0, 200, 0, {emo: 'calm'}),
    ...army3({X: 0, Z: z, rows: 2, cols: 4, dx: 340, dz: 420, hd: 130, gait: k < 0.7 ? 1 : 0, f: 0, team: 'nogai', seed: 31, flagEvery: 5, flag: '#7A3A24'})]} />
    <KeyWord text="ДЕРЕК: «қазақ пен ноғайдың ханы»" at={wf('043', 'кейінгі')} size={52} y={1000} accent="#E8A13A" /></>; } },
  // 044 ноғай мырзасы бөркін қолына алған
  {s: '044', r: () => { const k = kk(); const c = cam(k, {ang: [-15, 5], dist: [700, 620], h: 280, cx: 250, cz: 600}); return <><Sc id="s44" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Nogai, 250, 600, 200, {emo: 'pleading', hatOff: 1, A: {sh: 40, el: 90, hand: 'hold'}, pose: 'bow'}), P3d(Haq30, -250, 400, 140, {emo: 'think'})]} />
    <NameTag name="НОҒАЙ МЫРЗАСЫ" role="ноғай ордасынан" at={8} align="right" /></>; } },
  // 045 жиырма алты жасар Жомарт, жас батыр, сауытты; ашулы
  {s: '045', r: () => { const k = kk(); const c = cam(k, {ang: [25, 5], dist: [700, 600], h: 260, cx: -400, cz: 500}); return <><Sc id="s45" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Zhomart26, -400, 500, 150, {emo: 'angry', A: {sh: [[0, 20], [25, 80]], el: 10, hand: 'point'}})]} />
    <NameTag name="ЖОМАРТ" role="Есеннің ұлы, 26 жаста, батыр" at={8} /></>; } },
  // E10 Жомарт: «Һы!»
  {s: 'E10', r: () => { const c = cam(kk(), {ang: [10, 0], dist: 420, h: 240, cx: -400, cz: 500}); return <Sc id="e10" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Zhomart26, -400, 500, 170, {emo: 'rage'})]} />; } },
  // 046 Хақназар Жомарттың иығына қолын қояды
  {s: '046', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 15], dist: [720, 660], h: 280, cx: -250, cz: 450}); return <Sc id="s46" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Zhomart26, -400, 500, 120, {emo: 'stern'}), P3d(Haq30, -120, 420, 240, {emo: 'warm', A: {sh: [[0, 20], [20, 95]], el: 25, hand: 'open'}})]} />; } },
  // 047 мырза қылышын жерге қояды
  {s: '047', r: () => { const k = kk(); const c = cam(k, {ang: [20, 0], dist: [800, 650], h: 220, cx: 250, cz: 600}); return <Sc id="s47" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Nogai, 250, 600, 190, {pose: k < 0.5 ? 'stand' : 'kneel', emo: 'determined', A: {sh: [[0, 30], [D() * 0.5, 50]], el: 20, hand: 'grip'}}),
    Any3d(150, 520, (p) => k > 0.5 ? <g transform={`translate(${p.x},${p.y - 6 * p.k}) rotate(-4) scale(${p.k})`}><path d="M -220 0 Q 0 -14 220 -30" stroke="#C8CED6" strokeWidth={10} /><rect x={-260} y={-8} width={50} height={16} fill="#3A2418" /></g> : null)]} />; } },
  // 048 Жомарт пен мырза қол алысады
  {s: '048', r: () => { const k = kk(); const c = cam(k, {ang: [-35, 20], dist: [700, 640], h: 280, cx: 0, cz: 500}); return <Sc id="s48" t="gold" mount="blue" c={c} objs={[...council(F()), P3d(Zhomart26, -150, 500, 100, {emo: [[0, 'stern'], [D() * 0.5, 'smile']], A: {sh: 64, el: 12, hand: 'grip'}}), P3d(Nogai, 150, 500, 260, {emo: 'smile', A: {sh: 64, el: 12, hand: 'grip'}})]} />; } },
  // 049 екі жас — қазақ пен ноғай — бірге ат үйретеді (5-сабақ), айналу
  {s: '049', r: () => { const k = kk(); const a = F() * 0.025; const c = cam(k, {ang: [0, 40], dist: [1500, 1350], h: 400, cz: 500}); return <Sc id="s49" t="gold" mount="blue" c={c} objs={[...scatter(200, 2600, 71), ...aul3(0, 2600, 6, 1600, 3, {smoke: true}),
    R3d(Warrior as any, Math.cos(a) * 500, 500 + Math.sin(a) * 300, (a * 180) / Math.PI + 180, 'trot', {coat: '#E4E0D8', dapple: true, tack: {blanket: '#2A5A8A'}}, {i: 3, emo: 'joy'} as any, 0.8, 'y1'),
    R3d(NogaiW as any, Math.cos(a + 2.6) * 500, 500 + Math.sin(a + 2.6) * 300, ((a + 2.6) * 180) / Math.PI + 180, 'trot', {coat: '#5A3A26', pinto: 1, tack: {blanket: '#7A3A24'}}, {i: 4, emo: 'joy'} as any, 0.8, 'y2')]} />; } },
  // 050 сепия: Сырым мен Төлеу (естелік); Бақай атасының күрегін иығына салады
  {s: '050', r: () => { const k = kk(); const c = cam(k, {ang: [15, -10], dist: [900, 760], h: 280, cx: 0, cz: 300}); return <><Sepia id="sp50" k={sm(1 - k * 1.8)}><Sc id="s50" t="gold" mount="snow" c={c} objs={[...villageObjs(),
    ...(k < 0.5 ? [P3d(Syrym65, -300, 500, 170, {emo: 'warm'}), P3d(Toleu86, 150, 500, 190, {emo: 'smile', B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})] : [P3d(Bakai, 0, 300, 180, {emo: 'smile', A: {sh: 150, el: 60, hand: 'grip'}, item: <Spade r={140} s={0.9} />})])]} /></Sepia>
    {k > 0.5 && <NameTag name="БАҚАЙ" role="Төлеудің немересі, кәрізші" at={Math.round(D() * 0.55)} />}</>; } },
  // 051 Бақай күректерді таратып жүр
  {s: '051', r: () => { const k = kk(); const c = cam(k, {ang: [-25, 10], dist: [900, 800], h: 280, cx: -900, cz: 1000}); return <Sc id="s51" t="day" mount="snow" c={c} objs={[...villageObjs(),
    P3d(Bakai, -900, 950, 200, {pose: 'walk', emo: 'joy', A: {sh: 60, el: 20, hand: 'grip'}, item: <Spade r={60} s={0.9} />}), ...[0, 1, 2].map((i) => P3d(NogaiW as any, -1300 + i * 500, 1300, 180, {i: i + 6, emo: 'surprised'} as any))]} />; } },
  // E11 Бақай: «Хе-хе!»
  {s: 'E11', r: () => { const c = cam(kk(), {ang: [-8, 4], dist: 420, h: 230, cx: -900, cz: 950}); return <Sc id="e11" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Bakai, -900, 950, 185, {emo: 'laugh', A: {sh: 60, el: 20, hand: 'grip'}, item: <Spade r={60} s={0.9} />})]} />; } },
  // 052 мырза күрек ұстап күледі
  {s: '052', r: () => { const k = kk(); const c = cam(k, {ang: [20, 5], dist: [700, 620], h: 260, cx: -1100, cz: 1200}); return <Sc id="s52" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Nogai, -1100, 1200, 200, {emo: 'laugh', A: {sh: 20, el: 30, hand: 'grip'}, item: <Spade r={0} s={0.9} />}), P3d(Bakai, -700, 1100, 230, {emo: 'smile'})]} />; } },
  // E12 мырза: «Ха-ха-ха!»
  {s: 'E12', r: () => { const c = cam(kk(), {ang: [6, -4], dist: 420, h: 240, cx: -1100, cz: 1200}); return <Sc id="e12" t="day" mount="snow" c={c} objs={[...villageObjs(), P3d(Nogai, -1100, 1200, 185, {emo: 'laugh', A: {sh: 20, el: 30, hand: 'grip'}, item: <Spade r={0} s={0.9} />})]} />; } },
];
