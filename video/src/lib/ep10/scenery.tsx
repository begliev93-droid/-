// ep10 «Жаңа жылдың жоғалған шыршасы»: қысқы қала, тау, шыршалар
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../theme';
import {useMouth} from '../ctx';
import {Sky, SkyK} from '../cr7/scenery';
import {Snow} from '../fx';

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const BALL = ['#EF476F', '#FFD23F', '#7FC8F8', '#F78C2B', '#B57FE0', '#FFFFFF'];
const GR = ['#1F6B45', '#25804F', '#2E9459'];

// ── Шырша: деко (шарлар, шамдар, жұлдыз), жүру (тамыр-аяқтар), бет (Кәрі Шырша)
export type SpruceP = {x: number; y: number; s?: number; deco?: boolean; lights?: boolean; star?: boolean; walk?: boolean; snow?: boolean; sway?: number; tilt?: number; dark?: boolean; color?: string; id?: number; sad?: boolean; face?: boolean};
export const Spruce: React.FC<SpruceP> = ({x, y, s = 1, deco, lights, star, walk, snow = true, sway = 1, tilt = 0, dark, color, id = 0, sad, face}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f * 0.05 + id) * 2 * sway + (walk ? Math.sin(f * 0.3 + id) * 4 : 0);
  const bob = walk ? -Math.abs(Math.sin(f * 0.3 + id)) * 14 : 0;
  const tiers = [[0, 150, 110], [-90, 120, 100], [-170, 90, 90], [-240, 60, 80]];
  const g = dark ? ['#173F2C', '#1B4A33', '#205638'] : color ? [color, color, color] : GR;
  return <g transform={`translate(${x},${y + bob}) scale(${s}) rotate(${sw + tilt},0,0)`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="rgba(20,30,60,0.18)" />
    {walk ? [-1, 0, 1].map((k) => { const ph = Math.sin(f * 0.3 + id + k * 2); return <path key={k} d={`M ${k * 22} -40 Q ${k * 40 + ph * 18} -10 ${k * 46 + ph * 30} 4`} stroke="#6A4A2A" strokeWidth={14} fill="none" strokeLinecap="round" />; })
      : <rect x={-16} y={-50} width={32} height={52} fill="#7A5232" stroke={OUT} strokeWidth={6} />}
    {walk && <rect x={-16} y={-60} width={32} height={30} fill="#7A5232" stroke={OUT} strokeWidth={6} />}
    {tiers.map(([dy, w, h], i) => <g key={i}>
      <path d={`M 0 ${dy - 60 - h} L ${w} ${dy - 60} Q 0 ${dy - 40} ${-w} ${dy - 60} Z`} fill={g[i % 3]} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {snow && <path d={`M ${-w * 0.55} ${dy - 60 - h * 0.45} Q 0 ${dy - 60 - h * 0.25} ${w * 0.55} ${dy - 60 - h * 0.45} L ${w * 0.3} ${dy - 60 - h * 0.7} Q 0 ${dy - 60 - h * 0.6} ${-w * 0.3} ${dy - 60 - h * 0.7} Z`} fill="#FFFFFF" opacity={0.85} />}
    </g>)}
    {deco && [[-80, -80], [70, -90], [-30, -150], [50, -190], [-60, -230], [20, -270], [-10, -110], [90, -130], [-90, -170]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13} fill={BALL[(i + id) % BALL.length]} stroke={OUT} strokeWidth={4} />)}
    {lights && Array.from({length: 18}).map((_, i) => { const t = i / 17; const yy = -70 - t * 250; const xx = Math.sin(i * 1.7) * (130 - t * 100); const on = (Math.floor(f / 8) + i) % 3 !== 0;
      return <circle key={i} cx={xx} cy={yy} r={7} fill={on ? ['#FFF3A0', '#FF8FA3', '#9FE8FF'][i % 3] : '#5A5A5A'} opacity={on ? 1 : 0.6} />; })}
    {lights && Array.from({length: 18}).map((_, i) => { const t = i / 17; const on = (Math.floor(f / 8) + i) % 3 !== 0; return on ? <circle key={'g' + i} cx={Math.sin(i * 1.7) * (130 - t * 100)} cy={-70 - t * 250} r={16} fill="#FFF3A0" opacity={0.25} /> : null; })}
    {star && <g transform="translate(0,-358)"><circle r={40} fill="#FFF3A0" opacity={0.35 + Math.sin(f * 0.2) * 0.1} /><path d="M 0 -34 L 10 -10 L 34 -10 L 15 6 L 22 30 L 0 16 L -22 30 L -15 6 L -34 -10 L -10 -10 Z" fill="#FFD23F" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /></g>}
    {face && <g transform="translate(0,-150)">{[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 30} cy={0} rx={13} ry={16} fill="#FFFFFF" stroke={OUT} strokeWidth={4} /><circle cx={sd * 30 + 3} cy={3} r={7} fill={OUT} /></g>)}
      <path d={sad ? 'M -14 34 Q 0 24 14 34' : 'M -14 28 Q 0 40 14 28'} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
  </g>;
};

// Кәрі Шырша — алып, беті қабықта, сөйлегенде ауызы ашылады
export const KariShyrsha: React.FC<{x: number; y: number; s?: number; talk?: boolean; eyes?: number; laugh?: boolean; glow?: boolean}> = ({x, y, s = 1, talk, eyes = 1, laugh, glow}) => {
  const f = useCurrentFrame(); const m = useMouth(); const o = talk ? Math.min(1, m * 1.6) : laugh ? 0.4 + Math.abs(Math.sin(f * 0.35)) * 0.5 : 0;
  const sw = Math.sin(f * 0.03) * 0.8;
  const tiers = [[0, 520, 300], [-240, 440, 280], [-470, 350, 260], [-680, 250, 230], [-860, 150, 200]];
  const blink = (f % 140) < 5;
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${sw},0,0)`}>
    {glow && <circle cx={0} cy={-700} r={700} fill="#E6FFF0" opacity={0.12} />}
    <path d="M -120 0 Q -100 -200 -90 -300 L 90 -300 Q 100 -200 120 0 Q 160 20 200 10 L -200 10 Q -160 20 -120 0 Z" fill="#6A4628" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    {tiers.map(([dy, w, h], i) => <g key={i}><path d={`M 0 ${dy - 220 - h} L ${w} ${dy - 220} Q 0 ${dy - 170} ${-w} ${dy - 220} Z`} fill={['#174A33', '#1B5A3C', '#1F6B45', '#25804F', '#2E9459'][i]} stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M ${-w * 0.6} ${dy - 220 - h * 0.4} Q 0 ${dy - 220 - h * 0.15} ${w * 0.6} ${dy - 220 - h * 0.4} L ${w * 0.35} ${dy - 220 - h * 0.72} Q 0 ${dy - 220 - h * 0.6} ${-w * 0.35} ${dy - 220 - h * 0.72} Z`} fill="#FFFFFF" opacity={0.9} /></g>)}
    {/* бет — діңнің жоғарғы жағында, бұтақтардың астынан шығып тұр */}
    <g transform="translate(0,-200) scale(1.5)">
      <rect x={-110} y={-80} width={220} height={150} rx={40} fill="#7A5232" stroke={OUT} strokeWidth={7} />
      {[-1, 1].map((sd) => <g key={sd}>{blink || eyes < 0.2 ? <path d={`M ${sd * 48 - 22} -10 q 22 12 44 0`} stroke={OUT} strokeWidth={6} fill="none" /> : <g><ellipse cx={sd * 48} cy={-10} rx={24} ry={24 * eyes} fill="#FFF8E0" stroke={OUT} strokeWidth={5} /><circle cx={sd * 48} cy={-6} r={11 * eyes} fill={OUT} /><circle cx={sd * 48 + 4} cy={-11} r={4} fill="#FFFFFF" /></g>}
        <path d={`M ${sd * 48 - 30} -46 Q ${sd * 48} -58 ${sd * 48 + 30} -46`} stroke="#3A2414" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      {o > 0.06 ? <ellipse cx={0} cy={38} rx={34} ry={8 + o * 24} fill="#2A140A" stroke={OUT} strokeWidth={5} /> : <path d="M -30 36 Q 0 50 30 36" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />}
      <path d="M -90 60 q 10 -20 20 0 M 60 -70 q 10 16 22 2" stroke="#4A2E18" strokeWidth={5} fill="none" />
    </g>
  </g>;
};

// ── Қала
export const City: React.FC<{k?: SkyK; snow?: boolean; children?: React.ReactNode; horizon?: number; lamps?: boolean; trail?: number}> = ({k = 'night', snow = true, children, horizon = 760, lamps = true, trail = 0}) => {
  const f = useCurrentFrame(); const night = k === 'night' || k === 'dusk';
  const B = ['#5A6EA8', '#7A5AA8', '#4A8AA8', '#A85A7A', '#5A8A6A', '#8A7A5A', '#6A6AA8'];
  return <g>
    <Sky k={k} stars={night} />
    <path d={`M 0 ${horizon - 260} L 220 ${horizon - 420} L 420 ${horizon - 300} L 700 ${horizon - 480} L 980 ${horizon - 320} L 1260 ${horizon - 500} L 1560 ${horizon - 330} L 1920 ${horizon - 460} L 1920 ${horizon} L 0 ${horizon} Z`} fill={night ? '#3A4A78' : '#9FB7D8'} stroke={OUT} strokeWidth={5} />
    {[220, 700, 1260, 1920].map((px, i) => <path key={i} d={`M ${px - 70} ${horizon - [420, 480, 500, 460][i] + 60} L ${px} ${horizon - [420, 480, 500, 460][i]} L ${px + 70} ${horizon - [420, 480, 500, 460][i] + 60} Z`} fill="#FFFFFF" />)}
    {Array.from({length: 12}).map((_, i) => { const w = 130 + rnd(i) * 60; const h = 220 + rnd(i + 5) * 260; const bx = i * 165 - 20;
      return <g key={i}><rect x={bx} y={horizon - h} width={w} height={h + 10} fill={B[i % B.length]} stroke={OUT} strokeWidth={5} />
        <rect x={bx - 4} y={horizon - h - 12} width={w + 8} height={16} rx={6} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
        {Array.from({length: Math.floor(h / 60)}).map((_, r) => [0, 1, 2].map((c) => { const lit = night ? rnd(i * 31 + r * 7 + c) > 0.35 : false; return <rect key={r + '_' + c} x={bx + 18 + c * (w - 36) / 3} y={horizon - h + 26 + r * 60} width={(w - 60) / 3} height={32} fill={lit ? '#FFE9A0' : night ? '#2A3358' : '#CFE6F8'} stroke={OUT} strokeWidth={3} />; }))}</g>; })}
    <rect x={0} y={horizon} width={1920} height={1080 - horizon} fill="#EEF4FB" />
    <path d={`M 0 ${horizon + 6} Q 480 ${horizon - 10} 960 ${horizon + 6} T 1920 ${horizon + 6}`} stroke="#C9D8EA" strokeWidth={10} fill="none" />
    <rect x={0} y={horizon + 120} width={1920} height={110} fill="#C9D4E2" /><rect x={0} y={horizon + 120} width={1920} height={8} fill="#B0BED0" />
    {lamps && [240, 900, 1560].map((lx, i) => <g key={i}><rect x={lx - 7} y={horizon - 210} width={14} height={240} fill="#3A3F5A" stroke={OUT} strokeWidth={4} /><path d={`M ${lx - 30} ${horizon - 210} L ${lx + 30} ${horizon - 210} L ${lx + 18} ${horizon - 240} L ${lx - 18} ${horizon - 240} Z`} fill="#3A3F5A" stroke={OUT} strokeWidth={4} />{night && <path d={`M ${lx - 24} ${horizon - 205} L ${lx + 24} ${horizon - 205} L ${lx + 130} ${horizon + 40} L ${lx - 130} ${horizon + 40} Z`} fill="#FFF3B0" opacity={0.18} />}</g>)}
    {trail > 0 && <Trail y={horizon + 60} k={trail} />}
    {children}
    {snow && <Snow n={110} wind={2} />}
  </g>;
};

// тамыр сызған іздер (тауға қарай)
export const Trail: React.FC<{y: number; k?: number; x0?: number; x1?: number; n?: number}> = ({y, k = 1, x0 = -40, x1 = 1960, n = 5}) => <g>{Array.from({length: n}).map((_, i) => { const yy = y + i * 34; const L = x0 + (x1 - x0) * k; const pts = Array.from({length: 30}).map((__, j) => { const xx = x0 + (L - x0) * j / 29; return `${xx},${yy + Math.sin(j * 0.9 + i) * 9}`; }).join(' ');
  return <polyline key={i} points={pts} stroke="#9AAEC6" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  {Array.from({length: 26}).map((_, i) => rnd(i) * (x1 - x0) + x0 < x0 + (x1 - x0) * k && <path key={'n' + i} d={`M ${x0 + rnd(i) * (x1 - x0)} ${y + rnd(i + 9) * 150} l 14 -6`} stroke="#1F6B45" strokeWidth={4} strokeLinecap="round" />)}</g>;

// ине жапырақтар — жерде шашылған
export const Needles: React.FC<{x: number; y: number; w?: number; n?: number}> = ({x, y, w = 400, n = 24}) => <g>{Array.from({length: n}).map((_, i) => { const xx = x + (i / n) * w + rnd(i) * 30; const yy = y + Math.sin(i * 0.8) * 10 + rnd(i + 3) * 16; return <path key={i} d={`M ${xx} ${yy} l ${10 + rnd(i) * 8} ${-4 + rnd(i + 1) * 8}`} stroke="#1F6B45" strokeWidth={5} strokeLinecap="round" />; })}</g>;

// Алаң (алып шырша немесе бос орын)
export const Square: React.FC<{k?: SkyK; tree?: boolean; lit?: boolean; children?: React.ReactNode; crowd?: boolean; fence?: boolean}> = ({k = 'night', tree = true, lit = true, children, crowd, fence = true}) => <City k={k} horizon={720} lamps>
  <ellipse cx={960} cy={790} rx={330} ry={40} fill="#D4DEEA" stroke={OUT} strokeWidth={5} />
  {fence && Array.from({length: 13}).map((_, i) => <rect key={i} x={660 + i * 50} y={746} width={10} height={44} fill="#3A3F5A" />)}
  {tree ? <Spruce x={960} y={790} s={1.95} deco lights={lit} star={lit} id={3} sway={0.3} /> : <g><rect x={920} y={760} width={80} height={36} fill="#7A5232" stroke={OUT} strokeWidth={5} /><Needles x={760} y={800} w={400} /></g>}
  {crowd && Array.from({length: 24}).map((_, i) => <g key={i} transform={`translate(${80 + i * 80 + (i % 2) * 20},${900 + (i % 3) * 30})`}><circle cy={-60} r={22} fill={['#E9B48A', '#C98E64', '#8A5A3A'][i % 3]} stroke={OUT} strokeWidth={4} /><rect x={-26} y={-40} width={52} height={60} rx={18} fill={BALL[i % BALL.length]} stroke={OUT} strokeWidth={4} /><path d="M -22 -76 Q 0 -100 22 -76 Z" fill={['#D7262E', '#1E3A8A', '#2E9459'][i % 3]} stroke={OUT} strokeWidth={4} /></g>)}
  {children}
</City>;

// ── Үй ішіндегі заттар
export const TreeCorner: React.FC<{x: number; y: number; s?: number; tree?: boolean; lit?: boolean; star?: boolean}> = ({x, y, s = 1, tree = true, lit = true, star = true}) => <g>
  {tree ? <Spruce x={x} y={y} s={s} deco lights={lit} star={star} snow={false} sway={0.2} id={7} /> : <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -60 0 L 60 0 L 50 -70 L -50 -70 Z" fill="#B5121B" stroke={OUT} strokeWidth={6} /><rect x={-56} y={-80} width={112} height={16} fill="#8A0E16" stroke={OUT} strokeWidth={5} />
    {[[-160, -8], [130, -6], [-90, 4], [200, 2], [40, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={BALL[i]} stroke={OUT} strokeWidth={4} />)}
    <path d="M -240 12 Q -100 -10 40 14 T 260 6" stroke="#F2C14E" strokeWidth={6} fill="none" />
    <Needles x={-120} y={-4} w={240} n={10} /></g>}
</g>;
export const Sofa: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#7A5AA8'}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-230} y={-170} width={460} height={110} rx={30} fill={color} stroke={OUT} strokeWidth={6} /><rect x={-260} y={-90} width={520} height={90} rx={24} fill={color} stroke={OUT} strokeWidth={6} /><rect x={-200} y={-100} width={190} height={36} rx={14} fill="#FFFFFF" opacity={0.25} /><rect x={10} y={-100} width={190} height={36} rx={14} fill="#FFFFFF" opacity={0.25} /></g>;
export const TV: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; label?: string}> = ({x, y, s = 1, children, label}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-250} y={-160} width={500} height={300} rx={16} fill="#1E1B3A" stroke={OUT} strokeWidth={8} />
  <svg x={-232} y={-142} width={464} height={264} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">{children}</svg>
  {label && <g><rect x={-232} y={80} width={464} height={42} fill="#D7262E" /><text x={-216} y={110} fontFamily="Rubik" fontWeight={900} fontSize={26} fill="#FFFFFF">{label}</text></g>}
  <rect x={-30} y={140} width={60} height={30} fill="#3A3F5A" stroke={OUT} strokeWidth={5} /></g>;
export const Clock: React.FC<{x: number; y: number; s?: number; h: number; m: number}> = ({x, y, s = 1, h, m}) => <g transform={`translate(${x},${y}) scale(${s})`}><circle r={80} fill="#FFFFFF" stroke={OUT} strokeWidth={8} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 62} y1={-Math.cos(i * Math.PI / 6) * 62} x2={Math.sin(i * Math.PI / 6) * 70} y2={-Math.cos(i * Math.PI / 6) * 70} stroke={OUT} strokeWidth={5} />)}
  <line x1={0} y1={0} x2={Math.sin(((h % 12) + m / 60) * Math.PI / 6) * 38} y2={-Math.cos(((h % 12) + m / 60) * Math.PI / 6) * 38} stroke={OUT} strokeWidth={9} strokeLinecap="round" /><line x1={0} y1={0} x2={Math.sin(m * Math.PI / 30) * 58} y2={-Math.cos(m * Math.PI / 30) * 58} stroke="#D7262E" strokeWidth={6} strokeLinecap="round" /><circle r={8} fill={OUT} /></g>;
export const Table: React.FC<{x: number; y: number; s?: number; food?: boolean}> = ({x, y, s = 1, food = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-420} y={-30} width={840} height={40} rx={10} fill="#C98A4A" stroke={OUT} strokeWidth={6} /><rect x={-380} y={10} width={24} height={90} fill="#9A6A3A" stroke={OUT} strokeWidth={5} /><rect x={356} y={10} width={24} height={90} fill="#9A6A3A" stroke={OUT} strokeWidth={5} />
  <path d="M -430 -30 L 430 -30 L 410 40 L -410 40 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} opacity={0.9} />
  {food && <g>{[-280, 0, 260].map((px, i) => <g key={i}><ellipse cx={px} cy={-36} rx={90} ry={22} fill="#F2F2F2" stroke={OUT} strokeWidth={5} />
    {i === 0 && [0, 1, 2, 3, 4, 5].map((j) => <ellipse key={j} cx={px - 50 + j * 20} cy={-50 - (j % 2) * 10} rx={16} ry={12} fill="#D9A25A" stroke={OUT} strokeWidth={3} />)}
    {i === 1 && [0, 1, 2, 3].map((j) => <g key={j}><circle cx={px - 45 + j * 30} cy={-48} r={15} fill="#8A2A2A" stroke={OUT} strokeWidth={3} /><circle cx={px - 45 + j * 30} cy={-48} r={7} fill="#F2E6C8" /></g>)}
    {i === 2 && <g>{[0, 1, 2].map((j) => <circle key={j} cx={px - 30 + j * 30} cy={-52} r={18} fill={['#F78C2B', '#EF476F', '#83D483'][j]} stroke={OUT} strokeWidth={3} />)}</g>}</g>)}
    {[-140, 130].map((px, i) => <g key={'c' + i}><path d={`M ${px - 22} -60 L ${px + 22} -60 L ${px + 16} -30 L ${px - 16} -30 Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={4} /><path d={`M ${px + 22} -54 q 14 4 0 16`} stroke={OUT} strokeWidth={4} fill="none" /></g>)}</g>}
</g>;
export const Gifts: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 6}) => <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({length: n}).map((_, i) => { const w = 60 + rnd(i) * 40, h = 50 + rnd(i + 2) * 40; const px = (i % 3) * 80 - 100, py = -Math.floor(i / 3) * 60; const c = BALL[i % BALL.length];
  return <g key={i}><rect x={px} y={py - h} width={w} height={h} rx={4} fill={c} stroke={OUT} strokeWidth={5} /><rect x={px + w / 2 - 6} y={py - h} width={12} height={h} fill="#FFFFFF" opacity={0.85} /><path d={`M ${px + w / 2} ${py - h} q -16 -18 -24 -2 q 12 6 24 2 q 16 -18 24 -2 q -12 6 -24 2`} fill="#FFD23F" stroke={OUT} strokeWidth={3} /></g>; })}</g>;

// ── Базар: Жанаттың пластик шыршалары
export const Market: React.FC<{price?: string; children?: React.ReactNode; k?: SkyK; queue?: boolean}> = ({price = '×3', children, k = 'day', queue = true}) => <City k={k} horizon={700} lamps={false}>
  <g transform="translate(1180,860)">
    <rect x={-420} y={-330} width={840} height={330} fill="#F7F3E8" stroke={OUT} strokeWidth={7} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${-440 + i * 126} -330 L ${-440 + (i + 1) * 126} -330 L ${-440 + (i + 1) * 126} -280 Q ${-440 + i * 126 + 63} -250 ${-440 + i * 126} -280 Z`} fill={i % 2 ? '#FFFFFF' : '#D7262E'} stroke={OUT} strokeWidth={5} />)}
    {[-300, -150, 0, 150, 300].map((px, i) => <Spruce key={i} x={px} y={-10} s={0.62} color={['#3BD16F', '#4AE0B0', '#7AF07A', '#3BD16F', '#52E5A0'][i]} snow={false} id={i} sway={0} />)}
    <rect x={-170} y={-430} width={340} height={110} rx={14} fill="#FFD23F" stroke={OUT} strokeWidth={7} />
    <text x={0} y={-360} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={64} fill="#1E1B3A">{price}</text>
  </g>
  {queue && Array.from({length: 6}).map((_, i) => <g key={i} transform={`translate(${130 + i * 110},${960})`}><circle cy={-120} r={30} fill={['#E9B48A', '#C98E64', '#8A5A3A'][i % 3]} stroke={OUT} strokeWidth={4} /><rect x={-36} y={-92} width={72} height={100} rx={24} fill={BALL[(i + 2) % BALL.length]} stroke={OUT} strokeWidth={4} /><path d="M -28 -138 Q 0 -168 28 -138 Z" fill={['#1E3A8A', '#2E9459', '#7A5AA8'][i % 3]} stroke={OUT} strokeWidth={4} /></g>)}
  {children}
</City>;

// ── Сауда орталығы кіреберісі
export const Mall: React.FC<{children?: React.ReactNode; k?: SkyK}> = ({children, k = 'day'}) => <City k={k} horizon={760} lamps={false} snow>
  <rect x={260} y={180} width={1400} height={590} fill="#BFD8EE" stroke={OUT} strokeWidth={8} />
  {Array.from({length: 9}).map((_, i) => <rect key={i} x={260 + i * 155} y={180} width={10} height={590} fill="#8AA6C4" />)}
  <rect x={260} y={180} width={1400} height={80} fill="#5A6EA8" stroke={OUT} strokeWidth={7} />
  <path d={`M 260 290 ${Array.from({length: 14}).map((_, i) => `Q ${310 + i * 100} 340 ${360 + i * 100} 290`).join(' ')}`} stroke="#2E9459" strokeWidth={14} fill="none" />
  {Array.from({length: 14}).map((_, i) => <circle key={i} cx={310 + i * 100} cy={318} r={9} fill={BALL[i % BALL.length]} stroke={OUT} strokeWidth={3} />)}
  <rect x={820} y={480} width={280} height={290} fill="#9FC4E4" stroke={OUT} strokeWidth={7} /><line x1={960} y1={480} x2={960} y2={770} stroke={OUT} strokeWidth={6} />
  {children}
</City>;

// ── Тау, орман, жол
export const Mountains: React.FC<{k?: SkyK; children?: React.ReactNode; forest?: number; road?: boolean; ground?: number; snow?: boolean}> = ({k = 'day', children, forest = 1, road, ground = 760, snow = true}) => {
  const night = k === 'night' || k === 'dusk';
  return <g>
    <Sky k={k} stars={night} />
    <path d={`M -50 ${ground - 120} L 320 ${ground - 640} L 640 ${ground - 300} L 980 ${ground - 760} L 1340 ${ground - 340} L 1640 ${ground - 600} L 1980 ${ground - 200} L 1980 ${ground} L -50 ${ground} Z`} fill={night ? '#465A8A' : '#8FA8D0'} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[[320, 640], [980, 760], [1640, 600]].map(([px, h], i) => <path key={i} d={`M ${px - 130} ${ground - h + 190} L ${px} ${ground - h} L ${px + 130} ${ground - h + 190} L ${px + 70} ${ground - h + 160} L ${px + 20} ${ground - h + 200} L ${px - 40} ${ground - h + 150} Z`} fill="#FFFFFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />)}
    <path d={`M -50 ${ground - 60} Q 400 ${ground - 240} 900 ${ground - 120} T 1980 ${ground - 160} L 1980 ${ground} L -50 ${ground} Z`} fill={night ? '#3A4E74' : '#6E8FBF'} stroke={OUT} strokeWidth={5} />
    {Array.from({length: Math.round(26 * forest)}).map((_, i) => <Spruce key={i} x={rnd(i + 40) * 1960} y={ground - 70 - rnd(i + 7) * 90} s={0.3 + rnd(i + 2) * 0.15} dark id={i} sway={0.3} />)}
    <rect x={-50} y={ground - 20} width={2020} height={1100 - ground + 20} fill="#F4F8FD" />
    <path d={`M -50 ${ground - 20} Q 500 ${ground - 50} 960 ${ground - 20} T 1980 ${ground - 30}`} stroke="#D8E4F2" strokeWidth={12} fill="none" />
    {road && <path d={`M 700 1100 Q 860 ${ground + 120} 1000 ${ground + 20} Q 1100 ${ground - 40} 1180 ${ground - 60}`} stroke="#8A96A8" strokeWidth={90} fill="none" strokeLinecap="round" />}
    {road && <path d={`M 700 1100 Q 860 ${ground + 120} 1000 ${ground + 20} Q 1100 ${ground - 40} 1180 ${ground - 60}`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="30 30" fill="none" />}
    {children}
    {snow && <Snow n={70} wind={1} />}
  </g>;
};
// орман іші: алдыңғы қатарда үлкен шыршалар
export const Forest: React.FC<{k?: SkyK; children?: React.ReactNode; front?: boolean}> = ({k = 'day', children, front = true}) => <Mountains k={k} forest={1.6} ground={720}>
  {[[-40, 1.4], [1880, 1.5], [180, 0.9], [1700, 1.0]].map(([px, s], i) => <Spruce key={i} x={px} y={1000 - i * 40} s={s} id={i + 30} sway={0.5} />)}
  {children}
  {front && [[80, 1.9], [1860, 2.0]].map(([px, s], i) => <Spruce key={'f' + i} x={px} y={1150} s={s} dark id={i + 50} sway={0.3} />)}
</Mountains>;
export const Hut: React.FC<{x: number; y: number; s?: number; door?: number}> = ({x, y, s = 1, door = 0}) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}>
  {[0, 1, 2, 3].map((i) => <circle key={i} cx={130 + Math.sin(f * 0.05 + i) * 12 + i * 8} cy={-420 - ((f * 1.5 + i * 40) % 160)} r={22 + i * 4} fill="#E8EEF5" opacity={0.7 - ((f * 1.5 + i * 40) % 160) / 260} />)}
  <rect x={110} y={-420} width={44} height={110} fill="#8A5A3A" stroke={OUT} strokeWidth={6} />
  {Array.from({length: 7}).map((_, i) => <rect key={i} x={-260} y={-260 + i * 37} width={520} height={37} rx={18} fill={i % 2 ? '#9A6A3A' : '#8A5A32'} stroke={OUT} strokeWidth={5} />)}
  <path d="M -320 -250 L 0 -440 L 320 -250 Z" fill="#6A4628" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /><path d="M -330 -245 L 0 -450 L 330 -245 L 300 -228 L 0 -415 L -300 -228 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={5} />
  <rect x={-200} y={-200} width={110} height={90} fill="#FFE9A0" stroke={OUT} strokeWidth={6} /><line x1={-145} y1={-200} x2={-145} y2={-110} stroke={OUT} strokeWidth={5} />
  <rect x={40} y={-200} width={130} height={200} fill="#2A1A10" stroke={OUT} strokeWidth={6} />
  <g transform={`translate(40,0) scale(${1 - door * 0.8},1)`}><rect x={0} y={-200} width={130} height={200} fill="#7A4A2A" stroke={OUT} strokeWidth={6} /><circle cx={108} cy={-100} r={8} fill="#F2C14E" stroke={OUT} strokeWidth={3} /></g>
</g>; };
export const Car: React.FC<{x: number; y: number; s?: number; color?: string; facing?: 1 | -1; drive?: boolean}> = ({x, y, s = 1, color = '#3A8AD8', facing = 1, drive = true}) => { const f = useCurrentFrame(); const b = drive ? Math.sin(f * 0.8) * 2 : 0; return <g transform={`translate(${x},${y + b}) scale(${s * facing},${s})`}>
  <path d="M -200 -40 L -190 -110 Q -100 -120 -80 -120 L -40 -190 L 110 -190 L 160 -120 L 200 -110 Q 220 -80 210 -40 Z" fill={color} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
  <path d="M -30 -176 L 40 -176 L 40 -122 L -64 -122 Z M 54 -176 L 102 -176 L 140 -122 L 54 -122 Z" fill="#CFEFFF" stroke={OUT} strokeWidth={5} />
  <path d="M -50 -195 L 110 -195 L 104 -210 L -40 -210 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
  <rect x={190} y={-96} width={20} height={20} rx={4} fill="#FFE9A0" stroke={OUT} strokeWidth={4} />
  {[-120, 130].map((wx, i) => <g key={i} transform={`translate(${wx},-34) rotate(${drive ? f * 12 : 0})`}><circle r={40} fill="#2A2A3A" stroke={OUT} strokeWidth={6} /><circle r={16} fill="#C9D4E2" /><line x1={-16} y1={0} x2={16} y2={0} stroke={OUT} strokeWidth={4} /></g>)}
</g>; };
// Ит «Бөрі» — үлкен, сұр, бірақ жуас
export const Dog: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; sniff?: boolean; sit?: boolean; happy?: boolean}> = ({x, y, s = 1, facing = 1, sniff, sit, happy}) => { const f = useCurrentFrame(); const wag = Math.sin(f * (happy ? 0.7 : 0.2)) * (happy ? 22 : 8); const hd = sniff ? Math.sin(f * 0.6) * 4 + 14 : 0;
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="rgba(20,30,60,0.18)" />
    <path d={`M -120 -120 Q -170 -170 ${-180 + wag} -210`} stroke={OUT} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M -120 -120 Q -170 -170 ${-180 + wag} -210`} stroke="#8A96A8" strokeWidth={22} fill="none" strokeLinecap="round" />
    {(sit ? [[-90, -20], [60, -10]] : [[-100, 0], [-60, 0], [60, 0], [100, 0]]).map(([lx], i) => <rect key={i} x={lx - 14} y={sit ? -90 : -100} width={28} height={sit ? 90 : 100} rx={12} fill={i % 2 ? '#7A8698' : '#8A96A8'} stroke={OUT} strokeWidth={5} />)}
    <ellipse cx={0} cy={sit ? -130 : -130} rx={140} ry={70} fill="#8A96A8" stroke={OUT} strokeWidth={6} transform={sit ? 'rotate(-18,0,-130)' : ''} />
    <ellipse cx={20} cy={-110} rx={70} ry={34} fill="#D8DEE8" />
    <g transform={`translate(130,${-190 + hd})`}>
      <path d="M -40 -50 L -30 -110 L 0 -60 Z M 20 -55 L 40 -112 L 50 -50 Z" fill="#7A8698" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-20} rx={66} ry={56} fill="#8A96A8" stroke={OUT} strokeWidth={6} />
      <path d="M 20 -10 Q 90 -10 100 20 Q 80 44 20 30 Z" fill="#D8DEE8" stroke={OUT} strokeWidth={5} /><circle cx={98} cy={14} r={12} fill={OUT} />
      <circle cx={-6} cy={-34} r={9} fill={OUT} /><circle cx={34} cy={-38} r={9} fill={OUT} /><circle cx={-3} cy={-37} r={3} fill="#FFFFFF" />
      {happy && <path d="M 60 30 q 6 24 18 22 q 8 -6 2 -22" fill="#F28C8C" stroke={OUT} strokeWidth={4} />}
    </g>
  </g>; };
// таудың етегі: көшеттер
export const Saplings: React.FC<{k?: number; n?: number}> = ({k = 1, n = 40}) => <g>{Array.from({length: n}).map((_, i) => { const yy = 800 + (i % 5) * 50; const xx = 60 + ((i * 197) % 1800); return i / n < k ? <Spruce key={i} x={xx} y={yy} s={0.18 + (i % 5) * 0.02} id={i} sway={0.4} snow={false} /> : null; })}</g>;
export {Sky};
