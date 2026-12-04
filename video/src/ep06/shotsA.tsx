import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Lesson} from '../lib/scenery2';
import {Anansi, Ntikuma, Aso, Nyame, Onini, Pot, Villager, PalmBranch, WisdomSpark, BigHand, Nest, Osebo, Banana, Forget, TalkDrum} from '../lib/cast6';
import {Heaven, SkyBg, Village, River, Savanna, Clouds, Web, Baobab} from '../lib/scenery6';
import {Burst, Vignette, Rays, Sparkle} from '../lib/fx';
import {tr} from '../lib/i18n';
import {lerp, pop} from '../lib/util';
import {F, D, wf, AFTER} from './h';
import {Griot, Day} from './common';
const Rv: React.FC<{children?: React.ReactNode}> = ({children}) => <River y={700}>{children}</River>;
export const shotsA: ShotDef[] = [
  // ── 0. Суық ашылу
  {s: '001', r: () => { const f = F(); return <Camera z={[1, 1.12]} focus={[900, 700]}><Griot><g opacity={lerp(f, 20, 60, 0, 0.9)}><Pot x={960} y={780} s={0.6} glow={1} /></g></Griot><Vignette k={0.5} /></Camera>; }},
  {s: '002', r: () => { const f = F(); const k = lerp(f, 0, D(), 0, 1); return <Camera z={[1, 1.05]}><Heaven><Nyame x={960} y={360} s={0.8} smile={0.6} /><BigHand x={1300} y={500 + k * 380} s={0.8} rot={-8}><Pot x={-40} y={-80} s={0.7} glow={1} /></BigHand><Clouds y={980} /></Heaven></Camera>; }},
  {s: '003', r: () => <Camera z={[1.3, 1.6]} focus={[960, 700]}><Day><Anansi x={960} y={1010} s={1.1} expr="smug" pose="wave" /><Sparkle x={930} y={640} s={1.2} at={20} /></Day></Camera>},
  {s: '004', r: () => { const f = F(); const hit = wf('004', 'жинады'); return <Camera z={[1.1, 1.2]} focus={[960, 700]} shake={[hit]} shakeAmp={6}><Day sky="sunset"><Anansi x={960} y={1010} s={1.1} expr="sneaky" pose="hug" item="pot" potGlow={1} />
    {[0, 1, 2, 3, 4].map((i) => <WisdomSpark key={i} x0={[200, 1700, 300, 1600, 960][i]} y0={[700, 650, 900, 950, 300][i]} x1={960} y1={820} k={((f - i * 14) % 60) / 60} />)}</Day></Camera>; }},
  {s: '005', r: () => <Camera z={[1, 1.05]}><Day sky="sunset"><Anansi x={700} y={1010} s={0.9} expr="happy" pose="hug" item="pot" potGlow={1} /><Ntikuma x={1250} y={1015} s={0.9} facing={-1} expr="think" /></Day></Camera>},
  {s: '005', t: AFTER('005'), r: () => <Savanna sky="sunset" />},
  // ── 1. Ауыл
  {s: '006', r: () => <Camera z={[1.0, 1.15]} focus={[400, 600]} focus2={[960, 650]}><Day /></Camera>},
  {s: '007', r: () => { const f = F(); return <Camera z={[1.1, 1.15]} focus={[960, 700]}><Day><Villager who="drummer" x={760} y={1020} scale={0.9} pose="hold" /><TalkDrum x={900} y={1030} s={0.9} hit={Math.abs(Math.sin(f * 0.3))} /><Villager who="woman" x={1250} y={1020} scale={0.9} pose="walk" facing={-1} /><Villager who="farmer" x={1500} y={1030} scale={0.85} pose="stand" facing={-1} /></Day>{f > 4 && <g>{[0, 1, 2].map((i) => <circle key={i} cx={830} cy={830} r={30 + ((f * 3 + i * 40) % 120)} fill="none" stroke="#FFF4DC" strokeWidth={4} opacity={1 - ((f * 3 + i * 40) % 120) / 120} />)}</g>}</Camera>; }},
  {s: '007', w: 'кешке', r: () => <Camera z={[1.05, 1.1]}><Day sky="night" fires /></Camera>},
  {s: '008', r: () => <Camera z={[1.25, 1.35]} focus={[880, 600]}><Day><Web x={760} y={420} r={160} /><Anansi x={720} y={1010} s={0.95} expr="happy" pose="wave" /><Aso x={1050} y={1010} s={0.95} facing={-1} expr="neutral" /><Ntikuma x={1250} y={1015} s={0.95} facing={-1} expr="happy" pose="wave" /></Day></Camera>},
  {s: '009', r: () => <Camera z={[1.1, 1.15]}><Day><Anansi x={960} y={1010} s={1} expr="smug" pose="point" /><Villager who="weaver" x={500} y={1020} scale={0.9} expr="happy" pose="wave" /><Villager who="farmer" x={1500} y={1030} scale={0.9} pose="walk" facing={1} expr="angry" /></Day></Camera>},
  {s: '010', r: () => <Camera z={[1.2, 1.3]} focus={[800, 650]}><Day><Anansi x={800} y={1010} s={1.1} expr="happy" pose="point" talk item="banana" /><Villager who="weaver" x={1300} y={1020} scale={0.9} facing={-1} expr="neutral" /><Villager who="farmer" x={1550} y={1030} scale={0.9} facing={-1} expr="angry" /></Day></Camera>},
  {s: '011', r: () => <Camera z={[1.4, 1.5]} focus={[1300, 620]}><Day><Anansi x={800} y={1010} s={1.1} expr="shock" /><Villager who="farmer" x={1300} y={1030} scale={1} facing={-1} expr="angry" pose="handsHips" talk /></Day></Camera>},
  {s: '012', r: () => <Camera z={[1.4, 1.5]} focus={[800, 650]}><Day><Anansi x={800} y={1010} s={1.1} expr="smug" pose="shrug" talk /><Villager who="farmer" x={1300} y={1030} scale={1} facing={-1} expr="angry" /></Day></Camera>},
  {s: '013', r: () => <Camera z={[1.35, 1.45]} focus={[1100, 650]}><Day><Anansi x={700} y={1010} s={1} expr="shock" /><Aso x={1150} y={1010} s={1.05} facing={-1} expr="smug" talk pose="think" /></Day></Camera>},
  {s: '014', r: () => <Camera z={[1.5, 1.6]} focus={[1150, 720]}><Day><Anansi x={750} y={1010} s={1} expr="neutral" /><Ntikuma x={1150} y={1015} s={1.1} facing={-1} expr="think" talk pose="point" look_={-1} /></Day></Camera>},
  {s: '015', r: () => <Camera z={[1.4, 1.5]} focus={[800, 650]}><Day><Anansi x={800} y={1010} s={1.1} expr="think" pose="think" talk sweat /><Ntikuma x={1200} y={1015} s={1.05} facing={-1} expr="sad" /></Day></Camera>},
  {s: '016', r: () => <><Camera z={[1, 1.06]} focus={[960, 500]}><Day><Ntikuma x={960} y={1015} s={1.2} expr="happy" pose="armsUp" /><Forget x={1150} y={500} s={1} /></Day></Camera><Lesson n={1} text={tr('Сұрақ қою — ұят емес')} at={8} /></>},
  // ── 2. Ньяме
  {s: '017', r: () => <Camera z={[1.2, 1.3]} focus={[960, 650]}><Day sky="night"><Web x={960} y={520} r={260} /><Anansi x={960} y={840} s={0.9} expr="sad" thread={300} rot={0} /><Forget x={1200} y={430} s={0.9} /></Day><Vignette k={0.5} /></Camera>},
  {s: '018', r: () => <Camera z={[1, 1.1]} focus={[960, 600]}><SkyBg sky="sunset" /><Rays x={960} y={500} o={0.5} /><rect x={-800} y={900} width={3520} height={900} fill="#E9A93B" /><Anansi x={960} y={880} s={1.1} expr="happy" pose="armsUp" talk />{[400, 600, 1320, 1520].map((x, i) => <Villager key={i} who={(['weaver', 'farmer', 'elder', 'drummer'] as const)[i]} x={x} y={1040} scale={0.85} facing={x < 960 ? 1 : -1} pose="armsUp" expr="happy" />)}</Camera>},
  {s: '019', r: () => { const f = F(); const y = lerp(f, 0, D(), 1010, 520); return <Camera z={[1.1, 1.3]} focus={[960, 650]} focus2={[960, 450]}><Day sky="night"><Anansi x={960} y={y} s={0.8} expr="determined" pose="climb" thread={1500} /></Day></Camera>; }},
  {s: '020', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 500]}><SkyBg sky="night" /><Web x={960} y={540} r={420} /><Anansi x={960} y={760} s={0.8} pose="climb" thread={900} expr="happy" /><Sparkle x={1150} y={400} s={1.3} at={10} /></Camera><Lesson n={2} text={tr('Өрмек жібі — болаттан берік')} at={10} /></>},
  {s: '021', r: () => { const f = F(); const k = lerp(f, 0, D(), 0, 1); return <Camera z={[1, 1]}><SkyBg sky="night" /><g transform={`translate(960,${1080 + k * 200}) scale(${0.55 - k * 0.35}) translate(-960,-1000)`}><Village sky="night" /></g><Clouds y={lerp(f, 0, D(), 1500, 900)} o={k} /><Anansi x={960} y={560} s={0.75} pose="climb" thread={1200} expr="determined" /></Camera>; }},
  {s: '022', r: () => { const f = F(); return <Camera z={[1, 1.08]} focus={[960, 500]}><Heaven><g opacity={lerp(f, 0, 30, 0, 1)}><Nyame x={960} y={380} s={0.8} smile={0.3} /></g><Pot x={960} y={960} s={0.9} glow={1} /><Anansi x={420} y={1000} s={0.75} expr="shock" /></Heaven></Camera>; }},
  {s: '023', r: () => <Camera z={[1.2, 1.25]} focus={[960, 420]}><Heaven><Nyame x={960} y={380} s={0.8} talk /><Pot x={960} y={960} s={0.9} glow={1} /></Heaven></Camera>},
  {s: '024', r: () => <Camera z={[1.3, 1.4]} focus={[600, 700]}><Heaven><Nyame x={1300} y={380} s={0.7} /><Pot x={1100} y={980} s={0.8} glow={1} /><Anansi x={600} y={1000} s={0.9} expr="happy" pose="armsUp" talk /></Heaven></Camera>},
  {s: '025', r: () => <Camera z={[1.1, 1.15]} focus={[960, 480]}><Heaven><Nyame x={960} y={380} s={0.8} talk />{[300, 1620].map((x, i) => <g key={i} opacity={0.35}><Villager who="elder" x={x} y={1000} scale={1.1} pose="armsUp" facing={i ? -1 : 1} expr="sad" /></g>)}<Pot x={960} y={960} s={0.9} glow={1} /></Heaven></Camera>},
  {s: '026', r: () => <Camera z={[1, 1.06]} focus={[960, 540]}><Heaven><Nyame x={960} y={380} s={0.8} talk /><Anansi x={450} y={1000} s={0.75} expr="sad" /></Heaven></Camera>},
  {s: '027', r: () => <Camera z={[1.4, 1.5]} focus={[600, 720]}><Heaven><Anansi x={600} y={1000} s={0.95} expr="smug" pose="point" talk item="banana" /><Pot x={1100} y={980} s={0.8} glow={1} /></Heaven></Camera>},
  {s: '028', r: () => { const f = F(); const a = wf('028', 'питон'), b = wf('028', 'араларын'), c = wf('028', 'барыс'); return <Camera z={[1, 1.04]} focus={[960, 500]}><Heaven><Nyame x={960} y={300} s={0.6} talk />
    {f >= a && <g transform={`translate(380,880) scale(${pop(f, a)})`}><circle r={190} fill="#FFF8EC" stroke="#1E1B3A" strokeWidth={6} /><Onini x={0} y={70} s={0.75} mode="coil" /></g>}
    {f >= b && <g transform={`translate(960,880) scale(${pop(f, b)})`}><circle r={190} fill="#FFF8EC" stroke="#1E1B3A" strokeWidth={6} /><Nest x={0} y={-110} s={0.8} /></g>}
    {f >= c && <g transform={`translate(1540,880) scale(${pop(f, c)})`}><circle r={190} fill="#FFF8EC" stroke="#1E1B3A" strokeWidth={6} /><Osebo x={-30} y={110} s={0.45} expr="angry" /></g>}</Heaven></Camera>; }},
  {s: '029', r: () => <Camera z={[1.3, 1.45]} focus={[960, 420]}><Heaven><Nyame x={960} y={380} s={0.8} talk eyes="wide" /><Pot x={960} y={960} s={0.9} glow={1} /></Heaven></Camera>},
  {s: '030', r: () => <Camera z={[1.3, 1.35]} focus={[700, 700]}><Heaven><Anansi x={700} y={1000} s={1} expr="happy" pose="armsUp" talk /><Nyame x={1400} y={380} s={0.6} /></Heaven></Camera>},
  {s: '031', r: () => { const f = F(); const hit = wf('031', 'төлейді'); return <Camera z={[1, 1.1]}><SkyBg sky="night" /><Anansi x={960} y={lerp(f, 0, hit, 300, 900)} s={0.8} expr="sneaky" thread={1200} pose="hold" />{f > hit && <Vignette k={0.7} color="#2A1236" />}</Camera>; }},
  // ── 3. Онини
  {s: '032', r: () => { const f = F(); return <Camera z={[1, 1.05]}><Savanna sky="dawn"><g transform={`translate(${lerp(f, 0, D(), -100, 500)},0)`}><PalmBranch x={-650} y={950} len={700} rot={-4} /><Anansi x={100} y={1010} s={0.8} pose="walk" expr="determined" /></g><Aso x={1300} y={1010} s={0.8} facing={-1} expr="neutral" /></Savanna></Camera>; }},
  {s: '033', r: () => <Camera z={[1.3, 1.4]} focus={[800, 680]}><Savanna sky="dawn"><PalmBranch x={150} y={980} len={600} /><Anansi x={800} y={1010} s={1} pose="think" talk expr="sneaky" /><Aso x={1200} y={1010} s={1} facing={-1} expr="neutral" /></Savanna></Camera>},
  {s: '034', r: () => <Camera z={[1, 1.1]} focus={[1200, 850]}><Rv><Onini x={1250} y={1000} s={0.9} mode="coil" /><Rays x={1250} y={700} o={0.25} /></Rv></Camera>},
  {s: '035', r: () => <Camera z={[1.2, 1.3]} focus={[700, 760]}><Rv><Onini x={1500} y={1000} s={0.7} mode="coil" /><PalmBranch x={0} y={1060} len={700} /><Anansi x={450} y={1060} s={0.85} expr="neutral" /><Aso x={800} y={1060} s={0.9} facing={1} pose="point" talk expr="smug" /></Rv></Camera>},
  {s: '036', r: () => <Camera z={[1.2, 1.3]} focus={[600, 760]}><Rv><Onini x={1500} y={1000} s={0.7} mode="coil" /><PalmBranch x={0} y={1060} len={700} /><Anansi x={450} y={1060} s={0.9} expr="smug" pose="shrug" talk /><Aso x={800} y={1060} s={0.9} facing={-1} expr="neutral" /></Rv></Camera>},
  {s: '037', r: () => { const f = F(); return <Camera z={[1.3, 1.4]} focus={[1400, 650]}><Rv><Onini x={1450} y={1000} s={0.9} mode="coil" facing={-1} talk expr="angry" lift={lerp(f, 0, 15, 0, 60)} /></Rv></Camera>; }},
  {s: '038', r: () => <Camera z={[1.2, 1.3]} focus={[700, 760]}><Rv><Onini x={1400} y={1000} s={0.8} mode="coil" facing={-1} expr="calm" /><PalmBranch x={0} y={1060} len={800} /><Anansi x={700} y={1060} s={0.9} expr="happy" pose="point" talk /></Rv></Camera>},
  {s: '039', r: () => <Camera z={[1.3, 1.35]} focus={[1350, 760]}><Rv><Onini x={1400} y={1000} s={0.85} mode="coil" facing={-1} talk expr="smug" /><Anansi x={700} y={1060} s={0.9} expr="sneaky" /></Rv></Camera>},
  {s: '040', r: () => { const f = F(); const k = lerp(f, 0, 40, 0, 1); return <Camera z={[1, 1.06]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={300 + 1250 * k} y={1010} s={1} mode="line" len={1250 * Math.max(0.3, k)} curl={1} expr="smug" /><Anansi x={180} y={1070} s={0.7} expr="sneaky" /></Rv></Camera>; }},
  {s: '041', r: () => <Camera z={[1.25, 1.3]} focus={[1400, 860]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} curl={1} /><Anansi x={1680} y={1070} s={0.75} facing={-1} pose="tie" talk expr="happy" /></Rv></Camera>},
  {s: '042', r: () => { const f = F(); const k = lerp(f, 0, D() - 10, 0, 1); return <Camera z={[1, 1.04]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} ties={k} expr="shock" /><Anansi x={1680 - k * 1300} y={1070} s={0.7} facing={-1} pose="tie" expr="sneaky" /></Rv></Camera>; }},
  {s: '043', r: () => <Camera z={[1.5, 1.6]} focus={[1450, 900]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} ties={1} talk expr="shock" /></Rv></Camera>},
  {s: '044', r: () => <Camera z={[1.2, 1.25]} focus={[1200, 800]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} ties={1} expr="angry" /><Anansi x={1100} y={900} s={0.8} pose="point" talk expr="smug" /></Rv></Camera>},
  {s: '045', r: () => <Camera z={[1.6, 1.7]} focus={[1500, 900]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} ties={1} talk expr="angry" /></Rv></Camera>},
  {s: '046', r: () => <Camera z={[1.3, 1.35]} focus={[1100, 760]}><Rv><PalmBranch x={300} y={1050} len={1300} /><Onini x={1550} y={1010} s={1} mode="line" len={1250} ties={1} expr="angry" /><Anansi x={1100} y={900} s={0.85} pose="shrug" talk expr="smug" /></Rv></Camera>},
  {s: '047', r: () => <><Camera z={[1, 1.06]}><Rv><Onini x={960} y={780} s={1.2} mode="coil" expr="smug" /></Rv></Camera><Lesson n={3} text={tr('Питон улы емес, қысып ұстайды')} at={8} /></>},
  {s: '048', r: () => <><Camera z={[1.1, 1.2]} focus={[960, 650]}><Rv><Onini x={960} y={760} s={1} mode="coil" expr="smug" lift={60} /><Burst x={960} y={450} at={6} /></Rv></Camera><Lesson n={4} text={tr('Мақтанған — алданады')} at={8} /></>},
];
export {Baobab, Banana, Ntikuma};
