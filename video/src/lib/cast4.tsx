import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person, PersonProps, Look} from './Puppet';
import {C, OUT, SW} from './theme';
import {hash} from './util';
type P = Omit<PersonProps, 'name' | 'look' | 'age'>;
export const LOOKS4: Record<string, Look> = {
  temirQyzy: {coat: '#B3263A', coat2: C.gold, belt: C.gold, pants: '#B3263A', dress: '#F4EEE2', hat: 'saukele', hatColor: '#7A1E2A', skin: '#EDC29C'},
  kunke: {coat: '#7A6A5A', coat2: '#A8988A', belt: '#5A4A3A', pants: '#5A4A3A', dress: '#8E8070', hat: 'scarf', hatColor: '#B8A890', skin: '#E3B48A'},
  shoiyn: {coat: '#3A3A42', coat2: '#6E6E7A', belt: '#1E1E24', pants: '#2A2A30', hat: 'none', skin: '#8A8E96', beard: 'black', wide: 1.4, eyeColor: '#C0392B'},
  bektory: {coat: '#3E1F4E', coat2: '#8E5BB0', belt: C.gold, pants: '#3E1F4E', dress: '#5E2E78', hat: 'saukele', hatColor: '#2A1236', skin: '#D8C4D8', eyeColor: '#8E44AD'},
  guide: {coat: '#5A6A4A', coat2: '#8A9A6A', belt: '#3A4A2A', hat: 'takiya', hatColor: '#3A4A2A', scales: true},
};
export const TemirQyzy: React.FC<P> = (p) => <Person name="temirqyzy" look={LOOKS4.temirQyzy} age="youth" {...p} />;
export const Bektory: React.FC<P> = (p) => <Person name="bektory" look={LOOKS4.bektory} age="youth" {...p} />;
export const Kunke: React.FC<P> = (p) => <Person name="kunke" look={LOOKS4.kunke} age="youth" {...p} />;
export const Guide: React.FC<P & {n: number}> = ({n, ...p}) => <Person name={'gd' + n} look={LOOKS4.guide} age="adult" {...p} />;
// Шойынқұлақ: великан, серо-железная кожа, огромные чугунные уши-котлы
export const Shoiyn: React.FC<P> = ({scale = 1, ...p}) => {
  const s = scale * 1.6; const f = useCurrentFrame();
  return <g><Person name="shoiyn" look={LOOKS4.shoiyn} age="adult" scale={s} {...p} />
    {/* уши-котлы поверх головы: голова взрослого на высоте ≈ (118+142+10+54)·s */}
    <g transform={`rotate(${(p.rot ?? 0) * (p.facing ?? 1)},${p.x},${p.y})`}>{[-1, 1].map((sd) => <g key={sd} transform={`translate(${p.x + sd * 78 * s * (p.facing ?? 1)},${p.y - 310 * s}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={34} ry={46} fill="#2E2E34" stroke={OUT} strokeWidth={SW} /><ellipse cx={0} cy={-10} rx={22} ry={30} fill="#4A4A52" stroke={OUT} strokeWidth={3} />
      <path d={`M -20 -40 q 20 -14 40 0`} stroke="#6E6E7A" strokeWidth={5} fill="none" />{f % 90 < 3 && <circle cx={10} cy={-30} r={6} fill="#FFF" opacity={0.7} />}</g>)}</g></g>;
};
// окаменевшая Жалмауыз: серый силуэт старухи из камня с трещинами
export const StoneWitch: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -90 0 L -70 -200 Q -40 -330 20 -340 Q 90 -330 100 -240 L 120 0 Z" fill="#8A8580" stroke={OUT} strokeWidth={SW} />
    <circle cx={30} cy={-360} r={58} fill="#9A958F" stroke={OUT} strokeWidth={SW} />
    <path d="M 70 -360 Q 110 -340 80 -320" fill="#9A958F" stroke={OUT} strokeWidth={4} />
    <path d="M -40 -150 l 30 40 l -10 50 M 40 -260 l -20 40 l 20 30 M 10 -380 l 15 25" stroke="#5E5A56" strokeWidth={4} fill="none" />
    {[-30, 10, 50].map((dx) => <path key={dx} d={`M ${dx} -400 L ${dx + 10} -440`} stroke="#7A7570" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);
// бәйтерек: высокий тополь, светлая кора, гнездо на вершине
export const Baiterek: React.FC<{x: number; y: number; s?: number; bend?: number; nest?: boolean}> = ({x, y, s = 1, bend = 0, nest = true}) => {
  const f = useCurrentFrame(); const sw = Math.sin(f * 0.04) * 2 + bend;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`rotate(${sw},0,0)`}>
      <path d="M -60 0 Q -40 -500 -25 -1000 L 25 -1000 Q 40 -500 60 0 Z" fill="#CFC2A8" stroke={OUT} strokeWidth={SW} />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-30 + (i % 3) * 20} ${-80 - i * 75} q 10 -8 20 0`} stroke="#8A7E66" strokeWidth={4} fill="none" />)}
      {[[-1, -520], [1, -640], [-1, -760], [1, -860]].map(([sd, yy], i) => <path key={'b' + i} d={`M 0 ${yy} q ${sd * 120} -60 ${sd * 220} -150`} stroke="#8A7E66" strokeWidth={18} fill="none" strokeLinecap="round" />)}
      {Array.from({length: 14}).map((_, i) => { const yy = -480 - i * 45; const r = 150 - Math.abs(i - 6) * 12; return <ellipse key={'l' + i} cx={(i % 2 ? 40 : -40)} cy={yy} rx={r} ry={70} fill={i % 3 ? '#5E8E3A' : '#6FA34A'} stroke={OUT} strokeWidth={4} opacity={0.96} />; })}
      {nest && <g transform="translate(0,-1030)"><ellipse cx={0} cy={0} rx={150} ry={50} fill="#7A5A34" stroke={OUT} strokeWidth={SW} />{Array.from({length: 10}).map((_, i) => <line key={i} x1={-150 + i * 30} y1={-20} x2={-120 + i * 30} y2={30} stroke="#4E3A22" strokeWidth={5} />)}</g>}
    </g>
  </g>;
};
// птенец самұрық: пушистый серый, крупный клюв
export const Chick: React.FC<{x: number; y: number; s?: number; open?: boolean; name?: string; facing?: 1 | -1; happy?: boolean}> = ({x, y, s = 1, open, name = 'ch', facing = 1, happy}) => {
  const f = useCurrentFrame(); const h = hash(name); const b = Math.sin(f * 0.25 + h * 9) * 4; const mo = open ? 0.6 + 0.4 * Math.abs(Math.sin(f * 0.6 + h * 5)) : 0;
  return <g transform={`translate(${x},${y + b}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={-60} rx={62} ry={66} fill="#9A9AA6" stroke={OUT} strokeWidth={SW} />
    {[-40, -10, 20].map((dx) => <path key={dx} d={`M ${dx} -120 q 6 -20 12 0`} stroke={OUT} strokeWidth={3} fill="#B4B4BE" />)}
    <circle cx={20} cy={-80} r={11} fill={C.white} stroke={OUT} strokeWidth={3} /><circle cx={23} cy={-80} r={6} fill={OUT} />{happy && <path d="M 10 -96 q 10 -8 20 0" stroke={OUT} strokeWidth={3} fill="none" />}
    <path d={`M 48 -66 L 92 ${-58 - mo * 4} L 50 -52 Z`} fill="#E2B23A" stroke={OUT} strokeWidth={4} />
    <path d={`M 48 -50 L 88 ${-46 + mo * 14} L 50 -42 Z`} fill="#D9A02A" stroke={OUT} strokeWidth={4} />
  </g>;
};
// айдаһар: длинный змей с гребнем и лапами
export const Aidahar: React.FC<{x: number; y: number; s?: number; rot?: number; climb?: number; dead?: boolean; name?: string}> = ({x, y, s = 1, rot = 0, climb = 1, dead, name = 'dr'}) => {
  const f = useCurrentFrame(); const ph = dead ? 0 : f * 0.15 * climb;
  const N = 28; const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push([-700 + t * 700, Math.sin(ph - t * 6) * 26 * (dead ? 0.2 : 1)]); }
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L '); const [hx, hy] = pts[N];
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d={d} stroke={OUT} strokeWidth={72} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#5E7A3A" strokeWidth={60} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#C9B26A" strokeWidth={18} fill="none" strokeLinecap="round" transform="translate(0,16)" opacity={0.8} />
    {pts.filter((_, i) => i % 2 === 0 && i < N - 1).map(([px, py], i) => <path key={i} d={`M ${px - 12} ${py - 26} L ${px} ${py - 52} L ${px + 12} ${py - 26} Z`} fill="#A0442A" stroke={OUT} strokeWidth={3} />)}
    {[0.3, 0.6].map((t) => { const p = pts[Math.round(t * N)]; return <g key={t} transform={`translate(${p[0]},${p[1] + 28})`}><line x1={0} y1={0} x2={-10} y2={46} stroke={OUT} strokeWidth={16} strokeLinecap="round" /><path d="M -22 46 l 6 14 M -10 48 l 2 16 M 2 46 l 8 14" stroke={OUT} strokeWidth={5} /></g>; })}
    <g transform={`translate(${hx},${hy})`}><path d="M -30 -40 L 90 -30 Q 130 0 90 30 L -30 40 Z" fill="#5E7A3A" stroke={OUT} strokeWidth={SW} />
      {!dead ? <><circle cx={40} cy={-14} r={11} fill="#E7D44A" stroke={OUT} strokeWidth={3} /><ellipse cx={42} cy={-14} rx={3} ry={9} fill={OUT} /></> : <path d="M 30 -22 l 20 16 M 50 -22 l -20 16" stroke={OUT} strokeWidth={5} />}
      <path d="M 60 12 L 110 18 M 70 12 l 4 12 M 85 14 l 4 12" stroke={C.white} strokeWidth={5} />
      <path d="M -10 -40 l -20 -30 M 10 -40 l -6 -32" stroke="#A0442A" strokeWidth={8} strokeLinecap="round" /></g>
  </g>;
};
// Самұрық: гигантская чёрная птица, две головы — человеческая (старый мудрый лик) и птичья
export const Samuryq: React.FC<{x: number; y: number; s?: number; flap?: number; wingsOpen?: number; bow?: number; talk?: number; angry?: boolean; tears?: boolean; humanEyesClosed?: boolean}> = ({x, y, s = 1, flap = 0, wingsOpen = 1, bow = 0, talk = 0, angry, tears, humanEyesClosed}) => {
  const f = useCurrentFrame(); const wa = flap ? Math.sin(f * 0.35) * 28 * flap : 0;
  const wing = (sd: number) => <g transform={`rotate(${sd * (-20 * wingsOpen + wa)},${sd * 60},-260)`}>
    <path d={`M ${sd * 60} -280 Q ${sd * 420 * wingsOpen + sd * 80} ${-520 * wingsOpen - 60} ${sd * (760 * wingsOpen + 120)} ${-300 * wingsOpen - 120} Q ${sd * (600 * wingsOpen + 80)} -220 ${sd * 80} -160 Z`} fill="#1E1E28" stroke={OUT} strokeWidth={SW} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${sd * (200 + i * 85) * wingsOpen + sd * 60} ${-260 - (i < 4 ? i * 25 : (7 - i) * 25) * wingsOpen} l ${sd * 40} 90`} stroke="#C9A34A" strokeWidth={4} opacity={0.6} />)}
  </g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {wing(-1)}
    <g transform={`rotate(${bow * 35},0,0)`}>
      <ellipse cx={0} cy={-220} rx={190} ry={150} fill="#24242E" stroke={OUT} strokeWidth={SW} />
      <path d="M -150 -120 Q -280 -60 -320 -20 L -260 -80 Q -290 -30 -330 10 L -160 -90 Z" fill="#1E1E28" stroke={OUT} strokeWidth={4} />
      {/* лапы */}
      {[-50, 50].map((dx) => <g key={dx}><line x1={dx} y1={-90} x2={dx} y2={0} stroke="#C9A34A" strokeWidth={22} /><path d={`M ${dx - 30} 0 l 30 -14 l 30 14 M ${dx} -14 l 0 22`} stroke={OUT} strokeWidth={8} fill="none" /></g>)}
    </g>
    {wing(1)}
    <g transform={`rotate(${bow * 35},0,0)`}>
      {/* птичья голова (справа) */}
      <g transform="translate(130,-360)"><path d="M -30 80 Q -20 0 30 -30 Q 80 -40 100 0 Q 90 60 30 80 Z" fill="#24242E" stroke={OUT} strokeWidth={SW} />
        <path d="M 90 -10 L 180 10 Q 170 40 90 30 Z" fill="#E2B23A" stroke={OUT} strokeWidth={5} /><circle cx={55} cy={-8} r={13} fill={angry ? '#E74C3C' : '#F2E08A'} stroke={OUT} strokeWidth={3} /><circle cx={57} cy={-8} r={6} fill={OUT} />
        {angry && <path d="M 35 -28 L 75 -18" stroke={OUT} strokeWidth={6} />}</g>
      {/* человеческая голова (слева): старый лик, белые брови и борода */}
      <g transform="translate(-110,-380)"><path d="M -10 90 Q -30 40 -20 0" stroke="#24242E" strokeWidth={60} fill="none" strokeLinecap="round" />
        <circle cx={-20} cy={-20} r={58} fill="#C79A72" stroke={OUT} strokeWidth={SW} />
        <path d="M -70 0 Q -70 80 -20 90 Q 30 80 30 0 Q -20 30 -70 0 Z" fill="#EDEDED" stroke={OUT} strokeWidth={4} />
        {humanEyesClosed ? <><path d="M -48 -30 q 10 8 20 0 M 0 -30 q 10 8 20 0" stroke={OUT} strokeWidth={4} fill="none" /></> : <><circle cx={-38} cy={-28} r={8} fill={OUT} /><circle cx={8} cy={-28} r={8} fill={OUT} /></>}
        <path d={`M -56 -46 L -24 ${angry ? -36 : -50} M -6 ${angry ? -36 : -50} L 26 -46`} stroke="#EDEDED" strokeWidth={7} strokeLinecap="round" />
        {talk > 0.05 ? <ellipse cx={-16} cy={14} rx={12} ry={4 + talk * 10} fill="#6B1E1E" stroke={OUT} strokeWidth={3} /> : <path d="M -28 14 L -4 14" stroke={OUT} strokeWidth={4} />}
        {tears && [0, 1].map((i) => { const t = ((f + i * 15) % 30) / 30; return <circle key={i} cx={i ? 8 : -38} cy={-16 + t * 50} r={5} fill={C.sky} opacity={1 - t} />; })}
        <path d="M -80 -50 Q -20 -110 40 -50" stroke="#24242E" strokeWidth={14} fill="none" /></g>
    </g>
  </g>;
};
// перо самұрық
export const Feather: React.FC<{x: number; y: number; s?: number; rot?: number; glow?: boolean; burn?: number}> = ({x, y, s = 1, rot = -20, glow, burn = 0}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {glow && <ellipse cx={0} cy={-120} rx={90} ry={170} fill="#F2C14E" opacity={0.25 + 0.1 * Math.sin(f * 0.2)} />}
    <path d="M 0 0 Q -60 -120 -10 -280 Q 50 -140 0 0 Z" fill="#1E1E28" stroke={OUT} strokeWidth={4} />
    <path d="M 0 10 L -4 -270" stroke="#C9A34A" strokeWidth={5} />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M -2 ${-40 - i * 28} l ${i % 2 ? 26 : -26} -18`} stroke="#C9A34A" strokeWidth={2} opacity={0.7} />)}
    {burn > 0 && [0, 1, 2].map((i) => <path key={i} d={`M ${-8 + i * 8} -270 Q ${-14 + i * 8} ${-310 - 20 * Math.sin(f * 0.4 + i)} ${-6 + i * 8} ${-340 - 20 * burn}`} stroke={i === 1 ? C.gold : C.fire} strokeWidth={10} fill="none" strokeLinecap="round" />)}
  </g>;
};
