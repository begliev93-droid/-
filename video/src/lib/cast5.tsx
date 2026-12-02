import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person, PersonProps} from './Puppet';
import {C, OUT, SW} from './theme';
import {hash, rnd} from './util';
import {LOOKS} from './cast';
type P = Omit<PersonProps, 'name' | 'look' | 'age'>;
// постаревший Төстік: седая борода, та же одежда
export const OldTostik: React.FC<P> = (p) => <Person name="tostik" look={{...LOOKS.tostik, beard: 'white'}} age="old" {...p} />;
// елік — косуля: рыже-бурая, белое «зеркальце», тонкие ноги, у самцов рожки; dark — қайқы қаракер (тёмная, прогнутая спина)
export const Elik: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; run?: boolean; drink?: number; dark?: boolean; horns?: boolean; name?: string; ears?: boolean; fat?: number}> = ({x, y, s = 1, facing = 1, run, drink = 0, dark, horns, name = 'el', ears, fat = 0}) => {
  const f = useCurrentFrame(); const h = hash(name); const ph = f * 0.55 + h * 9; const sw = run ? Math.sin(ph) * 32 : Math.sin(f * 0.05 + h * 5) * 2;
  const body = dark ? '#4A3426' : '#A8643A'; const belly = dark ? '#6A4E3A' : '#D8B48A';
  const leg = (lx: number, a: number) => { const r = (a * Math.PI) / 180; const kx = lx + Math.sin(r) * 34; const ky = -70 + Math.cos(r) * 34; return <g key={lx}><path d={`M ${lx} -78 L ${kx} ${ky} L ${kx + Math.sin(r * 0.4) * 36} ${ky + 36}`} stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${lx} -78 L ${kx} ${ky} L ${kx + Math.sin(r * 0.4) * 36} ${ky + 36}`} stroke={body} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };
  const hy = -150 + drink * 115; const hx = 92 + drink * 20; const back = dark ? 'M -70 -100 Q -10 -82 60 -104' : 'M -70 -104 Q -10 -118 60 -108';
  return <g transform={`translate(${x},${y - (run ? Math.abs(Math.sin(ph)) * 18 : 0)}) scale(${s * facing},${s})`}>
    {leg(-48, -sw)}{leg(40, sw)}
    <path d={`${back} Q 84 -96 74 -72 Q 10 ${-58 + fat * 18} -66 -68 Q -90 -84 -70 -104 Z`} fill={body} stroke={OUT} strokeWidth={SW} />
    <path d={`M -40 -66 Q 10 ${-56 + fat * 18} 60 -70`} stroke={belly} strokeWidth={10} fill="none" />
    <ellipse cx={-80} cy={-90} rx={14} ry={18} fill="#FFF8EC" stroke={OUT} strokeWidth={3} />
    {leg(-34, sw)}{leg(54, -sw)}
    <path d={`M 50 -100 L ${hx - 8} ${hy + 18} L ${hx + 10} ${hy + 26} L 74 -86 Z`} fill={body} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    <g transform={`translate(${hx},${hy}) rotate(${drink * 50})`}>
      <path d="M -14 -10 Q 4 -24 26 -8 L 44 12 Q 44 24 30 22 L -6 14 Z" fill={body} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={40} cy={16} r={5} fill={OUT} /><circle cx={12} cy={-4} r={5} fill={OUT} /><circle cx={13} cy={-6} r={1.6} fill={C.white} />
      <path d={`M -6 -14 L ${ears ? -30 : -22} ${ears ? -46 : -36} L 4 -18 Z`} fill={body} stroke={OUT} strokeWidth={3} />
      {horns && <path d="M 2 -18 l -4 -30 m 2 12 l 8 -8 M 10 -16 l 2 -28" stroke="#E9DFC6" strokeWidth={5} strokeLinecap="round" fill="none" />}
    </g></g>;
};
// стадо (позиции через rnd)
export const Herd: React.FC<{n?: number; x0: number; x1: number; y: number; s?: number; facing?: 1 | -1; run?: boolean; drink?: number; dx?: number}> = ({n = 14, x0, x1, y, s = 0.6, facing = 1, run, drink = 0, dx = 0}) => <g>{Array.from({length: n}).map((_, i) => {
  const xx = x0 + rnd(i + 3) * (x1 - x0) + dx; const yy = y + rnd(i + 51) * 80 - 40; return <Elik key={i} name={'h' + i} x={xx} y={yy} s={s * (0.85 + rnd(i + 9) * 0.3) * (1 + (yy - y) / 900)} facing={facing} run={run} drink={drink * (rnd(i + 17) > 0.3 ? 1 : 0.4)} horns={i % 4 === 0} />;
}).sort((a, b) => (a.props.y as number) - (b.props.y as number))}</g>;
// чёрный сундучок с золотой окантовкой; open — крышка
export const BlackChest: React.FC<{x: number; y: number; s?: number; open?: number; glow?: boolean}> = ({x, y, s = 1, open = 0, glow}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow && open > 0 && <ellipse cx={0} cy={-110} rx={130} ry={90} fill="#FFE08A" opacity={0.35 * open} />}
    <rect x={-90} y={-100} width={180} height={100} rx={8} fill="#1E1C22" stroke={OUT} strokeWidth={SW} />
    {[-60, 60].map((cx) => <rect key={cx} x={cx - 7} y={-100} width={14} height={100} fill={C.gold} stroke={OUT} strokeWidth={2.5} />)}
    <rect x={-14} y={-70} width={28} height={26} rx={4} fill={C.gold} stroke={OUT} strokeWidth={3} />
    <g transform={`translate(-90,-100) rotate(${-open * 70})`}><path d="M 0 0 Q 90 -40 180 0 Z" fill="#2A2830" stroke={OUT} strokeWidth={SW} /></g>
  </g>
);
// 9 сундуков, вложенных друг в друга: k = сколько уже открыто (0..8)
export const NineChests: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 0}) => <g>{Array.from({length: 9}).map((_, i) => {
  const s = 1 - i * 0.09; const shown = i >= k - 1 && i <= k; const xx = x + (i - k) * 0; return shown || i < k ? <BlackChest key={i} x={i < k ? x - 520 + i * 70 : xx} y={i < k ? y + 40 : y} s={i < k ? s * 0.55 : s * 1.2} open={i < k ? 1 : 0} /> : null;
})}</g>;
// золотой птенец-душа (маленький, светится)
export const GoldChick: React.FC<{x: number; y: number; s?: number; fly?: number; name?: string}> = ({x, y, s = 1, fly = 0, name = 'g'}) => {
  const f = useCurrentFrame(); const h = hash(name); const wing = fly ? Math.sin(f * 1.1 + h * 7) * 40 : 0; const b = Math.sin(f * 0.3 + h * 9) * 3;
  return <g transform={`translate(${x},${y + b}) scale(${s})`}>
    <circle r={34} fill="#FFE08A" opacity={0.35} />
    {fly > 0 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 8} -4 Q ${sd * 34} ${-22 - wing * 0.5} ${sd * 40} ${-2 + wing * 0.3} Q ${sd * 24} 6 ${sd * 8} 4 Z`} fill="#F2C440" stroke={OUT} strokeWidth={3} />)}
    <ellipse cx={0} cy={0} rx={20} ry={18} fill="#F6CF4A" stroke={OUT} strokeWidth={3.5} />
    <circle cx={6} cy={-5} r={3.5} fill={OUT} /><path d="M 17 -2 L 28 1 L 17 5 Z" fill="#E08A2A" stroke={OUT} strokeWidth={2} />
  </g>;
};
export const ChickFlock: React.FC<{x: number; y: number; n: number; spread?: number; s?: number; fly?: number}> = ({x, y, n, spread = 60, s = 0.9, fly = 0}) => <g>{Array.from({length: n}).map((_, i) => <GoldChick key={i} name={'gc' + i} x={x + (i % 3 - 1) * spread * 0.6 + (rnd(i) - 0.5) * 20} y={y - Math.floor(i / 3) * spread * 0.5} s={s} fly={fly} />)}</g>;
// бесік — казахская колыбель: полозья, дуга-ручка, расписные бока; baby — спелёнутый младенец
export const Besik: React.FC<{x: number; y: number; s?: number; rock?: boolean; baby?: boolean; cry?: boolean; angry?: boolean}> = ({x, y, s = 1, rock, baby = true, cry, angry}) => {
  const f = useCurrentFrame(); const r = rock ? Math.sin(f * 0.12) * 6 : 0;
  return <g transform={`translate(${x},${y}) scale(${s})`}><g transform={`rotate(${r},0,0)`}>
    <path d="M -170 0 Q 0 40 170 0" stroke="#7A4A22" strokeWidth={16} fill="none" strokeLinecap="round" />
    {[-120, 120].map((lx) => <line key={lx} x1={lx} y1={12} x2={lx} y2={-50} stroke="#7A4A22" strokeWidth={14} />)}
    <rect x={-150} y={-120} width={300} height={78} rx={10} fill="#A8642E" stroke={OUT} strokeWidth={SW} />
    {[-100, -40, 20, 80].map((cx) => <path key={cx} d={`M ${cx} -80 q 10 -18 20 0 q 10 18 20 0`} stroke={C.gold} strokeWidth={5} fill="none" />)}
    {baby && <g transform="translate(-30,-120)"><ellipse cx={30} cy={4} rx={90} ry={22} fill="#E9DFC6" stroke={OUT} strokeWidth={4} />
      <circle cx={-56} cy={-6} r={26} fill="#EDC29C" stroke={OUT} strokeWidth={4} />
      {cry ? <><path d="M -66 -12 l 8 4 M -50 -12 l -8 4" stroke={OUT} strokeWidth={3} /><ellipse cx={-58} cy={6} rx={7} ry={6 + Math.abs(Math.sin(f * 0.4)) * 4} fill={OUT} /><path d="M -72 -2 q -4 10 -2 18" stroke="#6FC3E0" strokeWidth={3} fill="none" /></>
        : angry ? <><path d="M -68 -16 l 10 5 M -46 -16 l -10 5" stroke={OUT} strokeWidth={3.5} /><circle cx={-63} cy={-6} r={3} fill={OUT} /><circle cx={-50} cy={-6} r={3} fill={OUT} /><path d="M -64 8 q 6 -5 12 0" stroke={OUT} strokeWidth={3} fill="none" /></>
        : <><path d="M -68 -6 q 5 3 10 0 M -54 -6 q 5 3 10 0" stroke={OUT} strokeWidth={3} fill="none" /></>}
      <path d="M -82 -18 Q -56 -44 -30 -18" fill="#C0392B" stroke={OUT} strokeWidth={3} /></g>}
    <path d="M -150 -120 Q 0 -260 150 -120" stroke="#7A4A22" strokeWidth={14} fill="none" />
  </g></g>;
};
// длинный кожаный пояс (40 құлаш) со шақпақом; points — путь
export const Belt: React.FC<{d: string; flint?: [number, number]; s?: number}> = ({d, flint, s = 1}) => <g>
  <path d={d} stroke={OUT} strokeWidth={18 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#8A5A2E" strokeWidth={11 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d={d} stroke="#B07A44" strokeWidth={2 * s} fill="none" strokeDasharray={`${10 * s} ${12 * s}`} />
  {flint && <Flint x={flint[0]} y={flint[1]} s={s} />}</g>;
// шақпақ: стальная скоба-кресало + кремень
export const Flint: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M -34 0 Q -34 -22 0 -22 Q 34 -22 34 0 L 26 0 Q 26 -14 0 -14 Q -26 -14 -26 0 Z" fill="#8E949E" stroke={OUT} strokeWidth={4} />
  <rect x={-30} y={-4} width={60} height={12} rx={4} fill="#5A5E66" stroke={OUT} strokeWidth={4} />
  <path d="M 30 10 L 52 4 L 58 22 L 36 28 Z" fill="#D8D2C4" stroke={OUT} strokeWidth={4} /></g>;
export const Sparks: React.FC<{x: number; y: number; at?: number; n?: number}> = ({x, y, at = 0, n = 10}) => {
  const f = useCurrentFrame() - at; if (f < 0 || f > 14) return null;
  return <g>{Array.from({length: n}).map((_, i) => { const a = rnd(i + at) * Math.PI * 2; const r = f * (6 + rnd(i + 5) * 8); return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r - f} r={4 - f * 0.25} fill={i % 2 ? '#FFD36B' : '#FFF4C0'} />; })}</g>;
};
// окаменение: любой узел становится серым камнем (k 0..1)
export const Stone: React.FC<{k: number; id: string; children: React.ReactNode}> = ({k, id, children}) => <g>
  <defs><filter id={id}><feColorMatrix type="saturate" values={String(1 - k)} /><feComponentTransfer><feFuncR type="linear" slope={1 - k * 0.25} intercept={k * 0.12} /><feFuncG type="linear" slope={1 - k * 0.25} intercept={k * 0.11} /><feFuncB type="linear" slope={1 - k * 0.25} intercept={k * 0.1} /></feComponentTransfer></filter></defs>
  <g filter={`url(#${id})`}>{children}</g></g>;
// торғын орамал — шёлковый малиновый платок; unwind 0..1 — разматывается спиралью
export const Oramal: React.FC<{x: number; y: number; s?: number; unwind?: number}> = ({x, y, s = 1, unwind = 0}) => {
  const f = useCurrentFrame(); const pts: string[] = [];
  for (let i = 0; i <= 30; i++) { const t = i / 30; const a = t * Math.PI * 4 * unwind + f * 0.05; const r = 20 + t * 220 * unwind; pts.push(`${Math.cos(a) * r} ${Math.sin(a) * r * 0.5 - t * 60 * unwind}`); }
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={'M ' + pts.join(' L ')} stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={'M ' + pts.join(' L ')} stroke="#C2185B" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={'M ' + pts.join(' L ')} stroke={C.gold} strokeWidth={2} fill="none" strokeDasharray="6 10" /></g>;
};
