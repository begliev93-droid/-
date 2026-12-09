import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../lib/theme';
import {Room} from '../lib/cr7/scenery';
import {Fridge, Sink} from '../lib/ep11/scenery';
export {Thought, RuleIcons, Coins, Heart} from '../ep10/common';

// асүй (анасының үйі): тоңазытқыш, раковина, терезе
export const Kitchen: React.FC<{children?: React.ReactNode; water?: boolean; magnet?: boolean}> = ({children, water, magnet = true}) => <Room wall="#FCE8C8" floor="#B07A4A" window="day"><Fridge x={300} y={900} s={0.95} magnet={magnet} /><Sink x={1450} y={900} s={0.95} water={water} />{children}</Room>;
export const AtaRoom: React.FC<{children?: React.ReactNode}> = ({children}) => <Room wall="#D8EED0" floor="#8A6A4A" window="day">{children}</Room>;
export const Home: React.FC<{children?: React.ReactNode}> = ({children}) => <Room wall="#FCE1C8" floor="#B07A4A" window="day" lamp>{children}</Room>;

// дәптер: әріп біртіндеп; қалам ұшы ӘРҚАШАН соңғы жазылған әріпте (textLength — әріп ені дәл белгілі)
const CW = 36;
export const Notebook: React.FC<{lines: string[]; k?: number; underline?: number; sign?: boolean; strike?: number}> = ({lines, k = 1, underline = -1, sign, strike = -1}) => { const f = useCurrentFrame();
  const total = lines.join('').length; let shown = Math.floor(total * Math.min(1, k)); let px = -560, py = -260, done = shown >= total;
  const els = lines.map((ln, i) => { const n = Math.max(0, Math.min(ln.length, shown)); shown -= ln.length; const txt = ln.slice(0, n); if (n > 0) { px = -560 + n * CW; py = -260 + i * 120; }
    return <g key={i}>{n > 0 && <text x={-560} y={-260 + i * 120} textLength={n * CW} lengthAdjust="spacingAndGlyphs" fontFamily="'Comic Sans MS', 'Rubik', sans-serif" fontWeight={700} fontSize={64} fill="#1E3A8A">{txt}</text>}
      {i === underline && n === ln.length && [0, 1].map((j) => <line key={j} x1={-560} y1={-240 + i * 120 + j * 12} x2={-560 + ln.length * CW} y2={-236 + i * 120 + j * 12} stroke="#D7262E" strokeWidth={5} />)}
      {i === strike && n === ln.length && <line x1={-570} y1={-280 + i * 120} x2={-550 + ln.length * CW} y2={-274 + i * 120} stroke="#D7262E" strokeWidth={7} />}</g>; });
  const wob = done ? 0 : Math.sin(f * 1.1) * 4;
  return <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#6A4A2A" />
    <g transform="translate(960,560) rotate(-3)">
      <rect x={-720} y={-430} width={1440} height={860} rx={20} fill="#F7F0DC" stroke={OUT} strokeWidth={10} />
      {Array.from({length: 13}).map((_, i) => <line key={i} x1={-690} y1={-330 + i * 60} x2={690} y2={-330 + i * 60} stroke="#A8C0E0" strokeWidth={3} />)}
      <line x1={-600} y1={-430} x2={-600} y2={430} stroke="#EF8A8A" strokeWidth={4} />
      {els}
      {sign && <path d="M 200 300 q 30 -60 60 0 t 60 0 q 20 -40 50 -10 t 80 10" stroke="#1E3A8A" strokeWidth={6} fill="none" />}
      {/* қарындаш: ұшы (0,0) = соңғы әріптің оң жақ төменгі шеті */}
      <g transform={`translate(${px + 4 + wob},${py + 6 - Math.abs(wob)})`}><path d="M 0 0 L 22 -40 L 250 -300 L 280 -270 L 52 -12 Z" fill="#FFD23F" stroke={OUT} strokeWidth={6} strokeLinejoin="round" /><path d="M 0 0 L 22 -40 L 52 -12 Z" fill="#F2D9B0" stroke={OUT} strokeWidth={4} /><path d="M 0 0 L 8 -14 L 18 -5 Z" fill="#2A2A3A" /><rect x={240} y={-310} width={36} height={30} transform="rotate(42,258,-295)" fill="#EF8A8A" stroke={OUT} strokeWidth={4} /></g>
    </g>
  </g>; };
