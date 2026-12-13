// ep14 реквизиті мен орындары: қос өркешті түйе, домбыра, торсық, шыбық, ақ киіз, ту, от, шөл, Есен-Бұғаның шатыры
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Oyu, Vignette} from '../lib/p2/scenery13';

const INK = (c: string) => darken(c, 0.62);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (d: number) => (d * Math.PI) / 180;

// ── қос өркешті түйе (оңға қарайды). Өркеш ұшы ≈ −640 (s=1), иық ≈ −520. load: көш жүгі
export const Camel2: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; walk?: number; c?: string; load?: 'yurt' | 'felt' | 'chest' | 'none'; ph?: number; head?: number; rope?: boolean}> = ({x, y, s = 1, facing = 1, walk = 0, c = '#B8875A', load = 'none', ph = 0, head = 0, rope = true}) => {
  const f = useCurrentFrame() + ph * 30; const p = f * 0.11; const dk = darken(c, 0.3), fur = darken(c, 0.45), lt = lighten(c, 0.25);
  const bob = walk ? Math.sin(p * 2) * 4 : Math.sin(f * 0.05 + ph) * 1.2; const hd = head + (walk ? Math.sin(p * 2 + 1) * 5 : Math.sin(f * 0.03 + ph) * 3);
  // аяқ: [жамбас x, фаза], far — арғы
  const leg = (hx: number, off: number, far: boolean, front: boolean) => { const t = walk ? Math.sin(p + off) : 0; const lift = walk ? Math.max(0, Math.cos(p + off)) * 30 : 0;
    const top: [number, number] = [hx, -380 + bob]; const kn: [number, number] = [hx + t * 26 + (front ? 6 : -4), -200 - lift * 0.5]; const ft: [number, number] = [hx + t * 46, -20 - lift];
    const col = far ? dk : c; const ik = INK(c);
    return <g key={hx + '' + off}>
      {/* сан: жалпақ бұлшықет, денеге кіреді */}
      <path d={`M ${top[0] - 46} ${top[1] - 40} Q ${top[0] - 52} ${top[1] + 80} ${kn[0] - 20} ${kn[1] - 6} L ${kn[0] + 20} ${kn[1] - 6} Q ${top[0] + 50} ${top[1] + 70} ${top[0] + 48} ${top[1] - 40} Z`} fill={col} stroke={ik} strokeWidth={3} />
      {/* тізе (қалың сүйел) */}
      <ellipse cx={kn[0]} cy={kn[1]} rx={22} ry={20} fill={darken(col, 0.12)} stroke={ik} strokeWidth={2.5} />
      {/* сирақ */}
      <path d={`M ${kn[0] - 17} ${kn[1] + 6} Q ${mix(kn[0], ft[0], 0.5) - 13} ${mix(kn[1], ft[1], 0.5)} ${ft[0] - 13} ${ft[1] - 6} L ${ft[0] + 13} ${ft[1] - 6} Q ${mix(kn[0], ft[0], 0.5) + 13} ${mix(kn[1], ft[1], 0.5)} ${kn[0] + 17} ${kn[1] + 6} Z`} fill={col} stroke={ik} strokeWidth={3} />
      {/* жалпақ табан (екі башпай) */}
      <path d={`M ${ft[0] - 34} ${ft[1] + 18} Q ${ft[0] - 34} ${ft[1] - 8} ${ft[0] - 4} ${ft[1] - 10} Q ${ft[0] + 34} ${ft[1] - 10} ${ft[0] + 40} ${ft[1] + 18} Z`} fill={darken(col, 0.18)} stroke={ik} strokeWidth={2.5} />
      <path d={`M ${ft[0] + 6} ${ft[1] + 2} L ${ft[0] + 8} ${ft[1] + 18}`} stroke={ik} strokeWidth={2} />
      {front && <path d={`M ${top[0] - 34} ${top[1] + 10} q -10 40 -2 80 M ${top[0] - 20} ${top[1] + 20} q -8 40 0 84 M ${top[0] - 6} ${top[1] + 24} q -4 36 2 70`} stroke={fur} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} />}
    </g>; };
  const neckSw = walk ? Math.sin(p * 2) * 6 : 0;
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={4} rx={300} ry={24} fill="rgba(0,0,0,0.22)" />
    {leg(-150, Math.PI, true, false)}{leg(170, 0, true, true)}
    {/* дене */}
    <g transform={`translate(0,${bob})`}>
      <path d="M -250 -400 Q -275 -470 -230 -520 Q -190 -650 -100 -640 Q -40 -600 0 -545 Q 40 -600 100 -650 Q 190 -655 220 -540 Q 250 -500 250 -440 Q 240 -360 160 -350 L -180 -350 Q -240 -350 -250 -400 Z" fill={c} stroke={INK(c)} strokeWidth={4} />
      <path d="M -210 -420 Q -150 -380 -40 -380 L 150 -380" stroke={dk} strokeWidth={22} fill="none" opacity={0.35} />
      <path d="M -190 -520 Q -140 -620 -100 -625 M 70 -610 Q 110 -645 160 -630" stroke={lt} strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
      {/* өркештегі жүн */}
      {[-150, -120, -90, -60, 60, 90, 120, 150].map((hx, i) => <path key={i} d={`M ${hx} ${-620 + Math.abs(hx) * 0.08 * (i % 2 ? 1 : -1)} q ${-6 + rnd(i) * 12} -26 ${4 + rnd(i + 3) * 10} -40`} stroke={fur} strokeWidth={7} strokeLinecap="round" fill="none" />)}
      {/* жүк */}
      {load === 'yurt' && <g>
        <rect x={-210} y={-540} width={190} height={150} rx={8} fill="#C89A5A" stroke="#5A3A1A" strokeWidth={4} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-205 + i * 28} -535 L ${-180 + i * 28} -395 M ${-180 + i * 28} -535 L ${-205 + i * 28} -395`} stroke="#7A4A22" strokeWidth={4} />)}
        <rect x={20} y={-560} width={180} height={160} rx={10} fill="#EDE4D0" stroke="#7A6A50" strokeWidth={4} />
        <path d="M 20 -520 L 200 -520 M 20 -440 L 200 -440" stroke="#A82A2A" strokeWidth={8} />
        {[50, 110, 170].map((ox) => <Oyu key={ox} x={ox} y={-480} s={0.8} c="#2A4A7A" />)}
        <path d="M -40 -600 L 60 -600" stroke="#8A6A3A" strokeWidth={10} strokeLinecap="round" />
        {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-120 + i * 26} -545 L ${-70 + i * 22} -665`} stroke="#B07A3A" strokeWidth={6} strokeLinecap="round" />)}
        <path d="M -230 -470 Q 0 -430 230 -470" stroke="#5A3A1E" strokeWidth={6} fill="none" />
      </g>}
      {load === 'felt' && <g>
        {[0, 1, 2].map((i) => <g key={i}><rect x={-230 + i * 8} y={-600 + i * 46} width={460 - i * 16} height={50} rx={25} fill={['#F0E8D6', '#E4D8C0', '#D8C8A8'][i]} stroke="#6A5A40" strokeWidth={3.5} />
          <ellipse cx={-230 + i * 8 + 25} cy={-575 + i * 46} rx={14} ry={22} fill="none" stroke="#8A7A5A" strokeWidth={3} /></g>)}
        <path d="M -150 -610 L -150 -450 M 150 -610 L 150 -450" stroke="#A82A2A" strokeWidth={7} />
      </g>}
      {load === 'chest' && <g>
        <rect x={-200} y={-520} width={170} height={120} rx={6} fill="#8A2A1E" stroke="#3A1A10" strokeWidth={4} /><path d="M -200 -480 L -30 -480" stroke="#D9AE4A" strokeWidth={6} /><Oyu x={-115} y={-445} s={1} c="#D9AE4A" />
        <rect x={30} y={-520} width={170} height={120} rx={6} fill="#2A4A6A" stroke="#14202A" strokeWidth={4} /><path d="M 30 -480 L 200 -480" stroke="#D9AE4A" strokeWidth={6} /><Oyu x={115} y={-445} s={1} c="#D9AE4A" />
        <rect x={-120} y={-600} width={240} height={60} rx={28} fill="#E8DCC0" stroke="#6A5A40" strokeWidth={3.5} />
      </g>}
      {/* мойын + бас */}
      <g transform={`rotate(${hd * 0.4 + neckSw * 0.3},230,-470)`}>
        <path d="M 200 -520 Q 300 -470 330 -540 Q 345 -610 360 -660 L 420 -660 Q 410 -600 385 -520 Q 350 -420 230 -400 Z" fill={c} stroke={INK(c)} strokeWidth={4} />
        <path d="M 240 -410 Q 330 -430 370 -520 Q 385 -560 392 -600" stroke={fur} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="10 7" opacity={0.85} />
        <g transform={`translate(390,-670) rotate(${hd})`}>
          <path d="M -40 10 Q -50 -40 -10 -48 Q 40 -50 80 -30 Q 100 -18 96 4 Q 90 24 60 22 Q 10 26 -40 10 Z" fill={c} stroke={INK(c)} strokeWidth={4} />
          <path d="M -30 -40 Q -40 -62 -24 -66 Q -18 -54 -16 -44 Z" fill={dk} stroke={INK(c)} strokeWidth={3} />
          <ellipse cx={14} cy={-26} rx={9} ry={7} fill="#1A120C" /><circle cx={17} cy={-28} r={2.4} fill="#FFF" />
          <path d="M 2 -36 Q 14 -42 26 -36" stroke={INK(c)} strokeWidth={3} fill="none" />
          <path d="M 86 -6 q 6 4 0 8" stroke={INK(c)} strokeWidth={3} fill="none" />
          <path d="M 60 16 Q 80 20 94 12" stroke={INK(c)} strokeWidth={3} fill="none" />
          <path d="M -40 -40 q -10 -16 4 -24 q 6 10 14 12" fill={fur} />
          {rope && <path d="M 70 6 Q 40 140 -60 260" stroke="#7A5A2E" strokeWidth={4} fill="none" />}
        </g>
      </g>
      {/* құйрық */}
      <path d={`M -245 -430 Q -275 -380 ${-268 + (walk ? Math.sin(p * 2) * 8 : 0)} -320`} stroke={fur} strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
    {leg(-180, 0, false, false)}{leg(150, Math.PI, false, true)}
  </g>; };

// ── домбыра (қолда: мойны жоғары-алға). len — мойын ұзындығы
export const Dombra: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -6 -40 L 6 -40 L 6 -300 L -6 -300 Z" fill="#8A5A2E" stroke="#3A2410" strokeWidth={2.5} />
  {[-80, -120, -160, -200, -240, -270].map((yy) => <path key={yy} d={`M -7 ${yy} L 7 ${yy}`} stroke="#E8D8B0" strokeWidth={2} />)}
  <path d="M -9 -300 L 9 -300 L 7 -330 L -7 -330 Z" fill="#6A4220" stroke="#3A2410" strokeWidth={2.5} />
  <path d="M 0 -40 Q -60 -20 -58 60 Q -50 130 0 140 Q 50 130 58 60 Q 60 -20 0 -40 Z" fill="#B87A3E" stroke="#3A2410" strokeWidth={3} />
  <path d="M -40 40 Q 0 30 40 40 Q 30 110 0 118 Q -30 110 -40 40 Z" fill="#D49A58" opacity={0.6} />
  <path d="M -2 -300 L -2 120 M 2 -300 L 2 120" stroke="#F4F0E0" strokeWidth={1.2} />
  <rect x={-16} y={96} width={32} height={6} fill="#3A2410" />
</g>;

// ── торсық (былғары су ыдысы)
export const Torsyq: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -12 -70 L 12 -70 L 14 -44 L -14 -44 Z" fill="#5A3418" stroke="#2A160A" strokeWidth={2.5} />
  <rect x={-15} y={-82} width={30} height={14} rx={4} fill="#3A2410" />
  <path d="M -14 -44 Q -64 -40 -60 20 Q -56 66 0 70 Q 56 66 60 20 Q 64 -40 14 -44 Z" fill="#8A5424" stroke="#2A160A" strokeWidth={3} />
  <path d="M -44 -10 Q 0 -24 44 -10" stroke="#5A3418" strokeWidth={3} fill="none" strokeDasharray="5 4" />
  <Oyu x={0} y={22} s={1.3} c="#5A3418" />
  <path d="M -50 -20 Q -36 -36 -16 -38" stroke="#C08A54" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
</g>;

// ── шыбық: бір тал (broken 0..1) және бау
export const Stick: React.FC<{len?: number; broken?: number}> = ({len = 190, broken = 0}) => <g>
  <g transform={`rotate(${-broken * 35},0,${-len / 2})`}><path d={`M -3 0 L 3 0 L 3 ${-len / 2} L -3 ${-len / 2} Z`} fill="#8A6A3A" stroke="#3A2A14" strokeWidth={1.5} /></g>
  <g transform={`rotate(${broken * 35},0,${-len / 2})`}><path d={`M -3 ${-len / 2} L 3 ${-len / 2} L 3 ${-len} L -3 ${-len} Z`} fill="#8A6A3A" stroke="#3A2A14" strokeWidth={1.5} /></g>
</g>;
export const StickBundle: React.FC<{s?: number; r?: number; bend?: number}> = ({s = 1, r = 0, bend = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  {Array.from({length: 12}).map((_, i) => { const dx = (i - 5.5) * 3.2; return <path key={i} d={`M ${dx} 90 Q ${dx + bend * 20} -30 ${dx * 1.4} -150`} stroke={['#8A6A3A', '#7A5A2E', '#9A7A44'][i % 3]} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  {[-60, 50].map((yy) => <rect key={yy} x={-22} y={yy} width={44} height={12} rx={4} fill="#B82A2A" stroke="#5A1414" strokeWidth={2} />)}
</g>;

// ── ақ киіз (жоғарыдан-қырынан): w, ою жиегі
export const AqKiiz: React.FC<{x: number; y: number; w?: number; d?: number; sag?: number}> = ({x, y, w = 520, d = 90, sag = 18}) => <g transform={`translate(${x},${y})`}>
  <path d={`M ${-w / 2} 0 Q 0 ${sag} ${w / 2} 0 L ${w / 2 - 40} ${-d} Q 0 ${-d + sag * 0.6} ${-w / 2 + 40} ${-d} Z`} fill="#FBF7EE" stroke="#8A7A5A" strokeWidth={4} />
  <path d={`M ${-w / 2 + 20} -8 Q 0 ${sag - 8} ${w / 2 - 20} -8`} stroke="#B82A2A" strokeWidth={8} fill="none" />
  <path d={`M ${-w / 2} 0 Q 0 ${sag} ${w / 2} 0 L ${w / 2} 22 Q 0 ${sag + 26} ${-w / 2} 22 Z`} fill="#E8E0CC" stroke="#8A7A5A" strokeWidth={3} />
  {Array.from({length: 7}).map((_, i) => <Oyu key={i} x={-w / 2 + 60 + i * (w - 120) / 6} y={12 + Math.sin((i / 6) * Math.PI) * sag * 0.9} s={0.7} c="#B82A2A" />)}
</g>;

// ── ту (найза + жылқы қылы + жалау)
export const Tu: React.FC<{x: number; y: number; h?: number; c?: string; s?: number}> = ({x, y, h = 620, c = '#2E6AB0', s = 1}) => { const f = useCurrentFrame(); const w = (k: number) => Math.sin(f * 0.12 + k) * 10;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M -4 0 L 4 0 L 3 ${-h} L -3 ${-h} Z`} fill="#6A4424" stroke="#2A1A0C" strokeWidth={2} />
    <path d={`M 0 ${-h - 50} L 10 ${-h} L -10 ${-h} Z`} fill="#C8CED6" stroke="#4A5058" strokeWidth={2} />
    <circle cx={0} cy={-h + 4} r={9} fill="#D9AE4A" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M 0 ${-h + 8} q ${-14 + i * 2 + w(i) * 0.3} 50 ${-10 + i * 1.6 + w(i)} 110`} stroke={i % 2 ? '#1A1410' : '#3A2A20'} strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <path d={`M 4 ${-h + 130} Q ${90 + w(1)} ${-h + 110 + w(2)} ${170} ${-h + 140 + w(3)} L ${160 + w(4)} ${-h + 220} Q ${90} ${-h + 200 + w(5)} 4 ${-h + 230} Z`} fill={c} stroke={darken(c, 0.5)} strokeWidth={3} />
    <Oyu x={86} y={-h + 172} s={1.6} c="#F2D27A" />
  </g>; };

// ── от (тас ошақ, жалын, жарық шеңбері)
export const Campfire: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 1}) => { const f = useCurrentFrame(); const fl = 1 + Math.sin(f * 0.7) * 0.06 + Math.sin(f * 1.3) * 0.04;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><radialGradient id="cfg"><stop offset="0" stopColor="#FFB040" stopOpacity={0.55 * glow} /><stop offset="0.5" stopColor="#FF7A20" stopOpacity={0.18 * glow} /><stop offset="1" stopColor="#FF7A20" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={0} cy={-60} rx={560 * fl} ry={420 * fl} fill="url(#cfg)" />
    {[-60, -30, 0, 30, 60].map((dx, i) => <ellipse key={i} cx={dx} cy={4} rx={22} ry={14} fill={['#6A645C', '#5A544C', '#726A60'][i % 3]} stroke="#2A2620" strokeWidth={2} />)}
    <path d="M -50 -4 L 50 -24 M -50 -24 L 50 -4" stroke="#3A2414" strokeWidth={12} strokeLinecap="round" />
    {[0, 1, 2].map((i) => { const k = [1, 0.7, 0.45][i]; const sw = Math.sin(f * (0.5 + i * 0.3)) * 8; return <path key={i} d={`M ${-40 * k} -10 Q ${-50 * k + sw} ${-80 * k} ${sw * 1.5} ${-150 * k * fl} Q ${50 * k + sw} ${-80 * k} ${40 * k} -10 Z`} fill={['#E8541E', '#FFA030', '#FFE6A0'][i]} />; })}
    {[0, 1, 2, 3].map((i) => { const tt = ((f * 0.02 + i / 4) % 1); return <circle key={i} cx={Math.sin(tt * 9 + i) * 30} cy={-120 - tt * 220} r={3} fill="#FFC060" opacity={1 - tt} />; })}
  </g>; };

// ── шаң (көш артында)
export const Dust: React.FC<{x: number; y: number; w?: number; k?: number}> = ({x, y, w = 600, k = 1}) => { const f = useCurrentFrame();
  return <g opacity={0.5 * k}>{Array.from({length: 10}).map((_, i) => { const tt = ((f * 0.006 + i / 10) % 1); return <ellipse key={i} cx={x + (rnd(i) - 0.5) * w - tt * 120} cy={y - tt * 90} rx={60 + tt * 120} ry={24 + tt * 50} fill="#E8D4A8" opacity={(1 - tt) * 0.6} />; })}</g>; };

// ── Бетпақдала: ыстық аспан, құм, тақыр, сексеуіл, сағым
export const Desert: React.FC<{horizon?: number; children?: React.ReactNode; id?: string}> = ({horizon = 560, children, id = 'ds'}) => { const f = useCurrentFrame();
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5AA6D8" /><stop offset="0.7" stopColor="#CDE4EA" /><stop offset="1" stopColor="#F6E8C8" /></linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6C890" /><stop offset="0.5" stopColor="#D4A866" /><stop offset="1" stopColor="#B88648" /></linearGradient>
      <radialGradient id={`${id}sun`}><stop offset="0" stopColor="#FFFFF4" /><stop offset="0.2" stopColor="#FFF4C0" stopOpacity={0.7} /><stop offset="1" stopColor="#FFE8A0" stopOpacity={0} /></radialGradient>
      <filter id={`${id}b`}><feGaussianBlur stdDeviation={4} /></filter></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <circle cx={1500} cy={150} r={300} fill={`url(#${id}sun)`} /><circle cx={1500} cy={150} r={56} fill="#FFFDF0" />
    <path d={`M 0 ${horizon - 20} Q 300 ${horizon - 70} 620 ${horizon - 30} T 1300 ${horizon - 40} T 1920 ${horizon - 30} L 1920 ${horizon + 20} L 0 ${horizon + 20} Z`} fill="#D8BC8A" filter={`url(#${id}b)`} opacity={0.9} />
    <rect x={0} y={horizon} width={1920} height={1080 - horizon} fill={`url(#${id}g)`} />
    {/* сағым */}
    {[0, 1, 2].map((i) => <rect key={i} x={0} y={horizon - 6 + i * 8} width={1920} height={4} fill="#F4F0E0" opacity={0.25 + 0.15 * Math.sin(f * 0.2 + i)} />)}
    {/* тақыр жарықтары */}
    {Array.from({length: 26}).map((_, i) => { const x0 = rnd(i * 3) * 1920, y0 = horizon + 120 + rnd(i * 3 + 1) * (1080 - horizon - 120); const k = (y0 - horizon) / (1080 - horizon);
      return <path key={i} d={`M ${x0} ${y0} l ${30 * k} ${8 * k} l ${20 * k} ${-12 * k} M ${x0 + 30 * k} ${y0 + 8 * k} l ${6 * k} ${20 * k}`} stroke="#9A7040" strokeWidth={1 + 2 * k} fill="none" opacity={0.55} />; })}
    {/* құм толқыны */}
    {Array.from({length: 8}).map((_, i) => { const yy = horizon + 40 + i * 60; return <path key={i} d={`M 0 ${yy} Q 480 ${yy - 14} 960 ${yy} T 1920 ${yy}`} stroke="#C8985A" strokeWidth={2 + i * 0.5} fill="none" opacity={0.35} />; })}
    {/* сексеуіл */}
    {[[180, horizon + 60, 0.6], [1700, horizon + 120, 0.9], [1180, horizon + 30, 0.4]].map(([sx, sy, k], i) => <g key={i} transform={`translate(${sx},${sy}) scale(${k})`}>
      <path d="M 0 0 Q -10 -60 -50 -110 M 0 0 Q 10 -70 40 -130 M 0 0 Q 2 -40 -4 -90 M -30 -80 Q -60 -90 -80 -120 M 25 -90 Q 60 -100 70 -140" stroke="#6A5034" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[[-50, -116], [40, -136], [-4, -96], [-80, -124], [70, -146]].map(([a, b], j) => <ellipse key={j} cx={a} cy={b} rx={26} ry={14} fill="#8A9A6A" opacity={0.9} />)}</g>)}
    {children}
    <Vignette id={id} k={0.9} />
  </g>; };

// ── Есен-Бұғаның шатыры (Моғолстан): жолақ шатыр-сарай, кілем, жастық, ою
export const EsenTent: React.FC<{children?: React.ReactNode}> = ({children}) => { const f = useCurrentFrame(); const id = 'et';
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0">{Array.from({length: 13}).map((_, i) => <React.Fragment key={i}><stop offset={i / 12} stopColor={i % 2 ? '#F4ECD8' : '#2A6A9A'} /><stop offset={Math.min(1, i / 12 + 0.0833)} stopColor={i % 2 ? '#F4ECD8' : '#2A6A9A'} /></React.Fragment>)}</linearGradient>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity={0.4} /><stop offset="1" stopColor="#FFF4D0" stopOpacity={0} /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}w)`} />
    <rect width={1920} height={1080} fill="#1A2A3A" opacity={0.25} />
    {/* шатыр төбесі мен салбыраған жиек */}
    <rect x={0} y={0} width={1920} height={150} fill="#B8282E" />
    {Array.from({length: 24}).map((_, i) => <path key={i} d={`M ${i * 80} 150 Q ${i * 80 + 40} 210 ${i * 80 + 80} 150 Z`} fill="#B8282E" stroke="#E2B83A" strokeWidth={4} />)}
    {Array.from({length: 12}).map((_, i) => <Oyu key={i} x={80 + i * 160} y={80} s={2.2} c="#E2B83A" />)}
    {/* бағаналар */}
    {[300, 1620].map((px) => <g key={px}><rect x={px - 16} y={150} width={32} height={760} fill="#7A4A22" stroke="#3A2410" strokeWidth={3} /><rect x={px - 22} y={150} width={44} height={30} fill="#E2B83A" /></g>)}
    {/* ортадан жарық */}
    <path d="M 760 150 L 1160 150 L 1400 1000 L 520 1000 Z" fill={`url(#${id}l)`} />
    {/* еден: кілем */}
    <rect x={0} y={860} width={1920} height={220} fill="#5A2A1E" />
    <path d="M 220 880 L 1700 880 L 1860 1080 L 60 1080 Z" fill="#9A1E28" stroke="#E2B83A" strokeWidth={6} />
    <path d="M 290 905 L 1630 905 L 1760 1060 L 160 1060 Z" fill="none" stroke="#1E5A7A" strokeWidth={14} />
    {Array.from({length: 7}).map((_, i) => <Oyu key={i} x={480 + i * 160} y={980} s={2} c="#E2B83A" />)}
    {/* тақ: жастықтар */}
    <rect x={820} y={700} width={280} height={150} rx={20} fill="#1E5A8A" stroke="#0E2A44" strokeWidth={4} />
    <rect x={800} y={830} width={320} height={50} rx={14} fill="#E2B83A" stroke="#7A5A14" strokeWidth={3} />
    {children}
    <Vignette id={id} k={1.0} />
    {f < 0 && null}
  </g>; };

// ── қанжар: сабы жұдырықтан көлденең өтеді (hand:'hold' — саусақтар сабын орап тұрады). dir: жүзінің бағыты (1 — бас бармақ жағы)
export const Dagger: React.FC<{dir?: 1 | -1; sheath?: boolean; s?: number; glint?: number}> = ({dir = 1, sheath = false, s = 1, glint = 0}) => {
  const d = dir; const y = -13;
  return <g transform={`scale(${s * d},${s})`}>
    {/* сабы (ағаш, былғары орам) */}
    <rect x={-24} y={y - 5} width={46} height={10} rx={4} fill="#5A3A22" stroke="#2A1A0E" strokeWidth={1.6} />
    {[-16, -8, 0, 8, 16].map(x => <path key={x} d={`M ${x} ${y - 5} L ${x + 4} ${y + 5}`} stroke="#3A2414" strokeWidth={1.2} />)}
    {/* басы (күміс) */}
    <ellipse cx={-27} cy={y} rx={5} ry={7} fill="#C9C2B0" stroke="#4A4436" strokeWidth={1.4} />
    {/* айқыш (алтын) */}
    <rect x={22} y={y - 13} width={7} height={26} rx={3} fill="#D4A63A" stroke="#6A4E14" strokeWidth={1.4} />
    {sheath ? <g>
      <path d={`M 29 ${y - 7} L 118 ${y - 5} Q 128 ${y} 118 ${y + 5} L 29 ${y + 7} Z`} fill="#6B3A1E" stroke="#2A140A" strokeWidth={1.6} />
      <rect x={40} y={y - 7} width={6} height={14} fill="#D4A63A" stroke="#6A4E14" strokeWidth={1} /><rect x={98} y={y - 6} width={6} height={12} fill="#D4A63A" stroke="#6A4E14" strokeWidth={1} />
    </g> : <g>
      <path d={`M 29 ${y - 6} L 112 ${y - 3} Q 126 ${y} 130 ${y + 1} Q 118 ${y + 5} 106 ${y + 6} L 29 ${y + 6} Z`} fill="#D8DDE2" stroke="#4A5058" strokeWidth={1.5} />
      <path d={`M 31 ${y} L 110 ${y + 1}`} stroke="#9AA3AC" strokeWidth={1.6} />
      <path d={`M 34 ${y - 4} L 100 ${y - 2}`} stroke="#FFFFFF" strokeWidth={1.4} opacity={0.6 + glint * 0.4} />
      {glint > 0 && <g transform={`translate(${60 + glint * 50},${y - 3})`} opacity={glint}><path d="M -9 0 L 9 0 M 0 -9 L 0 9" stroke="#FFF" strokeWidth={2} /></g>}
    </g>}
  </g>; };
