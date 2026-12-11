// «Аяз би 2-іс» орындары: заманауи стиль — жұмсақ градиент, жарық сәулесі, тереңдік (алыс қабат бұлдыр), ою-өрнек
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../util';
import {darken, lighten} from './face';

const Defs: React.FC<{id: string}> = ({id}) => <defs>
  <filter id={`${id}blur2`}><feGaussianBlur stdDeviation={2} /></filter>
  <filter id={`${id}blur5`}><feGaussianBlur stdDeviation={5} /></filter>
  <filter id={`${id}glow`}><feGaussianBlur stdDeviation={18} /></filter>
  <radialGradient id={`${id}vig`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient>
</defs>;
export const Vignette: React.FC<{id?: string; k?: number}> = ({id = 'v', k = 1}) => <g><defs><radialGradient id={`${id}vg`} cx="0.5" cy="0.5" r="0.78"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#12080A" stopOpacity={0.5 * k} /></radialGradient></defs><rect width={1920} height={1080} fill={`url(#${id}vg)`} /></g>;

// ою мотиві (қошқар мүйіз)
export const Oyu: React.FC<{x: number; y: number; s?: number; c: string; r?: number}> = ({x, y, s = 1, c, r = 0}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <path d="M 0 10 C 0 -6 -18 -8 -18 4 C -18 12 -8 12 -8 6 M 0 10 C 0 -6 18 -8 18 4 C 18 12 8 12 8 6 M 0 10 L 0 22" stroke={c} strokeWidth={3.2} fill="none" strokeLinecap="round" /></g>;
const OyuRow: React.FC<{x0: number; x1: number; y: number; s?: number; c: string; step?: number}> = ({x0, x1, y, s = 1, c, step = 44}) => <g>{Array.from({length: Math.floor((x1 - x0) / (step * s))}).map((_, i) => <Oyu key={i} x={x0 + (i + 0.5) * step * s} y={y} s={s} c={c} r={i % 2 ? 180 : 0} />)}</g>;

// ── хан ордасының іші (күндіз): кереге, уық, тұскиіз, кілем, сандықтар, шаңырақ сәулесі
export const Orda13: React.FC<{light?: number; night?: boolean; throne?: boolean; children?: React.ReactNode}> = ({light = 1, night, throne = true, children}) => {
  const f = useCurrentFrame(); const id = 'o13';
  const wallA = night ? '#3A2418' : '#C98A4E', wallB = night ? '#1E120C' : '#7A4424';
  return <g>
    <Defs id={id} />
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wallB} /><stop offset="0.6" stopColor={wallA} /><stop offset="1" stopColor={darken(wallA, 0.2)} /></linearGradient>
      <pattern id={`${id}ker`} width={46} height={46} patternUnits="userSpaceOnUse"><path d="M 0 0 L 46 46 M 46 0 L 0 46" stroke={night ? '#140A06' : '#5A2E16'} strokeWidth={4} /><circle cx={23} cy={23} r={3.5} fill={night ? '#2A1A10' : '#E8C080'} /></pattern>
      <linearGradient id={`${id}beam`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity={0.55 * light} /><stop offset="1" stopColor="#FFF4D0" stopOpacity={0} /></linearGradient>
      <linearGradient id={`${id}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A3A20" /><stop offset="1" stopColor="#3A1E10" /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}w)`} />
    {/* уықтар шаңыраққа */}
    {Array.from({length: 23}).map((_, i) => { const x = -200 + i * 105; return <path key={i} d={`M ${x} 520 L ${960 + (x - 960) * 0.18} -120`} stroke={night ? '#4A1A14' : '#B4382A'} strokeWidth={14} opacity={0.95} />; })}
    {Array.from({length: 23}).map((_, i) => { const x = -200 + i * 105; return <path key={'h' + i} d={`M ${x + 4} 520 L ${960 + (x - 960) * 0.18 + 3} -120`} stroke="#FFFFFF" strokeWidth={3} opacity={0.12} />; })}
    {/* кереге */}
    <rect x={0} y={440} width={1920} height={330} fill={`url(#${id}ker)`} opacity={0.85} />
    <rect x={0} y={430} width={1920} height={18} fill={night ? '#3A1A12' : '#9A2A20'} /><OyuRow x0={0} x1={1920} y={430} s={0.6} c="#F2C86A" step={40} />
    {/* тұскиіздер */}
    {[[110, '#9A1E2A', '#F2C86A'], [1520, '#1E5A6A', '#F6D890']].map(([x, c, o], i) => <g key={i} transform={`translate(${x},470)`}>
      <rect width={300} height={260} rx={10} fill={c as string} stroke={darken(c as string, 0.5)} strokeWidth={4} /><rect x={14} y={14} width={272} height={232} rx={6} fill="none" stroke={o as string} strokeWidth={4} strokeDasharray="14 6" />
      <Oyu x={150} y={110} s={2.4} c={o as string} /><Oyu x={150} y={160} s={1.6} c={o as string} r={180} />{[60, 240].map((xx) => <Oyu key={xx} x={xx} y={130} s={1.1} c={o as string} />)}
      {Array.from({length: 14}).map((_, k) => <path key={k} d={`M ${10 + k * 20} 260 l 0 22`} stroke={o as string} strokeWidth={3} />)}</g>)}
    {/* төр: жүк (сандық + көрпелер) */}
    <g transform="translate(960,560)">
      {[[-240, '#7A3A1E'], [0, '#6A2E16'], [240, '#7A3A1E']].map(([dx, c], i) => <g key={i} transform={`translate(${dx},0)`}><rect x={-110} y={60} width={220} height={150} rx={8} fill={c as string} stroke="#2A140A" strokeWidth={4} />
        <rect x={-100} y={70} width={200} height={130} rx={6} fill="none" stroke="#E2B860" strokeWidth={3} /><Oyu x={0} y={120} s={1.6} c="#E2B860" /><circle cx={0} cy={170} r={9} fill="#D8DCE2" stroke="#2A140A" strokeWidth={2} /></g>)}
      {['#C83A3A', '#2E7A9A', '#E8B040', '#7A3A8A', '#3A8A5A'].map((c, i) => <rect key={i} x={-330 + i * 4} y={40 - i * 26} width={660 - i * 8} height={24} rx={12} fill={c} stroke={darken(c, 0.5)} strokeWidth={3} />)}
    </g>
    {/* еден және кілем (перспектива) */}
    <path d="M 0 770 L 1920 770 L 1920 1080 L 0 1080 Z" fill={`url(#${id}fl)`} />
    <path d="M 260 790 L 1660 790 L 2040 1080 L -120 1080 Z" fill={night ? '#4A1414' : '#A8202A'} stroke="#3A0A0A" strokeWidth={4} />
    <path d="M 310 808 L 1610 808 L 1950 1080 L -30 1080 Z" fill="none" stroke="#F0C060" strokeWidth={6} />
    <path d="M 360 826 L 1560 826 L 1860 1080 L 60 1080 Z" fill="none" stroke="#1E5A6A" strokeWidth={10} />
    <ellipse cx={960} cy={950} rx={330} ry={70} fill="#1E5A6A" stroke="#F0C060" strokeWidth={5} /><Oyu x={960} y={940} s={2.2} c="#F0C060" />
    {throne && <g transform="translate(960,770)"><path d="M -150 0 L -140 -70 L 140 -70 L 150 0 Z" fill="#5A2A14" stroke="#2A140A" strokeWidth={4} /><rect x={-160} y={-96} width={320} height={34} rx={16} fill="#C8323A" stroke="#5A1010" strokeWidth={3} />
      <path d="M -130 -96 Q -140 -240 0 -260 Q 140 -240 130 -96 Z" fill="#7A3A1E" stroke="#2A140A" strokeWidth={4} /><path d="M -110 -110 Q -116 -226 0 -240 Q 116 -226 110 -110 Z" fill="#B8323A" /><Oyu x={0} y={-180} s={2} c="#F0C060" /></g>}
    {/* шаңырақ сәулесі + шаң */}
    {!night && <g><path d={`M 760 -20 L 1060 -20 L ${1300} 1080 L ${780} 1080 Z`} fill={`url(#${id}beam)`} />
      {Array.from({length: 40}).map((_, i) => { const x = 820 + rnd(i) * 360 + Math.sin(f * 0.02 + i) * 14 + (rnd(i + 3) * 200) * ((rnd(i + 9) * 900) / 1080); const y = (rnd(i + 7) * 1080 + f * (0.3 + rnd(i + 2) * 0.4)) % 1080; return <circle key={i} cx={x + y * 0.22} cy={y} r={1.2 + rnd(i + 5) * 2} fill="#FFF6DA" opacity={0.25 + rnd(i + 1) * 0.4} />; })}</g>}
    {night && <g><ellipse cx={1500} cy={700} rx={400} ry={300} fill="#FFB040" opacity={0.12} filter={`url(#${id}glow)`} /></g>}
    {children}
    <Vignette id={id} k={night ? 1.6 : 1} />
  </g>;
};

// ── базар (күндіз): көк күмбезді қала, шатырлар, кілем, қауын, дәмдеуіш, мыс ыдыс
export const Bazaar13: React.FC<{children?: React.ReactNode; well?: boolean; side?: 'left' | 'right'}> = ({children, well}) => {
  const f = useCurrentFrame(); const id = 'bz13';
  const stall = (x: number, y: number, s: number, c1: string, c2: string, goods: number, k: number) => <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-230} width={10} height={230} fill="#6A4424" /><rect x={140} y={-230} width={10} height={230} fill="#6A4424" />
    <path d="M -180 -230 L 180 -230 L 200 -170 L -200 -170 Z" fill={c1} stroke={darken(c1, 0.5)} strokeWidth={3} />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-180 + i * 45} -230 L ${-158 + i * 45} -230 L ${-152 + i * 50} -170 L ${-176 + i * 50} -170 Z`} fill={c2} opacity={i % 2 ? 1 : 0} />)}
    {Array.from({length: 9}).map((_, i) => <path key={'s' + i} d={`M ${-200 + i * 50} -170 q 25 22 50 0`} fill={c1} stroke={darken(c1, 0.5)} strokeWidth={2} />)}
    <rect x={-170} y={-60} width={340} height={60} rx={6} fill="#8A5A30" stroke="#3A2010" strokeWidth={3} />
    {goods === 0 && [-110, -40, 30, 100].map((gx, i) => <g key={i}><ellipse cx={gx} cy={-76} rx={34} ry={24} fill={['#E8C040', '#9AC040', '#E8C040', '#C8D050'][i]} stroke="#5A4A10" strokeWidth={2.5} /><path d={`M ${gx - 26} -80 q 26 -10 52 0`} stroke="#7A8A20" strokeWidth={2} fill="none" /></g>)}
    {goods === 1 && [-120, -60, 0, 60, 120].map((gx, i) => <g key={i}><path d={`M ${gx - 26} -60 Q ${gx - 30} -100 ${gx} -112 Q ${gx + 30} -100 ${gx + 26} -60 Z`} fill={['#D84A20', '#E8B020', '#8A4A20', '#C83020', '#E8D060'][i]} stroke="#3A2010" strokeWidth={2} /><path d={`M ${gx - 28} -64 l 56 0`} stroke="#F2E6CC" strokeWidth={5} /></g>)}
    {goods === 2 && [-110, -30, 50, 120].map((gx, i) => <g key={i}><path d={`M ${gx - 30} -60 Q ${gx - 34} -110 ${gx} -112 Q ${gx + 34} -110 ${gx + 30} -60 Z`} fill="#C8783A" stroke="#5A2A10" strokeWidth={3} /><ellipse cx={gx - 8} cy={-94} rx={8} ry={14} fill="#FFE0A0" opacity={0.6} /></g>)}
    {goods === 3 && [0, 1, 2].map((i) => <g key={i}><rect x={-160 + i * 110} y={-210} width={90} height={150} fill={['#B8202A', '#1E5A8A', '#D89A20'][i]} stroke="#3A1010" strokeWidth={3} /><Oyu x={-115 + i * 110} y={-150} s={1.3} c="#F6E0A0" /><rect x={-152 + i * 110} y={-202} width={74} height={134} fill="none" stroke="#F6E0A0" strokeWidth={2} strokeDasharray="8 4" /></g>)}
  </g>;
  return <g>
    <Defs id={id} />
    <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FB3D9" /><stop offset="0.6" stopColor="#A8DCE8" /><stop offset="1" stopColor="#F4E2B8" /></linearGradient>
      <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2C088" /><stop offset="1" stopColor="#C89858" /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}sky)`} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((300 + i * 700 + f * 0.25) % 2300) - 200} cy={120 + i * 50} rx={160} ry={34} fill="#FFFFFF" opacity={0.7} />)}
    {/* алыс қала: қабырға, көк күмбез */}
    <g filter={`url(#${id}blur2)`} opacity={0.9}>
      <path d="M 0 520 L 0 430 L 160 430 L 160 400 L 300 400 L 300 440 L 520 440 L 520 380 L 700 380 L 700 450 L 1250 450 L 1250 390 L 1420 390 L 1420 430 L 1920 430 L 1920 520 Z" fill="#D8B888" />
      {[[620, 380, 70], [1335, 390, 56]].map(([x, y, r], i) => <g key={i}><rect x={x - r * 0.9} y={y - 10} width={r * 1.8} height={20} fill="#D0AE7E" /><path d={`M ${x - r} ${y} Q ${x - r} ${y - r * 1.5} ${x} ${y - r * 1.7} Q ${x + r} ${y - r * 1.5} ${x + r} ${y} Z`} fill="#2E8AB8" /><path d={`M ${x - r * 0.6} ${y - r * 0.4} Q ${x - r * 0.4} ${y - r * 1.3} ${x} ${y - r * 1.6}`} stroke="#8AD0F0" strokeWidth={5} fill="none" /></g>)}
      {[200, 900, 1700].map((x, i) => <g key={i}><rect x={x} y={380 - i * 10} width={30} height={80} fill="#C8A270" /><path d={`M ${x - 6} ${380 - i * 10} l 21 -26 l 21 26 Z`} fill="#2E8AB8" /></g>)}
    </g>
    <rect x={0} y={500} width={1920} height={580} fill={`url(#${id}gr)`} />
    {/* алыс шатырлар (бұлдыр) */}
    <g filter={`url(#${id}blur2)`} opacity={0.85}>{stall(200, 600, 0.55, '#2E8A8A', '#F2E6CC', 0, 1)}{stall(560, 590, 0.5, '#D8582A', '#F6E2C0', 1, 2)}{stall(1380, 595, 0.52, '#7A3A8A', '#F2D8A0', 2, 3)}{stall(1740, 600, 0.55, '#C8323A', '#F6E6CC', 3, 4)}</g>
    {/* жақын шатырлар */}
    {stall(240, 800, 1.0, '#C8323A', '#F6E6CC', 0, 5)}{stall(1690, 800, 1.0, '#2E8A8A', '#F2E6CC', 2, 6)}
    {/* жол, тастар */}
    {Array.from({length: 30}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1920} cy={820 + rnd(i + 4) * 250} rx={8 + rnd(i + 2) * 14} ry={4 + rnd(i + 3) * 5} fill="#B88A50" opacity={0.6} />)}
    {well && <Well13 x={1560} y={900} s={1} />}
    {children}
    <Vignette id={id} k={0.7} />
  </g>;
};

// ── құдық: тас ернеу, ағаш шығыр, арқан, шелек
export const Well13: React.FC<{x: number; y: number; s?: number; bucket?: number; purse?: boolean}> = ({x, y, s = 1, bucket = 0, purse}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-120} y={-300} width={14} height={300} fill="#6A4424" stroke="#2A1408" strokeWidth={3} /><rect x={106} y={-300} width={14} height={300} fill="#6A4424" stroke="#2A1408" strokeWidth={3} />
  <rect x={-130} y={-300} width={260} height={16} rx={6} fill="#7A5030" stroke="#2A1408" strokeWidth={3} />
  <circle cx={0} cy={-280} r={22} fill="#8A5A34" stroke="#2A1408" strokeWidth={3} /><path d="M 0 -280 l 34 30" stroke="#2A1408" strokeWidth={5} />
  <path d={`M 0 -262 L 0 ${-150 - bucket * 100}`} stroke="#B89868" strokeWidth={3} />
  {bucket > 0.6 && <g transform={`translate(0,${-150 - bucket * 100})`}><path d="M -24 0 L 24 0 L 20 44 L -20 44 Z" fill="#8A5A30" stroke="#2A1408" strokeWidth={3} /><path d="M -24 0 Q 0 -20 24 0" stroke="#2A1408" strokeWidth={2.5} fill="none" /><path d="M -23 10 L 23 10 M -21 34 L 21 34" stroke="#5A3A1E" strokeWidth={2} /></g>}
  <path d="M -150 -110 L 150 -110 L 140 0 L -140 0 Z" fill="#A89A88" stroke="#3A342C" strokeWidth={4} />
  {Array.from({length: 12}).map((_, i) => <rect key={i} x={-148 + (i % 4) * 74 + (Math.floor(i / 4) % 2) * 37} y={-108 + Math.floor(i / 4) * 36} width={70} height={34} rx={6} fill={['#B8AA96', '#9E9080', '#C2B4A0'][i % 3]} stroke="#5A5248" strokeWidth={2} />)}
  <ellipse cx={0} cy={-110} rx={150} ry={22} fill="#8A7E6E" stroke="#3A342C" strokeWidth={4} /><ellipse cx={0} cy={-110} rx={120} ry={14} fill="#1A1612" />
  {purse && <g transform="translate(90,-122)"><path d="M -18 0 Q -24 -26 0 -30 Q 24 -26 18 0 Z" fill="#8A5A2E" stroke="#3A2010" strokeWidth={2.5} /><path d="M -10 -24 Q 0 -34 10 -24" stroke="#3A2010" strokeWidth={3} fill="none" /></g>}
</g>;
