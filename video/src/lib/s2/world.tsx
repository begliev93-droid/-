// 2-маусым «Қасым хан» стилі: кітап иллюстрациясы — қабатты аспан мен таулар (ауа перспективасы), текстуралы дала, кинематографиялық жарық.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../util';
import {darken, lighten} from '../p2/face';
import {Oyu} from '../p2/scenery13';

export type T20 = 'dawn' | 'day' | 'gold' | 'dusk' | 'night' | 'grey';
const SKY: Record<T20, string[]> = {
  dawn: ['#2E3A6E', '#8A7AA8', '#F0A884', '#FFE2B4'], day: ['#2C78C0', '#5EA6DC', '#A8D2EA', '#EEF0DE'], gold: ['#3A6AA8', '#86AEC8', '#F2C890', '#FFE6B0'],
  dusk: ['#24204E', '#6A3A6A', '#E0704A', '#FFC070'], night: ['#04081A', '#0C1636', '#1C2A52', '#34406A'], grey: ['#6A7484', '#9AA2AC', '#C4C6C2', '#DAD6CC'],
};
const SUNC: Record<T20, string> = {dawn: '#FFE8C0', day: '#FFFBEA', gold: '#FFE6A8', dusk: '#FFC878', night: '#F4F0DC', grey: '#F0EEE6'};
export const TONE: Record<T20, {light: string; shade: string; haze: string}> = {
  dawn: {light: '#FFD8B0', shade: '#3A3460', haze: '#E8B8A0'}, day: {light: '#FFF4D8', shade: '#2A3A5A', haze: '#C8DCE8'}, gold: {light: '#FFD890', shade: '#4A3020', haze: '#F0D0A0'},
  dusk: {light: '#FFA868', shade: '#2A1A3A', haze: '#D88A6A'}, night: {light: '#A8B8E8', shade: '#02040E', haze: '#2A3456'}, grey: {light: '#F0EEE8', shade: '#3A3E46', haze: '#C8C8C4'},
};
// бұлт: шоғырланған дөңгелектер, жоғарысы жарық, асты көлеңке
const Cloud: React.FC<{x: number; y: number; s?: number; t: T20; seed: number}> = ({x, y, s = 1, t, seed}) => { const lit = t === 'dusk' ? '#FFD0A8' : t === 'dawn' ? '#FFE0D0' : t === 'night' ? '#3A4670' : t === 'grey' ? '#D8D8D4' : '#FFFFFF';
  const sh = t === 'dusk' ? '#8A4A6A' : t === 'dawn' ? '#9A88B0' : t === 'night' ? '#141C3A' : t === 'grey' ? '#8A909A' : '#B8C8DA';
  const n = 7 + Math.floor(rnd(seed) * 5); const P = Array.from({length: n}).map((_, i) => [(i - n / 2) * 38 + rnd(seed + i) * 30, -Math.sin((i / (n - 1)) * Math.PI) * (40 + rnd(seed + i + 9) * 40), 34 + rnd(seed + i + 20) * 40]);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {P.map(([a, b, r], i) => <circle key={'s' + i} cx={a} cy={b + 10} r={r} fill={sh} />)}
    {P.map(([a, b, r], i) => <circle key={'l' + i} cx={a - 4} cy={b - 2} r={r * 0.9} fill={lit} />)}
    <ellipse cx={0} cy={26} rx={n * 18} ry={12} fill={sh} opacity={0.5} /></g>; };
export const Sky20: React.FC<{t?: T20; id: string; sun?: [number, number] | false; clouds?: number; pan?: number; rays?: number}> = ({t = 'day', id, sun, clouds = 5, pan = 0, rays = 0}) => {
  const f = useCurrentFrame(); const c = SKY[t]; const sp = sun === false ? null : sun ?? [1500, 260];
  return <g>
    <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.35" stopColor={c[1]} /><stop offset="0.72" stopColor={c[2]} /><stop offset="1" stopColor={c[3]} /></linearGradient>
      <radialGradient id={`${id}sn`}><stop offset="0" stopColor={SUNC[t]} stopOpacity={1} /><stop offset="0.12" stopColor={SUNC[t]} stopOpacity={0.85} /><stop offset="0.4" stopColor={SUNC[t]} stopOpacity={0.22} /><stop offset="1" stopColor={SUNC[t]} stopOpacity={0} /></radialGradient>
      <filter id={`${id}cb`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={2.2} /></filter></defs>
    <rect x={-400} y={-200} width={2720} height={1500} fill={`url(#${id}sk)`} />
    {t === 'night' && Array.from({length: 160}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 640} r={0.6 + rnd(i + 9) ** 3 * 2.4} fill="#FFFFFF" opacity={0.3 + 0.6 * Math.abs(Math.sin(f * 0.04 + i))} />)}
    {sp && <><circle cx={sp[0] - pan * 0.05} cy={sp[1]} r={t === 'night' ? 240 : 520} fill={`url(#${id}sn)`} /><circle cx={sp[0] - pan * 0.05} cy={sp[1]} r={t === 'night' ? 40 : 54} fill={SUNC[t]} /></>}
    {sp && rays > 0 && <g opacity={rays * 0.16}>{Array.from({length: 9}).map((_, i) => { const a = -150 + i * 16 + Math.sin(f * 0.01 + i) * 2; return <path key={i} d={`M ${sp[0]} ${sp[1]} L ${sp[0] + Math.cos(a * Math.PI / 180) * 2400} ${sp[1] - Math.sin(a * Math.PI / 180) * 2400 + 1400} L ${sp[0] + Math.cos((a + 5) * Math.PI / 180) * 2400} ${sp[1] - Math.sin((a + 5) * Math.PI / 180) * 2400 + 1400} Z`} fill={SUNC[t]} />; })}</g>}
    <g filter={`url(#${id}cb)`} opacity={t === 'night' ? 0.7 : 0.95}>{Array.from({length: clouds}).map((_, i) => { const x = ((rnd(i * 7) * 2400 + f * (0.12 + rnd(i) * 0.12) - pan * 0.08) % 2600) - 300; return <Cloud key={i} x={x} y={90 + rnd(i * 3 + 1) * 260} s={0.55 + rnd(i * 5) * 0.7} t={t} seed={i * 11 + 3} />; })}</g>
  </g>; };
// тау жотасы: жеке шыңдар (жарық/көлеңке беткей, тілімделген қар), ауа перспективасы
export const Range: React.FC<{y: number; h?: number; c: string; seed?: number; snow?: number; pan?: number; par?: number; light?: string; blur?: number; id: string; n?: number; lightSide?: 1 | -1}> = ({y, h = 260, c, seed = 1, snow = 0, pan = 0, par = 0.1, light, blur = 0, id, n = 9, lightSide = 1}) => {
  const ox = -pan * par; const lit = light ?? lighten(c, 0.2); const sh = darken(c, 0.18);
  const peaks = Array.from({length: n + 2}).map((_, i) => { const x = -200 + (i / n) * 2320 + (rnd(seed * 31 + i) - 0.5) * 160 + ox; const H = h * (0.5 + rnd(seed * 17 + i) * 0.55); const W = H * (1.1 + rnd(seed * 5 + i) * 0.7); return {x, H, W, j: seed * 100 + i}; }).sort((a, b) => a.H - b.H);
  return <g filter={blur ? `url(#${id}rb)` : undefined}>
    {blur > 0 && <defs><filter id={`${id}rb`} x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation={blur} /></filter></defs>}
    <rect x={-300} y={y - 6} width={2520} height={60} fill={c} />
    {peaks.map(({x, H, W, j}) => { const top: [number, number] = [x, y - H]; const jag = (a: number, b: number, k: number) => Array.from({length: 5}).map((_, i) => { const t = (i + 1) / 6; return `L ${a + (b - a) * t} ${y - H * (1 - t) + (rnd(j * 7 + i + k) - 0.5) * H * 0.12}`; }).join(' ');
      const L = `M ${x - W} ${y + 4} ${jag(x - W, x, 1).split('L').reverse().join('L').replace(/^L/, 'L')} L ${x} ${y - H}`;
      const left = `M ${x - W} ${y + 4} L ${x - W * 0.6} ${y - H * 0.42 + (rnd(j) - 0.5) * 20} L ${x - W * 0.3} ${y - H * 0.7} L ${x} ${y - H} L ${x + W * 0.08} ${y - H * 0.55} L ${x - W * 0.05} ${y + 4} Z`;
      const right = `M ${x} ${y - H} L ${x + W * 0.35} ${y - H * 0.62 + (rnd(j + 1) - 0.5) * 20} L ${x + W * 0.7} ${y - H * 0.3} L ${x + W} ${y + 4} L ${x - W * 0.05} ${y + 4} L ${x + W * 0.08} ${y - H * 0.55} Z`;
      const capY = y - H * (1 - snow * 0.42);
      const cap = `M ${x} ${y - H} L ${x - W * 0.3} ${y - H * 0.7} L ${x - W * (0.3 + snow * 0.15)} ${capY + 10} L ${x - W * 0.18} ${capY - 8} L ${x - W * 0.08} ${capY + 14} L ${x + W * 0.04} ${capY - 6} L ${x + W * 0.16} ${capY + 12} L ${x + W * 0.3} ${capY - 4} L ${x + W * 0.35} ${y - H * 0.62} Z`;
      return <g key={j}>
        <path d={left} fill={lightSide > 0 ? sh : lit} /><path d={right} fill={lightSide > 0 ? lit : sh} />
        {[0.3, 0.55].map((k, i) => <path key={i} d={`M ${x + W * 0.02 * i} ${y - H * (1 - k * 0.3)} L ${x + W * k * 0.9} ${y - H * 0.08}`} stroke={sh} strokeWidth={2} opacity={0.35} />)}
        {snow > 0 && <path d={cap} fill="#F6F7FA" />}{snow > 0 && <path d={`M ${x} ${y - H} L ${x - W * 0.3} ${y - H * 0.7} L ${x - W * 0.2} ${capY} L ${x} ${capY - 10} Z`} fill="#C8D2E4" opacity={lightSide > 0 ? 0.8 : 0} />}
        {L.length < 0 && <path d={L} />}
      </g>; })}
  </g>; };
// жұмсақ төбелер (жақын қабат)
export const Hills: React.FC<{y: number; h?: number; c: string; c2?: string; seed?: number; pan?: number; par?: number; id: string; n?: number}> = ({y, h = 90, c, c2, seed = 2, pan = 0, par = 0.2, id, n = 5}) => {
  const ox = -pan * par; const pts: string[] = []; for (let x = -300; x <= 2220; x += 30) { let v = 0; for (let k = 1; k <= 3; k++) v += Math.sin((x - ox) * 0.0016 * k * (1 + rnd(seed + k)) + rnd(seed * 3 + k) * 7) / k; pts.push(`L ${x} ${y - h * (0.5 + v * 0.35)}`); }
  return <g><defs><linearGradient id={`${id}hg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c2 ?? darken(c, 0.15)} /></linearGradient></defs>
    <path d={`M -300 ${y + 80} ${pts.join(' ')} L 2220 ${y + 80} Z`} fill={`url(#${id}hg)`} /></g>; };
// дала: түсі, текстурасы, жусан, гүлдер, тастар
export type Grass = 'green' | 'gold' | 'dry' | 'night' | 'dusk';
const GR: Record<Grass, [string, string, string, string]> = {green: ['#9AB46A', '#7A9A4A', '#5A7A34', '#3A5A22'], gold: ['#D8B46A', '#C09A50', '#9A7A3A', '#6A5428'],
  dry: ['#CCB888', '#B09E70', '#8A7A52', '#5E5236'], night: ['#28343A', '#1C282E', '#141C22', '#0A1014'], dusk: ['#B88A5A', '#9A6E44', '#74522E', '#4A341C']};
export const Ground20: React.FC<{y: number; g?: Grass; id: string; seed?: number; pan?: number; tufts?: number; flowers?: number; stones?: number; wave?: number}> = ({y, g = 'gold', id, seed = 3, pan = 0, tufts = 220, flowers = 0, stones = 6, wave = 18}) => {
  const c = GR[g]; const ox = -pan; const W = 2400;
  const top = `M -300 1200 L -300 ${y} ` + Array.from({length: 26}).map((_, i) => { const x = -300 + i * 100; return `L ${x} ${y + Math.sin((x - ox * 0.3) * 0.004 + seed) * wave}`; }).join(' ') + ' L 2220 1200 Z';
  const k = (yy: number) => (yy - y) / (1080 - y);
  return <g>
    <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.3" stopColor={c[1]} /><stop offset="0.75" stopColor={c[2]} /><stop offset="1" stopColor={c[3]} /></linearGradient></defs>
    <path d={top} fill={`url(#${id}g)`} />
    {/* жер бедері: ұзын жолақтар */}
    {Array.from({length: 14}).map((_, i) => { const yy = y + 20 + (i / 14) ** 1.6 * (1080 - y); const x0 = ((rnd(seed + i) * W + ox * (0.3 + k(yy))) % W + W) % W - 300;
      return <ellipse key={'b' + i} cx={x0} cy={yy} rx={300 + k(yy) * 500} ry={8 + k(yy) * 26} fill={i % 2 ? lighten(c[1], 0.1) : darken(c[2], 0.1)} opacity={0.16} />; })}
    {/* шөп текстурасы */}
    {Array.from({length: tufts}).map((_, i) => { const yy = y + 10 + rnd(seed * 7 + i) ** 0.8 * (1090 - y); const kk = k(yy); const x = ((rnd(seed * 3 + i) * W + ox * (0.3 + kk)) % W + W) % W - 300; const L = 6 + kk * 30;
      const col = i % 3 === 0 ? lighten(c[0], 0.25) : darken(c[2], 0.15); const silver = (g === 'gold' || g === 'dry') && i % 5 === 0;
      return silver ? <g key={i}>{[-1, -0.4, 0.3, 0.9].map((a, j) => <path key={j} d={`M ${x} ${yy} q ${a * L * 0.4} ${-L * 0.6} ${a * L * 0.7} ${-L}`} stroke="#B8BCA0" strokeWidth={1 + kk * 2} fill="none" />)}<ellipse cx={x} cy={yy - L * 0.55} rx={L * 0.5} ry={L * 0.35} fill="#A8AC90" opacity={0.5} /></g>
        : <g key={i}><ellipse cx={x} cy={yy} rx={L * 0.5} ry={L * 0.12} fill={darken(c[2], 0.2)} opacity={0.35} />{[-0.9, -0.5, -0.15, 0.2, 0.55, 0.95].map((a, j) => { const l = L * (0.6 + rnd(i * 9 + j) * 0.6); return <path key={j} d={`M ${x + a * L * 0.12} ${yy} Q ${x + a * L * 0.25} ${yy - l * 0.6} ${x + a * L * 0.55 + (rnd(i + j) - 0.5) * L * 0.2} ${yy - l}`} stroke={j % 2 ? col : darken(col, 0.12)} strokeWidth={0.8 + kk * 1.6} fill="none" strokeLinecap="round" />; })}</g>; })}
    {Array.from({length: flowers}).map((_, i) => { const yy = y + 30 + rnd(seed * 9 + i) ** 0.7 * (1050 - y); const kk = k(yy); const x = ((rnd(seed * 5 + i) * W + ox * (0.3 + kk)) % W + W) % W - 300;
      return <circle key={'f' + i} cx={x} cy={yy - 4 * kk} r={1.5 + kk * 4} fill={['#E8D040', '#D84A3A', '#F4F0E0', '#B868C8'][i % 4]} />; })}
    {Array.from({length: stones}).map((_, i) => { const yy = y + 60 + rnd(seed * 11 + i) * (1000 - y); const kk = k(yy); const x = ((rnd(seed * 13 + i) * W + ox * (0.3 + kk)) % W + W) % W - 300; const r = 6 + kk * 22;
      return <g key={'s' + i}><ellipse cx={x} cy={yy} rx={r * 1.3} ry={r * 0.7} fill="#7A7468" /><ellipse cx={x - r * 0.3} cy={yy - r * 0.25} rx={r * 0.8} ry={r * 0.35} fill="#A8A296" /></g>; })}
  </g>; };
// алдыңғы жоспар: қараңғы шөп/жусан шеті (кадрды жиектейді)
export const Fore20: React.FC<{g?: Grass; side?: 'both' | 'left' | 'right'; h?: number; id: string}> = ({g = 'gold', side = 'both', h = 150, id}) => { const f = useCurrentFrame(); const c = darken(GR[g][3], 0.35);
  const clump = (x0: number, dir: number, k: number) => Array.from({length: 26}).map((_, i) => { const x = x0 + dir * i * 11 + rnd(i + k) * 10; const L = h * (0.4 + rnd(i * 3 + k) * 0.8) * (1 - i / 34); const w = Math.sin(f * 0.04 + i * 0.7) * 6;
    return <path key={k + '_' + i} d={`M ${x} 1090 Q ${x + dir * 6 + w * 0.5} ${1090 - L * 0.6} ${x + dir * 18 + w} ${1090 - L}`} stroke={c} strokeWidth={4 + rnd(i + k) * 4} fill="none" strokeLinecap="round" />; });
  return <g filter={`url(#${id}fb)`}><defs><filter id={`${id}fb`}><feGaussianBlur stdDeviation={2} /></filter></defs>{side !== 'right' && clump(-20, 1, 1)}{side !== 'left' && clump(1940, -1, 7)}</g>; };
// кинематографиялық жарық (Camera-дан тыс): күн жағы жылы, бұрыштар қараңғы, көкжиек тұманы, дән
export const Light20: React.FC<{t?: T20; sun?: [number, number]; k?: number; vig?: number; haze?: number; hy?: number; id: string; grain?: boolean}> = ({t = 'day', sun = [1500, 260], k = 1, vig = 0.5, haze = 0, hy = 620, id, grain = true}) => {
  const f = useCurrentFrame(); const T = TONE[t];
  return <g style={{pointerEvents: 'none'}}>
    <defs><radialGradient id={`${id}lk`} cx={sun[0] / 1920} cy={sun[1] / 1080} r="0.9"><stop offset="0" stopColor={T.light} stopOpacity={0.5 * k} /><stop offset="0.55" stopColor={T.light} stopOpacity={0.08 * k} /><stop offset="1" stopColor={T.shade} stopOpacity={0.25 * k} /></radialGradient>
      <radialGradient id={`${id}vg`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor={T.shade} stopOpacity={vig} /></radialGradient>
      <linearGradient id={`${id}hz`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T.haze} stopOpacity={0} /><stop offset="0.5" stopColor={T.haze} stopOpacity={haze} /><stop offset="1" stopColor={T.haze} stopOpacity={0} /></linearGradient>
      {grain && <filter id={`${id}gn`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 7} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope={0.07} /></feComponentTransfer></filter>}</defs>
    {haze > 0 && <rect x={0} y={hy - 220} width={1920} height={440} fill={`url(#${id}hz)`} />}
    <rect width={1920} height={1080} fill={`url(#${id}lk)`} style={{mixBlendMode: 'soft-light'}} />
    <rect width={1920} height={1080} fill={`url(#${id}vg)`} />
    {grain && <rect width={1920} height={1080} filter={`url(#${id}gn)`} />}
  </g>; };
// киіз үй: керегенің торы, уықтар, шаңырақ, белдеу оюы, есік; orda — хан ордасы (үлкен, алтын белдеу, ту)
export const Yurt20: React.FC<{x: number; y: number; s?: number; felt?: string; band?: string; door?: string; orda?: boolean; smoke?: boolean; light?: number; flag?: string; open?: number}> = ({x, y, s = 1, felt = '#ECE4D2', band = '#B8302A', door = '#B83A26', orda, smoke, light = 1, flag, open = 0}) => {
  const f = useCurrentFrame(); const W = orda ? 300 : 220, H = orda ? 150 : 110, R = orda ? 150 : 110; const sh = darken(felt, 0.25);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={W * 1.08} ry={18} fill="rgba(20,12,6,0.25)" />
    {/* қабырға (кереге) */}
    <path d={`M ${-W} 0 L ${-W} ${-H} Q 0 ${-H - 14} ${W} ${-H} L ${W} 0 Q 0 12 ${-W} 0 Z`} fill={felt} stroke="#5A4A3A" strokeWidth={3} />
    <path d={`M ${W * 0.35} 0 L ${W * 0.35} ${-H} Q ${W * 0.8} ${-H - 6} ${W} ${-H} L ${W} 0 Q ${W * 0.7} 8 ${W * 0.35} 0 Z`} fill={sh} opacity={0.35} />
    {/* бау-шу */}
    {[-0.55, 0.05, 0.6].map((k, i) => <path key={i} d={`M ${-W} ${-H * k - H * 0.5} Q 0 ${-H * k - H * 0.5 + 10} ${W} ${-H * k - H * 0.5}`} stroke={darken(felt, 0.35)} strokeWidth={2} fill="none" opacity={0.5} />)}
    <path d={`M ${-W} ${-H * 0.62} Q 0 ${-H * 0.62 + 10} ${W} ${-H * 0.62} L ${W} ${-H * 0.5} Q 0 ${-H * 0.5 + 10} ${-W} ${-H * 0.5} Z`} fill={band} stroke="#3A1A12" strokeWidth={2} />
    {Array.from({length: orda ? 13 : 9}).map((_, i) => <Oyu key={i} x={-W + (i + 0.5) * (2 * W / (orda ? 13 : 9))} y={-H * 0.585} s={orda ? 0.42 : 0.32} c={orda ? '#F2C860' : '#F4E8C8'} r={i % 2 ? 180 : 0} />)}
    {/* күмбез (уық) */}
    <path d={`M ${-W - 6} ${-H + 4} Q ${-W * 0.7} ${-H - R * 0.9} 0 ${-H - R} Q ${W * 0.7} ${-H - R * 0.9} ${W + 6} ${-H + 4} Q 0 ${-H - 16} ${-W - 6} ${-H + 4} Z`} fill={lighten(felt, 0.04)} stroke="#5A4A3A" strokeWidth={3} />
    <path d={`M ${W * 0.25} ${-H - R * 0.96} Q ${W * 0.72} ${-H - R * 0.82} ${W + 6} ${-H + 4} Q ${W * 0.6} ${-H - 8} ${W * 0.3} ${-H - 10} Z`} fill={sh} opacity={0.4} />
    {Array.from({length: 9}).map((_, i) => { const a = -W + (i + 0.5) * (2 * W / 9); return <path key={i} d={`M ${a} ${-H - 8} Q ${a * 0.6} ${-H - R * 0.7} ${a * 0.12} ${-H - R + 4}`} stroke={darken(felt, 0.3)} strokeWidth={1.6} fill="none" opacity={0.4} />; })}
    {/* белдеу (күмбез түбіндегі ою) */}
    <path d={`M ${-W - 6} ${-H + 4} Q 0 ${-H - 16} ${W + 6} ${-H + 4} L ${W + 2} ${-H + 18} Q 0 ${-H - 2} ${-W - 2} ${-H + 18} Z`} fill={orda ? '#D9AE4A' : darken(band, 0.1)} stroke="#3A1A12" strokeWidth={2} />
    {/* шаңырақ, түндік */}
    <ellipse cx={0} cy={-H - R + 4} rx={W * 0.16} ry={8} fill="#6A4A2A" stroke="#2A1A10" strokeWidth={2} />
    {smoke && Array.from({length: 6}).map((_, i) => { const k = ((f * 0.012 + i / 6) % 1); return <circle key={i} cx={Math.sin(k * 6 + i) * 16 + k * 60} cy={-H - R - k * 260} r={10 + k * 40} fill="#E8E4DC" opacity={(1 - k) * 0.35} />; })}
    {/* есік */}
    <g transform={`translate(${-W * 0.12},0)`}><rect x={-34} y={-104} width={68} height={104} fill="#2A1A10" stroke="#2A1A10" strokeWidth={3} />
      {open < 1 && <g transform={`scale(${1 - open * 0.9},1)`}><rect x={-30} y={-100} width={60} height={100} fill={door} stroke="#3A1A10" strokeWidth={2} /><rect x={-24} y={-92} width={48} height={40} fill="none" stroke="#F2C860" strokeWidth={2.4} /><rect x={-24} y={-46} width={48} height={40} fill="none" stroke="#F2C860" strokeWidth={2.4} />
        <Oyu x={0} y={-76} s={0.38} c="#F2C860" /><Oyu x={0} y={-30} s={0.38} c="#F2C860" r={180} /></g>}
      {open > 0 && <rect x={-30} y={-100} width={60 * open} height={100} fill="#FFB050" opacity={0.55 * light} />}</g>
    {orda && <g transform={`translate(0,${-H - R - 4})`}><path d="M 0 0 L 0 -170" stroke="#5A3A1E" strokeWidth={6} /><circle cx={0} cy={-174} r={8} fill="#D9AE4A" />
      <path d={`M 0 -166 Q 60 ${-160 + Math.sin(f * 0.15) * 10} 110 ${-150 + Math.sin(f * 0.15 + 1) * 14} Q 60 ${-130 + Math.sin(f * 0.15 + 2) * 8} 0 -120 Z`} fill={flag ?? '#2A7AB8'} stroke="#1A3A5A" strokeWidth={2} />
      <path d="M 12 -150 l 8 8 l 8 -8 l -8 -8 Z M 40 -146 l 8 8 l 8 -8 l -8 -8 Z" fill="#F2C860" /></g>}
  </g>; };
// бу/шаң (атты шапқанда)
export const Dust20: React.FC<{x: number; y: number; w?: number; k?: number; c?: string; drift?: number}> = ({x, y, w = 500, k = 1, c = '#D8C49A', drift = -1}) => { const f = useCurrentFrame();
  return <g opacity={0.5 * k}>{Array.from({length: 14}).map((_, i) => { const t = ((f * 0.02 + rnd(i)) % 1); return <ellipse key={i} cx={x + (rnd(i + 3) - 0.5) * w + drift * t * 180} cy={y - t * 90} rx={50 + t * 120} ry={24 + t * 50} fill={c} opacity={(1 - t) * 0.6} />; })}</g>; };
// көш жолындағы ту
export const Tu20: React.FC<{x: number; y: number; h?: number; c?: string; s?: number}> = ({x, y, h = 520, c = '#2A7AB8', s = 1}) => { const f = useCurrentFrame(); const w = (k: number) => Math.sin(f * 0.14 + k) * 16;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d={`M 0 0 L 0 ${-h}`} stroke="#4A2E16" strokeWidth={9} /><path d={`M -14 ${-h - 6} L 0 ${-h - 40} L 14 ${-h - 6} Z`} fill="#D9AE4A" stroke="#3A2410" strokeWidth={2} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-10 + i * 3} ${-h + 4} Q ${-30 + w(i) * 0.5} ${-h + 60} ${-20 + w(i)} ${-h + 120 + i * 4}`} stroke="#E8E0D0" strokeWidth={4} fill="none" />)}
    <path d={`M 0 ${-h + 10} Q 90 ${-h + 10 + w(0)} 180 ${-h + 20 + w(1)} Q 150 ${-h + 70 + w(2) * 0.5} 190 ${-h + 120 + w(3)} Q 90 ${-h + 110 + w(4)} 0 ${-h + 110} Z`} fill={c} stroke={darken(c, 0.5)} strokeWidth={2.4} />
    <path d={`M 40 ${-h + 46} l 18 18 l 18 -18 l -18 -18 Z`} fill="#F2C860" /></g>; };
