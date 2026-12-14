// ep15 орындары мен заттары: Бетпақдала (күн/түн/таң), сағым-көл, Темірқазық, Қарақұдық, құйын, шырақ, дабыл, мес, тостаған, сексеуіл, сепия
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
import {Vignette} from '../lib/p2/scenery13';

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export type T15 = 'day' | 'noon' | 'dusk' | 'night' | 'dawn';
const SKY: Record<T15, [string, string, string]> = {
  day: ['#5AA6D8', '#CDE4EA', '#F6E8C8'], noon: ['#8AB8D8', '#EAEEDC', '#FFF2D0'], dusk: ['#3A3A6A', '#C86A4A', '#F2B070'],
  night: ['#060A1E', '#14204A', '#2A3458'], dawn: ['#3A4A7A', '#D89A7A', '#F6D8A8'],
};
const GND: Record<T15, [string, string, string]> = {
  day: ['#E6C890', '#D4A866', '#B88648'], noon: ['#EED29A', '#DCB474', '#C09050'], dusk: ['#B8865A', '#946440', '#6A4428'],
  night: ['#3A3448', '#2A2638', '#1A1826'], dawn: ['#C89A70', '#A87650', '#7A5434'],
};
// ── сексеуіл (ірі, бұтақты, жапырағы жоқ дерлік)
export const Saxaul: React.FC<{x: number; y: number; s?: number; night?: boolean}> = ({x, y, s = 1, night}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={6} rx={170} ry={22} fill="rgba(0,0,0,0.18)" />
  <path d="M -10 0 Q -30 -80 -110 -170 M -4 0 Q 20 -110 70 -230 M 4 0 Q 30 -60 140 -120 M -60 -110 Q -120 -130 -170 -200 M 40 -160 Q 90 -190 120 -260 M 90 -100 Q 140 -150 190 -150 M -90 -150 Q -60 -220 -40 -270"
    stroke={night ? '#2A2028' : '#6A5034'} strokeWidth={16} fill="none" strokeLinecap="round" />
  <path d="M -10 0 Q -30 -80 -110 -170 M -4 0 Q 20 -110 70 -230" stroke={night ? '#3A3038' : '#8A6A48'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
  {[[-170, -205], [120, -265], [190, -155], [-40, -275], [-110, -175], [70, -235], [140, -125]].map(([a, b], j) => <ellipse key={j} cx={a} cy={b} rx={40} ry={18} fill={night ? '#2A3A34' : '#8A9A6A'} opacity={0.9} />)}
</g>;
// ── жусан бұталары
const Wormwood: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {[-30, -15, 0, 15, 30].map((a, i) => <path key={i} d={`M 0 0 q ${a * 0.4} -30 ${a} -${40 + (i % 2) * 14}`} stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
// ── сағым-көл: көкжиекте жылтыраған «су», дірілдейді; vanish 0..1 — жоғалады
export const Mirage: React.FC<{x: number; y: number; w?: number; vanish?: number}> = ({x, y, w = 420, vanish = 0}) => { const f = useCurrentFrame(); const o = (1 - vanish) * (0.75 + 0.15 * Math.sin(f * 0.21));
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <defs><linearGradient id="mrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE6F2" /><stop offset="1" stopColor="#6AB4D8" /></linearGradient><filter id="mrb"><feGaussianBlur stdDeviation={3} /></filter></defs>
    <ellipse cx={0} cy={0} rx={w / 2} ry={16} fill="url(#mrg)" filter="url(#mrb)" />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={-w / 2 + 20 + Math.sin(f * 0.3 + i) * 12} y={-12 + i * 4} width={w - 40} height={2} fill="#F4FCFF" opacity={0.5 + 0.4 * Math.sin(f * 0.4 + i * 1.3)} />)}
    {/* шағылысқан бұта кері бейнесі */}
    {[-0.3, 0.1, 0.35].map((k, i) => <path key={i} d={`M ${k * w} -8 l -6 ${18 + Math.sin(f * 0.3 + i) * 4} M ${k * w + 8} -8 l 6 ${16 + Math.sin(f * 0.35 + i) * 4}`} stroke="#5A7A6A" strokeWidth={3} opacity={0.5} />)}
  </g>; };
// ── аспан: жұлдыздар, Темірқазық (hi — жарқырауы), Жетіқарақшы
export const Stars: React.FC<{hi?: number; moon?: boolean}> = ({hi = 0, moon = true}) => { const f = useCurrentFrame();
  return <g>
    {Array.from({length: 160}).map((_, i) => <circle key={i} cx={rnd(i + 500) * 1920} cy={rnd(i + 700) * 520} r={0.8 + rnd(i + 900) * 2} fill="#FFFFFF" opacity={0.35 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    {/* Жетіқарақшы (Үлкен аю) */}
    {[[1180, 300], [1250, 320], [1310, 300], [1370, 290], [1400, 230], [1480, 240], [1470, 300]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4.5} fill="#F4F6FF" />)}
    {hi > 0 && <path d="M 1180 300 L 1250 320 L 1310 300 L 1370 290 L 1400 230 L 1480 240 L 1470 300 L 1370 290" stroke="#9AB4FF" strokeWidth={2} fill="none" opacity={0.5 * hi} strokeDasharray="6 6" />}
    {/* Темірқазық */}
    <g transform="translate(1520,110)"><circle r={30 + 40 * hi} fill="#BFD4FF" opacity={0.15 + 0.25 * hi} /><circle r={7 + 3 * hi} fill="#FFFFFF" />
      <path d={`M -${26 + 20 * hi} 0 L ${26 + 20 * hi} 0 M 0 -${26 + 20 * hi} L 0 ${26 + 20 * hi}`} stroke="#FFFFFF" strokeWidth={2} opacity={0.8} /></g>
    {hi > 0 && <path d="M 1480 240 L 1515 125" stroke="#FFFFFF" strokeWidth={2} strokeDasharray="4 8" opacity={0.6 * hi} />}
    {moon && <g transform="translate(320,170)"><circle r={46} fill="#F4F0DC" /><circle cx={18} cy={-10} r={42} fill="#0A1030" /></g>}
  </g>; };
// ── Бетпақдала: t — тәулік мезгілі; dunes — құм төбелер; heat — аптап дірілі; mirage — [x,y,w,vanish]
export const Betpaq: React.FC<{t?: T15; horizon?: number; id?: string; children?: React.ReactNode; dunes?: boolean; stars?: number; sun?: boolean; heat?: number; mirage?: [number, number, number, number?]; dark?: number; bushes?: boolean; front?: React.ReactNode}> =
  ({t = 'day', horizon = 600, id = 'bp', children, dunes = true, stars = 0, sun = true, heat = 0, mirage, dark = 0, bushes = true, front}) => { const f = useCurrentFrame(); const [s0, s1, s2] = SKY[t]; const [g0, g1, g2] = GND[t]; const night = t === 'night';
  const sunP: [number, number] = t === 'dusk' ? [1500, horizon - 40] : t === 'dawn' ? [380, horizon - 30] : [1500, 150];
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s0} /><stop offset="0.7" stopColor={s1} /><stop offset="1" stopColor={s2} /></linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={g0} /><stop offset="0.5" stopColor={g1} /><stop offset="1" stopColor={g2} /></linearGradient>
      <radialGradient id={`${id}sun`}><stop offset="0" stopColor="#FFFFF4" /><stop offset="0.2" stopColor="#FFF4C0" stopOpacity={0.7} /><stop offset="1" stopColor="#FFE8A0" stopOpacity={0} /></radialGradient>
      <filter id={`${id}b`}><feGaussianBlur stdDeviation={4} /></filter></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    {(night || stars > 0) && <Stars hi={stars} />}
    {sun && !night && <><circle cx={sunP[0]} cy={sunP[1]} r={t === 'noon' ? 380 : 300} fill={`url(#${id}sun)`} /><circle cx={sunP[0]} cy={sunP[1]} r={t === 'noon' ? 64 : 56} fill={t === 'dusk' ? '#FFB060' : '#FFFDF0'} /></>}
    {/* алыс төбелер */}
    <path d={`M 0 ${horizon - 20} Q 300 ${horizon - 70} 620 ${horizon - 30} T 1300 ${horizon - 40} T 1920 ${horizon - 30} L 1920 ${horizon + 20} L 0 ${horizon + 20} Z`} fill={darken(g0, night ? 0.2 : 0.05)} filter={`url(#${id}b)`} opacity={0.9} />
    <rect x={0} y={horizon} width={1920} height={1080 - horizon} fill={`url(#${id}g)`} />
    {mirage && <Mirage x={mirage[0]} y={mirage[1]} w={mirage[2]} vanish={mirage[3] ?? 0} />}
    {!night && [0, 1, 2].map((i) => <rect key={i} x={0} y={horizon - 6 + i * 8} width={1920} height={4} fill="#F4F0E0" opacity={(0.2 + heat * 0.25) * (0.6 + 0.4 * Math.sin(f * 0.2 + i))} />)}
    {/* құм төбелер */}
    {dunes && <g>
      <path d={`M -100 ${horizon + 80} Q 250 ${horizon - 10} 640 ${horizon + 70} Q 900 ${horizon + 120} 1200 ${horizon + 60} Q 1600 ${horizon - 20} 2020 ${horizon + 90} L 2020 ${horizon + 200} L -100 ${horizon + 200} Z`} fill={g1} opacity={0.85} />
      <path d={`M 250 ${horizon - 10} Q 300 ${horizon + 40} 380 ${horizon + 60} M 1600 ${horizon - 20} Q 1660 ${horizon + 40} 1760 ${horizon + 70}`} stroke={darken(g1, 0.15)} strokeWidth={6} fill="none" opacity={0.5} />
    </g>}
    {/* тақыр жарықтары, құм толқыны */}
    {Array.from({length: 22}).map((_, i) => { const x0 = rnd(i * 3) * 1920, y0 = horizon + 160 + rnd(i * 3 + 1) * (1080 - horizon - 160); const k = (y0 - horizon) / (1080 - horizon);
      return <path key={i} d={`M ${x0} ${y0} l ${30 * k} ${8 * k} l ${20 * k} ${-12 * k} M ${x0 + 30 * k} ${y0 + 8 * k} l ${6 * k} ${20 * k}`} stroke={darken(g2, 0.25)} strokeWidth={1 + 2 * k} fill="none" opacity={0.5} />; })}
    {Array.from({length: 7}).map((_, i) => { const yy = horizon + 140 + i * 60; return <path key={i} d={`M 0 ${yy} Q 480 ${yy - 14} 960 ${yy} T 1920 ${yy}`} stroke={darken(g1, 0.1)} strokeWidth={2 + i * 0.5} fill="none" opacity={0.35} />; })}
    {bushes && <>{[[180, horizon + 90, 0.5], [1700, horizon + 150, 0.7], [1140, horizon + 40, 0.3]].map(([sx, sy, k], i) => <Saxaul key={i} x={sx} y={sy} s={k} night={night} />)}
      {Array.from({length: 12}).map((_, i) => <Wormwood key={i} x={rnd(i + 40) * 1920} y={horizon + 60 + rnd(i + 41) * 380} s={0.6 + rnd(i + 42) * 0.8} c={night ? '#2A3A34' : '#8A9A7A'} />)}</>}
    {children}
    {front}
    {dark > 0 && <rect width={1920} height={1080} fill="#0A0814" opacity={dark} />}
    <Vignette id={id} k={night ? 1.5 : 0.9} />
  </g>; };
// ── аптап: ауа дірілі (кадр үстінен)
export const Heat: React.FC<{k?: number}> = ({k = 1}) => { const f = useCurrentFrame();
  return <g opacity={0.18 * k}>{Array.from({length: 9}).map((_, i) => <path key={i} d={`M 0 ${540 + i * 50} Q 480 ${530 + i * 50 + Math.sin(f * 0.25 + i) * 10} 960 ${540 + i * 50} T 1920 ${540 + i * 50}`} stroke="#FFF8E0" strokeWidth={6} fill="none" />)}
    <rect width={1920} height={1080} fill="#FFD890" opacity={0.25} /></g>; };
// ── құйын: k 0..1 — күші; wall — көкжиектегі сары қабырға (0..1 көтерілуі)
export const Storm: React.FC<{k?: number; wall?: number}> = ({k = 1, wall = 0}) => { const f = useCurrentFrame();
  return <g>
    {wall > 0 && <g opacity={clamp(wall * 1.4, 0, 1)}>
      <defs><linearGradient id="stw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B88A50" stopOpacity={0} /><stop offset="0.3" stopColor="#A87A48" /><stop offset="1" stopColor="#8A6038" /></linearGradient><filter id="stb"><feGaussianBlur stdDeviation={10} /></filter></defs>
      <path d={`M -100 640 ${Array.from({length: 12}).map((_, i) => `Q ${i * 180 + 90} ${620 - wall * (420 + rnd(i) * 160) - Math.sin(f * 0.05 + i) * 20} ${i * 180 + 180} ${620 - wall * (380 + rnd(i + 3) * 140)}`).join(' ')} L 2100 640 Z`} fill="url(#stw)" filter="url(#stb)" />
    </g>}
    {k > 0 && <g>
      <rect width={1920} height={1080} fill="#A87A48" opacity={0.55 * k} />
      {Array.from({length: 18}).map((_, i) => { const yy = (rnd(i) * 1200 + Math.sin(f * 0.07 + i) * 40) - 60; const xx = ((rnd(i + 30) * 2400 - f * (22 + rnd(i) * 18)) % 2400 + 2400) % 2400 - 240;
        return <ellipse key={i} cx={xx} cy={yy} rx={260 + rnd(i + 5) * 260} ry={50 + rnd(i + 6) * 50} fill={['#C8985A', '#9A6E40', '#D8B07A'][i % 3]} opacity={0.35 * k} />; })}
      {Array.from({length: 140}).map((_, i) => { const xx = ((rnd(i + 200) * 2000 - f * (40 + rnd(i) * 30)) % 2000 + 2000) % 2000 - 40; const yy = (rnd(i + 400) * 1080 + Math.sin(f * 0.2 + i) * 20);
        return <path key={i} d={`M ${xx} ${yy} l 26 -3`} stroke="#F0D8A8" strokeWidth={2} opacity={0.6 * k} />; })}
      <rect width={1920} height={1080} fill="#3A2410" opacity={0.25 * k} />
    </g>}
  </g>; };
// ── Қарақұдық: тас қаланған шыңырау, шығыр (ағаш тұғыр), арқан, қауға, ағаш науа
export const Well: React.FC<{x: number; y: number; s?: number; rope?: number; bucket?: number; night?: boolean}> = ({x, y, s = 1, rope = 0, bucket = 0, night}) => { const f = useCurrentFrame(); const st = night ? '#5A5260' : '#9A8A72';
  const by = -60 - rope * 240; // қауға биіктігі (rope 0 — құдық ішінде, 1 — шығырда)
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={300} ry={40} fill="rgba(0,0,0,0.2)" />
    {/* науа */}
    <g transform="translate(330,0)"><path d="M -120 -60 L 140 -60 L 120 0 L -100 0 Z" fill="#7A5432" stroke="#3A2414" strokeWidth={4} /><path d="M -110 -56 L 130 -56 L 124 -38 L -104 -38 Z" fill={night ? '#3A4A6A' : '#6AA4C4'} opacity={0.7} />
      {[-80, 0, 80].map((a) => <path key={a} d={`M ${a} -60 L ${a + 4} 0`} stroke="#5A3A20" strokeWidth={3} />)}</g>
    {/* тас шеңбер */}
    <path d="M -200 0 L -200 -130 Q 0 -170 200 -130 L 200 0 Q 0 30 -200 0 Z" fill={st} stroke="#3A3028" strokeWidth={5} />
    {Array.from({length: 18}).map((_, i) => { const r = Math.floor(i / 6), c = i % 6; return <rect key={i} x={-196 + c * 66 + (r % 2) * 30} y={-122 + r * 42} width={60} height={36} rx={8} fill={darken(st, 0.05 + rnd(i) * 0.15)} stroke="#4A3E34" strokeWidth={2} />; })}
    <ellipse cx={0} cy={-135} rx={190} ry={34} fill={darken(st, 0.2)} stroke="#3A3028" strokeWidth={4} /><ellipse cx={0} cy={-132} rx={160} ry={24} fill="#120C08" />
    {/* шығыр */}
    <path d="M -170 -130 L -140 -420 M 170 -130 L 140 -420" stroke="#6A4424" strokeWidth={20} strokeLinecap="round" />
    <path d="M -170 -420 L 170 -420" stroke="#5A3A1E" strokeWidth={22} strokeLinecap="round" />
    <g transform={`translate(0,-420) rotate(${rope * 720})`}><circle r={34} fill="#7A5432" stroke="#3A2414" strokeWidth={4} /><path d="M -34 0 L 34 0 M 0 -34 L 0 34" stroke="#3A2414" strokeWidth={4} /></g>
    {/* арқан мен қауға */}
    <path d={`M 30 -420 L 30 ${by}`} stroke="#B8A070" strokeWidth={5} />
    {rope > 0.15 && <g transform={`translate(30,${by}) rotate(${Math.sin(f * 0.15) * 4})`}>
      <path d="M -36 0 Q -40 60 -24 74 L 24 74 Q 40 60 36 0 Z" fill="#6A4A2A" stroke="#2A1A0E" strokeWidth={4} />
      <path d="M -36 0 Q 0 -30 36 0" stroke="#3A2414" strokeWidth={4} fill="none" />
      <ellipse cx={0} cy={6} rx={34} ry={8} fill={bucket > 0 ? (night ? '#3A4A6A' : '#6AA4C4') : '#2A1A0E'} />
      {bucket > 0 && bucket < 1 && <path d="M -30 8 Q 0 20 30 8" stroke="#8AC4E4" strokeWidth={3} fill="none" />}
    </g>}
  </g>; };
// ── мес (ешкі терісінен су ыдысы); full 0..1, item ретінде қолға ұстатылады
export const Mes: React.FC<{s?: number; r?: number; full?: number}> = ({s = 1, r = 0, full = 0.3}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d={`M -10 -20 L 10 -20 L 14 0 Q ${40 + full * 20} 20 ${36 + full * 18} 80 Q 30 ${120 + full * 10} 0 ${124 + full * 8} Q -30 ${120 + full * 10} ${-36 - full * 18} 80 Q ${-40 - full * 20} 20 -14 0 Z`} fill="#8A5A34" stroke="#3A2210" strokeWidth={4} />
  <path d="M -18 40 Q 0 54 18 40 M -24 80 Q 0 96 24 80" stroke="#5A3A20" strokeWidth={3} fill="none" opacity={0.6} />
  <rect x={-12} y={-28} width={24} height={12} rx={4} fill="#5A3A1E" stroke="#2A1A0E" strokeWidth={3} />
  <path d="M -14 -6 Q -40 -30 -30 -50" stroke="#3A2414" strokeWidth={4} fill="none" />
</g>;
// ── ағаш тостаған (бүйірінен); water 0..1
export const Tostagan: React.FC<{s?: number; r?: number; water?: number}> = ({s = 1, r = 0, water = 0.5}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -44 0 Q -40 40 0 44 Q 40 40 44 0 Z" fill="#8A5A30" stroke="#3A2210" strokeWidth={4} />
  <ellipse cx={0} cy={0} rx={44} ry={10} fill="#6A4022" stroke="#3A2210" strokeWidth={3} />
  {water > 0 && <ellipse cx={0} cy={2} rx={38 * Math.min(1, water + 0.3)} ry={7} fill="#7AB4D4" />}
  <path d="M -30 18 Q 0 30 30 18" stroke="#B88A50" strokeWidth={3} fill="none" opacity={0.7} />
</g>;
// ── шырақ (шам): таяқ ұшындағы шыны-шам; глоу
export const Lantern: React.FC<{s?: number; r?: number; glow?: number}> = ({s = 1, r = 0, glow = 1}) => { const f = useCurrentFrame(); const fl = 1 + Math.sin(f * 0.8) * 0.08;
  return <g transform={`rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={60} r={160 * fl * glow} fill="#FFB040" opacity={0.18} /><circle cx={0} cy={60} r={70 * fl * glow} fill="#FFC060" opacity={0.25} />
    <path d="M 0 -10 L 0 30" stroke="#3A2A1A" strokeWidth={4} />
    <path d="M -22 30 L 22 30 L 26 100 L -26 100 Z" fill="#F8D890" opacity={0.85} stroke="#4A3420" strokeWidth={4} />
    <path d={`M 0 88 Q -8 ${74 - fl * 6} 0 ${56 - fl * 6} Q 8 ${74 - fl * 6} 0 88 Z`} fill="#FF8A20" />
    <path d="M -28 30 L 28 30 L 0 12 Z M -28 100 L 28 100" stroke="#4A3420" strokeWidth={5} fill="#5A4028" />
  </g>; };
// ── дабыл (ағаш шеңбер, тері)
export const Dabyl: React.FC<{x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -70 0 L -60 -90 L 60 -90 L 70 0 Z" fill="#7A4A26" stroke="#2A1A0E" strokeWidth={4} />
  <ellipse cx={0} cy={-90} rx={60} ry={16} fill="#E8D8B0" stroke="#5A4028" strokeWidth={4} />
  {hit > 0 && <ellipse cx={0} cy={-90} rx={60 + hit * 30} ry={16 + hit * 8} fill="none" stroke="#FFF4D0" strokeWidth={3} opacity={hit} />}
  {[-50, -20, 10, 40].map((a) => <path key={a} d={`M ${a} -84 L ${a + 8} -6`} stroke="#3A2414" strokeWidth={3} />)}
</g>;
// ── садақ (қолда, тартылған)
export const Bow: React.FC<{s?: number; r?: number; draw?: number}> = ({s = 1, r = 0, draw = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M 0 -120 Q 50 -60 10 0 Q 50 60 0 120" stroke="#5A3A1E" strokeWidth={8} fill="none" strokeLinecap="round" />
  <path d={`M 0 -120 L ${-draw * 52} -6 L 0 120`} stroke="#E8E0CC" strokeWidth={2} fill="none" />
  {draw > 0 && <><path d={`M ${-draw * 52} -6 L 88 -2`} stroke="#6A4A2A" strokeWidth={4} /><path d="M 100 -2 l -14 -6 l 0 12 Z" fill="#9AA2AC" stroke="#3A3A3A" strokeWidth={1.5} />
    <path d={`M ${-draw * 52 + 4} -6 l 12 -6 M ${-draw * 52 + 4} -6 l 12 6`} stroke="#C0392B" strokeWidth={3} /></>}
</g>;
// ── қалта (топырақ салынған кішкене қап)
export const Qalta: React.FC<{s?: number; r?: number; open?: number}> = ({s = 1, r = 0, open = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -10 -14 Q -34 10 -30 40 Q -20 60 0 60 Q 20 60 30 40 Q 34 10 10 -14 Z" fill="#9A3A2A" stroke="#3A1410" strokeWidth={3} />
  <path d="M -12 -10 Q 0 -4 12 -10" stroke="#E2B83A" strokeWidth={3} fill="none" />
  {[0, 1, 2].map((i) => <circle key={i} cx={-12 + i * 12} cy={30} r={4} fill="#E2B83A" />)}
  {open > 0 && <ellipse cx={0} cy={-14} rx={12} ry={5} fill="#4A3420" />}
</g>;
// ── сепия (еске түсіру)
export const Sepia: React.FC<{children: React.ReactNode; id?: string}> = ({children, id = 'sep'}) => <g>
  <defs><filter id={id}><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter></defs>
  <g filter={`url(#${id})`}>{children}</g>
  <rect width={1920} height={1080} fill="#3A2410" opacity={0.15} />
  {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${rnd(i + 3) * 1920} 0 L ${rnd(i + 3) * 1920 + 4} 1080`} stroke="#2A1A0A" strokeWidth={1} opacity={0.2} />)}
  <rect x={20} y={20} width={1880} height={1040} fill="none" stroke="#2A1A0A" strokeWidth={40} opacity={0.35} rx={40} />
</g>;
// ── құмға түскен із / ағып жатқан құм (ірі план)
export const SandFlow: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 400}) => { const f = useCurrentFrame();
  return <g>{Array.from({length: 40}).map((_, i) => { const tt = ((f * 0.03 + rnd(i)) % 1); return <circle key={i} cx={x - w / 2 + rnd(i + 3) * w + tt * 80} cy={y + tt * 200} r={2 + rnd(i + 4) * 2} fill="#D8B07A" opacity={1 - tt} />; })}</g>; };
