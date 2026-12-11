// «Аяз би»: дала, ауыл, киіз үй (сырты/іші), қазан-ошақ, сандық, қора
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK} from './human';
import {rnd} from '../util';

export type Time = 'evening' | 'dawn' | 'day' | 'night';
const SKY: Record<Time, [string, string, string]> = {
  evening: ['#5A6A9A', '#E8A070', '#F6C890'], dawn: ['#7FA6C8', '#F2C6A0', '#FBE3C2'], day: ['#5E9ED0', '#A8D0E8', '#E2EEF0'], night: ['#141A34', '#2A3460', '#3A4470'],
};
const LAND: Record<Time, [string, string, string]> = { // алыс тау, жота, жер
  evening: ['#8A7A9A', '#9A8A5A', '#A89458'], dawn: ['#9AA8C0', '#8FA060', '#A0AE66'], day: ['#8AA0BA', '#8AA650', '#9CB25A'], night: ['#2A3050', '#3A4436', '#46503C'],
};
export const Sky: React.FC<{t: Time; sun?: [number, number]}> = ({t, sun}) => { const [a, b, c] = SKY[t];
  return <g><defs><linearGradient id={`sky${t}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#sky${t})`} />
    {sun && <g><circle cx={sun[0]} cy={sun[1]} r={140} fill={t === 'evening' ? '#FFD8A0' : '#FFF2D0'} opacity={0.35} /><circle cx={sun[0]} cy={sun[1]} r={52} fill={t === 'evening' ? '#FFB060' : '#FFF0C0'} /></g>}
    {t !== 'night' && [[300, 180, 1.2], [1100, 130, 0.9], [1650, 220, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={0.75}><ellipse rx={130} ry={22} fill="#FFF6EA" /><ellipse cx={-40} cy={-14} rx={70} ry={22} fill="#FFF6EA" /><ellipse cx={50} cy={-10} rx={60} ry={18} fill="#FFF6EA" /></g>)}
    {t === 'night' && Array.from({length: 60}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 500} r={1 + rnd(i + 9) * 1.6} fill="#FFF" opacity={0.7} />)}
  </g>; };
// алыстағы қарлы таулар + жоталар + жер
export const Land: React.FC<{t: Time; horizon?: number; mountains?: boolean}> = ({t, horizon = 640, mountains = true}) => { const [m, r, g] = LAND[t]; const H = horizon;
  return <g>
    {mountains && <g><path d={`M -400 ${H} L -100 ${H - 170} L 120 ${H - 90} L 380 ${H - 250} L 560 ${H - 140} L 760 ${H - 210} L 1000 ${H - 80} L 1260 ${H - 230} L 1500 ${H - 120} L 1720 ${H - 200} L 2000 ${H - 90} L 2320 ${H - 160} L 2320 ${H} Z`} fill={m} opacity={0.85} />
      {[[380, 250], [1260, 230], [1720, 200], [760, 210]].map(([x, hh], i) => <path key={i} d={`M ${x - 70} ${H - hh + 60} L ${x} ${H - hh} L ${x + 70} ${H - hh + 60} L ${x + 40} ${H - hh + 50} L ${x + 15} ${H - hh + 64} L ${x - 20} ${H - hh + 48} Z`} fill="#F4F4F8" opacity={0.9} />)}</g>}
    <path d={`M -400 ${H + 10} Q 300 ${H - 50} 900 ${H} Q 1500 ${H + 40} 2320 ${H - 30} L 2320 1480 L -400 1480 Z`} fill={r} />
    <path d={`M -400 ${H + 90} Q 500 ${H + 40} 1100 ${H + 80} Q 1700 ${H + 120} 2320 ${H + 70} L 2320 1480 L -400 1480 Z`} fill={g} />
    {Array.from({length: 70}).map((_, i) => { const x = rnd(i * 3) * 2400 - 240; const y = H + 110 + rnd(i * 7) * 400; const s = 0.6 + (y - H) / 500;
      return <path key={i} d={`M ${x} ${y} l ${-6 * s} ${-14 * s} M ${x} ${y} l ${2 * s} ${-18 * s} M ${x} ${y} l ${8 * s} ${-12 * s}`} stroke="rgba(40,50,20,0.35)" strokeWidth={2.2} />; })}
  </g>; };
export const Steppe: React.FC<{t: Time; sun?: [number, number]; horizon?: number; children?: React.ReactNode; mountains?: boolean}> = ({t, sun, horizon, children, mountains}) => <g><Sky t={t} sun={sun} /><Land t={t} horizon={horizon} mountains={mountains} />{children}
  {t === 'evening' && <rect x={-400} y={-400} width={2720} height={1880} fill="#F08A40" opacity={0.1} />}{t === 'dawn' && <rect x={-400} y={-400} width={2720} height={1880} fill="#FFC8A0" opacity={0.08} />}</g>;

// киіз үй (сырты): кереге + күмбез, түндік, бау-басқұр, ағаш есік
export const Yurt: React.FC<{x: number; y: number; s?: number; felt?: string; band?: string; door?: string; patched?: boolean; smoke?: boolean; doorOpen?: number; small?: boolean}> = ({x, y, s = 1, felt = '#EEE6D4', band = '#9A2A24', door = '#B5562A', patched, smoke, doorOpen = 0, small}) => {
  const f = useCurrentFrame(); const W = small ? 230 : 300, Hw = small ? 120 : 150;
  const st = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const};
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={W + 30} ry={20} fill="rgba(20,12,6,0.2)" />
    {/* кереге (қабырға) */}
    <path d={`M ${-W} 0 L ${-W} ${-Hw} Q 0 ${-Hw - 26} ${W} ${-Hw} L ${W} 0 Q 0 22 ${-W} 0 Z`} fill={felt} {...st} />
    <path d={`M ${-W} ${-Hw} Q 0 ${-Hw - 26} ${W} ${-Hw} L ${W} ${-Hw + 26} Q 0 ${-Hw} ${-W} ${-Hw + 26} Z`} fill={band} {...st} strokeWidth={2} />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-W + 10 + i * (2 * W - 20) / 13} ${-Hw + 28} l 8 10 l 8 -10`} stroke="#F2D9A0" strokeWidth={2} fill="none" />)}
    <path d={`M ${-W} -40 Q 0 -18 ${W} -40`} stroke="#7A6A50" strokeWidth={4} fill="none" opacity={0.6} />
    {/* күмбез */}
    <path d={`M ${-W - 8} ${-Hw} Q ${-W * 0.7} ${-Hw - 150} ${-62} ${-Hw - 178} L 62 ${-Hw - 178} Q ${W * 0.7} ${-Hw - 150} ${W + 8} ${-Hw} Q 0 ${-Hw - 30} ${-W - 8} ${-Hw} Z`} fill={felt} {...st} />
    <path d={`M ${-W - 8} ${-Hw} Q ${-W * 0.7} ${-Hw - 150} ${-62} ${-Hw - 178} L -20 ${-Hw - 178} Q ${-W * 0.5} ${-Hw - 120} ${-W * 0.6} ${-Hw - 10} Z`} fill="#000" opacity={0.08} />
    {[-0.55, -0.15, 0.25, 0.65].map((t, i) => <path key={i} d={`M ${t * W - 40} ${-Hw - 10} Q ${t * W * 0.6} ${-Hw - 110} ${t * 70} ${-Hw - 176}`} stroke="#8A7A60" strokeWidth={2.5} fill="none" opacity={0.6} />)}
    <path d={`M ${-W * 0.9} ${-Hw - 60} Q 0 ${-Hw - 100} ${W * 0.9} ${-Hw - 60}`} stroke={band} strokeWidth={7} fill="none" />
    {/* түндік */}
    <path d={`M -64 ${-Hw - 176} Q 0 ${-Hw - 200} 64 ${-Hw - 176} Q 0 ${-Hw - 166} -64 ${-Hw - 176} Z`} fill="#D8CDB4" {...st} />
    {patched && <g>{[[-170, -70, 60, 44, -6], [120, -Hw - 80, 70, 40, 8], [-60, -Hw - 130, 50, 36, -10]].map(([a, b, w2, h2, r], i) => <g key={i} transform={`rotate(${r},${a},${b})`}><rect x={a} y={b} width={w2} height={h2} fill={i % 2 ? '#B8AC92' : '#A89E88'} stroke={INK} strokeWidth={2} /><rect x={a + 4} y={b + 4} width={w2 - 8} height={h2 - 8} fill="none" stroke="#6A5E4A" strokeWidth={1.4} strokeDasharray="4 3" /></g>)}</g>}
    {/* есік */}
    <g transform="translate(40,0)">
      <rect x={-54} y={-132} width={108} height={132} fill="#2A1A10" {...st} />
      <g transform={`translate(-54,0) scale(${1 - doorOpen * 0.85},1)`}><rect x={0} y={-130} width={108} height={130} fill={door} {...st} />
        <rect x={10} y={-120} width={40} height={52} fill="none" stroke="#7A3416" strokeWidth={3} /><rect x={58} y={-120} width={40} height={52} fill="none" stroke="#7A3416" strokeWidth={3} />
        <rect x={10} y={-60} width={40} height={50} fill="none" stroke="#7A3416" strokeWidth={3} /><rect x={58} y={-60} width={40} height={50} fill="none" stroke="#7A3416" strokeWidth={3} />
        {[[30, -94], [78, -94], [30, -35], [78, -35]].map(([a, b], i) => <path key={i} d={`M ${a - 12} ${b} q 12 -14 24 0 q -12 14 -24 0`} fill="none" stroke="#F2C27A" strokeWidth={2.5} />)}</g>
      <rect x={-62} y={-142} width={124} height={14} fill="#8A4A22" {...st} />
    </g>
    {smoke && [0, 1, 2].map((i) => { const t = ((f * 0.6 + i * 40) % 120) / 120; return <circle key={i} cx={10 + Math.sin(t * 5 + i) * 20} cy={-Hw - 200 - t * 220} r={14 + t * 30} fill="#E8E4DC" opacity={0.35 * (1 - t)} />; })}
  </g>;
};

// шойын қазан + темір ошақ (үш аяқ) + от + бу
export const Cauldron: React.FC<{x: number; y: number; s?: number; steam?: number; fire?: boolean}> = ({x, y, s = 1, steam = 1, fire = true}) => {
  const f = useCurrentFrame(); const st = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const};
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={130} ry={16} fill="rgba(20,12,6,0.25)" />
    {/* ошақ: темір шеңбер, үш аяқ */}
    {[-90, 0, 90].map((a, i) => <path key={i} d={`M ${a * 0.9} -98 L ${a * 1.12} 0`} stroke={INK} strokeWidth={11} strokeLinecap="round" />)}
    {[-90, 0, 90].map((a, i) => <path key={'i' + i} d={`M ${a * 0.9} -98 L ${a * 1.12} 0`} stroke="#4A4A4E" strokeWidth={6} strokeLinecap="round" />)}
    {fire && <g>{[[-40, 0], [10, 6], [44, -2]].map(([a, b], i) => <rect key={i} x={a - 40} y={b - 12} width={80} height={14} rx={6} fill="#5A3A22" {...st} transform={`rotate(${(i - 1) * 14},${a},${b})`} />)}
      {[0, 1, 2, 3, 4].map((i) => { const fl = Math.sin(f * 0.5 + i * 1.7) * 8; return <path key={i} d={`M ${-50 + i * 25} -6 Q ${-60 + i * 25 + fl} -40 ${-46 + i * 25} ${-70 - (i % 2) * 16 + fl} Q ${-30 + i * 25} -40 ${-36 + i * 25} -6 Z`} fill={i % 2 ? '#FFB030' : '#F26A1A'} opacity={0.95} />; })}
      <ellipse cx={0} cy={-20} rx={80} ry={30} fill="#FFB060" opacity={0.25} /></g>}
    {/* қазан */}
    <path d="M -128 -132 Q -120 -30 0 -26 Q 120 -30 128 -132 Z" fill="#2E2C2C" {...st} />
    <path d="M -100 -120 Q -90 -50 -20 -40" stroke="#5A585A" strokeWidth={6} fill="none" opacity={0.7} />
    <ellipse cx={0} cy={-132} rx={132} ry={24} fill="#3A3838" {...st} />
    <ellipse cx={0} cy={-130} rx={116} ry={17} fill="#6A5038" />
    <ellipse cx={-20} cy={-130} rx={40} ry={7} fill="#A07850" opacity={0.6} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 132} -122 q ${sd * 22} 0 ${sd * 22} 16 q 0 14 ${-sd * 20} 14`} stroke={INK} strokeWidth={6} fill="none" />)}
    {/* бу */}
    {steam > 0 && [0, 1, 2, 3, 4].map((i) => { const t = ((f * 0.8 + i * 30) % 150) / 150; return <path key={'s' + i} d={`M ${-60 + i * 30 + Math.sin(t * 6 + i) * 24} ${-150 - t * 300} q 20 -20 0 -40 q -20 -20 0 -40`} stroke="#FFFFFF" strokeWidth={16 + t * 20} fill="none" strokeLinecap="round" opacity={0.42 * (1 - t) * steam} />; })}
  </g>;
};

// қамыс шарбақ (қой қора)
export const Pen: React.FC<{x: number; y: number; w?: number; s?: number}> = ({x, y, w = 600, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d={`M 0 0 L ${w} 0 L ${w} -110 Q ${w / 2} -124 0 -110 Z`} fill="#C8A866" stroke={INK} strokeWidth={3} />
  {Array.from({length: Math.floor(w / 9)}).map((_, i) => <path key={i} d={`M ${i * 9 + 4} 0 L ${i * 9 + 4 + (rnd(i) - 0.5) * 4} ${-110 - rnd(i + 3) * 18}`} stroke={i % 3 ? '#B08E50' : '#8E6E38'} strokeWidth={3} />)}
  <path d={`M 0 -40 L ${w} -40 M 0 -80 L ${w} -80`} stroke="#6A4A28" strokeWidth={6} />
  {Array.from({length: Math.floor(w / 120) + 1}).map((_, i) => <rect key={i} x={i * 120 - 6} y={-130} width={12} height={134} fill="#7A5A34" stroke={INK} strokeWidth={2} />)}
</g>;

// хан ордасының іші: кереге, қызыл уықтар, шаңырақ, кілем, тұскиіз
export const OrdaIn: React.FC<{children?: React.ReactNode; rich?: boolean; light?: number; morning?: boolean}> = ({children, rich = true, light = 1, morning}) => {
  const f = useCurrentFrame();
  const wall = rich ? '#D9C7A4' : '#D2C29E';
  return <g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#6A4A30" />
    {/* уықтар шаңыраққа */}
    <path d="M -400 -400 L 2320 -400 L 2320 560 Q 960 470 -400 560 Z" fill={wall} />
    {Array.from({length: 22}).map((_, i) => { const t = i / 21; const bx = -300 + t * 2520; return <path key={i} d={`M ${bx} ${520 - Math.sin(t * Math.PI) * 60} Q ${(bx + 960) / 2} ${180} ${960 + (bx - 960) * 0.12} ${-80}`} stroke={rich ? '#A8402A' : '#8E5A30'} strokeWidth={7} fill="none" opacity={0.85} />; })}
    <circle cx={960} cy={-120} r={150} fill="#FFF4D8" stroke="#8A4A22" strokeWidth={14} />
    <path d="M 810 -120 L 1110 -120 M 960 -270 L 960 30 M 855 -225 L 1065 -15 M 855 -15 L 1065 -225" stroke="#8A4A22" strokeWidth={8} />
    {/* жарық сәулесі */}
    <path d={`M 880 -60 L 1040 -60 L ${1260 + (morning ? -200 : 0)} 1080 L ${700 + (morning ? -200 : 0)} 1080 Z`} fill="#FFF2C8" opacity={0.16 * light} />
    {/* кереге (тор) */}
    <path d="M -400 560 Q 960 470 2320 560 L 2320 860 Q 960 780 -400 860 Z" fill={rich ? '#D8C8A6' : '#CDBE9C'} />
    <g opacity={0.55}>{Array.from({length: 60}).map((_, i) => <path key={i} d={`M ${-400 + i * 50} 560 l 120 300 M ${-280 + i * 50} 560 l -120 300`} stroke="#8A5A30" strokeWidth={5} />)}</g>
    {/* тұскиіз, кілемдер қабырғада */}
    {rich && [[260, 600], [1500, 600]].map(([x, yy], i) => <g key={i} transform={`translate(${x},${yy})`}><rect x={0} y={0} width={240} height={200} fill="#8E1E22" stroke={INK} strokeWidth={3} /><rect x={14} y={14} width={212} height={172} fill="none" stroke="#E8C060" strokeWidth={4} />
      <path d="M 120 40 q -40 30 0 60 q 40 30 0 60 M 120 40 q 40 30 0 60 q -40 30 0 60" stroke="#F2E6C8" strokeWidth={5} fill="none" /><path d="M 40 100 h 30 M 170 100 h 30" stroke="#F2E6C8" strokeWidth={5} /></g>)}
    {/* еден: текемет пен кілем */}
    <path d="M -400 860 Q 960 780 2320 860 L 2320 1480 L -400 1480 Z" fill="#8A5A36" />
    <path d="M 160 900 Q 960 840 1760 900 L 2000 1200 L -80 1200 Z" fill={rich ? '#9A1E24' : '#8A6A3E'} stroke={INK} strokeWidth={3} />
    <path d="M 220 920 Q 960 866 1700 920 L 1910 1176 L 10 1176 Z" fill="none" stroke={rich ? '#E8C060' : '#D8C08A'} strokeWidth={6} />
    {rich && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${400 + i * 280} 1000 l 40 -40 l 40 40 l -40 40 Z`} fill="none" stroke="#E8C060" strokeWidth={4} />)}
    {children}
    <rect x={-400} y={-400} width={2720} height={1880} fill="#FFB060" opacity={0.05 * light} />
    {Math.sin(f) > 2 && null}
  </g>;
};
// хан тағы: аласа ойма ағаш тақ, көрпе-жастық
export const Throne: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -230 -280 Q -230 -380 0 -400 Q 230 -380 230 -280 L 230 -120 L -230 -120 Z" fill="#7A3A1A" stroke={INK} strokeWidth={4} />
  <path d="M -190 -290 Q -190 -360 0 -372 Q 190 -360 190 -290 L 190 -140 L -190 -140 Z" fill="#9A1E24" stroke={INK} strokeWidth={3} />
  <path d="M 0 -350 q -60 40 0 80 q 60 40 0 80 M 0 -350 q 60 40 0 80 q -60 40 0 80" stroke="#E8C060" strokeWidth={6} fill="none" />
  <rect x={-260} y={-130} width={520} height={130} fill="#8A4A22" stroke={INK} strokeWidth={4} />
  {[-200, -100, 0, 100, 200].map((a, i) => <path key={i} d={`M ${a - 30} -66 q 30 -36 60 0 q -30 36 -60 0`} fill="none" stroke="#F2C27A" strokeWidth={4} />)}
  <rect x={-240} y={-160} width={480} height={36} rx={14} fill="#C8A040" stroke={INK} strokeWidth={3} />
</g>;
// сандық: ағаш, мыс өрнек, темір құлып. open 0..1; view 'high' — үстінен (іші көрінеді), 'low' — көз деңгейінен
export const Chest: React.FC<{x: number; y: number; s?: number; open?: number; inside?: boolean; lock?: boolean; view?: 'high' | 'low'}> = ({x, y, s = 1, open = 0, inside = true, lock = true, view = 'high'}) => {
  const st = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const};
  const d = view === 'high' ? 60 : 16; // үстіңгі беттің тереңдігі
  const lidUp = Math.min(1, open * 1.4); // қақпақ тік тұрады
  const lidH = 120;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={210} ry={16} fill="rgba(20,12,6,0.25)" />
    {open > 0 && <g>
      {/* қақпақ: артқы шетте, ішкі беті (қызыл мата) */}
      <path d={`M -160 ${-180 - d} L 160 ${-180 - d} L 166 ${-180 - d - lidH * lidUp} Q 0 ${-180 - d - lidH * lidUp - 26 * lidUp} -166 ${-180 - d - lidH * lidUp} Z`} fill="#7A4220" {...st} />
      <path d={`M -146 ${-184 - d} L 146 ${-184 - d} L 150 ${-176 - d - lidH * lidUp} Q 0 ${-176 - d - lidH * lidUp - 20 * lidUp} -150 ${-176 - d - lidH * lidUp} Z`} fill="#8E1E22" opacity={lidUp} />
      {/* іші */}
      <path d={`M -180 -180 L 180 -180 L 160 ${-180 - d} L -160 ${-180 - d} Z`} fill="#2A180E" {...st} />
      {inside && open > 0.5 && view === 'high' && <g>
        <path d="M -164 -186 Q -60 -232 30 -212 Q 100 -236 160 -200 L 168 -184 L -170 -184 Z" fill="#A87A48" stroke={INK} strokeWidth={2.5} />
        <path d="M -150 -196 Q -60 -226 20 -206" stroke="#E6D6B4" strokeWidth={9} fill="none" strokeLinecap="round" />
        <g transform="rotate(-8,-70,-214)"><rect x={-84} y={-222} width={30} height={22} fill="#8E6A3E" stroke={INK} strokeWidth={1.5} /><path d="M -82 -219 l 26 0 M -82 -203 l 26 0" stroke="#E8D8B0" strokeWidth={1.3} strokeDasharray="3 3" /></g>
        <path d="M 40 -204 Q 70 -250 120 -214 L 122 -192 L 40 -192 Z" fill="#7A5A3A" stroke={INK} strokeWidth={2.5} /><path d="M 38 -196 L 124 -196" stroke="#BFA27A" strokeWidth={11} strokeLinecap="round" /><path d="M 64 -232 l 14 -3 l 2 10 l -14 3 Z" fill="none" stroke="#3A2A1A" strokeWidth={1.2} strokeDasharray="2 2" />
        <path d="M -150 -226 L 110 -238 Q 136 -254 146 -232" stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M -150 -226 L 110 -238 Q 136 -254 146 -232" stroke="#E4DED0" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[-110, -40, 30].map((a, i) => <path key={i} d={`M ${a} -229 l 6 3`} stroke="#3A3530" strokeWidth={2.5} />)}</g>}</g>}
    {/* алдыңғы беті */}
    <rect x={-180} y={-180} width={360} height={180} rx={6} fill="#8A4E26" {...st} />
    <rect x={-170} y={-170} width={340} height={160} fill="none" stroke="#C87A3A" strokeWidth={6} />
    {[-110, 0, 110].map((a, i) => <g key={i} transform={`translate(${a},-90)`}><path d="M -40 0 q 20 -40 40 0 q 20 40 40 0 M -40 0 q 20 40 40 0 q 20 -40 40 0" fill="none" stroke="#E0A050" strokeWidth={5} /><circle r={7} fill="#E8D8B0" stroke={INK} strokeWidth={1.5} /></g>)}
    {[-180, 160].map((a, i) => <rect key={i} x={a} y={-180} width={20} height={180} fill="#6A6E74" stroke={INK} strokeWidth={2} />)}
    {open === 0 && <g><path d={`M -186 -180 L -166 ${-180 - d} L 166 ${-180 - d} L 186 -180 Z`} fill="#6A3A1C" {...st} /><path d="M -186 -180 L -186 -214 Q 0 -244 186 -214 L 186 -180 Z" fill="#7A4220" {...st} /><path d="M -170 -192 Q 0 -222 170 -192" stroke="#E0A050" strokeWidth={5} fill="none" /></g>}
    {lock && open === 0 && <g transform="translate(0,-178)"><path d="M -16 -10 Q -16 -34 0 -34 Q 16 -34 16 -10" stroke={INK} strokeWidth={7} fill="none" /><path d="M -16 -10 Q -16 -34 0 -34 Q 16 -34 16 -10" stroke="#8A8F96" strokeWidth={4} fill="none" /><rect x={-22} y={-12} width={44} height={40} rx={5} fill="#6A6E74" {...st} /><circle cx={0} cy={4} r={5} fill={INK} /><rect x={-2} y={6} width={4} height={10} fill={INK} /></g>}
    {lock && open > 0 && <g transform="translate(46,-150) rotate(30)"><rect x={-18} y={-10} width={36} height={32} rx={5} fill="#6A6E74" {...st} /><path d="M -12 -8 Q -12 -30 4 -30 Q 18 -30 18 -14" stroke={INK} strokeWidth={6} fill="none" /><path d="M -12 -8 Q -12 -30 4 -30 Q 18 -30 18 -14" stroke="#8A8F96" strokeWidth={3} fill="none" /></g>}
  </g>;
};
// үш мыс тиын (ірі план үшін)
export const Coin: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse rx={40} ry={34} fill="#9A5A28" stroke={INK} strokeWidth={4} /><ellipse rx={34} ry={28} fill="#B87333" /><ellipse rx={24} ry={19} fill="none" stroke="#8A4A1E" strokeWidth={3} />
  <path d="M -10 -6 l 6 -8 l 6 8 l 6 -8 l 6 8" stroke="#7A3E18" strokeWidth={3} fill="none" /><path d="M -22 -14 q 10 -10 24 -10" stroke="#E8A868" strokeWidth={4} fill="none" />
</g>;
