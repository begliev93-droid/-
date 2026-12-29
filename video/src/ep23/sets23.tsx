// ep23 сахналары: Бұхара/Ташкент қабырғалары (2D және 3D), Сібірдегі ағаш бекініс (острог), қоршау лагері, мөр
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {Light20, T20} from '../lib/s2/world';
import type {O3} from '../ep21/sets21';

const INK = '#4A3420';
// қала қабырғасы: шикі кірпіш, дөңгелек мұнаралар, тісті жиек; city — Бұхара (биік Кәлән мұнарасы, көк күмбез) / Ташкент
export const CityWall: React.FC<{x: number; y: number; s?: number; w?: number; city?: 'bukhara' | 'tashkent'; gate?: number; defenders?: number; dmg?: number; seed?: number}> = ({x, y, s = 1, w = 1400, city = 'bukhara', gate = 1, defenders = 0, dmg = 0, seed = 1}) => {
  const f = useCurrentFrame(); const H = city === 'bukhara' ? 300 : 240; const wc = city === 'bukhara' ? '#C8A274' : '#BC9A70'; const nT = Math.max(2, Math.round(w / 300));
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* қабырға артындағы қала: күмбездер, мұнара */}
    {city === 'bukhara' ? <g><path d={`M ${w * 0.12 - 26} ${-H} L ${w * 0.12 - 18} ${-H - 380} L ${w * 0.12 + 18} ${-H - 380} L ${w * 0.12 + 26} ${-H} Z`} fill="#CBA676" stroke={INK} strokeWidth={3} />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={w * 0.12 - 22 + i * 0.4} y={-H - 40 - i * 38} width={44 - i * 0.8} height={7} fill={i % 3 ? '#B8925E' : '#2E8AB0'} />)}
      <path d={`M ${w * 0.12 - 30} ${-H - 380} L ${w * 0.12 + 30} ${-H - 380} L ${w * 0.12 + 24} ${-H - 420} L ${w * 0.12 - 24} ${-H - 420} Z`} fill="#A8845A" stroke={INK} strokeWidth={3} /></g> : null}
    {[[-0.3, 1.3, '#2E8AB0'], [0.32, 1, '#3A9AC0'], [-0.05, 0.8, '#C8A274']].map(([a, sc, c], i) => <g key={i} transform={`translate(${(a as number) * w},${-H + 10}) scale(${sc})`}>
      <rect x={-70} y={-60} width={140} height={60} fill="#D0AE80" stroke={INK} strokeWidth={3} /><path d="M -64 -60 Q -74 -180 0 -200 Q 74 -180 64 -60 Z" fill={c as string} stroke="#0E3A50" strokeWidth={3} />
      <path d="M -40 -90 Q -30 -160 -6 -186" stroke="#B8F0FA" strokeWidth={6} fill="none" opacity={0.4} /></g>)}
    {/* қабырға */}
    <path d={`M ${-w / 2} 0 L ${-w / 2 + 10} ${-H} L ${w / 2 - 10} ${-H} L ${w / 2} 0 Z`} fill={wc} stroke={INK} strokeWidth={4} />
    {Array.from({length: Math.floor(w / 46)}).map((_, i) => <rect key={i} x={-w / 2 + 14 + i * 46} y={-H - 26} width={26} height={28} fill={wc} stroke={INK} strokeWidth={2.5} />)}
    {Array.from({length: 8}).map((_, i) => <path key={'b' + i} d={`M ${-w / 2 + 20} ${-30 - i * 34} L ${w / 2 - 20} ${-30 - i * 34}`} stroke="#A8845A" strokeWidth={1.6} opacity={0.45} />)}
    {Array.from({length: 26}).map((_, i) => <rect key={'k' + i} x={-w / 2 + rnd(seed + i) * (w - 40)} y={-H + rnd(seed * 3 + i) * (H - 30)} width={18} height={8} fill="#A8845A" opacity={0.35} />)}
    {dmg > 0 && [0.22, -0.34].map((a, i) => <path key={'d' + i} d={`M ${a * w - 40} ${-H} L ${a * w - 20} ${-H + 70 * dmg} L ${a * w + 10} ${-H + 40 * dmg} L ${a * w + 40} ${-H}`} fill="#6A5038" opacity={0.8} />)}
    {/* мұнаралар */}
    {Array.from({length: nT + 1}).map((_, i) => { const tx = -w / 2 + (i * w) / nT; return <g key={'t' + i}><path d={`M ${tx - 58} 0 L ${tx - 50} ${-H - 60} L ${tx + 50} ${-H - 60} L ${tx + 58} 0 Z`} fill="#BC966A" stroke={INK} strokeWidth={4} />
      <path d={`M ${tx - 30} ${-H - 60} L ${tx - 30} 0`} stroke="#A07A50" strokeWidth={3} opacity={0.5} />{[-38, -12, 14, 40].map((d) => <rect key={d} x={tx + d - 10} y={-H - 84} width={20} height={26} fill="#BC966A" stroke={INK} strokeWidth={2.5} />)}
      <rect x={tx - 6} y={-H + 20} width={12} height={34} rx={6} fill="#2A1A10" /></g>; })}
    {/* қақпа */}
    <g><path d={`M -120 0 L -120 ${-H - 30} L 120 ${-H - 30} L 120 0 Z`} fill="#B48C60" stroke={INK} strokeWidth={4} /><path d="M -64 0 L -64 -150 Q 0 -230 64 -150 L 64 0 Z" fill="#2A1A10" />
      <g transform={`translate(0,${-150 * (1 - gate)})`}><path d="M -60 0 L -60 -150 Q 0 -224 60 -150 L 60 0 Z" fill="#6A4424" stroke="#2A160A" strokeWidth={3} opacity={gate} />{[-36, -12, 12, 36].map((d) => <path key={d} d={`M ${d} -4 L ${d} -170`} stroke="#3A2414" strokeWidth={3} opacity={gate} />)}</g>
      <path d="M -130 -150 Q 0 -260 130 -150" stroke="#2E8AB0" strokeWidth={14} fill="none" /></g>
    {/* қорғаушылар қабырға үстінде (басы, найза ұштары қозғалады) */}
    {defenders > 0 && Array.from({length: Math.round(18 * defenders)}).map((_, i) => { const dx = -w / 2 + 60 + ((i * 97) % (w - 120)); const bob = Math.sin(f * 0.12 + i) * 4;
      return <g key={'df' + i} transform={`translate(${dx},${-H - 22 + bob})`}><circle r={13} fill="#C89A72" stroke="#3A2414" strokeWidth={2} /><path d="M -14 -6 Q 0 -30 14 -6 Z" fill={i % 3 ? '#F2ECDC' : '#2A5A8A'} stroke="#3A2414" strokeWidth={2} />
        <path d={`M 18 12 L ${22 + Math.sin(f * 0.07 + i) * 6} -70`} stroke="#5A3A1E" strokeWidth={4} /><path d={`M ${22 + Math.sin(f * 0.07 + i) * 6} -70 l -5 -16 l 10 0 Z`} fill="#9AA2AC" /></g>; })}
  </g>;
};
export const Wall3d = (X: number, Z: number, sc = 1, o: Partial<React.ComponentProps<typeof CityWall>> = {}): O3 => ({X, Z, r: (p) => <CityWall x={p.x} y={p.y} s={p.k * sc} {...o} />});
// қарағай (қарлы)
export const Pine: React.FC<{x: number; y: number; s?: number; snow?: number; seed?: number}> = ({x, y, s = 1, snow = 1, seed = 1}) => { const f = useCurrentFrame(); const sw = Math.sin(f * 0.04 + seed) * 1.5;
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-9} y={-60} width={18} height={60} fill="#4A2E1A" />
    <g transform={`rotate(${sw},0,-60)`}>{[0, 1, 2, 3].map((i) => { const w = 120 - i * 26, yy = -40 - i * 70; return <g key={i}><path d={`M ${-w} ${yy} L 0 ${yy - 120} L ${w} ${yy} Z`} fill={['#1E3A2E', '#24443A', '#1A3428', '#2A4A3A'][(i + seed) % 4]} stroke="#0E1E16" strokeWidth={3} />
      {snow > 0 && <path d={`M ${-w} ${yy} Q ${-w * 0.5} ${yy - 22} 0 ${yy - 8} Q ${w * 0.5} ${yy - 22} ${w} ${yy} Q ${w * 0.4} ${yy - 8} 0 ${yy + 4} Q ${-w * 0.4} ${yy - 8} ${-w} ${yy} Z`} fill="#F4F8FC" opacity={0.9 * snow} />}</g>; })}</g></g>; };
// ағаш бекініс (острог): бөрене қамал, екі мұнара, ішінде шіркеу күмбезі (ағаш), түтін
export const Ostrog: React.FC<{x: number; y: number; s?: number; build?: number; smoke?: boolean}> = ({x, y, s = 1, build = 1, smoke = true}) => { const f = useCurrentFrame(); const n = 34; const shown = Math.round(n * build);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {smoke && [-200, 120].map((a, i) => Array.from({length: 5}).map((_, j) => { const t = ((f * 0.6 + j * 40 + i * 20) % 200) / 200; return <circle key={i + '' + j} cx={a + t * 80} cy={-260 - t * 260} r={20 + t * 40} fill="#C8CCD4" opacity={0.45 * (1 - t)} />; }))}
    <g><path d="M -80 -240 L -80 -330 L 80 -330 L 80 -240 Z" fill="#7A5A3A" stroke="#2A1A0E" strokeWidth={3} /><path d="M -96 -330 L 0 -400 L 96 -330 Z" fill="#5A3E26" stroke="#2A1A0E" strokeWidth={3} /><path d="M 0 -400 L 0 -470 M -18 -446 L 18 -446" stroke="#2A1A0E" strokeWidth={6} />
      <path d="M -96 -330 Q -48 -352 0 -380 Q 48 -352 96 -330" stroke="#F4F8FC" strokeWidth={8} fill="none" /></g>
    {Array.from({length: shown}).map((_, i) => { const lx = -n * 13 + i * 26; const h = 200 + (i % 3) * 8; return <g key={i}><path d={`M ${lx - 12} 0 L ${lx - 12} ${-h} L ${lx} ${-h - 22} L ${lx + 12} ${-h} L ${lx + 12} 0 Z`} fill={i % 2 ? '#8A6A44' : '#7A5A3A'} stroke="#2A1A0E" strokeWidth={2.4} />
      <path d={`M ${lx - 12} ${-h} L ${lx} ${-h - 22} L ${lx + 12} ${-h}`} stroke="#F4F8FC" strokeWidth={5} fill="none" /></g>; })}
    {build >= 1 && [-n * 13, n * 13].map((tx, i) => <g key={'tw' + i}><rect x={tx - 50} y={-330} width={100} height={330} fill="#7A5A3A" stroke="#2A1A0E" strokeWidth={3} />{Array.from({length: 11}).map((_, k) => <path key={k} d={`M ${tx - 50} ${-k * 30} L ${tx + 50} ${-k * 30}`} stroke="#4A3220" strokeWidth={2} />)}
      <path d={`M ${tx - 66} -330 L ${tx} -420 L ${tx + 66} -330 Z`} fill="#5A3E26" stroke="#2A1A0E" strokeWidth={3} /><path d={`M ${tx - 66} -330 Q ${tx} -360 ${tx + 66} -330`} stroke="#F4F8FC" strokeWidth={8} fill="none" /><rect x={tx - 16} y={-280} width={32} height={22} fill="#1A1008" /></g>)}
    <path d={`M -60 0 L -60 -150 L 60 -150 L 60 0 Z`} fill="#3A2414" opacity={build >= 1 ? 1 : 0} />
    <path d={`M ${-n * 13 - 140} 6 Q 0 -14 ${n * 13 + 140} 6 L ${n * 13 + 140} 30 L ${-n * 13 - 140} 30 Z`} fill="#F2F5F8" /></g>; };
export const Ostrog3d = (X: number, Z: number, sc = 1, build = 1): O3 => ({X, Z, r: (p) => <Ostrog x={p.x} y={p.y} s={p.k * sc} build={build} />});
export const Pine3d = (X: number, Z: number, sc = 1, seed = 1): O3 => ({X, Z, r: (p) => <Pine x={p.x} y={p.y} s={p.k * sc} seed={seed} />});
// шана (ат жегілген) — 2D
export const Sledge: React.FC<{x: number; y: number; s?: number; dir?: 1 | -1; load?: boolean}> = ({x, y, s = 1, dir = 1, load = true}) => <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
  <path d="M -150 0 L 140 0 Q 190 0 196 -40" stroke="#4A2E18" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M -130 -12 L 130 -12 L 120 -60 L -120 -60 Z" fill="#8A6A44" stroke="#2A1A0E" strokeWidth={3} />
  {[-90, 0, 90].map((a) => <path key={a} d={`M ${a} 0 L ${a} -14`} stroke="#4A2E18" strokeWidth={6} />)}{load && <path d="M -110 -60 Q -60 -120 0 -110 Q 70 -126 110 -60 Z" fill="#5A4A3A" stroke="#2A1A0E" strokeWidth={3} />}</g>;
// мөр (хатқа басылатын): алтын сабы, қызыл балауыз
export const Seal: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -12 -70 L 12 -70 L 16 -10 L -16 -10 Z" fill="#B8963A" stroke="#5A3E14" strokeWidth={3} /><circle cx={0} cy={-78} r={14} fill="#D9AE4A" stroke="#5A3E14" strokeWidth={3} /><rect x={-24} y={-12} width={48} height={14} rx={4} fill="#8A6A2A" stroke="#5A3E14" strokeWidth={3} /></g>;
// бос тақ (Абдолладан кейін)
export const EmptyThrone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -150 0 L -150 -330 Q 0 -420 150 -330 L 150 0 Z" fill="#7A1E2A" stroke="#3A0A10" strokeWidth={5} />
  <path d="M -120 -40 L 120 -40 L 120 -150 L -120 -150 Z" fill="#A8323E" stroke="#3A0A10" strokeWidth={4} /><path d="M -150 -330 Q 0 -420 150 -330" stroke="#D9AE4A" strokeWidth={10} fill="none" /><path d="M -170 0 L 170 0 L 170 30 L -170 30 Z" fill="#5A3A22" stroke="#2A160A" strokeWidth={4} /></g>;
// қоршау түтіні мен шаңы (кадрдың алдыңғы қабаты)
export const BattleHaze: React.FC<{k?: number; id: string}> = ({k = 1, id}) => { const f = useCurrentFrame();
  return <g opacity={k}><defs><filter id={`${id}bh`}><feGaussianBlur stdDeviation={24} /></filter></defs><g filter={`url(#${id}bh)`}>{Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={(i * 260 + f * (0.6 + rnd(i) * 0.6)) % 2300 - 200} cy={720 + rnd(i * 3) * 260} rx={240} ry={70} fill={i % 2 ? '#C8B08A' : '#8A7A6A'} opacity={0.4} />)}</g></g>; };
export {Light20};
export type {T20};
