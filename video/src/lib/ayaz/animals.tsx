// «Аяз би»: шынайы ат (бүйірден, 4 тактілі жүріс), аттың басы (алдынан), қазақы қой
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {hash} from '../util';
import {INK} from './human';

type Pt = [number, number];
const rad = (a: number) => (a * Math.PI) / 180;
const end = (p: Pt, a: number, L: number): Pt => [p[0] + Math.sin(rad(a)) * L, p[1] + Math.cos(rad(a)) * L];
const seg = (p1: Pt, p2: Pt, w1: number, w2: number) => {
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
  const a = [p1[0] + nx * w1 / 2, p1[1] + ny * w1 / 2], b = [p2[0] + nx * w2 / 2, p2[1] + ny * w2 / 2], c = [p2[0] - nx * w2 / 2, p2[1] - ny * w2 / 2], d = [p1[0] - nx * w1 / 2, p1[1] - ny * w1 / 2];
  return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} A ${w2 / 2} ${w2 / 2} 0 0 0 ${c[0]} ${c[1]} L ${d[0]} ${d[1]} A ${w1 / 2} ${w1 / 2} 0 0 0 ${a[0]} ${a[1]} Z`;
};
const SW = 3;

export type HorseP = {x: number; y: number; s?: number; facing?: 1 | -1; coat?: string; dark?: string; mane?: string; blaze?: boolean; socks?: boolean;
  walk?: number; head?: number; snort?: number; saddle?: 'kz' | 'none'; bridle?: boolean; reins?: 'down' | 'up' | 'none'; name?: string; eyeClosed?: boolean; tailSwish?: number; phase?: number; felt?: number};
// ат (оңға қарайды). Шоқтығы ≈ 370 px (s=1), адам ≈ 440 px.
export const Horse: React.FC<HorseP> = (p) => {
  const f = useCurrentFrame() + (p.phase ?? 0); const h = hash(p.name ?? 'horse');
  const coat = p.coat ?? '#5A3A26', dark = p.dark ?? '#2A1A12', mane = p.mane ?? '#1A110C';
  const w = p.walk ?? 0; const ph = (f * 0.09 * w + h * 3) % (Math.PI * 2); // бір цикл ≈ 2.3 с
  // 4 такт: артқы сол 0, алдыңғы сол 0.25, артқы оң 0.5, алдыңғы оң 0.75
  const legA = (off: number, front: boolean) => { if (!w) return {sw: front ? 2 : -2, fl: 0}; const t = ((ph / (Math.PI * 2) + off) % 1 + 1) % 1;
    if (t < 0.62) return {sw: 16 - (t / 0.62) * 32, fl: 0}; const q = (t - 0.62) / 0.38; return {sw: -16 + q * 32, fl: Math.sin(q * Math.PI) * (front ? 70 : 50)}; };
  const bob = w ? Math.sin(ph * 4) * 2.5 : 0;
  const hd = (p.head ?? 0) + (w ? Math.sin(ph * 2) * 4 : Math.sin(f * 0.04 + h * 5) * 2) + (p.snort ? -8 * p.snort : 0);
  const Leg: React.FC<{segs: [Pt, Pt, number, number][]; joints: [Pt, number][]; c: string; hoof: Pt; hr: number; sock?: number}> = ({segs, joints, c, hoof, hr, sock}) => <g>
    {segs.map(([a, b, w1, w2], i) => <path key={'o' + i} d={seg(a, b, w1, w2)} fill={INK} stroke={INK} strokeWidth={SW * 2} />)}
    {joints.map(([q, r], i) => <circle key={'oj' + i} cx={q[0]} cy={q[1]} r={r} fill={INK} stroke={INK} strokeWidth={SW * 2} />)}
    {segs.map(([a, b, w1, w2], i) => <path key={'f' + i} d={seg(a, b, w1, w2)} fill={sock !== undefined && i >= sock ? '#EEE8DC' : c} />)}
    {joints.map(([q, r], i) => <circle key={'fj' + i} cx={q[0]} cy={q[1]} r={r} fill={c} />)}
    <path d={seg(segs[0][0], segs[0][1], segs[0][2] * 0.4, segs[0][3] * 0.3)} fill="#000" opacity={0.07} />
    <g transform={`translate(${hoof[0]},${hoof[1]}) rotate(${hr})`}><path d="M -12 -8 L 12 -8 L 18 10 L -14 10 Z" fill="#2B2420" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {(p.felt ?? 0) > 0 && <g opacity={Math.min(1, (p.felt ?? 0) * 1.6)}><path d={`M -20 14 Q -24 ${-10 - 34 * (p.felt ?? 0)} -14 ${-14 - 36 * (p.felt ?? 0)} L 16 ${-14 - 36 * (p.felt ?? 0)} Q 26 ${-10 - 34 * (p.felt ?? 0)} 24 14 Q 2 20 -20 14 Z`} fill="#D9CBA8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -16 4 Q 2 8 20 4" stroke="#B8A880" strokeWidth={2} fill="none" />
        {(p.felt ?? 0) > 0.7 && <path d={`M -18 ${-6 - 30 * (p.felt ?? 0)} Q 2 ${-2 - 30 * (p.felt ?? 0)} 22 ${-6 - 30 * (p.felt ?? 0)}`} stroke="#6A4A2A" strokeWidth={4} fill="none" />}</g>}</g></g>;
  // алдыңғы аяқ: иық → шынтақ → тізе → жіліншік → ширатылу → бақай
  const front = (x: number, A: {sw: number; fl: number}, far: boolean) => { const top: Pt = [x + 10, -300]; const el: Pt = [x + A.sw * 0.6, -215]; const kn = end(el, A.sw, 90); const fe = end(kn, A.sw - A.fl, 86); const pa = A.sw - A.fl * 1.2 + 28; const ho = end(fe, pa, 26);
    return <Leg c={far ? dark : coat} segs={[[top, el, 80, 54], [el, kn, 52, 28], [kn, fe, 22, 19], [fe, ho, 19, 18]]} joints={[[kn, 15], [fe, 12]]} hoof={ho} hr={-(pa - 28) * 0.6} sock={p.socks && !far ? 2 : undefined} />; };
  // артқы аяқ: сан → тізе (stifle) → сирақ → тілерсек (артқа) → жіліншік → бақай
  const hind = (x: number, A: {sw: number; fl: number}, far: boolean) => { const hp: Pt = [x, -320]; const st = end(hp, A.sw * 0.7 + 15, 92); const hk = end(st, A.sw * 0.8 - 26 - A.fl * 0.4, 112); const fe = end(hk, A.sw + 8 - A.fl, 92); const pa = A.sw - A.fl * 1.1 + 30; const ho = end(fe, pa, 26);
    return <Leg c={far ? dark : coat} segs={[[hp, st, 110, 70], [st, hk, 60, 30], [hk, fe, 23, 19], [fe, ho, 19, 18]]} joints={[[hk, 16], [fe, 12]]} hoof={ho} hr={-(pa - 30) * 0.6} />; };
  const body = 'M 178 -300 Q 172 -232 112 -204 Q 20 -192 -60 -204 Q -122 -212 -150 -240 Q -204 -262 -214 -322 Q -206 -378 -150 -388 Q -100 -390 -40 -368 Q 20 -360 82 -388 Q 146 -382 178 -300 Z';
  const tw = Math.sin(f * 0.08 + h * 4) * 6 + (p.tailSwish ?? 0) * Math.sin(f * 0.4) * 20;
  return <g transform={`translate(${p.x},${p.y + bob * (p.s ?? 1)}) scale(${(p.s ?? 1) * (p.facing ?? 1)},${p.s ?? 1})`}>
    <ellipse cx={-10} cy={4} rx={230} ry={14} fill="rgba(20,12,6,0.22)" />
    {hind(-158, legA(0.5, false), true)}{front(100, legA(0.75, true), true)}{hind(-148, legA(0, false), false)}{front(112, legA(0.25, true), false)}
    {/* құйрық */}
    <path d={`M -200 -350 Q ${-250 + tw * 0.3} -300 ${-246 + tw} -170 Q ${-240 + tw} -120 ${-226 + tw} -110 Q -222 -200 -192 -330 Z`} fill={mane} stroke={INK} strokeWidth={SW} />
    <path d={body} fill={coat} stroke={INK} strokeWidth={SW} />
    <path d="M -150 -240 Q -40 -218 120 -222 Q 40 -196 -60 -204 Q -122 -212 -150 -240 Z" fill="#000" opacity={0.18} /><path d="M 60 -370 Q 120 -330 150 -250" stroke="#000" strokeWidth={16} opacity={0.08} fill="none" />
    <path d="M -175 -300 Q -150 -360 -100 -366" stroke="rgba(255,255,255,0.12)" strokeWidth={10} fill="none" />
    {/* ер-тұрман: қазақы ер (биік қас), тоқым, айыл */}
    {p.saddle === 'kz' && <g>
      <path d="M -95 -372 Q -20 -356 60 -372 L 66 -300 Q -20 -285 -100 -300 Z" fill="#7A1E24" stroke={INK} strokeWidth={SW} />
      <path d="M -95 -312 Q -20 -298 66 -312" stroke="#D4B050" strokeWidth={4} fill="none" />
      <path d="M -70 -372 Q -70 -404 -56 -404 L -44 -380 Q 0 -372 26 -380 L 36 -412 Q 52 -410 48 -372 Q 0 -360 -70 -372 Z" fill="#6E4A2A" stroke={INK} strokeWidth={SW} />
      <circle cx={-56} cy={-400} r={4} fill="#C8CED6" stroke={INK} strokeWidth={1.2} /><circle cx={40} cy={-406} r={4} fill="#C8CED6" stroke={INK} strokeWidth={1.2} />
      <path d="M -10 -360 L -2 -226" stroke="#3A2618" strokeWidth={8} /><path d="M -2 -300 L 4 -250" stroke="#9AA0A8" strokeWidth={2} />
      <path d="M -10 -340 Q 0 -300 -4 -250" stroke={INK} strokeWidth={3} fill="none" /><rect x={-18} y={-252} width={26} height={8} rx={3} fill="#9AA0A8" stroke={INK} strokeWidth={1.5} /></g>}
    {/* мойын мен бас */}
    <g transform={`rotate(${hd},130,-330)`}>
      <path d="M 70 -386 Q 136 -470 196 -522 L 238 -505 Q 232 -440 206 -386 Q 190 -330 178 -290 Q 120 -300 70 -386 Z" fill={coat} stroke={INK} strokeWidth={SW} />
      <path d="M 120 -380 Q 160 -440 200 -495" stroke="#000" strokeWidth={14} opacity={0.12} fill="none" />
      {/* жал */}
      <path d={`M 88 -386 Q 120 -470 190 -528 Q 196 -516 202 -512 Q ${150 + Math.sin(f * 0.1) * 3} -450 ${112} -372 Z`} fill={mane} stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${110 + i * 16} ${-400 - i * 24} q -10 14 -14 30`} stroke={mane} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {/* бас */}
      <g transform="translate(212,-512)">
        <path d="M -20 -8 Q 0 -30 28 -18 L 102 70 Q 116 92 100 104 Q 84 114 66 104 L 52 92 Q 14 50 -8 30 Q -30 10 -20 -8 Z" fill={coat} stroke={INK} strokeWidth={SW} />
        <path d="M 60 96 Q 80 110 100 104 Q 112 96 106 80" fill="#3A2A22" opacity={0.6} />
        {p.blaze && <path d="M 22 -16 Q 34 -8 40 10 L 92 72 Q 100 84 96 94 L 88 86 L 34 20 Q 24 2 22 -16 Z" fill="#F2EEE6" stroke={INK} strokeWidth={1.5} />}
        {/* құлақ */}
        <path d="M -8 -14 L -6 -54 L 12 -20 Z" fill={coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><path d="M 6 -18 L 14 -52 L 22 -16 Z" fill={dark} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* кекіл */}
        <path d="M -4 -20 Q 22 -26 30 0 Q 16 -6 8 2 Q 4 -10 -4 -20 Z" fill={mane} stroke={INK} strokeWidth={1.8} />
        {/* көз (сау, жалтыр) */}
        {p.eyeClosed ? <path d="M 18 22 q 8 4 16 0" stroke={INK} strokeWidth={3} fill="none" /> : <g><ellipse cx={26} cy={20} rx={9} ry={7} fill="#1A0E08" stroke={INK} strokeWidth={2} transform="rotate(40,26,20)" /><circle cx={28} cy={17} r={2.4} fill="#FFFFFF" /></g>}
        <path d="M 14 14 Q 26 8 38 16" stroke={INK} strokeWidth={1.8} fill="none" />
        {/* танау, ауыз */}
        <path d="M 90 78 q 8 -4 10 6" stroke={INK} strokeWidth={2.6} fill="none" />
        <path d="M 66 100 Q 80 104 92 102" stroke={INK} strokeWidth={2} fill="none" />
        <path d="M 4 28 Q 40 60 60 92" stroke="#000" strokeWidth={10} opacity={0.1} fill="none" />
        {/* жүген */}
        {p.bridle !== false && <g fill="none" stroke="#3A2416" strokeWidth={6}><path d="M 0 -12 L 36 66" /><path d="M 2 -6 Q -14 18 -2 40" /><path d="M 32 58 Q 60 52 86 66" /><path d="M 54 78 L 72 96" /><circle cx={70} cy={96} r={6} stroke="#A0A6AE" strokeWidth={3} />
          {p.reins !== 'none' && <path d={p.reins === 'up' ? 'M 70 96 Q 30 140 -60 120' : 'M 70 96 Q 60 200 10 250'} stroke="#3A2416" strokeWidth={4} />}</g>}
      </g>
    </g>
  </g>;
};

// аттың басы алдынан (ірі план): екі көз де сау. cover: 0..1 — алақандар көзді жабады
export const HorseFace: React.FC<{x: number; y: number; s?: number; coat?: string; mane?: string; blaze?: boolean; eyesShine?: number; blink?: boolean}> = ({x, y, s = 1, coat = '#5A3A26', mane = '#1A110C', blaze = true, eyesShine = 0, blink}) => {
  const f = useCurrentFrame(); const ear = Math.sin(f * 0.05) * 4;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M -120 -250 L -150 -360 L -86 -280 Z`} fill={coat} stroke={INK} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${-ear},-110,-270)`} />
    <path d={`M 120 -250 L 150 -360 L 86 -280 Z`} fill={coat} stroke={INK} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${ear},110,-270)`} />
    <path d="M -132 -268 L -142 -330 L -106 -282 Z M 132 -268 L 142 -330 L 106 -282 Z" fill="#2A1A12" />
    <path d="M -150 -236 Q -160 -300 0 -304 Q 160 -300 150 -236 Q 156 -150 140 -70 Q 118 20 84 110 Q 72 170 84 240 Q 92 300 40 318 Q 0 328 -40 318 Q -92 300 -84 240 Q -72 170 -84 110 Q -118 20 -140 -70 Q -156 -150 -150 -236 Z" fill={coat} stroke={INK} strokeWidth={4} />
    <path d="M -150 -236 Q -156 -150 -140 -70 Q -118 20 -84 110 L -60 110 Q -100 -20 -112 -240 Z" fill="#000" opacity={0.15} />
    <path d="M -84 110 Q -72 170 -84 240 Q -60 270 -40 250 Q -50 180 -60 110 Z" fill="#000" opacity={0.12} />
    {blaze && <path d="M -30 -250 Q 0 -272 30 -250 L 20 -120 Q 12 0 16 140 Q 22 230 14 300 L -14 300 Q -22 230 -16 140 Q -12 0 -20 -120 Z" fill="#F2EEE6" stroke={INK} strokeWidth={2} />}
    <path d="M -90 -300 Q -40 -340 0 -300 Q 40 -340 90 -300 Q 60 -230 30 -210 Q 0 -250 -30 -210 Q -60 -230 -90 -300 Z" fill={mane} stroke={INK} strokeWidth={3} />
    {/* көздер: екеуі де сау, жалтыр */}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 140},-130)`}>
      {blink ? <path d={`M -18 0 q 18 10 36 0`} stroke={INK} strokeWidth={4} fill="none" /> : <g><ellipse rx={20} ry={26} fill="#1A0E08" stroke={INK} strokeWidth={3} transform={`rotate(${sd * -20})`} /><ellipse cx={sd * -5} cy={-8} rx={6} ry={8} fill="#FFFFFF" opacity={0.85 + eyesShine * 0.15} />
        {eyesShine > 0 && <circle cx={sd * -5} cy={-8} r={14 * eyesShine} fill="#FFFFFF" opacity={0.25 * eyesShine} />}</g>}
      <path d={`M ${-26} -26 Q 0 -44 26 -26`} stroke={INK} strokeWidth={3} fill="none" transform={`scale(${sd},1)`} /></g>)}
    {/* танау */}
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 40} 230 q ${sd * 24} 10 ${sd * 16} 44 q ${-sd * 12} -6 ${-sd * 16} -40`} fill="#2A1A12" stroke={INK} strokeWidth={3} />)}
    <path d="M -50 300 Q 0 322 50 300" stroke={INK} strokeWidth={3} fill="none" />
    {/* жүген */}
    <g fill="none" stroke="#3A2416" strokeWidth={10}><path d="M -146 -206 Q 0 -236 146 -206" /><path d="M -100 60 Q 0 84 100 60" /><path d="M -146 -206 L -100 60 M 146 -206 L 100 60" /><path d="M -100 60 L -84 250 M 100 60 L 84 250" /></g>
    {[-1, 1].map((sd) => <circle key={sd} cx={sd * 86} cy={256} r={12} fill="none" stroke="#A0A6AE" strokeWidth={5} />)}
  </g>;
};

// қазақы құйрықты қой (бүйірден)
export const Sheep: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; c?: string; head?: string; walk?: number; graze?: number; name?: string}> = ({x, y, s = 1, facing = 1, c = '#E2D6BE', head = '#6A4A32', walk = 0, graze = 0, name = 'q'}) => {
  const f = useCurrentFrame(); const h = hash(name); const ph = f * 0.25 * walk + h * 9;
  const lg = (lx: number, o: number) => { const a = walk ? Math.sin(ph + o) * 16 : 0; const [ex, ey] = end([lx, -50], a, 50); return <path key={lx} d={`M ${lx} -50 L ${ex} ${ey}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />; };
  const hy = graze ? 30 * graze : Math.sin(f * 0.05 + h * 7) * 3;
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={2} rx={62} ry={7} fill="rgba(20,12,6,0.18)" />
    {lg(-36, 0)}{lg(30, Math.PI)}
    <path d="M -70 -86 Q -84 -60 -66 -42 Q -54 -36 -50 -56 Z" fill={c} stroke={INK} strokeWidth={2.5} />
    <path d="M -60 -70 Q -64 -112 -20 -114 Q 30 -120 56 -100 Q 74 -82 60 -56 Q 40 -40 -10 -42 Q -56 -42 -60 -70 Z" fill={c} stroke={INK} strokeWidth={2.5} />
    {[[-30, -96], [-4, -104], [24, -100], [-40, -70], [-10, -76], [20, -72], [44, -80]].map(([a, b], i) => <path key={i} d={`M ${a - 8} ${b} q 8 -8 16 0`} stroke="rgba(0,0,0,0.18)" strokeWidth={2} fill="none" />)}
    {lg(-28, Math.PI)}{lg(38, 0)}
    <g transform={`translate(54,-92) rotate(${hy})`}><path d="M 0 0 Q 18 -18 38 -4 Q 50 8 44 22 Q 34 30 18 22 Q 2 14 0 0 Z" fill={head} stroke={INK} strokeWidth={2.5} /><path d="M 6 2 Q -4 18 4 30 Q 12 22 14 8 Z" fill={head} stroke={INK} strokeWidth={2} /><circle cx={26} cy={2} r={2.5} fill="#120A06" /></g>
  </g>;
};
