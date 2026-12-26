// ep20 орындары (2-маусым стилі): жайлау/орда, көш, Сайрам, киіз үй іші, кәріз ауылы, дастархан, монтаж заттары
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Oyu} from '../lib/p2/scenery13';
import {Sky20, Range, Hills, Ground20, Fore20, Yurt20, Tu20, T20, Grass} from '../lib/s2/world';
import {Horse20, Gait, GAIT_V} from '../lib/s2/horse';
import {Camel2} from '../ep14/props14';
import {ArbaUi} from '../ep19/sets19';
import {Poplar, AppleTree} from '../ep18/sets18';
import {Sheep} from '../lib/ayaz/animals';

const GC: Record<T20, Grass> = {dawn: 'gold', day: 'gold', gold: 'gold', dusk: 'dusk', night: 'night', grey: 'dry'};
const MC: Record<T20, [string, string, string]> = { // алыс тау, орта тау, төбе
  dawn: ['#9A8AB0', '#7A7A8E', '#A89A6A'], day: ['#8EA4C4', '#8A9A8A', '#B8A468'], gold: ['#9AA8C0', '#9A9A86', '#C8A866'],
  dusk: ['#6A4E78', '#5A4458', '#8A6440'], night: ['#1E2848', '#141E36', '#121C26'], grey: ['#A0A6AE', '#8E948E', '#A8A088'],
};
// ── Жайлау: аспан, Алатау/Қаратау, төбелер, дала; лагерь (орда / ауыл), өзен
export const Jailau: React.FC<{t?: T20; id: string; horizon?: number; mount?: 'alatau' | 'karatau' | 'hills' | 'none'; camp?: 'orda' | 'aul' | 'none'; river?: boolean; pan?: number; children?: React.ReactNode; fore?: boolean; sun?: [number, number] | false; g?: Grass; rays?: number; flowers?: number; front?: React.ReactNode; campX?: number}> =
({t = 'gold', id, horizon = 640, mount = 'alatau', camp = 'none', river, pan = 0, children, fore = true, sun, g, rays = 0, flowers = 20, front, campX = 0}) => { const f = useCurrentFrame(); const [m0, m1, m2] = MC[t];
  const sp = sun === undefined ? (t === 'dawn' ? [420, horizon - 120] as [number, number] : t === 'dusk' ? [1450, horizon - 110] as [number, number] : t === 'night' ? [1500, 170] as [number, number] : [1500, 250] as [number, number]) : sun;
  return <g>
    <Sky20 t={t} id={id + 'sk'} sun={sp} pan={pan} rays={rays} />
    {mount !== 'none' && mount !== 'hills' && <Range id={id + 'r1'} y={horizon - 40} h={mount === 'alatau' ? 330 : 190} c={m0} seed={mount === 'alatau' ? 2 : 7} snow={mount === 'alatau' ? (t === 'night' ? 0.4 : 0.55) : 0} pan={pan} par={0.04} blur={1.4} n={mount === 'alatau' ? 10 : 8} />}
    {mount !== 'none' && <Range id={id + 'r2'} y={horizon - 10} h={mount === 'alatau' ? 150 : 110} c={m1} seed={5} pan={pan} par={0.08} n={12} />}
    <Hills id={id + 'h1'} y={horizon + 4} h={60} c={m2} seed={4} pan={pan} par={0.15} />
    <Ground20 id={id + 'g'} y={horizon + 20} g={g ?? GC[t]} pan={pan} flowers={flowers} />
    {river && <g><path d={`M -100 ${horizon + 70} Q 500 ${horizon + 40} 900 ${horizon + 80} T 2020 ${horizon + 60} L 2020 ${horizon + 96} Q 1300 ${horizon + 120} 900 ${horizon + 108} T -100 ${horizon + 100} Z`} fill={t === 'night' ? '#2A3A5A' : '#7AA8C0'} stroke={darken('#7AA8C0', 0.3)} strokeWidth={2} />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${((i * 211 + f * 1.2) % 2100) - 100} ${horizon + 86 + (i % 3) * 6} l 40 0`} stroke="#E8F4F8" strokeWidth={2} opacity={0.6} />)}
      {Array.from({length: 26}).map((_, i) => { const x = rnd(i * 3) * 1920; return <path key={'r' + i} d={`M ${x} ${horizon + 104} q -4 -30 -10 -46 M ${x} ${horizon + 104} q 2 -36 4 -52 M ${x} ${horizon + 104} q 6 -26 14 -38`} stroke={t === 'night' ? '#1A2420' : '#6A7A3A'} strokeWidth={2.4} fill="none" />; })}</g>}
    {camp === 'orda' && <g transform={`translate(${campX - pan * 0.3},0)`}>
      {[[260, horizon + 30, 0.36], [520, horizon + 26, 0.3], [1380, horizon + 28, 0.34], [1640, horizon + 34, 0.4], [1820, horizon + 24, 0.28], [120, horizon + 22, 0.26]].map(([x, y, s], i) => <Yurt20 key={i} x={x} y={y} s={s} band={['#B8302A', '#2A6A8A', '#3A6A3A'][i % 3]} smoke={i % 2 === 0} />)}
      <Yurt20 x={960} y={horizon + 60} s={0.7} orda smoke flag="#2A7AB8" />
      <Tu20 x={1180} y={horizon + 110} h={420} s={0.62} c="#2A7AB8" /><Tu20 x={740} y={horizon + 110} h={380} s={0.56} c="#B8302A" /></g>}
    {camp === 'aul' && <g transform={`translate(${campX - pan * 0.3},0)`}>{[[300, horizon + 40, 0.42], [700, horizon + 30, 0.34], [1150, horizon + 34, 0.38], [1560, horizon + 44, 0.46], [1840, horizon + 30, 0.3]].map(([x, y, s], i) => <Yurt20 key={i} x={x} y={y} s={s} band={['#B8302A', '#2A6A8A', '#3A6A3A', '#8A5A2A'][i % 4]} smoke={i % 2 === 1} />)}</g>}
    {children}
    {front}
    {fore && <Fore20 id={id + 'f'} g={g ?? GC[t]} />}
  </g>; };
// ── үйір: ірі жылқылар (түрлі түс), шабыс/аяң; dir: бағыт
const COATS = ['#7A4A2A', '#3A2A20', '#B8B0A4', '#9A6A3A', '#5A3A26', '#C8A070', '#2A1E18', '#8A5A34', '#E2DCD0', '#6A4428'];
export const Herd: React.FC<{x0: number; y0: number; n?: number; s?: number; gait?: Gait; dir?: 1 | -1; spread?: number; depth?: number; seed?: number; v?: number; dust?: boolean; wrap?: number}> = ({x0, y0, n = 9, s = 0.3, gait = 'gallop', dir = 1, spread = 900, depth = 120, seed = 1, v, dust, wrap = 0}) => { const f = useCurrentFrame();
  const hs = Array.from({length: n}).map((_, i) => { const r = (k: number) => rnd(seed * 31 + i * 7 + k); const dy = r(1) * depth; const k = 1 + dy / Math.max(1, depth) * 0.5;
    const sp = (v ?? GAIT_V[gait]) * s * k; let x = x0 + (r(2) - 0.5) * spread + dir * f * sp; if (wrap) x = ((x - x0 + wrap * 10) % wrap + wrap) % wrap + x0 - wrap / 2;
    return {i, x, y: y0 + dy, s: s * k, c: COATS[Math.floor(r(3) * COATS.length)], ph: r(4), blaze: r(5) > 0.6 ? 'blaze' as const : r(5) > 0.4 ? 'star' as const : 'none' as const, socks: r(6) > 0.7 ? 2 : 0, gait: gait === 'stand' && r(7) > 0.5 ? 'graze' as Gait : gait}; }).sort((a, b) => a.y - b.y);
  return <g>{hs.map((h) => <Horse20 key={h.i} x={h.x} y={h.y} s={h.s} facing={dir} gait={h.gait} name={'hd' + seed + '_' + h.i} phase={h.ph} coat={h.c} blaze={h.blaze} socks={h.socks} tack={false} bridle={false} dust={dust} points={h.c === '#B8B0A4' || h.c === '#E2DCD0' ? 'self' : 'black'} dapple={h.c === '#B8B0A4'} />)}</g>; };
// ── көш: түйелер жүк артқан, арбалар, салт аттылар, жаяу адамдар (түрлі жас)
export const Caravan20: React.FC<{y: number; x0?: number; dir?: 1 | -1; s?: number; v?: number; n?: number}> = ({y, x0 = 0, dir = 1, s = 0.4, v = 1, n = 6}) => { const f = useCurrentFrame(); const x = x0 + dir * f * v;
  return <g>{Array.from({length: n}).map((_, i) => { const xx = x - dir * i * 260 * s * 2.2; const k = i % 3;
    return <g key={i}>{k === 0 && <Camel2 x={xx} y={y + (i % 2) * 10} s={s * 0.95} facing={dir} walk={1} load={(['yurt', 'felt', 'chest'] as const)[i % 3]} ph={i * 0.7} c={i % 2 ? '#A87A4E' : '#C0905E'} />}
      {k === 1 && <ArbaUi x={xx} y={y + 8} s={s * 0.8} facing={dir} roll={f * 0.06 * v} walk={1} i={i} puller={i % 2 ? 'ox' : 'camel'} />}
      {k === 2 && <Horse20 x={xx} y={y + 4} s={s * 0.78} facing={dir} gait="walk" name={'kh' + i} coat={COATS[i % COATS.length]} tack={{blanket: '#2A5A8A'}} />}</g>; })}</g>; };
// ── Сайрам: кірпіш қабырға, мұнаралар, қақпа, көк күмбездер, теректер, бақтар
const WALL = '#C8A27A', WALLD = '#9A7A56', INK = '#4A3420';
const Tower: React.FC<{x: number; y: number; h: number; w?: number}> = ({x, y, h, w = 90}) => <g>
  <path d={`M ${x - w / 2} ${y} L ${x - w / 2 + 8} ${y - h} L ${x + w / 2 - 8} ${y - h} L ${x + w / 2} ${y} Z`} fill={WALL} stroke={INK} strokeWidth={2.4} /><path d={`M ${x + 6} ${y} L ${x + 10} ${y - h} L ${x + w / 2 - 8} ${y - h} L ${x + w / 2} ${y} Z`} fill={WALLD} opacity={0.6} />
  {Array.from({length: 4}).map((_, i) => <rect key={i} x={x - w / 2 + 6 + i * (w - 12) / 4} y={y - h - 16} width={(w - 12) / 4 - 6} height={18} fill={WALL} stroke={INK} strokeWidth={2} />)}
  <rect x={x - 5} y={y - h * 0.65} width={10} height={24} rx={5} fill="#2A1A10" /></g>;
const Dome: React.FC<{x: number; y: number; r: number; c?: string; drum?: number}> = ({x, y, r, c = '#2E8AA8', drum = 0.5}) => <g>
  <rect x={x - r * 0.9} y={y - r * drum} width={r * 1.8} height={r * drum} fill="#D8B88A" stroke={INK} strokeWidth={2} />
  {Array.from({length: 6}).map((_, i) => <rect key={i} x={x - r * 0.8 + i * r * 0.28} y={y - r * drum + 4} width={r * 0.12} height={r * drum - 8} fill="#2E6A8A" opacity={0.7} />)}
  <path d={`M ${x - r} ${y - r * drum} Q ${x - r} ${y - r * drum - r * 1.25} ${x} ${y - r * drum - r * 1.45} Q ${x + r} ${y - r * drum - r * 1.25} ${x + r} ${y - r * drum} Z`} fill={c} stroke={INK} strokeWidth={2.4} />
  {Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${x - r + (i + 1) * r / 3} ${y - r * drum} Q ${x - r * 0.5 + (i + 1) * r / 6} ${y - r * drum - r} ${x} ${y - r * drum - r * 1.42}`} stroke={darken(c, 0.25)} strokeWidth={1.4} fill="none" />)}
  <path d={`M ${x + r * 0.15} ${y - r * drum - r * 1.4} Q ${x + r * 0.9} ${y - r * drum - r} ${x + r} ${y - r * drum}`} stroke="#FFF" strokeWidth={4} opacity={0.25} fill="none" />
  <path d={`M ${x} ${y - r * drum - r * 1.45} L ${x} ${y - r * drum - r * 1.8}`} stroke="#D9AE4A" strokeWidth={3} /><circle cx={x} cy={y - r * drum - r * 1.82} r={4} fill="#D9AE4A" /></g>;
export const SairamFar: React.FC<{t?: T20; id: string; children?: React.ReactNode; pan?: number}> = ({t = 'gold', id, children, pan = 0}) => <Jailau t={t} id={id} horizon={620} mount="karatau" pan={pan} flowers={10}>
  <g transform={`translate(${-pan * 0.25},0)`}>
    {[260, 380, 1500, 1620, 1760].map((x, i) => <Poplar key={i} x={x} y={700 + (i % 2) * 6} s={0.8} />)}
    <path d="M 380 720 L 380 600 L 1460 600 L 1460 720 Z" fill={WALL} stroke={INK} strokeWidth={3} />
    {Array.from({length: 34}).map((_, i) => <rect key={i} x={384 + i * 31.5} y={584} width={22} height={18} fill={WALL} stroke={INK} strokeWidth={1.6} />)}
    <path d="M 380 690 L 1460 690" stroke={WALLD} strokeWidth={4} opacity={0.6} />
    <Dome x={760} y={600} r={70} /><Dome x={1080} y={600} r={52} c="#3A9AB0" /><Dome x={1240} y={600} r={40} c="#2E7A9A" />
    <path d="M 900 600 L 906 420 L 930 420 L 936 600 Z" fill="#D8B88A" stroke={INK} strokeWidth={2} /><path d="M 902 470 L 934 470 M 904 520 L 932 520" stroke="#2E8AA8" strokeWidth={6} /><path d="M 900 420 L 918 396 L 936 420 Z" fill="#2E8AA8" stroke={INK} strokeWidth={2} />
    {[380, 700, 1120, 1460].map((x, i) => <Tower key={i} x={x} y={722} h={150} w={84} />)}
    <path d="M 860 722 L 860 642 Q 920 596 980 642 L 980 722 Z" fill="#2A1A10" stroke={INK} strokeWidth={2.4} />
    {[440, 560, 1290, 1380].map((x, i) => <AppleTree key={i} x={x} y={740} s={0.5} apples={6} seed={i} />)}
  </g>
  {children}
</Jailau>;
// Сайрам қақпасы (жақын): ағаш қақпа (open 0..1), арка, мұнаралар; ішінде базар
export const SairamGate: React.FC<{open?: number; id: string; children?: React.ReactNode; bazaar?: number; t?: T20}> = ({open = 0, id, children, bazaar = 0, t = 'gold'}) => { const f = useCurrentFrame();
  return <g>
    <Sky20 t={t} id={id + 'sk'} sun={[1600, 180]} clouds={3} />
    <defs><pattern id={`${id}br`} width={60} height={28} patternUnits="userSpaceOnUse"><rect width={60} height={28} fill={WALL} /><path d="M 0 27 L 60 27 M 30 0 L 30 14 M 0 14 L 60 14 M 0 0 L 0 14" stroke={WALLD} strokeWidth={2} /></pattern>
      <linearGradient id={`${id}sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#3A2410" stopOpacity={0.3} /></linearGradient></defs>
    <rect x={0} y={150} width={1920} height={760} fill={`url(#${id}br)`} /><rect x={0} y={150} width={1920} height={760} fill={`url(#${id}sh)`} />
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={i * 76} y={110} width={52} height={46} fill={WALL} stroke={INK} strokeWidth={2} />)}
    <Tower x={420} y={910} h={820} w={260} /><Tower x={1500} y={910} h={820} w={260} />
    {/* арка және ішкі көрініс (базар) */}
    <clipPath id={`${id}ar`}><path d="M 640 910 L 640 420 Q 960 180 1280 420 L 1280 910 Z" /></clipPath>
    <g clipPath={`url(#${id}ar)`}><rect x={600} y={150} width={720} height={800} fill="#E8D0A0" />
      <rect x={600} y={600} width={720} height={340} fill="#C8A878" />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={640 + i * 170} y={560 - (i % 2) * 20} width={150} height={120} fill={['#B8302A', '#2A6A8A', '#D9AE4A', '#3A7A4A'][i]} opacity={0.85 * bazaar + 0.15} /><path d={`M ${630 + i * 170} ${560 - (i % 2) * 20} L ${715 + i * 170} ${520 - (i % 2) * 20} L ${800 + i * 170} ${560 - (i % 2) * 20} Z`} fill="#E8DCC0" stroke={INK} strokeWidth={1.6} /></g>)}
      <Dome x={960} y={470} r={90} />
      {bazaar > 0 && Array.from({length: 9}).map((_, i) => { const x = 660 + ((i * 97 + f * (i % 2 ? 0.6 : -0.5)) % 640 + 640) % 640; return <g key={i} opacity={bazaar}><ellipse cx={x} cy={760 + (i % 3) * 30} rx={16} ry={5} fill="#000" opacity={0.2} /><rect x={x - 12} y={700 + (i % 3) * 30} width={24} height={58} rx={10} fill={['#6A2A4A', '#2A5A6A', '#8A6A3A', '#4A5A3A'][i % 4]} /><circle cx={x} cy={690 + (i % 3) * 30} r={11} fill="#C89670" /><path d={`M ${x - 12} ${684 + (i % 3) * 30} q 12 -14 24 0`} fill="#F2ECDC" /></g>; })}</g>
    {/* қақпа жармалары */}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${960 + sd * 320},0) scale(${sd * (1 - open * 0.82)},1)`}>
      <path d="M 0 910 L 0 420 Q -150 250 -320 300 L -320 910 Z" fill="#6A4226" stroke={INK} strokeWidth={3} />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-i * 52 - 26} 910 L ${-i * 52 - 26} ${330 + Math.abs(i - 2.5) * 20}`} stroke="#4A2C16" strokeWidth={3} />)}
      {[480, 640, 800].map((y) => <path key={y} d={`M 0 ${y} L -320 ${y}`} stroke="#3A3A3A" strokeWidth={12} />)}
      {[480, 640, 800].map((y) => [-40, -120, -200, -280].map((x) => <circle key={y + '_' + x} cx={x} cy={y} r={6} fill="#8A8A8A" stroke="#2A2A2A" strokeWidth={1.4} />))}</g>)}
    <path d="M 620 910 L 620 410 Q 960 150 1300 410 L 1300 910" fill="none" stroke={INK} strokeWidth={8} />
    <path d="M 600 400 Q 960 130 1320 400" fill="none" stroke="#2E8AA8" strokeWidth={22} /><path d="M 600 400 Q 960 130 1320 400" fill="none" stroke="#F2E6C8" strokeWidth={4} strokeDasharray="14 10" />
    <rect x={0} y={900} width={1920} height={180} fill="#B8966A" /><rect x={0} y={900} width={1920} height={12} fill="#8A6A44" />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1920} cy={930 + rnd(i + 5) * 140} rx={10 + rnd(i + 2) * 20} ry={4} fill="#9A7A52" opacity={0.5} />)}
    {children}
  </g>; };
// ── киіз үй іші: керегенің торы, уықтар, түскиіз, текемет, сандық, шырақ; orda — үлкен, кілем көп
export const YurtIn20: React.FC<{night?: boolean; orda?: boolean; id: string; children?: React.ReactNode; lamp?: [number, number]; chest?: boolean; open?: number}> = ({night, orda, id, children, lamp, chest = true, open = 0}) => { const f = useCurrentFrame(); const fl = 1 + Math.sin(f * 0.7) * 0.05 + Math.sin(f * 1.9) * 0.03;
  const felt = night ? '#5A4636' : '#C8B28E'; const lat = night ? '#3A2414' : '#8A5A2A';
  return <g>
    <defs><pattern id={`${id}kr`} width={46} height={46} patternUnits="userSpaceOnUse"><rect width={46} height={46} fill={felt} /><path d="M 0 0 L 46 46 M 46 0 L 0 46" stroke={lat} strokeWidth={5} /><circle cx={23} cy={23} r={3.4} fill={darken(lat, 0.3)} /></pattern>
      <radialGradient id={`${id}lp`}><stop offset="0" stopColor="#FFC870" stopOpacity={0.8} /><stop offset="0.35" stopColor="#FFA040" stopOpacity={0.3} /><stop offset="1" stopColor="#FF9030" stopOpacity={0} /></radialGradient>
      <linearGradient id={`${id}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? '#3A1E18' : '#8A2A22'} /><stop offset="1" stopColor={night ? '#1A0C0A' : '#5A1A14'} /></linearGradient></defs>
    {/* уықтар (төбе) */}
    <rect width={1920} height={1080} fill={night ? '#2A1E16' : '#B89A70'} />
    {Array.from({length: 26}).map((_, i) => { const a = -1.3 + i * 0.105; return <path key={i} d={`M 960 -260 L ${960 + Math.sin(a) * 2200} ${-260 + Math.cos(a) * 760}`} stroke={night ? '#6A3A1E' : '#B8302A'} strokeWidth={14} />; })}
    <ellipse cx={960} cy={-230} rx={230} ry={60} fill={night ? '#0A1028' : '#D8ECF4'} stroke="#5A3A1E" strokeWidth={14} />
    {/* кереге */}
    <rect x={0} y={330} width={1920} height={430} fill={`url(#${id}kr)`} />
    <rect x={0} y={318} width={1920} height={30} fill={night ? '#5A1E18' : '#B8302A'} />{Array.from({length: 30}).map((_, i) => <Oyu key={i} x={32 + i * 66} y={330} s={0.42} c="#F2C860" r={i % 2 ? 180 : 0} />)}
    {/* түскиіздер */}
    {[[260, 400], [1500, 410]].map(([x, y], i) => <g key={i}><rect x={x - 150} y={y} width={300} height={250} fill={i ? '#2A4A6A' : '#6A1E2A'} stroke="#D9AE4A" strokeWidth={6} />
      <rect x={x - 130} y={y + 20} width={260} height={210} fill="none" stroke="#F2C860" strokeWidth={2.4} strokeDasharray="12 6" />
      {[0, 1, 2].map((j) => <Oyu key={j} x={x - 70 + j * 70} y={y + 125} s={1.3} c={['#F2C860', '#E8E0D0', '#F2C860'][j]} r={j === 1 ? 180 : 0} />)}
      <Oyu x={x} y={y + 60} s={0.9} c="#E8E0D0" r={180} /><Oyu x={x} y={y + 190} s={0.9} c="#E8E0D0" /></g>)}
    {orda && <g>{[700, 1220].map((x, i) => <g key={i}><rect x={x - 60} y={360} width={120} height={260} fill={i ? '#D9AE4A' : '#2A6A4A'} opacity={0.85} /><path d={`M ${x - 60} 360 L ${x + 60} 360 L ${x} 420 Z`} fill="#6A1E2A" /></g>)}</g>}
    {/* еден: текемет, сырмақ */}
    <rect x={0} y={760} width={1920} height={320} fill={`url(#${id}fl)`} />
    <path d="M 120 1080 L 380 800 L 1540 800 L 1800 1080 Z" fill={night ? '#4A2A1A' : '#B84A2A'} stroke="#2A1208" strokeWidth={4} />
    <path d="M 220 1060 L 430 830 L 1490 830 L 1700 1060 Z" fill="none" stroke="#F2C860" strokeWidth={5} />
    {Array.from({length: 7}).map((_, i) => <Oyu key={i} x={560 + i * 130} y={930} s={1.5} c={night ? '#A8803A' : '#F2C860'} r={i % 2 ? 180 : 0} />)}
    {/* сандық */}
    {chest && <g transform="translate(1640,770)"><rect x={-150} y={-150} width={300} height={150} fill="#7A3A1E" stroke="#2A1208" strokeWidth={4} />
      <path d={`M -150 -150 Q 0 ${-190 - open * 0} 150 -150`} fill="#8A4A26" stroke="#2A1208" strokeWidth={4} transform={open ? `rotate(${-open * 60},-150,-150)` : undefined} />
      {[-100, 0, 100].map((x) => <g key={x}><rect x={x - 30} y={-130} width={60} height={110} fill="none" stroke="#D9AE4A" strokeWidth={5} /><Oyu x={x} y={-74} s={0.8} c="#D9AE4A" /></g>)}
      <rect x={-16} y={-110} width={32} height={36} rx={4} fill="#D9AE4A" stroke="#2A1208" strokeWidth={2} /></g>}
    {/* шырақ */}
    {(night || lamp) && <g transform={`translate(${(lamp ?? [1180, 760])[0]},${(lamp ?? [1180, 760])[1]})`}><circle r={520 * fl} fill={`url(#${id}lp)`} /><path d="M -24 0 Q -30 -40 0 -44 Q 30 -40 24 0 Z" fill="#B8863A" stroke="#4A2A10" strokeWidth={3} /><path d={`M 0 -44 Q ${-8 * fl} -70 0 ${-86 * fl} Q ${8 * fl} -70 0 -44 Z`} fill="#FFD070" /></g>}
    {children}
    {night && <rect width={1920} height={1080} fill="#0A0614" opacity={0.25} />}
  </g>; };
// ── дастархан: қымыз (тостаған), бауырсақ, ет табақ, кесе, нан
export const Dastarkhan: React.FC<{x: number; y: number; w?: number; s?: number; kymyz?: number}> = ({x, y, w = 900, s = 1, kymyz = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d={`M ${-w / 2} 0 L ${-w / 2 + 60} -110 L ${w / 2 - 60} -110 L ${w / 2} 0 Z`} fill="#F2EAD6" stroke="#8A6A44" strokeWidth={3} /><path d={`M ${-w / 2 + 20} -10 L ${-w / 2 + 70} -98 L ${w / 2 - 70} -98 L ${w / 2 - 20} -10 Z`} fill="none" stroke="#B8302A" strokeWidth={4} strokeDasharray="16 8" />
  <ellipse cx={0} cy={-56} rx={110} ry={32} fill="#E8E0D0" stroke="#5A4A3A" strokeWidth={3} /><ellipse cx={0} cy={-60} rx={86} ry={22} fill="#C89A6A" /><path d="M -60 -64 q 20 -14 40 0 q 20 -14 40 0 q 20 -14 40 0" stroke="#8A5A2A" strokeWidth={4} fill="none" />
  {[-260, -180, 180, 260].map((xx, i) => <g key={i} transform={`translate(${xx},${-40 - (i % 2) * 30})`}><path d="M -24 0 Q -26 -22 -20 -26 L 20 -26 Q 26 -22 24 0 Q 0 8 -24 0 Z" fill="#F4F0E6" stroke="#2A5A8A" strokeWidth={2.4} /><ellipse cx={0} cy={-26} rx={20} ry={5} fill={kymyz ? '#F2EEE2' : '#C8A070'} /></g>)}
  {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-130 + (i % 7) * 22 + (i > 6 ? 10 : 0)} cy={-80 + Math.floor(i / 7) * 16} rx={12} ry={9} fill="#C88A3A" stroke="#7A4A1A" strokeWidth={1.4} />)}
  {Array.from({length: 10}).map((_, i) => <ellipse key={'b' + i} cx={110 + (i % 5) * 22} cy={-82 + Math.floor(i / 5) * 16} rx={12} ry={9} fill="#D8A050" stroke="#7A4A1A" strokeWidth={1.4} />)}
  <g transform="translate(-340,-60)"><circle r={36} fill="#D8B070" stroke="#7A5A2A" strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-26 + i * 16} -6 l 8 12`} stroke="#7A5A2A" strokeWidth={2} />)}</g>
</g>;
// тостаған/ожаумен қымыз құю
export const Saba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -60 0 Q -80 -90 -40 -150 L -20 -190 L 20 -190 L 40 -150 Q 80 -90 60 0 Q 0 16 -60 0 Z" fill="#5A3A22" stroke="#2A1A0E" strokeWidth={3} />{[-110, -60].map((yy) => <path key={yy} d={`M -60 ${yy} Q 0 ${yy + 10} 60 ${yy}`} stroke="#D9AE4A" strokeWidth={4} fill="none" />)}<Oyu x={0} y={-80} s={0.8} c="#D9AE4A" /></g>;
// ── монтаж заттары (001)
export const Coin: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}><circle r={120} fill="#D9AE4A" stroke="#7A5A1A" strokeWidth={6} /><circle r={98} fill="none" stroke="#A8862A" strokeWidth={4} /><circle r={84} fill="#E8C460" />{Array.from({length: 16}).map((_, i) => <circle key={i} cx={Math.cos(i * 0.39) * 108} cy={Math.sin(i * 0.39) * 108} r={4} fill="#A8862A" />)}<Oyu x={0} y={-10} s={2.4} c="#A8862A" /><path d="M -40 -60 Q 20 -90 60 -40" stroke="#FFF" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" /></g>;
export const Carpet: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-300} y={-190} width={600} height={380} fill="#8A1E24" stroke="#3A0C0E" strokeWidth={6} /><rect x={-270} y={-160} width={540} height={320} fill="none" stroke="#D9AE4A" strokeWidth={10} /><rect x={-230} y={-120} width={460} height={240} fill="#2A3A6A" />
  {[0, 1, 2].map((i) => <g key={i}><path d={`M ${-150 + i * 150} -70 l 60 70 l -60 70 l -60 -70 Z`} fill="#D9AE4A" /><path d={`M ${-150 + i * 150} -40 l 32 40 l -32 40 l -32 -40 Z`} fill="#8A1E24" /></g>)}{Array.from({length: 22}).map((_, i) => <path key={i} d={`M ${-290 + i * 27.6} 190 l 0 30`} stroke="#E8DCC0" strokeWidth={4} />)}</g>;
export const Phone: React.FC<{s?: number; text?: string; sub?: string; k?: number}> = ({s = 1, text, sub, k = 1}) => <g transform={`scale(${s})`}><rect x={-130} y={-260} width={260} height={520} rx={36} fill="#14161C" stroke="#4A4E58" strokeWidth={4} /><rect x={-116} y={-236} width={232} height={472} rx={22} fill="#1E2A44" />
  <rect x={-30} y={-252} width={60} height={10} rx={5} fill="#2A2E38" />{text && <g opacity={k}><text y={-20} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={50} fill="#FFFFFF">{text}</text>{sub && <text y={30} textAnchor="middle" fontFamily="Rubik" fontWeight={600} fontSize={26} fill="#E8A13A">{sub}</text>}
    <g transform="translate(0,110)"><path d="M -60 0 l 30 -30 l 30 20 l 40 -60 l 20 20" stroke="#4AE07A" strokeWidth={6} fill="none" /></g></g>}</g>;
export const OldPhoto: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}><rect x={-210} y={-160} width={420} height={320} fill="#F2E6CC" stroke="#8A6A44" strokeWidth={4} /><rect x={-186} y={-136} width={372} height={240} fill="#B89A70" />
  {[-80, 0, 80].map((x, i) => <g key={i}><circle cx={x} cy={-40 + (i === 1 ? -10 : 0)} r={26} fill="#7A5A3A" /><path d={`M ${x - 40} 104 Q ${x - 40} 0 ${x} -8 Q ${x + 40} 0 ${x + 40} 104 Z`} fill="#5A3E26" /></g>)}<rect x={-186} y={-136} width={372} height={240} fill="#6A4A2A" opacity={0.2} /></g>;
// ── кәріз ауылы: бақша, арық (су екіге бөлінеді), кәріз құдықтары
export const KarizAul: React.FC<{t?: T20; id: string; children?: React.ReactNode; split?: number; water?: number; pan?: number}> = ({t = 'gold', id, children, split = 0, water = 1, pan = 0}) => { const f = useCurrentFrame();
  return <Jailau t={t} id={id} horizon={600} mount="karatau" pan={pan} flowers={8} g="gold">
    <g transform={`translate(${-pan * 0.3},0)`}>
      {[150, 520, 900, 1280, 1660].map((x, i) => <g key={i}><ellipse cx={x} cy={660 + i * 2} rx={60} ry={14} fill="#A88A5A" stroke="#6A4A2A" strokeWidth={2} /><ellipse cx={x} cy={656 + i * 2} rx={22} ry={6} fill="#2A1A10" /></g>)}
      {[1450, 1560, 1700, 1820].map((x, i) => <AppleTree key={i} x={x} y={760 + (i % 2) * 20} s={0.55} apples={8} seed={i + 3} />)}
      <Yurt20 x={300} y={720} s={0.42} smoke band="#2A6A8A" />
      {/* бақша жолақтары */}
      <path d="M 1100 980 L 1250 760 L 1920 760 L 1920 1000 Z" fill="#7A5A32" />{Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${1130 + i * 20} ${960 - i * 30} L 1920 ${960 - i * 30}`} stroke="#5A7A2A" strokeWidth={10} strokeDasharray="20 14" />)}
    </g>
    {/* арық: кәріз аузынан шығып, екі тармаққа бөлінеді */}
    <path d="M -40 860 Q 300 840 640 880 L 760 890" stroke="#6A4A2A" strokeWidth={60} fill="none" /><path d="M -40 860 Q 300 840 640 880 L 760 890" stroke={water ? '#6AA8C8' : '#8A6A44'} strokeWidth={40} fill="none" />
    <path d="M 760 890 Q 1000 900 1200 980 L 1400 1100" stroke="#6A4A2A" strokeWidth={50} fill="none" /><path d="M 760 890 Q 1000 900 1200 980 L 1400 1100" stroke="#6AA8C8" strokeWidth={32 * (1 - split * 0.4)} fill="none" />
    <path d="M 760 890 Q 1000 850 1300 830 L 1600 820" stroke="#6A4A2A" strokeWidth={46} fill="none" /><path d="M 760 890 Q 1000 850 1300 830 L 1600 820" stroke={split > 0 ? '#6AA8C8' : '#8A6A44'} strokeWidth={28 * split} fill="none" />
    {Array.from({length: 12}).map((_, i) => { const k = ((f * 0.01 + i / 12) % 1); return <circle key={i} cx={-40 + k * 800} cy={860 + Math.sin(k * 4) * 12} r={3} fill="#E8F4F8" opacity={0.8 * water} />; })}
    {/* бөгет тақтайы */}
    <rect x={748} y={850} width={16} height={80} fill="#6A4A2A" stroke="#2A1A0E" strokeWidth={2} transform={`rotate(${-20 + split * 40},756,890)`} />
    {children}
  </Jailau>; };
// ── таразы (тепе-тең)
export const Scale: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -60 0 L 60 0 L 20 -30 L -20 -30 Z" fill="#8A6A3A" stroke="#2A1A0E" strokeWidth={3} /><rect x={-8} y={-330} width={16} height={300} fill="#B8963A" stroke="#2A1A0E" strokeWidth={3} />
  <g transform={`rotate(${tilt},0,-320)`}><rect x={-240} y={-328} width={480} height={14} rx={7} fill="#D9AE4A" stroke="#2A1A0E" strokeWidth={3} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 220},-320) rotate(${-tilt})`}><path d="M 0 0 L -70 140 M 0 0 L 70 140" stroke="#5A4A2A" strokeWidth={3} /><path d="M -90 140 Q 0 190 90 140 Z" fill="#D9AE4A" stroke="#2A1A0E" strokeWidth={3} /></g>)}</g>
  <circle cy={-334} r={14} fill="#D9AE4A" stroke="#2A1A0E" strokeWidth={3} /></g>;
// кірпіш қабырға бірте-бірте қаланады (021)
export const BrickWall: React.FC<{k: number; x?: number; y?: number}> = ({k, x = 960, y = 900}) => { const rows = 9, cols = 10; const n = Math.floor(k * rows * cols);
  return <g transform={`translate(${x - cols * 50},${y})`}>{Array.from({length: n}).map((_, i) => { const r = Math.floor(i / cols), c = i % cols; const last = i === n - 1; return <rect key={i} x={c * 100 + (r % 2) * 50 - 25} y={-(r + 1) * 46 - (last ? 20 : 0)} width={96} height={42} rx={3} fill={i % 3 ? '#B8865A' : '#A8764A'} stroke="#5A3A1E" strokeWidth={2.4} />; })}</g>; };
// ── тас тақ (бос), ту, сепия үшін
export const Throne: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-160} y={-120} width={320} height={120} fill="#7A3A1E" stroke="#2A1208" strokeWidth={4} /><rect x={-140} y={-420} width={280} height={300} rx={20} fill="#8A4A26" stroke="#2A1208" strokeWidth={4} />
  <rect x={-110} y={-390} width={220} height={240} rx={14} fill="#6A1E2A" stroke="#D9AE4A" strokeWidth={6} /><Oyu x={0} y={-280} s={2} c="#D9AE4A" /><path d="M -170 -120 L -170 -260 L -140 -260 M 170 -120 L 170 -260 L 140 -260" stroke="#D9AE4A" strokeWidth={10} fill="none" /></g>;
export {Sheep};

// ══ КІТАП20: «Тарих-и Рашиди» — парсы тілінде (Дулати кітабын парсыша жазған), араб әрпі, оңнан солға.
// write 0..1 — жолдар оң беттен басталып, әр жол оңнан солға жазылады; pen — қамыс қалам ұшы жазылып жатқан нүктеде.
const RIGHT_PAGE: [string, boolean][] = [['بسم الله الرحمن الرحیم', true], ['ذکر قاسم خان', true], ['قاسم خان پسر جانی بیک خان بود', false], ['بعد از جوجی خان در دشت قبچاق', false], ['هیچ خانی چون او نبوده است', false], ['خلق او از هزار هزار زیاده بود', false], ['و سپاه او بسیار بود', false]];
const LEFT_PAGE: [string, boolean][] = [['سلطان سعید خان به نزد او آمد', false], ['قاسم خان گفت ما مردم صحرا نشینیم', false], ['مال ما اسب است', false], ['گوشت او طعام ما و شیر او شراب ما', false], ['و پوست او لباس ماست', false], ['و دو اسب داشت که دوست میداشت', false], ['تمام شد', true]];
export const ReedPen: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>
  {/* ұшы (0,0): қамыс сабы жоғары-оңға қарай */}
  <g transform="rotate(-50)"><path d="M 0 0 L 14 -3 L 150 -5 L 152 5 L 14 3 Z" fill="#C9A66B" stroke="#5A3A1E" strokeWidth={1.6} />
    {[40, 80, 120].map((k) => <path key={k} d={`M ${k} -5 L ${k} 5`} stroke="#8A6A3A" strokeWidth={2} />)}
    <path d="M 0 0 L 14 -3 L 14 3 Z" fill="#1A120C" /><path d="M 2 0 L 22 0" stroke="#1A120C" strokeWidth={1} opacity={0.6} /></g></g>;
export const Kitab20: React.FC<{x: number; y: number; s?: number; write?: number; pen?: boolean; pages?: {r: [string, boolean][]; l: [string, boolean][]}}> = ({x, y, s = 1, write = 1, pen = true, pages}) => { const f = useCurrentFrame(); const ink = '#3A2414';
  const RP = pages?.r ?? RIGHT_PAGE, LP = pages?.l ?? LEFT_PAGE;
  const all = [...RP.map((l, i) => ({t: l[0], red: l[1], side: 1, i})), ...LP.map((l, i) => ({t: l[0], red: l[1], side: -1, i}))];
  const N = all.length; const pos = Math.max(0, Math.min(1, write)) * N; let tip: [number, number] | null = null;
  const X0 = 22, X1 = 196, LH = 28, Y0 = -132; // бет ішіндегі мәтін аймағы
  const lines = all.map((l, n) => { const k = Math.max(0, Math.min(1, pos - n)); if (k <= 0) return null;
    const right = l.side > 0 ? X1 : -X0, left = l.side > 0 ? X0 : -X1; const head = l.red && l.i < 2; const w = head ? (X1 - X0) * (l.i === 0 ? 0.8 : 0.5) : (X1 - X0);
    const r0 = head ? (right + left) / 2 + w / 2 : right; const yy = Y0 + l.i * LH; const rev = w * k;
    if (k < 1) tip = [r0 - rev, yy - 2];
    return <g key={n}><clipPath id={`kc${n}`}><rect x={r0 - rev - 2} y={yy - 26} width={rev + 4} height={34} /></clipPath>
      <text x={r0} y={yy} direction="rtl" textAnchor="start" fontFamily="Amiri" fontWeight={head ? 700 : 400} fontSize={head ? 21 : 19} fill={l.red ? '#9A2A1A' : '#2A1A10'} textLength={w} lengthAdjust="spacingAndGlyphs" clipPath={`url(#kc${n})`}>{l.t}</text></g>; });
  const done = pos >= N; const t = tip as [number, number] | null;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={74} rx={250} ry={20} fill="rgba(0,0,0,0.3)" />
    <path d="M -232 -192 Q -116 -212 0 -186 Q 116 -212 232 -192 L 232 64 Q 116 44 0 70 Q -116 44 -232 64 Z" fill="#6A3A1E" stroke={ink} strokeWidth={4} />
    <path d="M -218 -182 Q -104 -198 0 -176 L 0 60 Q -104 38 -218 54 Z" fill="#F2E4C2" stroke="#A8865A" strokeWidth={2} />
    <path d="M 218 -182 Q 104 -198 0 -176 L 0 60 Q 104 38 218 54 Z" fill="#EFDDB6" stroke="#A8865A" strokeWidth={2} />
    {/* бет жиегіндегі алтын-қызыл жақтау (жазба кітаптағыдай) */}
    <rect x={X0 - 8} y={Y0 - 30} width={X1 - X0 + 16} height={LH * 7 + 14} fill="none" stroke="#B8863A" strokeWidth={1.6} />
    <rect x={-X1 - 8} y={Y0 - 30} width={X1 - X0 + 16} height={LH * 7 + 14} fill="none" stroke="#B8863A" strokeWidth={1.6} />
    <path d="M 0 -176 L 0 60" stroke="#8A6A44" strokeWidth={3} />
    {lines}
    {/* сия сауыт */}
    <g transform="translate(270,10)"><path d="M -22 0 Q -28 -32 -13 -38 L 13 -38 Q 28 -32 22 0 Z" fill="#2A3A5A" stroke="#0E1424" strokeWidth={2} /><rect x={-11} y={-46} width={22} height={10} fill="#1A1A2A" /></g>
    {pen && (t && !done ? <g transform={`translate(${t[0] + Math.sin(f * 0.9) * 1.5},${t[1] + Math.sin(f * 1.7) * 2.5})`}><ReedPen s={0.9} /></g>
      : <g transform="translate(250,-10)"><ReedPen s={0.9} /></g>)}
  </g>; };
