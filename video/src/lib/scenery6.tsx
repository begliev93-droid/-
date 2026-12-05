import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT, SW} from './theme';
import {rnd} from './util';

// ═════════ Сериал 2: Африка — саванна, деревня, баобаб, лес, небо Ньяме ═════════
export type ASky = 'day' | 'sunset' | 'night' | 'dawn' | 'storm';
const SKY: Record<ASky, [string, string]> = {day: ['#7FD3E0', '#D9F2EE'], sunset: ['#F28A3A', '#FFD27A'], night: ['#0E2A4A', '#1E5A6E'], dawn: ['#F7B58A', '#FFE9B8'], storm: ['#3A4256', '#6A7486']};
export const SkyBg: React.FC<{sky?: ASky; id?: string}> = ({sky = 'day', id = 'as'}) => { const [a, b] = SKY[sky]; const f = useCurrentFrame();
  return <g><defs><linearGradient id={id + sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-800} y={-800} width={3520} height={2700} fill={`url(#${id + sky})`} />
    {sky === 'night' && Array.from({length: 70}).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 2300} cy={-100 + rnd(i + 99) * 700} r={1.5 + rnd(i + 7) * 2.5} fill="#FFF8DC" opacity={0.5 + Math.sin(f * 0.08 + i) * 0.3} />)}
    {(sky === 'day' || sky === 'dawn') && <circle cx={1500} cy={170} r={90} fill="#FFF1B0" opacity={0.9} />}
    {sky === 'sunset' && <circle cx={1350} cy={560} r={150} fill="#FFE08A" opacity={0.95} />}
    {sky === 'night' && <circle cx={1550} cy={160} r={70} fill="#FFF8DC" />}
  </g>; };
// акация с плоской кроной
export const Acacia: React.FC<{x: number; y: number; s?: number; dark?: boolean}> = ({x, y, s = 1, dark}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -8 0 L -4 -140 L -60 -220 M -4 -140 L 50 -230 M -4 -140 L 0 -240" stroke={dark ? '#1E2A2A' : '#5A3A22'} strokeWidth={14} fill="none" strokeLinecap="round" />
  <path d="M -180 -230 Q -120 -290 0 -285 Q 140 -290 190 -235 Q 100 -215 0 -220 Q -100 -215 -180 -230 Z" fill={dark ? '#1E3A34' : '#5E8A2E'} stroke={OUT} strokeWidth={4} />
</g>;
// баобаб
export const Baobab: React.FC<{x: number; y: number; s?: number; night?: boolean; web?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, night, web, children}) => {
  const tr = night ? '#5A3A30' : '#A0644A'; const lf = night ? '#1E4A3A' : '#5E9A3A';
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-330, -950, 110], [-120, -1050, 120], [90, -1060, 120], [290, -960, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={lf} stroke={OUT} strokeWidth={5} />)}
    <path d="M -280 0 Q -330 -300 -250 -560 Q -220 -680 -170 -740 L -330 -900 L -290 -930 L -130 -790 L -150 -1000 L -100 -1010 L -60 -800 L 60 -1010 L 110 -990 L 50 -790 L 250 -940 L 290 -905 L 160 -740 Q 220 -680 250 -560 Q 330 -300 290 0 Z" fill={tr} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    {[-180, -80, 40, 160].map((xx, i) => <path key={i} d={`M ${xx} -60 Q ${xx + 14 - xx * 0.1} -360 ${xx * 0.6} -680`} stroke="#7A4A36" strokeWidth={6} fill="none" opacity={0.6} />)}
    {[[-250, -1000, 70], [-20, -1100, 80], [200, -1030, 80]].map(([cx, cy, r], i) => <circle key={'l' + i} cx={cx} cy={cy} r={r} fill={lf} stroke={OUT} strokeWidth={5} opacity={0.95} />)}
    {web && <Web x={-280} y={-860} r={110} />}
    {children}
  </g>;
};
export const Web: React.FC<{x: number; y: number; r?: number; o?: number; k?: number}> = ({x, y, r = 120, o = 0.85, k = 1}) => <g transform={`translate(${x},${y})`} opacity={o}>
  {Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r * k} y2={Math.sin(a) * r * k} stroke="#F4F4F4" strokeWidth={2.5} />; })}
  {[0.25, 0.45, 0.65, 0.85, 1].filter((q) => q <= k + 0.01).map((q) => <polygon key={q} points={Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return `${Math.cos(a) * r * q},${Math.sin(a) * r * q}`; }).join(' ')} fill="none" stroke="#F4F4F4" strokeWidth={2} />)}
</g>;
// саманный дом с конической крышей
export const Hut: React.FC<{x: number; y: number; s?: number; night?: boolean; fire?: boolean; door?: boolean}> = ({x, y, s = 1, night, fire, door = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -150 0 L -150 -170 L 150 -170 L 150 0 Q 0 24 -150 0 Z" fill={night ? '#6A3E2E' : '#A85A3A'} stroke={OUT} strokeWidth={SW} />
  {[-110, -40, 40, 110].map((xx, i) => <path key={i} d={`M ${xx - 22} -60 L ${xx} -110 L ${xx + 22} -60 Z`} fill={i % 2 ? '#F4E3C1' : '#E9A23B'} stroke={OUT} strokeWidth={3} opacity={night ? 0.5 : 1} />)}
  {door && <path d="M -36 0 L -36 -90 Q 0 -130 36 -90 L 36 0 Z" fill={fire ? '#F2A33D' : '#3A2418'} stroke={OUT} strokeWidth={5} />}
  {fire && <ellipse cx={0} cy={-40} rx={70} ry={60} fill="#FFD27A" opacity={0.3} />}
  <path d="M -200 -150 L 0 -390 L 200 -150 Q 0 -120 -200 -150 Z" fill={night ? '#8A6A3A' : '#D9A24A'} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  {Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={-384} x2={-180 + i * 45} y2={-146 + Math.abs(i - 4) * -2} stroke={night ? '#6A4E2A' : '#B07A2A'} strokeWidth={4} />)}
  <path d="M -200 -150 Q 0 -120 200 -150" stroke="#F2C14E" strokeWidth={6} fill="none" opacity={0.7} />
</g>;
// саванна: холм, акации; ground y≈760
export const Savanna: React.FC<{sky?: ASky; horizon?: number; trees?: boolean; children?: React.ReactNode}> = ({sky = 'day', horizon = 700, trees = true, children}) => { const n = sky === 'night' || sky === 'storm';
  return <g><SkyBg sky={sky} />
    <path d={`M -800 ${horizon} Q 200 ${horizon - 120} 960 ${horizon - 40} Q 1700 ${horizon - 110} 2720 ${horizon - 20} L 2720 1900 L -800 1900 Z`} fill={n ? '#4A3A2A' : '#E9A93B'} stroke={OUT} strokeWidth={SW} />
    {trees && <><Acacia x={180} y={horizon - 60} s={0.5} dark={n} /><Acacia x={1700} y={horizon - 70} s={0.42} dark={n} /><Acacia x={2100} y={horizon - 30} s={0.6} dark={n} /></>}
    <path d={`M -800 ${horizon + 260} Q 600 ${horizon + 200} 1200 ${horizon + 250} Q 1900 ${horizon + 290} 2720 ${horizon + 240} L 2720 1900 L -800 1900 Z`} fill={n ? '#2E3A2A' : '#2E6E46'} stroke={OUT} strokeWidth={SW} />
    {children}</g>; };
// деревня: хижины на склоне + баобаб в центре
export const Village: React.FC<{sky?: ASky; baobab?: boolean; fires?: boolean; children?: React.ReactNode}> = ({sky = 'day', baobab = true, fires, children}) => { const n = sky === 'night' || sky === 'storm';
  return <Savanna sky={sky} trees={false}>
    {[[-200, 690, 0.42], [120, 660, 0.36], [380, 700, 0.45], [1420, 680, 0.4], [1700, 700, 0.46], [2000, 670, 0.38]].map(([x, y, s], i) => <Hut key={i} x={x} y={y} s={s} night={n} fire={fires && i % 2 === 0} />)}
    {baobab && <Baobab x={960} y={960} s={0.62} night={n} web />}
    {[[-80, 1000, 0.75], [1950, 1010, 0.8]].map(([x, y, s], i) => <Hut key={'f' + i} x={x} y={y} s={s} night={n} fire={fires} />)}
    {children}</Savanna>; };
// тропический лес: слои листьев
const Leaf: React.FC<{x: number; y: number; s: number; r: number; c: string}> = ({x, y, s, r, c}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M 0 0 Q 60 -120 0 -260 Q -60 -120 0 0 Z" fill={c} stroke={OUT} strokeWidth={4} /><path d="M 0 -10 L 0 -240" stroke="rgba(255,255,255,0.35)" strokeWidth={4} /></g>;
export const Forest: React.FC<{night?: boolean; children?: React.ReactNode; path?: boolean}> = ({night, children, path = true}) => {
  const f = useCurrentFrame(); const cs = night ? ['#123A2E', '#1A4A38', '#0E2E24'] : ['#4E8A32', '#6AA83E', '#3E7A28'];
  return <g><rect x={-800} y={-800} width={3520} height={2700} fill={night ? '#0B2A22' : '#C9E3A0'} />
    {Array.from({length: 6}).map((_, i) => <rect key={'t' + i} x={-300 + i * 450 + rnd(i) * 100} y={-200} width={70 + rnd(i + 3) * 40} height={1400} fill={night ? '#2A2018' : '#7A5A3A'} stroke={OUT} strokeWidth={4} />)}
    {Array.from({length: 40}).map((_, i) => <Leaf key={i} x={-400 + rnd(i) * 2700} y={-50 + rnd(i + 40) * 900} s={0.8 + rnd(i + 3) * 1.2} r={-60 + rnd(i + 5) * 120 + Math.sin(f * 0.03 + i) * 3} c={cs[i % 3]} />)}
    <rect x={-800} y={840} width={3520} height={1100} fill={night ? '#1E2A1E' : '#8A6A3A'} stroke={OUT} strokeWidth={SW} />
    {path && <path d="M 400 1900 Q 800 1000 1000 850 L 1100 850 Q 1100 1000 1600 1900 Z" fill={night ? '#3A3020' : '#C99A5A'} />}
    {Array.from({length: 14}).map((_, i) => <Leaf key={'g' + i} x={-300 + i * 190} y={1100} s={0.7} r={-30 + rnd(i + 8) * 60} c={cs[(i + 1) % 3]} />)}
    {children}</g>;
};
// небесное царство Ньяме: облака, золотой свет
export const Heaven: React.FC<{children?: React.ReactNode}> = ({children}) => { const f = useCurrentFrame();
  return <g><defs><radialGradient id="hv" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stopColor="#FFF4C9" /><stop offset="0.5" stopColor="#F7C96A" /><stop offset="1" stopColor="#B06A3A" /></radialGradient></defs>
    <rect x={-800} y={-800} width={3520} height={2700} fill="url(#hv)" />
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-200 + i * 180 + Math.sin(f * 0.01 + i) * 20} cy={860 + (i % 3) * 60} rx={220} ry={90} fill="#FFF8EC" stroke={OUT} strokeWidth={4} />)}
    <rect x={-800} y={940} width={3520} height={900} fill="#FFF8EC" />
    {children}</g>; };
// облака у ног (при подъёме)
export const Clouds: React.FC<{y?: number; o?: number}> = ({y = 900, o = 1}) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={-300 + i * 280 + ((f * (1 + (i % 3))) % 300)} cy={y + (i % 3) * 50} rx={200} ry={70} fill="#FFFFFF" stroke={OUT} strokeWidth={3} opacity={0.9} />)}</g>; };
// река
export const River: React.FC<{y?: number; children?: React.ReactNode}> = ({y = 780, children}) => { const f = useCurrentFrame();
  return <g><SkyBg sky="day" /><path d={`M -800 ${y - 120} Q 960 ${y - 200} 2720 ${y - 120} L 2720 1900 L -800 1900 Z`} fill="#6AA83E" stroke={OUT} strokeWidth={SW} />
    <path d={`M -800 ${y} Q 960 ${y - 60} 2720 ${y} L 2720 ${y + 220} Q 960 ${y + 160} -800 ${y + 220} Z`} fill="#4F9FC4" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-200 + i * 220 + (f * 2) % 220} ${y + 80 + (i % 3) * 40} q 30 -10 60 0`} stroke="#BDEFF7" strokeWidth={5} fill="none" />)}
    <rect x={-800} y={y + 200} width={3520} height={900} fill="#D9B46A" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 10}).map((_, i) => <path key={'r' + i} d={`M ${-100 + i * 240} ${y + 210} q -10 -90 -30 -130 M ${-90 + i * 240} ${y + 210} q 10 -100 20 -140`} stroke="#4E7A28" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    {children}</g>; };
// яма-ловушка: сверху (cover 1 = замаскирована листьями), вид сбоку внутри
export const PitTrap: React.FC<{x: number; y: number; w?: number; cover?: number; dig?: number}> = ({x, y, w = 360, cover = 0, dig = 1}) => <g transform={`translate(${x},${y})`}>
  <ellipse cx={0} cy={0} rx={w / 2} ry={w / 7} fill="#2A1A10" stroke={OUT} strokeWidth={SW} opacity={dig} />
  {dig > 0 && <path d={`M ${-w / 2 - 40} 10 q 30 -60 70 -10 M ${w / 2 + 30} 10 q -30 -50 -70 -6`} fill="#8A5A2B" stroke={OUT} strokeWidth={4} />}
  {cover > 0 && <g opacity={cover}>{Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-w / 2 + 30 + (i % 7) * (w / 7)} cy={-12 + Math.floor(i / 7) * 22} rx={40} ry={16} fill={i % 2 ? '#6AA83E' : '#8AB84A'} stroke={OUT} strokeWidth={3} transform={`rotate(${(i * 37) % 60 - 30},${-w / 2 + 30 + (i % 7) * (w / 7)},0)`} />)}</g>}
</g>;
export const PitWalls: React.FC<{light?: number; children?: React.ReactNode}> = ({light = 1, children}) => <g><rect x={-800} y={-800} width={3520} height={2700} fill="#3A2416" />
  <ellipse cx={960} cy={-40} rx={700} ry={220} fill="#9FD7E6" opacity={light} /><path d="M 300 -200 L 420 1100 L 1500 1100 L 1620 -200" fill="#6E4428" stroke={OUT} strokeWidth={SW} />
  {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${360 + rnd(i) * 1200} ${100 + rnd(i + 9) * 800} q 30 -14 60 0`} stroke="#4A2C18" strokeWidth={5} fill="none" />)}
  <rect x={-800} y={1040} width={3520} height={900} fill="#4A2C18" />{children}</g>;
// костёр + рамка сказителя
export const Campfire: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}>
  <circle cx={0} cy={-60} r={260} fill="#FFB347" opacity={0.18 * k} />
  {[-1, 1].map((sd) => <rect key={sd} x={-90} y={-14} width={180} height={24} rx={12} fill="#6E4222" stroke={OUT} strokeWidth={4} transform={`rotate(${sd * 18})`} />)}
  {k > 0 && [0, 1, 2].map((i) => <path key={i} d={`M ${-50 + i * 50} 0 Q ${-80 + i * 50} ${-80 - Math.sin(f * 0.4 + i) * 20} ${-40 + i * 40} ${-(140 + i % 2 * 40) * k - Math.sin(f * 0.5 + i * 2) * 15} Q ${0 + i * 30} -70 ${40 + i * 20} 0 Z`} fill={i === 1 ? '#FFD23F' : '#FF8C1A'} stroke={OUT} strokeWidth={3} />)}
</g>; };
export const Fireflies: React.FC<{n?: number; area?: [number, number, number, number]}> = ({n = 30, area = [0, 100, 1920, 900]}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => <circle key={i} cx={area[0] + rnd(i) * area[2] + Math.sin(f * 0.02 + i) * 40} cy={area[1] + rnd(i + 50) * area[3] + Math.cos(f * 0.025 + i * 2) * 30} r={4 + rnd(i + 3) * 3} fill="#FFF3A0" opacity={0.4 + Math.sin(f * 0.15 + i * 3) * 0.4} />)}</g>; };
// дождь из тыквы / дождь
export const Drops: React.FC<{x: number; y: number; w?: number; h?: number; n?: number}> = ({x, y, w = 300, h = 300, n = 30}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const yy = ((f * 14 + rnd(i) * h) % h); return <line key={i} x1={x - w / 2 + rnd(i + 5) * w} y1={y + yy} x2={x - w / 2 + rnd(i + 5) * w - 4} y2={y + yy + 22} stroke="#8FD3F0" strokeWidth={4} strokeLinecap="round" />; })}</g>; };
export const Lightning: React.FC<{x: number; at?: number; every?: number}> = ({x, at = 0, every = 70}) => { const f = useCurrentFrame(); const d = (f - at) % every; if (f < at || d > 6) return null; return <g><rect x={-800} y={-800} width={3520} height={2700} fill="#FFFFFF" opacity={0.25 * (1 - d / 6)} /><path d={`M ${x} -100 L ${x - 60} 200 L ${x + 20} 220 L ${x - 50} 560`} stroke="#FFF8B0" strokeWidth={14} fill="none" strokeLinejoin="round" /></g>; };

// ═════════ ep07 ═════════
export const TermiteMound: React.FC<{x: number; y: number; s?: number; glow?: number; broken?: number}> = ({x, y, s = 1, glow = 0, broken = 0}) => { const f = useCurrentFrame();
  const holes = [[-20, -560], [30, -430], [-50, -320], [40, -220], [-10, -120], [60, -480]];
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && holes.map(([hx, hy], i) => <path key={'r' + i} d={`M ${hx} ${hy} L ${hx + (hx > 0 ? 260 : -260)} ${hy - 160 - i * 20} L ${hx + (hx > 0 ? 200 : -200)} ${hy - 60}`} fill="#FFE08A" opacity={glow * (0.35 + Math.sin(f * 0.1 + i) * 0.08)} />)}
    <path d={`M -200 0 Q -170 -200 -120 -330 Q -90 -480 -40 -620 Q 0 -680 30 -610 Q 70 -500 110 -360 Q 160 -200 200 0 Z`} fill="#B5532E" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M 60 -640 Q 90 -700 110 -620 Q 130 -520 150 -440 L 110 -400 Z" fill="#A04628" stroke={OUT} strokeWidth={5} />
    {[[-120, -100, 60], [-80, -260, 40], [90, -150, 50]].map(([cx, cy, w], i) => <path key={i} d={`M ${cx - w} ${cy} q ${w} -20 ${w * 2} 0`} stroke="#8A3A1E" strokeWidth={5} fill="none" />)}
    {holes.map(([hx, hy], i) => <ellipse key={i} cx={hx} cy={hy} rx={16} ry={11} fill={glow > 0 ? '#FFE08A' : '#3A1A0E'} stroke={OUT} strokeWidth={3} />)}
    {broken > 0 && <path d={`M -160 0 L -100 -140 L -150 -200 L -60 -260 L -120 -40 Z`} fill="#3A1A0E" stroke={OUT} strokeWidth={4} opacity={broken} />}
  </g>; };
// жыра: обрыв слева (x0) и справа (x1), глубокий провал; bridge 0..1 — нить
export const Ravine: React.FC<{sky?: ASky; bridge?: number; children?: React.ReactNode}> = ({sky = 'day', bridge = 0, children}) => { const n = sky === 'night';
  return <g><SkyBg sky={sky} /><path d="M -800 700 Q 960 640 2720 700 L 2720 1900 L -800 1900 Z" fill={n ? '#4A3A2A' : '#E9A93B'} />
    <path d="M -800 900 L 640 880 L 700 1900 L -800 1900 Z" fill={n ? '#5A3E2A' : '#C98A3A'} stroke={OUT} strokeWidth={SW} />
    <path d="M 1280 880 L 2720 900 L 2720 1900 L 1220 1900 Z" fill={n ? '#5A3E2A' : '#C98A3A'} stroke={OUT} strokeWidth={SW} />
    <path d="M 640 880 L 700 1900 L 1220 1900 L 1280 880 Z" fill="#1E140E" />
    {[[660, 1000], [1250, 1050], [680, 1200], [1230, 1250]].map(([a, b], i) => <path key={i} d={`M ${a} ${b} l ${i % 2 ? -30 : 30} 20`} stroke="#3A2A1E" strokeWidth={6} />)}
    <Acacia x={1500} y={890} s={0.7} dark={n} /><Acacia x={300} y={890} s={0.6} dark={n} />
    {bridge > 0 && <path d={`M 640 880 Q 960 ${900 + 40} ${640 + 640 * bridge} 880`} stroke="#F4F4F4" strokeWidth={4} fill="none" />}
    {children}</g>; };
export const Cave6: React.FC<{glow?: number; children?: React.ReactNode}> = ({glow = 0, children}) => <g>
  <rect x={-800} y={-800} width={3520} height={2700} fill="#2A2420" />
  <ellipse cx={960} cy={560} rx={900} ry={520} fill="#3E342C" />
  {glow > 0 && <ellipse cx={960} cy={760} rx={700} ry={400} fill="#F2C14E" opacity={0.25 * glow} />}
  {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${200 + i * 190} 0 L ${230 + i * 190} ${120 + (i % 3) * 50} L ${260 + i * 190} 0 Z`} fill="#4E4238" stroke={OUT} strokeWidth={4} />)}
  <rect x={-800} y={1000} width={3520} height={900} fill="#4E4238" stroke={OUT} strokeWidth={SW} />
  {children}</g>;
export const CaveMouth: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -500 0 Q -520 -420 -200 -560 Q 100 -640 380 -500 Q 560 -360 520 0 Z" fill="#7A6A5A" stroke={OUT} strokeWidth={SW} />
  <path d="M -260 0 Q -280 -300 0 -340 Q 260 -300 260 0 Z" fill={glow > 0 ? '#5A4A2A' : '#1E1814'} stroke={OUT} strokeWidth={SW} />
  {glow > 0 && <ellipse cx={0} cy={-100} rx={200} ry={140} fill="#FFE08A" opacity={0.3 * glow} />}
</g>;
export const Reeds: React.FC<{x0: number; x1: number; y: number; n?: number}> = ({x0, x1, y, n = 14}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const xx = x0 + (i / n) * (x1 - x0); const sw = Math.sin(f * 0.04 + i) * 8; return <g key={i}><path d={`M ${xx} ${y} Q ${xx + sw} ${y - 120} ${xx + sw * 2} ${y - 220 - (i % 3) * 30}`} stroke="#4E7A28" strokeWidth={7} fill="none" strokeLinecap="round" /><ellipse cx={xx + sw * 2} cy={y - 230 - (i % 3) * 30} rx={9} ry={26} fill="#7A4A2A" stroke={OUT} strokeWidth={3} /></g>; })}</g>; };
