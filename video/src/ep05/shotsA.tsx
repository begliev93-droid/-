import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Steppe, Yurt} from '../lib/scenery';
import {Lesson} from '../lib/scenery2';
import {Tostik} from '../lib/cast';
import {Shalkuyryk} from '../lib/cast2';
import {Kunke, Shoiyn, Bektory, Samuryq, Feather} from '../lib/cast4';
import {Belt, Flint, Sparks} from '../lib/cast5';
import {FeatherFire} from '../lib/scenery5';
import {Ropes} from '../lib/scenery4';
import {Burst, Vignette, Rays, Sparkle, DizzyStars} from '../lib/fx';
import {tr} from '../lib/i18n';
import {lerp} from '../lib/util';
import {C} from '../lib/theme';
import {F, D, wf, AFTER} from './h';
import {Orda, Home, Bound, PitInside, PitTop, Green} from './common';
import {Hero} from '../ep03/common';
const Pit: React.FC<{light?: number; glow?: number; children?: React.ReactNode}> = ({light = 0.6, glow = 0, children}) => <><PitInside light={light} glow={glow} />{children}</>;
export const shotsA: ShotDef[] = [
  {s: '001', r: () => <Camera z={[1.1, 1.3]} focus={[960, 700]}><Pit light={0.5}><Bound expr="sad" /></Pit><Vignette k={0.6} /></Camera>},
  {s: '002', r: () => <Camera z={[1.4, 1.6]} focus={[1000, 760]}><Pit light={0.5}><Bound expr="determined" /><Feather x={1200} y={1010} s={0.6} glow rot={-80} /></Pit></Camera>},
  {s: '003', r: () => <Camera z={[1.3, 1.4]} focus={[960, 700]}><Pit light={0.4}><Bound expr="sad" /></Pit><Vignette k={0.7} /></Camera>},
  {s: '004', r: () => <Camera z={[1, 1.08]} focus={[960, 480]}><Orda><Shoiyn x={960} y={1000} scale={1.1} expr="angry" /></Orda><Vignette k={0.5} color="#2A1236" /></Camera>},
  {s: '005', r: () => <Camera z={[1, 1.05]}><Orda><PitTop x={960} y={980} s={1.2} /><Shoiyn x={1450} y={1000} scale={0.8} facing={-1} expr="smug" /></Orda></Camera>},
  {s: '005', t: AFTER('005'), r: () => <Steppe sky="night" />},
  // ── 1. Зындан
  {s: '006', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Green sky="sunset"><g transform={`translate(${lerp(f, 0, D(), 300, 1300)},0)`}><Shoiyn x={0} y={1000} scale={0.75} expr="smug" pose="walk" /><g transform="translate(-10,670)"><Tostik x={0} y={0} scale={0.6} armor rot={-90} expr="sleepy" /><Ropes x={0} y={-20} s={0.5} /></g></g></Green></Camera>; }},
  {s: '007', w: 'Ол', r: () => { const f = F(); const hit = wf('007', 'тастады'); return <Camera z={[1, 1.06]} shake={[hit]} shakeAmp={8}><Orda><Bektory x={1300} y={1000} scale={1.25} facing={-1} expr="smug" pose="handsHips" /><Shoiyn x={700} y={1000} scale={0.75} expr="smug" pose={f < hit ? 'hold' : 'stand'} />{f < hit ? <g transform="translate(690,670)"><Tostik x={0} y={0} scale={0.6} armor rot={-90} expr="shock" /></g> : <><Tostik x={980} y={1040} scale={0.9} armor rot={-80} expr="shock" /><Ropes x={1000} y={980} s={0.5} /></>}</Orda></Camera>; }},
  {s: '008', r: () => <Camera z={[1.3, 1.4]} focus={[1100, 520]}><Orda><Bektory x={1100} y={1000} scale={1.5} facing={-1} expr="smug" pose="point" talk /></Orda><Rays x={1100} y={480} color="#8E44AD" o={0.2} /></Camera>},
  {s: '009', r: () => <Camera z={[1.3, 1.4]} focus={[850, 700]}><Orda><Tostik x={850} y={1060} scale={1.4} armor pose="sit" expr="sad" talk /><Ropes x={850} y={760} s={0.9} /></Orda></Camera>},
  {s: '010', r: () => <Camera z={[1.25, 1.35]} focus={[1100, 520]}><Orda><Bektory x={1100} y={1000} scale={1.5} facing={-1} expr="angry" pose="point" talk /></Orda><Vignette k={0.4} color="#2A1236" /></Camera>},
  {s: '011', w: 'Төстікті', r: () => { const f = F(); const hit = wf('011', 'тастады'); return <Camera z={[1, 1.05]} shake={[hit]} shakeAmp={6}><Pit light={lerp(f, hit, D(), 0.8, 0.45)}><Tostik x={960} y={f < hit ? lerp(f, 0, hit, 300, 1000) : 1040} scale={1.1} armor pose={f < hit ? 'stand' : 'sit'} expr="shock" />{f < hit && <line x1={960} y1={-100} x2={960} y2={lerp(f, 0, hit, 50, 760)} stroke="#B89A6A" strokeWidth={8} />}<Ropes x={960} y={lerp(f, 0, hit, 50, 780)} s={0.8} /></Pit></Camera>; }},
  {s: '012', r: () => <Camera z={[1.05, 1.1]}><Home><Kunke x={1150} y={1000} scale={1.2} pose="hold" expr="sad" /><Shoiyn x={600} y={1000} scale={0.8} pose="point" expr="angry" /></Home></Camera>},
  {s: '013', r: () => <Camera z={[1, 1.05]}><Green sky="sunset"><Shoiyn x={800} y={1000} scale={0.8} expr="smug" pose="hold" item="bridle" /><Shalkuyryk x={1250} y={990} scale={0.95} facing={-1} saddle head={-10} /></Green></Camera>},
  {s: '014', r: () => { const f = F(); return <Camera z={[1, 1.1]} focus={[960, 640]}><Pit light={0.3 + 0.3 * Math.abs(Math.sin(f / 40))}><Bound /></Pit><Vignette k={0.6} /></Camera>; }},
  {s: '015', r: () => <Camera z={[1.4, 1.55]} focus={[960, 700]}><Pit light={0.5}><Bound expr="determined" /><Feather x={1200} y={1010} s={0.55} glow rot={-80} /></Pit></Camera>},
  {s: '016', r: () => <Camera z={[1.35, 1.45]} focus={[960, 660]}><Pit light={0.6}><Rays x={960} y={60} o={0.18} /><Bound expr="determined" /></Pit></Camera>},
  {s: '017', r: () => <><Camera z={[1, 1.04]} focus={[960, 640]}><Pit light={0.8}><Rays x={960} y={60} o={0.25} /><Bound expr="determined" /></Pit></Camera><Lesson n={1} text={tr('Үмітіңді сөндірме')} at={6} /></>},
  // ── 2. Белбеу
  {s: '018', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Green><Shalkuyryk x={lerp(f, 0, D(), 300, 1500)} y={1000} scale={0.9} saddle gallop={1} /><Shoiyn x={lerp(f, 0, D(), 300, 1500) - 20} y={760} scale={0.55} pose="sit" expr="smug" /></Green></Camera>; }},
  {s: '019', w: 'Бірақ', r: () => { const f = F(); const hit = wf('019', 'лақтырып'); const k = lerp(f, hit, hit + 18, 0, 1); return <Camera z={[1, 1.06]} shake={[hit + 18]} shakeAmp={10}><Green><Shalkuyryk x={900} y={1000} scale={0.95} saddle kick={f >= hit && f < hit + 20 ? 1 : 0} neigh={f >= hit} />{f < hit ? <Shoiyn x={880} y={760} scale={0.6} pose="sit" expr="shock" /> : <Shoiyn x={lerp(k, 0, 1, 880, 1450)} y={lerp(k, 0, 1, 760, 1000) - Math.sin(k * Math.PI) * 200} scale={0.6} rot={lerp(k, 0, 1, 0, -85)} expr="shock" />}{f > hit + 18 && <DizzyStars x={1300} y={700} />}</Green></Camera>; }},
  {s: '020', r: () => <Camera z={[1.25, 1.35]} focus={[1050, 450]}><Green><Shoiyn x={1050} y={1000} scale={1} facing={-1} pose="point" expr="angry" talk /></Green></Camera>},
  {s: '021', r: () => { const f = F(); const d = D(); return <Camera z={[1.05, 1.1]} focus={[900, 800]}><Green sky="sunset"><Shalkuyryk x={900} y={1000} scale={1} saddle kick={Math.floor(f / (d / 3)) % 2} /><Shoiyn x={1350} y={1000} scale={0.7} facing={-1} pose="hold" item="rope" expr="angry" />{[0, 1, 2].map((i) => f > (d / 3) * (i + 0.6) && <path key={i} d={`M ${720 + i * 40} ${1010 + i * 6} l 30 -14 m 10 6 l 30 10`} stroke="#B89A6A" strokeWidth={8} />)}</Green></Camera>; }},
  {s: '022', r: () => <Camera z={[1.1, 1.2]} focus={[1000, 700]}><Green sky="sunset"><Shalkuyryk x={850} y={1000} scale={1} saddle /><Shoiyn x={1250} y={1000} scale={0.75} facing={-1} pose="hold" expr="angry" /><Belt d="M 1200 760 Q 1000 820 980 960 Q 900 1010 800 990 Q 760 1000 740 990" flint={[1200, 760]} /></Green></Camera>},
  {s: '023', r: () => <><Camera z={[1.6, 1.7]} focus={[1180, 760]}><Green sky="sunset"><Shoiyn x={1250} y={1000} scale={0.75} facing={-1} expr="sleepy" /><Belt d="M 1200 760 Q 1000 820 980 960" flint={[1200, 760]} s={1.3} /></Green></Camera></>},
  {s: '024', r: () => <Camera z={[1.3, 1.4]} focus={[900, 620]}><Green sky="night"><Shalkuyryk x={900} y={1000} scale={1.1} saddle talk={1} /><Belt d="M 760 1000 Q 820 1015 880 1000" s={1.1} /></Green></Camera>},
  {s: '025', w: 'Түн', r: () => { const f = F(); const hit = wf('025', 'серпіді'); return <Camera z={[1.4, 1.5]} focus={[850, 900]} shake={[hit]} shakeAmp={6}><Green sky="night"><Shalkuyryk x={900} y={1000} scale={1.1} saddle kick={f >= hit && f < hit + 15 ? 1 : 0} /><Belt d={f < hit ? 'M 760 1000 Q 820 1015 880 1000' : 'M 760 1000 Q 700 1030 560 1020 Q 400 1000 300 1030'} s={1.1} /><Burst x={800} y={1000} at={hit} color={C.gold} /></Green></Camera>; }},
  {s: '026', r: () => { const f = F(); const x = lerp(f, 0, D() * 0.8, 200, 1150); return <Camera z={[1, 1.04]}><Green sky="night"><PitTop x={1350} y={990} s={1} /><Shalkuyryk x={x} y={1000} scale={0.9} saddle gallop={f < D() * 0.8 ? 1 : 0} /><Belt d={`M ${x - 140} 1000 Q ${x - 400} 1030 ${x - 700} 1010`} flint={[x - 700, 1010]} /></Green></Camera>; }},
  {s: '027', w: 'Тұяғымен', r: () => { const f = F(); const hit = wf('027', 'түсіп'); return <Camera z={[1.4, 1.5]} focus={[1250, 900]}><Green sky="night"><PitTop x={1350} y={990} s={1} /><Shalkuyryk x={1100} y={1000} scale={0.9} saddle kick={Math.floor(f / 12) % 2} /><Belt d={f < hit ? 'M 960 1000 Q 1150 1020 1300 990' : 'M 960 1000 Q 1150 1020 1330 1000 L 1340 1100'} flint={f < hit ? [1300, 990] : undefined} /></Green></Camera>; }},
  {s: '028', r: () => <Camera z={[1.3, 1.45]} focus={[960, 700]}><Pit light={0.6}><Bound expr="shock" pose="hold" /><Flint x={1050} y={820} s={1.2} /><Belt d="M 1050 820 Q 1100 500 1000 0" /></Pit></Camera>},
  {s: '029', r: () => <Camera z={[1.3, 1.4]} focus={[1000, 700]}><Green sky="night"><PitTop x={1250} y={990} s={1.1} /><Shalkuyryk x={950} y={1000} scale={1.1} saddle talk={1} head={40} /></Green></Camera>},
  {s: '030', r: () => <><Camera z={[1, 1.04]}><Green sky="night"><PitTop x={1100} y={990} s={1} /><Shalkuyryk x={800} y={1000} scale={0.95} saddle head={50} /></Green></Camera><Lesson n={2} text={tr('Дос — қиын сәтте белгілі')} at={6} /></>},
  // ── 3. Қауырсын
  {s: '031', w: 'Төстік', r: () => { const f = F(); const hit = wf('031', 'соқты'); return <Camera z={[1.6, 1.75]} focus={[1030, 760]} shake={[hit]} shakeAmp={4}><Pit light={0.5}><Bound expr="determined" pose="hold" /><Flint x={1050} y={820} s={1.2} rot={f >= hit ? -20 : 0} /><Sparks x={1110} y={830} at={hit} n={4} /></Pit></Camera>; }},
  {s: '032', r: () => { const f = F(); const d = D(); return <Camera z={[1.6, 1.75]} focus={[1030, 760]}><Pit light={0.45}><Bound expr="tired" pose="hold" /><Flint x={1050} y={820} s={1.2} rot={Math.floor(f / (d / 3)) % 2 ? -20 : 0} />{[0, 1, 2].map((i) => <Sparks key={i} x={1110} y={830} at={Math.round((d / 3) * i + 5)} n={3} />)}</Pit></Camera>; }},
  {s: '033', w: 'Үшінші', r: () => { const f = F(); const hit = wf('033', 'тиді'); return <Camera z={[1.8, 1.9]} focus={[1060, 820]} shake={[hit]} shakeAmp={4}><Pit light={0.45} glow={f >= hit ? lerp(f, hit, hit + 20, 0, 0.6) : 0}><Bound expr="shock" pose="hold" /><Feather x={1000} y={880} s={0.6} glow rot={-20} /><Flint x={1080} y={820} s={1.2} rot={-20} /><Sparks x={1060} y={860} at={hit - 4} n={12} />{f >= hit && <FeatherFire x={1000} y={900} s={0.5} />}</Pit></Camera>; }},
  {s: '034', r: () => <Camera z={[1.1, 1.2]} focus={[960, 640]}><Pit light={0.8} glow={0.8}><Rays x={1000} y={850} color="#FFD36B" o={0.4} /><Bound expr="happy" /><FeatherFire x={1080} y={900} s={0.7} /></Pit></Camera>},
  {s: '035', r: () => { const f = F(); return <Camera z={[1, 1.06]} shake={[10, 40]} shakeAmp={4}><Green sky="night"><PitTop x={960} y={990} s={1.2} /><Rays x={960} y={980} color="#FFD36B" o={0.35} /><Samuryq x={lerp(f, 0, D(), 1900, 1200)} y={lerp(f, 0, D(), 200, 600)} s={0.5} flap={1} /></Green></Camera>; }},
  {s: '036', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Green sky="night"><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.7} talk={1} /></Green></Camera>},
  {s: '037', r: () => { const f = F(); const d = D(); return <Camera z={[1, 1.04]}><Green sky="night"><PitTop x={960} y={990} s={1.2} open={f > d * 0.3} /><Samuryq x={1000} y={lerp(f, d * 0.4, d, 900, 500)} s={0.6} flap={f > d * 0.4 ? 1 : 0} />{f > d * 0.5 && <Tostik x={950} y={lerp(f, d * 0.4, d, 680, 280)} scale={0.6} armor pose="sit" expr="happy" />}</Green></Camera>; }},
  {s: '038', r: () => { const f = F(); return <Camera z={[1.3, 1.4]} focus={[900, 600]}><Green sky="night"><Samuryq x={1350} y={1000} s={0.6} wingsOpen={0.4} bow={0.6} /><Tostik x={850} y={1000} scale={1.4} armor pose={f > D() * 0.5 ? 'armsUp' : 'stand'} expr="happy" />{f < D() * 0.5 && <Ropes x={850} y={680} s={1} />}</Green></Camera>; }},
  {s: '039', r: () => <Camera z={[1.25, 1.35]} focus={[850, 560]}><Green sky="night"><Tostik x={850} y={1000} scale={1.5} armor expr="determined" pose="point" talk /></Green></Camera>},
  {s: '040', r: () => <Camera z={[1.4, 1.55]} focus={[930, 640]}><Green sky="night"><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Green></Camera>},
  {s: '041', r: () => <><Camera z={[1.4, 1.55]} focus={[930, 640]}><Green sky="night"><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Green></Camera><g transform="translate(1660,260)"><circle r={170} fill="#1E1C22" stroke={C.ink} strokeWidth={10} /><circle r={60} fill="#FFE08A" opacity={0.6} /><text x={0} y={30} textAnchor="middle" fontSize={110} fontFamily="Rubik" fontWeight={900} fill={C.cream} stroke={C.ink} strokeWidth={8} paintOrder="stroke">?</text></g></>},
  {s: '042', r: () => <Camera z={[1.55, 1.65]} focus={[930, 620]}><Green sky="night"><Samuryq x={1050} y={1000} s={0.95} wingsOpen={0.5} talk={1} /></Green><Vignette k={0.3} /></Camera>},
  {s: '043', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Green sky="night"><Samuryq x={lerp(f, 0, D(), 1200, 1800)} y={lerp(f, 0, D(), 600, 0)} s={lerp(f, 0, D(), 0.5, 0.15)} flap={1} /><Tostik x={700} y={1000} scale={1.2} armor pose="wave" expr="sad" lookY={-1} /><Shalkuyryk x={1000} y={1000} scale={0.85} saddle /></Green></Camera>; }},
  {s: '044', r: () => <><Camera z={[1, 1.04]}><Green sky="night"><Tostik x={800} y={1000} scale={1.2} armor bowBack pose="think" expr="determined" /><Shalkuyryk x={1150} y={1000} scale={0.85} saddle /></Green></Camera><Lesson n={3} text={tr('Ақыл күштен озады')} at={6} /></>},
  // ── 4. Күңке
  {s: '045', r: () => { const f = F(); return <Camera z={[1, 1.04]}><Green><Yurt x={1450} y={760} scale={0.85} color="#5A5A62" smoke /><Hero x={lerp(f, 0, D(), 200, 1050)} y={990} s={0.7} gallop={1} expr="determined" /></Green></Camera>; }},
  {s: '046', r: () => <Camera z={[1, 1.05]}><Green><Shoiyn x={lerp(F(), 0, D(), 900, 1700)} y={1000} scale={0.6} pose="walk" expr="angry" /></Green></Camera>},
  {s: '047', r: () => <Camera z={[1.05, 1.1]}><Home rock><Kunke x={1150} y={1000} scale={1.2} pose="hold" expr="tired" /></Home></Camera>},
  {s: '048', r: () => <Camera z={[1.25, 1.35]} focus={[1000, 520]}><Home><Kunke x={1000} y={1000} scale={1.5} pose="armsUp" expr="shock" talk /></Home></Camera>},
  {s: '049', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><Home><Tostik x={750} y={1000} scale={1.3} armor bowBack pose="hug" expr="sad" /><Kunke x={1050} y={1000} scale={1.25} facing={-1} pose="cry" expr="sad" tears /></Home></Camera>},
  {s: '050', r: () => <Camera z={[1.3, 1.4]} focus={[1050, 520]}><Home><Kunke x={1050} y={1000} scale={1.5} facing={-1} pose="cry" expr="sad" tears talk /></Home></Camera>},
  {s: '051', r: () => <Camera z={[1.25, 1.35]} focus={[800, 540]}><Home><Tostik x={800} y={1000} scale={1.5} armor bowBack pose="hug" expr="determined" talk /></Home></Camera>},
  {s: '052', r: () => <Camera z={[1.15, 1.25]} focus={[960, 560]}><Home><Tostik x={750} y={1000} scale={1.3} armor bowBack pose="think" expr="neutral" talk /><Kunke x={1100} y={1000} scale={1.25} facing={-1} expr="sad" /></Home></Camera>},
  {s: '053', r: () => <Camera z={[1.15, 1.25]} focus={[1250, 700]}><Home><Kunke x={1100} y={1000} scale={1.3} facing={1} pose="point" expr="neutral" talk /></Home></Camera>},
  {s: '054', r: () => <Camera z={[1.15, 1.25]} focus={[1250, 700]}><Home><Tostik x={1050} y={1000} scale={1.3} armor bowBack pose="think" expr="smug" /></Home></Camera>},
  {s: '055', r: () => <Camera z={[1.25, 1.35]} focus={[800, 540]}><Home><Tostik x={800} y={1000} scale={1.5} armor bowBack pose="point" expr="determined" talk /></Home></Camera>},
  {s: '056', r: () => <Camera z={[1.25, 1.35]} focus={[800, 540]}><Home><Tostik x={800} y={1000} scale={1.5} armor bowBack pose="hold" expr="smug" talk /></Home></Camera>},
  {s: '057', r: () => <Camera z={[1.25, 1.35]} focus={[800, 540]}><Home><Tostik x={800} y={1000} scale={1.5} armor bowBack pose="handsHips" expr="neutral" talk /></Home></Camera>},
  {s: '058', r: () => <Camera z={[1.1, 1.2]} focus={[960, 560]}><Home><Tostik x={750} y={1000} scale={1.3} armor bowBack pose="point" expr="smug" talk /><Kunke x={1100} y={1000} scale={1.25} facing={-1} expr="shock" /></Home></Camera>},
  {s: '059', r: () => <Camera z={[1.3, 1.4]} focus={[1050, 520]}><Home><Kunke x={1050} y={1000} scale={1.5} facing={-1} expr="shock" talk /></Home></Camera>},
  {s: '060', r: () => <Camera z={[1.25, 1.35]} focus={[1100, 640]}><Home><Tostik x={1000} y={1000} scale={1.4} armor bowBack pose="point" expr="smug" talk /></Home></Camera>},
  {s: '061', r: () => { const f = F(); const d = D(); return <Camera z={[1.1, 1.2]} focus={[1350, 800]}><Home><rect x={1250} y={1010} width={400} height={60} fill="#5A3A20" opacity={0.7} /><Tostik x={1300} y={lerp(f, 0, d * 0.6, 1000, 1200)} scale={1} armor bowBack pose="hold" expr="determined" />{f > d * 0.7 && <rect x={1220} y={1000} width={460} height={40} rx={10} fill="#C9B79A" stroke={C.ink} strokeWidth={5} />}</Home></Camera>; }},
  {s: '062', r: () => <><Camera z={[1, 1.04]}><Home><Kunke x={1100} y={1000} scale={1.2} pose="hold" expr="happy" /></Home></Camera><Lesson n={4} text={tr('Әлсізге пана бол')} at={6} /></>},
];
