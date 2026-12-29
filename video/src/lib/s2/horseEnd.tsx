// Ат АЛДЫНАН / АРТЫНАН (3D орбитада камера атқа тура қарағанда): бүйір суретті қыспаймыз — нағыз алдыңғы/артқы көрініс.
// Өлшем Horse20-мен бірдей (s=1: шоқтығы ≈ 400 px), жер y=0. view: 'front' — басы бізге, 'back' — сауыры бізге.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {hash} from '../util';
import {darken, lighten} from '../p2/face';
import {Horse20P, horsePose, Gait} from './horse';
import type {PersonP} from '../p2/person';

const INK = '#1E140E';
const G = {walk: {cyc: 0.03, duty: 0.62, F: 50, off: [0.5, 0.75, 0, 0.25]}, trot: {cyc: 0.047, duty: 0.45, F: 70, off: [0.5, 0, 0, 0.5]}, gallop: {cyc: 0.08, duty: 0.34, F: 95, off: [0.1, 0.42, 0, 0.54]}} as const;
const sm = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
// аяқ: жоғарғы (bx, by) → тізе → тұяқ; fl — көтерілуі (тізе бізге қарай бүгіледі → қысқарады)
const legPath = (bx: number, by: number, w1: number, w2: number, w3: number, kneeY: number, hoofY: number, dx = 0) =>
  `M ${bx - w1 / 2} ${by} Q ${bx - w1 / 2 - 4} ${(by + kneeY) / 2} ${bx + dx * 0.5 - w2 / 2} ${kneeY} L ${bx + dx - w3 / 2} ${hoofY - 22} L ${bx + dx + w3 / 2} ${hoofY - 22} L ${bx + dx * 0.5 + w2 / 2} ${kneeY} Q ${bx + w1 / 2 + 4} ${(by + kneeY) / 2} ${bx + w1 / 2} ${by} Z`;

export type HorseEndP = Horse20P & {view: 'front' | 'back'; rider?: boolean; part?: 'all' | 'body' | 'head'};
export const HorseEnd: React.FC<HorseEndP> = (p) => {
  const uid = useId().replace(/:/g, ''); const f = useCurrentFrame(); const h = hash(p.name ?? 'horse');
  const gait: Gait = p.gait ?? 'stand'; const g = gait === 'stand' || gait === 'graze' ? null : G[gait];
  const {ph, bob} = horsePose(f, gait, p.name, p.phase ?? 0, p.speed ?? 1);
  const coat = p.coat ?? '#7A4A2A'; const pts = p.points ?? 'black'; const mane = p.mane ?? (pts === 'black' ? '#16100C' : darken(coat, 0.35));
  const low = pts === 'black' ? '#1E1612' : coat; const sock = p.socks ?? 0; const s = p.s ?? 1; const FR = p.view === 'front'; const pa = p.part ?? 'all';
  const lift = (i: number) => { if (!g) return 0; const t = ((ph + g.off[i]) % 1 + 1) % 1; if (t < g.duty) return 0; return Math.sin(((t - g.duty) / (1 - g.duty)) * Math.PI) * g.F; };
  const T = p.tack === false ? null : {saddle: true, blanket: '#9A1E24', orn: '#E2B84A', silver: true, breast: true, ...(p.tack ?? {})};
  const spd = gait === 'gallop' ? 1 : gait === 'trot' ? 0.55 : gait === 'walk' ? 0.2 : 0;
  const nod = g ? Math.sin(ph * Math.PI * 2 + 1.2) * (gait === 'gallop' ? 14 : 6) : Math.sin(f * 0.035 + h * 5) * 3;
  const sway = g ? Math.sin(ph * Math.PI * 2) * (gait === 'gallop' ? 5 : 3) : 0;
  const Leg: React.FC<{x: number; top: number; fl: number; far?: boolean; white?: boolean; w?: number}> = ({x, top, fl, far, white, w = 1}) => {
    const kneeY = -128 - fl * 0.35, hoofY = -fl * 0.85; const c = far ? darken(coat, 0.3) : coat; const lo = white ? '#EEE8DC' : far ? darken(low, 0.3) : low;
    return <g>
      <path d={legPath(x, top, 50 * w, 32 * w, 24 * w, kneeY, hoofY)} fill={c} stroke={INK} strokeWidth={2.6} />
      <path d={`M ${x - 12 * w} ${kneeY} L ${x - 11 * w} ${hoofY - 22} L ${x + 11 * w} ${hoofY - 22} L ${x + 12 * w} ${kneeY} Z`} fill={lo} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={x} cy={kneeY} rx={17 * w} ry={14} fill={lo} stroke={INK} strokeWidth={2} />
      <path d={`M ${x - 16 * w} ${hoofY - 24} L ${x + 16 * w} ${hoofY - 24} L ${x + 20 * w} ${hoofY} Q ${x} ${hoofY + 5} ${x - 20 * w} ${hoofY} Z`} fill="#2E2620" stroke={INK} strokeWidth={2.4} />
    </g>; };
  const blanket = T && T.saddle ? [-1, 1].map((k) => <g key={k}><path d={`M ${k * 78} -420 Q ${k * 112} -404 ${k * 116} -360 L ${k * 112} -300 Q ${k * 96} -296 ${k * 80} -300 Z`} fill={T.blanket} stroke={INK} strokeWidth={2.4} />
    <path d={`M ${k * 84} -312 Q ${k * 100} -310 ${k * 110} -314`} stroke={T.orn} strokeWidth={4} fill="none" /></g>) : null;
  const fl = [lift(0), lift(1), lift(2), lift(3)]; // [арғы артқы, арғы алдыңғы, бергі артқы, бергі алдыңғы]
  return <g transform={`translate(${p.x},${p.y}) scale(${s},${s})`}>
    <defs>
      <linearGradient id={`${uid}c`} x1="0" y1="-640" x2="0" y2="-220" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={lighten(coat, 0.2)} /><stop offset="0.5" stopColor={coat} /><stop offset="1" stopColor={darken(coat, 0.3)} /></linearGradient>
      <radialGradient id={`${uid}m`} cx="0.4" cy="0.35" r="0.65"><stop offset="0" stopColor="#FFF" stopOpacity={0.22} /><stop offset="1" stopColor="#FFF" stopOpacity={0} /></radialGradient>
    </defs>
    {(p.shadow ?? true) && <ellipse cx={0} cy={4} rx={130 + bob} ry={26} fill="rgba(20,12,6,0.28)" />}
    <g transform={`translate(0,${bob}) rotate(${sway},0,-300)`}>
      {FR ? <>{pa !== 'head' && <>
        {/* арттағы аяқтар (күңгірт) */}
        <Leg x={-56} top={-290} fl={fl[0]} far w={0.85} /><Leg x={56} top={-290} fl={fl[2]} far w={0.85} />
        {/* бөшке-дене (кеуде артында) */}
        <ellipse cx={0} cy={-322} rx={104} ry={96} fill={darken(coat, 0.12)} stroke={INK} strokeWidth={2.8} />
        {(p.pinto ?? 0) > 0 && <path d="M -96 -340 Q -70 -400 -30 -380 Q -40 -300 -90 -290 Z" fill="#F2EEE6" opacity={0.95} />}
        {blanket}
        {/* алдыңғы аяқтар */}
        <Leg x={-40} top={-262} fl={fl[1]} white={sock > 0} /><Leg x={40} top={-262} fl={fl[3]} white={sock > 0} />
        {/* кеуде */}
        <path d="M -82 -256 Q -92 -330 -70 -396 L 70 -396 Q 92 -330 82 -256 Q 40 -236 0 -248 Q -40 -236 -82 -256 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={2.8} />
        <path d="M -40 -380 Q -60 -320 -50 -262 M 40 -380 Q 60 -320 50 -262" stroke="#000" strokeWidth={4} opacity={0.1} fill="none" />
        {T && T.breast && <g><path d="M -88 -360 Q 0 -300 88 -360" stroke="#4A2A16" strokeWidth={10} fill="none" />{[-0.5, 0, 0.5].map((k, i) => <circle key={i} cx={k * 88} cy={-330 + Math.abs(k) * -14} r={8} fill={T.silver ? '#D6DCE2' : T.orn} stroke={INK} strokeWidth={1.4} />)}</g>}
        </>}
        {FR && pa !== 'body' && <>
        {/* мойын + жал (бас кеуде алдында — шынайы биіктік: желкесі ≈ шоқтықтан сәл жоғары) */}
        <g transform={`translate(0,${130 + nod * 0.4})`}>
          <path d="M -62 -392 Q -54 -470 -40 -548 L 40 -548 Q 54 -470 62 -392 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={2.8} />
          <path d={`M 34 -550 Q ${54 + spd * 10} -470 ${58 + spd * 8} -404 L 46 -404 Q 42 -480 26 -548 Z`} fill={mane} stroke={INK} strokeWidth={1.8} />
          <path d="M -30 -530 Q -36 -470 -40 -410" stroke="#FFF" strokeWidth={8} opacity={0.1} fill="none" />
        </g>
        {/* бас (бізге қарай, сәл төмен): маңдай, көз, құлақ, кекіл, тұмсық, танау */}
        <g transform={`translate(0,${132 + nod})`}>
          <g transform={`rotate(${-6 - spd * 10},-26,-604)`}><path d="M -32 -598 L -36 -656 L -12 -606 Z" fill={coat} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" /><path d="M -34 -604 L -36 -646 L -22 -608 Z" fill={darken(coat, 0.35)} /></g>
          <g transform={`rotate(${6 + spd * 10},26,-604)`}><path d="M 32 -598 L 36 -656 L 12 -606 Z" fill={coat} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" /><path d="M 34 -604 L 36 -646 L 22 -608 Z" fill={darken(coat, 0.35)} /></g>
          <path d="M -36 -598 Q 0 -614 36 -598 Q 44 -566 34 -536 Q 24 -500 22 -470 Q 28 -440 14 -424 Q 0 -418 -14 -424 Q -28 -440 -22 -470 Q -24 -500 -34 -536 Q -44 -566 -36 -598 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={2.8} />
          <path d="M -22 -472 Q 0 -464 22 -472 Q 28 -440 14 -426 Q 0 -420 -14 -426 Q -28 -440 -22 -472 Z" fill="#2A1E18" opacity={0.45} /><path d="M -30 -560 Q -20 -520 -18 -480 M 30 -560 Q 20 -520 18 -480" stroke="#000" strokeWidth={4} opacity={0.12} fill="none" />
          {p.blaze !== 'none' && (p.blaze === 'blaze' ? <path d="M -10 -598 Q 0 -602 10 -598 L 8 -470 Q 0 -462 -8 -470 Z" fill="#F2EEE6" /> : p.blaze === 'star' ? <path d="M 0 -590 l 6 10 l 10 2 l -8 6 l 2 10 l -10 -6 l -10 6 l 2 -10 l -8 -6 l 10 -2 Z" fill="#F2EEE6" /> : null)}
          <path d={`M -18 -610 Q 0 -600 18 -610 Q 12 -582 0 -574 Q -12 -582 -18 -610 Z`} fill={mane} stroke={INK} strokeWidth={1.6} />
          {[-1, 1].map((k) => <g key={k}>{p.eyeClosed ? <path d={`M ${k * 42} -566 q ${-k * 8} 6 ${-k * 14} 2`} stroke={INK} strokeWidth={3} fill="none" /> : <><ellipse cx={k * 38} cy={-566} rx={6} ry={10} fill="#140A06" stroke={INK} strokeWidth={1.6} transform={`rotate(${k * 20},${k * 38},-566)`} /><circle cx={k * 36} cy={-570} r={2} fill="#FFF" /></>}</g>)}
          {[-1, 1].map((k) => <ellipse key={k} cx={k * 11} cy={-440} rx={5} ry={8} fill="#120A06" transform={`rotate(${k * -18},${k * 11},-440)`} />)}
          <path d="M -12 -424 Q 0 -420 12 -424" stroke={INK} strokeWidth={2} fill="none" />
          {(p.bridle ?? true) && <g fill="none" stroke="#3A2214" strokeWidth={6}><path d="M -36 -598 Q 0 -610 36 -598" /><path d="M -26 -500 Q 0 -492 26 -500" /><path d="M -35 -596 L -24 -462 M 35 -596 L 24 -462" />
            {[-1, 1].map((k) => <circle key={k} cx={k * 24} cy={-458} r={7} stroke="#A8AEB6" strokeWidth={3.5} />)}
            {p.reins !== 'none' && (p.rider ? <path d="M -24 -458 Q -50 -560 -44 -640 M 24 -458 Q 50 -560 44 -640" stroke="#3A2214" strokeWidth={4.5} /> : <path d="M -24 -458 Q -60 -420 -70 -400 M 24 -458 Q 60 -420 70 -400" stroke="#3A2214" strokeWidth={4.5} />)}</g>}
        </g>
      </>}</> : pa === 'head' ? null : <>
        {/* АРТЫНАН: арттағы алдыңғы аяқтар, бөшке, сауыр, құйрық */}
        <Leg x={-46} top={-262} fl={fl[1]} far w={0.8} /><Leg x={46} top={-262} fl={fl[3]} far w={0.8} />
        <g transform={`translate(0,${nod * 0.3})`}><path d="M -40 -420 Q -34 -520 -24 -560 L 24 -560 Q 34 -520 40 -420 Z" fill={darken(coat, 0.25)} stroke={INK} strokeWidth={2.4} />
          <path d="M -30 -556 L -40 -612 L -14 -562 Z M 30 -556 L 40 -612 L 14 -562 Z" fill={darken(coat, 0.2)} stroke={INK} strokeWidth={2.2} /><path d="M -20 -560 Q 0 -578 20 -560 L 16 -420 L -16 -420 Z" fill={mane} opacity={0.9} /></g>
        <ellipse cx={0} cy={-326} rx={102} ry={94} fill={darken(coat, 0.12)} stroke={INK} strokeWidth={2.8} />
        {blanket}
        {/* артқы аяқтар: сан → тілерсек → тұяқ */}
        {[-1, 1].map((k) => { const fl2 = fl[k < 0 ? 0 : 2]; const hk = -150 - fl2 * 0.3, hoof = -fl2 * 0.8; const white = sock > 1;
          return <g key={k}><path d={`M ${k * 96} -330 Q ${k * 104} -230 ${k * 60} ${hk - 20} L ${k * 26} ${hk - 6} Q ${k * 14} -250 ${k * 8} -330 Z`} fill={coat} stroke={INK} strokeWidth={2.6} />
            <path d={`M ${k * 56} ${hk - 14} L ${k * 54} ${hoof - 22} L ${k * 32} ${hoof - 22} L ${k * 28} ${hk} Z`} fill={white ? '#EEE8DC' : low} stroke={INK} strokeWidth={2.2} />
            <ellipse cx={k * 44} cy={hk - 6} rx={18} ry={14} fill={coat} stroke={INK} strokeWidth={2} />
            <path d={`M ${k * 26} ${hoof - 24} L ${k * 60} ${hoof - 24} L ${k * 64} ${hoof} Q ${k * 43} ${hoof + 5} ${k * 22} ${hoof} Z`} fill="#2E2620" stroke={INK} strokeWidth={2.4} /></g>; })}
        {/* сауыр: екі домалақ бөксе */}
        <path d="M -104 -330 Q -110 -420 -40 -428 Q 0 -432 40 -428 Q 110 -420 104 -330 Q 100 -262 50 -244 Q 0 -250 -50 -244 Q -100 -262 -104 -330 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={2.8} />
        <ellipse cx={-48} cy={-360} rx={40} ry={44} fill={`url(#${uid}m)`} /><ellipse cx={48} cy={-360} rx={40} ry={44} fill={`url(#${uid}m)`} opacity={0.6} />
        {(p.pinto ?? 0) > 0 && <path d="M 30 -410 Q 80 -420 96 -360 Q 70 -320 34 -340 Z" fill="#F2EEE6" opacity={0.95} />}
        {T && T.saddle && <path d="M -40 -432 Q 0 -446 40 -432" stroke="#4A2A16" strokeWidth={8} fill="none" />}
        {/* құйрық: ортада, жүрісте шайқалады */}
        {(() => { const tw = Math.sin(f * 0.12 + h * 4) * 10 + Math.sin(f * 0.5) * 16 * spd; const up = spd * 60;
          return <g><path d={`M -10 -420 Q ${-18 + tw * 0.5} ${-330 - up} ${-14 + tw} ${-210 - up * 1.2} Q ${tw} ${-192 - up * 1.2} ${14 + tw} ${-212 - up * 1.2} Q ${18 + tw * 0.5} ${-330 - up} 10 -420 Z`} fill={mane} stroke={INK} strokeWidth={2.2} />
            {[-8, 0, 8].map((xx, i) => <path key={i} d={`M ${xx} -400 Q ${xx + tw * 0.4} ${-300 - up} ${xx + tw * 0.9} ${-190 - up * 1.3}`} stroke={lighten(mane, 0.25)} strokeWidth={2} opacity={0.35} fill="none" />)}</g>; })()}
      </>}
    </g>
  </g>;
};

// салт атты — алдынан/артынан: ат + шабандоздың аяқтары (екі бүйірде, үзеңгіде) + денесі (Person, белден жоғары)
type CP = Omit<PersonP, 'look'>;
export const RideEnd: React.FC<{who: React.FC<CP>; x: number; y: number; s?: number; view: 'front' | 'back'; gait?: Gait; horse?: Partial<Horse20P>; p?: Partial<CP>; name?: string; rs?: number}> = ({who: W, x, y, s = 1, view, gait = 'stand', horse = {}, p = {}, name = 'rh', rs = 0.96}) => {
  const uid = useId().replace(/:/g, ''); const f = useCurrentFrame(); const {bob} = horsePose(f, gait, name, horse.phase ?? 0, horse.speed ?? 1);
  const ps = s * rs; const rb = gait === 'gallop' ? Math.sin(f * 0.5) * 4 : gait === 'trot' ? Math.abs(Math.sin(f * 0.3)) * 6 : 0;
  const seatY = y + (-440 + bob - rb) * s; // ер үсті
  const FR = view === 'front'; const coatC = (p as any).legC ?? '#3A2A20';
  const legs = <g transform={`translate(${x},${seatY}) scale(${s})`}>{[-1, 1].map((k) => <g key={k}>
    <path d={`M ${k * 34} 6 Q ${k * 100} 14 ${k * 114} 80`} stroke={coatC} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M ${k * 114} 80 L ${k * 110} 196`} stroke="#2A1C14" strokeWidth={26} strokeLinecap="round" />
    <path d={`M ${k * 98} 206 L ${k * 132} 206 L ${k * 128} 190 L ${k * 100} 190 Z`} fill="#A8AEB6" stroke={INK} strokeWidth={2} /></g>)}</g>;
  // дене: Person тұрған күйде, жамбас ердің үстінде; белден төмені қиылады
  const hipLocal = -224; const py = seatY - hipLocal * ps + 6 * s;
  return <g>
    {!FR && legs}
    <HorseEnd x={x} y={y} s={s} view={view} gait={gait} name={name} rider part="body" {...horse} />
    {FR && legs}
    <clipPath id={`${uid}cl`}><rect x={x - 400 * s} y={seatY - 1200 * s} width={800 * s} height={1200 * s + 40 * s} /></clipPath>
    <g clipPath={`url(#${uid}cl)`}><W x={x} y={py} s={ps} pose="stand" yaw={FR ? 0 : 180} allowBack={!FR} shadow={false} lean={0} A={{sh: 30, el: 70, hand: 'grip'}} B={{sh: 30, el: 70, hand: 'grip'}} {...p} /></g>
    {FR && <HorseEnd x={x} y={y} s={s} view={view} gait={gait} name={name} rider part="head" shadow={false} {...horse} />}
  </g>;
};

// әскер массовкасы (SilRider-дің алдыңғы/артқы нұсқасы) — жеңіл
export const SilEnd: React.FC<{x: number; y: number; s: number; view: 'front' | 'back'; coat: string; mane?: string; cloth: string; hat: string; dulga?: boolean; spear?: boolean; flag?: string; ph?: number; gait?: 0 | 1 | 2; pinto?: boolean}> = (o) => {
  const f = useCurrentFrame(); const sp = o.gait === 2 ? 0.08 : o.gait === 1 ? 0.03 : 0; const t = (f * sp + (o.ph ?? 0)) % 1; const FR = o.view === 'front';
  const bob = o.gait === 2 ? -Math.cos(t * Math.PI * 2) * 14 : o.gait === 1 ? -Math.abs(Math.sin(t * Math.PI * 2)) * 3 : 0;
  const lf = (k: number) => (o.gait ? Math.max(0, Math.sin((t + k) * Math.PI * 2)) * (o.gait === 2 ? 70 : 30) : 0);
  const mane = o.mane ?? '#16100C'; const dk = darken(o.coat, 0.3);
  const leg = (x: number, l: number, c: string, w: number) => <path d={`M ${x} -270 L ${x} ${-l * 0.9 - 10}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return <g transform={`translate(${o.x},${o.y}) scale(${o.s})`}>
    <ellipse cx={0} cy={4} rx={120} ry={22} fill="rgba(20,12,6,0.28)" />
    <g transform={`translate(0,${bob})`}>
      {leg(-50, lf(0.5), darken(dk, 0.3), 30)}{leg(50, lf(0), darken(dk, 0.3), 30)}
      <ellipse cx={0} cy={-325} rx={100} ry={92} fill={darken(o.coat, 0.1)} stroke={INK} strokeWidth={5} />
      <path d="M -112 -410 L 112 -410 L 106 -310 L -106 -310 Z" fill="#8A1E24" opacity={0.95} />
      {/* шабандоз: аяқтары, денесі, басы */}
      {[-1, 1].map((k) => <path key={k} d={`M ${k * 30} -420 Q ${k * 110} -410 ${k * 116} -330 L ${k * 110} -250`} stroke={darken(o.cloth, 0.3)} strokeWidth={30} fill="none" strokeLinecap="round" />)}
      {FR ? <>
        {leg(-38, lf(0.25), dk, 36)}{leg(38, lf(0.75), dk, 36)}
        <path d="M -78 -256 Q -90 -340 -66 -396 L 66 -396 Q 90 -340 78 -256 Q 0 -236 -78 -256 Z" fill={o.coat} stroke={INK} strokeWidth={5} />
        <path d="M -44 -560 Q 0 -580 44 -560 L 52 -420 L -52 -420 Z" fill={o.cloth} stroke={INK} strokeWidth={4} />
        <path d="M -52 -540 L -86 -440 M 52 -540 L 86 -440" stroke={o.cloth} strokeWidth={24} strokeLinecap="round" />
        <circle cx={0} cy={-612} r={38} fill="#C89670" stroke={INK} strokeWidth={4} />
        <path d="M -14 -616 l 6 0 M 8 -616 l 6 0" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <g transform="translate(0,150)">
        <path d="M -30 -598 L -36 -646 L -12 -604 Z M 30 -598 L 36 -646 L 12 -604 Z" fill={o.coat} stroke={INK} strokeWidth={3} />
        <path d="M -30 -600 Q 0 -614 30 -600 Q 26 -500 18 -430 Q 0 -420 -18 -430 Q -26 -500 -30 -600 Z" fill={o.coat} stroke={INK} strokeWidth={4} />
        {o.pinto && <path d="M -8 -598 L 8 -598 L 6 -470 L -6 -470 Z" fill="#F2EEE6" />}
        <path d="M -20 -604 Q 0 -594 20 -604 Q 10 -580 0 -576 Q -10 -580 -20 -604 Z" fill={mane} />
        <path d="M -16 -440 Q 0 -434 16 -440" stroke="#120A06" strokeWidth={5} /><circle cx={-28} cy={-570} r={4} fill="#140A06" /><circle cx={28} cy={-570} r={4} fill="#140A06" /></g>
      </> : <>
        <path d="M -44 -560 Q 0 -580 44 -560 L 52 -420 L -52 -420 Z" fill={o.cloth} stroke={INK} strokeWidth={4} />
        <path d="M -52 -540 L -80 -446 M 52 -540 L 80 -446" stroke={o.cloth} strokeWidth={24} strokeLinecap="round" />
        <circle cx={0} cy={-612} r={38} fill="#B8865E" stroke={INK} strokeWidth={4} />
        {leg(-50, lf(0.75), o.coat, 40)}{leg(50, lf(0.25), o.coat, 40)}
        <path d="M -102 -330 Q -108 -420 -40 -428 Q 0 -432 40 -428 Q 108 -420 102 -330 Q 96 -262 0 -250 Q -96 -262 -102 -330 Z" fill={o.coat} stroke={INK} strokeWidth={5} />
        {o.pinto && <path d="M 30 -410 Q 80 -420 94 -360 Q 70 -320 34 -340 Z" fill="#F2EEE6" />}
        <path d={`M -10 -420 Q ${-16 + Math.sin(f * 0.3) * 8} -320 ${Math.sin(f * 0.3) * 14} ${-220 - (o.gait === 2 ? 50 : 0)} Q 16 -320 10 -420 Z`} fill={mane} stroke={INK} strokeWidth={3} />
      </>}
      <path d="M -40 -626 Q 0 -680 40 -626 Z" fill={o.hat} stroke={INK} strokeWidth={4} />{o.dulga && <path d="M 0 -676 L 0 -700" stroke="#9AA2AC" strokeWidth={6} />}
      {o.spear && <><path d="M 90 -440 L 96 -900" stroke="#5A3A1E" strokeWidth={8} /><path d="M 96 -900 l -9 30 l 18 0 Z" fill="#D6DCE2" stroke={INK} strokeWidth={2} /></>}
      {o.flag && <><path d="M -90 -440 L -96 -960" stroke="#5A3A1E" strokeWidth={8} /><path d={`M -96 -955 Q -40 ${-950 + Math.sin(f * 0.25 + (o.ph ?? 0) * 9) * 14} 30 -940 L 26 -860 Q -40 -872 -96 -870 Z`} fill={o.flag} stroke={INK} strokeWidth={3} /></>}
    </g>
  </g>;
};
