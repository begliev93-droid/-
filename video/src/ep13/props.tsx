// ep13 реквизиті — шынайы пішін мен түс: былғары әмиян, алтын/мыс тиын, жұмыртқа, қазан, түйіншек, сандық, иінағаш, сиыр
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';

const LEA = '#7A4A26', LEA_D = '#3A200E';
// былғары әмиян: open 0..1 (аузы ашылады), fill — томпаюы, peek — аузынан көрінетін тиын
export const Purse: React.FC<{x?: number; y?: number; s?: number; r?: number; open?: number; fill?: number; peek?: boolean; tied?: number}> = ({x = 0, y = 0, s = 1, r = 0, open = 0, fill = 1, peek, tied = 0}) => {
  const w = 34 + fill * 8, nk = 9 + open * 13;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <defs><radialGradient id="purseG" cx="0.38" cy="0.35" r="0.8"><stop offset="0" stopColor={lighten(LEA, 0.25)} /><stop offset="0.7" stopColor={LEA} /><stop offset="1" stopColor={darken(LEA, 0.35)} /></radialGradient></defs>
    <path d={`M ${-nk} -34 C ${-w - 6} -24 ${-w} 22 ${-w * 0.7} 34 Q 0 46 ${w * 0.7} 34 C ${w} 22 ${w + 6} -24 ${nk} -34 Z`} fill="url(#purseG)" stroke={LEA_D} strokeWidth={3} />
    {/* тігіс, жылтыр */}
    <path d={`M ${-w * 0.55} 26 Q 0 36 ${w * 0.55} 26`} stroke={darken(LEA, 0.3)} strokeWidth={2} strokeDasharray="5 4" fill="none" />
    <ellipse cx={-w * 0.3} cy={-4} rx={7} ry={13} fill="#FFFFFF" opacity={0.18} />
    {/* аузы */}
    {open > 0.05 && <ellipse cx={0} cy={-36} rx={nk + 2} ry={4 + open * 6} fill="#1E1008" stroke={LEA_D} strokeWidth={2.5} />}
    {(open > 0.3 || peek) && [-1, 0, 1].map((i) => <g key={i}><ellipse cx={i * 8} cy={-38 - (peek ? 3 : 0) - (i === 0 ? 3 : 0)} rx={8} ry={3.4} fill="#F2C440" stroke="#8A6410" strokeWidth={1.5} /></g>)}
    {/* бүрме, қайыс бау */}
    {Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${-nk + i * nk / 2} -34 l ${(i - 2) * 1.5} 10`} stroke={LEA_D} strokeWidth={1.6} />)}
    <path d={`M ${-nk - 2} -30 Q 0 ${-24 + open * 2} ${nk + 2} -30`} stroke="#4A2A12" strokeWidth={4} fill="none" />
    {tied > 0 && <path d={`M ${-nk - 3} -26 Q 0 ${-20} ${nk + 3} -26`} stroke="#4A2A12" strokeWidth={4} fill="none" opacity={Math.min(1, tied)} />}
    <path d={`M ${nk} -30 q 10 6 6 22 M ${nk} -30 q 16 2 18 16`} stroke="#4A2A12" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>;
};
// тиын: жоғарыдан/қырынан көрінісі (tilt 0 — бетімен, 1 — қырымен)
export const Coin: React.FC<{x: number; y: number; s?: number; c?: 'gold' | 'copper'; tilt?: number; spin?: number}> = ({x, y, s = 1, c = 'gold', tilt = 0.55, spin = 0}) => {
  const [a, b, d] = c === 'gold' ? ['#F6CE48', '#FFF0A0', '#8A6410'] : ['#C07838', '#E8A868', '#5A2E10'];
  const ry = 13 * (1 - tilt * 0.75) * Math.abs(Math.cos(spin));
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={3} rx={13} ry={ry + 0.5} fill={d} /><ellipse cx={0} cy={0} rx={13} ry={ry + 0.5} fill={a} stroke={d} strokeWidth={1.5} />
    <ellipse cx={0} cy={0} rx={8.5} ry={Math.max(0.3, ry * 0.65)} fill="none" stroke={d} strokeWidth={1.1} opacity={0.6} /><ellipse cx={-4} cy={-ry * 0.3} rx={3} ry={Math.max(0.3, ry * 0.25)} fill={b} opacity={0.9} /></g>;
};
export const CoinPile: React.FC<{x: number; y: number; n: number; s?: number; c?: 'gold' | 'copper'; spread?: number; seed?: number}> = ({x, y, n, s = 1, c = 'gold', spread = 1, seed = 0}) => <g>
  {Array.from({length: n}).map((_, i) => { const a = rnd(i * 3 + seed) * Math.PI * 2, rr = Math.sqrt(rnd(i * 5 + 1 + seed)) * 60 * spread; return <Coin key={i} x={x + Math.cos(a) * rr * s} y={y + Math.sin(a) * rr * 0.35 * s - (i > n * 0.6 ? 4 : 0) * s} s={s} c={c} tilt={0.7} />; })}</g>;
// ұшып түсетін тиын (t 0..1: from→to)
export const FlyCoin: React.FC<{from: [number, number]; to: [number, number]; t: number; s?: number; c?: 'gold' | 'copper'}> = ({from, to, t, s = 1, c = 'gold'}) => { if (t <= 0 || t > 1.02) return null; const tt = Math.min(1, t);
  return <Coin x={from[0] + (to[0] - from[0]) * tt} y={from[1] + (to[1] - from[1]) * tt - Math.sin(tt * Math.PI) * 40} s={s} c={c} spin={tt * 9} />; };

// жұмыртқа, балапан, тауық (ой-суретке)
export const Egg: React.FC<{x: number; y: number; s?: number; crack?: number}> = ({x, y, s = 1, crack = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M 0 -26 C 16 -26 20 2 18 10 C 15 22 -15 22 -18 10 C -20 2 -16 -26 0 -26 Z" fill="#F8F2E4" stroke="#8A7A62" strokeWidth={2.4} /><ellipse cx={-6} cy={-10} rx={4} ry={8} fill="#FFFFFF" opacity={0.8} />
  {crack > 0 && <path d="M -17 0 l 7 -6 l 6 6 l 7 -7 l 6 6 l 8 -5" stroke="#5A4A32" strokeWidth={2} fill="none" opacity={crack} />}</g>;
export const Chick: React.FC<{x: number; y: number; s?: number; ph?: number}> = ({x, y, s = 1, ph = 0}) => { const f = useCurrentFrame(); const hop = Math.abs(Math.sin(f * 0.25 + ph)) * 5;
  return <g transform={`translate(${x},${y - hop}) scale(${s})`}><ellipse cx={0} cy={0} rx={18} ry={15} fill="#FFD84A" stroke="#9A7A10" strokeWidth={2} /><circle cx={12} cy={-14} r={10} fill="#FFD84A" stroke="#9A7A10" strokeWidth={2} />
    <circle cx={15} cy={-16} r={2} fill="#1A1208" /><path d="M 21 -13 l 8 2 l -8 3 Z" fill="#E8862A" /><path d="M -4 14 l -2 8 M 4 14 l 2 8" stroke="#E8862A" strokeWidth={2} /></g>; };
export const Hen: React.FC<{x: number; y: number; s?: number; c?: string; ph?: number}> = ({x, y, s = 1, c = '#C8743A', ph = 0}) => { const f = useCurrentFrame(); const peck = Math.max(0, Math.sin(f * 0.12 + ph * 3)) ** 6 * 20;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -34 0 C -40 -30 -10 -40 12 -30 L 20 -44 C 26 -52 40 -48 38 -38 L 30 -24 C 36 -4 20 14 -4 14 C -22 14 -30 10 -34 0 Z" fill={c} stroke={darken(c, 0.5)} strokeWidth={2.5} transform={`rotate(${peck},20,-20)`} />
    <path d="M -34 -4 C -52 -22 -50 -40 -36 -36 C -30 -26 -30 -12 -34 -4 Z" fill={darken(c, 0.25)} stroke={darken(c, 0.5)} strokeWidth={2} />
    <path d="M -16 -16 q 16 -6 24 8 q -12 10 -24 -8" fill={darken(c, 0.2)} />
    <g transform={`rotate(${peck},20,-20)`}><path d="M 26 -52 q 4 -8 8 -2 q 4 -6 6 2 l -4 6 Z" fill="#D8241E" /><circle cx={31} cy={-40} r={2.2} fill="#1A1208" /><path d="M 38 -38 l 9 3 l -9 3 Z" fill="#E8A42A" /><path d="M 34 -32 q 2 8 -4 8" fill="#D8241E" /></g>
    <path d="M -6 14 l -2 18 l -6 3 M 6 14 l 2 18 l 6 3" stroke="#D8962A" strokeWidth={3} fill="none" /></g>; };
// ой-бұлты (жұмсақ, мөлдір)
export const Thought: React.FC<{x: number; y: number; w: number; h: number; k?: number; from?: [number, number]; children?: React.ReactNode}> = ({x, y, w, h, k = 1, from, children}) => <g opacity={k}>
  {from && [0.25, 0.5, 0.75].map((t, i) => <circle key={i} cx={from[0] + (x - from[0]) * t} cy={from[1] + (y + h / 2 - from[1]) * t} r={8 + i * 6} fill="#FFFDF6" stroke="#C8B89A" strokeWidth={2} />)}
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 12}).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * w * 0.47} cy={Math.sin(a) * h * 0.46} r={Math.min(w, h) * 0.2} fill="#FFFDF6" stroke="#C8B89A" strokeWidth={3} />; })}
    <ellipse cx={0} cy={0} rx={w * 0.5} ry={h * 0.48} fill="#FFFDF6" />
    <clipPath id={`th${x}${y}`}><ellipse cx={0} cy={0} rx={w * 0.52} ry={h * 0.5} /></clipPath>
    <g clipPath={`url(#th${x}${y})`}>{children}</g></g></g>;

// тас ошақ + қара шойын қазан + бу + от (stir — ожау бұрышы)
export const Hearth: React.FC<{x: number; y: number; s?: number; steam?: number; fire?: number; grain?: boolean}> = ({x, y, s = 1, steam = 1, fire = 1, grain = true}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* от */}
    {fire > 0 && [0, 1, 2, 3, 4].map((i) => { const fl = Math.sin(f * 0.5 + i * 2) * 8 + Math.sin(f * 0.83 + i) * 5; return <path key={i} d={`M ${-60 + i * 30} 8 Q ${-70 + i * 30} ${-30 - fl} ${-60 + i * 30 + 4} ${-52 - fl} Q ${-46 + i * 30} ${-28} ${-40 + i * 30} 8 Z`} fill={i % 2 ? '#F6A21E' : '#E8541E'} opacity={0.9 * fire} />; })}
    {fire > 0 && <ellipse cx={0} cy={-10} rx={120} ry={60} fill="#FF9A2A" opacity={0.15 * fire} />}
    {/* тастар */}
    {[-110, -70, -30, 10, 50, 90].map((dx, i) => <ellipse key={i} cx={dx + 10} cy={14 + (i % 2) * 4} rx={26} ry={16} fill={['#8E8478', '#A49A8C', '#7A7064'][i % 3]} stroke="#3A342C" strokeWidth={2.5} />)}
    {/* қазан */}
    <path d="M -96 -60 L 96 -60 Q 100 20 0 26 Q -100 20 -96 -60 Z" fill="#26221F" stroke="#0E0C0A" strokeWidth={3} />
    <path d="M -84 -50 Q -86 6 -20 16" stroke="#5A5450" strokeWidth={5} fill="none" opacity={0.7} />
    <rect x={-104} y={-68} width={208} height={14} rx={7} fill="#3A3430" stroke="#0E0C0A" strokeWidth={3} />
    <path d="M -100 -62 q -18 -2 -16 14 M 100 -62 q 18 -2 16 14" stroke="#1A1614" strokeWidth={6} fill="none" />
    {grain && <ellipse cx={0} cy={-62} rx={90} ry={9} fill="#D8B054" />}
    {grain && Array.from({length: 22}).map((_, i) => <ellipse key={i} cx={-80 + rnd(i) * 160} cy={-63 + rnd(i + 7) * 5} rx={3} ry={1.6} fill="#F2D07A" />)}
    {/* бу */}
    {steam > 0 && [0, 1, 2, 3].map((i) => { const t = ((f * 0.012 + i / 4) % 1); return <ellipse key={'st' + i} cx={-40 + i * 26 + Math.sin(t * 6 + i) * 18} cy={-80 - t * 260} rx={30 + t * 50} ry={20 + t * 30} fill="#FFFFFF" opacity={(1 - t) * 0.35 * steam} />; })}
  </g>; };
// ағаш ожау (қолға)
export const Ladle: React.FC<{len?: number}> = ({len = 150}) => <g><rect x={-5} y={-10} width={10} height={len} rx={5} fill="#9A6A3A" stroke="#4A2A12" strokeWidth={2} /><ellipse cx={0} cy={len} rx={22} ry={14} fill="#8A5A2E" stroke="#4A2A12" strokeWidth={2.5} /><ellipse cx={0} cy={len - 4} rx={16} ry={7} fill="#D8B054" /></g>;

// жібек түйіншек: open 0..1 — ашылғанда күміс тостаған + қызыл жібек
export const Bundle: React.FC<{x?: number; y?: number; s?: number; open?: number}> = ({x = 0, y = 0, s = 1, open = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <defs><linearGradient id="silkG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3AAA7A" /><stop offset="0.5" stopColor="#1E7A5A" /><stop offset="1" stopColor="#14533E" /></linearGradient></defs>
  {open < 0.5 ? <g>
    <path d="M -60 20 Q -70 -30 -30 -40 L 30 -40 Q 70 -30 60 20 Q 0 36 -60 20 Z" fill="url(#silkG)" stroke="#0E3A2A" strokeWidth={3} />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-50 + i * 14} 16 q 6 -20 2 -48`} stroke="#E2C060" strokeWidth={1.6} opacity={0.6} fill="none" />)}
    <path d="M -20 -40 Q 0 -70 20 -40 M -12 -44 Q -26 -64 -30 -52 M 12 -44 Q 26 -64 30 -52" fill="#2A9A6A" stroke="#0E3A2A" strokeWidth={2.5} />
    <ellipse cx={-26} cy={-8} rx={10} ry={20} fill="#FFFFFF" opacity={0.15} />
  </g> : <g>
    <path d="M -110 30 L -60 -10 L 60 -10 L 110 30 L 70 44 L -70 44 Z" fill="url(#silkG)" stroke="#0E3A2A" strokeWidth={3} />
    <path d="M -70 26 Q -60 -2 -10 6 Q 30 -4 40 24 Z" fill="#C8202A" stroke="#6A0A10" strokeWidth={2} /><path d="M -60 20 Q -40 8 -10 12 M -50 26 Q -20 14 20 20" stroke="#F06A6A" strokeWidth={2} fill="none" />
    <g transform="translate(46,6)"><path d="M -34 -6 Q -30 26 0 28 Q 30 26 34 -6 Z" fill="#CBD2DA" stroke="#5A626C" strokeWidth={2.5} /><ellipse cx={0} cy={-6} rx={34} ry={9} fill="#E8EEF4" stroke="#5A626C" strokeWidth={2.5} /><path d="M -22 4 q 8 14 20 16" stroke="#FFFFFF" strokeWidth={3} fill="none" /><path d="M -14 0 h 28" stroke="#8A929C" strokeWidth={1.5} strokeDasharray="3 3" /></g>
  </g>}
</g>;

// Аяздың сандығы: lid 0..1; ішінде ескі тон, тымақ, қайың таяқ
export const Chest: React.FC<{x: number; y: number; s?: number; lid?: number}> = ({x, y, s = 1, lid = 0}) => { const W = 220, H = 120; const la = lid * 100;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-W / 2} y={-H} width={W} height={H} rx={6} fill="#6A341A" stroke="#2A140A" strokeWidth={4} />
    <rect x={-W / 2 + 10} y={-H + 10} width={W - 20} height={H - 20} rx={4} fill="none" stroke="#C88A3A" strokeWidth={4} />
    {[-70, 0, 70].map((dx) => <path key={dx} d={`M ${dx - 18} ${-H / 2} q 18 -22 36 0 q -18 22 -36 0`} fill="none" stroke="#D8A24A" strokeWidth={3} />)}
    {[-W / 2 + 4, W / 2 - 16].map((dx) => <rect key={dx} x={dx} y={-H} width={12} height={H} fill="#B87A30" opacity={0.85} />)}
    {lid > 0.25 && <g>
      <rect x={-W / 2 + 8} y={-H - 6} width={W - 16} height={20} fill="#1E0E06" />
      <path d={`M ${-W / 2 + 14} ${-H + 4} Q -60 ${-H - 26} 0 ${-H - 14} Q 50 ${-H - 30} ${W / 2 - 14} ${-H + 2}`} fill="#9A7A52" stroke="#4A3420" strokeWidth={3} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-90 + i * 22} ${-H - 10} q 3 -8 7 0`} stroke="#E6DAC2" strokeWidth={3} fill="none" />)}
      <path d={`M 20 ${-H - 18} Q 30 ${-H - 60} 70 ${-H - 50} Q 90 ${-H - 30} 74 ${-H - 12}`} fill="#5A3A26" stroke="#2A160A" strokeWidth={3} /><path d={`M 28 ${-H - 40} q 20 -16 44 -6`} stroke="#C89A5A" strokeWidth={6} fill="none" />
      <path d={`M ${-W / 2 + 20} ${-H - 30} L ${W / 2 - 10} ${-H - 46}`} stroke="#E8E0CC" strokeWidth={10} strokeLinecap="round" /><path d={`M ${-W / 2 + 20} ${-H - 30} L ${W / 2 - 10} ${-H - 46}`} stroke="#3A3028" strokeWidth={3} strokeDasharray="6 18" strokeLinecap="round" />
    </g>}
    <g transform={`translate(0,${-H}) scale(1,${Math.cos((la * Math.PI) / 180) || 0.001})`}>
      <path d={`M ${-W / 2 - 4} 0 L ${-W / 2 - 4} -40 Q 0 -62 ${W / 2 + 4} -40 L ${W / 2 + 4} 0 Z`} fill={lid > 0.5 ? '#4A2410' : '#7A3E1E'} stroke="#2A140A" strokeWidth={4} />
      {lid <= 0.5 && <path d={`M ${-W / 2 + 10} -10 L ${-W / 2 + 10} -36 Q 0 -54 ${W / 2 - 10} -36 L ${W / 2 - 10} -10`} fill="none" stroke="#C88A3A" strokeWidth={3} />}
    </g>
    {lid < 0.3 && <g><rect x={-14} y={-H - 4} width={28} height={34} rx={4} fill="#5A5A60" stroke="#1E1E22" strokeWidth={3} /><circle cx={0} cy={-H + 14} r={4} fill="#1E1E22" /></g>}
  </g>; };

// иінағаш + екі ағаш шелек (иықта)
export const Yoke: React.FC<{x: number; y: number; s?: number; swing?: number}> = ({x, y, s = 1, swing = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -150 6 Q 0 -14 150 6" stroke="#8A6034" strokeWidth={10} fill="none" strokeLinecap="round" />
  {[-140, 140].map((dx, i) => <g key={i} transform={`rotate(${swing * (i ? -1 : 1)},${dx},6)`}><path d={`M ${dx} 6 L ${dx - 26} 86 M ${dx} 6 L ${dx + 26} 86`} stroke="#B89868" strokeWidth={2.5} />
    <path d={`M ${dx - 32} 86 L ${dx + 32} 86 L ${dx + 26} 150 L ${dx - 26} 150 Z`} fill="#9A6A3A" stroke="#3A2010" strokeWidth={3} /><path d={`M ${dx - 31} 100 L ${dx + 31} 100 M ${dx - 28} 136 L ${dx + 28} 136`} stroke="#4A4A4A" strokeWidth={3} />
    <ellipse cx={dx} cy={88} rx={30} ry={6} fill="#6AA8C8" stroke="#3A2010" strokeWidth={2} /></g>)}
</g>;
// ағаш шелек (жеке)
export const Bucket: React.FC<{x: number; y: number; s?: number; water?: boolean}> = ({x, y, s = 1, water = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -32 -64 L 32 -64 L 26 0 L -26 0 Z" fill="#9A6A3A" stroke="#3A2010" strokeWidth={3} /><path d="M -31 -50 L 31 -50 M -28 -14 L 28 -14" stroke="#4A4A4A" strokeWidth={3} />
  {water && <ellipse cx={0} cy={-62} rx={30} ry={6} fill="#6AA8C8" stroke="#3A2010" strokeWidth={2} />}<path d="M -32 -64 Q 0 -110 32 -64" stroke="#6A6A6A" strokeWidth={3} fill="none" /></g>;

// сауын сиыр (қызыл-ала), жүреді
export const Cow: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; walk?: boolean; ph?: number; c?: string}> = ({x, y, s = 1, facing = 1, walk = true, ph = 0, c = '#9A3A1E'}) => { const f = useCurrentFrame(); const w = walk ? f * 0.16 + ph : ph; const L = (a: number) => (walk ? Math.sin(w + a) * 16 : 0);
  const leg = (lx: number, a: number, back: boolean) => <g transform={`rotate(${L(a)},${lx},-110)`}><path d={`M ${lx - 10} -116 L ${lx - 8} -10 L ${lx + 8} -10 L ${lx + 10} -116 Z`} fill={back ? darken('#F2EAD8', 0.2) : '#F2EAD8'} stroke="#2A1A10" strokeWidth={3} /><rect x={lx - 10} y={-12} width={20} height={12} rx={3} fill="#2A1A10" /></g>;
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={2} rx={150} ry={12} fill="rgba(0,0,0,0.2)" />
    {leg(-90, Math.PI, true)}{leg(70, 0, true)}
    <path d="M -140 -200 C -150 -250 -60 -262 40 -250 C 110 -246 130 -220 128 -170 C 126 -120 100 -104 40 -104 L -100 -104 C -140 -110 -136 -150 -140 -200 Z" fill="#F2EAD8" stroke="#2A1A10" strokeWidth={3.5} />
    <path d="M -110 -236 C -80 -258 -30 -250 -20 -220 C -10 -180 -60 -170 -90 -190 C -110 -200 -120 -220 -110 -236 Z M 20 -248 C 60 -254 100 -240 96 -200 C 70 -190 30 -200 20 -248 Z" fill={c} />
    <path d="M -20 -112 q 20 22 40 0" fill="#F0B0B0" stroke="#2A1A10" strokeWidth={2.5} />
    <path d={`M -140 -210 q -26 ${20 + Math.sin(f * 0.1) * 10} -20 70`} stroke="#2A1A10" strokeWidth={4} fill="none" /><path d={`M -160 ${-140 + Math.sin(f * 0.1) * 10} l -6 16 l 12 -2 Z`} fill="#2A1A10" />
    {leg(-60, Math.PI * 0.2, false)}{leg(100, Math.PI * 1.2, false)}
    <g transform={`rotate(${walk ? Math.sin(w * 2) * 2 : Math.sin(f * 0.04) * 3},130,-200)`}>
      <path d="M 116 -230 C 140 -250 190 -244 206 -210 C 218 -180 206 -150 186 -146 C 160 -142 130 -160 122 -190 Z" fill={c} stroke="#2A1A10" strokeWidth={3.5} />
      <path d="M 170 -230 C 184 -228 200 -214 206 -196 C 214 -170 204 -150 186 -146 C 176 -170 170 -200 170 -230 Z" fill="#F2EAD8" />
      <ellipse cx={196} cy={-154} rx={20} ry={14} fill="#E8B0A0" stroke="#2A1A10" strokeWidth={2.5} /><circle cx={190} cy={-156} r={3} fill="#2A1A10" /><circle cx={204} cy={-152} r={3} fill="#2A1A10" />
      <circle cx={170} cy={-206} r={6} fill="#1A1008" /><circle cx={172} cy={-208} r={2} fill="#FFFFFF" />
      <path d="M 130 -238 q -30 -10 -36 6 q 18 10 36 2" fill={c} stroke="#2A1A10" strokeWidth={2.5} /><path d="M 156 -246 q 4 -24 -12 -30 M 176 -244 q 10 -22 26 -22" stroke="#E8DCC0" strokeWidth={7} strokeLinecap="round" fill="none" />
    </g>
  </g>; };

// жаршының ағаш сатысы
export const Ladder: React.FC<{x: number; y: number; h?: number}> = ({x, y, h = 260}) => <g transform={`translate(${x},${y})`}>
  <path d={`M -40 0 L -24 ${-h} M 40 0 L 24 ${-h}`} stroke="#7A5030" strokeWidth={10} />{Array.from({length: Math.floor(h / 50)}).map((_, i) => <path key={i} d={`M ${-38 + i * 3} ${-30 - i * 50} L ${38 - i * 3} ${-30 - i * 50}`} stroke="#8A6034" strokeWidth={7} />)}</g>;
// жаршы тұратын ағаш сөре (платформа)
export const Stand: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 200, h = 120}) => <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-h} width={w} height={16} rx={3} fill="#8A6034" stroke="#3A2010" strokeWidth={3} />
  {[-w / 2 + 12, w / 2 - 24].map((dx) => <rect key={dx} x={dx} y={-h + 14} width={12} height={h - 14} fill="#6A4424" stroke="#3A2010" strokeWidth={2} />)}
  <path d={`M ${-w / 2 + 18} -10 L ${w / 2 - 18} ${-h + 20} M ${w / 2 - 18} -10 L ${-w / 2 + 18} ${-h + 20}`} stroke="#6A4424" strokeWidth={6} /></g>;
// мыс шырағдан (түн)
export const Lamp: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame(); const fl = 1 + Math.sin(f * 0.6) * 0.08 + Math.sin(f * 1.3) * 0.05;
  return <g transform={`translate(${x},${y}) scale(${s})`}><circle cx={0} cy={-40} r={110 * fl} fill="#FFB040" opacity={0.14} /><circle cx={0} cy={-40} r={70 * fl} fill="#FFC860" opacity={0.25} />
    <path d="M -40 0 Q -44 -24 0 -26 Q 44 -24 40 0 Z" fill="#B8742A" stroke="#4A2A0A" strokeWidth={3} /><path d="M 40 -10 q 26 -6 30 -22" stroke="#B8742A" strokeWidth={8} fill="none" />
    <path d={`M 70 -34 q -8 ${-18 * fl} 0 ${-34 * fl} q 8 ${16 * fl} 0 ${34 * fl}`} fill="#FFD860" /></g>; };
