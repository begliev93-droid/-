// ep14 орындары: тарихи карта, шежіре ағашы, қолжазба, «ДЕРЕК/АҢЫЗ» мөрі, Сырдария, Шу бойы, қыс, Есен-Бұға ордасының сырты, құлпытас, киіз үй сүйегі
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
import {Oyu, Vignette} from '../lib/p2/scenery13';
import {Land, TOD, Yurt13} from '../ep13/sets';

const FONT = 'Rubik';
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// ── ДЕРЕК / АҢЫЗ мөрі (оң жақ жоғарғы бұрыш, кадрдан тыс — Camera сыртында)
export const Stamp: React.FC<{kind: 'дерек' | 'аңыз'; src?: string; at?: number; x?: number; y?: number}> = ({kind, src, at = 6, x = 1880, y = 70}) => { const f = useCurrentFrame(); const k = ease((f - at) / 10);
  const c = kind === 'дерек' ? '#1E7A5A' : '#C07A1A'; const lab = kind === 'дерек' ? 'ДЕРЕК' : 'АҢЫЗ'; const w = Math.max(220, (src?.length ?? 0) * 15 + 60);
  return <g opacity={k} transform={`translate(${x - w},${y + (1 - k) * -30})`}>
    <rect x={0} y={0} width={w} height={src ? 92 : 60} rx={12} fill="#16100C" opacity={0.82} />
    <rect x={12} y={10} width={lab.length * 26 + 30} height={40} rx={8} fill={c} />
    <text x={27} y={40} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#FFF6E4" letterSpacing={2}>{lab}</text>
    {src && <text x={16} y={78} fontFamily={FONT} fontWeight={500} fontSize={24} fill="#F2E2B8">{src}</text>}
  </g>; };

// ── тарихи карта (схема, XV ғ.): Арал, Сырдария, Қаратау, Бетпақдала, Шу, Талас, Балқаш, Ыстықкөл
type MapP = {route?: number; hi?: ('dk' | 'mog' | 'chu' | 'syr' | 'bet')[]; arrows?: [number, number, number, number, string][]; pins?: string[]; zoom?: [number, number, number]; many?: number; oirat?: number; battle?: boolean};
const PIN: Record<string, [number, number, string]> = {sygnak: [700, 640, 'Сығанақ'], turk: [860, 730, 'Түркістан'], kozy: [1290, 640, 'Қозыбасы ?'], chu: [1330, 600, 'Шу'], talas: [1200, 700, 'Талас'], aral: [330, 420, 'Арал'], balkhash: [1420, 330, 'Балқаш'], sauran: [785, 688, 'Сауран'], otyrar: [1010, 822, 'Отырар'], sozaq: [995, 610, 'Созақ']};
export const HMap: React.FC<MapP> = ({route = 0, hi = [], arrows = [], pins = [], zoom = [960, 540, 1], many = 0, oirat = 0, battle}) => { const f = useCurrentFrame(); const [zx, zy, zs] = zoom;
  const routeD = 'M 700 640 Q 760 560 880 540 Q 1000 520 1090 560 Q 1180 600 1290 630';
  return <g>
    <defs>
      <radialGradient id="mp" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#F2E2BC" /><stop offset="1" stopColor="#C8A870" /></radialGradient>
      <filter id="mpb"><feGaussianBlur stdDeviation={3} /></filter>
      <pattern id="mpsand" width={24} height={24} patternUnits="userSpaceOnUse"><circle cx={4} cy={4} r={1.6} fill="#B08A50" /><circle cx={16} cy={14} r={1.2} fill="#B08A50" /></pattern>
    </defs>
    <rect width={1920} height={1080} fill="#2A1E14" />
    <g transform={`translate(960,540) scale(${zs}) translate(${-zx},${-zy})`}>
      <rect x={40} y={30} width={1840} height={1020} rx={30} fill="url(#mp)" stroke="#6A4A24" strokeWidth={8} />
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={60 + rnd(i) * 1800} cy={50 + rnd(i + 40) * 980} r={10 + rnd(i + 80) * 40} fill="#A8844A" opacity={0.08} />)}
      {/* аймақтар */}
      <path d="M 120 120 L 1300 100 L 1250 300 Q 1000 400 800 470 Q 600 520 420 440 L 120 380 Z" fill="#C89A4A" opacity={hi.includes('dk') ? 0.45 : 0.12} />
      <path d="M 1150 520 Q 1300 420 1500 440 L 1860 420 L 1860 1000 L 1120 1000 Q 1100 800 1150 520 Z" fill="#4A8A6A" opacity={hi.includes('mog') ? 0.4 : 0.1} />
      <path d="M 880 440 Q 1050 400 1200 460 Q 1180 560 1060 590 Q 920 590 880 440 Z" fill="url(#mpsand)" opacity={hi.includes('bet') ? 1 : 0.5} />
      {hi.includes('chu') && <ellipse cx={1270} cy={630} rx={160} ry={80} fill="#5AAA4A" opacity={0.35 + 0.1 * Math.sin(f * 0.15)} />}
      {/* таулар */}
      {Array.from({length: 16}).map((_, i) => { const x = 1180 + i * 46, y = 900 - Math.sin(i * 0.7) * 40; return <path key={i} d={`M ${x - 40} ${y + 30} L ${x} ${y - 40} L ${x + 40} ${y + 30} Z`} fill="#8A7050" stroke="#5A4026" strokeWidth={2} />; })}
      {[[780, 570], [820, 600], [860, 630], [900, 660], [940, 690]].map(([x, y], i) => <path key={i} d={`M ${x - 26} ${y + 18} L ${x} ${y - 24} L ${x + 26} ${y + 18} Z`} fill="#9A7A50" stroke="#5A4026" strokeWidth={2} />)}
      {/* су */}
      <ellipse cx={330} cy={420} rx={110} ry={150} fill="#5A9AB8" stroke="#2A5A7A" strokeWidth={3} />
      <ellipse cx={1420} cy={330} rx={230} ry={34} transform="rotate(-14,1420,330)" fill="#5A9AB8" stroke="#2A5A7A" strokeWidth={3} />
      <ellipse cx={1660} cy={790} rx={110} ry={40} fill="#5A9AB8" stroke="#2A5A7A" strokeWidth={3} />
      <path d="M 1120 880 Q 950 790 820 700 Q 660 600 430 470" stroke="#3A7AA8" strokeWidth={hi.includes('syr') ? 14 : 9} fill="none" strokeLinecap="round" />
      <path d="M 1560 760 Q 1420 680 1300 610 Q 1200 540 1110 480" stroke="#3A7AA8" strokeWidth={hi.includes('chu') ? 12 : 7} fill="none" strokeLinecap="round" />
      <path d="M 1290 800 Q 1220 720 1130 640" stroke="#3A7AA8" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* жазулар */}
      <text x={560} y={250} fontFamily={FONT} fontWeight={800} fontSize={46} fill="#5A3A14" opacity={0.85} letterSpacing={8}>ДЕШТІ ҚЫПШАҚ</text>
      <text x={1430} y={560} fontFamily={FONT} fontWeight={800} fontSize={42} fill="#1E5A3A" opacity={0.85} letterSpacing={6}>МОҒОЛСТАН</text>
      <text x={930} y={505} fontFamily={FONT} fontWeight={600} fontSize={26} fill="#6A4A1A" fontStyle="italic">Бетпақдала</text>
      <text x={720} y={810} fontFamily={FONT} fontWeight={600} fontSize={26} fill="#2A5A7A" fontStyle="italic" transform="rotate(32,720,810)">Сырдария</text>
      <text x={800} y={560} fontFamily={FONT} fontWeight={600} fontSize={22} fill="#5A4026" transform="rotate(36,800,560)">Қаратау</text>
      <text x={1600} y={735} fontFamily={FONT} fontWeight={600} fontSize={22} fill="#2A5A7A" fontStyle="italic">Ыстықкөл</text>
      {/* ойраттар */}
      {oirat > 0 && <g opacity={oirat}><text x={1560} y={180} fontFamily={FONT} fontWeight={800} fontSize={36} fill="#8A1E1E">ОЙРАТТАР</text>
        <path d={`M 1600 200 Q 1200 320 ${1600 - 880 * ease(oirat)} ${200 + 420 * ease(oirat)}`} stroke="#B82A2A" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 14" /></g>}
      {battle && <g transform="translate(700,640)" opacity={0.6 + 0.4 * Math.sin(f * 0.3)}><path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke="#B82A2A" strokeWidth={12} strokeLinecap="round" /><circle r={60} fill="none" stroke="#B82A2A" strokeWidth={4} /></g>}
      {/* көш жолы */}
      {route > 0 && <g><path d={routeD} stroke="#16100C" strokeWidth={10} fill="none" strokeDasharray="22 12" pathLength={1000} strokeDashoffset={0} opacity={0.25} />
        <path d={routeD} stroke="#C0302A" strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${route} 1`} />
      </g>}
      {arrows.map(([x1, y1, x2, y2, c], i) => <g key={i}><path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 60} ${x2} ${y2}`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={x2} cy={y2} r={11} fill={c} /></g>)}
      {many > 0 && Array.from({length: 9}).map((_, i) => { const x1 = 380 + rnd(i) * 500, y1 = 220 + rnd(i + 9) * 360; const k = ease(many * 1.4 - i * 0.06); const x2 = 1230 + rnd(i + 3) * 120, y2 = 590 + rnd(i + 5) * 80;
        return <path key={i} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 - 80} ${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}`} stroke="#C0302A" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />; })}
      {pins.map((p) => { const [x, y, n] = PIN[p]; return <g key={p}><circle cx={x} cy={y} r={12} fill="#16100C" /><circle cx={x} cy={y} r={6} fill="#F2C860" />
        <text x={x + 18} y={y - 12} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#16100C" stroke="#F2E2BC" strokeWidth={6} paintOrder="stroke">{n}</text></g>; })}
      {/* жиек ою */}
      {Array.from({length: 18}).map((_, i) => <Oyu key={i} x={120 + i * 100} y={58} s={1} c="#8A5A24" />)}
      <g transform="translate(1760,180)"><circle r={60} fill="none" stroke="#6A4A24" strokeWidth={3} /><path d="M 0 -70 L 12 0 L 0 70 L -12 0 Z" fill="#6A4A24" /><text y={-78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#6A4A24">С</text></g>
    </g>
    <Vignette id="map" k={1.1} />
  </g>; };

// ── шежіре: Жошы → Орыс хан → … → Керей, Жәнібек; Жошы → Шибан → … → Әбілқайыр
export const Tree: React.FC<{k?: number}> = ({k = 1}) => { const box = (x: number, y: number, t: string, c: string, sub?: string, show = 1) => <g opacity={show} transform={`translate(${x},${y})`}>
  <rect x={-170} y={-46} width={340} height={sub ? 104 : 92} rx={18} fill={c} stroke="#16100C" strokeWidth={4} />
  <text y={sub ? 0 : 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFF6E4">{t}</text>
  {sub && <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={24} fill="#F2E2B8">{sub}</text>}</g>;
  const ln = (x1: number, y1: number, x2: number, y2: number, show: number, dash?: boolean) => <path d={`M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke="#6A4A24" strokeWidth={6} fill="none" opacity={show} strokeDasharray={dash ? '14 10' : undefined} />;
  const s = (i: number) => ease(k * 6 - i);
  return <g>
    <rect width={1920} height={1080} fill="#EADCB8" />
    {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 30) * 1080} r={20 + rnd(i + 60) * 60} fill="#C8A870" opacity={0.1} />)}
    {ln(960, 200, 560, 380, s(1))}{ln(960, 200, 1360, 380, s(1))}
    {ln(560, 440, 560, 610, s(2), true)}{ln(1360, 440, 1360, 610, s(2), true)}
    {ln(560, 670, 380, 840, s(3))}{ln(560, 670, 740, 840, s(3))}
    {box(960, 160, 'ЖОШЫ ХАН', '#6A4A24', 'Шыңғыс ханның үлкен ұлы', s(0))}
    {box(560, 400, 'ОРЫС ХАН', '#1E3A7A', 'Ақ Орда ханы', s(1.2))}
    {box(1360, 400, 'ШИБАН', '#123A2E', 'Жошының ұлы', s(1.2))}
    {box(560, 640, '… шөберелері', '#1E3A7A', undefined, s(2.2))}
    {box(1360, 640, 'ӘБІЛҚАЙЫР', '#123A2E', 'Шибан әулеті', s(2.2))}
    {box(380, 870, 'КЕРЕЙ', '#1E3A7A', undefined, s(3.2))}{box(740, 870, 'ЖӘНІБЕК', '#9A141E', undefined, s(3.2))}
    <text x={960} y={1010} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#5A3A14" opacity={s(4)}>Екі әулет — ертедегі бақталастар</text>
    <Vignette id="tree" k={0.9} />
  </g>; };

// ── қолжазба кітап («Тарих-и Рашиди»)
export const Book: React.FC<{x?: number; y?: number; s?: number; label?: boolean; lamp?: boolean}> = ({x = 960, y = 600, s = 1, label = true, lamp = true}) => { const f = useCurrentFrame();
  const lines = (x0: number) => Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${x0} ${-200 + i * 32} q 40 -6 80 0 t 80 0 t 80 0 t 70 0`} stroke="#3A2A1A" strokeWidth={3} fill="none" opacity={0.7} strokeDasharray={i % 3 ? undefined : '40 10 20 8'} />);
  return <g>
    <rect width={1920} height={1080} fill="#2A1A10" />
    {lamp && <><defs><radialGradient id="bkl"><stop offset="0" stopColor="#FFC870" stopOpacity={0.5} /><stop offset="1" stopColor="#FFC870" stopOpacity={0} /></radialGradient></defs><circle cx={x - 500} cy={y - 300} r={900 + Math.sin(f * 0.3) * 10} fill="url(#bkl)" /></>}
    <rect x={0} y={y + 160} width={1920} height={400} fill="#4A2A18" />
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -720 210 L -700 -280 Q -360 -320 0 -260 Q 360 -320 700 -280 L 720 210 Q 360 170 0 230 Q -360 170 -720 210 Z" fill="#7A3A1E" />
      <path d="M -680 190 L -670 -250 Q -340 -290 -10 -230 L -10 210 Q -340 150 -680 190 Z" fill="#F0E0BC" stroke="#8A6A3A" strokeWidth={3} />
      <path d="M 680 190 L 670 -250 Q 340 -290 10 -230 L 10 210 Q 340 150 680 190 Z" fill="#F4E6C4" stroke="#8A6A3A" strokeWidth={3} />
      <g transform="translate(-620,30)">{lines(0)}</g><g transform="translate(70,30)">{lines(0)}</g>
      <rect x={-640} y={-230} width={600} height={30} fill="#B8302A" opacity={0.6} /><rect x={50} y={-230} width={600} height={30} fill="#1E5A7A" opacity={0.5} />
      <Oyu x={-340} y={150} s={2} c="#B8302A" /><Oyu x={350} y={150} s={2} c="#1E5A7A" />
    </g>
    {label && <g><rect x={560} y={70} width={800} height={110} rx={20} fill="#16100C" opacity={0.85} />
      <text x={960} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#F2C860">«Тарих-и Рашиди»</text>
      <text x={960} y={166} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={28} fill="#FFF6E4">Мұхаммед Хайдар Дулати, XVI ғасыр</text></g>}
    <Vignette id="bk" k={1.3} />
  </g>; };

// ── өзен (кадр бойымен, алыстан жақынға)
export const River: React.FC<{y: number; c?: string; w?: number}> = ({y, c = '#5AA0C8', w = 90}) => { const f = useCurrentFrame();
  return <g><path d={`M 0 ${y} Q 500 ${y - 30} 960 ${y + 10} T 1920 ${y - 10} L 1920 ${y + w} Q 1400 ${y + w + 30} 960 ${y + w - 10} T 0 ${y + w} Z`} fill={c} stroke={darken(c, 0.3)} strokeWidth={3} />
    {Array.from({length: 14}).map((_, i) => { const x = ((rnd(i) * 1920 + f * 2) % 2000) - 40; const yy = y + 20 + rnd(i + 7) * (w - 40); return <path key={i} d={`M ${x} ${yy} q 30 -6 60 0`} stroke="#E8F6FF" strokeWidth={3} fill="none" opacity={0.6} />; })}</g>; };

// ── Сырдария бойы (Ақжолдың ауылы): өзен, қамыс, киіз үйлер
export const SyrBank: React.FC<{t?: TOD; children?: React.ReactNode; id?: string; yurts?: boolean}> = ({t = 'dawn', children, id = 'sb', yurts = true}) => <Land t={t} id={id} horizon={600}>
  <River y={640} c={t === 'night' ? '#1E3A5A' : '#6AAACC'} w={70} />
  {Array.from({length: 24}).map((_, i) => { const x = rnd(i) * 1920; return <path key={i} d={`M ${x} 720 q -6 -60 -2 -110 M ${x + 8} 720 q 4 -50 10 -90`} stroke={t === 'night' ? '#2A3A2A' : '#9A9A4A'} strokeWidth={4} fill="none" />; })}
  {yurts && <><g opacity={0.95}><YurtSmall x={1500} y={760} s={0.38} night={t === 'night'} /><YurtSmall x={1720} y={770} s={0.42} night={t === 'night'} band="#2A6A5A" /><YurtSmall x={260} y={770} s={0.4} night={t === 'night'} band="#7A2A2A" /></g></>}
  {children}
</Land>;
const YurtSmall: React.FC<{x: number; y: number; s: number; night?: boolean; band?: string}> = (p) => <Yurt13 {...p} smoke={!p.night} />;

// ── Шу бойы: көк шалғын, өзен, Алатау
export const ChuValley: React.FC<{t?: TOD; children?: React.ReactNode; id?: string; yurts?: number}> = ({t = 'day', children, id = 'cv', yurts = 0}) => <Land t={t} id={id} horizon={560}>
  <g opacity={0.9}>{Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${i * 360 - 100} 560 L ${i * 360 + 80} 330 L ${i * 360 + 260} 560 Z`} fill="#7A8AAA" />)}
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${i * 360 + 20} 410 L ${i * 360 + 80} 330 L ${i * 360 + 140} 410 Q ${i * 360 + 80} 390 ${i * 360 + 20} 410 Z`} fill="#FFFFFF" />)}</g>
  <River y={650} c="#5AB0D8" w={60} />
  {Array.from({length: yurts}).map((_, i) => <YurtSmall key={i} x={120 + ((i * 237) % 1700)} y={600 + (i % 3) * 18} s={0.16 + (i % 3) * 0.03} band={['#7A2A2A', '#2A6A5A', '#1F3A6A'][i % 3]} />)}
  {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(i + 3) * 1920} cy={760 + rnd(i + 7) * 300} r={5} fill={['#F2D040', '#E85A8A', '#FFFFFF'][i % 3]} />)}
  {children}
</Land>;

// ── қыс: ақ дала, қар жауады
export const Winter: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'wn'}) => { const f = useCurrentFrame();
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A8AA8" /><stop offset="1" stopColor="#D8DEE8" /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <path d="M 0 600 Q 500 560 960 590 T 1920 580 L 1920 1080 L 0 1080 Z" fill="#EEF2F6" />
    <path d="M 0 620 Q 700 600 1920 640" stroke="#C8D2DE" strokeWidth={30} fill="none" opacity={0.6} />
    {children}
    {Array.from({length: 90}).map((_, i) => { const x = (rnd(i) * 1920 + Math.sin(f * 0.05 + i) * 20 - f * 1.2) % 1920; const y = (rnd(i + 90) * 1080 + f * (2 + rnd(i) * 2)) % 1080; return <circle key={i} cx={(x + 1920) % 1920} cy={y} r={2 + rnd(i + 5) * 3} fill="#FFFFFF" opacity={0.85} />; })}
    <Vignette id={id} k={1} />
  </g>; };

// ── Есен-Бұға ордасының сырты: жолақ шатыр, ту, жасауыл
export const EsenOut: React.FC<{children?: React.ReactNode}> = ({children}) => <ChuValley t="day" id="eo">
  <g transform="translate(960,820)">
    <ellipse cx={0} cy={6} rx={520} ry={30} fill="rgba(0,0,0,0.2)" />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-460 + i * 102} 0 L ${-440 + i * 102} -300 L ${-338 + i * 102} -300 L ${-358 + i * 102} 0 Z`} fill={i % 2 ? '#F4ECD8' : '#2A6A9A'} stroke="#1A3A5A" strokeWidth={2} />)}
    <path d="M -500 -300 L 0 -470 L 500 -300 Z" fill="#B8282E" stroke="#5A1418" strokeWidth={4} />
    {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${-500 + i * 100} -300 q 50 40 100 0`} fill="#B8282E" stroke="#E2B83A" strokeWidth={3} />)}
    <path d="M -90 0 L -90 -220 Q 0 -280 90 -220 L 90 0 Z" fill="#3A1A10" />
    <circle cx={0} cy={-480} r={14} fill="#E2B83A" />
  </g>
  {children}
</ChuValley>;

// ── құлпытас
export const Qulpytas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -50 0 L -50 -160 Q 0 -230 50 -160 L 50 0 Z" fill="#9A9488" stroke="#4A463E" strokeWidth={4} /><Oyu x={0} y={-130} s={1.6} c="#5A564C" />
  <path d="M -30 -80 L 30 -80 M -30 -55 L 30 -55" stroke="#5A564C" strokeWidth={4} /></g>;

// ── киіз үй сүйегі: кереге, уық, шаңырақ (raise 0..1 — шаңырақты көтеру)
export const YurtFrame: React.FC<{x: number; y: number; s?: number; raise?: number}> = ({x, y, s = 1, raise = 1}) => { const sh = -150 - raise * 230;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-280} y={-170} width={560} height={170} fill="none" />
    {Array.from({length: 16}).map((_, i) => <g key={i}><path d={`M ${-280 + i * 35} 0 L ${-245 + i * 35} -170 M ${-245 + i * 35} 0 L ${-280 + i * 35} -170`} stroke="#B07A3A" strokeWidth={6} /></g>)}
    {Array.from({length: 13}).map((_, i) => { const bx = -280 + i * 46.6; return <path key={i} d={`M ${bx} -170 Q ${bx * 0.6} ${(sh - 170) / 2 - 20} ${bx * 0.12} ${sh}`} stroke="#C08A44" strokeWidth={6} fill="none" opacity={raise} />; })}
    <g transform={`translate(0,${sh})`}><ellipse rx={62} ry={16} fill="none" stroke="#8A5A24" strokeWidth={10} /><path d="M -60 0 L 60 0 M -40 -10 L 40 10 M -40 10 L 40 -10" stroke="#8A5A24" strokeWidth={6} /></g>
  </g>; };

// ── Сығанақ қамалы (сырты): саз кірпіш дуал, мұнаралар, қақпа; burn — түтін
export const Fortress: React.FC<{x?: number; y?: number; s?: number; gate?: number; burn?: number; night?: boolean}> = ({x = 960, y = 760, s = 1, gate = 0, burn = 0, night}) => { const f = useCurrentFrame(); const wall = night ? '#6A5A44' : '#C8A274', dk = darken(wall, 0.25);
  const tower = (tx: number, h: number) => <g key={tx}><path d={`M ${tx - 60} 0 L ${tx - 50} ${-h} L ${tx + 50} ${-h} L ${tx + 60} 0 Z`} fill={wall} stroke={darken(wall, 0.5)} strokeWidth={3} />
    {Array.from({length: 4}).map((_, i) => <rect key={i} x={tx - 52 + i * 28} y={-h - 22} width={18} height={24} fill={wall} stroke={darken(wall, 0.5)} strokeWidth={2} />)}
    <rect x={tx - 8} y={-h + 50} width={16} height={34} rx={8} fill="#2A1A10" /><path d={`M ${tx - 50} ${-h + 10} L ${tx + 50} ${-h + 10}`} stroke={dk} strokeWidth={6} /></g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={720} ry={30} fill="rgba(0,0,0,0.2)" />
    <path d="M -640 0 L -630 -200 L 630 -200 L 640 0 Z" fill={wall} stroke={darken(wall, 0.5)} strokeWidth={3} />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-630 + i * 42} y={-222} width={26} height={24} fill={wall} stroke={darken(wall, 0.5)} strokeWidth={2} />)}
    {Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${-620 + rnd(i) * 1240} ${-30 - rnd(i + 9) * 160} l 34 0`} stroke={dk} strokeWidth={3} opacity={0.5} />)}
    {[-640, -320, 320, 640].map((tx) => tower(tx, 300))}
    {/* қақпа */}
    <path d="M -110 0 L -110 -200 Q 0 -300 110 -200 L 110 0 Z" fill={dk} stroke={darken(wall, 0.5)} strokeWidth={4} />
    <path d="M -90 0 L -90 -190 Q 0 -270 90 -190 L 90 0 Z" fill="#1A0E08" />
    <g transform={`translate(-90,0) scale(${1 - gate * 0.8},1)`}><path d="M 0 0 L 0 -190 Q 45 -230 90 -235 L 90 0 Z" fill="#6A4424" stroke="#2A1A0C" strokeWidth={3} />{[40, 100, 160].map((yy) => <path key={yy} d={`M 0 ${-yy} L 90 ${-yy}`} stroke="#2A1A0C" strokeWidth={5} />)}</g>
    <g transform={`translate(90,0) scale(${-(1 - gate * 0.8)},1)`}><path d="M 0 0 L 0 -190 Q 45 -230 90 -235 L 90 0 Z" fill="#6A4424" stroke="#2A1A0C" strokeWidth={3} />{[40, 100, 160].map((yy) => <path key={yy} d={`M 0 ${-yy} L 90 ${-yy}`} stroke="#2A1A0C" strokeWidth={5} />)}</g>
    {[-320, 320].map((tx, i) => <g key={i} transform={`translate(${tx},-330)`}><path d="M 0 0 L 0 -120" stroke="#3A2414" strokeWidth={5} /><path d={`M 0 -120 Q 50 ${-110 + Math.sin(f * 0.15 + i) * 8} 90 -100 L 86 -60 Q 46 ${-70 + Math.sin(f * 0.15 + i) * 8} 0 -70 Z`} fill="#123A2E" stroke="#0A1A14" strokeWidth={2} /></g>)}
    {burn > 0 && [[-450, -220], [200, -230], [520, -320]].map(([bx, by], i) => <g key={i} opacity={burn}>{[0, 1, 2, 3].map((j) => { const tt = ((f * 0.006 + j / 4 + i * 0.3) % 1); return <ellipse key={j} cx={bx + Math.sin(tt * 4 + i) * 40 + tt * 80} cy={by - tt * 420} rx={50 + tt * 90} ry={36 + tt * 60} fill={night ? '#5A5A6A' : '#5A4A44'} opacity={(1 - tt) * 0.55} />; })}</g>)}
  </g>; };

// ── ойрат қолы алыстан: шаң-бұлт ішінде салт аттылардың сұлбасы, қызыл шашақ, ту
export const Horde: React.FC<{y: number; k?: number; n?: number; spread?: number}> = ({y, k = 1, n = 40, spread = 1800}) => { const f = useCurrentFrame();
  return <g>
    <defs><filter id="hdust" x="-30%" y="-60%" width="160%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={7} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={70} result="d" /><feGaussianBlur in="d" stdDeviation={16} /></filter>
      <linearGradient id="hdg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#B89878" stopOpacity={0.95} /><stop offset="0.6" stopColor="#C8AE90" stopOpacity={0.55} /><stop offset="1" stopColor="#D8C4AC" stopOpacity={0} /></linearGradient></defs>
    {/* шаң: тұтас көтерілген бұлт, жоғары қарай сұйылады */}
    <g filter="url(#hdust)" opacity={k}>
      <path d={`M -100 ${y + 20} L -100 ${y - 140} ${Array.from({length: 14}).map((_, i) => { const x = -100 + (i + 0.5) * (spread + 300) / 14; const h = 150 + rnd(i + 7) * 130 + Math.sin(f * 0.03 + i) * 18; return `Q ${x} ${y - h - 70} ${x + (spread + 300) / 28} ${y - h}`; }).join(' ')} L ${spread + 200} ${y + 20} Z`} fill="url(#hdg)" />
      {Array.from({length: 10}).map((_, i) => { const tt = ((f * 0.003 + i / 10) % 1); return <ellipse key={'d' + i} cx={rnd(i + 3) * spread + Math.sin(f * 0.02 + i) * 25} cy={y - 60 - tt * 160} rx={140 + tt * 160} ry={50 + tt * 40} fill="#C9B194" opacity={(0.5 - tt * 0.45)} />; })}
    </g>
    {Array.from({length: n}).map((_, i) => { const x = 60 + rnd(i) * spread, yy = y + rnd(i + 40) * 30, sc = 0.55 + rnd(i + 80) * 0.25; const b = Math.sin(f * 0.5 + i) * 2;
      return <g key={i} transform={`translate(${x},${yy + b}) scale(${sc})`} opacity={0.85 * k}>
        <path d="M -30 0 L -26 -24 Q -30 -40 -10 -42 L 22 -42 Q 34 -46 40 -60 L 48 -56 Q 46 -40 34 -30 L 30 0 L 24 0 L 22 -22 L -18 -22 L -22 0 Z" fill="#2A1E1A" />
        <path d="M 0 -42 L -2 -66 Q 0 -78 8 -78 Q 14 -76 12 -64 L 10 -42 Z" fill="#2A1E1A" /><circle cx={6} cy={-84} r={6} fill="#2A1E1A" /><path d="M 6 -90 l -4 8 l 8 0 Z" fill="#C8201E" />
        {i % 5 === 0 && <><path d="M 14 -60 L 20 -140" stroke="#2A1E1A" strokeWidth={3} /><path d="M 20 -140 L 44 -132 L 22 -122 Z" fill="#8A1E1E" /></>}
      </g>; })}
    {/* тұяқ астындағы шаң — салт аттылардың аяғын жабады */}
    <g filter="url(#hdust)" opacity={0.8 * k}>{Array.from({length: 9}).map((_, i) => <ellipse key={'f' + i} cx={(i + 0.5) * spread / 9 + Math.sin(f * 0.04 + i) * 20} cy={y + 10} rx={spread / 9 * 0.8} ry={28} fill="#BFA486" />)}</g>
  </g>; };
