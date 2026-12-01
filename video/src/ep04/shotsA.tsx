import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Yurt, Kazan} from '../lib/scenery';
import {Cave, Lake, Foam, Oba, LiftMountain} from '../lib/scenery3';
import {Lesson, Tal} from '../lib/scenery2';
import {IronPalace, Woodpile, Flames, Steam} from '../lib/scenery4';
import {Tostik, Guest} from '../lib/cast';
import {Shalkuyryk} from '../lib/cast2';
import {Epti, Zhelayaq, Saqqulaq, Tausogar, Koltauysar, Qyragy, TemirKhan, KesheKhan, Magpie, BapySon} from '../lib/cast3';
import {TemirQyzy, Samuryq, Baiterek} from '../lib/cast4';
import {Sparkle, Burst, Vignette, Rays, SpeedLines, Dust, Hearts} from '../lib/fx';
import {Big} from '../lib/Cards';
import {tr} from '../lib/i18n';
import {lerp, lerpN} from '../lib/util';
import {C} from '../lib/theme';
import {F, D, wf, AFTER} from './h';
import {Hero, Team} from '../ep03/common';
const UYurts: React.FC = () => <g>{[0, 1, 2, 3, 4].map((i) => <Yurt key={i} x={200 + i * 400} y={700 + (i % 2) * 20} scale={0.42} color="#B8AE9C" smoke={i % 2 === 0} />)}</g>;
const Crowd: React.FC<{y?: number; n?: number; expr?: 'happy' | 'shock' | 'sad'; x0?: number}> = ({y = 1040, n = 7, expr = 'happy', x0 = 150}) => <g>{Array.from({length: n}).map((_, i) => <Guest key={i} n={140 + i} x={x0 + i * 240} y={y + (i % 2) * 15} scale={0.82} expr={expr} pose={expr === 'happy' ? 'armsUp' : 'stand'} />)}</g>;
export const shotsA: ShotDef[] = [
  // ── 0
  {s: '001', r: () => <Camera z={[1, 1.06]}><Cave /><Tostik x={960} y={1000} scale={1.2} armor bowBack expr="sad" lookY={-1} /><Vignette k={0.5} /></Camera>},
  {s: '002', r: () => <Camera z={[1.1, 1.3]} focus={[960, 300]}><Cave /><g transform="translate(960,180)"><circle r={60} fill="#FFE8A3" opacity={0.7} /></g><Samuryq x={1300} y={420} s={0.25} wingsOpen={1} flap={1} /></Camera>},
  {s: '003', r: () => <Camera z={[1.2, 1.35]} focus={[1100, 520]} shake={[Math.round(D() * 0.5)]} shakeAmp={6}><Cave open /><Samuryq x={1150} y={1000} s={0.75} wingsOpen={1} angry /><Vignette k={0.4} color={C.redDark} /></Camera>},
  {s: '004', r: () => <Camera z={[1.3, 1.45]} focus={[960, 400]}><Cave open /><Baiterek x={960} y={1500} s={1.1} /></Camera>},
  {s: '005', r: () => <Camera z={[1, 1.05]}><Cave open /><Samuryq x={1300} y={900} s={0.6} wingsOpen={1} flap={0.5} /><Hero x={500} y={990} s={0.7} expr="determined" /></Camera>},
  {s: '005', t: AFTER('005'), r: () => <Cave dark={0.6} />},
  // ── 1. Ақ көбік, қызыл көбік
  {s: '006', r: () => <Camera z={[1.2, 1.35]} focus={[1150, 820]}><Cave open /><Lake x={1200} y={880} w={1300} level={0.35} underground /><Foam x={1150} y={880} color="#C0392B" k={0.9} /></Camera>},
  {s: '007', r: () => <Camera z={[1, 1.06]}><Cave open /><Lake x={1350} y={900} w={1000} level={0.35} underground /><Tostik x={600} y={1000} scale={1.2} armor bowBack expr="sad" pose="think" /></Camera>},
  {s: '008', w: 'Кенет', r: () => { const f = F(); const hit = wf('008', 'көтеріліп'); const k = lerp(f, hit, hit + 25, 0, 1); return <Camera z={[1, 1.08]} focus={[1200, 760]} shake={[hit]} shakeAmp={8}><Cave open /><Lake x={1250} y={900} w={1100} level={0.35} underground />{f >= hit && <g><Shalkuyryk x={lerp(k * 100, 0, 100, 1250, 900)} y={lerpN(k * 100, [0, 50, 100], [900, 820, 990])} scale={0.8} facing={-1} saddle /><Kazan x={lerp(k * 100, 0, 100, 1520, 1170)} y={lerpN(k * 100, [0, 50, 100], [920, 840, 1000])} scale={0.8} fire={false} /></g>}<Burst x={1250} y={860} at={hit} color="#BDEFF7" /></Camera>; }},
  {s: '009', r: () => <Camera z={[1.15, 1.25]} focus={[800, 560]}><Cave open /><Shalkuyryk x={1150} y={1000} scale={0.9} facing={-1} saddle /><Kazan x={1450} y={1000} scale={0.7} fire={false} /><Tostik x={750} y={1000} scale={1.4} armor bowBack expr="happy" talk pose="armsUp" /></Camera>},
  {s: '010', r: () => <Camera z={[1.3, 1.4]} focus={[1150, 620]}><Cave open /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle /><Kazan x={1450} y={1000} scale={0.6} fire={false} /></Camera>},
  {s: '011', r: () => { const f = F(); return <Camera z={[1.3, 1.4]} focus={[1150, 620]}><Cave open /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle head={f > D() * 0.6 ? 15 : -5} /><Kazan x={1450} y={1000} scale={0.6} fire={false} /></Camera>; }},
  {s: '012', r: () => <Camera z={[1.25, 1.35]} focus={[900, 560]}><Cave open /><Koltauysar x={900} y={1000} scale={1.5} expr="shock" talk pose="shrug" /></Camera>},
  {s: '013', r: () => <Camera z={[1, 1.05]}><Cave open /><UYurts /><Crowd y={1050} n={8} /></Camera>},
  {s: '014', r: () => <Camera z={[1.2, 1.3]} focus={[960, 560]}><Cave open dark={0.3} /><TemirKhan x={820} y={1000} scale={1.35} expr="smug" look_={1} /><KesheKhan x={1100} y={1000} scale={1.3} facing={-1} expr="smug" look_={-1} /><Vignette k={0.5} /></Camera>},
  // ── 2. Темір сарай
  {s: '015', r: () => <Camera z={[1.05, 1.12]} focus={[1100, 600]}><Cave open /><IronPalace x={1400} y={940} s={0.7} /><TemirKhan x={900} y={1000} scale={1.3} pose="armsUp" expr="happy" talk /></Camera>},
  {s: '016', r: () => <Camera z={[1, 1.1]} focus={[1000, 600]}><Cave open /><IronPalace x={1000} y={980} s={1.1} /><Sparkle x={1250} y={500} at={10} /></Camera>},
  {s: '017', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 540]}><Cave open /><Qyragy x={1050} y={1000} scale={1.5} facing={-1} pose="think" expr="sad" talk /></Camera>},
  {s: '018', r: () => <Camera z={[1.15, 1.25]} focus={[850, 560]}><Cave open /><IronPalace x={1500} y={950} s={0.7} /><Tostik x={850} y={1000} scale={1.45} armor bowBack expr="determined" talk pose="point" /></Camera>},
  {s: '019', w: 'Олар', r: () => { const f = F(); const hit = wf('019', 'сарт'); return <Camera z={[1.05, 1.15]} focus={[1000, 700]} shake={[hit]} shakeAmp={10}><Cave open /><IronPalace x={1000} y={980} s={1.1} />{f < hit && <Team n={6} x={1000} y={1000} s={0.5} gap={40} pose="walk" />}<Burst x={1000} y={830} at={hit} color={C.iron} /></Camera>; }},
  {s: '020', r: () => { const f = F(); return <Camera z={[1, 1.06]}><Cave open /><IronPalace x={960} y={980} s={1} heat={lerp(f, 0, D(), 0, 0.3)} /><Woodpile x={420} y={1000} s={1} /><Woodpile x={1500} y={1000} s={1} /><Flames x={960} y={1010} w={1500} h={200} k={lerp(f, D() * 0.5, D(), 0, 1)} /><KesheKhan x={250} y={1010} scale={1} pose="hold" expr="smug" /></Camera>; }},
  {s: '021', r: () => <Camera z={[1.2, 1.3]} focus={[900, 560]}><Cave open /><Flames x={1400} y={1010} w={900} h={260} /><KesheKhan x={900} y={1000} scale={1.45} pose="armsUp" expr="smug" talk /></Camera>},
  {s: '022', r: () => { const f = F(); return <Camera z={[1, 1.06]} shake={[0, 20, 40]} shakeAmp={3}><Cave open /><IronPalace x={960} y={980} s={1} heat={lerp(f, 0, D(), 0.4, 1)} /><Flames x={960} y={1010} w={1600} h={280} /></Camera>; }},
  {s: '023', r: () => <Camera z={[1.25, 1.35]} focus={[960, 560]}><rect x={-700} y={-300} width={3300} height={1700} fill="#6A2A1A" /><Rays x={960} y={540} o={0.15} color="#FF8A3A" /><Epti x={960} y={1000} scale={1.5} pose="shrug" expr="shock" talk sweat /></Camera>},
  {s: '024', r: () => <Camera z={[1.2, 1.3]} focus={[900, 560]}><rect x={-700} y={-300} width={3300} height={1700} fill="#6A2A1A" /><Tostik x={850} y={1000} scale={1.45} armor bowBack expr="determined" talk pose="point" sweat /><Tausogar x={1350} y={1000} scale={0.9} facing={-1} expr="determined" /></Camera>},
  {s: '025', w: 'Таусоғар', r: () => { const f = F(); const hit = wf('025', 'тепті'); return <Camera z={[1, 1.08]} focus={[960, 700]} shake={[hit]} shakeAmp={16}><Cave open /><IronPalace x={960} y={980} s={1} heat={1} door={f >= hit ? lerp(f, hit, hit + 8, 0.5, 1) : 0} /><Flames x={960} y={1010} w={1600} h={260} />{f >= hit && <Tausogar x={960} y={1000} scale={0.55} pose="punch" expr="determined" />}<Burst x={960} y={850} at={hit} color={C.iron} /></Camera>; }},
  {s: '026', r: () => <Camera z={[1.2, 1.3]} focus={[900, 560]}><Cave open /><Flames x={1400} y={1010} w={900} h={260} /><Tostik x={800} y={1000} scale={1.45} armor bowBack expr="determined" talk pose="point" /><Koltauysar x={1150} y={1000} scale={1.3} facing={-1} expr="smug" /></Camera>},
  {s: '027', w: 'Көлтауысардың', r: () => { const f = F(); const hit = wf('027', 'сөнді'); return <Camera z={[1, 1.06]}><Cave open /><IronPalace x={1100} y={980} s={0.9} heat={lerp(f, 0, hit, 1, 0.2)} door={1} /><Flames x={1100} y={1010} w={1500} h={260} k={lerp(f, 0, hit, 1, 0)} />
    {f > 5 && <path d={`M 560 640 Q 900 ${560 - Math.sin(f * 0.5) * 20} 1500 900`} stroke="#5FB3D6" strokeWidth={lerp(f, 5, 20, 10, 60)} fill="none" strokeLinecap="round" opacity={f < hit + 10 ? 0.85 : 0} />}<Koltauysar x={450} y={1000} scale={1.2} pose="hug" expr="smug" /><Steam x={1100} y={980} w={1200} k={lerp(f, hit, hit + 10, 0, 1)} /></Camera>; }},
  {s: '028', r: () => { const f = F(); return <Camera z={[1, 1.06]}><Cave open /><IronPalace x={960} y={980} s={1} heat={0.1} door={1} /><Steam x={960} y={980} w={1400} k={1} /><Team n={6} x={lerp(f, 0, D(), 900, 1700)} y={1030} s={0.75} gap={150} pose="walk" /><Hero x={lerp(f, 0, D(), 500, 1000)} y={1010} s={0.65} walk={1} /></Camera>; }},
  {s: '029', r: () => <><Camera z={[1, 1.04]}><Cave open /><Team n={6} x={1700} y={1000} s={0.8} gap={240} pose="armsUp" /><Hero x={300} y={990} s={0.6} expr="happy" /></Camera><Lesson n={1} text={tr('Бірлікке қақпан шыдамайды')} at={6} /></>},
  // ── 3. Уәде
  {s: '030', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><Cave open /><TemirKhan x={800} y={1000} scale={1.35} pose="cry" expr="sad" /><KesheKhan x={1100} y={1000} scale={1.3} facing={-1} pose="shrug" expr="sad" /></Camera>},
  {s: '031', r: () => <Camera z={[1.2, 1.3]} focus={[1100, 540]}><Cave open /><UYurts /><TemirKhan x={1100} y={1000} scale={1.5} facing={-1} pose="shrug" expr="sad" talk /></Camera>},
  {s: '032', r: () => { const f = F(); return <Camera z={[1, 1.06]}><Cave open /><TemirKhan x={lerp(f, 0, D(), 1400, 1100)} y={1000} scale={1.2} facing={-1} pose="walk" expr="sad" /><Tostik x={700} y={1000} scale={1.2} armor bowBack expr="neutral" /></Camera>; }},
  {s: '033', r: () => <Camera z={[1.2, 1.3]} focus={[1100, 540]}><Cave open /><TemirKhan x={1100} y={1000} scale={1.5} facing={-1} pose="hug" expr="sad" talk /></Camera>},
  {s: '034', r: () => <Camera z={[1, 1.05]}><Cave open /><Tausogar x={1500} y={1000} scale={0.85} facing={-1} pose="handsHips" expr="angry" /><Team n={3} x={1200} y={1010} s={0.75} gap={120} facing={-1} expr="neutral" /><Tostik x={700} y={1000} scale={1.2} armor bowBack expr="neutral" /><TemirKhan x={450} y={1000} scale={1.1} pose="hug" expr="sad" /></Camera>},
  {s: '035', r: () => <Camera z={[1.15, 1.25]} focus={[900, 560]}><Cave open /><Rays x={900} y={500} o={0.2} /><Tostik x={850} y={1000} scale={1.45} armor bowBack expr="happy" talk pose="hug" /><TemirKhan x={1250} y={1000} scale={1.3} facing={-1} pose="hug" expr="happy" tears /></Camera>},
  {s: '036', r: () => <><Camera z={[1, 1.04]}><Cave open /><Tostik x={760} y={1000} scale={1.2} armor bowBack pose="hug" expr="happy" /><TemirKhan x={1150} y={1000} scale={1.2} facing={-1} pose="hug" expr="happy" /></Camera><Lesson n={2} text={tr('Кешіре біл')} at={6} /></>},
  {s: '037', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><Cave open /><UYurts /><TemirQyzy x={1100} y={1000} scale={1.3} facing={-1} pose="hug" expr="sad" tears /><TemirKhan x={800} y={1000} scale={1.25} pose="hug" expr="sad" tears /></Camera>},
  {s: '038', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 450]}><Cave open /><TemirQyzy x={1050} y={1000} scale={1.4} facing={-1} pose="cry" expr="sad" talk tears /></Camera>},
  {s: '039', r: () => <Camera z={[1.15, 1.25]} focus={[900, 560]}><Cave open /><Tostik x={800} y={1000} scale={1.4} armor bowBack expr="happy" talk pose="hold" /><TemirQyzy x={1200} y={1000} scale={1.25} facing={-1} expr="sad" /></Camera>},
  {s: '040', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Cave open /><Hero x={lerp(f, 0, D(), 700, 1000)} y={990} s={0.7} walk={1} /><TemirQyzy x={lerp(f, 0, D(), 400, 700)} y={1000} scale={1} pose="walk" expr="sad" /><Epti x={lerp(f, 0, D(), 1150, 1300)} y={1000} scale={1} pose="walk" expr="smug" /></Camera>; }},
  {s: '041', r: () => <Camera z={[1.25, 1.35]} focus={[1000, 560]}><Cave open /><Epti x={1050} y={1000} scale={1.5} facing={-1} pose="hug" expr="smug" talk /><g opacity={0.6}><TemirQyzy x={1550} y={1000} scale={1.1} facing={-1} expr="neutral" /></g></Camera>},
  {s: '042', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave open /><Rays x={850} y={500} o={0.2} /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="determined" talk pose="point" /></Camera>},
  {s: '043', r: () => <><Camera z={[1, 1.04]}><Cave open /><Hero x={900} y={990} s={0.75} walk={1} /><TemirQyzy x={500} y={1000} scale={1} pose="walk" expr="happy" /></Camera><Lesson n={3} text={tr('Уәдеңді оңашада да бұзба')} at={6} /></>},
  // ── 4. Қоштасу
  {s: '044', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Cave open /><Hero x={lerp(f, 0, D(), 500, 1300, (t) => t)} y={990} s={0.65} walk={1} /><Team n={6} x={lerp(f, 0, D(), 350, 1150, (t) => t)} y={1000} s={0.55} gap={80} pose="walk" /></Camera>; }},
  {s: '045', r: () => <Camera z={[1, 1.05]}><Cave open /><Team n={6} x={1700} y={1000} s={0.8} gap={230} expr="sad" facing={-1} /><Hero x={350} y={990} s={0.65} expr="sad" /></Camera>},
  {s: '046', r: () => <Camera z={[1.25, 1.35]} focus={[1100, 540]}><Cave open /><Oba x={1100} y={1100} s={1.2} /><Qyragy x={1100} y={1000} scale={1.5} facing={-1} pose="hug" expr="sad" talk /></Camera>},
  {s: '047', r: () => { const f = F(); const d = D(); return <Camera z={[1, 1.05]}><Cave open />{f < d / 2 ? <g><Oba x={1200} y={900} s={1} /><Qyragy x={1200} y={680} scale={0.95} facing={-1} pose="wave" expr="sad" /></g> : <g><Lake x={1200} y={900} w={1000} level={0.8} underground /><Koltauysar x={1500} y={980} scale={1.05} facing={-1} pose="wave" expr="sad" /></g>}<Hero x={lerp(f, 0, d, 300, 700)} y={990} s={0.65} walk={1} /></Camera>; }},
  {s: '048', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 560]}><Cave open /><Lake x={1100} y={900} w={1100} level={0.8} underground /><Koltauysar x={1050} y={1000} scale={1.5} facing={-1} pose="hug" expr="sad" talk tears /></Camera>},
  {s: '049', r: () => { const f = F(); return <Camera z={[1.1, 1.2]} focus={[960, 560]} shake={[Math.round(D() * 0.5)]} shakeAmp={5}><Cave open /><LiftMountain x={1400} y={700} s={0.6} /><Tausogar x={1050} y={1000} scale={0.9} facing={-1} pose="hug" expr="happy" /><Tostik x={880} y={990} scale={1.15} armor bowBack expr={f > D() * 0.5 ? 'shock' : 'happy'} sweat={f > D() * 0.5} pose="hug" /></Camera>; }},
  {s: '050', r: () => <Camera z={[1.2, 1.3]} focus={[1050, 460]}><Cave open /><Tausogar x={1050} y={1000} scale={0.95} facing={-1} pose="shrug" expr="sad" talk /></Camera>},
  {s: '051', r: () => { const f = F(); const d = D(); return <Camera z={[1, 1.05]}><Cave open />{f < d / 2 ? <Saqqulaq x={1100} y={960} scale={1.2} rot={-82} expr="sad" /> : <Zhelayaq x={1100} y={1000} scale={1.25} facing={-1} pose="hold" expr="sad" stones />}</Camera>; }},
  {s: '052', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 540]}><Cave open /><Zhelayaq x={1050} y={1000} scale={1.5} facing={-1} pose="wave" expr="happy" talk stones /></Camera>},
  {s: '053', r: () => <Camera z={[1.2, 1.3]} focus={[1200, 560]}><Cave open /><Tal x={1350} y={950} s={1.1} dry /><Magpie x={1170} y={600} /><Magpie x={1460} y={560} facing={-1} /><Epti x={1100} y={1000} scale={1.3} expr="happy" lookY={-1} /></Camera>},
  {s: '054', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 540]}><Cave open /><Tal x={1350} y={950} s={1.1} dry /><Magpie x={1460} y={560} facing={-1} /><Epti x={1050} y={1000} scale={1.5} facing={-1} pose="wave" expr="happy" talk /></Camera>},
  {s: '055', r: () => <Camera z={[1, 1.05]}><Cave open /><Rays x={500} y={600} o={0.15} /><Tostik x={500} y={1000} scale={1.2} armor bowBack expr="sad" talk pose="hug" /><Team n={6} x={1750} y={1000} s={0.7} gap={210} pose="wave" expr="happy" facing={-1} /></Camera>},
  {s: '056', r: () => <><Camera z={[1, 1.04]}><Cave open /><Hero x={960} y={990} s={0.75} walk={1} expr="sad" /><g opacity={0.35}><Team n={6} x={1700} y={1000} s={0.6} gap={200} facing={-1} pose="wave" /></g></Camera><Lesson n={4} text={tr('Достың жақсылығын ұмытпа')} at={6} /></>},
];
