// ep16 орындары мен заттары: Шу бойындағы ауыл, шалғын, пішен маясы, ескі зират, қамыс, балық, қармақ, орақ, Қозыбасы түні, түнгі алқап, арба
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
import {Horse} from '../lib/ayaz/animals';
import {Land, TOD, Yurt13} from '../ep13/sets';
import {ChuValley, River} from '../ep14/sets14';

// ── Шу бойындағы ауыл: алыста Алатау, өзен, жақын қатарда ақ үйлер (түтін)
export const Aul: React.FC<{t?: TOD; id?: string; n?: number; children?: React.ReactNode; far?: number}> = ({t = 'day', id = 'au', n = 5, far = 8, children}) => <ChuValley t={t} id={id} yurts={far}>
  {Array.from({length: n}).map((_, i) => <Yurt13 key={i} x={180 + i * (1600 / Math.max(1, n - 1)) + (rnd(i + 4) - 0.5) * 80} y={735 + (i % 2) * 22} s={0.3 + (i % 2) * 0.04} smoke={t !== 'night'} night={t === 'night'} band={['#7A2A2A', '#2A6A5A', '#1F3A6A', '#6A4A1A'][i % 4]} />)}
  {children}
</ChuValley>;
// ── биік шалғын (алдыңғы план), trampled — тапталған жолақ
export const TallGrass: React.FC<{y0?: number; y1?: number; n?: number; trampled?: number; c?: string; seed?: number}> = ({y0 = 760, y1 = 1080, n = 140, trampled = 0, c = '#6E8E36', seed = 0}) => { const f = useCurrentFrame();
  return <g>{Array.from({length: n}).map((_, i) => { const x = rnd(i * 3 + seed) * 1960 - 20, y = y0 + rnd(i * 3 + 1 + seed) ** 0.8 * (y1 - y0); const k = 0.5 + (y - y0) / (y1 - y0);
    const flat = trampled > 0 && x > 700 && x < 1300 ? trampled : 0; const sw = Math.sin(f * 0.06 + i) * 4 * k;
    return <path key={i} d={`M ${x} ${y} q ${sw - 4 * k + flat * 40} ${-30 * k * (1 - flat * 0.8)} ${sw - 8 * k + flat * 70} ${-70 * k * (1 - flat * 0.85)} M ${x + 4} ${y} q ${sw + 6 * k} ${-26 * k * (1 - flat * 0.8)} ${sw + 14 * k + flat * 60} ${-58 * k * (1 - flat * 0.85)}`}
      stroke={i % 3 ? c : darken(c, 0.2)} strokeWidth={2 + 2 * k} fill="none" strokeLinecap="round" />; })}</g>; };
// ── пішен маясы
export const HayStack: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#C8A858'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={4} rx={170} ry={22} fill="rgba(0,0,0,0.2)" />
  <path d="M -160 0 Q -170 -150 -40 -230 Q 0 -250 40 -230 Q 170 -150 160 0 Z" fill={c} stroke={darken(c, 0.5)} strokeWidth={4} />
  {Array.from({length: 26}).map((_, i) => { const a = -150 + rnd(i) * 300, b = -20 - rnd(i + 30) * 190; return <path key={i} d={`M ${a} ${b} q ${12 - rnd(i + 7) * 24} -14 ${20 - rnd(i + 9) * 40} -22`} stroke={darken(c, 0.25)} strokeWidth={3} fill="none" />; })}
  <path d="M -60 -200 L 0 -262 L 60 -200" stroke="#6A4A2A" strokeWidth={8} fill="none" strokeLinecap="round" />
</g>;
// ── ескі зират: топырақ үйінді, тастар, ағаш сырық, ақ шүберек
export const Grave: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -140 0 Q -120 -70 0 -80 Q 120 -70 140 0 Z" fill="#7A8A4A" stroke="#4A5A2A" strokeWidth={3} />
    {Array.from({length: 11}).map((_, i) => <ellipse key={i} cx={-130 + i * 26} cy={-4 - Math.sin((i / 10) * Math.PI) * 60} rx={16} ry={11} fill="#9A9488" stroke="#5A5650" strokeWidth={2} />)}
    <path d="M 0 -70 L 4 -260" stroke="#5A3A1E" strokeWidth={8} strokeLinecap="round" />
    <path d={`M 4 -255 Q ${40 + Math.sin(f * 0.2) * 8} ${-250 + Math.sin(f * 0.15) * 6} ${80 + Math.sin(f * 0.25) * 10} -238 L 72 -220 Q 40 -226 4 -228 Z`} fill="#F4F0E6" stroke="#9A9488" strokeWidth={2} />
  </g>; };
// ── қамыс шоғыры
export const Reeds: React.FC<{x: number; y: number; s?: number; n?: number; night?: boolean}> = ({x, y, s = 1, n = 14, night}) => { const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({length: n}).map((_, i) => { const dx = (i - n / 2) * 14 + rnd(i) * 10; const h = 220 + rnd(i + 5) * 120; const sw = Math.sin(f * 0.05 + i * 0.7) * 10;
    return <g key={i}><path d={`M ${dx} 0 Q ${dx + sw * 0.5} ${-h / 2} ${dx + sw} ${-h}`} stroke={night ? '#26301E' : '#8A9A4A'} strokeWidth={5} fill="none" strokeLinecap="round" />
      {i % 2 === 0 && <ellipse cx={dx + sw} cy={-h - 18} rx={7} ry={24} fill={night ? '#2A2018' : '#7A5A34'} />}</g>; })}</g>; };
// ── балық
export const Fish: React.FC<{s?: number; r?: number; big?: boolean}> = ({s = 1, r = 0, big}) => { const f = useCurrentFrame(); const w = Math.sin(f * 0.7) * 10;
  return <g transform={`rotate(${r}) scale(${s * (big ? 2.2 : 1)})`}>
    <path d={`M -60 0 Q -20 -26 40 -10 Q 60 0 40 10 Q -20 26 -60 0 Z`} fill="#8AA0A8" stroke="#3A4A50" strokeWidth={2.5} />
    <path d={`M 40 0 L 70 ${-18 + w} L 66 0 L 70 ${18 + w} Z`} fill="#6A8088" stroke="#3A4A50" strokeWidth={2} />
    <circle cx={-44} cy={-4} r={3.5} fill="#16100C" /><path d="M -30 -10 Q -26 0 -30 10" stroke="#3A4A50" strokeWidth={2} fill="none" />
  </g>; };
// ── қармақ (сырық + жіп); bend 0..1 — иілу, жіп ұшы (0, 0)-дан төмен
export const Rod: React.FC<{s?: number; r?: number; bend?: number; line?: number}> = ({s = 1, r = 0, bend = 0, line = 160}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d={`M 0 40 Q ${bend * 60} -120 ${bend * 140} -260`} stroke="#7A5A34" strokeWidth={6} fill="none" strokeLinecap="round" />
  <path d={`M ${bend * 140} -260 L ${bend * 140 + 20 + bend * 60} ${-260 + line}`} stroke="#E8E0CC" strokeWidth={1.5} />
</g>;
// ── шалғы-орақ (ұзын сапты)
export const Scythe: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M 0 -150 L 0 200" stroke="#7A5A34" strokeWidth={8} strokeLinecap="round" />
  <path d="M 0 196 Q 70 210 150 176 Q 80 196 4 186 Z" fill="#AAB2B8" stroke="#4A4E52" strokeWidth={2.5} />
</g>;
// ── Қозыбасы тауы түнде: биік жартас, ай, төменде ай жарығындағы алқап
export const Qozy: React.FC<{children?: React.ReactNode; id?: string; valley?: React.ReactNode}> = ({children, id = 'qz', valley}) => <Land t="night" id={id} horizon={560} mount={false}>
  <circle cx={1560} cy={170} r={40} fill="#F2EEDC" opacity={0.9} />
  <path d="M 0 560 L 300 470 L 640 520 L 1000 440 L 1400 500 L 1920 460 L 1920 600 L 0 600 Z" fill="#1A2234" />
  <River y={640} c="#2A4A6A" w={30} />
  {valley}
  <path d="M -40 1100 L -40 820 Q 200 760 420 790 Q 560 740 760 800 Q 1000 860 1180 1100 Z" fill="#20202C" stroke="#0C0C14" strokeWidth={4} />
  <path d="M 120 830 Q 300 800 420 812" stroke="#3A3A4C" strokeWidth={6} fill="none" />
  {children}
</Land>;
// ── түнгі алқап: ай жарығы, жайылған жылқы үйірі (сұлба)
export const NightPlain: React.FC<{children?: React.ReactNode; id?: string; herd?: number; herdRun?: number}> = ({children, id = 'np', herd = 9, herdRun = 0}) => { const f = useCurrentFrame();
  return <Land t="night" id={id} horizon={600}>
    <River y={650} c="#22405E" w={40} />
    {Array.from({length: herd}).map((_, i) => <Horse key={i} x={300 + i * 160 + rnd(i) * 60 + herdRun * f * 4} y={760 + (i % 3) * 30} s={0.22 + (i % 3) * 0.03} facing={i % 2 ? 1 : -1} walk={herdRun ? 1 : 0} head={herdRun ? 10 : 60} coat={['#2A221C', '#3A2E24', '#4A3A2C'][i % 3]} mane="#100C08" saddle="none" bridle={false} reins="none" name={'nh' + i} />)}
    {children}
  </Land>; };
// ── арба (екі доңғалақ), түйе немесе ат тартады
export const Cart: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; roll?: number; load?: boolean}> = ({x, y, s = 1, facing = 1, roll = 0, load = true}) => <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
  {load && <path d="M -150 -170 Q -120 -260 0 -270 Q 120 -260 150 -170 Z" fill="#E8DCC0" stroke="#6A5A44" strokeWidth={4} />}
  <rect x={-170} y={-180} width={340} height={40} rx={6} fill="#8A6A44" stroke="#3A2A1E" strokeWidth={4} />
  <path d="M 170 -160 L 330 -190" stroke="#6A4A2A" strokeWidth={10} strokeLinecap="round" />
  {[-90, 90].map((wx) => <g key={wx} transform={`translate(${wx},-70) rotate(${roll})`}><circle r={70} fill="none" stroke="#5A3A1E" strokeWidth={12} />
    {[0, 45, 90, 135].map((a) => <path key={a} d="M -66 0 L 66 0" transform={`rotate(${a})`} stroke="#6A4A2A" strokeWidth={6} />)}<circle r={12} fill="#3A2A1E" /></g>)}
</g>;
// ── арқан (байлаулы қол үшін, белдің алдында)
export const Rope: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -30 -8 Q 0 -18 30 -8 M -30 4 Q 0 -6 30 4 M -28 16 Q 0 6 28 16" stroke="#B89A6A" strokeWidth={6} fill="none" strokeLinecap="round" />
  <path d="M 26 10 Q 40 40 30 70" stroke="#B89A6A" strokeWidth={5} fill="none" />
</g>;
