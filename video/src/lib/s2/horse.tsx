// 2-маусым: шынайы ірі ат (бүйірден). Жүрістер: тұр / аяң (4 такт) / желіс (диагональ) / шабыс (көлденең галоп, ұшу фазасы).
// Өлшем: шоқтығы ≈ 395 px (s=1), адам ≈ 440 px → нақты пропорция (1.55 м / 1.75 м). Оңға қарайды, жер y=0.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {hash} from '../util';
import {darken, lighten} from '../p2/face';

type Pt = [number, number];
const rad = (a: number) => (a * Math.PI) / 180;
const end = (p: Pt, a: number, L: number): Pt => [p[0] + Math.sin(rad(a)) * L, p[1] + Math.cos(rad(a)) * L];
const seg = (p1: Pt, p2: Pt, w1: number, w2: number) => { const dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
  const a = [p1[0] + nx * w1 / 2, p1[1] + ny * w1 / 2], b = [p2[0] + nx * w2 / 2, p2[1] + ny * w2 / 2], c = [p2[0] - nx * w2 / 2, p2[1] - ny * w2 / 2], d = [p1[0] - nx * w1 / 2, p1[1] - ny * w1 / 2];
  return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} A ${w2 / 2} ${w2 / 2} 0 0 0 ${c[0]} ${c[1]} L ${d[0]} ${d[1]} A ${w1 / 2} ${w1 / 2} 0 0 0 ${a[0]} ${a[1]} Z`; };
const sm = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const INK = '#1E140E';
const rnd2 = (x: number) => { const v = Math.sin(x * 91.7 + 3.1) * 43758.5; return v - Math.floor(v); };

export type Gait = 'stand' | 'walk' | 'trot' | 'gallop' | 'graze';
// жер бетіндегі жылдамдық (px/кадр, s=1) — аяқ сырғымауы үшін
export const GAIT_V: Record<Gait, number> = {stand: 0, graze: 0, walk: 8.8, trot: 25, gallop: 80};
const G = {
  walk: {cyc: 0.03, duty: 0.62, A: 16, Ff: 62, Fh: 46, off: [0.5, 0.75, 0, 0.25], bob: 3, pitch: 1},
  trot: {cyc: 0.047, duty: 0.45, A: 22, Ff: 86, Fh: 62, off: [0.5, 0, 0, 0.5], bob: 8, pitch: 1.5},
  gallop: {cyc: 0.08, duty: 0.34, A: 31, Ff: 105, Fh: 78, off: [0.1, 0.42, 0, 0.54], bob: 16, pitch: 5},
} as const;
// off: [арғы артқы, арғы алдыңғы, бергі артқы, бергі алдыңғы]

export type Tack = {saddle?: boolean; blanket?: string; orn?: string; silver?: boolean; breast?: boolean; crupper?: boolean; stirrup?: boolean};
export type Horse20P = {x: number; y: number; s?: number; facing?: 1 | -1; gait?: Gait; speed?: number; coat?: string; mane?: string; points?: 'black' | 'self';
  blaze?: 'star' | 'blaze' | 'none'; socks?: number; dapple?: boolean; head?: number; ears?: number; snort?: number; tack?: Tack | false; bridle?: boolean; reins?: 'up' | 'down' | 'none';
  name?: string; phase?: number; tail?: number; pinto?: number; eyeClosed?: boolean; felt?: number; shadow?: boolean; dust?: boolean};

// салт-ер үстіндегі отыратын нүкте (жергілікті координат)
export const SEAT: Pt = [-6, -420];
export const horsePose = (f: number, gait: Gait, name = 'horse', phase = 0, speed = 1) => {
  const h = hash(name); const g = gait === 'stand' || gait === 'graze' ? null : G[gait];
  const ph = g ? ((f * g.cyc * speed + h * 3 + phase) % 1 + 1) % 1 : 0;
  const bob = g ? (gait === 'gallop' ? -Math.cos(ph * Math.PI * 2) * g.bob : -Math.abs(Math.sin(ph * Math.PI * 2)) * g.bob) : Math.sin(f * 0.05 + h * 5) * 0.8;
  const pitch = g ? Math.sin(ph * Math.PI * 2 + 0.6) * g.pitch : 0;
  return {ph, bob, pitch};
};

export const Horse20: React.FC<Horse20P> = (p) => {
  const uid = useId().replace(/:/g, ''); const f = useCurrentFrame() + (p.phase ?? 0) * 0; const h = hash(p.name ?? 'horse');
  const gait: Gait = p.gait ?? 'stand'; const g = gait === 'stand' || gait === 'graze' ? null : G[gait];
  const {ph, bob, pitch} = horsePose(f, gait, p.name, p.phase ?? 0, p.speed ?? 1);
  const coat = p.coat ?? '#7A4A2A'; const pts = p.points ?? 'black'; const mane = p.mane ?? (pts === 'black' ? '#16100C' : darken(coat, 0.35));
  const legLow = pts === 'black' ? '#1E1612' : coat; const far = darken(coat, 0.28); const farLow = pts === 'black' ? '#120C0A' : far;
  const leg = (off: number, front: boolean) => { if (!g) return {sw: front ? 2 : -3, fl: 0}; const t = ((ph + off) % 1 + 1) % 1; const A = g.A; const F = front ? g.Ff : g.Fh;
    if (t < g.duty) return {sw: A - (t / g.duty) * 2 * A, fl: 0}; const q = (t - g.duty) / (1 - g.duty); return {sw: -A + 2 * A * sm(q), fl: Math.sin(q * Math.PI) * F}; };
  const sock = p.socks ?? 0;
  const Hoof: React.FC<{at: Pt; a: number}> = ({at, a}) => <g transform={`translate(${at[0]},${at[1]}) rotate(${a})`}>
    <path d="M -15 -10 L 14 -10 L 22 12 Q 4 16 -17 12 Z" fill="#2E2620" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" /><path d="M -14 -6 L 15 -6" stroke="#5A4A3E" strokeWidth={2} />
    {(p.felt ?? 0) > 0 && <g opacity={Math.min(1, (p.felt ?? 0) * 1.6)}><path d={`M -22 16 Q -27 -16 -16 -44 L 18 -44 Q 28 -16 26 16 Q 2 22 -22 16 Z`} fill="#D9CBA8" stroke={INK} strokeWidth={2.4} /><path d="M -20 -28 Q 2 -24 24 -28" stroke="#6A4A2A" strokeWidth={4} fill="none" /></g>}</g>;
  // алдыңғы аяқ: иық-шынтақ (денеде) → білек → тізе (карпус) → жіліншік → тұяқ үсті буын → бақай → тұяқ
  const front = (x: number, L: {sw: number; fl: number}, isFar: boolean) => { const c = isFar ? far : coat, lo = isFar ? farLow : legLow;
    const top: Pt = [x + 18, -300]; const el: Pt = [x + L.sw * 0.5 - 4, -236]; const kn = end(el, L.sw + L.fl * 0.12, 108); const fe = end(kn, L.sw - L.fl, 96); const pa = L.sw - L.fl * 1.25 + 30; const ho = end(fe, pa, 30);
    const white = !isFar && sock > 0;
    return <g>
      <path d={seg(top, el, 92, 66)} fill={c} stroke={INK} strokeWidth={2.6} />
      <path d={seg(el, kn, 54, 26)} fill={c} stroke={INK} strokeWidth={2.6} />
      <path d={seg(kn, fe, 26, 21)} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.6} />
      <circle cx={kn[0]} cy={kn[1]} r={16} fill={lo} stroke={INK} strokeWidth={2.4} /><circle cx={kn[0]} cy={kn[1]} r={13} fill={white ? '#EEE8DC' : lo} />
      <path d={seg(fe, ho, 22, 20)} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.6} /><circle cx={fe[0]} cy={fe[1]} r={13} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.2} />
      <path d={`M ${fe[0] - 12} ${fe[1] + 4} q -6 10 -2 18`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} />
      <path d={seg(el, [(el[0] + kn[0]) / 2, (el[1] + kn[1]) / 2], 30, 14)} fill="#FFF" opacity={isFar ? 0 : 0.07} />
      <Hoof at={ho} a={-(pa - 30) * 0.55} />
    </g>; };
  // артқы аяқ: сан → тізе → сирақ → тілерсек (сүйір) → жіліншік → тұяқ
  const hind = (x: number, L: {sw: number; fl: number}, isFar: boolean) => { const c = isFar ? far : coat, lo = isFar ? farLow : legLow;
    const hp: Pt = [x, -330]; const st = end(hp, 24 + L.sw * 0.7, 108); const hk = end(st, -34 + L.sw * 0.8 - L.fl * 0.35, 118); const fe = end(hk, L.sw + 6 - L.fl, 104); const pa = L.sw - L.fl * 1.1 + 32; const ho = end(fe, pa, 30);
    const white = !isFar && sock > 1;
    return <g>
      <path d={seg(hp, st, 132, 84)} fill={c} stroke={INK} strokeWidth={2.6} />
      <path d={seg(st, hk, 74, 34)} fill={c} stroke={INK} strokeWidth={2.6} />
      <path d={`M ${hk[0] - 6} ${hk[1] - 6} l -18 -6 l 6 14 Z`} fill={c} stroke={INK} strokeWidth={2} />
      <path d={seg(hk, fe, 27, 21)} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.6} /><circle cx={hk[0]} cy={hk[1]} r={17} fill={c} stroke={INK} strokeWidth={2.4} /><circle cx={hk[0]} cy={hk[1]} r={14} fill={c} />
      <path d={seg(fe, ho, 22, 20)} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.6} /><circle cx={fe[0]} cy={fe[1]} r={13} fill={white ? '#EEE8DC' : lo} stroke={INK} strokeWidth={2.2} />
      <Hoof at={ho} a={-(pa - 32) * 0.55} />
    </g>; };
  // дене пішіні: кеуде, шоқтық, арқа, сауыр, бөксе, құрсақ
  const body = 'M 252 -318 Q 262 -262 210 -238 Q 150 -214 60 -210 Q -40 -206 -120 -222 Q -186 -232 -222 -266 Q -262 -300 -258 -350 Q -250 -392 -196 -404 Q -150 -410 -96 -392 Q -30 -372 30 -380 Q 96 -392 132 -408 Q 170 -404 208 -380 Q 248 -356 252 -318 Z';
  const spd = gait === 'gallop' ? 1 : gait === 'trot' ? 0.55 : gait === 'walk' ? 0.2 : 0;
  // құйрық: шабыста көтеріліп, артқа ұшады
  const tw = Math.sin(f * 0.09 + h * 4) * 6 + (p.tail ?? 0) * Math.sin(f * 0.35) * 18 + Math.sin(f * 0.5) * 10 * spd;
  const tailA = -spd * 52; const tail = (() => { const b: Pt = [-252, -360]; const m = end(b, -20 + tailA * 0.6, 120); const e = end(m, -8 + tailA + tw * 0.4, 160);
    return `M ${b[0] + 6} ${b[1] - 14} Q ${m[0] - 30 + tw} ${m[1]} ${e[0] + tw} ${e[1]} Q ${e[0] + 18 + tw} ${e[1] + 10} ${e[0] + 34 + tw * 0.5} ${e[1] - 6} Q ${m[0] + 34} ${m[1] + 10} ${b[0] + 20} ${b[1] + 18} Z`; })();
  // мойын+бас бұрышы: шабыста басы алға созылып, ырғақпен қозғалады
  const hd = (p.head ?? 0) + (g ? Math.sin(ph * Math.PI * 2 + 1.2) * (gait === 'gallop' ? 7 : 3) : Math.sin(f * 0.035 + h * 5) * 2) - spd * 14 + (p.snort ? -8 * p.snort : 0) + (gait === 'graze' ? 62 : 0);
  const T = p.tack === false ? null : {saddle: true, blanket: '#9A1E24', orn: '#E2B84A', silver: true, breast: true, crupper: true, stirrup: true, ...(p.tack ?? {})};
  const L = (i: number, fr: boolean) => leg(g ? g.off[i] : 0, fr);
  const s = p.s ?? 1, fc = p.facing ?? 1;
  return <g transform={`translate(${p.x},${p.y}) scale(${s * fc},${s})`}>
    <defs>
      <linearGradient id={`${uid}c`} x1="0" y1="-410" x2="0" y2="-205" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={lighten(coat, 0.22)} /><stop offset="0.45" stopColor={coat} /><stop offset="1" stopColor={darken(coat, 0.3)} /></linearGradient>
      <radialGradient id={`${uid}m`} cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#FFF" stopOpacity={0.22} /><stop offset="1" stopColor="#FFF" stopOpacity={0} /></radialGradient>
      <clipPath id={`${uid}pb`}><path d={body} /></clipPath>
      {p.dapple && <pattern id={`${uid}d`} width={46} height={40} patternUnits="userSpaceOnUse"><circle cx={12} cy={10} r={9} fill="#FFF" opacity={0.13} /><circle cx={34} cy={30} r={11} fill="#FFF" opacity={0.11} /></pattern>}
    </defs>
    {(p.shadow ?? true) && <ellipse cx={0} cy={4} rx={250 + bob * 2} ry={16} fill="rgba(20,12,6,0.26)" />}
    <g transform={`translate(0,${bob}) rotate(${-pitch},0,-320)`}>
      {hind(-188, L(0, false), true)}{front(150, L(1, true), true)}
      <path d={tail} fill={mane} stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2].map((i) => <path key={i} d={tail} fill="none" stroke={lighten(mane, 0.25)} strokeWidth={2} opacity={0.35} transform={`translate(${i * 6 - 6},${i * 4})`} />)}
      {hind(-176, L(2, false), false)}
      <path d={body} fill={`url(#${uid}c)`} stroke={INK} strokeWidth={3} />
      {p.dapple && <path d={body} fill={`url(#${uid}d)`} />}
      {(p.pinto ?? 0) > 0 && <g clipPath={`url(#${uid}pb)`}>{[[-150, -300, 90, 70], [10, -250, 80, 50], [120, -340, 60, 50], [-60, -380, 50, 30], [-230, -250, 50, 50]].slice(0, 2 + Math.round((p.pinto ?? 0) * 3)).map(([a, b, rx, ry], i) => <path key={i} d={`M ${a - rx} ${b} Q ${a - rx * 0.6} ${b - ry * 1.1} ${a + rx * 0.2} ${b - ry} Q ${a + rx * 1.1} ${b - ry * 0.5} ${a + rx} ${b + ry * 0.3} Q ${a + rx * 0.3} ${b + ry * 1.2} ${a - rx * 0.5} ${b + ry * 0.8} Q ${a - rx * 1.2} ${b + ry * 0.4} ${a - rx} ${b} Z`} fill="#F2EEE6" stroke={INK} strokeWidth={1.2} transform={`rotate(${(rnd2(h + i) - 0.5) * 40},${a},${b})`} />)}</g>}
      {/* бұлшықет: иық, сауыр, қабырға */}
      <ellipse cx={-170} cy={-330} rx={78} ry={62} fill={`url(#${uid}m)`} /><ellipse cx={170} cy={-316} rx={62} ry={66} fill={`url(#${uid}m)`} />
      <path d="M 120 -392 Q 92 -320 128 -250" stroke="#000" strokeWidth={5} opacity={0.12} fill="none" /><path d="M -110 -384 Q -96 -330 -132 -246" stroke="#000" strokeWidth={5} opacity={0.12} fill="none" />
      <path d="M -40 -262 Q 20 -250 80 -258 M -30 -286 Q 20 -276 70 -282" stroke="#000" strokeWidth={3} opacity={0.08} fill="none" />
      <path d="M -230 -292 Q -210 -246 -170 -232" stroke="#000" strokeWidth={6} opacity={0.12} fill="none" />
      {front(166, L(3, true), false)}
      {/* ер-тұрман: тоқым, қазақы ер, айыл, өмілдірік, құйысқан */}
      {T && T.saddle && <g>
        <path d="M -118 -404 Q -14 -386 96 -402 L 104 -300 Q -10 -284 -126 -300 Z" fill={T.blanket} stroke={INK} strokeWidth={2.6} />
        <path d="M -114 -312 Q -10 -298 100 -312" stroke={T.orn} strokeWidth={5} fill="none" /><path d="M -110 -326 Q -10 -312 98 -326" stroke={T.orn} strokeWidth={2} fill="none" strokeDasharray="10 6" />
        {[-80, -30, 20, 70].map((xx, i) => <path key={i} d={`M ${xx} -318 q 10 -12 20 0 q -10 12 -20 0`} fill={T.orn} opacity={0.9} />)}
        <path d="M -86 -404 Q -88 -446 -70 -448 L -58 -418 Q -6 -410 30 -418 L 44 -456 Q 64 -454 60 -404 Q -6 -392 -86 -404 Z" fill="#6A4226" stroke={INK} strokeWidth={2.6} />
        <path d="M -60 -416 Q -6 -406 40 -416" stroke="#3A2212" strokeWidth={4} fill="none" />
        {T.silver && <>{[[-72, -440], [50, -448], [-20, -410]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5.5} fill="#D6DCE2" stroke={INK} strokeWidth={1.4} />)}
          <path d="M -86 -404 Q -6 -392 60 -404" stroke="#C8CED6" strokeWidth={2.4} fill="none" /></>}
        <path d="M -16 -396 L -8 -222" stroke="#3A2618" strokeWidth={10} /><rect x={-26} y={-230} width={30} height={10} rx={3} fill="#A8AEB6" stroke={INK} strokeWidth={1.4} />
        {T.breast && <g><path d="M 80 -380 Q 200 -300 246 -300" stroke="#4A2A16" strokeWidth={10} fill="none" />
          {[0.25, 0.5, 0.75].map((k, i) => <circle key={i} cx={80 + 166 * k} cy={-380 + 80 * k + Math.sin(k * 3) * 8} r={8} fill={T.silver ? '#D6DCE2' : T.orn} stroke={INK} strokeWidth={1.4} />)}
          <path d="M 236 -298 l 4 26 l -10 0 Z" fill={T.orn} stroke={INK} strokeWidth={1.2} /></g>}
        {T.crupper && <path d="M -116 -392 Q -190 -400 -246 -368" stroke="#4A2A16" strokeWidth={8} fill="none" />}
      </g>}
      {/* мойын, жал, бас */}
      <g transform={`rotate(${hd},180,-380)`}>
        <path d="M 120 -404 Q 168 -500 262 -576 L 318 -560 Q 318 -480 292 -414 Q 272 -350 250 -308 Q 190 -320 120 -404 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={3} />
        <path d="M 196 -380 Q 240 -450 286 -520" stroke="#000" strokeWidth={14} opacity={0.1} fill="none" /><path d="M 150 -420 Q 200 -500 260 -556" stroke="#FFF" strokeWidth={8} opacity={0.09} fill="none" />
        {/* жал: жылдамдыққа қарай артқа ұшады */}
        <path d={`M 128 -408 Q 170 -510 262 -584 Q 270 -572 278 -568 Q ${200 - spd * 40 + Math.sin(f * 0.3) * 4 * spd} ${-480 - spd * 20} ${148 - spd * 30} ${-392 - spd * 14} Z`} fill={mane} stroke={INK} strokeWidth={2.4} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const bx = 146 + i * 22, by = -414 - i * 28; return <path key={i} d={`M ${bx} ${by} q ${-14 - spd * 34} ${10 - spd * 6} ${-20 - spd * 46 + Math.sin(f * 0.4 + i) * 6 * spd} ${30 - spd * 16}`} stroke={mane} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
        {/* бас: шынайы сына пішін, жақ сүйек, танау */}
        <g transform="translate(286,-580) rotate(4)">
          <path d="M -20 -14 Q 12 -28 42 2 L 110 86 Q 130 108 122 126 Q 112 142 90 136 L 72 126 Q 50 112 32 102 Q 10 94 -6 94 Q -42 90 -44 54 Q -44 16 -20 -14 Z" fill={`url(#${uid}c)`} stroke={INK} strokeWidth={3} />
          <path d="M -40 60 Q -10 96 34 100" stroke="#000" strokeWidth={10} opacity={0.14} fill="none" /><ellipse cx={-8} cy={52} rx={30} ry={30} fill="#000" opacity={0.08} /><path d="M 30 22 Q 70 50 100 92" stroke="#FFF" strokeWidth={6} opacity={0.1} fill="none" />
          <path d="M 78 126 Q 102 136 122 126 Q 134 114 128 98" fill="#2A1E18" opacity={0.55} />
          {p.blaze !== 'none' && (p.blaze === 'blaze' ? <path d="M 22 -24 Q 36 -14 44 6 L 112 92 Q 120 106 114 116 L 104 106 L 34 18 Q 22 -2 22 -24 Z" fill="#F2EEE6" stroke={INK} strokeWidth={1.4} /> : p.blaze === 'star' ? <path d="M 26 -12 l 6 10 l 10 2 l -8 6 l 2 10 l -10 -6 l -8 6 l 2 -10 l -8 -6 l 10 -2 Z" fill="#F2EEE6" /> : null)}
          <g transform={`rotate(${(p.ears ?? 0) * -1 + spd * 18},-4,-14)`}><path d="M -14 -16 L -10 -62 L 10 -22 Z" fill={coat} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" /><path d="M 4 -22 L 14 -60 L 24 -18 Z" fill={darken(coat, 0.3)} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" /></g>
          <path d="M -8 -24 Q 22 -30 32 -2 Q 16 -8 6 0 Q 0 -12 -8 -24 Z" fill={mane} stroke={INK} strokeWidth={1.6} />
          {p.eyeClosed ? <path d="M 18 18 q 9 5 18 0" stroke={INK} strokeWidth={3} fill="none" /> : <g><ellipse cx={27} cy={16} rx={10} ry={7.5} fill="#140A06" stroke={INK} strokeWidth={2} transform="rotate(38,27,16)" /><circle cx={30} cy={13} r={2.6} fill="#FFF" /><path d="M 13 9 Q 27 2 41 12" stroke={INK} strokeWidth={2} fill="none" /></g>}
          <path d="M 108 94 q 10 -6 14 6 q -6 6 -12 2" fill="#120A06" stroke={INK} strokeWidth={2} /><path d="M 82 124 Q 96 128 110 124" stroke={INK} strokeWidth={2} fill="none" />
          {(p.bridle ?? true) && <g fill="none" stroke="#3A2214" strokeWidth={6}><path d="M -2 -14 L 40 76" /><path d="M -2 -10 Q -22 18 -10 46" /><path d="M 30 62 Q 70 58 104 74" /><path d="M 64 92 L 88 112" />
            {T?.silver && [[16, 30], [36, 66], [70, 64]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#D6DCE2" stroke={INK} strokeWidth={1.2} />)}
            <circle cx={88} cy={114} r={7} stroke="#A8AEB6" strokeWidth={3.5} />
            {p.reins !== 'none' && <path d={p.reins === 'down' ? 'M 88 114 Q 70 230 10 270' : 'M 88 114 Q 20 170 -110 196'} stroke="#3A2214" strokeWidth={4.5} />}</g>}
        </g>
      </g>
    </g>
    {p.dust && g && gait !== 'walk' && [0, 1, 2, 3, 4].map((i) => { const k = ((f * 0.06 + i / 5) % 1); return <ellipse key={i} cx={-240 - k * 260} cy={-10 - k * 50} rx={40 + k * 90} ry={18 + k * 40} fill="#C8B490" opacity={(1 - k) * 0.28 * spd} />; })}
  </g>;
};
