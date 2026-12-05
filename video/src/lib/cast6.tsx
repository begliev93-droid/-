import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person, PersonProps, Look} from './Puppet';
import {useMouth} from './ctx';
import {C, OUT, SW} from './theme';
import {hash, rnd} from './util';

// ═════════ Сериал 2: «Өрмекші Ананси» (Батыс Африка) ═════════
type SpExpr = 'neutral' | 'happy' | 'smug' | 'shock' | 'angry' | 'sad' | 'sneaky' | 'scared' | 'think' | 'sleepy' | 'determined';
type SpPose = 'stand' | 'walk' | 'run' | 'climb' | 'hold' | 'point' | 'armsUp' | 'shrug' | 'think' | 'hug' | 'wave' | 'tie';
type SpKind = 'anansi' | 'ntikuma' | 'aso';
export type SpiderProps = {x: number; y: number; s?: number; facing?: 1 | -1; kind?: SpKind; expr?: SpExpr; pose?: SpPose; talk?: boolean; rot?: number; thread?: number; look_?: number; name?: string; item?: 'pot' | 'gourd' | 'branch' | 'leaf' | 'banana'; potGlow?: number; sweat?: boolean; tears?: boolean};
const SP: Record<SpKind, {body: string; head: string; mask: string; mask2: string; vest?: string; leg: string; size: number}> = {
  anansi: {body: '#2B2731', head: '#34303B', mask: '#D2452B', mask2: '#F2B33D', vest: '#D9531E', leg: '#1E1B22', size: 1},
  ntikuma: {body: '#C8392B', head: '#D9452F', mask: '#F2B33D', mask2: '#1E1B22', leg: '#1E1B22', size: 0.62},
  aso: {body: '#6B4A35', head: '#7A5640', mask: '#E9A23B', mask2: '#2E7D32', leg: '#2E2420', size: 0.92},
};
// сегмент лапы (обводка + цвет), 2 колена
const Leg: React.FC<{pts: number[][]; c: string; w?: number}> = ({pts, c, w = 13}) => {
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L ');
  return <g><path d={d} stroke={OUT} strokeWidth={w + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
export const Pot: React.FC<{x: number; y: number; s?: number; glow?: number; rot?: number; broken?: number}> = ({x, y, s = 1, glow = 0, rot = 0}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    {glow > 0 && <circle cx={0} cy={-110} r={150 + Math.sin(f * 0.15) * 8} fill="#FFD966" opacity={0.28 * glow} />}
    {glow > 0 && <ellipse cx={0} cy={-178} rx={30} ry={10} fill="#FFF1B0" opacity={0.9 * glow} />}
    <path d="M -34 -170 L -30 -150 Q -110 -130 -105 -60 Q -95 0 0 4 Q 95 0 105 -60 Q 110 -130 30 -150 L 34 -170 Z" fill="#B5502B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    <rect x={-42} y={-184} width={84} height={18} rx={8} fill="#9C4222" stroke={OUT} strokeWidth={5} />
    <path d="M -96 -92 L -72 -110 L -48 -92 L -24 -110 L 0 -92 L 24 -110 L 48 -92 L 72 -110 L 96 -92" stroke="#F2C14E" strokeWidth={6} fill="none" />
    <path d="M -100 -60 Q 0 -40 100 -60" stroke="#7A2E16" strokeWidth={5} fill="none" />
    {[-60, -20, 20, 60].map((cx) => <circle key={cx} cx={cx} cy={-30} r={6} fill="#F4E3C1" stroke={OUT} strokeWidth={2} />)}
    <path d="M -80 -120 Q -90 -80 -76 -50" stroke="#E07A4E" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>;
};
export const Gourd: React.FC<{x: number; y: number; s?: number; rot?: number; plug?: boolean}> = ({x, y, s = 1, rot = 0, plug}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <circle cx={0} cy={-60} r={62} fill="#C9A24A" stroke={OUT} strokeWidth={SW} /><path d="M -18 -118 Q -22 -170 -8 -190 L 8 -190 Q 22 -170 18 -118 Z" fill="#C9A24A" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  <path d="M -50 -40 Q 0 -20 50 -40" stroke="#8C6A24" strokeWidth={5} fill="none" /><path d="M -40 -95 Q -55 -60 -40 -25" stroke="#E6C878" strokeWidth={7} fill="none" strokeLinecap="round" />
  {plug && <path d="M -14 -190 l -10 -30 m 14 30 l 0 -36 m 10 36 l 12 -30" stroke="#6E8A2E" strokeWidth={8} strokeLinecap="round" />}
</g>;
export const Banana: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}><path d="M -40 -10 Q 0 30 44 -18 Q 48 -6 40 4 Q 0 44 -44 0 Z" fill="#F4D03F" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /><path d="M 40 -16 l 10 -8" stroke="#5B3A1E" strokeWidth={6} strokeLinecap="round" /></g>;
export const BananaLeaf: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}><path d="M 0 0 Q -150 -60 -230 -10 Q -150 40 0 0 Z" fill="#3E9B4A" stroke={OUT} strokeWidth={5} /><path d="M 0 0 Q -120 -10 -230 -10" stroke="#B9E07A" strokeWidth={4} fill="none" />{[-60, -110, -160].map((k) => <path key={k} d={`M ${k} -8 l 20 -26 M ${k} -8 l 20 22`} stroke="#2C7A36" strokeWidth={3} />)}<line x1={0} y1={0} x2={40} y2={10} stroke="#2C7A36" strokeWidth={8} /></g>;
export const PalmBranch: React.FC<{x: number; y: number; len?: number; s?: number; rot?: number}> = ({x, y, len = 900, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <line x1={0} y1={0} x2={len} y2={0} stroke={OUT} strokeWidth={22} strokeLinecap="round" /><line x1={0} y1={0} x2={len} y2={0} stroke="#8A6A2A" strokeWidth={13} strokeLinecap="round" />
  {Array.from({length: Math.floor(len / 40)}).map((_, i) => { const xx = len * 0.25 + i * 30; if (xx > len) return null; const l = 70 * (1 - (xx - len * 0.25) / (len * 0.85)); return <g key={i}><line x1={xx} y1={0} x2={xx + 30} y2={-l} stroke="#4E8B32" strokeWidth={7} strokeLinecap="round" /><line x1={xx} y1={0} x2={xx + 30} y2={l} stroke="#3E7A28" strokeWidth={7} strokeLinecap="round" /></g>; })}
</g>;

export const Spider: React.FC<SpiderProps> = (p) => {
  const f = useCurrentFrame(); const mouth = useMouth(); const kind = p.kind ?? 'anansi'; const K = SP[kind];
  const h = hash(p.name ?? kind); const pose = p.pose ?? 'stand'; const ex = p.expr ?? 'neutral';
  const sc = (p.s ?? 1) * K.size; const walk = pose === 'walk' || pose === 'run'; const sp = pose === 'run' ? 0.55 : 0.3;
  const ph = f * sp + h * 7; const idle = Math.sin(f * 0.07 + h * 9);
  const bob = walk ? -Math.abs(Math.sin(ph)) * (pose === 'run' ? 14 : 7) : idle * 2;
  const talkOpen = p.talk ? Math.min(1, mouth * 1.6) : 0;
  const per = 80 + Math.floor(h * 60); const blink = (f + Math.floor(h * 200)) % per < 4 || ex === 'sleepy';
  // ноги: 4 задние «ходильные» (по 2 с каждой стороны), 4 передние — «руки»
  const legs = [-1, 1].flatMap((sd) => [0, 1].map((i) => {
    const a = walk ? Math.sin(ph + i * Math.PI + (sd > 0 ? Math.PI / 2 : 0)) : 0;
    const hx = sd * (36 + i * 14); const hy = -80 + i * 10; const kx = sd * (110 + i * 40) + a * 22; const ky = -150 + i * 30 - Math.max(0, a) * 18;
    const fx = sd * (120 + i * 60) + a * 34; const fy = 0;
    return {key: `${sd}${i}`, pts: [[hx, hy], [kx, ky], [fx, fy - (walk ? Math.max(0, a) * 22 : 0)]], back: i === 1};
  }));
  // руки: углы плеч/локтей по позе
  const armA = (sd: number, i: number): [number, number] => { // [shoulder angle from horizontal, elbow bend]
    const t = f * 0.12 + i;
    switch (pose) {
      case 'armsUp': return [70 + Math.sin(t * 2) * 8, -20];
      case 'climb': return [i === 0 ? 70 + Math.sin(f * 0.25 + (sd > 0 ? 0 : Math.PI)) * 25 : 40 + Math.sin(f * 0.25 + (sd > 0 ? Math.PI : 0)) * 25, -30];
      case 'hold': return [i === 0 ? -10 : -35, 70];
      case 'point': return sd > 0 && i === 0 ? [15, -5] : [-40 - i * 15, 40];
      case 'shrug': return [i === 0 ? 30 : 0, 80];
      case 'think': return sd > 0 && i === 0 ? [10, 120] : [-40 - i * 15, 40];
      case 'hug': return [i === 0 ? 0 : -25, 95];
      case 'wave': return sd > 0 && i === 0 ? [60 + Math.sin(f * 0.4) * 20, -10] : [-40 - i * 15, 40];
      case 'tie': return [i === 0 ? 5 + Math.sin(f * 0.5 + sd) * 25 : -20 + Math.sin(f * 0.5 + sd + 1) * 20, 60];
      default: return [walk ? -30 - i * 15 + Math.sin(ph + i + sd) * 12 : -30 - i * 18 + idle * 4, 45 + i * 10];
    }
  };
  const arms = [-1, 1].flatMap((sd) => [0, 1].map((i) => {
    const [a, b] = armA(sd, i); const r = (a * Math.PI) / 180; const r2 = ((a + b) * Math.PI) / 180;
    const sx = sd * 52; const sy = -205 + i * 26; const L1 = 95, L2 = 90;
    const kx = sx + sd * Math.cos(r) * L1; const ky = sy - Math.sin(r) * L1; const ex2 = kx + sd * Math.cos(r2) * L2; const ey2 = ky - Math.sin(r2) * L2;
    return {key: `a${sd}${i}`, pts: [[sx, sy], [kx, ky], [ex2, ey2]], back: i === 1, end: [ex2, ey2]};
  }));
  const brow = {neutral: 0, happy: -5, smug: 8, shock: -12, angry: 16, sad: -14, sneaky: 10, scared: -14, think: 6, sleepy: 0, determined: 12}[ex];
  const eyeOpen = ex === 'shock' || ex === 'scared' ? 1.25 : ex === 'sneaky' || ex === 'smug' ? 0.55 : 1;
  const lx = (p.look_ ?? 0) * 6;
  const mouthD = (() => {
    if (talkOpen > 0.05) return <ellipse cx={0} cy={58} rx={16} ry={4 + talkOpen * 13} fill="#5A1A1A" stroke={OUT} strokeWidth={4} />;
    if (ex === 'happy' || ex === 'smug' || ex === 'sneaky') return <path d={ex === 'happy' ? 'M -24 50 Q 0 76 24 50 Z' : 'M -20 54 Q 6 66 26 48'} fill={ex === 'happy' ? '#5A1A1A' : 'none'} stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
    if (ex === 'shock' || ex === 'scared') return <ellipse cx={0} cy={60} rx={13} ry={17} fill="#5A1A1A" stroke={OUT} strokeWidth={4} />;
    if (ex === 'sad' || ex === 'angry') return <path d="M -20 64 Q 0 48 20 64" fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
    return <path d="M -16 56 Q 0 62 16 56" fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
  })();
  const head = <g transform={`translate(0,-300) rotate(${idle * 3 + (ex === 'sad' ? 6 : 0)})`}>
    {kind === 'ntikuma' && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 34} -58 Q ${sd * 52} -120 ${sd * 30} -140 Q ${sd * 40} -100 ${sd * 14} -66 Z`} fill="#8E2A20" stroke={OUT} strokeWidth={5} />)}
    <ellipse cx={0} cy={0} rx={74} ry={80} fill={K.head} stroke={OUT} strokeWidth={SW} />
    {/* маска-узор */}
    <path d="M -62 -10 Q -40 -64 0 -70 Q 40 -64 62 -10 Q 30 -26 0 -24 Q -30 -26 -62 -10 Z" fill={K.mask} stroke={OUT} strokeWidth={3} opacity={0.95} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 64} 14 L ${sd * 36} 30 L ${sd * 60} 44`} stroke={K.mask2} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    {[-22, 0, 22].map((cx) => <circle key={cx} cx={cx} cy={-48} r={5} fill={K.mask2} stroke={OUT} strokeWidth={2} />)}
    {/* глаза */}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 28},4)`}>
      {blink ? <path d="M -16 0 Q 0 8 16 0" stroke={OUT} strokeWidth={5} fill="none" /> : <><ellipse cx={0} cy={0} rx={16} ry={18 * eyeOpen} fill={C.white} stroke={OUT} strokeWidth={3} /><circle cx={lx + 2} cy={2} r={kind === 'ntikuma' ? 9 : 7} fill={OUT} /><circle cx={lx + 4} cy={-1} r={2.5} fill={C.white} /></>}
      <path d={`M ${-20} ${-26 - (sd > 0 ? 0 : 0)} L 20 ${-26 + brow * sd * -0.5 - Math.abs(brow) * 0.2}`} transform={`scale(${sd},1)`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
    </g>)}
    {kind === 'anansi' && <g fill="none" stroke="#1A1714" strokeWidth={6}><circle cx={-28} cy={4} r={26} /><circle cx={28} cy={4} r={26} /><path d="M -3 0 Q 0 -6 3 0" /><path d="M -54 0 L -72 -6 M 54 0 L 72 -6" /><circle cx={-28} cy={4} r={26} stroke="#F4E3C1" strokeWidth={1.5} opacity={0.5} /></g>}
    {mouthD}
    {kind === 'aso' && <g><path d="M -78 -30 Q -60 -110 0 -112 Q 60 -110 78 -30 Q 40 -60 0 -58 Q -40 -60 -78 -30 Z" fill="#E07A1F" stroke={OUT} strokeWidth={5} /><path d="M -50 -70 L -30 -90 L -10 -70 L 10 -90 L 30 -70 L 50 -90" stroke="#2E7D32" strokeWidth={5} fill="none" /><path d="M 60 -80 Q 100 -110 90 -60" fill="#E07A1F" stroke={OUT} strokeWidth={4} /></g>}
    {p.sweat && <path d="M 70 -20 q 8 14 0 20 q -8 -6 0 -20 z" fill={C.skyLight} stroke={OUT} strokeWidth={3} transform={`translate(0,${(f % 30) * 0.8})`} />}
    {p.tears && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 30} ${26 + (f % 24)} q 6 10 0 14 q -6 -4 0 -14 z`} fill={C.skyLight} stroke={OUT} strokeWidth={2} />)}
  </g>;
  const it = p.item; const holdX = 0, holdY = -150;
  return <g transform={`translate(${p.x},${p.y + bob}) scale(${sc * (p.facing ?? 1)},${sc}) rotate(${p.rot ?? 0})`}>
    {(p.thread ?? 0) > 0 && <line x1={0} y1={-330} x2={0} y2={-330 - (p.thread ?? 0)} stroke="#F4F4F4" strokeWidth={3} opacity={0.9} />}
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="rgba(30,27,58,0.18)" />
    {legs.filter((l) => l.back).map((l) => <Leg key={l.key} pts={l.pts} c={K.leg} w={12} />)}
    {arms.filter((l) => l.back).map((l) => <Leg key={l.key} pts={l.pts} c={K.leg} w={12} />)}
    {legs.filter((l) => !l.back).map((l) => <Leg key={l.key} pts={l.pts} c={K.leg} w={13} />)}
    {/* брюшко + тело */}
    <ellipse cx={0} cy={-140} rx={92} ry={88} fill={K.body} stroke={OUT} strokeWidth={SW} />
    {K.vest && <g><path d="M -88 -170 Q -60 -232 0 -228 Q 60 -232 88 -170 L 80 -100 Q 0 -70 -80 -100 Z" fill={K.vest} stroke={OUT} strokeWidth={5} /><path d="M -76 -150 L -56 -170 L -36 -150 L -16 -170 L 4 -150 L 24 -170 L 44 -150 L 64 -170 L 80 -152" stroke="#F2C14E" strokeWidth={6} fill="none" /><path d="M -72 -118 L 72 -118" stroke="#2E7D32" strokeWidth={8} /><path d="M 0 -228 L 0 -84" stroke={OUT} strokeWidth={4} /></g>}
    {kind === 'ntikuma' && <g><path d="M -80 -150 Q 0 -120 80 -150 M -84 -120 Q 0 -90 84 -120" stroke="#F2B33D" strokeWidth={9} fill="none" /><path d="M -50 -96 L 50 -96" stroke={OUT} strokeWidth={5} strokeDasharray="10 10" /></g>}
    {kind === 'aso' && <path d="M -88 -160 Q 0 -120 88 -160 L 84 -110 Q 0 -80 -84 -110 Z" fill="#2E7D32" stroke={OUT} strokeWidth={4} opacity={0.9} />}
    {head}
    {it === 'pot' && <Pot x={holdX} y={holdY + 70} s={0.62} glow={p.potGlow ?? 0.6} />}
    {it === 'gourd' && <Gourd x={holdX + 20} y={holdY + 60} s={0.6} rot={-10} />}
    {it === 'banana' && <Banana x={130} y={-250} s={0.9} rot={-30} />}
    {it === 'leaf' && <BananaLeaf x={40} y={-400} s={1.1} rot={-20} />}
    {arms.filter((l) => !l.back).map((l) => <Leg key={l.key} pts={l.pts} c={K.leg} w={13} />)}
  </g>;
};
export const Anansi: React.FC<Omit<SpiderProps, 'kind'>> = (p) => <Spider {...p} kind="anansi" />;
export const Ntikuma: React.FC<Omit<SpiderProps, 'kind'>> = (p) => <Spider {...p} kind="ntikuma" />;
export const Aso: React.FC<Omit<SpiderProps, 'kind'>> = (p) => <Spider {...p} kind="aso" />;

// ─── Ньяме: огромный золотой лик в облаках + рука
export const Nyame: React.FC<{x: number; y: number; s?: number; talk?: boolean; smile?: number; eyes?: 'open' | 'closed' | 'wide'; laugh?: boolean}> = ({x, y, s = 1, talk, smile = 0, eyes = 'open', laugh}) => {
  const f = useCurrentFrame(); const m = useMouth(); const o = talk ? Math.min(1, m * 1.5) : laugh ? 0.5 + Math.abs(Math.sin(f * 0.4)) * 0.5 : 0;
  return <g transform={`translate(${x},${y + (laugh ? Math.sin(f * 0.8) * 4 : 0)}) scale(${s})`}>
    <circle r={420} fill="#FFE9A8" opacity={0.25} /><circle r={330} fill="#FFE9A8" opacity={0.25} />
    {Array.from({length: 24}).map((_, i) => { const a = (i / 24) * Math.PI * 2 + f * 0.004; return <path key={i} d={`M ${Math.cos(a) * 230} ${Math.sin(a) * 250} L ${Math.cos(a + 0.06) * 340} ${Math.sin(a + 0.06) * 360} L ${Math.cos(a + 0.13) * 230} ${Math.sin(a + 0.13) * 250} Z`} fill="#F7C948" stroke={OUT} strokeWidth={4} />; })}
    <ellipse rx={240} ry={270} fill="#E2A633" stroke={OUT} strokeWidth={SW + 2} />
    <path d="M -200 -60 Q -100 -40 0 -150 Q 100 -40 200 -60" stroke="#B87A1C" strokeWidth={8} fill="none" />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 90},-20)`}>
      {eyes === 'closed' ? <path d="M -40 0 Q 0 22 40 0" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" /> : <><ellipse rx={44} ry={eyes === 'wide' ? 36 : 26} fill="#FFF8E0" stroke={OUT} strokeWidth={6} /><circle cx={0} cy={4} r={16} fill={OUT} /><circle cx={5} cy={-2} r={5} fill={C.white} /></>}
      <path d="M -50 -48 Q 0 -66 50 -48" transform={`scale(${sd},1)`} stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>)}
    <path d="M -24 20 Q 0 70 24 20" stroke="#B87A1C" strokeWidth={7} fill="none" />
    {o > 0.05 ? <ellipse cx={0} cy={140} rx={70} ry={14 + o * 40} fill="#5A2A10" stroke={OUT} strokeWidth={6} /> : <path d={`M -70 130 Q 0 ${150 + smile * 40} 70 130`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />}
    {/* облачная борода */}
    {[-180, -90, 0, 90, 180].map((cx, i) => <circle key={cx} cx={cx} cy={250 + (i % 2) * 30} r={90} fill="#FDF6E8" stroke={OUT} strokeWidth={5} />)}
  </g>;
};
export const BigHand: React.FC<{x: number; y: number; s?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <path d="M -400 -60 Q -200 -90 -60 -70 L 120 -80 Q 160 -70 120 -50 L -20 -40 L 150 -40 Q 190 -20 150 0 L -20 0 L 140 10 Q 170 30 130 44 L -30 40 L 100 56 Q 120 76 90 84 L -60 80 Q -200 90 -400 60 Z" fill="#E2A633" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  <path d="M -60 -70 Q -40 -150 20 -170 Q 50 -170 40 -140 L -10 -60" fill="#E2A633" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  {children}
</g>;

// ─── Осебо — леопард (вид сбоку)
export const Osebo: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; pose?: 'stand' | 'walk' | 'run' | 'crouch' | 'sit' | 'jump' | 'claw'; expr?: 'calm' | 'angry' | 'shock' | 'smug'; talk?: boolean; rot?: number; wrapped?: number}> = ({x, y, s = 1, facing = 1, pose = 'stand', expr = 'calm', talk, rot = 0, wrapped = 0}) => {
  const f = useCurrentFrame(); const m = useMouth(); const o = talk ? Math.min(1, m * 1.6) : expr === 'angry' ? 0.6 : expr === 'shock' ? 0.5 : 0;
  const mv = pose === 'walk' || pose === 'run'; const ph = f * (pose === 'run' ? 0.5 : 0.25); const sw = mv ? Math.sin(ph) * (pose === 'run' ? 38 : 22) : 0;
  const low = pose === 'crouch' ? 50 : pose === 'sit' ? 0 : 0; const body = '#E3A83A'; const belly = '#F6E2B0';
  const leg = (lx: number, a: number, front: boolean) => { const r = (a * Math.PI) / 180; const len = pose === 'crouch' ? 70 : 110; const kx = lx + Math.sin(r) * len * 0.5; const ky = -len * 0.5 - low * 0.3; const fx = lx + Math.sin(r) * len; const fy = pose === 'jump' ? -40 : 0;
    return <g key={lx + (front ? 'f' : 'b')}><path d={`M ${lx} ${-len - low * 0.2} Q ${kx} ${ky} ${fx} ${fy}`} stroke={OUT} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={`M ${lx} ${-len - low * 0.2} Q ${kx} ${ky} ${fx} ${fy}`} stroke={front ? body : '#CC9230'} strokeWidth={26} fill="none" strokeLinecap="round" /><ellipse cx={fx + 8} cy={fy - 4} rx={20} ry={11} fill={front ? body : '#CC9230'} stroke={OUT} strokeWidth={4} />{pose === 'claw' && front && <path d={`M ${fx + 18} ${fy - 8} l 14 6 m -14 2 l 14 10`} stroke={C.white} strokeWidth={4} />}</g>; };
  const by = -150 + low; const spots = Array.from({length: 18}).map((_, i) => [(-150 + rnd(i * 3 + 1) * 280), by - 30 + rnd(i * 3 + 2) * 70]);
  const tail = `M -170 ${by - 10} Q -280 ${by + 20 + Math.sin(f * 0.1) * 30} -300 ${by - 80 + Math.sin(f * 0.1 + 1) * 30}`;
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s}) rotate(${rot})`}>
    {pose !== 'sit' && <ellipse cx={0} cy={4} rx={220} ry={16} fill="rgba(30,27,58,0.18)" />}
    <path d={tail} stroke={OUT} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={tail} stroke={body} strokeWidth={18} fill="none" strokeLinecap="round" />
    {leg(-120, -sw, false)}{leg(110, sw, false)}
    <path d={`M -180 ${by} Q -170 ${by - 70} -60 ${by - 64} Q 80 ${by - 76} 160 ${by - 50} Q 200 ${by} 150 ${by + 40} Q 0 ${by + 70} -150 ${by + 40} Q -190 ${by + 30} -180 ${by} Z`} fill={body} stroke={OUT} strokeWidth={SW} />
    <path d={`M -130 ${by + 40} Q 0 ${by + 66} 130 ${by + 40}`} stroke={belly} strokeWidth={16} fill="none" />
    {spots.map(([sx, sy], i) => <g key={i}><circle cx={sx} cy={sy} r={11} fill="none" stroke="#3A2414" strokeWidth={5} strokeDasharray="14 6" /><circle cx={sx} cy={sy} r={4} fill="#B4781F" /></g>)}
    {leg(-100, sw, true)}{leg(130, -sw, true)}
    <g transform={`translate(190,${by - 60}) rotate(${pose === 'crouch' ? 12 : 0})`}>
      {[-1, 1].map((sd) => <circle key={sd} cx={-20 + sd * 34} cy={-62} r={20} fill={body} stroke={OUT} strokeWidth={5} />)}
      <ellipse cx={0} cy={-10} rx={74} ry={62} fill={body} stroke={OUT} strokeWidth={SW} />
      <ellipse cx={44} cy={16} rx={40} ry={28} fill={belly} stroke={OUT} strokeWidth={4} />
      <path d="M 70 4 L 84 6 L 78 16 Z" fill="#4A2A1E" stroke={OUT} strokeWidth={3} />
      {[[-30, -30], [-50, 10], [-10, -46]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#3A2414" />)}
      <ellipse cx={30} cy={-20} rx={17} ry={expr === 'shock' ? 18 : 13} fill="#9BE05A" stroke={OUT} strokeWidth={4} /><ellipse cx={34} cy={-19} rx={4} ry={10} fill={OUT} />
      <path d={`M 6 ${expr === 'angry' ? -36 : -44} L 54 ${expr === 'angry' ? -32 : -46}`} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      {o > 0.05 ? <g><path d={`M 34 36 Q 60 ${40 + o * 30} 84 30`} fill="#6A1A1A" stroke={OUT} strokeWidth={4} /><path d="M 44 38 l 4 10 l 4 -10 M 70 36 l 4 10 l 4 -10" fill={C.white} stroke={OUT} strokeWidth={2} /></g> : <path d={expr === 'smug' ? 'M 40 36 Q 60 46 82 30' : 'M 44 38 Q 64 42 82 34'} stroke={OUT} strokeWidth={5} fill="none" />}
      {[-1, 0, 1].map((k) => <line key={k} x1={70} y1={22 + k * 8} x2={130} y2={14 + k * 16} stroke={OUT} strokeWidth={2.5} />)}
    </g>
    {wrapped > 0 && Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-190 + i * 50} ${by - 90} Q ${-160 + i * 50} ${by} ${-190 + i * 50 + 20} ${by + 80}`} stroke="#F4F4F4" strokeWidth={5} fill="none" opacity={wrapped} />)}
  </g>;
};
// глаза в темноте
export const NightEyes: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#9BE05A'}) => { const f = useCurrentFrame(); const bl = f % 110 < 4; return <g transform={`translate(${x},${y}) scale(${s})`}>{[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 34} cy={0} rx={22} ry={bl ? 2 : 14} fill={color} /><ellipse cx={sd * 34} cy={0} rx={30} ry={20} fill={color} opacity={0.2} />{!bl && <ellipse cx={sd * 34} cy={0} rx={4} ry={11} fill={OUT} />}</g>)}</g>; };

// ─── Онини — питон. mode: line (вдоль ветки), coil (клубок), wave (ползёт)
export const Onini: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; mode?: 'line' | 'coil' | 'wave' | 'hang'; len?: number; talk?: boolean; ties?: number; expr?: 'calm' | 'angry' | 'shock' | 'smug'; curl?: number; lift?: number}> = ({x, y, s = 1, facing = 1, mode = 'wave', len = 900, talk, ties = 0, expr = 'calm', curl = 0, lift = 0}) => {
  const f = useCurrentFrame(); const m = useMouth(); const o = talk ? Math.min(1, m * 1.6) : expr === 'angry' || expr === 'shock' ? 0.5 : 0;
  const N = 60; const pts: number[][] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    if (mode === 'coil') { const a = t * Math.PI * 5; const r = 40 + (1 - t) * 160; pts.push([Math.cos(a) * r, -Math.abs(Math.sin(a)) * r * 0.35 - (1 - t) * 10 - t * 40]); }
    else if (mode === 'hang') { pts.push([Math.sin(t * 9 + f * 0.05) * 20 * (1 - t), -len + t * len]); }
    else { const amp = mode === 'wave' ? 40 : 0; const tailCurl = t < 0.25 ? curl * Math.sin((0.25 - t) * 12) * 90 : 0; pts.push([t * len - len, Math.sin(t * 10 - f * 0.18) * amp * (mode === 'wave' ? 1 : 0) - tailCurl]); }
  }
  const head = pts[pts.length - 1]; const prev = pts[pts.length - 4]; const ang = Math.atan2(head[1] - prev[1], head[0] - prev[0]) * 180 / Math.PI;
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L ');
  const W = 54; const tongue = (f % 50) < 12;
  return <g transform={`translate(${x},${y - lift}) scale(${s * facing},${s})`}>
    <path d={d} stroke={OUT} strokeWidth={W + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#6B7A2E" strokeWidth={W} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#3E4A1A" strokeWidth={W * 0.5} fill="none" strokeDasharray="22 34" strokeLinejoin="round" />
    <path d={d} stroke="#C9B866" strokeWidth={W * 0.18} fill="none" strokeDasharray="8 48" strokeDashoffset={10} />
    {ties > 0 && Array.from({length: Math.round(ties * 9)}).map((_, i) => { const p = pts[Math.round(4 + i * (N - 8) / 8)]; return <g key={i}><rect x={p[0] - 8} y={p[1] - 36} width={16} height={72} rx={6} fill="#F4F4F4" stroke={OUT} strokeWidth={3} /></g>; })}
    <g transform={`translate(${head[0]},${head[1]}) rotate(${mode === 'hang' ? 90 : ang})`}>
      {tongue && <path d="M 80 4 L 120 4 L 132 -6 M 120 4 L 132 14" stroke="#C0392B" strokeWidth={5} fill="none" strokeLinecap="round" />}
      <path d={`M -10 -36 Q 60 -50 90 -10 Q 96 ${4 + o * 10} 90 ${10 + o * 24} Q 60 44 -10 36 Z`} fill="#6B7A2E" stroke={OUT} strokeWidth={SW} />
      {o > 0.05 && <path d={`M 40 8 L 92 ${10} L 88 ${10 + o * 22} Z`} fill="#6A1A1A" stroke={OUT} strokeWidth={3} />}
      <ellipse cx={46} cy={-18} rx={13} ry={expr === 'shock' ? 14 : 11} fill="#F2D33D" stroke={OUT} strokeWidth={4} /><ellipse cx={49} cy={-18} rx={3} ry={9} fill={OUT} />
      <path d={`M 30 ${expr === 'angry' ? -30 : expr === 'smug' ? -28 : -36} L 64 ${expr === 'angry' ? -26 : -34}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>;
};

// ─── Мморобо — шершни
export const Hornet: React.FC<{x: number; y: number; s?: number; name?: string; facing?: 1 | -1}> = ({x, y, s = 1, name = 'h', facing = 1}) => { const f = useCurrentFrame(); const w = Math.sin(f * 2.2 + hash(name) * 9) * 0.5 + 0.5; return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
  <ellipse cx={-4} cy={-22} rx={16} ry={9 + w * 5} fill="#E8F4FF" stroke={OUT} strokeWidth={2.5} opacity={0.8} transform="rotate(-25)" />
  <ellipse cx={0} cy={0} rx={24} ry={13} fill="#F2B23A" stroke={OUT} strokeWidth={3.5} /><path d="M -10 -12 L -10 12 M 2 -13 L 2 13" stroke={OUT} strokeWidth={6} />
  <circle cx={24} cy={-2} r={10} fill="#2B2731" stroke={OUT} strokeWidth={3} /><circle cx={28} cy={-4} r={3} fill="#E74C3C" /><path d="M -24 0 l -10 2" stroke={OUT} strokeWidth={3} />
</g>; };
// рой: k=0 вокруг (cx,cy) широко, k=1 собран в точку (tx,ty)
export const Swarm: React.FC<{x: number; y: number; n?: number; r?: number; tx?: number; ty?: number; k?: number; s?: number}> = ({x, y, n = 24, r = 220, tx, ty, k = 0, s = 0.9}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => {
  const a = rnd(i + 1) * Math.PI * 2 + f * (0.03 + rnd(i + 7) * 0.05) * (i % 2 ? 1 : -1); const rr = r * (0.4 + rnd(i + 3) * 0.6);
  const hx = x + Math.cos(a) * rr + Math.sin(f * 0.3 + i) * 12; const hy = y + Math.sin(a) * rr * 0.6 + Math.cos(f * 0.27 + i) * 10;
  const kk = Math.max(0, Math.min(1, k * 1.6 - (i / n) * 0.6));
  return <Hornet key={i} name={'h' + i} x={tx !== undefined ? hx + (tx - hx) * kk : hx} y={ty !== undefined ? hy + (ty - hy) * kk : hy} s={s * (1 - kk * 0.5)} facing={Math.cos(a) > 0 ? -1 : 1} />; })}</g>; };
export const Nest: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <line x1={0} y1={-30} x2={0} y2={10} stroke={OUT} strokeWidth={10} />
  <path d="M -90 60 Q -110 -10 0 0 Q 110 -10 90 60 Q 110 170 0 200 Q -110 170 -90 60 Z" fill="#B9B2A2" stroke={OUT} strokeWidth={SW} />
  {[40, 80, 120, 160].map((yy) => <path key={yy} d={`M ${-100 + Math.abs(yy - 100) * 0.3} ${yy} Q 0 ${yy + 24} ${100 - Math.abs(yy - 100) * 0.3} ${yy}`} stroke="#8C8576" strokeWidth={5} fill="none" />)}
  <ellipse cx={0} cy={186} rx={22} ry={12} fill="#3A342C" stroke={OUT} strokeWidth={3} />
</g>;

// ─── искры мудрости: летят от (x0,y0) к (x1,y1), k 0..1
export const WisdomSpark: React.FC<{x0: number; y0: number; x1: number; y1: number; k: number; s?: number}> = ({x0, y0, x1, y1, k, s = 1}) => { if (k <= 0 || k >= 1) return null; const f = useCurrentFrame(); const x = x0 + (x1 - x0) * k; const y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 220;
  return <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={-(x1 - x0) * 0.02 * i} cy={-(y1 - y0) * 0.02 * i + Math.sin(f * 0.6 + i) * 3} r={(14 - i * 3)} fill="#FFE27A" opacity={1 - i * 0.22} />)}<circle r={26} fill="#FFE27A" opacity={0.3} /><path d="M 0 -18 L 4 -4 L 18 0 L 4 4 L 0 18 L -4 4 L -18 0 L -4 -4 Z" fill={C.white} /></g>; };
// облачко «пусто в голове»
export const Forget: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y + Math.sin(f * 0.1) * 5}) scale(${s})`} opacity={0.9}><circle cx={-60} cy={20} r={10} fill={C.white} stroke={OUT} strokeWidth={3} /><circle cx={-35} cy={-5} r={16} fill={C.white} stroke={OUT} strokeWidth={3} /><ellipse cx={30} cy={-60} rx={80} ry={54} fill={C.white} stroke={OUT} strokeWidth={4} /><text x={30} y={-36} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={72} fill={C.ink}>?</text></g>; };

// ─── кенте и барабан
export const Kente: React.FC<{x: number; y: number; w?: number; h?: number; k?: number; tangled?: boolean}> = ({x, y, w = 420, h = 260, k = 1, tangled}) => {
  const cols = ['#F2C14E', '#2E7D32', '#C0392B', '#F2C14E', '#1E1B3A', '#2E7D32', '#F2C14E'];
  return <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h * k} fill="#F2C14E" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 7}).map((_, i) => <g key={i}><rect x={-w / 2 + (i * w) / 7} y={-h} width={w / 7} height={h * k} fill={cols[i]} stroke={OUT} strokeWidth={2} />
      {Array.from({length: Math.floor((h * k) / 40)}).map((__, j) => <rect key={j} x={-w / 2 + (i * w) / 7 + 6} y={-h + 8 + j * 40} width={w / 7 - 12} height={16} fill={(i + j) % 2 ? '#1E1B3A' : '#F4E3C1'} opacity={0.8} />)}</g>)}
    {tangled && <path d={`M ${-w / 2} ${-h / 2} q 60 -80 120 0 t 120 0 q 40 60 -60 40 q -80 -20 20 -80 t 140 40`} stroke="#C0392B" strokeWidth={6} fill="none" />}
  </g>;
};
export const TalkDrum: React.FC<{x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -60 -180 Q -20 -90 -60 0 L 60 0 Q 20 -90 60 -180 Z" fill="#8A5A2B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  {Array.from({length: 9}).map((_, i) => <line key={i} x1={-56 + i * 14} y1={-176} x2={-56 + i * 14 + (i - 4) * -2} y2={-4} stroke="#F4E3C1" strokeWidth={3} />)}
  <ellipse cx={0} cy={-180} rx={60} ry={14} fill="#E9D3A6" stroke={OUT} strokeWidth={5} />
  <g transform={`translate(70,-260) rotate(${-30 + hit * 40})`}><path d="M 0 0 Q 40 30 30 90" stroke={OUT} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M 0 0 Q 40 30 30 90" stroke="#6E4222" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
</g>;

// ─── люди деревни (Person с африканским обликом)
const AF = '#6B4226';
export const VLOOKS: Record<string, Look> = {
  griot: {skin: '#5A3820', coat: '#F4F0E6', coat2: '#E2C27A', hat: 'takiya', hatColor: '#F4F0E6', beard: 'white', pants: '#E6DDCB', boots: '#6E4222', belt: '#E2C27A'},
  weaver: {skin: AF, coat: '#E07A1F', coat2: '#2E7D32', hat: 'scarf', hatColor: '#2E7D32', hatColor2: '#F2C14E', dress: '#C0392B', belt: '#F2C14E', boots: '#3B2416'},
  farmer: {skin: '#5E3A22', coat: '#2E7D32', coat2: '#F2C14E', hat: 'none', pants: '#8A5A2B', boots: '#3B2416', belt: '#C0392B', beard: 'black'},
  elder: {skin: '#4E301C', coat: '#7A3B8C', coat2: '#F2C14E', hat: 'takiya', hatColor: '#F2C14E', beard: 'grey', pants: '#5B3A29', belt: '#F2C14E'},
  drummer: {skin: '#5E3A22', coat: '#C0392B', coat2: '#F2C14E', hat: 'none', pants: '#3B2416', belt: '#F2C14E'},
  woman: {skin: '#5E3A22', coat: '#2E7D32', coat2: '#F2C14E', hat: 'scarf', hatColor: '#E07A1F', dress: '#F2C14E', belt: '#C0392B'},
};
type VP = Omit<PersonProps, 'name' | 'look' | 'age'> & {who: keyof typeof VLOOKS; age?: PersonProps['age']};
export const Villager: React.FC<VP> = ({who, age, ...p}) => <Person name={who} look={VLOOKS[who]} age={age ?? (who === 'elder' || who === 'griot' ? 'old' : 'adult')} {...p} />;

// ═════════ ep07 ═════════
// қолтырауын (вид сбоку): sub — насколько погружён (1 = видны только глаза/ноздри); open — пасть; pot — горшок в пасти
export const Croc: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; sub?: number; open?: number; pot?: boolean; talk?: boolean; walk?: boolean; smile?: boolean}> = ({x, y, s = 1, facing = 1, sub = 0, open = 0, pot, talk, walk, smile}) => {
  const f = useCurrentFrame(); const m = useMouth(); const o = Math.max(open, talk ? Math.min(1, m * 1.4) * 0.5 : 0); const ja = o * 32;
  const body = '#5E7A3A'; const dark = '#3E5426'; const sw = walk ? Math.sin(f * 0.3) * 18 : 0;
  const tail = `M -260 -40 Q -420 ${-30 + Math.sin(f * 0.08) * 20} -560 ${-10 + Math.sin(f * 0.08 + 1) * 30}`;
  return <g transform={`translate(${x},${y + sub * 70}) scale(${s * facing},${s})`}>
    <path d={tail} stroke={OUT} strokeWidth={70} fill="none" strokeLinecap="round" /><path d={tail} stroke={body} strokeWidth={56} fill="none" strokeLinecap="round" />
    {[-180, 120].map((lx, i) => <path key={lx} d={`M ${lx} -20 l ${sw * (i ? 1 : -1)} 50 l 30 6`} stroke={OUT} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    <path d="M -280 -60 Q -100 -120 160 -80 L 230 -60 Q 240 0 180 10 L -260 0 Q -300 -30 -280 -60 Z" fill={body} stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-240 + i * 46} -92 l 14 -18 l 14 16`} fill={dark} stroke={OUT} strokeWidth={3} />)}
    <path d="M -240 -10 Q 0 6 200 -6" stroke="#B9C07A" strokeWidth={10} fill="none" />
    {/* голова: нижняя челюсть + верхняя (поворачивается) */}
    <g transform="translate(200,-40)">
      <path d="M 0 20 L 260 30 Q 280 40 260 50 L 0 50 Z" fill={body} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      {Array.from({length: 7}).map((_, i) => <path key={'l' + i} d={`M ${40 + i * 32} 30 l 8 -14 l 8 14`} fill={C.white} stroke={OUT} strokeWidth={2} />)}
      <g transform={`rotate(${-ja},0,10)`}>
        {pot && <Pot x={150} y={64} s={0.32} glow={1} />}
        <path d="M -10 -50 Q 40 -70 80 -50 L 270 -6 Q 290 10 270 24 L 0 24 Z" fill={body} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        {Array.from({length: 7}).map((_, i) => <path key={'u' + i} d={`M ${50 + i * 32} 24 l 8 ${14 + (smile ? 4 : 0)} l 8 -14`} fill={C.white} stroke={OUT} strokeWidth={2} />)}
        <ellipse cx={248} cy={-6} rx={12} ry={9} fill={dark} stroke={OUT} strokeWidth={3} />
        <ellipse cx={40} cy={-58} rx={26} ry={22} fill={body} stroke={OUT} strokeWidth={4} />
        <ellipse cx={42} cy={-62} rx={15} ry={12} fill="#F2D33D" stroke={OUT} strokeWidth={3} /><ellipse cx={44} cy={-62} rx={3} ry={10} fill={OUT} />
        <path d="M 16 -76 L 64 -72" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  </g>;
};
export const Bats: React.FC<{n?: number; x?: number; y?: number; w?: number; fly?: number}> = ({n = 8, x = 960, y = 120, w = 900, fly = 0}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const bx = x - w / 2 + rnd(i) * w + (fly ? Math.sin(f * 0.07 + i) * 120 : 0); const by = y + rnd(i + 9) * 60 + (fly ? Math.cos(f * 0.09 + i) * 60 : 0); const wv = fly ? Math.sin(f * 0.9 + i) * 14 : 0;
  return fly ? <path key={i} d={`M ${bx - 40} ${by + wv} Q ${bx - 20} ${by - 18} ${bx} ${by} Q ${bx + 20} ${by - 18} ${bx + 40} ${by + wv} Q ${bx} ${by + 14} ${bx - 40} ${by + wv} Z`} fill="#2A2230" stroke={OUT} strokeWidth={3} /> : <g key={i}><line x1={bx} y1={by - 30} x2={bx} y2={by - 10} stroke={OUT} strokeWidth={3} /><ellipse cx={bx} cy={by + 10} rx={14} ry={24} fill="#2A2230" stroke={OUT} strokeWidth={3} /></g>; })}</g>; };
// термиты: рой мелких рыжих точек вокруг (x,y)
export const Termites: React.FC<{x: number; y: number; r?: number; n?: number}> = ({x, y, r = 160, n = 60}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const a = rnd(i) * 6.28 + f * 0.05 * (i % 2 ? 1 : -1); const rr = r * Math.sqrt(rnd(i + 5)); return <ellipse key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr * 0.7} rx={6} ry={3.5} fill="#C8743A" stroke={OUT} strokeWidth={1.5} transform={`rotate(${a * 57},${x + Math.cos(a) * rr},${y + Math.sin(a) * rr * 0.7})`} />; })}</g>; };
export const Basket: React.FC<{x: number; y: number; s?: number; full?: boolean}> = ({x, y, s = 1, full}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {full && [-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={-80} r={30} fill="#F2A33D" stroke={OUT} strokeWidth={3} />)}
  <path d="M -90 -80 L 90 -80 L 70 0 L -70 0 Z" fill="#C99A5A" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  {[-60, -20, 20, 60].map((xx) => <line key={xx} x1={xx} y1={-78} x2={xx * 0.8} y2={-2} stroke="#8A6A2A" strokeWidth={4} />)}<path d="M -84 -50 L 84 -50 M -78 -24 L 78 -24" stroke="#8A6A2A" strokeWidth={4} />
</g>;
