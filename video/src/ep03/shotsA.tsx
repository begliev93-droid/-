import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Steppe} from '../lib/scenery';
import {Cave, SnakePalace, PalaceInside, LiftMountain, Lake, Oba} from '../lib/scenery3';
import {Lesson, Tal} from '../lib/scenery2';
import {Tostik} from '../lib/cast';
import {Kenzhekey, Shalkuyryk} from '../lib/cast2';
import {BapyKhan, BapyWife, BapySon, BapyDaughter, Servant, Epti, Zhelayaq, Snake, Magpie, Saqqulaq} from '../lib/cast3';
import {Saiga} from '../lib/animals';
import {Sparkle, Burst, Vignette, Rays, SpeedLines, Dust, Hearts} from '../lib/fx';
import {Big} from '../lib/Cards';
import {tr} from '../lib/i18n';
import {lerp, lerpN} from '../lib/util';
import {C} from '../lib/theme';
import {F, D, wf, AFTER} from './h';
import {Hero} from './common';
const BLACK = {color: '#2A2A2A', spots: '#E8E8E8'}; const GREY = {color: '#8A8F96'}; const YELLOW = {color: '#D9B23A'};
export const shotsA: ShotDef[] = [
  // ── 0
  {s: '001', r: () => <Camera z={[1, 1.08]}><Cave /><Hero x={960} y={1000} s={0.85} expr="shock" look={-1} /></Camera>},
  {s: '002', r: () => <Camera z={[1.05, 1.2]} focus={[960, 600]}><Cave open /><SnakePalace x={960} y={900} s={1.1} /><Snake x={1000} y={1000} s={0.5} {...BLACK} hiss name="d1" /></Camera>},
  {s: '003', r: () => <Camera z={[1.3, 1.45]} focus={[1150, 740]}><Cave /><Hero x={960} y={1000} s={1} talk={0.8} expr="neutral" /></Camera>},
  {s: '004', r: () => <Camera z={[1.2, 1.35]} focus={[960, 560]}><Cave open /><SnakePalace x={1400} y={900} s={0.9} /><Tostik x={800} y={1000} scale={1.4} armor bowBack expr="determined" look_={1} /></Camera>},
  {s: '005', r: () => <Camera z={[1, 1.05]}><Cave open /><Hero x={600} y={990} s={0.7} /><Epti x={950} y={1000} scale={0.9} expr="happy" /><Zhelayaq x={1100} y={1000} scale={0.9} expr="happy" stones /><Big text="7" x={1500} y={600} at={10} size={220} color={C.gold} /></Camera>},
  {s: '005', t: AFTER('005'), r: () => <Cave dark={0.6} />},
  // ── 1. Жер асты
  {s: '006', r: () => { const f = F(); return <Camera z={[1, 1.05]}><Steppe sky="dusk" ground="desert" /><g transform={`translate(960,${lerp(f, 0, D(), 250, 820)}) rotate(${f * 4})`}><Hero x={0} y={150} s={0.6} expr="shock" /></g><SpeedLines dir={1} /></Camera>; }},
  {s: '007', r: () => <Camera z={[1.1, 1.0]} focus={[960, 400]} focus2={[960, 620]}><Cave /><g opacity={0.9}><Shalkuyryk x={1200} y={1000} scale={0.8} facing={-1} saddle /></g><Tostik x={800} y={950} scale={1.15} rot={-60} armor expr="shock" lookY={-1} /></Camera>},
  {s: '008', r: () => <Camera z={[1.6, 1.9]} focus={[700, 900]}><Cave /><Sparkle x={700} y={860} at={10} /></Camera>},
  {s: '009', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="shock" talk look_={1} /></Camera>},
  {s: '010', r: () => <Camera z={[1.3, 1.4]} focus={[1150, 600]}><Cave /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle /></Camera>},
  {s: '011', r: () => <Camera z={[1.05, 1.12]} focus={[960, 640]}><Cave open /><SnakePalace x={1500} y={760} s={0.5} /><Shalkuyryk x={900} y={1000} scale={0.9} talk={1} saddle /><Tostik x={600} y={1000} scale={1.25} armor bowBack expr="neutral" /></Camera>},
  {s: '012', r: () => <Camera z={[1.3, 1.4]} focus={[1150, 600]}><Cave /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle /><Snake x={600} y={1000} s={0.35} {...BLACK} name="d2" /></Camera>},
  {s: '013', r: () => <Camera z={[1.3, 1.4]} focus={[1150, 600]}><Cave /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle head={20} /></Camera>},
  {s: '014', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="sad" talk pose="shrug" sweat /></Camera>},
  {s: '015', r: () => <Camera z={[1.3, 1.4]} focus={[1150, 600]}><Cave /><Shalkuyryk x={1050} y={1000} scale={1} facing={-1} talk={1} saddle /><Big text="6?" x={700} y={400} at={4} size={120} /></Camera>},
  // ── 2. Жылан орда
  {s: '016', r: () => { const f = F(); return <Camera z={[1, 1.08]} focus={[960, 640]}><Cave open /><SnakePalace x={1250} y={900} s={1} /><Hero x={lerp(f, 0, D(), 300, 650, (t) => t)} y={990} s={0.7} walk={1} /></Camera>; }},
  {s: '017', r: () => { const f = F(); return <Camera z={[1, 1.06]} focus={[1100, 640]}><Cave open /><SnakePalace x={1250} y={900} s={1} /><Shalkuyryk x={500} y={990} scale={0.75} saddle /><Tostik x={lerp(f, 0, D(), 750, 1180)} y={1000} scale={1.05} pose="walk" armor bowBack expr="determined" /></Camera>; }},
  {s: '018', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><PalaceInside /><Tostik x={700} y={1000} scale={1.35} pose="hug" armor bowBack rot={8} expr="happy" /></Camera>},
  {s: '019', w: 'Екі', r: () => { const f = F(); const hit = wf('019', 'тұра'); return <Camera z={[1.1, 1.2]} focus={[960, 640]} shake={[hit]} shakeAmp={6}><PalaceInside /><Snake x={450} y={1000} s={0.6} {...BLACK} rise={f >= hit ? 140 : 0} hiss={f >= hit} name="b1" /><Snake x={1500} y={1000} s={0.6} facing={-1} {...BLACK} rise={f >= hit ? 140 : 0} hiss={f >= hit} name="b2" /><Tostik x={960} y={1000} scale={1.2} armor bowBack expr="neutral" /></Camera>; }},
  {s: '020', r: () => <Camera z={[1.3, 1.45]} focus={[960, 520]}><PalaceInside /><Tostik x={960} y={1000} scale={1.55} armor bowBack expr="determined" /></Camera>},
  {s: '021', r: () => { const f = F(); return <Camera z={[1.05, 1.12]} focus={[960, 640]}><PalaceInside /><Snake x={lerp(f, 0, D(), 1700, 1250)} y={1000} s={0.45} facing={-1} {...GREY} name="g1" /><Snake x={lerp(f, 0, D(), 1800, 1400)} y={1030} s={0.42} facing={-1} {...GREY} name="g2" /><Tostik x={850} y={1000} scale={1.25} pose="walk" armor bowBack expr="determined" /></Camera>; }},
  {s: '022', r: () => { const f = F(); const d = D(); const k = (f / d) * 2 % 1; return <Camera z={[1.3, 1.4]} focus={[960, 560]}><PalaceInside /><Tostik x={960} y={1000} scale={1.55} armor bowBack expr="shock" sweat />
    <g transform={`translate(${lerpN(k * 100, [0, 50, 100], [1020, 980, 940])},${lerpN(k * 100, [0, 50, 100], [700, 620, 880])}) rotate(${k * 360})`}><Snake x={0} y={0} s={0.22} {...GREY} name="g3" len={300} /></g></Camera>; }},
  {s: '023', r: () => <Camera z={[1.45, 1.6]} focus={[960, 500]}><PalaceInside /><Tostik x={960} y={1000} scale={1.6} armor bowBack expr="happy" sweat /><Snake x={1100} y={830} s={0.2} {...GREY} name="g4" len={300} /></Camera>},
  {s: '024', r: () => { const f = F(); return <Camera z={[1.05, 1.15]} focus={[1300, 700]}><PalaceInside /><Tostik x={1100} y={1000} scale={1.2} pose="sit" armor bowBack expr="neutral" /><Snake x={1700} y={780} s={0.8} facing={-1} {...YELLOW} rise={lerp(f, 0, D(), 0, 180)} name="y1" /><Snake x={1800} y={800} s={0.75} facing={-1} {...YELLOW} rise={lerp(f, 0, D(), 0, 150)} name="y2" /></Camera>; }},
  {s: '025', w: 'Ұзақ', r: () => { const f = F(); const hit = wf('025', 'адамға'); return <Camera z={[1.05, 1.15]} focus={[1400, 640]}><PalaceInside />{f < hit ? <g><Snake x={1700} y={780} s={0.8} facing={-1} {...YELLOW} rise={180} name="y1" /><Snake x={1800} y={800} s={0.75} facing={-1} {...YELLOW} rise={150} name="y2" /></g> : <g><BapyKhan x={1450} y={800} scale={1.2} facing={-1} pose="sit" expr="smug" /><BapyWife x={1700} y={800} scale={1.15} facing={-1} pose="sit" expr="happy" /></g>}<Burst x={1550} y={560} at={hit} color="#5FE3D0" /><Sparkle x={1550} y={560} at={hit} s={1.5} /><Tostik x={1000} y={1000} scale={1.2} pose="sit" armor bowBack expr="shock" look_={1} /></Camera>; }},
  {s: '026', r: () => <Camera z={[1.25, 1.35]} focus={[1300, 560]}><PalaceInside /><BapyKhan x={1300} y={1000} scale={1.5} facing={-1} pose="armsUp" expr="happy" talk /></Camera>},
  {s: '027', r: () => { const f = F(); const d = D(); const half = Math.round(d * 0.5); return <Camera z={[1, 1.06]}><PalaceInside />{f < half ? <g><Snake x={500} y={1000} s={0.45} {...GREY} name="g1" /><Snake x={700} y={1020} s={0.42} {...GREY} name="g2" /></g> : <g><BapySon x={520} y={1000} scale={1.1} expr="happy" /><BapyDaughter x={720} y={1000} scale={1.1} expr="happy" /></g>}<Burst x={620} y={700} at={half} color="#5FE3D0" />
    {f < d * 0.75 ? <g><Snake x={1250} y={1000} s={0.45} {...BLACK} name="b1" /><Snake x={1550} y={1000} s={0.45} {...BLACK} name="b2" /></g> : <g><Servant n={1} x={1300} y={1000} scale={1.05} facing={-1} pose="hug" expr="neutral" /><Servant n={2} x={1550} y={1000} scale={1.05} facing={-1} pose="hug" expr="neutral" /></g>}<Burst x={1420} y={700} at={Math.round(d * 0.75)} color="#5FE3D0" /></Camera>; }},
  {s: '028', r: () => <Camera z={[1, 1.05]}><PalaceInside /><BapyKhan x={760} y={1000} scale={1.15} pose="handsHips" expr="smug" /><BapyWife x={960} y={1000} scale={1.1} expr="happy" /><BapySon x={1160} y={1000} scale={1.05} expr="happy" /><BapyDaughter x={1340} y={1000} scale={1.05} expr="happy" /><Tostik x={400} y={1000} scale={1.1} armor bowBack expr="happy" /></Camera>},
  {s: '029', r: () => <Camera z={[1.25, 1.35]} focus={[1250, 560]}><PalaceInside /><BapyKhan x={1250} y={1000} scale={1.5} facing={-1} pose="point" expr="neutral" talk /></Camera>},
  {s: '030', r: () => <Camera z={[1.3, 1.4]} focus={[1250, 540]}><PalaceInside /><Rays x={1250} y={520} o={0.2} color="#5FE3D0" /><BapyKhan x={1250} y={1000} scale={1.55} facing={-1} pose="hug" expr="happy" talk /></Camera>},
  {s: '031', r: () => <><Camera z={[1, 1.04]}><PalaceInside /><Tostik x={960} y={1000} scale={1.3} pose="sit" armor bowBack expr="determined" /></Camera><Lesson n={1} text={tr('Қорқынышты сабырмен жең')} at={6} /></>},
  {s: '032', r: () => <><Camera z={[1, 1.04]}><PalaceInside /><Tostik x={760} y={1000} scale={1.25} pose="hug" rot={8} armor bowBack expr="happy" /><BapyKhan x={1200} y={1000} scale={1.25} facing={-1} pose="hug" expr="happy" /></Camera><Lesson n={2} text={tr('Әдеп — ең қымбат қару')} at={6} /></>},
  // ── 3. Тапсырма
  {s: '033', r: () => <Camera z={[1, 1.05]}><PalaceInside /><Tostik x={700} y={1030} scale={1.15} pose="sit" armor expr="happy" item="cup" /><BapySon x={1000} y={1030} scale={1.05} pose="sit" expr="happy" /><BapyKhan x={1300} y={1030} scale={1.15} facing={-1} pose="sit" expr="happy" item="cup" /></Camera>},
  {s: '034', r: () => <Camera z={[1.05, 1.12]} focus={[960, 620]}><Cave open /><BapyKhan x={1150} y={1000} scale={1.25} facing={-1} pose="point" expr="neutral" /><Tostik x={750} y={1000} scale={1.25} armor bowBack expr="neutral" /></Camera>},
  {s: '035', r: () => <><Camera z={[1.25, 1.35]} focus={[1200, 560]}><Cave open /><BapyKhan x={1200} y={1000} scale={1.5} facing={-1} pose="think" expr="sad" talk /></Camera><g transform="translate(560,420)"><circle r={180} fill="#2A2440" stroke={C.ink} strokeWidth={10} /><clipPath id="tk1"><circle r={170} /></clipPath><g clipPath="url(#tk1)"><g transform="translate(-960,-760) scale(1)"><Cave open /><BapyDaughter x={960} y={1000} scale={1.2} expr="happy" /></g></g></g></>},
  {s: '036', r: () => <Camera z={[1.25, 1.35]} focus={[1200, 560]}><Cave open /><BapyKhan x={1200} y={1000} scale={1.5} facing={-1} pose="shrug" expr="angry" talk /></Camera>},
  {s: '037', r: () => <Camera z={[1.2, 1.3]} focus={[800, 540]}><Cave open /><Tostik x={800} y={1000} scale={1.5} armor bowBack expr="sad" talk pose="hug" /><g transform="translate(1350,380)"><circle r={170} fill={C.cream} stroke={C.ink} strokeWidth={10} /><clipPath id="kz1"><circle r={160} /></clipPath><g clipPath="url(#kz1)"><g transform="translate(-960,-720)"><Steppe sky="sunset" /><Kenzhekey home x={960} y={1000} scale={1.2} expr="sad" pose="think" /></g></g></g></Camera>},
  {s: '038', r: () => <Camera z={[1.25, 1.35]} focus={[1200, 560]}><Cave open /><Rays x={1200} y={400} o={0.25} color="#FFE8A3" /><BapyKhan x={1200} y={1000} scale={1.5} facing={-1} pose="point" expr="smug" talk /></Camera>},
  {s: '039', r: () => <Camera z={[1.15, 1.2]} focus={[960, 560]} shake={[6]} shakeAmp={5}><Cave open /><Tostik x={800} y={1000} scale={1.35} pose="hug" armor bowBack expr="determined" talk /><BapyKhan x={1130} y={1000} scale={1.35} facing={-1} pose="hug" expr="happy" /></Camera>},
  {s: '040', r: () => { const f = F(); return <><Camera z={[1, 1.03]}><Cave open /><Hero x={lerp(f, 0, D(), 400, 1500, (t) => t)} y={990} s={0.7} walk={1} /></Camera><Big text={tr('7 АЙЛЫҚ ЖОЛ')} y={150} at={8} size={84} color={C.gold} /></>; }},
  // ── 4. Жеті жолдас
  {s: '041', r: () => { const f = F(); return <Camera z={[1, 1.06]} focus={[1100, 640]}><Cave open /><Tal x={1350} y={900} s={0.9} dry /><Epti x={1250} y={1000} scale={1.05} facing={-1} expr="smug" /><Hero x={lerp(f, 0, D(), 300, 650, (t) => t)} y={990} s={0.7} walk={1} /></Camera>; }},
  {s: '042', r: () => { const f = F(); return <Camera z={[1.3, 1.45]} focus={[1300, 600]}><Cave open /><Tal x={1350} y={950} s={1.1} dry /><Magpie x={1170} y={600} tailOff={f > D() * 0.6} /><Magpie x={1460} y={560} facing={-1} tail="#3A1E2A" /><Epti x={1250} y={1000} scale={1.2} pose="point" expr="smug" /></Camera>; }},
  {s: '043', w: 'Сосын', r: () => { const f = F(); const hit = wf('043', 'қондырып'); return <Camera z={[1.4, 1.55]} focus={[1300, 580]}><Cave open /><Tal x={1350} y={950} s={1.1} dry /><Magpie x={1170} y={600} tail="#3A1E2A" tailOff={f < hit} shock={f > hit + 15} /><Magpie x={1460} y={560} facing={-1} tail="#1E2A3A" tailOff={f < hit} shock={f > hit + 15} /><Sparkle x={1300} y={560} at={hit} /></Camera>; }},
  {s: '044', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave open /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="neutral" talk pose="point" /></Camera>},
  {s: '045', r: () => <Camera z={[1.25, 1.35]} focus={[1150, 540]}><Cave open /><Epti x={1150} y={1000} scale={1.5} facing={-1} expr="happy" talk pose="wave" /></Camera>},
  {s: '046', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave open /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="neutral" talk pose="handsHips" /></Camera>},
  {s: '047', w: 'Алғанымды', r: () => { const f = F(); const hit = wf('047', 'епті'); return <Camera z={[1.25, 1.35]} focus={[1150, 540]}><Cave open /><Epti x={1150} y={1000} scale={1.5} facing={-1} expr="smug" talk pose={f > hit ? 'point' : 'hold'} item={f > hit ? 'egeu' : undefined} /><Sparkle x={1000} y={700} at={hit} /></Camera>; }},
  {s: '048', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><Cave open /><Tostik x={800} y={1000} scale={1.35} armor bowBack expr="happy" talk pose="hug" /><Epti x={1130} y={1000} scale={1.3} facing={-1} expr="happy" pose="hug" /></Camera>},
  {s: '049', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave open /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="determined" talk pose="point" /></Camera>},
  {s: '050', r: () => <Camera z={[1.25, 1.35]} focus={[1150, 540]}><Cave open /><Epti x={1150} y={1000} scale={1.5} facing={-1} expr="happy" talk pose="armsUp" /><Magpie x={1500} y={700} facing={-1} /></Camera>},
  {s: '051', r: () => <><Camera z={[1, 1.04]}><Cave open /><Epti x={960} y={1000} scale={1.3} expr="happy" item="knife" pose="hold" /></Camera><Lesson n={3} text={tr('Өнеріңді жақсылыққа жұмса')} at={6} /></>},
  {s: '052', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Cave open /><Hero x={lerp(f, 0, D(), 400, 900, (t) => t)} y={990} s={0.7} walk={1} /><Epti x={lerp(f, 0, D(), 200, 700, (t) => t)} y={1000} scale={0.95} pose="walk" expr="happy" /><Saiga x={1600} y={940} scale={0.6} run name="s1" /></Camera>; }},
  {s: '053', r: () => { const f = F(); const d = D(); return <Camera z={[1, 1.05]}><Cave open /><SpeedLines dir={-1} y={900} h={300} /><Saiga x={lerp(f, 0, d, 900, 1700, (t) => t)} y={960} scale={0.7} run name="s2" /><Zhelayaq x={lerp(f, 0, d, 500, 1500, (t) => t)} y={1000} scale={1.1} pose="run" expr="determined" stones /></Camera>; }},
  {s: '054', r: () => <Camera z={[1.25, 1.35]} focus={[850, 560]}><Cave open /><Epti x={850} y={1000} scale={1.5} expr="shock" talk pose="point" /></Camera>},
  {s: '055', r: () => <Camera z={[1.25, 1.35]} focus={[1100, 560]}><Cave open /><Zhelayaq x={1100} y={1000} scale={1.5} facing={-1} expr="happy" talk pose="handsHips" stones /></Camera>},
  {s: '056', r: () => <Camera z={[1.2, 1.3]} focus={[1100, 600]}><Cave open /><Zhelayaq x={1100} y={1000} scale={1.45} facing={-1} expr="smug" talk pose="point" stones /><Saiga x={600} y={980} scale={0.6} name="s3" /></Camera>},
  {s: '057', r: () => <Camera z={[1.25, 1.35]} focus={[850, 540]}><Cave open /><Tostik x={850} y={1000} scale={1.5} armor bowBack expr="happy" talk pose="point" /></Camera>},
  {s: '058', r: () => <Camera z={[1, 1.05]}><Cave open /><Tostik x={700} y={1000} scale={1.2} armor bowBack expr="happy" talk pose="hug" /><Zhelayaq x={1000} y={1000} scale={1.15} facing={-1} expr="happy" pose="hug" stones /><Epti x={1250} y={1000} scale={1.1} facing={-1} expr="happy" /></Camera>},
  {s: '059', r: () => { const f = F(); return <Camera z={[1, 1.06]} focus={[1100, 700]}><Cave open /><Saqqulaq x={1200} y={960} scale={1} rot={-82} expr="neutral" /><Hero x={lerp(f, 0, D(), 300, 600, (t) => t)} y={990} s={0.65} walk={1} /></Camera>; }},
  {s: '060', r: () => <Camera z={[1.3, 1.45]} focus={[1150, 820]}><Cave open /><Saqqulaq x={1150} y={960} scale={1.3} rot={-82} expr="smug" talk /></Camera>},
  {s: '061', r: () => <Camera z={[1.2, 1.3]} focus={[1050, 560]}><Cave open /><g transform="translate(1050,1000)"><SaqqStand /></g></Camera>},
  {s: '062', r: () => <Camera z={[1, 1.05]}><Cave open /><Tostik x={650} y={1000} scale={1.2} armor bowBack expr="happy" talk pose="hug" /><g transform="translate(950,1000)"><SaqqStand s={1.1} hug /></g><Epti x={1200} y={1000} scale={1.05} facing={-1} expr="happy" /><Zhelayaq x={1380} y={1000} scale={1.05} facing={-1} expr="happy" stones /></Camera>},
];
function SaqqStand({s = 1.45, hug}: {s?: number; hug?: boolean}) { return <Saqqulaq x={0} y={0} scale={s} facing={-1} expr="happy" talk={!hug} pose={hug ? 'hug' : 'think'} />; }
