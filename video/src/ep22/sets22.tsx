// ep22 сахналары: Ходжент бақтары, Сырдария, бұхар шатыры, алма ағашы, тапталған егін, құлаған ту
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Light20, T20} from '../lib/s2/world';
import type {O3} from '../ep21/sets21';

// алма ағашы: дөңгелек жапырақ, қызыл алмалар, желмен тербеледі
export const AppleTree: React.FC<{x: number; y: number; s?: number; seed?: number; apples?: number}> = ({x, y, s = 1, seed = 1, apples = 1}) => { const f = useCurrentFrame(); const sw = Math.sin(f * 0.05 + seed) * 2;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -14 0 Q -10 -120 -6 -200 L 8 -200 Q 12 -120 16 0 Z" fill="#6A4A2E" stroke="#3A2414" strokeWidth={3} />
    <path d="M 0 -170 Q -50 -220 -80 -240 M 4 -180 Q 50 -230 84 -250" stroke="#5A3A22" strokeWidth={9} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${sw},0,-200)`}>{[[-90, -270, 90], [70, -290, 100], [0, -340, 110], [-40, -230, 80], [90, -220, 70]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={['#4E7A2E', '#5E8A36', '#3E6A26'][(i + seed) % 3]} stroke="#2A4A18" strokeWidth={3} />)}
      {[-60, -40].map((a, i) => <circle key={'h' + i} cx={a} cy={-330 + i * 40} r={40} fill="#7AA448" opacity={0.5} />)}
      {apples > 0 && Array.from({length: 16}).map((_, i) => <g key={'a' + i}><circle cx={(rnd(seed * 31 + i) - 0.5) * 240} cy={-200 - rnd(seed * 17 + i) * 190} r={13} fill={rnd(i + seed) > 0.3 ? '#C82A22' : '#E8B030'} stroke="#5A0E0A" strokeWidth={2} /><circle cx={(rnd(seed * 31 + i) - 0.5) * 240 - 4} cy={-204 - rnd(seed * 17 + i) * 190} r={4} fill="#fff" opacity={0.6} /></g>)}</g></g>; };
export const Apple3d = (X: number, Z: number, seed = 1, sc = 1): O3 => ({X, Z, r: (p) => <AppleTree x={p.x} y={p.y} s={p.k * sc} seed={seed} />});
// бұхар шатыры (ақ-көк жолақ, конус төбе)
export const Tent: React.FC<{x: number; y: number; s?: number; c?: string; flag?: string}> = ({x, y, s = 1, c = '#2A5A8A', flag = '#2A8A5A'}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -220 0 L -200 -200 L 200 -200 L 220 0 Z" fill="#F2ECDC" stroke="#5A4A3A" strokeWidth={4} />
    {[-150, -50, 50, 150].map((a, i) => <path key={i} d={`M ${a - 22} -200 L ${a * 1.08 - 24} 0 L ${a * 1.08 + 24} 0 L ${a + 22} -200 Z`} fill={c} opacity={0.85} />)}
    <path d="M -230 -200 L 0 -380 L 230 -200 Z" fill="#F2ECDC" stroke="#5A4A3A" strokeWidth={4} /><path d="M -230 -200 L 0 -380 L -70 -200 Z" fill={c} opacity={0.6} /><path d="M -230 -210 L 230 -210" stroke="#D9AE4A" strokeWidth={10} />
    <path d="M -50 0 L -40 -150 Q 0 -170 40 -150 L 50 0 Z" fill="#3A2A1E" /><path d="M 0 -380 L 0 -460" stroke="#5A3A1E" strokeWidth={6} /><path d={`M 0 -460 Q 40 ${-450 + Math.sin(f * 0.2) * 6} 80 -444 L 0 -420 Z`} fill={flag} /></g>; };
export const Tent3d = (X: number, Z: number, sc = 1, c?: string): O3 => ({X, Z, r: (p) => <Tent x={p.x} y={p.y} s={p.k * sc} c={c} />});
// тапталған егін: сынған сабақтар (3D жерге)
export const Crop3d = (X: number, Z: number, trampled = 1, W = 700): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}>{Array.from({length: 70}).map((_, i) => { const a = (rnd(i * 3 + X) - 0.5) * W * 2, b = (rnd(i * 7 + Z) - 0.5) * 60; const br = rnd(i) < trampled * 0.8;
  return <path key={i} d={br ? `M ${a} ${b} l ${30 + rnd(i + 2) * 30} -8 l 10 -4` : `M ${a} ${b} l 2 -90 M ${a + 2} ${-90 + b} l -6 -26 m 6 26 l 8 -24`} stroke={br ? '#9A7A3A' : '#C8A848'} strokeWidth={5} fill="none" />; })}</g>});
// құлаған ту (3D): жерде жатыр, жыртылған
export const FallenFlag3d = (X: number, Z: number, c = '#7A1E1E'): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}><path d="M -300 -10 L 260 6" stroke="#4A2E18" strokeWidth={12} /><path d="M 160 4 Q 220 -20 300 0 L 290 40 Q 230 30 170 46 Z" fill={c} stroke={darken(c, 0.4)} strokeWidth={3} /><path d="M 240 0 l 10 30" stroke="#2A1A10" strokeWidth={4} /></g>});
// Ходжент (2D): аспан, Моғолтау, Сырдария, қала қабырғасы мен күмбездер, бақ қатарлары, арық
export const Khojent: React.FC<{id: string; t?: T20; pan?: number; children?: React.ReactNode; near?: boolean}> = ({id, t = 'gold', pan = 0, children, near}) => { const f = useCurrentFrame(); const ink = '#4A3420';
  const L = (par: number, el: React.ReactNode) => <g transform={`translate(${-pan * par},0)`}>{el}</g>;
  return <g><defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6AA8D8" /><stop offset="1" stopColor="#E8E0C8" /></linearGradient>
    <linearGradient id={`${id}rv`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7AAEC8" /><stop offset="1" stopColor="#4A86A4" /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}sk)`} />
    {L(0.15, <path d="M -200 470 L 100 330 L 260 400 L 470 280 L 700 380 L 900 300 L 1150 390 L 1400 270 L 1700 360 L 2200 300 L 2200 520 L -200 520 Z" fill="#9A8A9A" opacity={0.8} />)}
    {L(0.3, <g><path d="M -200 520 L 2200 520 L 2200 600 L -200 600 Z" fill="#B8A878" /><path d="M -200 560 Q 500 540 960 556 Q 1500 572 2200 548 L 2200 600 Q 1500 610 960 596 Q 400 584 -200 600 Z" fill={`url(#${id}rv)`} />
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${(i * 330 + f * 1.2) % 2400 - 200} 576 l 60 -2`} stroke="#E8F4FA" strokeWidth={3} opacity={0.6} />)}</g>)}
    {L(0.45, <g transform="translate(1250,540)">{/* қала қабырғасы, қақпа, күмбездер */}
      <path d="M -520 0 L -520 -110 L 520 -110 L 520 0 Z" fill="#C8A878" stroke={ink} strokeWidth={3} />{Array.from({length: 22}).map((_, i) => <rect key={i} x={-520 + i * 48} y={-130} width={26} height={22} fill="#C8A878" stroke={ink} strokeWidth={2} />)}
      {[-520, -180, 180, 520].map((x, i) => <g key={i}><rect x={x - 40} y={-170} width={80} height={170} fill="#BC9C6C" stroke={ink} strokeWidth={3} /><path d={`M ${x - 46} -170 L ${x + 46} -170`} stroke={ink} strokeWidth={5} /></g>)}
      <path d="M -60 0 L -60 -90 Q 0 -150 60 -90 L 60 0 Z" fill="#5A3A22" stroke={ink} strokeWidth={3} />
      {[[-300, 1], [40, 1.3], [330, 0.9]].map(([x, s], i) => <g key={'d' + i} transform={`translate(${x},-110) scale(${s})`}><rect x={-50} y={-70} width={100} height={70} fill="#D8C49A" stroke={ink} strokeWidth={3} /><path d="M -56 -70 Q -60 -160 0 -170 Q 60 -160 56 -70 Z" fill="#2A8AB8" stroke={ink} strokeWidth={3} /><path d="M 0 -170 l 0 -26" stroke="#D9AE4A" strokeWidth={4} /></g>)}
      <path d="M 220 -110 L 230 -330 L 262 -330 L 272 -110 Z" fill="#D0B080" stroke={ink} strokeWidth={3} /><path d="M 220 -330 L 272 -330 L 266 -350 L 226 -350 Z" fill="#2A8AB8" stroke={ink} strokeWidth={2} /></g>)}
    {L(0.7, <g><rect x={-300} y={640} width={2600} height={500} fill="#8AA048" />{Array.from({length: 12}).map((_, i) => <AppleTree key={i} x={i * 210 - 120} y={690} s={0.55} seed={i + 3} />)}</g>)}
    {L(1.0, <g><path d="M -300 820 Q 600 790 960 800 Q 1400 812 2300 780 L 2300 1100 L -300 1100 Z" fill="#9AAE52" /><path d="M -300 900 Q 700 870 1100 880 Q 1600 890 2300 860" stroke="#5A8EAA" strokeWidth={22} fill="none" /><path d="M -300 900 Q 700 870 1100 880 Q 1600 890 2300 860" stroke="#A8D0E0" strokeWidth={6} fill="none" strokeDasharray="30 50" strokeDashoffset={-f * 3} />
      {!near && Array.from({length: 6}).map((_, i) => <AppleTree key={i} x={i * 420 - 100} y={1040} s={1.05} seed={i + 11} />)}</g>)}
    {children}<Light20 id={id + 'l'} t={t} sun={[1500, 220]} haze={0.15} /></g>; };
