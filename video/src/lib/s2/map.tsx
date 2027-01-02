// 2-маусым картасы: нақты география (ендік/бойлық → экран), бедер, өзендер, көлдер, шөлдер, қалалар, хандық шекарасы (шамамен).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../util';

type LL = [number, number]; // [ендік, бойлық]
export const P = ([la, lo]: LL): [number, number] => [(lo - 46) * 44, (55.5 - la) * 60];
const path = (pts: LL[], close = false) => { const q = pts.map(P); let d = `M ${q[0][0]} ${q[0][1]}`; for (let i = 1; i < q.length; i++) { const [a, b] = q[i - 1], [c, e] = q[i]; d += ` Q ${a} ${b} ${(a + c) / 2} ${(b + e) / 2}`; } d += ` L ${q[q.length - 1][0]} ${q[q.length - 1][1]}`; return close ? d + ' Z' : d; };
const CASPIAN: LL[] = [[46.6, 47.8], [46.9, 49.0], [47.1, 50.3], [46.95, 51.2], [47.1, 52.0], [46.8, 52.8], [46.5, 53.1], [45.9, 53.0], [45.3, 52.9], [44.9, 52.0], [45.2, 51.3], [44.6, 50.3], [44.3, 50.3], [43.6, 51.3], [42.8, 52.4], [42.0, 52.6], [41.3, 52.7], [40.6, 53.0], [40.0, 53.0], [39.3, 53.2], [38.4, 53.8], [37.3, 53.9], [36.9, 53.0], [36.6, 52.0], [36.9, 51.0], [37.4, 49.9], [38.5, 48.9], [39.5, 49.3], [40.3, 50.3], [40.6, 49.5], [41.5, 48.8], [42.2, 48.0], [43.0, 47.5], [43.8, 47.4], [44.6, 46.8], [45.4, 47.3], [46.0, 47.9]];
const ARAL: LL[] = [[46.7, 61.0], [46.6, 61.6], [46.1, 61.9], [45.3, 61.6], [44.7, 61.2], [44.0, 60.6], [43.6, 59.9], [43.7, 59.0], [44.2, 58.3], [45.0, 58.4], [45.8, 58.6], [46.3, 59.3], [46.5, 60.2]];
const BALKHASH: LL[] = [[46.25, 73.5], [46.55, 74.0], [46.9, 74.6], [46.9, 75.8], [46.75, 77.0], [46.6, 78.0], [46.75, 79.0], [46.55, 79.3], [46.3, 79.1], [46.35, 78.2], [46.25, 77.0], [46.45, 76.0], [46.4, 75.0], [46.1, 74.6], [45.95, 74.1], [45.95, 73.6]];
const ISSYK: LL[] = [[42.55, 76.2], [42.75, 76.8], [42.85, 77.6], [42.75, 78.3], [42.5, 78.4], [42.2, 77.9], [42.2, 77.0], [42.35, 76.4]];
const LAKES: LL[][] = [ARAL, BALKHASH, ISSYK, [[46.3, 81.4], [46.2, 82.0], [45.9, 81.9], [46.0, 81.4]], [[48.1, 83.5], [48.0, 84.6], [47.8, 84.5], [47.9, 83.6]]];
const RIVERS: [string, LL[], number][] = [
  ['Сырдария', [[40.8, 72.4], [40.9, 71.5], [40.5, 70.5], [40.28, 69.63], [40.5, 69.0], [40.9, 68.6], [41.3, 68.1], [41.9, 67.9], [42.5, 68.1], [43.0, 68.0], [43.4, 67.5], [43.9, 67.1], [44.4, 66.3], [44.8, 65.5], [45.0, 64.8], [45.5, 63.3], [45.8, 62.2], [46.1, 61.3]], 5],
  ['Әмудария', [[37.2, 67.3], [37.8, 65.2], [38.6, 64.5], [39.5, 63.3], [40.5, 62.3], [41.5, 61.0], [42.4, 60.0], [43.4, 59.4], [43.8, 59.4]], 5],
  ['Шу', [[42.65, 76.0], [42.8, 75.2], [43.0, 74.3], [43.5, 73.5], [44.0, 72.6], [44.5, 71.3], [44.9, 69.9], [45.2, 68.6]], 3.4],
  ['Талас', [[42.4, 72.0], [42.85, 71.4], [43.4, 70.8], [44.0, 70.1], [44.4, 69.6]], 2.6],
  ['Іле', [[43.9, 80.8], [43.9, 79.0], [43.85, 77.5], [44.2, 76.8], [44.6, 76.2], [45.0, 75.4], [45.45, 74.9]], 3.6],
  ['Жайық', [[53.4, 59.0], [52.8, 58.5], [51.2, 58.6], [51.4, 56.5], [51.6, 55.0], [51.3, 53.0], [51.2, 51.4], [50.0, 51.3], [49.0, 51.6], [48.0, 51.6], [47.1, 51.9]], 4],
  ['Ертіс', [[48.0, 85.6], [48.0, 84.6], [49.0, 83.4], [49.95, 82.6], [50.4, 80.25], [51.5, 78.5], [52.3, 77.0], [53.3, 75.5], [54.5, 73.9], [55.6, 73.3]], 4.4],
  ['Сарысу', [[48.8, 71.5], [47.8, 70.3], [46.5, 68.5], [45.5, 67.0]], 2.4],
  ['Торғай', [[50.5, 64.0], [49.2, 63.6], [48.6, 62.6], [48.3, 62.0]], 2.2],
  ['Ембі', [[48.8, 58.2], [47.8, 56.0], [46.7, 54.0]], 2.2],
  ['Есіл', [[50.6, 73.0], [51.2, 71.4], [52.0, 69.6], [53.0, 69.0], [54.0, 69.2], [55.5, 70.3]], 3],
];
const MOUNT: [LL[], number, boolean][] = [ // жота, биіктігі, қар
  [[[42.3, 71.5], [42.5, 73.5], [42.6, 75.0], [42.9, 76.5], [43.1, 77.5], [43.0, 79.0], [42.8, 80.5], [42.5, 82.0], [42.3, 84.0]], 1, true],
  [[[41.4, 72.5], [41.7, 75.0], [41.9, 77.0], [42.0, 79.0], [41.8, 81.0], [41.6, 83.5]], 1.1, true],
  [[[44.4, 78.4], [44.9, 79.6], [45.3, 80.8]], 0.85, true], [[[47.3, 82.0], [47.2, 84.0]], 0.6, false], [[[49.1, 85.0], [49.6, 87.5]], 1, true],
  [[[44.5, 68.4], [43.9, 69.4], [43.3, 70.2], [42.9, 70.6]], 0.55, false], [[[48.95, 66.7], [48.4, 67.2]], 0.45, false], [[[49.6, 58.6], [48.4, 58.8]], 0.4, false],
  [[[39.3, 68.0], [39.5, 70.0], [39.6, 72.0], [39.4, 74.0]], 1.1, true], [[[41.2, 70.0], [41.6, 71.0]], 0.6, false],
];
const HILLS: LL[] = [[49.5, 72], [49.8, 74.2], [49.4, 76.0], [50.1, 77.8], [48.8, 74.8], [49.9, 70.6], [49.0, 78.6], [48.4, 72.6]];
const DESERT: [LL, number, number, string][] = [[[42.0, 64.0], 3.2, 1.3, 'Қызылқұм'], [[39.0, 60.2], 3.6, 1.4, 'Қарақұм'], [[45.6, 71.0], 2.2, 0.9, 'Бетпақдала'], [[44.3, 72.6], 1.4, 0.5, 'Мойынқұм'], [[46.6, 62.4], 1.2, 0.6, ''], [[45.0, 77.2], 1.3, 0.6, ''], [[43.4, 56.2], 2.4, 1.2, 'Үстірт']];
export const CITIES: Record<string, [string, LL, number?, number?]> = { // аты, координат, жазу ығысуы (dx, dy)
  sairam: ['Сайрам', [42.30, 69.77], 16, 10], tashkent: ['Ташкент', [41.31, 69.28], 14, 22], samar: ['Самарқанд', [39.65, 66.96], 14, 30], bukhara: ['Бұхара', [39.77, 64.42], -120, 8],
  turk: ['Түркістан', [43.30, 68.27], 14, 16], sauran: ['Сауран', [43.36, 67.92], -110, -4], sygnak: ['Сығанақ', [44.08, 67.40], 14, -6], otyrar: ['Отырар', [42.85, 68.30], -108, 22],
  khojent: ['Ходжент', [40.28, 69.62], 14, 22], taraz: ['Тараз', [42.90, 71.37], 14, 18], saray: ['Сарайшық', [47.52, 51.75], 14, -10], ulytau: ['Ұлытау', [48.65, 67.0], 14, -16], urgench: ['Үргеніш', [41.55, 60.63], 14, 8],
  kashgar: ['Қашқар', [39.47, 75.99], 14, 8], moscow: ['Мәскеу', [55.75, 37.62], 14, -8], isker: ['Сібір хандығы (Искер)', [58.2, 68.4], 14, -8], kyrgyz: ['Қырғыздар (Тәңіртау)', [41.6, 75.0], 14, 22], nogai: ['Ноғай ордасы', [48.5, 52.5], 14, 24], saryarka: ['Сарыарқа', [50.6, 70.5], -60, -20], chu: ['Шу бойы (орда)', [43.6, 73.3], 16, -14],
  orbulak: ['Орбұлақ', [45.25, 80.3], 14, -10], dzungar: ['Жоңғария', [46.6, 85.5], 14, 8], jetisu: ['Жетісу', [44.6, 77.2], -100, 20], tarbagatai: ['Тарбағатай', [47.2, 83.0], 14, -10], irtysh: ['Жоғарғы Ертіс', [48.6, 84.8], 14, -8],
  afrikent: ['Африкент', [39.95, 65.9], -128, -12], aksy: ['Ақсы', [41.0, 71.55], 14, -8], andijan: ['Әндіжан', [40.78, 72.34], 14, 22], tumen: ['Түмен (1586)', [57.15, 65.53], -170, 6], tobol: ['Тобыл (1587)', [58.2, 68.25], 14, 26],
};
// хандық аумағы ≈1512–1520 (шамамен; нақты шекара болмаған)
const KHANATE: LL[] = [[47.2, 51.6], [48.8, 51.4], [50.5, 53.5], [51.0, 57.0], [50.8, 61.0], [51.3, 65.0], [51.6, 69.0], [51.6, 73.0], [50.8, 77.0], [49.6, 80.0], [48.0, 81.5], [46.5, 81.5], [45.2, 80.5], [44.2, 80.0], [43.3, 78.8], [42.9, 76.5], [42.7, 74.5], [42.5, 72.5], [42.2, 70.6], [42.15, 69.6], [43.0, 68.6], [43.6, 67.4], [44.3, 66.0], [45.4, 63.2], [46.3, 61.6], [47.0, 60.0], [47.4, 57.0], [47.0, 54.0]];
const C0: LL = [47.0, 68.5];
const grow = (k: number) => KHANATE.map(([a, b]) => [C0[0] + (a - C0[0]) * (0.55 + 0.45 * k), C0[1] + (b - C0[1]) * (0.55 + 0.45 * k)] as LL);
export type Route = {pts: LL[]; c?: string; prog: number; w?: number};
export const Map20: React.FC<{zoom?: [number, number, number]; zoom2?: [number, number, number]; zk?: number; pins?: string[]; hi?: string[]; khan?: number; khanGrow?: number; routes?: Route[]; labels?: boolean; sepia?: number; id?: string; tag?: string; regions?: boolean}> = ({zoom, zoom2, zk = 0, pins = [], hi = [], khan = 1, khanGrow = 1, routes = [], labels = true, sepia = 0, id = 'm20', tag, regions = true}) => {
  const f = useCurrentFrame(); const z = zoom && zoom2 ? zoom.map((v, i) => v + (zoom2[i] - v) * zk) as [number, number, number] : zoom ?? [960, 540, 1];
  const ink = '#4A3420', paper = '#EADBB6', sea = '#8FB4B0', seaD = '#5E8E8C', riv = '#4E86A4';
  const lbl = (t: string, x: number, y: number, s = 26, o: {c?: string; it?: boolean; ls?: number; w?: number; a?: 'start' | 'middle'} = {}) => <text x={x} y={y} fontFamily="Rubik" fontWeight={o.w ?? 600} fontStyle={o.it ? 'italic' : 'normal'} fontSize={s / z[2] ** 0.6} fill={o.c ?? ink} textAnchor={o.a ?? 'start'} letterSpacing={o.ls ?? 0} stroke={paper} strokeWidth={4 / z[2] ** 0.6} paintOrder="stroke">{t}</text>;
  const kh = grow(khanGrow);
  return <g>
    <defs>
      <filter id={`${id}pp`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.30  0 0 0 0 0.16  0 0 0 0.55 -0.12" /></filter>
      <pattern id={`${id}wv`} width={60} height={22} patternUnits="userSpaceOnUse"><path d="M 0 12 q 15 -8 30 0 t 30 0" stroke={seaD} strokeWidth={1.6} fill="none" opacity={0.55} /></pattern>
      <pattern id={`${id}ds`} width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={3} cy={4} r={1.3} fill="#A8844A" /><circle cx={10} cy={10} r={1.1} fill="#B8945A" /></pattern>
      <pattern id={`${id}kh`} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width={18} height={18} fill="#3A8A5A" opacity={0.12} /><path d="M 0 0 L 0 18" stroke="#2E7A4A" strokeWidth={2} opacity={0.22} /></pattern>
      <radialGradient id={`${id}vg`} cx="0.5" cy="0.5" r="0.72"><stop offset="0.6" stopColor="#3A2410" stopOpacity={0} /><stop offset="1" stopColor="#3A2410" stopOpacity={0.55} /></radialGradient>
      <linearGradient id={`${id}sea`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={sea} /><stop offset="1" stopColor={seaD} /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={paper} />
    <g transform={`translate(960,540) scale(${z[2]}) translate(${-z[0]},${-z[1]})`}>
      <rect x={-600} y={-400} width={3200} height={2000} fill={paper} />
      <rect x={-600} y={-400} width={3200} height={2000} filter={`url(#${id}pp)`} />
      {/* шөлдер, үстірт */}
      {DESERT.map(([c, rx, ry, n], i) => { const [x, y] = P(c); return <g key={i}><ellipse cx={x} cy={y} rx={rx * 44} ry={ry * 60} fill={`url(#${id}ds)`} opacity={0.8} />{labels && n && lbl(n, x, y + 8, 22, {it: true, c: '#8A6A3A', a: 'middle', ls: 3, w: 500})}</g>; })}
      {/* теңіз, көлдер */}
      <path d={path(CASPIAN, true)} fill={`url(#${id}sea)`} stroke={ink} strokeWidth={2.4} /><path d={path(CASPIAN, true)} fill={`url(#${id}wv)`} />
      <path d={path(CASPIAN, true)} fill="none" stroke={seaD} strokeWidth={8} opacity={0.25} transform="translate(0,0)" />
      {LAKES.map((l, i) => <g key={i}><path d={path(l, true)} fill={`url(#${id}sea)`} stroke={ink} strokeWidth={2} /><path d={path(l, true)} fill={`url(#${id}wv)`} /></g>)}
      {/* өзендер */}
      {RIVERS.map(([n, r, w], i) => <g key={i}><path d={path(r)} stroke="#EAF2F0" strokeWidth={w + 3} fill="none" strokeLinecap="round" opacity={0.7} /><path d={path(r)} stroke={riv} strokeWidth={w} fill="none" strokeLinecap="round" /></g>)}
      {/* таулар: көлеңкелі шыңдар */}
      {MOUNT.map(([line, hh, snow], mi) => { const q = line.map(P); const out: React.ReactNode[] = []; for (let i = 0; i < q.length - 1; i++) { const [a, b] = q[i], [c, d] = q[i + 1]; const n = Math.max(2, Math.floor(Math.hypot(c - a, d - b) / 26));
        for (let j = 0; j < n; j++) { const t = j / n; const x = a + (c - a) * t + (rnd(mi * 50 + i * 9 + j) - 0.5) * 18, y = b + (d - b) * t + (rnd(mi * 70 + i * 7 + j) - 0.5) * 16; const H = (22 + rnd(mi + i + j * 3) * 22) * hh, W = H * 0.95;
          out.push(<g key={mi + '_' + i + '_' + j}><path d={`M ${x - W} ${y} L ${x} ${y - H} L ${x + W} ${y} Z`} fill="#B89A6A" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" /><path d={`M ${x} ${y - H} L ${x + W} ${y} L ${x + W * 0.2} ${y} Z`} fill="#7A5E3A" opacity={0.7} />
            {snow && <path d={`M ${x - W * 0.32} ${y - H * 0.66} L ${x} ${y - H} L ${x + W * 0.32} ${y - H * 0.66} L ${x + W * 0.1} ${y - H * 0.6} L ${x - W * 0.1} ${y - H * 0.7} Z`} fill="#F8F6F0" stroke={ink} strokeWidth={0.8} />}</g>); } }
        return <g key={mi}>{out}</g>; })}
      {HILLS.map((c, i) => { const [x, y] = P(c); return <g key={i}>{[0, 1, 2].map((j) => <path key={j} d={`M ${x - 26 + j * 22} ${y + j * 4} q 13 -18 26 0`} stroke={ink} strokeWidth={1.6} fill="#CDB487" />)}</g>; })}
      {/* хандық аумағы */}
      {khan > 0 && <g opacity={khan}><path d={path(kh, true)} fill={`url(#${id}kh)`} /><path d={path(kh, true)} fill="none" stroke="#B8302A" strokeWidth={5} strokeDasharray="18 9" strokeDashoffset={-f * 0.6} opacity={0.85} />
        <path d={path(kh, true)} fill="none" stroke="#F2C860" strokeWidth={2} opacity={0.6} /></g>}
      {/* аймақ атаулары */}
      {regions && labels && <>{lbl('ҚАЗАҚ ХАНДЫҒЫ', P([48.3, 62.5])[0], P([48.3, 62.5])[1], 54, {c: '#8A1E1A', ls: 10, w: 900})}
        {lbl('Дешті Қыпшақ', P([49.6, 63.2])[0], P([49.6, 63.2])[1], 28, {it: true, c: '#6A4A2A', ls: 4, w: 500})}
        {lbl('МОҒОЛСТАН', P([44.0, 80.6])[0], P([44.0, 80.6])[1], 34, {c: '#2A4A7A', ls: 6, w: 800})}
        {lbl('МӘУЕРЕННАХР', P([40.6, 63.0])[0], P([40.6, 63.0])[1], 30, {c: '#5A2A4A', ls: 5, w: 800})}
        {lbl('(Шайбанилер)', P([40.15, 63.6])[0], P([40.15, 63.6])[1], 22, {c: '#5A2A4A', it: true, w: 500})}
        {lbl('Каспий т.', P([43.4, 49.2])[0], P([43.4, 49.2])[1], 26, {c: '#2A5A5A', it: true, w: 500})}
        {lbl('Арал т.', P([45.2, 59.0])[0], P([45.2, 59.0])[1], 22, {c: '#2A5A5A', it: true, w: 500})}
        {lbl('Балқаш', P([47.3, 75.2])[0], P([47.3, 75.2])[1], 22, {c: '#2A5A5A', it: true, w: 500})}
        {lbl('Ыстықкөл', P([42.0, 76.4])[0], P([42.0, 76.4])[1], 18, {c: '#2A5A5A', it: true, w: 500})}
        {lbl('Жетісу', P([45.0, 78.6])[0], P([45.0, 78.6])[1], 26, {c: '#4A3420', ls: 4, it: true, w: 600})}
        {lbl('Сарыарқа', P([50.4, 73.6])[0], P([50.4, 73.6])[1], 26, {c: '#4A3420', ls: 4, it: true, w: 600})}
        {lbl('Сырдария', P([45.15, 63.6])[0], P([45.15, 63.6])[1], 20, {c: riv, it: true, w: 600})}
        {lbl('Шу', P([43.9, 72.0])[0], P([43.9, 72.0])[1], 22, {c: riv, it: true, w: 700})}
        {lbl('Жайық', P([49.4, 51.8])[0], P([49.4, 51.8])[1], 20, {c: riv, it: true, w: 600})}
        {lbl('Іле', P([44.4, 77.4])[0], P([44.4, 77.4])[1], 20, {c: riv, it: true, w: 600})}</>}
      {/* бағыт сызықтары */}
      {routes.map((r, i) => { const d = path(r.pts); const L = 4000; return <g key={i}><path d={d} stroke="#1E140C" strokeWidth={(r.w ?? 7) + 4} fill="none" strokeDasharray={`${L * r.prog} ${L}`} opacity={0.35} strokeLinecap="round" />
        <path d={d} stroke={r.c ?? '#C8302A'} strokeWidth={r.w ?? 7} fill="none" strokeDasharray={`${L * r.prog} ${L}`} strokeLinecap="round" /></g>; })}
      {/* қалалар */}
      {pins.map((k) => { const [n, c, dx = 14, dy = 8] = CITIES[k]; const [x, y] = P(c); const H = hi.includes(k); const pu = H ? 1 + Math.sin(f * 0.25) * 0.25 : 1;
        return <g key={k}>{H && <circle cx={x} cy={y} r={26 * pu} fill="#E8A13A" opacity={0.35} />}<rect x={x - 8} y={y - 8} width={16} height={16} fill={H ? '#C8302A' : '#3A2A1A'} stroke="#FFF4DC" strokeWidth={2.4} transform={`rotate(45,${x},${y})`} />
          {lbl(n, x + dx, y + dy, H ? 34 : 26, {w: H ? 900 : 700, c: H ? '#8A1E1A' : ink})}</g>; })}
    </g>
    {/* рамка, роза, масштаб */}
    <rect width={1920} height={1080} fill={`url(#${id}vg)`} />
    <rect x={22} y={22} width={1876} height={1036} fill="none" stroke="#5A3A1A" strokeWidth={6} /><rect x={34} y={34} width={1852} height={1012} fill="none" stroke="#5A3A1A" strokeWidth={2} />
    <g transform="translate(1790,170)"><circle r={62} fill="#F2E6C8" stroke="#5A3A1A" strokeWidth={3} />{[0, 90, 180, 270].map((a) => <path key={a} d="M 0 -56 L 10 0 L 0 10 L -10 0 Z" fill={a === 0 ? '#B8302A' : '#5A3A1A'} transform={`rotate(${a})`} />)}<text y={-68} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={26} fill="#5A3A1A">С</text></g>
    <g transform="translate(90,1010)"><rect x={0} y={-10} width={108 * z[2]} height={10} fill="#5A3A1A" /><rect x={54 * z[2]} y={-10} width={54 * z[2]} height={10} fill="#F2E6C8" stroke="#5A3A1A" strokeWidth={2} /><text x={0} y={-20} fontFamily="Rubik" fontWeight={700} fontSize={24} fill="#5A3A1A">200 км</text></g>
    {tag && <g transform="translate(1880,1012)"><text textAnchor="end" fontFamily="Rubik" fontStyle="italic" fontWeight={500} fontSize={24} fill="#5A3A1A">{tag}</text></g>}
    {sepia > 0 && <rect width={1920} height={1080} fill="#6A4A2A" opacity={sepia * 0.3} style={{mixBlendMode: 'multiply'}} />}
  </g>; };
