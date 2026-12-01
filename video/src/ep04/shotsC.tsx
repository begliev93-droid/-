import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Steppe, Yurt} from '../lib/scenery';
import {Cave} from '../lib/scenery3';
import {Lesson, Bulaq, Tal} from '../lib/scenery2';
import {LightHole, Ropes} from '../lib/scenery4';
import {Tostik} from '../lib/cast';
import {Shalkuyryk, Kenzhekey} from '../lib/cast2';
import {Kunke, Baiterek, Samuryq, Feather, StoneWitch, Shoiyn, Bektory} from '../lib/cast4';
import {Zhalmauyz} from '../lib/cast2';
import {Sparkle, Burst, Vignette, Rays, SpeedLines, Hearts} from '../lib/fx';
import {Big} from '../lib/Cards';
import {tr} from '../lib/i18n';
import {lerp} from '../lib/util';
import {C} from '../lib/theme';
import {F, D, wf} from './h';
import {Hero} from '../ep03/common';
const Ground: React.FC<{children?: React.ReactNode}> = ({children}) => <><Cave open /><Baiterek x={1300} y={1050} s={0.95} /><Bulaq x={600} y={1000} s={0.9} />{children}</>;
// жер үсті: степь у тесіктің аузы (тесік — тёмная яма в земле слева)
const Hole: React.FC<{x?: number}> = ({x = 420}) => <g><ellipse cx={x} cy={1010} rx={150} ry={36} fill="#1A1410" stroke={C.ink} strokeWidth={6} /></g>;
const Up: React.FC<{sky?: 'day' | 'sunset' | 'night'; children?: React.ReactNode; bush?: boolean}> = ({sky = 'day', children, bush = true}) => <><Steppe sky={sky} /><rect x={-700} y={660} width={3300} height={800} fill="#7FA84A" opacity={sky === 'night' ? 0 : 0.45} /><Hole />{bush && <Tal x={1650} y={1000} s={0.9} />}{children}</>;
// полёт вверх: Самұрық с седоками
const Flight: React.FC<{y: number; flap?: number; fold?: boolean}> = ({y, flap = 1, fold}) => <g><Samuryq x={960} y={y} s={0.6} flap={flap} wingsOpen={fold ? 0.15 : 1} /><Tostik x={900} y={y - 230} scale={0.55} armor bowBack expr="determined" pose="sit" /><Kunke x={1030} y={y - 225} scale={0.5} pose="sit" expr="shock" /></g>;
const Dark: React.FC<{k?: number}> = ({k = 1}) => <rect x={-700} y={-300} width={3300} height={1700} fill="#0E0C14" opacity={k} />;
export const shotsC: ShotDef[] = [
  {s: '119', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Camera>},
  {s: '120', r: () => <Camera z={[1.2, 1.3]} focus={[850, 540]}><Ground><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="sad" talk pose="point" lookY={-1} /></Ground></Camera>},
  {s: '121', r: () => { const f = F(); const d = D(); const t = Math.min(1, f / (d * 0.5)); return <Camera z={[1, 1.05]} focus={[1050, 700]}><Ground><Samuryq x={1150} y={1000} s={0.6} wingsOpen={0.6} bow={0.8} /><Tostik x={lerp(t, 0, 1, 700, 1100)} y={lerp(t, 0, 1, 1000, 780)} scale={0.6} armor bowBack pose={t < 1 ? 'walk' : 'sit'} expr="happy" /><Kunke x={lerp(t, 0, 1, 550, 1230)} y={lerp(t, 0, 1, 1000, 785)} scale={0.55} pose={t < 1 ? 'walk' : 'sit'} expr="shock" />{f > d * 0.6 && <Shalkuyryk x={1170} y={1120} scale={0.45} saddle head={20} />}</Ground></Camera>; }},
  {s: '122', w: 'Сосын', r: () => { const f = F(); const hit = wf('122', 'қақты'); return <Camera z={[0.9, 0.95]} focus={[1000, 650]} shake={[hit]} shakeAmp={10}><Cave open /><Baiterek x={1300} y={1100} s={0.95} bend={f >= hit ? Math.sin((f - hit) * 0.3) * 8 * Math.max(0, 1 - (f - hit) / 40) : 0} /><Bulaq x={600} y={1000} s={0.9} /><Flight y={lerp(f, hit, hit + 30, 1000, 880)} flap={f >= hit ? 1 : 0} /></Camera>; }},
  {s: '123', r: () => { const f = F(); return <Camera z={[1, 1]}><Dark k={lerp(f, 0, D(), 0.6, 0.95)} /><SpeedLines dir={-1} /><Flight y={760} /></Camera>; }},
  {s: '124', r: () => { const f = F(); return <Camera z={[1, 1.15]} focus={[960, 300]}><Dark /><LightHole x={960} y={180} r={90} k={lerp(f, 0, D(), 0.4, 1)} /><Flight y={900} /></Camera>; }},
  {s: '125', w: 'Самұрық', r: () => { const f = F(); const hit = wf('125', 'өтті'); return <Camera z={[1.1, 1.2]} focus={[960, 400]}><Dark /><LightHole x={960} y={200} r={110} /><Flight y={lerp(f, 0, hit + 6, 1000, 200)} fold={f < hit + 6} /><Burst x={960} y={200} at={hit} color="#FFE8A3" /></Camera>; }},
  {s: '126', r: () => { const f = F(); return <><Camera z={[1.25, 1.4]} focus={[900, 560]}><Up><Rays x={1560} y={150} o={0.4} /><Tostik x={900} y={1000} scale={1.5} armor bowBack expr={f > D() * 0.4 ? 'happy' : 'shock'} lookY={-1} /></Up></Camera><rect x={0} y={0} width={1920} height={1080} fill="#FFF8DC" opacity={lerp(f, 0, 20, 0.9, 0)} /></>; }},
  {s: '127', r: () => <Camera z={[1, 1.05]}><Up><Rays x={1560} y={150} o={0.3} /><Samuryq x={1550} y={1000} s={0.75} wingsOpen={0.3} /><Shalkuyryk x={1000} y={1000} scale={0.9} facing={-1} saddle /><Tostik x={700} y={1000} scale={1.2} armor bowBack expr="happy" pose="armsUp" talk /></Up></Camera>},
  {s: '128', r: () => { const f = F(); const d = D(); return <Camera z={[1.1, 1.25]} focus={[900, 760]}><Up><Shalkuyryk x={1250} y={1000} scale={0.9} facing={-1} saddle /><Tostik x={900} y={1000} scale={1.3} armor bowBack pose={f < d * 0.5 ? 'stand' : 'sit'} expr="happy" />{f > d * 0.5 && <ellipse cx={980} cy={900} rx={36} ry={20} fill="#6A4A2A" />}</Up></Camera>; }},
  {s: '129', r: () => <Camera z={[1.35, 1.45]} focus={[900, 560]}><Up><Tostik x={900} y={1000} scale={1.5} armor bowBack pose="hold" expr="happy" talk tears /><ellipse cx={985} cy={840} rx={40} ry={22} fill="#6A4A2A" /></Up></Camera>},
  {s: '130', r: () => <Camera z={[1.4, 1.55]} focus={[900, 520]}><Up sky="sunset"><Tostik x={900} y={1000} scale={1.5} armor bowBack pose="hug" expr="sad" tears /><ellipse cx={900} cy={640} rx={36} ry={18} fill="#6A4A2A" opacity={0.85} /></Up></Camera>},
  {s: '131', r: () => <><Camera z={[1, 1.04]}><Up sky="sunset"><Tostik x={900} y={1000} scale={1.2} armor bowBack pose="sit" expr="happy" /></Up></Camera><Lesson n={9} text={tr('Туған жердің қадірін біл')} at={6} /></>},
  {s: '132', r: () => { const f = F(); return <Camera z={[1.25, 1.35]} focus={[1050, 640]}><Up><Shalkuyryk x={1050} y={1000} scale={1.1} facing={-1} saddle talk={f < D() * 0.7 ? 1 : 0} head={f > D() * 0.7 ? 55 : 0} /><Tostik x={650} y={1000} scale={1.2} armor bowBack expr="happy" /></Up></Camera>; }},
  {s: '133', r: () => { const f = F(); const d = D(); return <Camera z={[1.2, 1.3]} focus={[1150, 600]}><Up><Samuryq x={1400} y={1000} s={0.75} wingsOpen={0.4} bow={0.5} /><Tostik x={750} y={1000} scale={1.2} armor bowBack expr="shock" pose={f > d * 0.6 ? 'hold' : 'stand'} />{f > d * 0.4 && <Feather x={lerp(f, d * 0.4, d * 0.7, 1150, 860)} y={lerp(f, d * 0.4, d * 0.7, 760, 860)} s={0.6} glow />}</Up></Camera>; }},
  {s: '134', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Up><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Up><Feather x={520} y={640} s={0.9} glow /></Camera>},
  {s: '135', r: () => <Camera z={[1.55, 1.65]} focus={[930, 600]}><Up><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} angry /></Up><Vignette k={0.3} /></Camera>},
  {s: '136', r: () => <Camera z={[1.3, 1.4]} focus={[900, 560]}><Up><Tostik x={900} y={1000} scale={1.5} armor bowBack pose="hug" expr="determined" talk /><Feather x={980} y={800} s={0.5} glow rot={-60} /></Up></Camera>},
  {s: '137', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Up><Samuryq x={lerp(f, 0, D(), 1200, 1700)} y={lerp(f, 0, D(), 700, 60)} s={lerp(f, 0, D(), 0.5, 0.15)} flap={1} /><Tostik x={700} y={1000} scale={1.2} armor bowBack pose="wave" expr="happy" lookY={-1} /><Shalkuyryk x={1000} y={1000} scale={0.85} saddle /><Kunke x={450} y={1000} scale={1.05} pose="wave" expr="happy" /></Up></Camera>; }},
  {s: '138', r: () => <><Camera z={[1.2, 1.3]} focus={[960, 520]}><Up><Feather x={960} y={560} s={1.1} glow rot={-30} /></Up></Camera><Lesson n={10} text={tr('Сенімді сақта')} at={6} /></>},
  // ── 10. Бекторы мен Шойынқұлақ
  {s: '139', r: () => <Camera z={[1, 1.06]}><Steppe sky="sunset" /><Yurt x={1300} y={720} scale={0.8} color="#3E1F4E" /><Vignette k={0.4} /></Camera>},
  {s: '140', r: () => <Camera z={[1.1, 1.2]} focus={[1000, 600]}><Steppe sky="night" /><Bektory x={1150} y={1000} scale={1.3} facing={-1} expr="angry" pose="handsHips" /><Zhalmauyz x={750} y={1000} scale={1.15} expr="shock" pose="cane" /><Vignette k={0.4} color="#2A1236" /></Camera>},
  {s: '141', r: () => <Camera z={[1.3, 1.45]} focus={[1100, 520]} shake={[8]} shakeAmp={5}><Steppe sky="night" /><Bektory x={1100} y={1000} scale={1.5} facing={-1} expr="angry" pose="point" talk /><Rays x={1100} y={480} color="#8E44AD" o={0.25} /></Camera>},
  {s: '142', w: 'Бекторы', r: () => { const f = F(); const hit = wf('142', 'айналдырды'); return <Camera z={[1.1, 1.15]} focus={[850, 600]} shake={[hit]} shakeAmp={8}><Steppe sky="night" /><Bektory x={1250} y={1000} scale={1.25} facing={-1} expr="angry" pose="point" />{f < hit + 4 ? <Zhalmauyz x={800} y={1000} scale={1.15} expr="shock" pose="cry" /> : <StoneWitch x={800} y={1000} s={1.15} />}<Burst x={800} y={700} at={hit} color="#8E44AD" /></Camera>; }},
  {s: '143', r: () => { const f = F(); const d = D(); return <Camera z={[1, 1.1]} focus={[960, 500]}><Steppe sky="night" /><StoneWitch x={500} y={1000} s={0.9} /><Shoiyn x={1050} y={1000} scale={1} facing={-1} expr="angry" pose={f > d * 0.6 ? 'armsUp' : 'stand'} /></Camera>; }},
  {s: '144', r: () => <Camera z={[1.3, 1.4]} focus={[900, 520]}><Steppe sky="night" /><Bektory x={900} y={1000} scale={1.5} expr="smug" pose="point" talk /></Camera>},
  {s: '145', r: () => <Camera z={[1.1, 1.2]} focus={[1000, 550]}><Steppe sky="night" /><Bektory x={700} y={1000} scale={1.3} expr="angry" pose="point" talk /><Shoiyn x={1250} y={1000} scale={0.85} facing={-1} expr="neutral" /></Camera>},
  {s: '146', r: () => { const f = F(); const d = D(); const sky = f < d / 3 ? 'night' : f < d * 2 / 3 ? 'day' : 'sunset'; return <Camera z={[1, 1.05]}><Steppe sky={sky} /><Hole /><Shoiyn x={800} y={1000} scale={0.85} pose="sit" expr="neutral" /><Big text={['1', '2', '5'][Math.min(2, Math.floor((f / d) * 3))] + tr(' жыл')} y={170} at={0} color={C.cream} /></Camera>; }},
  {s: '147', r: () => <Camera z={[1, 1.04]}><Up sky="sunset"><Tostik x={900} y={1000} scale={1.2} armor bowBack pose="sit" expr="happy" /><Shalkuyryk x={1250} y={1000} scale={0.85} facing={-1} saddle head={55} /></Up></Camera>},
  {s: '148', r: () => { const f = F(); return <Camera z={[1.05, 1.15]} focus={[900, 850]}><Up sky="sunset"><Tostik x={900} y={1000} scale={1.2} armor bowBack rot={lerp(f, 0, D() * 0.5, 0, -82)} expr="sleepy" /></Up></Camera>; }},
  {s: '149', r: () => <Camera z={[1.4, 1.55]} focus={[900, 900]}><Up sky="sunset"><Tostik x={900} y={1000} scale={1.2} armor bowBack rot={-82} expr="sleepy" /></Up></Camera>},
  {s: '150', r: () => { const f = F(); return <Camera z={[1.3, 1.45]} focus={[1600, 820]}><Up sky="sunset" bush={false}><Shoiyn x={1650} y={lerp(f, 0, D() * 0.6, 1400, 1230)} scale={0.75} facing={-1} expr="angry" /><Tal x={1650} y={1060} s={1.7} /></Up><Vignette k={0.4} /></Camera>; }},
  {s: '151', w: 'Сосын', r: () => { const f = F(); const hit = wf('151', 'созылды'); return <Camera z={[1.1, 1.25]} focus={[1050, 800]}><Up sky="sunset" bush={false}><Tostik x={900} y={1000} scale={1.2} armor bowBack rot={-82} expr="sleepy" /><Shoiyn x={lerp(f, 0, hit, 1550, 1250)} y={1000} scale={0.75} facing={-1} expr="angry" pose={f >= hit ? 'hug' : 'walk'} /></Up><Vignette k={0.45} /></Camera>; }},
  {s: '152', r: () => <Camera z={[1.3, 1.4]} focus={[700, 560]} shake={[4]} shakeAmp={4}><Up sky="sunset"><Kunke x={700} y={1000} scale={1.5} pose="cry" expr="shock" talk /></Up></Camera>},
  {s: '153', r: () => <Camera z={[1.05, 1.12]} focus={[1000, 700]}><Up sky="sunset"><Shalkuyryk x={700} y={1000} scale={0.95} saddle neigh kick={1} /><Tostik x={1050} y={1000} scale={1.2} armor bowBack rot={-82} expr="sleepy" /><Shoiyn x={1300} y={1000} scale={0.75} facing={-1} expr="angry" pose="hug" /><Ropes x={1050} y={960} s={0.8} /></Up></Camera>},
  {s: '154', w: 'Шойынқұлақ', r: () => { const f = F(); const hit = wf('154', 'жөнелді'); return <Camera z={[1, 1.04]}><Up sky="sunset"><Shoiyn x={f < hit ? 1100 : lerp(f, hit, hit + 60, 1100, 2400)} y={1000} scale={0.75} facing={1} expr="smug" pose={f < hit ? 'hold' : 'run'} /><g transform={`translate(${(f < hit ? 1100 : lerp(f, hit, hit + 60, 1100, 2400)) - 10},${1000 - 330})`}><Tostik x={0} y={0} scale={0.6} armor rot={-90} expr="sleepy" /><Ropes x={0} y={-20} s={0.5} /></g><Kunke x={500} y={1000} scale={1} pose="cry" expr="shock" /></Up></Camera>; }},
  {s: '155', r: () => <Camera z={[1.3, 1.4]} focus={[960, 380]}><Steppe sky="sunset" /><Shoiyn x={960} y={1000} scale={1} expr="smug" talk pose="hold" /></Camera>},
  {s: '156', r: () => <><Camera z={[1, 1.04]}><Up sky="sunset"><Kunke x={600} y={1000} scale={1.05} pose="cry" expr="sad" tears /><Shalkuyryk x={950} y={1000} scale={0.85} saddle head={30} /></Up><Vignette k={0.4} /></Camera><Lesson n={11} text={tr('Жеңген сәтте де сақ бол')} at={6} /></>},
  // ── финал
  {s: '157', r: () => <Camera z={[1, 1.1]} focus={[960, 540]}><Steppe sky="night" /><Feather x={960} y={540} s={1.3} glow /><Vignette k={0.5} /></Camera>},
  {s: '158', r: () => <Camera z={[1, 1.04]}><Up sky="sunset"><Kunke x={450} y={1000} scale={1.05} pose="wave" expr="happy" /><Tostik x={800} y={1000} scale={1.2} armor bowBack expr="happy" /><Shalkuyryk x={1150} y={1000} scale={0.85} saddle /></Up></Camera>},
  {s: '159', r: () => <Camera z={[1, 1.05]}><Steppe sky="day" /><Hero x={900} y={990} s={0.75} expr="happy" /><Rays x={960} y={200} o={0.2} /></Camera>},
  {s: '160', r: () => <Camera z={[1, 1.05]}><Ground><Tostik x={800} y={1000} scale={1.15} armor bowBack expr="happy" pose="hug" /><Kunke x={1050} y={1000} scale={1} facing={-1} expr="happy" /></Ground></Camera>},
  {s: '161', r: () => <Camera z={[1, 1.06]}><Up><Samuryq x={1350} y={400} s={0.3} flap={1} /><Tostik x={800} y={1000} scale={1.2} armor bowBack pose="sit" expr="happy" /><Feather x={980} y={760} s={0.6} glow /></Up></Camera>},
  {s: '162', r: () => <><Camera z={[1, 1.04]}><Steppe sky="sunset" /><Tostik x={960} y={1000} scale={1.3} armor bowBack expr="neutral" pose="think" /></Camera>
    <g transform="translate(420,400)"><circle r={190} fill="#2A1E3A" stroke={C.ink} strokeWidth={10} /><clipPath id="c162a"><circle r={180} /></clipPath><g clipPath="url(#c162a)"><g transform="translate(-960,-720)"><Cave open /><BapyGirl /></g></g></g>
    <g transform="translate(1500,400)"><circle r={190} fill="#F2A65A" stroke={C.ink} strokeWidth={10} /><clipPath id="c162b"><circle r={180} /></clipPath><g clipPath="url(#c162b)"><g transform="translate(-960,-720)"><Steppe sky="sunset" /><Kenzhekey home x={960} y={1000} scale={1.3} expr="sad" /></g></g></g></>},
  {s: '163', r: () => <Camera z={[1, 1.04]}><Steppe sky="sunset" /><Tostik x={700} y={1000} scale={1.2} armor bowBack expr="happy" pose="point" /><Kunke x={1050} y={1000} scale={1} facing={-1} expr="happy" /></Camera>},
  {s: '164', r: () => <><Camera z={[1, 1.06]}><Steppe sky="night" /><Shoiyn x={1300} y={1000} scale={0.9} facing={-1} expr="smug" /><Kenzhekey home x={500} y={1000} scale={1.2} expr="sad" pose="think" /></Camera><Big text={tr('5-бөлім жақында')} y={170} at={10} color={C.gold} /></>},
  {s: '165', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Steppe sky="day" /><Samuryq x={lerp(f, 0, D(), 300, 1700)} y={300} s={0.35} flap={1} /><Hero x={900} y={990} s={0.75} expr="happy" talk={1} /></Camera>; }},
];
import {BapyDaughter} from '../lib/cast3';
const BapyGirl: React.FC = () => <BapyDaughter x={960} y={1000} scale={1.3} expr="happy" />;
