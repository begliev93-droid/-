import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../lib/theme';
import {Room} from '../lib/cr7/scenery';
import {Spruce, Needles} from '../lib/ep10/scenery';
import {F, D} from './h';

// үй: қонақ бөлме / ата бөлмесі
export const Home: React.FC<{children?: React.ReactNode; day?: boolean}> = ({children, day}) => <Room wall="#FCE1C8" floor="#B07A4A" window={day ? 'day' : 'night'} lamp={!day}>{children}</Room>;
export const AtaRoom: React.FC<{children?: React.ReactNode}> = ({children}) => <Room wall="#D8EED0" floor="#8A6A4A" window="day">{children}</Room>;

// дәптер (жақын план): жазу біртіндеп пайда болады
export const Notebook: React.FC<{lines: string[]; k?: number; underline?: number; stamp?: string; sign?: boolean}> = ({lines, k = 1, underline = -1, stamp, sign}) => { const f = useCurrentFrame();
  const total = lines.join('').length; let shown = Math.floor(total * k);
  return <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#6A4A2A" />
    <g transform="translate(960,560) rotate(-3)">
      <rect x={-720} y={-430} width={1440} height={860} rx={20} fill="#F7F0DC" stroke={OUT} strokeWidth={10} />
      <rect x={-12} y={-430} width={24} height={860} fill="#D9CDB0" />
      {Array.from({length: 13}).map((_, i) => <line key={i} x1={-690} y1={-330 + i * 60} x2={690} y2={-330 + i * 60} stroke="#A8C0E0" strokeWidth={3} />)}
      <line x1={-600} y1={-430} x2={-600} y2={430} stroke="#EF8A8A" strokeWidth={4} />
      {lines.map((ln, i) => { const n = Math.max(0, Math.min(ln.length, shown)); shown -= ln.length; const txt = ln.slice(0, n);
        return <g key={i}><text x={-560} y={-260 + i * 120} fontFamily="'Comic Sans MS', 'Rubik', sans-serif" fontWeight={700} fontSize={64} fill="#1E3A8A">{txt}</text>
          {i === underline && n === ln.length && [0, 1, 2].map((j) => <line key={j} x1={-560} y1={-240 + i * 120 + j * 12} x2={-560 + ln.length * 34} y2={-236 + i * 120 + j * 12} stroke="#D7262E" strokeWidth={5} />)}</g>; })}
      {sign && <path d="M 200 300 q 30 -60 60 0 t 60 0 q 20 -40 50 -10 t 80 10" stroke="#1E3A8A" strokeWidth={6} fill="none" />}
      {stamp && <g transform="translate(330,220) rotate(-14)" opacity={0.85}><rect x={-260} y={-70} width={520} height={140} rx={16} fill="none" stroke="#D7262E" strokeWidth={12} /><text x={0} y={26} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={72} fill="#D7262E">{stamp}</text></g>}
    </g>
    <g transform={`translate(${-400 + Math.min(1, k) * 900 + Math.sin(f * 0.8) * 10},${300 + (Math.floor(k * lines.length * 0.999)) * 120})`}><path d="M 0 0 L 260 -260 L 290 -230 L 30 30 Z" fill="#FFD23F" stroke={OUT} strokeWidth={6} /><path d="M 0 0 L 30 30 L -14 14 Z" fill="#2A2A3A" /></g>
  </g>; };

// қоқыс жәшіктері мен лақтырылған шыршалар (2 қаңтар)
export const Bins: React.FC<{x?: number; y?: number; s?: number; n?: number; dry?: boolean}> = ({x = 960, y = 980, s = 1, n = 9, dry = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {[-260, 0, 260].map((bx, i) => <g key={i}><rect x={bx - 100} y={-230} width={200} height={230} rx={10} fill={['#3A8A5A', '#5A6EA8', '#8A8A9A'][i]} stroke={OUT} strokeWidth={7} /><rect x={bx - 110} y={-250} width={220} height={30} rx={8} fill="#2A2F4A" stroke={OUT} strokeWidth={6} /></g>)}
  {Array.from({length: n}).map((_, i) => <Spruce key={i} x={-480 + i * 120} y={10 + (i % 2) * 20} s={0.55} tilt={-70 + (i % 3) * 50} color={dry ? ['#8A7A3A', '#7A6A3A', '#9A8A4A'][i % 3] : undefined} snow={false} sway={0} id={i} />)}
  <Needles x={-500} y={20} w={1000} n={40} />
</g>;

// отшашу
export const Fireworks: React.FC<{at?: number; n?: number}> = ({at = 0, n = 7}) => { const f = useCurrentFrame() - at; if (f < 0) return null;
  return <g>{Array.from({length: n}).map((_, i) => { const st = i * 14; const t = (f - st) % 70; if (f < st) return null; const cx = 200 + ((i * 523) % 1520), cy = 140 + ((i * 197) % 300); const c = ['#FFD23F', '#EF476F', '#7FC8F8', '#83D483', '#B57FE0'][i % 5];
    if (t < 16) return <line key={i} x1={cx} y1={1080 - (1080 - cy) * t / 16} x2={cx} y2={1080 - (1080 - cy) * t / 16 + 40} stroke="#FFF3B0" strokeWidth={6} />;
    const r = (t - 16) * 6; const o = Math.max(0, 1 - (t - 16) / 54);
    return <g key={i} opacity={o}>{Array.from({length: 14}).map((_, j) => { const a = j * Math.PI * 2 / 14; return <line key={j} x1={cx + Math.cos(a) * r * 0.6} y1={cy + Math.sin(a) * r * 0.6} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r + (t - 16) * 0.6} stroke={c} strokeWidth={7} strokeLinecap="round" />; })}</g>; })}</g>; };

// автобус терезесі (жақтау) — түнгі көрініс ішінде
export const BusWindow: React.FC<{children?: React.ReactNode}> = ({children}) => <g>{children}
  <path d="M 0 0 H 1920 V 1080 H 0 Z M 160 140 H 1760 Q 1800 140 1800 180 V 860 Q 1800 900 1760 900 H 160 Q 120 900 120 860 V 180 Q 120 140 160 140 Z" fill="#E0B84A" fillRule="evenodd" stroke={OUT} strokeWidth={10} />
  <rect x={950} y={140} width={20} height={760} fill="#E0B84A" stroke={OUT} strokeWidth={6} />
  <rect x={120} y={900} width={1680} height={60} fill="#C99A2E" stroke={OUT} strokeWidth={6} />
  <rect x={160} y={140} width={1600} height={760} fill="#9FC4E4" opacity={0.12} /></g>;

// ой бұлты
export const Thought: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode; at?: number}> = ({x, y, w = 520, h = 340, children, at = 0}) => { const f = useCurrentFrame(); const k = Math.min(1, Math.max(0, (f - at) / 10)); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${k})`}>
    <circle cx={-w * 0.32} cy={h * 0.62} r={16} fill="#FFFFFF" stroke={OUT} strokeWidth={5} /><circle cx={-w * 0.4} cy={h * 0.8} r={10} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.4} fill="#FFFFFF" stroke={OUT} strokeWidth={8} />
    <svg x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">{children}</svg>
  </g>; };

// ата ережелері: көз, сұрақ, таразы
export const RuleIcons: React.FC<{n: number}> = ({n}) => <g>{[0, 1, 2].map((i) => i < n && <g key={i} transform={`translate(${560 + i * 400},230)`}>
  <circle r={110} fill={['#7FC8F8', '#FFD23F', '#83D483'][i]} stroke={OUT} strokeWidth={8} />
  {i === 0 && <g><path d="M -70 0 Q 0 -60 70 0 Q 0 60 -70 0 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={6} /><circle r={24} fill={OUT} /></g>}
  {i === 1 && <text y={44} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={130} fill={OUT}>?</text>}
  {i === 2 && <g><line x1={0} y1={-60} x2={0} y2={50} stroke={OUT} strokeWidth={8} /><line x1={-60} y1={-40} x2={60} y2={-40} stroke={OUT} strokeWidth={8} />{[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 60 - 30} 0 Q ${sd * 60} 30 ${sd * 60 + 30} 0 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} />)}<rect x={-36} y={50} width={72} height={14} fill={OUT} /></g>}
</g>)}</g>;

export const Heart: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame(); const b = 1 + Math.max(0, Math.sin(f * 0.9)) * 0.25; return <path transform={`translate(${x},${y}) scale(${s * b})`} d="M 0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill="#EF476F" stroke={OUT} strokeWidth={5} />; };
export const Coins: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={(i % 2) * 20} cy={-i * 14} rx={40} ry={14} fill="#F2C14E" stroke={OUT} strokeWidth={4} />)}</g>;
export {F, D};
