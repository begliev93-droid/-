// Футбол фильмі: фондар. Логотип/жарнама ЖОҚ — тақталар тек түрлі түсті.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../theme';
import {rnd} from '../util';

export type SkyK = 'day' | 'sunset' | 'night' | 'dawn' | 'storm' | 'dusk';
const SKY: Record<SkyK, [string, string]> = {day: ['#5EC8F2', '#BFF0FF'], sunset: ['#FF7A59', '#FFD27A'], night: ['#0E1640', '#2B3A8C'], dawn: ['#7A8CF0', '#FFC8A8'], storm: ['#2A3048', '#59607A'], dusk: ['#3A2A6A', '#E86A6A']};
export const Sky: React.FC<{k?: SkyK; stars?: boolean; sun?: [number, number]}> = ({k = 'day', stars, sun}) => {
  const f = useCurrentFrame(); const [a, b] = SKY[k];
  return <g><defs><linearGradient id={`sky${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-600} y={-600} width={3120} height={2400} fill={`url(#sky${k})`} />
    {(stars || k === 'night') && Array.from({length: 70}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 600} r={1.5 + rnd(i + 9) * 2.5} fill="#FFFFFF" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    {sun && <g><circle cx={sun[0]} cy={sun[1]} r={150} fill="#FFF3B0" opacity={0.35} /><circle cx={sun[0]} cy={sun[1]} r={80} fill={k === 'sunset' ? '#FFB347' : '#FFE066'} stroke={OUT} strokeWidth={6} /></g>}
    {k === 'day' && [0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 700 + f * 0.4) % 2400) - 300},${120 + i * 70})`}><ellipse rx={110} ry={38} fill="#FFFFFF" /><ellipse cx={-60} cy={10} rx={70} ry={30} fill="#FFFFFF" /><ellipse cx={70} cy={12} rx={80} ry={28} fill="#FFFFFF" /></g>)}
  </g>;
};

// ── Мадейра: тау беткейіндегі түрлі түсті үйлер, мұхит
const HOUSE = ['#FFD166', '#F78C6B', '#EF476F', '#83D483', '#7FC8F8', '#FFFFFF', '#C3A6F0', '#FFB4A2'];
export const Madeira: React.FC<{k?: SkyK; street?: boolean; children?: React.ReactNode}> = ({k = 'day', street = true, children}) => {
  const f = useCurrentFrame();
  return <g><Sky k={k} sun={k === 'day' ? [1600, 160] : k === 'sunset' ? [1500, 420] : undefined} />
    <rect x={-600} y={430} width={3120} height={300} fill={k === 'night' ? '#1A3A6A' : '#1E88C8'} />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-100 + i * 150 + ((f * 0.6) % 150)} ${470 + (i % 3) * 30} q 20 -10 40 0`} stroke="#BFF0FF" strokeWidth={4} fill="none" opacity={0.7} />)}
    <path d="M -600 520 Q 200 260 700 420 Q 1100 200 1500 380 Q 1800 260 2520 420 L 2520 1200 L -600 1200 Z" fill={k === 'night' ? '#1E4A3A' : '#4CAF50'} stroke={OUT} strokeWidth={6} />
    <path d="M -600 640 Q 400 520 900 600 Q 1400 500 2520 620 L 2520 1200 L -600 1200 Z" fill={k === 'night' ? '#2A5A40' : '#66BB55'} />
    {Array.from({length: 22}).map((_, i) => { const x = -60 + (i % 11) * 190 + (i > 10 ? 90 : 0); const y = (i > 10 ? 640 : 520) + rnd(i) * 40; const c = HOUSE[i % 8]; return <g key={i} transform={`translate(${x},${y})`}><rect x={-50} y={-70} width={100} height={70} fill={c} stroke={OUT} strokeWidth={5} /><path d="M -62 -68 L 0 -112 L 62 -68 Z" fill="#D9542B" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /><rect x={-28} y={-50} width={20} height={22} fill={k === 'night' ? '#FFE08A' : '#2B5A8A'} stroke={OUT} strokeWidth={3} /><rect x={10} y={-50} width={20} height={22} fill={k === 'night' && i % 3 ? '#FFE08A' : '#2B5A8A'} stroke={OUT} strokeWidth={3} /></g>; })}
    {[150, 1780].map((x, i) => <g key={i} transform={`translate(${x},${760}) rotate(${Math.sin(f * 0.03 + i) * 3})`}><path d="M 0 0 Q 10 -120 0 -240" stroke={OUT} strokeWidth={22} fill="none" /><path d="M 0 0 Q 10 -120 0 -240" stroke="#8A5A3A" strokeWidth={12} fill="none" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M 0 -240 q ${-90 + j * 45} -40 ${-150 + j * 75} 30`} stroke="#2E9A4A" strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>)}
    {street && <g><path d="M -600 800 L 2520 800 L 2520 1200 L -600 1200 Z" fill="#CBB79A" stroke={OUT} strokeWidth={6} />{Array.from({length: 60}).map((_, i) => <ellipse key={i} cx={(i % 15) * 140 + (Math.floor(i / 15) % 2) * 70 - 40} cy={850 + Math.floor(i / 15) * 60} rx={56} ry={20} fill="#B8A182" stroke="#9A8468" strokeWidth={3} />)}
      <line x1={300} y1={690} x2={900} y2={720} stroke={OUT} strokeWidth={3} />{['#EF476F', '#FFD166', '#7FC8F8', '#83D483'].map((c, i) => <rect key={i} x={360 + i * 130} y={696 + i * 7} width={60} height={70} fill={c} stroke={OUT} strokeWidth={4} transform={`rotate(${Math.sin(f * 0.08 + i) * 5},${390 + i * 130},${700})`} />)}</g>}
    {children}
  </g>;
};

// ── Стадион: трибуналар, жанкүйерлер (түстері — команда түсі), прожекторлар, алаң
export const Stadium: React.FC<{night?: boolean; colors?: string[]; horizon?: number; flashes?: boolean; jump?: number; boards?: string[]; children?: React.ReactNode; dim?: number}> = ({night = true, colors = ['#D7262E', '#FFFFFF', '#FFD23F'], horizon = 560, flashes = true, jump = 1, boards, children, dim = 0}) => {
  const f = useCurrentFrame(); const H = horizon;
  return <g><Sky k={night ? 'night' : 'day'} />
    {night && [180, 1740].map((x, i) => <g key={i}><path d={`M ${x} 40 L ${x + (i ? -700 : 700)} ${H + 200} L ${x + (i ? -300 : 300)} ${H + 200} Z`} fill="#FFF8D0" opacity={0.07} /><rect x={x - 12} y={40} width={24} height={H - 120} fill="#5A6070" stroke={OUT} strokeWidth={4} /><rect x={x - 70} y={10} width={140} height={60} rx={8} fill="#E8ECF5" stroke={OUT} strokeWidth={5} />{[0, 1, 2, 3].map((j) => <circle key={j} cx={x - 48 + j * 32} cy={40} r={11} fill="#FFFBE0" />)}<circle cx={x} cy={40} r={90} fill="#FFF8D0" opacity={0.25} /></g>)}
    <path d={`M -600 ${H - 360} L 2520 ${H - 360} L 2520 ${H + 20} L -600 ${H + 20} Z`} fill={night ? '#2A2F4A' : '#6A7090'} stroke={OUT} strokeWidth={6} />
    {Array.from({length: 8}).map((_, r) => Array.from({length: 46}).map((__, c) => { const i = r * 46 + c; const x = -40 + c * 44 + (r % 2) * 22; const y = H - 330 + r * 42; const j = Math.max(0, Math.sin(f * 0.25 + c * 0.5 + r)) * 8 * jump; const col = colors[Math.floor(rnd(i) * colors.length)];
      return <g key={i} transform={`translate(${x},${y - j})`}><rect x={-14} y={4} width={28} height={28} rx={8} fill={col} /><circle r={11} fill={['#E9B48A', '#C98B62', '#8A5A3A', '#F0C8A0'][i % 4]} />{rnd(i + 3) > 0.93 && <rect x={6} y={-40} width={30} height={22} fill={colors[(i + 1) % colors.length]} stroke={OUT} strokeWidth={2} transform={`rotate(${Math.sin(f * 0.3 + i) * 20})`} />}</g>; }))}
    {flashes && Array.from({length: 10}).map((_, i) => (f + i * 13) % 37 < 3 && <circle key={i} cx={rnd(i + 7) * 1920} cy={H - 300 + rnd(i + 2) * 280} r={8} fill="#FFFFFF" />)}
    <rect x={-600} y={H - 6} width={3120} height={40} fill="#1E1B3A" />
    {(boards ?? colors).length > 0 && Array.from({length: 10}).map((_, i) => <rect key={i} x={-200 + i * 260} y={H - 2} width={250} height={30} fill={(boards ?? ['#2E6FD8', '#FFD23F', '#EF476F', '#1F9D55'])[i % 4]} opacity={0.9} />)}
    <Pitch top={H + 30} night={night} />
    {dim > 0 && <rect x={-600} y={-600} width={3120} height={2400} fill="#000" opacity={dim} />}
    {children}
  </g>;
};
export const Pitch: React.FC<{top?: number; night?: boolean; lines?: boolean}> = ({top = 600, night, lines = true}) => (
  <g><rect x={-600} y={top} width={3120} height={1400} fill={night ? '#2E8B3E' : '#43A84A'} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-600 + i * 400} ${top} L ${-200 + i * 400} ${top} L ${-200 + i * 400 + (i - 4) * 160} 1400 L ${-600 + i * 400 + (i - 4) * 160} 1400 Z`} fill={night ? '#349A45' : '#4CB853'} opacity={i % 2 ? 1 : 0} />)}
    {lines && <g stroke="#F4FFF4" strokeWidth={6} fill="none" opacity={0.85}><line x1={-600} y1={top + 20} x2={2520} y2={top + 20} /><line x1={960} y1={top + 20} x2={960} y2={1400} /><ellipse cx={960} cy={top + 260} rx={320} ry={90} /></g>}
  </g>);
export const Goal: React.FC<{x: number; y: number; s?: number; shake?: number}> = ({x, y, s = 1, shake = 0}) => { const f = useCurrentFrame(); const w = shake > 0 ? Math.sin(f * 1.5) * 10 * shake : 0;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d={`M -300 0 L -300 -240 L 300 -240 L 300 0`} fill="none" stroke={OUT} strokeWidth={22} /><path d={`M -300 0 L -300 -240 L 300 -240 L 300 0`} fill="none" stroke="#FFFFFF" strokeWidth={12} />
    <g stroke="#FFFFFF" strokeWidth={2.5} opacity={0.7}>{Array.from({length: 13}).map((_, i) => <path key={i} d={`M ${-290 + i * 48} -232 Q ${-290 + i * 48 + w} -110 ${-290 + i * 48} 0`} fill="none" />)}{Array.from({length: 6}).map((_, i) => <path key={'h' + i} d={`M -292 ${-232 + i * 44} Q 0 ${-232 + i * 44 + w} 292 ${-232 + i * 44}`} fill="none" />)}</g></g>; };

// ── Ішкі көріністер
export const Room: React.FC<{wall?: string; floor?: string; children?: React.ReactNode; window?: 'night' | 'day' | 'city' | 'plane' | null; lamp?: boolean}> = ({wall = '#F3D9A4', floor = '#B07A4A', children, window = 'day', lamp}) => {
  const f = useCurrentFrame();
  return <g><rect x={-600} y={-600} width={3120} height={1460} fill={wall} />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-600 + i * 180} y={-600} width={90} height={1460} fill="#000" opacity={0.03} />)}
    <rect x={-600} y={860} width={3120} height={700} fill={floor} stroke={OUT} strokeWidth={6} />
    {Array.from({length: 14}).map((_, i) => <line key={i} x1={-600 + i * 240} y1={860} x2={-600 + i * 240 - 200} y2={1400} stroke="#000" opacity={0.08} strokeWidth={4} />)}
    {window && <g transform="translate(1380,180)"><rect x={0} y={0} width={380} height={320} fill={window === 'night' || window === 'city' ? '#1A2460' : '#8ED8F8'} stroke={OUT} strokeWidth={8} />
      {window === 'city' && Array.from({length: 12}).map((_, i) => <rect key={i} x={20 + i * 30} y={320 - 60 - (i * 37) % 120} width={26} height={60 + (i * 37) % 120} fill="#2A3470" stroke="#121A40" strokeWidth={2} />)}
      {(window === 'night' || window === 'city') && <circle cx={300} cy={70} r={30} fill="#FFF4C0" />}
      {window === 'plane' && <g transform={`translate(${(f * 3) % 520 - 100},${90 - ((f * 3) % 520) * 0.15})`}><path d="M 0 0 L 90 -8 L 110 0 L 90 8 Z M 40 0 L 60 -40 L 70 -40 L 62 0 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={3} /></g>}
      <line x1={190} y1={0} x2={190} y2={320} stroke={OUT} strokeWidth={6} /><line x1={0} y1={160} x2={380} y2={160} stroke={OUT} strokeWidth={6} /></g>}
    {lamp && <g><line x1={960} y1={-100} x2={960} y2={120} stroke={OUT} strokeWidth={5} /><path d="M 900 160 L 1020 160 L 990 110 L 930 110 Z" fill="#FFD23F" stroke={OUT} strokeWidth={5} /><path d="M 900 160 L 600 900 L 1320 900 L 1020 160 Z" fill="#FFF3B0" opacity={0.18} /></g>}
    {children}</g>;
};
export const Bed: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#7FC8F8'}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-200} y={-90} width={400} height={70} rx={10} fill="#FFFFFF" stroke={OUT} strokeWidth={6} /><rect x={-200} y={-60} width={330} height={60} rx={10} fill={color} stroke={OUT} strokeWidth={6} /><rect x={-215} y={-170} width={30} height={170} fill="#9A6234" stroke={OUT} strokeWidth={6} /><rect x={185} y={-120} width={30} height={120} fill="#9A6234" stroke={OUT} strokeWidth={6} /><ellipse cx={-145} cy={-100} rx={45} ry={22} fill="#FFFFFF" stroke={OUT} strokeWidth={5} /></g>;
export const Monitor: React.FC<{x: number; y: number; fast?: number}> = ({x, y, fast = 1}) => { const f = useCurrentFrame(); const pts = Array.from({length: 40}).map((_, i) => { const t = (i + f * 0.8 * fast) % 10; const v = t < 1 ? 0 : t < 1.5 ? -60 : t < 2 ? 40 : 0; return `${-150 + i * 7.5},${v * (fast > 1.5 ? 1.2 : 0.8)}`; }).join(' ');
  return <g transform={`translate(${x},${y})`}><rect x={-170} y={-110} width={340} height={220} rx={14} fill="#1E1B3A" stroke={OUT} strokeWidth={6} /><rect x={-155} y={-95} width={310} height={190} rx={8} fill="#0B2A2A" /><polyline points={pts} fill="none" stroke={fast > 1.5 ? '#FF6B6B' : '#4CFF9A'} strokeWidth={5} /><text x={110} y={-55} fontFamily="Rubik" fontWeight={900} fontSize={34} fill={fast > 1.5 ? '#FF6B6B' : '#4CFF9A'} textAnchor="middle">{fast > 1.5 ? 180 : 70}</text></g>; };
export const Dumbbell: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}><rect x={-60} y={-6} width={120} height={12} fill="#8A96A8" stroke={OUT} strokeWidth={4} /><rect x={-80} y={-28} width={26} height={56} rx={6} fill="#3A3F55" stroke={OUT} strokeWidth={5} /><rect x={54} y={-28} width={26} height={56} rx={6} fill="#3A3F55" stroke={OUT} strokeWidth={5} /></g>;
export const Plane: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}><path d="M -220 0 Q -200 -40 -120 -40 L 200 -40 Q 260 -36 270 0 Q 260 36 200 40 L -120 40 Q -200 40 -220 0 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={8} /><path d="M -40 30 L 60 140 L 110 140 L 70 30 Z M -40 -30 L 40 -120 L 90 -120 L 60 -30 Z M -200 -20 L -240 -110 L -190 -110 L -150 -30 Z" fill="#7FC8F8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-100 + i * 50} cy={-8} r={11} fill="#2B5A8A" stroke={OUT} strokeWidth={3} />)}<rect x={-220} y={-6} width={480} height={10} fill="#EF476F" /></g>;

// ── Карта: Португалия, Мадейра, Еуропа (схематично)
export const MapEU: React.FC<{hl?: string[]; route?: [number, number][]; k?: number; children?: React.ReactNode}> = ({hl = [], route, k = 1, children}) => {
  const C: Record<string, [string, string]> = {pt: ['M 640 560 L 700 540 L 712 640 L 690 760 L 640 770 L 625 660 Z', '#1F9D55'], es: ['M 700 540 L 940 520 L 1010 580 L 930 720 L 780 780 L 690 760 L 712 640 Z', '#FFD23F'], fr: ['M 840 300 L 1020 270 L 1100 380 L 1050 520 L 940 520 L 860 470 L 880 390 Z', '#7FC8F8'], gb: ['M 800 120 L 860 100 L 880 200 L 900 260 L 820 280 L 790 220 Z', '#EF476F'], it: ['M 1110 390 L 1170 380 L 1200 470 L 1290 590 L 1260 610 L 1180 510 L 1120 450 Z', '#83D483'], ma: ['M 520 840 L 548 832 L 552 852 L 524 858 Z', '#1F9D55'], sa: ['M 1700 720 L 1900 680 L 1980 820 L 1880 960 L 1740 920 Z', '#C3A6F0']};
  return <g><rect x={-600} y={-600} width={3120} height={2400} fill="#3A8FD8" />
    {Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${rnd(i) * 1920} ${rnd(i + 30) * 1080} q 20 -10 40 0`} stroke="#8FD3F8" strokeWidth={4} fill="none" />)}
    <path d="M 860 470 L 1050 520 L 1110 390 L 1300 300 L 1500 260 L 1700 330 L 1900 300 L 2100 400 L 2100 680 L 1900 680 L 1700 720 L 1500 660 L 1300 640 L 1260 610 L 1200 470 L 1170 380 L 1100 380 Z M 700 540 L 640 560 M 900 900 L 1400 880 L 1700 980 L 2100 1000 L 2100 1200 L 500 1200 L 500 950 Z" fill="#E6D3A8" stroke={OUT} strokeWidth={5} opacity={0.9} />
    {Object.entries(C).map(([id, [d, c]]) => <path key={id} d={d} fill={hl.includes(id) ? c : '#E6D3A8'} stroke={OUT} strokeWidth={hl.includes(id) ? 8 : 5} strokeLinejoin="round" />)}
    {hl.includes('ma') && <circle cx={536} cy={846} r={50} fill="none" stroke="#FFD23F" strokeWidth={8} strokeDasharray="14 10" />}
    {route && route.length > 1 && <path d={route.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ')} stroke="#FFFFFF" strokeWidth={10} fill="none" strokeDasharray="26 18" pathLength={1} strokeDashoffset={0} style={{strokeDasharray: `${k} 1`}} />}
    {children}</g>;
};
// ── Әсерлер
export const Confetti: React.FC<{n?: number; colors?: string[]}> = ({n = 80, colors = ['#FFD23F', '#EF476F', '#7FC8F8', '#83D483', '#FFFFFF']}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const y = ((f * (4 + rnd(i) * 5) + rnd(i + 1) * 1200) % 1300) - 150; const x = rnd(i + 2) * 1920 + Math.sin(f * 0.1 + i) * 30; return <rect key={i} x={x} y={y} width={14} height={24} fill={colors[i % colors.length]} transform={`rotate(${f * 6 + i * 30},${x},${y})`} />; })}</g>; };
export const Spot: React.FC<{x: number; w?: number; color?: string; o?: number}> = ({x, w = 300, color = '#FFF8D0', o = 0.25}) => <path d={`M ${x - 40} -100 L ${x + 40} -100 L ${x + w} 1080 L ${x - w} 1080 Z`} fill={color} opacity={o} />;
export const Flashes: React.FC<{n?: number}> = ({n = 14}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => (f + i * 11) % 29 < 3 && <g key={i} transform={`translate(${rnd(i + 3) * 1920},${200 + rnd(i + 8) * 700})`}><circle r={40} fill="#FFFFFF" opacity={0.5} /><path d="M -60 0 L 60 0 M 0 -60 L 0 60" stroke="#FFFFFF" strokeWidth={5} /></g>)}</g>; };
export const Speed: React.FC<{dir?: 1 | -1; color?: string}> = ({dir = 1, color = '#FFFFFF'}) => { const f = useCurrentFrame(); return <g opacity={0.6}>{Array.from({length: 16}).map((_, i) => { const y = rnd(i) * 1080; const x = ((f * 60 * dir + rnd(i + 5) * 2400) % 2400) - 240; return <line key={i} x1={x} y1={y} x2={x - 300 * dir} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" />; })}</g>; };
export const Board: React.FC<{x: number; y: number; text: string; sub?: string; s?: number; color?: string}> = ({x, y, text, sub, s = 1, color = '#FFD23F'}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-330} y={-130} width={660} height={260} rx={24} fill="#141432" stroke={OUT} strokeWidth={10} /><rect x={-310} y={-110} width={620} height={220} rx={14} fill="#0A0A1E" /><text y={sub ? 30 : 50} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill={color} style={{filter: 'drop-shadow(0 0 12px rgba(255,210,63,0.6))'}}>{text}</text>{sub && <text y={95} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={42} fill="#FFFFFF">{sub}</text>}</g>;
