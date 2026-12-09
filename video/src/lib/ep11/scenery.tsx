// ep11 «Базардағы жалған алтын»: күзгі базар, зергер, мысшы, асүй, тәжірибе құралдары
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../theme';
import {Sky, SkyK, Room} from '../cr7/scenery';

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const st = {stroke: OUT, strokeWidth: 6, strokeLinejoin: 'round' as const};
const AWN = [['#D7262E', '#FFFFFF'], ['#2E6FD8', '#FFFFFF'], ['#F78C2B', '#FFF3B0'], ['#2E9459', '#F7F3E8'], ['#7A5AA8', '#FFFFFF']];

// ── күзгі ағаш (терек/қайың)
export const AutumnTree: React.FC<{x: number; y: number; s?: number; id?: number}> = ({x, y, s = 1, id = 0}) => { const f = useCurrentFrame(); const sw = Math.sin(f * 0.04 + id) * 2;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -14 0 L -10 -220 L 10 -220 L 14 0 Z" fill="#7A5A3A" {...st} />
    <g transform={`rotate(${sw},0,-220)`}>{[[-60, -300, 90], [50, -320, 95], [0, -400, 100], [-20, -250, 80], [70, -240, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={['#F2B632', '#E8892A', '#F7C948', '#D9682A', '#F2B632'][(i + id) % 5]} {...st} />)}</g></g>; };

// ── түсіп жатқан жапырақтар
export const Leaves: React.FC<{n?: number}> = ({n = 18}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const y = ((f * (2 + rnd(i) * 2) + rnd(i + 1) * 1300) % 1300) - 120; const x = rnd(i + 2) * 1920 + Math.sin(f * 0.05 + i) * 60;
  return <path key={i} transform={`translate(${x},${y}) rotate(${f * 3 + i * 40})`} d="M 0 0 Q 8 -18 24 -20 Q 22 -4 0 0 Z" fill={['#F2B632', '#E8892A', '#D9682A'][i % 3]} stroke={OUT} strokeWidth={2} />; })}</g>; };

// ── дүңгіршек (сауда орны): шатыр + сөре + тауар
export type Goods = 'melon' | 'apple' | 'carpet' | 'veg' | 'spice' | 'grape';
export const Stall: React.FC<{x: number; y: number; s?: number; kind: Goods; c?: number; ah?: number; children?: React.ReactNode}> = ({x, y, s = 1, kind, c = 0, ah = 0, children}) => { const [a, b] = AWN[c % AWN.length];
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-420 - ah} width={14} height={420 + ah} fill="#8A6A4A" {...st} /><rect x={176} y={-420 - ah} width={14} height={420 + ah} fill="#8A6A4A" {...st} />
    {kind === 'carpet' && [0, 1].map((i) => <g key={i}><rect x={-160 + i * 170} y={-380} width={150} height={240} fill={i ? '#8A1E2A' : '#1E3A6A'} {...st} /><rect x={-145 + i * 170} y={-365} width={120} height={210} fill="none" stroke="#F2C14E" strokeWidth={6} /><path d={`M ${-85 + i * 170} -330 l 30 30 l -30 30 l -30 -30 Z M ${-85 + i * 170} -260 l 30 30 l -30 30 l -30 -30 Z`} fill="#F2C14E" stroke={OUT} strokeWidth={3} /></g>)}
    {children}
    <rect x={-200} y={-150} width={400} height={150} fill="#C98A4A" {...st} /><rect x={-200} y={-150} width={400} height={26} fill="#A86A34" {...st} />
    {kind === 'melon' && [0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-140 + i * 70} cy={-180 + (i % 2) * 6} rx={44} ry={32} fill="#F2D24A" {...st} />)}
    {kind === 'apple' && [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={-150 + i * 50} cy={-170 - (i % 2) * 22} r={24} fill={i % 3 ? '#D7262E' : '#83D483'} {...st} />)}
    {kind === 'veg' && [0, 1, 2, 3, 4, 5].map((i) => i % 2 ? <circle key={i} cx={-150 + i * 60} cy={-172} r={24} fill="#EF5A3A" {...st} /> : <path key={i} d={`M ${-150 + i * 60 - 12} -190 L ${-150 + i * 60 + 12} -190 L ${-150 + i * 60} -140 Z`} fill="#F78C2B" {...st} />)}
    {kind === 'spice' && [0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${-170 + i * 80} -150 L ${-110 + i * 80} -150 L ${-120 + i * 80} -185 L ${-160 + i * 80} -185 Z`} fill="#F7F3E8" {...st} /><path d={`M ${-162 + i * 80} -185 Q ${-140 + i * 80} -230 ${-118 + i * 80} -185 Z`} fill={['#D9682A', '#F2C14E', '#8A1E2A', '#83A84A', '#B5651D'][i]} {...st} /></g>)}
    {kind === 'grape' && [0, 1, 2].map((i) => <g key={i}>{Array.from({length: 6}).map((_, j) => <circle key={j} cx={-120 + i * 120 + (j % 3) * 18 - 18} cy={-170 - Math.floor(j / 3) * 18} r={12} fill={i === 1 ? '#83D483' : '#7A3A8A'} stroke={OUT} strokeWidth={3} />)}</g>)}
    <g transform={`translate(0,${-ah})`}><path d="M -230 -430 L 230 -430 L 250 -360 L -250 -360 Z" fill={a} {...st} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-250 + i * 100} -360 L ${-150 + i * 100} -360 Q ${-200 + i * 100} -320 ${-250 + i * 100} -360 Z`} fill={i % 2 ? a : b} {...st} />)}</g>
  </g>; };

// ── базар: фон (аспан, терек, ғимарат), алдыңғы қатар дүңгіршектер — сахна
export const Bazaar: React.FC<{k?: SkyK; children?: React.ReactNode; back?: boolean; leaves?: boolean}> = ({k = 'day', children, back = true, leaves = true}) => <g>
  <Sky k={k} />
  <rect x={0} y={420} width={1920} height={360} fill="#E8D2A8" {...st} />
  <path d="M 0 420 L 1920 420 L 1920 380 L 0 380 Z" fill="#B5653A" {...st} />
  {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${i * 200 + 20} 420 Q ${i * 200 + 100} 330 ${i * 200 + 180} 420`} fill="#CFE6F8" {...st} />)}
  {[80, 520, 1400, 1840].map((px, i) => <AutumnTree key={i} x={px} y={780} s={0.95} id={i} />)}
  <rect x={0} y={760} width={1920} height={320} fill="#CDBFA8" />
  <path d="M 0 770 L 1920 770" stroke={OUT} strokeWidth={5} />
  {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${i * 260} 1080 L ${i * 260 + 160} 770`} stroke="#B8A88E" strokeWidth={5} />)}
  {back && [['melon', 280], ['carpet', 760], ['spice', 1220], ['grape', 1680]].map(([kd, px], i) => <Stall key={i} x={px as number} y={780} s={0.62} kind={kd as Goods} c={i + 1} />)}
  {children}
  {leaves && <Leaves />}
</g>;

// ── зергер дүңгіршегі: артқы барқыт қабырға + (сатушы children) + шыны витрина
export const JewelerBooth: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-560} width={660} height={560} fill="#24305A" {...st} />
    {[-220, -80, 80, 220].map((px, i) => <g key={i}><path d={`M ${px - 40} -470 Q ${px} ${-380 + (i % 2) * 20} ${px + 40} -470`} fill="none" stroke="#F2C14E" strokeWidth={6} /><circle cx={px} cy={-385 + (i % 2) * 20} r={9} fill="#F2C14E" stroke={OUT} strokeWidth={3} /></g>)}
    <rect x={-200} y={-640} width={400} height={90} rx={12} fill="#F2C14E" {...st} />
    <g transform="translate(0,-595)"><circle r={28} fill="none" stroke={OUT} strokeWidth={14} /><circle r={28} fill="none" stroke="#FFFFFF" strokeWidth={7} /><path d="M -12 -32 L 0 -52 L 12 -32 Z" fill="#7FC8F8" stroke={OUT} strokeWidth={4} /></g>
    {children}
    <rect x={-340} y={-230} width={680} height={230} fill="#3A3A4A" {...st} />
    <rect x={-330} y={-330} width={660} height={110} fill="#BFE6F8" fillOpacity={0.55} {...st} />
    {[-250, -150, -50, 50, 150, 250].map((px, i) => <g key={i}><ellipse cx={px} cy={-262} rx={22} ry={12} fill="none" stroke="#F2C14E" strokeWidth={6} />{(f + i * 9) % 50 < 6 && <path d={`M ${px + 14} -290 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 l 10 -4 Z`} fill="#FFFFFF" />}</g>)}
  </g>; };

// ── мыс құмған
export const Kumgan: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#C8743A'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -40 0 Q -60 -60 -30 -100 L -18 -130 L 18 -130 L 30 -100 Q 60 -60 40 0 Z" fill={c} {...st} />
  <path d="M 40 -70 Q 90 -90 96 -130" stroke={OUT} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M 40 -70 Q 90 -90 96 -130" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
  <path d="M -42 -40 Q -80 -60 -40 -100" stroke={OUT} strokeWidth={6} fill="none" /><ellipse cx={0} cy={-132} rx={22} ry={7} fill="#E8A060" {...st} />
  <path d="M -26 -80 q 8 -16 14 -2" stroke="#FFD9A8" strokeWidth={5} fill="none" /></g>;
export const CopperStall: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-360} y={-560} width={720} height={560} fill="#6A4A3A" {...st} />
  {[-470, -300].map((sy, r) => <g key={r}><rect x={-340} y={sy} width={680} height={16} fill="#9A6A3A" {...st} />{[-260, -130, 0, 130, 260].map((px, i) => (i + r) % 2 ? <Kumgan key={i} x={px} y={sy} s={0.6} c={i % 3 ? '#C8743A' : '#B5651D'} /> : <g key={i}><ellipse cx={px} cy={sy - 46} rx={48} ry={48} fill="#D08040" {...st} /><ellipse cx={px} cy={sy - 46} rx={30} ry={30} fill="none" stroke="#A85A2A" strokeWidth={5} /></g>)}</g>)}
  {children}
  <rect x={-370} y={-200} width={740} height={200} fill="#8A5A3A" {...st} />
  {[-250, -80, 90, 250].map((px, i) => <Kumgan key={i} x={px} y={-200} s={0.85} c={i % 2 ? '#C8743A' : '#B5651D'} />)}
</g>;

// ── асүй: тоңазытқыш, раковина
export const Fridge: React.FC<{x: number; y: number; s?: number; magnet?: boolean}> = ({x, y, s = 1, magnet = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-150} y={-700} width={300} height={700} rx={24} fill="#F2F4F8" {...st} /><line x1={-150} y1={-450} x2={150} y2={-450} stroke={OUT} strokeWidth={6} />
  <rect x={110} y={-640} width={16} height={130} rx={8} fill="#B8C0CC" {...st} /><rect x={110} y={-400} width={16} height={130} rx={8} fill="#B8C0CC" {...st} />
  <rect x={-110} y={-620} width={90} height={110} fill="#FFFFFF" {...st} /><path d="M -100 -540 l 20 -40 l 20 30 l 20 -20 l 20 30" stroke="#2E6FD8" strokeWidth={5} fill="none" />
  {magnet && <g transform="translate(-30,-290)"><rect x={-34} y={-30} width={68} height={60} rx={12} fill="#F78C2B" {...st} /><path d="M -20 -30 l 8 -14 l 8 14 M 4 -30 l 8 -14 l 8 14" fill="#F78C2B" stroke={OUT} strokeWidth={4} /><circle cx={-10} cy={-4} r={4} fill={OUT} /><circle cx={10} cy={-4} r={4} fill={OUT} /></g>}
</g>;
export const Sink: React.FC<{x: number; y: number; s?: number; water?: boolean}> = ({x, y, s = 1, water}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-320} width={520} height={320} fill="#E8D2A8" {...st} /><rect x={-280} y={-340} width={560} height={30} fill="#9AA8B8" {...st} />
    <path d="M -150 -310 L 150 -310 L 130 -230 L -130 -230 Z" fill="#DDE3EA" {...st} />
    <path d="M 0 -340 L 0 -420 Q 0 -450 -40 -450 L -70 -450 L -70 -425" fill="none" stroke={OUT} strokeWidth={18} strokeLinecap="round" /><path d="M 0 -340 L 0 -420 Q 0 -450 -40 -450 L -70 -450 L -70 -425" fill="none" stroke="#C8D0DA" strokeWidth={10} strokeLinecap="round" />
    {water && <g><rect x={-78} y={-425} width={16} height={130} fill="#7FC8F8" opacity={0.85} />{[0, 1, 2].map((i) => <circle key={i} cx={-70 + Math.sin(f + i) * 20} cy={-300 + ((f * 3 + i * 7) % 20)} r={6} fill="#BDEFF7" />)}</g>}
    {[-150, 0, 150].map((px, i) => <rect key={i} x={px - 60} y={-200} width={120} height={180} rx={6} fill="#F2E6C8" {...st} />)}
  </g>; };

// ── электронды таразы: val — экрандағы сан
export const Scale: React.FC<{x: number; y: number; s?: number; val: string; children?: React.ReactNode}> = ({x, y, s = 1, val, children}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-70} width={340} height={70} rx={14} fill="#DDE3EA" {...st} />
  <rect x={-150} y={-96} width={300} height={30} rx={8} fill="#B8C0CC" {...st} />
  <rect x={-90} y={-54} width={180} height={42} rx={6} fill="#1E2A1E" {...st} />
  <text x={78} y={-22} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={34} fill="#7CFF7C">{val}</text>
  <g transform="translate(0,-96)">{children}</g>
</g>;

// ── өлшеуіш шыны (мензурка): level — мл (0–10), shown 0..10 шкала; children — ішіндегі зат
export const Cylinder: React.FC<{x: number; y: number; s?: number; ml: number; children?: React.ReactNode; hl?: [number, number]}> = ({x, y, s = 1, ml, children, hl}) => { const H = 560, top = -H; const yOf = (v: number) => -40 - (v / 12) * (H - 80);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120} ry={20} fill="#B8C0CC" {...st} />
    <rect x={-80} y={yOf(ml)} width={160} height={-20 - yOf(ml)} fill="#7FC8F8" opacity={0.75} />
    <ellipse cx={0} cy={yOf(ml)} rx={80} ry={10} fill="#A8E0FF" stroke="#4A90C8" strokeWidth={3} />
    {children}
    <path d={`M -80 -20 L -80 ${top} M 80 -20 L 80 ${top} M -80 ${top} Q -96 ${top - 14} -100 ${top - 24}`} fill="none" stroke={OUT} strokeWidth={7} />
    <rect x={-80} y={top} width={160} height={H - 20} fill="#DFF3FF" opacity={0.18} />
    {Array.from({length: 13}).map((_, v) => <g key={v}><line x1={-80} y1={yOf(v)} x2={v % 2 ? -60 : -44} y2={yOf(v)} stroke={OUT} strokeWidth={3} />{v % 2 === 0 && <text x={-38} y={yOf(v) + 8} fontFamily="Rubik" fontWeight={700} fontSize={22} fill={OUT}>{v}</text>}</g>)}
    {hl && <g><line x1={-110} y1={yOf(hl[0])} x2={110} y2={yOf(hl[0])} stroke="#D7262E" strokeWidth={4} strokeDasharray="10 8" /><line x1={-110} y1={yOf(hl[1])} x2={110} y2={yOf(hl[1])} stroke="#D7262E" strokeWidth={4} strokeDasharray="10 8" /></g>}
  </g>; };
export const cylY = (ml: number) => -40 - (ml / 12) * 480;

// ── білезік (жеке зат): green — жасыл дақ
export const Bracelet: React.FC<{x: number; y: number; s?: number; rot?: number; tilt?: number; green?: boolean; shine?: boolean}> = ({x, y, s = 1, rot = 0, tilt = 0.45, green, shine = true}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={70} ry={70 * tilt} fill="none" stroke={OUT} strokeWidth={30} /><ellipse rx={70} ry={70 * tilt} fill="none" stroke="#E8B830" strokeWidth={20} />
    <ellipse rx={70} ry={70 * tilt} fill="none" stroke="#FFE07A" strokeWidth={6} strokeDasharray="30 18" />
    {green && <path d={`M -60 ${10 * tilt} Q -40 ${50 * tilt} 0 ${62 * tilt}`} stroke="#4AA86A" strokeWidth={10} fill="none" opacity={0.8} />}
    {shine && (f % 45) < 8 && <path d="M 40 -40 l 6 16 l 16 6 l -16 6 l -6 16 l -6 -16 l -16 -6 l 16 -6 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={2} />}
  </g>; };
// таңба «585» жақын план
export const Hallmark: React.FC<{x: number; y: number; s?: number; crooked?: boolean}> = ({x, y, s = 1, crooked = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-500} y={-180} width={1000} height={360} rx={180} fill="#E8B830" {...st} /><rect x={-500} y={-180} width={1000} height={80} rx={40} fill="#FFE07A" opacity={0.6} />
  {['5', '8', '5'].map((d, i) => <text key={i} x={-150 + i * 150} y={crooked ? [70, 40, 90][i] : 60} transform={crooked ? `rotate(${[-8, 6, -14][i]},${-150 + i * 150},40)` : undefined} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={crooked ? [190, 150, 210][i] : 180} fill="#B8860B" stroke="#8A6410" strokeWidth={6}>{d}</text>)}
</g>;

// ── білек жақын план: жасыл сақина
export const Wrist: React.FC<{k?: number; bracelet?: boolean}> = ({k = 1, bracelet}) => <g>
  <rect width={1920} height={1080} fill="#F3D9A4" />
  <path d="M -100 620 Q 700 560 1500 600 L 1500 860 Q 700 880 -100 900 Z" fill="#E2AE88" {...st} />
  <ellipse cx={1560} cy={730} rx={150} ry={150} fill="#E2AE88" {...st} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1600 + i * 10} ${640 + i * 45} q 120 -10 140 20`} stroke={OUT} strokeWidth={6} fill="#E2AE88" />)}
  <rect x={-100} y={600} width={360} height={310} fill="#B57FE0" {...st} />
  <path d="M 880 585 Q 850 740 880 885" stroke="#4AA86A" strokeWidth={70} fill="none" opacity={0.75 * k} strokeLinecap="round" />
  {bracelet && <path d="M 880 585 Q 850 740 880 885" stroke="#E8B830" strokeWidth={40} fill="none" />}
</g>;

// ── телефон жақын план (пернетақта)
export const PhoneBig: React.FC<{typed: string; calling?: boolean}> = ({typed, calling}) => { const f = useCurrentFrame(); const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  return <g><rect width={1920} height={1080} fill="#5A4A3A" />
    <g transform="translate(960,560) rotate(-4)"><rect x={-300} y={-500} width={600} height={1000} rx={60} fill="#1E1B3A" {...st} /><rect x={-270} y={-450} width={540} height={900} rx={30} fill="#F2F4F8" />
      <text x={0} y={-330} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={120} fill="#1E1B3A">{typed}</text>
      {calling ? <g><circle cx={0} cy={60} r={90 + Math.sin(f * 0.3) * 10} fill="#83D483" opacity={0.4} /><circle cx={0} cy={60} r={70} fill="#2E9459" {...st} /><path d="M -30 40 q 30 40 60 0" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        : keys.map((kk, i) => { const on = typed.endsWith(kk) && typed.length > 0; return <g key={kk} transform={`translate(${-160 + (i % 3) * 160},${-170 + Math.floor(i / 3) * 140})`}><circle r={56} fill={on ? '#7FC8F8' : '#DDE3EA'} stroke={OUT} strokeWidth={4} /><text y={20} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={56} fill="#1E1B3A">{kk}</text></g>; })}
    </g></g>; };

// ── сөмке: open — ішіндегі білезіктер
export const Handbag: React.FC<{x: number; y: number; s?: number; open?: number; n?: number}> = ({x, y, s = 1, open = 0, n = 20}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -120 -150 Q -120 -230 0 -230 Q 120 -230 120 -150" fill="none" stroke={OUT} strokeWidth={14} />
  <path d="M -200 -150 L 200 -150 L 230 0 L -230 0 Z" fill="#5A2A4A" {...st} />
  {open > 0 && <g>{Array.from({length: Math.round(n * open)}).map((_, i) => <ellipse key={i} cx={-150 + (i % 7) * 50} cy={-160 - Math.floor(i / 7) * 24 - (i % 2) * 8} rx={30} ry={13} fill="none" stroke="#E8B830" strokeWidth={9} />)}</g>}
  <path d={`M -200 -150 L 200 -150 L 200 ${-150 + 40 * (1 - open)} L -200 ${-150 + 40 * (1 - open)} Z`} fill="#4A1E3A" {...st} />
</g>;

// ── дастарқан (туған күн): бауырсақ, торт, кесе
export const Dastarkhan: React.FC<{x: number; y: number; s?: number; candles?: boolean}> = ({x, y, s = 1, candles = true}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={560} ry={110} fill="#C98A4A" {...st} /><ellipse cx={0} cy={-10} rx={540} ry={96} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-380 + (i % 7) * 34} cy={-20 - Math.floor(i / 7) * 22} rx={20} ry={15} fill="#D9A25A" stroke={OUT} strokeWidth={3} />)}
    <g transform="translate(60,-30)"><rect x={-110} y={-110} width={220} height={110} rx={14} fill="#F7C6D9" {...st} /><rect x={-110} y={-110} width={220} height={30} rx={14} fill="#FFFFFF" {...st} />
      {candles && [-60, 0, 60].map((px, i) => <g key={i}><rect x={px - 7} y={-170} width={14} height={60} fill={['#7FC8F8', '#FFD23F', '#83D483'][i]} stroke={OUT} strokeWidth={3} /><path d={`M ${px} ${-200 + Math.sin(f * 0.6 + i) * 3} q 12 16 0 26 q -12 -10 0 -26 Z`} fill="#FFB020" /></g>)}</g>
    {[300, 400].map((px, i) => <g key={i}><path d={`M ${px - 34} -40 Q ${px} 10 ${px + 34} -40 Z`} fill="#FFFFFF" {...st} /><path d={`M ${px - 30} -40 L ${px + 30} -40`} stroke="#5A8AD8" strokeWidth={6} /></g>)}
  </g>; };

// ── Архимед: монша (ванна), тәж
export const Bath: React.FC<{x: number; y: number; s?: number; level?: number; spill?: boolean}> = ({x, y, s = 1, level = 0, spill}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M -300 ${-150 - level * 40} L 300 ${-150 - level * 40} L 280 -20 L -280 -20 Z`} fill="#7FC8F8" opacity={0.8} />
    {spill && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-320 + i * 200} -190 q ${i % 2 ? 20 : -20} 60 ${i % 2 ? 30 : -30} 170`} stroke="#7FC8F8" strokeWidth={10} fill="none" opacity={0.7} strokeDasharray={`${(f * 6) % 60} 20`} />)}
  </g>; };
export const BathFront: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -320 -200 L 320 -200 Q 320 0 200 0 L -200 0 Q -320 0 -320 -200 Z" fill="#F2F4F8" {...st} /><rect x={-340} y={-215} width={680} height={24} rx={12} fill="#DDE3EA" {...st} /></g>;
export const Crown: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -70 0 L -80 -80 L -40 -40 L 0 -100 L 40 -40 L 80 -80 L 70 0 Z" fill="#F2C14E" {...st} />{[-40, 0, 40].map((px, i) => <circle key={i} cx={px} cy={-20} r={10} fill={['#D7262E', '#2E6FD8', '#2E9459'][i]} stroke={OUT} strokeWidth={3} />)}</g>;
// ежелгі сарай (Архимед аңызы) — қарапайым колонналар
export const Palace: React.FC<{children?: React.ReactNode}> = ({children}) => <g><rect width={1920} height={1080} fill="#F4E4C0" />{[200, 600, 1320, 1720].map((px, i) => <g key={i}><rect x={px - 50} y={140} width={100} height={760} fill="#FFF8E8" {...st} />{[0, 1, 2].map((j) => <line key={j} x1={px - 25 + j * 25} y1={160} x2={px - 25 + j * 25} y2={880} stroke="#D8C8A8" strokeWidth={5} />)}<rect x={px - 70} y={110} width={140} height={40} fill="#FFF8E8" {...st} /></g>)}<rect x={0} y={60} width={1920} height={60} fill="#E8D2A8" {...st} /><rect x={0} y={900} width={1920} height={180} fill="#C9B48A" {...st} />{children}</g>;
export {Room};
