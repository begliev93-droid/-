import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT, SW} from './theme';
import {rnd} from './util';
// Пещера: каменный свод, сталактиты, светящиеся грибы и кристаллы. open — огромная пещера-равнина (подземная «степь»)
export const Cave: React.FC<{open?: boolean; horizon?: number; glow?: string; dark?: number}> = ({open, horizon = 640, glow = '#5FE3D0', dark = 0}) => {
  const f = useCurrentFrame();
  return <g>
    <defs><linearGradient id="cavesky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120F22" /><stop offset="1" stopColor={open ? '#3A3360' : '#2A2440'} /></linearGradient>
      <radialGradient id="cglow"><stop offset="0" stopColor={glow} stopOpacity={0.6} /><stop offset="1" stopColor={glow} stopOpacity={0} /></radialGradient></defs>
    <rect x={-700} y={-300} width={3300} height={horizon + 320} fill="url(#cavesky)" />
    {/* сталактиты */}
    {Array.from({length: 34}).map((_, i) => { const x = -700 + i * 100 + rnd(i) * 60; const L = (open ? 80 : 160) + rnd(i + 3) * (open ? 160 : 280); const w = 30 + rnd(i + 7) * 50;
      return <path key={i} d={`M ${x - w} -300 L ${x + w} -300 L ${x + 4} ${-300 + L + 200} Z`} fill={i % 2 ? '#2A2540' : '#352E52'} stroke={OUT} strokeWidth={3} />; })}
    {/* светящиеся кристаллы в своде */}
    {Array.from({length: 22}).map((_, i) => <circle key={'g' + i} cx={rnd(i + 40) * 2600 - 400} cy={rnd(i + 60) * (horizon - 200) - 100} r={3 + rnd(i) * 4} fill={glow} opacity={0.5 + 0.5 * Math.sin(f * 0.08 + i)} />)}
    {/* дальние скалы */}
    <path d={`M -700 ${horizon} L -500 ${horizon - 160} L -260 ${horizon - 60} L 0 ${horizon - 220} L 300 ${horizon - 80} L 620 ${horizon - 200} L 900 ${horizon - 40} L 1250 ${horizon - 190} L 1600 ${horizon - 70} L 1900 ${horizon - 210} L 2250 ${horizon - 60} L 2600 ${horizon - 150} L 2600 ${horizon + 40} L -700 ${horizon + 40} Z`} fill="#3E3858" />
    <rect x={-700} y={horizon} width={3300} height={1400 - horizon} fill={open ? '#7A6E62' : '#5E5468'} />
    <path d={`M -700 ${horizon + 120} Q 600 ${horizon + 80} 1100 ${horizon + 150} T 2600 ${horizon + 110} L 2600 1400 L -700 1400 Z`} fill="#4A4256" opacity={0.45} />
    {/* светящиеся грибы */}
    {Array.from({length: 16}).map((_, i) => { const x = rnd(i * 3 + 1) * 2700 - 500; const y = horizon + 40 + rnd(i * 5 + 2) * 420; const s = 0.6 + (y - horizon) / 500;
      return <g key={'m' + i} transform={`translate(${x},${y}) scale(${s})`}><circle cx={0} cy={-26} r={46} fill="url(#cglow)" /><rect x={-5} y={-24} width={10} height={24} fill="#CFC6B8" stroke={OUT} strokeWidth={2.5} /><path d="M -22 -22 Q 0 -50 22 -22 Z" fill={glow} stroke={OUT} strokeWidth={3} /></g>; })}
    {dark > 0 && <rect x={-700} y={-300} width={3300} height={1700} fill="#05040C" opacity={dark} />}
  </g>;
};
// Орда Бапы хана: чешуйчатый войлок, дверь с резными змеиными головами
export const SnakePalace: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -300 0 L -300 -180 Q -285 -360 0 -400 Q 285 -360 300 -180 L 300 0 Z" fill="#6E8A6A" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 7}).map((_, r) => Array.from({length: 14}).map((__, c) => { const yy = -30 - r * 50; const xx = -280 + c * 42 + (r % 2) * 21; if (Math.abs(xx) > 300 - r * 18) return null; return <path key={r + '-' + c} d={`M ${xx} ${yy} q 21 26 42 0`} stroke="#4E6A4E" strokeWidth={4} fill="none" />; }))}
    <rect x={-302} y={-185} width={604} height={30} fill="#C9B26A" stroke={OUT} strokeWidth={4} />
    <rect x={-70} y={-185} width={140} height={185} fill="#3A2A1E" stroke={OUT} strokeWidth={SW} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 95},-150) scale(${sd},1)`}><path d="M 0 150 Q -20 60 10 0 Q 40 -20 50 10 Q 30 20 20 40 Q 30 100 20 150 Z" fill="#C9B26A" stroke={OUT} strokeWidth={4} /><circle cx={38} cy={8} r={5} fill="#C0392B" /></g>)}
    <ellipse cx={0} cy={-392} rx={70} ry={16} fill={C.wood} stroke={OUT} strokeWidth={4} />
  </g>
);
// интерьер орды: тёмно-зелёные кереге
export const PalaceInside: React.FC = () => (
  <g><rect x={-700} y={-300} width={3300} height={1700} fill="#1E2A22" />
    <path d="M -700 -300 L 960 -120 L 2600 -300 L 2600 380 L -700 380 Z" fill="#3E5A44" />
    {Array.from({length: 30}).map((_, i) => <line key={i} x1={960} y1={-120} x2={-700 + i * 115} y2={380} stroke="#2A3A2E" strokeWidth={10} />)}
    <circle cx={960} cy={-120} r={150} fill="#5FE3D0" opacity={0.5} stroke="#2A3A2E" strokeWidth={20} />
    <rect x={-700} y={380} width={3300} height={400} fill="#4E6A52" />
    {Array.from({length: 46}).map((_, i) => <g key={'k' + i}><line x1={-700 + i * 70} y1={380} x2={-700 + i * 70 + 140} y2={780} stroke="#2E3E32" strokeWidth={7} /><line x1={-700 + i * 70 + 140} y1={380} x2={-700 + i * 70} y2={780} stroke="#2E3E32" strokeWidth={7} /></g>)}
    <rect x={-700} y={370} width={3300} height={22} fill="#C9B26A" stroke={OUT} strokeWidth={4} />
    <rect x={-700} y={760} width={3300} height={700} fill="#2A3A2E" />
    <rect x={-100} y={800} width={2120} height={560} fill="#3E6B4A" stroke="#C9B26A" strokeWidth={10} />
    {Array.from({length: 9}).map((_, i) => <path key={'o' + i} d={`M ${40 + i * 220} 900 q 40 -50 80 0 q 40 50 80 0`} stroke="#C9B26A" strokeWidth={8} fill="none" />)}
    {/* төр — возвышение с подушками */}
    <rect x={1300} y={760} width={600} height={60} rx={14} fill="#7A3A2A" stroke={OUT} strokeWidth={5} />
  </g>
);
// гора, которую можно поднять: каменная глыба с травой и деревцами
export const LiftMountain: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -260 0 L -180 -170 L -90 -230 L 0 -320 L 110 -220 L 200 -160 L 270 0 Q 0 40 -260 0 Z" fill="#7E7488" stroke={OUT} strokeWidth={SW} />
    <path d="M -60 -260 L 0 -320 L 60 -262 Q 0 -240 -60 -260 Z" fill="#F2F2F2" />
    <path d="M -230 -40 Q -100 -110 60 -70 Q 180 -40 250 -30 L 270 0 Q 0 40 -260 0 Z" fill="#7FA34A" stroke={OUT} strokeWidth={4} />
    {[-140, 100].map((tx) => <g key={tx} transform={`translate(${tx},-90)`}><rect x={-6} y={0} width={12} height={40} fill={C.woodDark} /><circle cx={0} cy={-10} r={30} fill="#5E8A3A" stroke={OUT} strokeWidth={4} /></g>)}
    <path d="M -250 0 Q 0 60 270 0 L 200 70 Q 0 110 -190 70 Z" fill="#5E5468" stroke={OUT} strokeWidth={4} />
  </g>
);
// озеро с камышами; level 0..1 — сколько воды
export const Lake: React.FC<{x: number; y: number; w?: number; level?: number; reeds?: boolean; underground?: boolean}> = ({x, y, w = 1200, level = 1, reeds = true, underground}) => {
  const f = useCurrentFrame(); const h = 160 * level;
  return <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={0} rx={w / 2} ry={170} fill={underground ? '#4A4256' : '#B59A6A'} stroke={OUT} strokeWidth={SW} />
    {level > 0.02 && <ellipse cx={0} cy={(1 - level) * 40} rx={(w / 2 - 20) * (0.4 + 0.6 * level)} ry={Math.max(4, h * 0.95)} fill={underground ? '#2E6E8A' : '#4FA3C6'} stroke={OUT} strokeWidth={4} />}
    {level > 0.1 && [0, 1, 2].map((i) => <ellipse key={i} cx={-200 + i * 200} cy={(1 - level) * 40 - 20 + i * 15} rx={40 + ((f + i * 13) % 40)} ry={6} fill="none" stroke="#BDEFF7" strokeWidth={3} opacity={1 - ((f + i * 13) % 40) / 40} />)}
    {reeds && Array.from({length: 14}).map((_, i) => { const rx = -w / 2 + 30 + (i % 7) * 40 + (i > 6 ? w - 300 : 0); const sw = Math.sin(f * 0.06 + i) * 4;
      return <g key={i}><path d={`M ${rx} 60 q ${sw} -90 ${sw * 2} -170`} stroke="#6E8A3A" strokeWidth={7} fill="none" /><ellipse cx={rx + sw * 2} cy={-120} rx={7} ry={20} fill="#7A5230" /></g>; })}
  </g>;
};
export const Oba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -360 0 Q -200 -230 0 -240 Q 200 -230 360 0 Z" fill="#8A7A5E" stroke={OUT} strokeWidth={SW} /><path d="M -300 -20 Q 0 -120 300 -20" stroke="#6E604A" strokeWidth={6} fill="none" /></g>
);
// пена на воде
export const Foam: React.FC<{x: number; y: number; color: string; k?: number}> = ({x, y, color, k = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${k})`}>{Array.from({length: 14}).map((_, i) => { const t = ((f * 0.8 + i * 7) % 40) / 40; return <circle key={i} cx={(rnd(i) - 0.5) * 220} cy={-t * 60 - rnd(i + 3) * 20} r={10 + rnd(i + 5) * 18} fill={color} stroke={OUT} strokeWidth={2.5} opacity={1 - t * 0.6} />; })}</g>;
};
// тройная верёвка поперёк дорожки; broken — сколько верёвок порвано (0..2)
export const TripleRope: React.FC<{x: number; y: number; w?: number; broken?: number; sag?: number}> = ({x, y, w = 700, broken = 0, sag = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2 - 14} y={-180} width={28} height={190} fill={C.wood} stroke={OUT} strokeWidth={4} /><rect x={w / 2 - 14} y={-180} width={28} height={190} fill={C.wood} stroke={OUT} strokeWidth={4} />
    {[0, 1, 2].map((i) => { const yy = -150 + i * 45; const col = i === 2 ? '#D8C79A' : '#8A6A3A';
      if (i < broken) return <g key={i}><path d={`M ${-w / 2} ${yy} q 60 30 90 120`} stroke={col} strokeWidth={9} fill="none" /><path d={`M ${w / 2} ${yy} q -60 30 -90 120`} stroke={col} strokeWidth={9} fill="none" /></g>;
      return <path key={i} d={`M ${-w / 2} ${yy} Q 0 ${yy + sag * 60} ${w / 2} ${yy}`} stroke={col} strokeWidth={i === 2 ? 12 : 9} fill="none" />; })}
  </g>
);
// мәре — финишный столб с флажком
export const Finish: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y})`}><rect x={-8} y={-300} width={16} height={300} fill={C.wood} stroke={OUT} strokeWidth={4} /><path d={`M 8 -300 Q 70 ${-290 + Math.sin(f * 0.3) * 8} 120 -270 L 8 -240 Z`} fill={C.red} stroke={OUT} strokeWidth={4} /></g>;
};
