import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Person, PersonProps, Look} from './Puppet';
import {C, OUT, SW} from './theme';
import {hash} from './util';
type P = Omit<PersonProps, 'name' | 'look' | 'age'>;
export const LOOKS3: Record<string, Look> = {
  bapy: {coat: '#3E6B4A', coat2: '#C9B26A', belt: '#C9B26A', pants: '#2E3A30', hat: 'borik', hatColor: '#6B8F4E', hatColor2: '#2E4A36', beard: 'grey', scales: true, skin: '#D9B48E'},
  bapyWife: {coat: '#7A8A3A', coat2: C.gold, belt: C.gold, dress: '#E8E2C8', hat: 'kimeshek', hatColor: '#F4F0DC', scales: true, skin: '#E3BA92'},
  bapySon: {coat: '#6E7A86', coat2: C.cream, belt: '#3E4650', hat: 'takiya', hatColor: '#4E5A66', scales: true},
  bapyDaughter: {coat: '#8A96A2', coat2: C.gold, belt: C.gold, dress: '#E6ECF2', hat: 'girl', hatColor: '#6E7A86', scales: true, skin: '#EDBE95'},
  servant: {coat: '#2E2A2A', coat2: '#E8E8E8', belt: '#1A1818', hat: 'takiya', hatColor: '#2E2A2A'},
  epti: {coat: '#3A3A48', coat2: '#6E6E86', belt: '#22222C', pants: '#22222C', hat: 'takiya', hatColor: '#1E1E28', beard: 'mustache'},
  zhelayaq: {coat: '#D96B2B', coat2: C.cream, belt: '#7A3B1E', pants: '#5A3A22', hat: 'takiya', hatColor: C.cream},
  saqqulaq: {coat: '#5A7A8C', coat2: C.cream, belt: '#3A4A56', hat: 'none', bigEars: true},
  tausogar: {coat: '#7A5634', coat2: '#C9A36A', belt: '#4A3420', pants: '#3A2A1C', hat: 'borik', hatColor: '#5A3A22', hatColor2: '#7A5634', beard: 'black', wide: 1.35},
  koltauysar: {coat: '#2F7E8E', coat2: C.cream, belt: '#1E5A66', pants: '#1E4A52', hat: 'takiya', hatColor: '#7FC6D6', wide: 1.75, puff: 1},
  qyragy: {coat: '#8A6A9A', coat2: C.gold, belt: '#5A4A66', hat: 'kalpak', hatColor: '#EDE6F4', hatColor2: '#5A4A66', beard: 'white', hunch: 6},
  temir: {coat: '#5A5E6A', coat2: '#B8BEC9', belt: '#2E3036', pants: '#2E3036', hat: 'helmet', beard: 'black'},
  keshe: {coat: '#6A3A6E', coat2: C.gold, belt: '#3E1E40', hat: 'takiya', hatColor: C.gold, beard: 'mustache', nose: 'hook'},
  mystan: {coat: '#6E6A60', coat2: '#8E897C', belt: '#4E4A42', dress: '#5E5A52', hat: 'scarf', hatColor: '#7A756A', nose: 'hook', hunch: 12, skin: '#CDAA8A'},
  ukid: {coat: '#6A7A8A', coat2: '#A8B4C0', belt: '#4A5866', hat: 'takiya', hatColor: '#8A96A2', skin: '#D8C0A8'},
};
export const BapyKhan: React.FC<P> = (p) => <Person name="bapy" look={LOOKS3.bapy} age="old" {...p} />;
export const BapyWife: React.FC<P> = (p) => <Person name="bapywife" look={LOOKS3.bapyWife} age="adult" {...p} />;
export const BapySon: React.FC<P> = (p) => <Person name="bapyson" look={LOOKS3.bapySon} age="youth" {...p} />;
export const BapyDaughter: React.FC<P> = (p) => <Person name="bapydaughter" look={LOOKS3.bapyDaughter} age="youth" {...p} />;
export const Servant: React.FC<P & {n: number}> = ({n, ...p}) => <Person name={'srv' + n} look={LOOKS3.servant} age="adult" {...p} />;
export const Epti: React.FC<P> = (p) => <Person name="epti" look={LOOKS3.epti} age="adult" {...p} />;
export const Zhelayaq: React.FC<P & {stones?: boolean}> = ({stones, ...p}) => <g><Person name="zhelayaq" look={LOOKS3.zhelayaq} age="youth" {...p} />{stones && <FootStones x={p.x} y={p.y} s={p.scale ?? 1} />}</g>;
export const Saqqulaq: React.FC<P> = (p) => <Person name="saqqulaq" look={LOOKS3.saqqulaq} age="adult" {...p} />;
export const Tausogar: React.FC<P> = ({scale = 1, ...p}) => <Person name="tausogar" look={LOOKS3.tausogar} age="adult" scale={scale * 1.7} {...p} />;
export const Koltauysar: React.FC<P> = (p) => <Person name="koltauysar" look={LOOKS3.koltauysar} age="adult" {...p} />;
export const Qyragy: React.FC<P> = (p) => <Person name="qyragy" look={LOOKS3.qyragy} age="old" {...p} />;
export const TemirKhan: React.FC<P> = (p) => <Person name="temir" look={LOOKS3.temir} age="adult" armor {...p} />;
export const KesheKhan: React.FC<P> = (p) => <Person name="keshe" look={LOOKS3.keshe} age="adult" {...p} />;
export const Mystan: React.FC<P> = (p) => <Person name="mystan" look={LOOKS3.mystan} age="old" {...p} />;
export const UKid: React.FC<P & {n: number}> = ({n, ...p}) => <Person name={'uk' + n} look={{...LOOKS3.ukid, coat: ['#6A7A8A', '#7A6A8A', '#5A7A6A', '#8A7A5A'][n % 4]}} age="child" {...p} />;
// два чёрных камня, привязанных к ногам
export const FootStones: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{[-28, 30].map((dx) => <g key={dx}><ellipse cx={dx} cy={-12} rx={30} ry={24} fill="#2E2C30" stroke={OUT} strokeWidth={SW} /><path d={`M ${dx - 14} -24 q 14 -10 28 0`} stroke="#B89A6A" strokeWidth={5} fill="none" /></g>)}</g>
);
// змея: тело синусоидой, голова с глазами и языком
export const Snake: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; color?: string; spots?: string; len?: number; rise?: number; name?: string; hiss?: boolean; slither?: number}> = ({x, y, s = 1, facing = 1, color = '#2A2A2A', spots, len = 420, rise = 0, name = 'sn', hiss, slither = 1}) => {
  const f = useCurrentFrame(); const h = hash(name); const ph = f * 0.18 * slither + h * 10;
  const N = 24; const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) { const t = i / N; const xx = -len + t * len; const amp = 22 * (1 - t * 0.3); let yy = Math.sin(ph - t * 7) * amp; if (t > 0.72) yy -= (t - 0.72) / 0.28 * rise; pts.push([xx, yy]); }
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L ');
  const [hx, hy] = pts[N]; const tongue = hiss ? 0.5 + 0.5 * Math.sin(f * 1.2) : (f % 50 < 8 ? 1 : 0);
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <path d={d} stroke={OUT} strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={color} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {spots && pts.filter((_, i) => i % 3 === 1 && i < N - 1).map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={9} ry={7} fill={spots} />)}
    <g transform={`translate(${hx},${hy})`}>
      {tongue > 0 && <path d={`M 34 4 l ${18 * tongue} 0 l 8 -6 M ${34 + 18 * tongue} 4 l 8 6`} stroke="#C0392B" strokeWidth={4} fill="none" />}
      <ellipse cx={10} cy={0} rx={34} ry={24} fill={color} stroke={OUT} strokeWidth={SW} />
      <ellipse cx={18} cy={-10} rx={8} ry={9} fill="#E7D44A" stroke={OUT} strokeWidth={3} /><ellipse cx={19} cy={-10} rx={2.5} ry={7} fill={OUT} />
    </g>
  </g>;
};
// сорока
export const Magpie: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; tail?: string; tailOff?: boolean; shock?: boolean}> = ({x, y, s = 1, facing = 1, tail = '#1E2A3A', tailOff, shock}) => (
  <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    {!tailOff && <path d="M -30 -10 L -120 10 L -115 -5 L -28 -22 Z" fill={tail} stroke={OUT} strokeWidth={4} />}
    <ellipse cx={0} cy={-20} rx={38} ry={24} fill="#1E1E24" stroke={OUT} strokeWidth={SW} /><path d="M -10 -10 Q 10 4 30 -14 Q 10 -30 -10 -10 Z" fill={C.white} />
    <circle cx={34} cy={-40} r={18} fill="#1E1E24" stroke={OUT} strokeWidth={SW} /><circle cx={40} cy={-44} r={shock ? 6 : 4} fill={C.white} /><circle cx={41} cy={-44} r={2} fill={OUT} />
    <path d="M 50 -40 L 66 -36 L 50 -32 Z" fill="#3A3A3A" />
    <line x1={-4} y1={0} x2={-8} y2={22} stroke={OUT} strokeWidth={4} /><line x1={8} y1={0} x2={12} y2={22} stroke={OUT} strokeWidth={4} />
  </g>
);
