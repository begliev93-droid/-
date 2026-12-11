// ep13 орындары: заманауи стиль — қабатты градиент, жарық, тереңдік (алыс қабат бұлдыр), түсті ою
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Oyu, Vignette} from '../lib/p2/scenery13';

export type TOD = 'dawn' | 'day' | 'noon' | 'sunset' | 'night';
const SKY: Record<TOD, [string, string, string]> = {
  dawn: ['#3A4A8A', '#E89A7A', '#FFE0B0'], day: ['#3A9AD8', '#8ACFEA', '#E8F0E0'], noon: ['#2E8ED6', '#7AC8EA', '#F4EED0'],
  sunset: ['#3A2A6A', '#E8604A', '#FFC060'], night: ['#060A22', '#14204A', '#2A3A64'],
};
const GROUND: Record<TOD, [string, string, string]> = {
  dawn: ['#8A9A6A', '#6A7A4A', '#4A5A34'], day: ['#A8C070', '#86A452', '#5E7E36'], noon: ['#B8C878', '#94AC58', '#6A8A3A'],
  sunset: ['#B08A5A', '#8A6A3A', '#5A4626'], night: ['#1E2A2E', '#162024', '#0E1418'],
};
// дала: аспан, күн/ай, алыс таулар (бұлдыр), төбелер, шөп
export const Land: React.FC<{t?: TOD; id?: string; sun?: [number, number]; horizon?: number; children?: React.ReactNode; mount?: boolean}> = ({t = 'day', id = 'ld', sun, horizon = 640, children, mount = true}) => {
  const f = useCurrentFrame(); const [s0, s1, s2] = SKY[t]; const [g0, g1, g2] = GROUND[t]; const night = t === 'night';
  const sp: [number, number] = sun ?? (t === 'dawn' ? [380, horizon - 40] : t === 'sunset' ? [1500, horizon - 60] : night ? [1500, 180] : [1550, 160]);
  return <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s0} /><stop offset="0.65" stopColor={s1} /><stop offset="1" stopColor={s2} /></linearGradient>
      <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={g0} /><stop offset="0.4" stopColor={g1} /><stop offset="1" stopColor={g2} /></linearGradient>
      <radialGradient id={`${id}sun`}><stop offset="0" stopColor={night ? '#F4F0E0' : '#FFF6D8'} stopOpacity={1} /><stop offset="0.25" stopColor={night ? '#E8E4D4' : '#FFE8A0'} stopOpacity={0.6} /><stop offset="1" stopColor="#FFE8A0" stopOpacity={0} /></radialGradient>
      <filter id={`${id}b3`}><feGaussianBlur stdDeviation={3} /></filter><filter id={`${id}b8`}><feGaussianBlur stdDeviation={8} /></filter>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}sky)`} />
    {night && Array.from({length: 90}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * horizon * 0.9} r={0.8 + rnd(i + 9) * 1.8} fill="#FFFFFF" opacity={0.35 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    <circle cx={sp[0]} cy={sp[1]} r={night ? 160 : 320} fill={`url(#${id}sun)`} />
    <circle cx={sp[0]} cy={sp[1]} r={night ? 46 : 58} fill={night ? '#F2EEDC' : t === 'sunset' ? '#FFD080' : '#FFF8E0'} opacity={0.95} />
    {!night && [0, 1, 2, 3].map((i) => { const cx = ((rnd(i) * 1920 + f * (0.15 + i * 0.05)) % 2300) - 200; const cy = 90 + rnd(i + 3) * 220; return <g key={i} opacity={t === 'sunset' ? 0.55 : 0.8} filter={`url(#${id}b3)`}>
      <ellipse cx={cx} cy={cy} rx={150} ry={30} fill={t === 'sunset' ? '#F8B090' : '#FFFFFF'} /><ellipse cx={cx + 60} cy={cy - 18} rx={80} ry={30} fill={t === 'sunset' ? '#F8B090' : '#FFFFFF'} /><ellipse cx={cx - 70} cy={cy - 8} rx={60} ry={22} fill={t === 'sunset' ? '#F8B090' : '#FFFFFF'} /></g>; })}
    {mount && <g filter={`url(#${id}b8)`} opacity={0.75}><path d={`M 0 ${horizon} L 0 ${horizon - 120} L 220 ${horizon - 210} L 380 ${horizon - 140} L 600 ${horizon - 260} L 820 ${horizon - 150} L 1100 ${horizon - 230} L 1300 ${horizon - 130} L 1560 ${horizon - 240} L 1760 ${horizon - 150} L 1920 ${horizon - 190} L 1920 ${horizon} Z`} fill={night ? '#1A2244' : darken(s1, 0.25)} />
      {!night && <path d={`M 600 ${horizon - 260} L 650 ${horizon - 222} L 560 ${horizon - 230} Z M 1560 ${horizon - 240} L 1610 ${horizon - 200} L 1515 ${horizon - 205} Z`} fill="#FFFFFF" opacity={0.8} />}</g>}
    <path d={`M 0 ${horizon - 30} Q 480 ${horizon - 90} 960 ${horizon - 40} T 1920 ${horizon - 60} L 1920 ${horizon + 40} L 0 ${horizon + 40} Z`} fill={darken(g0, 0.12)} filter={`url(#${id}b3)`} />
    <rect x={0} y={horizon - 10} width={1920} height={1090 - horizon} fill={`url(#${id}gr)`} />
    {Array.from({length: 60}).map((_, i) => { const x = rnd(i * 2) * 1920, y = horizon + 40 + rnd(i * 2 + 1) ** 0.7 * (1080 - horizon - 40); const k = (y - horizon) / (1080 - horizon);
      return <path key={i} d={`M ${x} ${y} q ${-4 * k} ${-18 * k - 4} ${-8 * k} ${-26 * k - 6} M ${x} ${y} q ${2 * k} ${-20 * k - 4} ${6 * k} ${-30 * k - 6} M ${x} ${y} q ${6 * k} ${-14 * k} ${14 * k} ${-20 * k - 4}`} stroke={darken(g1, 0.25)} strokeWidth={1.5 + k * 2} fill="none" opacity={0.7} />; })}
    {children}
    {night && <rect width={1920} height={1080} fill="#0A1030" opacity={0.25} />}
    <Vignette id={id} k={night ? 1.5 : t === 'sunset' ? 1.1 : 0.8} />
  </g>;
};

// ақ орда (киіз үй) — сырты, шынайы: туырлық, үзік, бау-басқұр, есік (doorOpen 0..1)
export const Yurt13: React.FC<{x: number; y: number; s?: number; felt?: string; band?: string; door?: string; doorOpen?: number; night?: boolean; smoke?: boolean; patched?: boolean}> = ({x, y, s = 1, felt = '#F6F0E2', band = '#1F3A6A', door = '#C9A24A', doorOpen = 0, night, smoke, patched}) => { const f = useCurrentFrame(); const fd = night ? darken(felt, 0.55) : felt;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={300} ry={26} fill="rgba(0,0,0,0.22)" />
    <path d="M -280 0 L -280 -190 Q -250 -330 0 -380 Q 250 -330 280 -190 L 280 0 Z" fill={fd} stroke={darken(fd, 0.45)} strokeWidth={4} />
    <path d="M -250 -10 L -250 -190 Q -224 -300 -60 -350" stroke={lighten(fd, 0.4)} strokeWidth={14} fill="none" opacity={0.35} />
    <path d="M 120 -10 L 160 -10 L 200 -190 Q 190 -270 80 -340" stroke={darken(fd, 0.15)} strokeWidth={60} fill="none" opacity={0.25} />
    {[-190, -210].map((yy, i) => <path key={i} d={`M -280 ${yy + i * 40} L 280 ${yy + i * 40}`} stroke={night ? darken(band, 0.5) : band} strokeWidth={i ? 8 : 22} />)}
    {Array.from({length: 12}).map((_, i) => <Oyu key={i} x={-260 + i * 47} y={-197} s={0.55} c={night ? '#6A5A3A' : '#F2D27A'} r={i % 2 ? 180 : 0} />)}
    <path d="M -280 -190 Q -250 -330 0 -380 Q 250 -330 280 -190" fill="none" stroke={night ? darken(band, 0.5) : band} strokeWidth={8} />
    {[-200, -110, 0, 110, 200].map((dx) => <path key={dx} d={`M ${dx * 0.3} -372 Q ${dx * 0.8} -330 ${dx * 1.2} -200`} stroke={darken(fd, 0.2)} strokeWidth={3} fill="none" opacity={0.5} />)}
    <ellipse cx={0} cy={-378} rx={56} ry={12} fill={darken(fd, 0.3)} stroke={darken(fd, 0.5)} strokeWidth={3} />
    {patched && [[-180, -110, 70, 50], [150, -260, 60, 40]].map(([px, py, w, h], i) => <rect key={i} x={px} y={py} width={w} height={h} fill={darken(fd, 0.18)} stroke={darken(fd, 0.4)} strokeWidth={2} strokeDasharray="6 4" transform={`rotate(${i ? 6 : -4},${px},${py})`} />)}
    {/* есік */}
    <rect x={-70} y={-190} width={140} height={190} fill={night ? '#FFB850' : '#2A1810'} opacity={night ? 0.95 : 1} />
    {night && <rect x={-70} y={-190} width={140} height={190} fill="#FFE0A0" opacity={0.4 * doorOpen} />}
    <g transform={`translate(-70,0) scale(${1 - doorOpen * 0.85},1)`}><rect x={0} y={-190} width={140} height={190} fill={night ? darken(door, 0.5) : door} stroke="#3A2410" strokeWidth={4} />
      <rect x={14} y={-176} width={112} height={74} fill="none" stroke="#7A2A1A" strokeWidth={4} /><rect x={14} y={-90} width={112} height={74} fill="none" stroke="#7A2A1A" strokeWidth={4} /><Oyu x={70} y={-145} s={1.2} c="#7A2A1A" /><Oyu x={70} y={-60} s={1.2} c="#7A2A1A" /></g>
    <path d="M -84 -200 L 84 -200 L 84 0 M -84 -200 L -84 0" stroke="#5A3A1A" strokeWidth={8} fill="none" />
    {smoke && [0, 1, 2].map((i) => { const tt = ((f * 0.008 + i / 3) % 1); return <ellipse key={i} cx={10 + Math.sin(tt * 5) * 30 + tt * 60} cy={-400 - tt * 300} rx={24 + tt * 40} ry={18 + tt * 24} fill={night ? '#8A94B0' : '#FFFFFF'} opacity={(1 - tt) * 0.35} />; })}
  </g>; };

// Аяздың ақ ордасы — сырты (таң/күн/түн/кеш)
export const AyazOut: React.FC<{t?: TOD; doorOpen?: number; children?: React.ReactNode; id?: string}> = ({t = 'day', doorOpen = 0, children, id = 'ao'}) => <Land t={t} id={id} horizon={600}>
  <Yurt13 x={260} y={640} s={0.45} band="#7A2A2A" night={t === 'night'} smoke />
  <Yurt13 x={1680} y={650} s={0.5} band="#2A6A5A" night={t === 'night'} />
  {/* бөкен арба, ағаш керме — тереңдік */}
  <g opacity={0.9}><path d="M 1240 760 L 1500 760 M 1260 760 L 1260 690 M 1480 760 L 1480 690 M 1250 700 L 1490 700" stroke={t === 'night' ? '#2A1E14' : '#6A4424'} strokeWidth={8} /></g>
  <Yurt13 x={880} y={800} s={1.12} night={t === 'night'} doorOpen={doorOpen} smoke={t !== 'night'} />
  {children}
</Land>;

// Аяздың ордасының іші (шағын, жылы): кереге, тұскиіз, сандық, текемет; түнде — шырағдан
export const AyazIn: React.FC<{night?: boolean; children?: React.ReactNode; id?: string}> = ({night, children, id = 'ai'}) => { const wallA = night ? '#3A2418' : '#C8925A', wallB = night ? '#160C08' : '#7A4A28';
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wallB} /><stop offset="0.65" stopColor={wallA} /><stop offset="1" stopColor={darken(wallA, 0.25)} /></linearGradient>
      <pattern id={`${id}k`} width={52} height={52} patternUnits="userSpaceOnUse"><path d="M 0 0 L 52 52 M 52 0 L 0 52" stroke={night ? '#140A06' : '#6A3A1A'} strokeWidth={4} /><circle cx={26} cy={26} r={3.5} fill={night ? '#2A1A10' : '#E8C080'} /></pattern></defs>
    <rect width={1920} height={1080} fill={`url(#${id}w)`} />
    {Array.from({length: 20}).map((_, i) => { const xx = -100 + i * 110; return <path key={i} d={`M ${xx} 470 L ${960 + (xx - 960) * 0.2} -100`} stroke={night ? '#3A1A10' : '#A8402A'} strokeWidth={12} />; })}
    <rect x={0} y={460} width={1920} height={330} fill={`url(#${id}k)`} opacity={0.85} />
    <rect x={0} y={452} width={1920} height={16} fill={night ? '#3A1A12' : '#2A5A7A'} />
    {/* тұскиіз (көк-жасыл, заманауи түс) */}
    <g transform="translate(1320,490)"><rect width={420} height={250} rx={10} fill={night ? '#16303A' : '#1E6A7A'} stroke="#0E2A30" strokeWidth={4} /><rect x={16} y={16} width={388} height={218} rx={6} fill="none" stroke={night ? '#6A5A3A' : '#F2D27A'} strokeWidth={4} strokeDasharray="16 6" />
      <Oyu x={210} y={110} s={2.6} c={night ? '#6A5A3A' : '#F2D27A'} /><Oyu x={90} y={130} s={1.2} c={night ? '#6A5A3A' : '#F6A24A'} /><Oyu x={330} y={130} s={1.2} c={night ? '#6A5A3A' : '#F6A24A'} /></g>
    {/* қаптал: жиналған көрпелер */}
    <g transform="translate(330,770)">{['#C83A3A', '#E8B040', '#2E7A9A', '#7A3A8A'].map((c, i) => <rect key={i} x={-170 + i * 4} y={-50 - i * 28} width={340 - i * 8} height={26} rx={13} fill={night ? darken(c, 0.55) : c} stroke={darken(c, 0.6)} strokeWidth={3} />)}</g>
    <path d="M 0 790 L 1920 790 L 1920 1080 L 0 1080 Z" fill={night ? '#1A0E08' : '#5A3418'} />
    <path d="M 160 810 L 1760 810 L 1980 1080 L -60 1080 Z" fill={night ? '#3A1218' : '#8A2A3A'} /><path d="M 220 830 L 1700 830 L 1880 1080 L 40 1080 Z" fill="none" stroke={night ? '#5A4A2A' : '#F2C86A'} strokeWidth={6} />
    {[400, 960, 1520].map((cx) => <Oyu key={cx} x={cx} y={950} s={2.4} c={night ? '#5A4A2A' : '#F2C86A'} />)}
    {children}
    {night && <rect width={1920} height={1080} fill="#08040A" opacity={0.25} />}
    <Vignette id={id} k={night ? 1.7 : 1} />
  </g>; };

// Сәрсеннің жамаулы үйі (ой-сурет): кенеп, ескі кілем, бос табақ
export const SarsenHut: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'sh'}) => <g>
  <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4636" /><stop offset="1" stopColor="#8A7258" /></linearGradient></defs>
  <rect width={1920} height={1080} fill={`url(#${id}w)`} />
  {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-60 + i * 150} 560 L ${960 + (-60 + i * 150 - 960) * 0.25} -60`} stroke="#4A3626" strokeWidth={10} />)}
  {[[300, 220, 120, 90], [1300, 300, 140, 80], [800, 120, 90, 70]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#7A6450" stroke="#3A2A1C" strokeWidth={2} strokeDasharray="6 4" transform={`rotate(${i * 5 - 4},${x},${y})`} />)}
  <path d="M 0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#4A3A2A" /><path d="M 300 790 L 1620 790 L 1760 1060 L 160 1060 Z" fill="#7A3A2A" opacity={0.7} /><path d="M 340 806 L 1580 806 L 1700 1040 L 220 1040 Z" fill="none" stroke="#B8945A" strokeWidth={4} strokeDasharray="10 8" opacity={0.6} />
  {/* жарық — кішкентай терезеден */}
  <path d="M 1500 120 L 1580 120 L 1200 1080 L 960 1080 Z" fill="#FFF0C8" opacity={0.12} />
  {children}
  <Vignette id={id} k={1.4} />
</g>;

// егістік: жыртылған жер жолақтары
export const Field: React.FC<{t?: TOD; children?: React.ReactNode; id?: string}> = ({t = 'day', children, id = 'fd'}) => <Land t={t} id={id} horizon={560}>
  <g>{Array.from({length: 11}).map((_, i) => { const y0 = 600 + i * i * 4.6 + i * 8; const y1 = 600 + (i + 1) * (i + 1) * 4.6 + (i + 1) * 8; return <path key={i} d={`M 0 ${y0} L 1920 ${y0} L 1920 ${y1} L 0 ${y1} Z`} fill={i % 2 ? '#7A5232' : '#8E6440'} />; })}
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1920} cy={640 + rnd(i + 3) * 420} rx={6} ry={3} fill="#5A3A20" opacity={0.6} />)}</g>
  {children}
</Land>;
