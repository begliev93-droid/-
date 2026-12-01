import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Cave, SnakePalace, PalaceInside} from '../lib/scenery3';
import {Lesson, Bulaq} from '../lib/scenery2';
import {Storm} from '../lib/scenery4';
import {Steppe} from '../lib/scenery';
import {Kenzhekey} from '../lib/cast2';
import {Tostik} from '../lib/cast';
import {Shalkuyryk} from '../lib/cast2';
import {BapyKhan, BapySon, BapyDaughter} from '../lib/cast3';
import {TemirQyzy, Kunke, Guide, Baiterek, Chick, Aidahar, Samuryq} from '../lib/cast4';
import {Arrow} from '../lib/scenery';
import {Sparkle, Burst, Vignette, Rays, SpeedLines, Hearts} from '../lib/fx';
import {Big} from '../lib/Cards';
import {tr} from '../lib/i18n';
import {lerp, lerpN} from '../lib/util';
import {C} from '../lib/theme';
import {F, D, wf} from './h';
import {Hero} from '../ep03/common';
// гнездо на вершине байтерека: при s=1, x=960, y=1500 → гнездо в (960,470)
const Nest: React.FC<{open?: boolean; happy?: boolean; n?: number}> = ({open, happy, n = 3}) => <g>{Array.from({length: n}).map((_, i) => <Chick key={i} x={860 + i * 100} y={470} s={0.55} open={open} happy={happy} name={'ch' + i} facing={i === 2 ? -1 : 1} />)}</g>;
const TreeTop: React.FC<{open?: boolean; happy?: boolean; bend?: number}> = ({open, happy, bend}) => <><Cave open /><Baiterek x={960} y={1500} s={1} bend={bend} /><Nest open={open} happy={happy} /></>;
const Ground: React.FC<{children?: React.ReactNode}> = ({children}) => <><Cave open /><Baiterek x={1300} y={1050} s={0.95} /><Bulaq x={600} y={1000} s={0.9} />{children}</>;
export const shotsB: ShotDef[] = [
  // ── 5. Бапы ханның сыйы
  {s: '057', r: () => <Camera z={[1, 1.05]}><PalaceInside /><BapySon x={1300} y={1000} scale={1.15} facing={-1} expr="happy" /><TemirQyzy x={1050} y={1000} scale={1.1} facing={1} expr="happy" /><Tostik x={650} y={1000} scale={1.2} armor bowBack expr="happy" pose="point" /><Hearts x={1180} y={560} /></Camera>},
  {s: '058', r: () => <Camera z={[1.15, 1.25]} focus={[1150, 560]}><PalaceInside /><BapyKhan x={1150} y={1000} scale={1.45} facing={-1} pose="armsUp" expr="happy" talk /><BapyDaughter x={1500} y={1000} scale={1.2} facing={-1} expr="happy" /></Camera>},
  {s: '059', r: () => <Camera z={[1, 1.04]}><rect x={-700} y={-300} width={3300} height={1700} fill={C.indigo} /><Rays x={960} y={540} o={0.15} /><Tostik x={960} y={1000} scale={1.35} armor bowBack expr="neutral" pose="think" /></Camera>},
  {s: '060', r: () => <><Camera z={[1, 1.04]}><rect x={-700} y={-300} width={3300} height={1700} fill={C.indigo} /><Rays x={960} y={540} o={0.15} /><Tostik x={960} y={1000} scale={1.35} armor bowBack expr="neutral" pose="think" look_={-1} /></Camera>
    <g transform="translate(420,400)"><circle r={190} fill="#1E2A22" stroke={C.ink} strokeWidth={10} /><clipPath id="c60a"><circle r={180} /></clipPath><g clipPath="url(#c60a)"><g transform="translate(-960,-720)"><PalaceInside /><BapyDaughter x={960} y={1000} scale={1.3} expr="happy" /></g></g></g>
    <g transform="translate(1500,400)"><circle r={190} fill="#E8B04B" stroke={C.ink} strokeWidth={10} /><clipPath id="c60b"><circle r={180} /></clipPath><g clipPath="url(#c60b)"><g transform="translate(-960,-720)"><Steppe sky="sunset" /><Kenzhekey home x={960} y={1000} scale={1.3} pose="think" expr="sad" /></g></g></g></>},
  {s: '061', r: () => <Camera z={[1.2, 1.3]} focus={[850, 540]}><PalaceInside /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="determined" talk pose="hug" rot={6} /></Camera>},
  {s: '062', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><PalaceInside /><Rays x={850} y={300} o={0.2} color="#FFE8A3" /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="determined" talk pose="point" lookY={-1} /></Camera>},
  {s: '063', r: () => { const f = F(); return <Camera z={[1.1, 1.2]} focus={[1100, 600]}><PalaceInside /><BapyKhan x={1150} y={1000} scale={1.4} facing={-1} pose={f > D() * 0.6 ? 'hug' : 'sit'} rot={f > D() * 0.6 ? 18 : 0} expr="sad" /><Tostik x={700} y={1000} scale={1.25} armor bowBack expr="shock" /></Camera>; }},
  {s: '064', r: () => <Camera z={[1.25, 1.35]} focus={[1150, 540]}><PalaceInside /><Rays x={1150} y={520} o={0.2} color="#5FE3D0" /><BapyKhan x={1150} y={1000} scale={1.5} facing={-1} pose="hug" expr="happy" talk /></Camera>},
  {s: '065', r: () => <><Camera z={[1, 1.04]}><PalaceInside /><Tostik x={760} y={1000} scale={1.25} armor bowBack expr="happy" pose="hug" /><BapyKhan x={1160} y={1000} scale={1.25} facing={-1} pose="hug" rot={14} expr="happy" /></Camera><Lesson n={5} text={tr('Адалдық — жарыңа да, сөзіңе де')} at={6} /></>},
  {s: '066', r: () => <Camera z={[1, 1.06]}><Cave open /><SnakePalace x={1550} y={800} s={0.6} /><BapyKhan x={1250} y={1000} scale={1.15} facing={-1} pose="point" expr="happy" />{[0, 1, 2].map((i) => <Guide key={i} n={i} x={500 + i * 140} y={1000} scale={1} expr="neutral" />)}<Kunke x={900} y={1000} scale={1.05} expr="shock" /></Camera>},
  {s: '067', r: () => <Camera z={[1.25, 1.35]} focus={[960, 500]}><Cave open /><Kunke x={960} y={1000} scale={1.5} pose="hug" expr="happy" talk /></Camera>},
  {s: '068', r: () => <Camera z={[1.2, 1.3]} focus={[1150, 540]}><Cave open /><BapyKhan x={1150} y={1000} scale={1.5} facing={-1} pose="wave" expr="sad" talk /></Camera>},
  // ── 6. Қиын жол
  {s: '069', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Cave dark={0.3} /><Hero x={lerp(f, 0, D(), 400, 1100, (t) => t)} y={990} s={0.65} walk={1} expr="tired" /><Kunke x={lerp(f, 0, D(), 200, 900, (t) => t)} y={1000} scale={0.95} pose="walk" expr="tired" />{[0, 1].map((i) => <Guide key={i} n={i} x={lerp(f, 0, D(), 1300 + i * 140, 2000 + i * 140, (t) => t)} y={1000} scale={0.95} pose="walk" expr="tired" />)}</Camera>; }},
  {s: '070', r: () => { const f = F(); return <Camera z={[1, 1.05]}><Cave dark={0.3} />{[0, 1, 2].map((i) => <Guide key={i} n={i} x={lerp(f, i * 10, D(), 900 + i * 150, 200 + i * 150)} y={1000} scale={0.95} facing={-1} pose="walk" expr="tired" />)}<Hero x={1400} y={990} s={0.65} expr="sad" /></Camera>; }},
  {s: '071', r: () => <Camera z={[1.05, 1.12]} focus={[960, 640]}><Cave dark={0.35} /><Hero x={1000} y={990} s={0.75} expr="tired" /><Kunke x={650} y={1000} scale={1.1} pose="walk" expr="tired" /><Vignette k={0.5} /></Camera>},
  {s: '072', r: () => <Camera z={[1.3, 1.45]} focus={[960, 640]}><Cave dark={0.35} /><Tostik x={960} y={1000} scale={1.45} armor bowBack expr="sad" pose="hold" item="cup" /><Vignette k={0.5} /></Camera>},
  {s: '073', r: () => <Camera z={[1.15, 1.25]} focus={[960, 620]}><Cave dark={0.35} /><Tostik x={800} y={1000} scale={1.35} armor bowBack expr="happy" pose="point" item="cup" /><Kunke x={1150} y={1000} scale={1.25} facing={-1} expr="shock" /></Camera>},
  {s: '074', r: () => <Camera z={[1.25, 1.35]} focus={[1100, 520]}><Cave dark={0.35} /><Kunke x={1100} y={1000} scale={1.5} facing={-1} pose="hold" item="cup" expr="sad" talk /></Camera>},
  {s: '075', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave dark={0.35} /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="happy" talk pose="handsHips" /></Camera>},
  {s: '076', r: () => <Camera z={[1.3, 1.4]} focus={[1100, 520]}><Cave dark={0.3} /><Rays x={1100} y={520} o={0.15} /><Kunke x={1100} y={1000} scale={1.5} facing={-1} pose="hug" expr="happy" tears /></Camera>},
  {s: '077', r: () => <Camera z={[1.2, 1.3]} focus={[960, 640]}><Cave dark={0.35} /><Kunke x={960} y={1000} scale={1.4} pose="sit" expr="tired" talk sweat /></Camera>},
  {s: '078', r: () => { const f = F(); return <Camera z={[1, 1.05]}><Cave dark={0.3} /><Hero x={lerp(f, 0, D(), 700, 1200, (t) => t)} y={990} s={0.7} walk={1} expr="happy" pose="sit" /><Tostik x={lerp(f, 0, D(), 450, 950, (t) => t)} y={1000} scale={1.05} armor bowBack pose="walk" expr="tired" /></Camera>; }},
  {s: '079', r: () => <><Camera z={[1, 1.04]}><Cave dark={0.25} /><Tostik x={800} y={1000} scale={1.2} armor bowBack pose="walk" expr="determined" /><Shalkuyryk x={1150} y={990} scale={0.8} saddle /></Camera><Lesson n={6} text={tr('Әлсізге иығыңды бер')} at={6} /></>},
  // ── 7. Бәйтерек пен айдаһар
  {s: '080', r: () => <Camera z={[1, 1.08]} focus={[1000, 560]}><Ground><Hero x={250} y={990} s={0.6} walk={1} expr="tired" /></Ground></Camera>},
  {s: '081', r: () => <Camera z={[1.05, 1.12]} focus={[1000, 800]}><Ground><Tostik x={1100} y={960} scale={1.05} armor rot={-80} expr="sleepy" /><Kunke x={900} y={970} scale={1} rot={-80} expr="sleepy" /><Shalkuyryk x={700} y={990} scale={0.75} saddle head={40} /></Ground></Camera>},
  {s: '082', r: () => <Camera z={[1.2, 1.3]} focus={[960, 480]}><TreeTop open /></Camera>},
  {s: '083', r: () => <Camera z={[1.1, 0.95]} focus={[960, 900]} focus2={[960, 520]}><TreeTop open /><Tostik x={960} y={1600} scale={1} armor rot={-80} expr="shock" lookY={-1} /></Camera>},
  {s: '084', r: () => <Camera z={[1.5, 1.6]} focus={[960, 420]}><TreeTop open /></Camera>},
  {s: '085', r: () => { const f = F(); return <Camera z={[0.9, 0.95]} focus={[960, 700]}><TreeTop open /><Aidahar x={1010} y={lerp(f, 0, D(), 1250, 720)} s={0.9} rot={-85} /></Camera>; }},
  {s: '086', r: () => <Camera z={[1.3, 1.45]} focus={[980, 620]} shake={[10]} shakeAmp={4}><TreeTop open /><Aidahar x={1010} y={690} s={0.9} rot={-85} /><Vignette k={0.4} color={C.redDark} /></Camera>},
  {s: '087', r: () => <Camera z={[1.15, 1.25]} focus={[800, 560]}><Ground><Tostik x={800} y={1000} scale={1.45} armor pose="shoot" bow expr="determined" lookY={-1} /></Ground></Camera>},
  {s: '088', w: 'Айдаһардың', r: () => { const f = F(); const hit = wf('088', 'тартып'); return <Camera z={[0.9, 0.95]} focus={[960, 700]} shake={[hit + 8]} shakeAmp={8}><TreeTop open /><Aidahar x={1010} y={690} s={0.9} rot={-85} />{f >= hit && f < hit + 8 && <Arrow x={lerp(f, hit, hit + 8, 700, 1010)} y={lerp(f, hit, hit + 8, 1300, 690)} angle={-63} />}<Burst x={1010} y={690} at={hit + 8} color={C.red} /></Camera>; }},
  {s: '089', r: () => { const f = F(); const d = D(); return <Camera z={[0.9, 0.95]} focus={[960, 700]} shake={[Math.round(d * 0.6)]} shakeAmp={14}><TreeTop /><Aidahar x={lerp(f, 0, d * 0.6, 1010, 1500)} y={lerp(f, 0, d * 0.6, 690, 1420)} s={0.9} rot={lerp(f, 0, d * 0.6, -85, -10)} dead={f > d * 0.3} /></Camera>; }},
  {s: '090', r: () => <Camera z={[1.5, 1.6]} focus={[960, 420]}><TreeTop open happy /><Sparkle x={960} y={360} at={6} /></Camera>},
  {s: '091', r: () => <Camera z={[1.05, 1.12]} focus={[1000, 800]}><Ground><Aidahar x={1500} y={1020} s={0.5} dead /><Tostik x={1000} y={960} scale={1.05} armor rot={-80} expr="happy" /></Ground></Camera>},
  {s: '092', r: () => { const f = F(); return <Camera z={[1.3, 1.4]} focus={[960, 470]}><TreeTop happy /><Tostik x={1250} y={620} scale={0.6} armor pose="point" item="cup" expr="happy" /></Camera>; }},
  {s: '093', r: () => <Camera z={[1.5, 1.6]} focus={[960, 420]}><TreeTop open happy /></Camera>},
  // ── 8. Самұрық
  {s: '094', r: () => <Camera z={[1.1, 1.2]} focus={[1000, 800]} shake={[6]} shakeAmp={4}><Ground><Tostik x={1000} y={960} scale={1.1} armor rot={-70} expr="shock" /></Ground></Camera>},
  {s: '095', r: () => <Camera z={[1, 1.05]} shake={[0, 25, 50]} shakeAmp={4}><Ground><Tostik x={900} y={1000} scale={1.1} armor pose="cry" expr="shock" /></Ground><Storm /></Camera>},
  {s: '096', r: () => { const f = F(); return <Camera z={[1, 1.06]}><Ground /><Samuryq x={lerp(f, 0, D(), 1900, 1300)} y={lerp(f, 0, D(), 300, 500)} s={0.35} flap={1} /><Storm k={0.8} /></Camera>; }},
  {s: '097', r: () => { const f = F(); return <Camera z={[0.75, 0.8]} focus={[1100, 500]} shake={[Math.round(D() * 0.4)]} shakeAmp={12}><Cave open /><Baiterek x={1300} y={1350} s={1} bend={lerp(f, D() * 0.3, D() * 0.6, 0, -6)} /><Samuryq x={1300} y={lerp(f, 0, D() * 0.4, 0, 320)} s={0.55} flap={lerp(f, 0, D() * 0.5, 1, 0)} /><Storm k={0.5} hail={false} /></Camera>; }},
  {s: '098', r: () => <><Camera z={[1, 1.1]} focus={[960, 540]}><Cave open /><Samuryq x={960} y={1000} s={0.85} wingsOpen={1} /></Camera><Big text={tr('САМҰРЫҚ')} y={160} at={wf('098', 'Самұрық')} color={C.gold} /></>},
  {s: '099', r: () => <Camera z={[0.7, 0.75]} focus={[960, 400]}><Cave open /><Samuryq x={960} y={900} s={1.25} wingsOpen={1} /><Tostik x={960} y={1040} scale={0.4} armor expr="shock" /></Camera>},
  {s: '100', r: () => { const f = F(); const d = D(); return <Camera z={[1.45, 1.6]} focus={f < d * 0.5 ? [840, 680] : [1080, 700]}><Cave open /><Samuryq x={960} y={1000} s={0.85} wingsOpen={0.7} /></Camera>; }},
  {s: '101', w: 'Самұрық', r: () => { const f = F(); const hit = wf('101', 'ұмтылды'); return <Camera z={[1, 1.08]} shake={[hit]} shakeAmp={10}><Ground><Tostik x={900} y={1000} scale={1.15} armor pose="cry" expr="shock" /></Ground><Samuryq x={lerp(f, hit - 10, hit + 12, 1500, 1250)} y={lerp(f, hit - 10, hit + 12, 760, 900)} s={0.55} angry flap={f >= hit ? 1 : 0} /></Camera>; }},
  {s: '102', r: () => <Camera z={[1.5, 1.6]} focus={[960, 420]}><TreeTop open /><Vignette k={0.3} /></Camera>},
  {s: '103', r: () => <Camera z={[1, 1.05]} focus={[1100, 600]}><Ground><Tostik x={800} y={1000} scale={1.1} armor pose="hold" expr="shock" /></Ground><Samuryq x={1300} y={900} s={0.55} wingsOpen={1} /></Camera>},
  {s: '104', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]} shake={[4]} shakeAmp={6}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.8} angry talk={1} /></Camera>},
  {s: '105', r: () => <Camera z={[1.2, 1.3]} focus={[850, 540]}><Ground><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="determined" talk pose="hug" /></Ground></Camera>},
  {s: '106', r: () => <Camera z={[1.2, 1.3]} focus={[850, 540]}><Ground><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="smug" talk pose="point" lookY={-1} /></Ground></Camera>},
  {s: '107', r: () => <Camera z={[1.5, 1.6]} focus={[960, 420]}><TreeTop open happy /></Camera>},
  {s: '108', r: () => { const f = F(); return <Camera z={[1.4, 1.55]} focus={[960, 620]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.8} humanEyesClosed={f > D() * 0.5} /></Camera>; }},
  {s: '109', r: () => { const f = F(); return <Camera z={[1, 1.06]} focus={[1000, 640]}><Ground><Tostik x={800} y={1000} scale={1.15} armor expr="shock" /></Ground><Samuryq x={1250} y={980} s={0.55} wingsOpen={0.4} bow={lerp(f, 0, D() * 0.6, 0, 1)} /></Camera>; }},
  {s: '110', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} tears /></Camera>},
  {s: '111', r: () => <><Camera z={[1, 1.04]}><Ground><Tostik x={800} y={1000} scale={1.15} armor pose="hug" expr="happy" /></Ground><Samuryq x={1300} y={980} s={0.55} wingsOpen={0.4} bow={0.6} /></Camera><Lesson n={7} text={tr('Ашуға асықпа — алдымен тыңда')} at={6} /></>},
  {s: '112', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Camera>},
  {s: '113', r: () => <><Camera z={[1.4, 1.55]} focus={[930, 640]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Camera><g transform="translate(1500,380)"><circle r={200} fill="#2A2440" stroke={C.ink} strokeWidth={10} /><clipPath id="c113"><circle r={190} /></clipPath><g clipPath="url(#c113)"><g transform="scale(0.4) translate(-960,-620)"><TreeTop open /><Aidahar x={1010} y={690} s={0.9} rot={-85} /></g></g></g></>},
  {s: '114', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} tears /><Vignette k={0.35} /></Camera>},
  {s: '115', r: () => <Camera z={[1, 1.04]}><Ground /><Samuryq x={1300} y={500} s={0.4} flap={1} /><Storm k={0.6} hail={false} /></Camera>},
  {s: '116', r: () => <Camera z={[1.6, 1.7]} focus={[870, 560]}><Cave open /><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} tears /></Camera>},
  {s: '117', r: () => <Camera z={[1, 1.06]} focus={[960, 500]}><TreeTop happy /><Samuryq x={1300} y={700} s={0.45} wingsOpen={0.6} /><Hearts x={960} y={380} /></Camera>},
  {s: '118', r: () => <><Camera z={[1, 1.04]}><Ground><Tostik x={800} y={1000} scale={1.15} armor expr="happy" /></Ground><Samuryq x={1250} y={980} s={0.55} wingsOpen={0.4} /></Camera><Lesson n={8} text={tr('Жақсылық өзі сөйлейді')} at={6} /></>},
];
