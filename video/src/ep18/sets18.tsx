// ep18 орындары: Сауран (қабырға, ор, екі мұнаралы қақпа, мешіт, мұнаралар), кәріз (сырты және кесігі), қала бағы,
// Түркістан (Қожа Ахмет Ясауи кесенесі — аяқталмаған порталы), шейхтің бөлмесі мен дастархан, Соғұлық асуы, алыстағы шайқас,
// қысқы ауыл, той; заттар: қылыш, бесік, құмыра, кесе, нан-тұз, кетпен, таяқ.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Vignette, Oyu} from '../lib/p2/scenery13';
import {Land, TOD, Yurt13} from '../ep13/sets';

const FONT = 'Rubik';
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// ── терек (Сырдың бойындағы биік, жіңішке ағаш)
export const Poplar: React.FC<{x: number; y: number; s?: number; c?: string; snow?: boolean}> = ({x, y, s = 1, c = '#4E7A34', snow}) => { const f = useCurrentFrame(); const sw = Math.sin(f * 0.04 + x * 0.01) * 3;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -5 0 L -3 -70 L 3 -70 L 5 0 Z" fill="#5A4430" />
    {snow ? <path d={`M 0 -60 Q -30 -150 ${sw - 6} -300 Q ${sw} -330 ${sw + 6} -300 Q 30 -150 0 -60 Z`} fill="none" stroke="#5A4430" strokeWidth={4} />
      : <><path d={`M 0 -50 Q -34 -150 ${sw - 4} -310 Q ${sw} -340 ${sw + 4} -310 Q 34 -150 0 -50 Z`} fill={c} stroke={darken(c, 0.4)} strokeWidth={2.5} />
        <path d={`M 4 -70 Q 24 -160 ${sw + 3} -290`} stroke={lighten(c, 0.25)} strokeWidth={6} fill="none" opacity={0.6} /></>}
  </g>; };
// ── алма ағашы (қызыл алмалы)
export const AppleTree: React.FC<{x: number; y: number; s?: number; apples?: number; seed?: number}> = ({x, y, s = 1, apples = 14, seed = 0}) => { const f = useCurrentFrame(); const sw = Math.sin(f * 0.05 + seed) * 2;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={130} ry={16} fill="rgba(0,0,0,0.2)" />
    <path d="M -12 0 Q -8 -80 -16 -130 L 16 -130 Q 8 -80 12 0 Z" fill="#6A4A2E" stroke="#3A2414" strokeWidth={3} />
    <path d="M -6 -120 Q -50 -170 -80 -180 M 6 -120 Q 50 -175 86 -175" stroke="#6A4A2E" strokeWidth={10} strokeLinecap="round" fill="none" />
    <g transform={`translate(${sw},0)`}>
      {[[-80, -220, 90], [70, -225, 95], [0, -270, 110], [-20, -190, 100], [90, -180, 70], [-100, -170, 66]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={['#4E8A34', '#5A9A3A', '#467E2E'][i % 3]} stroke="#2E5A1E" strokeWidth={3} />)}
      {Array.from({length: 18}).map((_, i) => <circle key={'l' + i} cx={-130 + rnd(i + seed) * 260} cy={-320 + rnd(i + 30 + seed) * 180} r={6} fill="#78B04A" opacity={0.7} />)}
      {Array.from({length: apples}).map((_, i) => <g key={'a' + i}><circle cx={-120 + rnd(i * 3 + seed) * 240} cy={-300 + rnd(i * 3 + 1 + seed) * 170} r={10} fill="#C8281E" stroke="#6A120E" strokeWidth={2} />
        <circle cx={-123 + rnd(i * 3 + seed) * 240} cy={-303 + rnd(i * 3 + 1 + seed) * 170} r={3} fill="#FF8A70" /></g>)}
    </g>
  </g>; };
// ── қала үйі (жалпақ төбелі, шикі кірпіш)
export const MudHouse: React.FC<{x: number; y: number; s?: number; w?: number; h?: number; door?: boolean; win?: boolean; c?: string; snow?: boolean}> = ({x, y, s = 1, w = 260, h = 170, door = true, win = true, c = '#C8A274', snow}) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 Z`} fill={c} stroke={darken(c, 0.5)} strokeWidth={3} />
    <path d={`M ${-w / 2 - 8} ${-h} L ${w / 2 + 8} ${-h} L ${w / 2 + 4} ${-h - 14} L ${-w / 2 - 4} ${-h - 14} Z`} fill={darken(c, 0.15)} stroke={darken(c, 0.5)} strokeWidth={2} />
    {[-0.3, 0.1, 0.35].map((k, i) => <circle key={i} cx={k * w} cy={-h + 6} r={5} fill="#5A3A1E" />)}
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + rnd(i + x) * (w - 50)} ${-20 - rnd(i + 5 + x) * (h - 40)} l 26 0`} stroke={darken(c, 0.2)} strokeWidth={2.5} />)}
    {door && <><path d={`M -28 0 L -28 -86 Q 0 -110 28 -86 L 28 0 Z`} fill="#6A4424" stroke="#2A1A0C" strokeWidth={3} /><path d="M 0 -100 L 0 0" stroke="#3A2414" strokeWidth={2} /></>}
    {win && <g transform={`translate(${w * 0.3},${-h * 0.6})`}><rect x={-22} y={-22} width={44} height={44} fill="#3A2414" stroke="#2A1A0C" strokeWidth={3} /><path d="M -22 0 L 22 0 M 0 -22 L 0 22 M -22 -22 L 22 22 M 22 -22 L -22 22" stroke="#8A6A44" strokeWidth={2} /></g>}
    {snow && <path d={`M ${-w / 2 - 10} ${-h - 12} Q 0 ${-h - 34} ${w / 2 + 10} ${-h - 12} Z`} fill="#F4F6FA" />}
  </g>;

// ── Сауран: қабырға (пахса қабаттары), жарты дөңгелек мұнаралар, ор, қақпа (екі мұнара, дәліз), ішінде мешіт күмбезі мен екі мұнара
type CityP = {t?: TOD; id?: string; gate?: number; snow?: boolean; children?: React.ReactNode; front?: React.ReactNode; wallY?: number; poplars?: boolean; smoke?: boolean; mood?: number};
export const SauranOut: React.FC<CityP> = ({t = 'day', id = 'so', gate = 0, snow, children, front, wallY = 640, poplars = true, smoke = true}) => { const f = useCurrentFrame();
  const wall = snow ? '#B8A68E' : t === 'sunset' ? '#C8946A' : t === 'night' ? '#5A4A3A' : '#CFAE80'; const dk = darken(wall.startsWith('#') ? wall : '#CFAE80', 0.3); const ink = darken('#CFAE80', 0.6);
  const W0 = wallY, H = 220;
  const merl = (x0: number, x1: number, y: number) => Array.from({length: Math.floor((x1 - x0) / 34)}).map((_, i) => <path key={i} d={`M ${x0 + i * 34 + 4} ${y} L ${x0 + i * 34 + 4} ${y - 16} Q ${x0 + i * 34 + 17} ${y - 30} ${x0 + i * 34 + 30} ${y - 16} L ${x0 + i * 34 + 30} ${y} Z`} fill={wall} stroke={ink} strokeWidth={2} />);
  const bastion = (bx: number, h: number, w = 120) => <g key={bx}>
    <path d={`M ${bx - w / 2} ${W0} L ${bx - w / 2 + 8} ${W0 - h} Q ${bx} ${W0 - h - 14} ${bx + w / 2 - 8} ${W0 - h} L ${bx + w / 2} ${W0} Z`} fill={wall} stroke={ink} strokeWidth={3} />
    <path d={`M ${bx - w / 2 + 14} ${W0} L ${bx - w / 2 + 20} ${W0 - h + 6}`} stroke={lighten('#CFAE80', 0.3)} strokeWidth={8} opacity={t === 'night' ? 0.15 : 0.45} />
    <path d={`M ${bx + w / 2 - 22} ${W0} L ${bx + w / 2 - 16} ${W0 - h + 6}`} stroke={dk} strokeWidth={14} opacity={0.5} />
    {merl(bx - w / 2 + 6, bx + w / 2 - 6, W0 - h)}
    {[0.35, 0.65].map((k) => <rect key={k} x={bx - 5} y={W0 - h * k - 14} width={10} height={28} rx={5} fill="#2A1A10" />)}
  </g>;
  const domeX = 1290, minX = [640, 790];
  return <Land t={t} id={id} horizon={W0 + 10} mount={false}>
    {/* қала іші: төбелер, мұнаралар, күмбез (қабырғаның артында) */}
    <g>
      {Array.from({length: 14}).map((_, i) => { const x = 80 + i * 135 + rnd(i) * 40, h = 60 + rnd(i + 3) * 70; return <rect key={i} x={x} y={W0 - H - h + 30} width={110 + rnd(i + 5) * 40} height={h} fill={darken('#C8A274', 0.1 + rnd(i) * 0.1)} stroke={ink} strokeWidth={2} />; })}
      {poplars && Array.from({length: 9}).map((_, i) => <Poplar key={i} x={140 + i * 210 + rnd(i + 2) * 60} y={W0 - H + 40} s={0.75 + rnd(i + 4) * 0.25} snow={snow} />)}
      {/* мешіт: көк күмбез */}
      <g transform={`translate(${domeX},${W0 - H + 20})`}>
        <rect x={-150} y={-120} width={300} height={130} fill="#D8B88A" stroke={ink} strokeWidth={3} />
        <rect x={-150} y={-120} width={300} height={18} fill="#2A7A9A" />{Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${-140 + i * 30} -111 l 10 -6 l 10 6 l -10 6 Z`} fill="#E8D8A8" />)}
        <path d="M -110 -120 Q -116 -250 0 -280 Q 116 -250 110 -120 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={4} />
        {[-70, -35, 0, 35, 70].map((k) => <path key={k} d={`M ${k} -122 Q ${k * 0.5} -230 0 -278`} stroke="#1E6A8A" strokeWidth={3} fill="none" />)}
        <path d="M -80 -170 Q -60 -240 0 -262" stroke="#9AE0F0" strokeWidth={8} fill="none" opacity={0.5} />
        <path d="M 0 -280 L 0 -320" stroke="#C8962A" strokeWidth={5} /><circle cx={0} cy={-326} r={7} fill="#E2B84A" />
      </g>
      {/* мұнаралар (Уасифи жазған «тербелетін» қос мұнара) */}
      {minX.map((mx, i) => { const sw = Math.sin(f * 0.03 + i * 1.7) * 1.2; return <g key={mx} transform={`translate(${mx},${W0 - H + 30}) rotate(${sw})`}>
        <path d="M -26 0 L -18 -330 L 18 -330 L 26 0 Z" fill="#D8B486" stroke={ink} strokeWidth={3} />
        {[-60, -140, -220, -300].map((y) => <rect key={y} x={-24 + (-y) * 0.024} y={y - 8} width={48 - (-y) * 0.048} height={10} fill="#2A7A9A" />)}
        {Array.from({length: 10}).map((_, k) => <path key={k} d={`M -20 ${-30 - k * 30} L 20 ${-44 - k * 30}`} stroke={darken('#D8B486', 0.2)} strokeWidth={2} />)}
        <path d="M -30 -330 L 30 -330 L 26 -352 L -26 -352 Z" fill="#C8A274" stroke={ink} strokeWidth={2} />
        <path d="M -18 -352 Q 0 -400 18 -352 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={2} />
      </g>; })}
      {smoke && [300, 1050, 1660].map((sx, i) => <g key={i}>{[0, 1, 2].map((j) => { const tt = (f * 0.004 + j / 3 + i * 0.2) % 1; return <ellipse key={j} cx={sx + tt * 60 + Math.sin(tt * 6) * 10} cy={W0 - H - 30 - tt * 200} rx={14 + tt * 40} ry={10 + tt * 22} fill="#E8E2DA" opacity={(1 - tt) * 0.35} />; })}</g>)}
    </g>
    {/* қабырға: пахса қабаттары */}
    <path d={`M -40 ${W0} L -40 ${W0 - H} L 1960 ${W0 - H} L 1960 ${W0} Z`} fill={wall} stroke={ink} strokeWidth={3} />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M -40 ${W0 - 30 - i * 34} Q 960 ${W0 - 36 - i * 34 + Math.sin(i) * 6} 1960 ${W0 - 30 - i * 34}`} stroke={dk} strokeWidth={2.5} fill="none" opacity={0.55} />)}
    {Array.from({length: 40}).map((_, i) => <path key={'c' + i} d={`M ${rnd(i) * 1920} ${W0 - 20 - rnd(i + 9) * (H - 40)} q 6 14 2 26`} stroke={dk} strokeWidth={2} fill="none" opacity={0.6} />)}
    {merl(-40, 1960, W0 - H)}
    {[-10, 300, 600, 1320, 1620, 1930].map((bx) => bastion(bx, H + 40))}
    {/* қақпа: екі мұнара, арасында аркалы қақпа */}
    {bastion(820, H + 90, 150)}{bastion(1100, H + 90, 150)}
    <path d={`M 895 ${W0} L 895 ${W0 - 150} Q 960 ${W0 - 230} 1025 ${W0 - 150} L 1025 ${W0} Z`} fill={dk} stroke={ink} strokeWidth={4} />
    <path d={`M 908 ${W0} L 908 ${W0 - 145} Q 960 ${W0 - 212} 1012 ${W0 - 145} L 1012 ${W0} Z`} fill="#1A0E08" />
    {gate > 0 && <g opacity={gate}><path d={`M 925 ${W0} L 930 ${W0 - 120} Q 960 ${W0 - 160} 990 ${W0 - 120} L 995 ${W0} Z`} fill="#E8C890" opacity={0.55} /></g>}
    {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 1012 : 908},${W0}) scale(${(k ? -1 : 1) * (1 - gate * 0.82)},1)`}>
      <path d="M 0 0 L 0 -145 Q 26 -200 52 -205 L 52 0 Z" fill="#6A4424" stroke="#2A1A0C" strokeWidth={3} />{[30, 80, 125].map((yy) => <path key={yy} d={`M 0 ${-yy} L 52 ${-yy}`} stroke="#2A1A0C" strokeWidth={4} />)}
      {[16, 36].map((xx) => <circle key={xx} cx={xx} cy={-60} r={3} fill="#C8A060" />)}</g>)}
    {/* жалау қақпа мұнараларында */}
    {[820, 1100].map((tx, i) => <g key={'fl' + i} transform={`translate(${tx},${W0 - H - 104})`}><path d="M 0 0 L 0 -110" stroke="#3A2414" strokeWidth={5} />
      <path d={`M 0 -110 Q 40 ${-100 + Math.sin(f * 0.15 + i) * 8} 80 -92 L 76 -56 Q 38 ${-64 + Math.sin(f * 0.15 + i) * 8} 0 -62 Z`} fill="#2A6A5A" stroke="#0A1A14" strokeWidth={2} /></g>)}
    {/* ор және топырақ білік */}
    <path d={`M -40 ${W0 + 4} Q 960 ${W0 + 14} 1960 ${W0 + 4} L 1960 ${W0 + 60} Q 960 ${W0 + 72} -40 ${W0 + 60} Z`} fill={snow ? '#C8D8E4' : t === 'night' ? '#1E3040' : '#4A7A8A'} stroke={snow ? '#8AA0B0' : '#2A4A5A'} strokeWidth={3} />
    {!snow && Array.from({length: 12}).map((_, i) => <path key={'w' + i} d={`M ${((i * 170 + f * 0.6) % 2000) - 40} ${W0 + 26 + (i % 3) * 10} l 50 0`} stroke="#9AD0E0" strokeWidth={3} opacity={0.5} />)}
    <path d={`M -40 ${W0 + 60} Q 960 ${W0 + 72} 1960 ${W0 + 60} L 1960 ${W0 + 84} Q 960 ${W0 + 96} -40 ${W0 + 84} Z`} fill={snow ? '#F0F4F8' : '#A88A5A'} />
    {/* қақпаға апаратын көпір-жол */}
    <path d={`M 900 ${W0 + 2} L 1020 ${W0 + 2} L 1220 1090 L 700 1090 Z`} fill={snow ? '#E8ECF0' : '#B8986A'} opacity={0.95} />
    <path d={`M 900 ${W0 + 2} L 1020 ${W0 + 2} L 1030 ${W0 + 70} L 890 ${W0 + 70} Z`} fill="#7A5A3A" stroke="#3A2414" strokeWidth={2} />
    {Array.from({length: 6}).map((_, i) => <path key={'b' + i} d={`M ${893 + i * 0} ${W0 + 12 + i * 11} L ${1027} ${W0 + 12 + i * 11}`} stroke="#4A3020" strokeWidth={2} />)}
    {snow && <path d={`M -40 ${W0 - H - 2} L 1960 ${W0 - H - 2}`} stroke="#F4F6FA" strokeWidth={10} />}
    {children}
    {front}
  </Land>; };

// ── қала іші: бақ, арық, үйлер, артта мұнара (Айшамен танысу, той)
export const Garden: React.FC<{t?: TOD; id?: string; children?: React.ReactNode; aryk?: boolean}> = ({t = 'day', id = 'gd', children, aryk = true}) => { const f = useCurrentFrame();
  return <Land t={t} id={id} horizon={560} mount={false}>
    <path d="M -20 560 L -20 380 L 1940 380 L 1940 560 Z" fill="#CFAE80" stroke="#7A5A34" strokeWidth={3} />
    {Array.from({length: 4}).map((_, i) => <path key={i} d={`M -20 ${530 - i * 40} L 1940 ${530 - i * 40}`} stroke="#A8865A" strokeWidth={2} opacity={0.5} />)}
    <g transform="translate(1560,380)"><path d="M -24 0 L -16 -280 L 16 -280 L 24 0 Z" fill="#D8B486" stroke="#7A5A34" strokeWidth={3} />{[-60, -140, -220].map((y) => <rect key={y} x={-20} y={y - 6} width={40} height={9} fill="#2A7A9A" />)}
      <path d="M -16 -280 Q 0 -320 16 -280 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={2} /></g>
    <MudHouse x={300} y={560} s={0.9} /><MudHouse x={720} y={560} s={0.8} w={220} door={false} />
    {[200, 520, 980, 1380, 1760].map((x, i) => <AppleTree key={x} x={x} y={600 + (i % 2) * 30} s={0.75 + (i % 3) * 0.08} seed={i * 7} />)}
    {aryk && <g><path d="M -20 870 Q 600 840 1100 880 T 1940 860 L 1940 900 Q 1500 910 1100 920 T -20 912 Z" fill="#5A9AB0" stroke="#3A6A7A" strokeWidth={3} />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${((i * 150 + f * 1.2) % 2000) - 40} ${882 + (i % 3) * 8} l 40 0`} stroke="#C8EAF4" strokeWidth={3} opacity={0.6} />)}</g>}
    {children}
  </Land>; };

// ── кәріз: даладағы құдық ауыздарының тізбегі (перспективамен) → алыста бақ
export const KarizLine: React.FC<{t?: TOD; id?: string; children?: React.ReactNode; winch?: number; city?: boolean}> = ({t = 'day', id = 'kz', children, winch = -1, city = true}) => {
  const P = Array.from({length: 9}).map((_, i) => { const k = Math.pow(0.78, i); return {x: 260 + (1 - k) * 1260, y: 990 - (1 - k) * 380, s: k}; });
  return <Land t={t} id={id} horizon={600} mount>
    {city && <g opacity={0.9}><path d="M 1180 600 L 1180 520 L 1900 520 L 1900 600 Z" fill="#C8A87C" stroke="#7A5A34" strokeWidth={2} />{Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${1186 + i * 36} 520 l 0 -10 q 12 -12 24 0 l 0 10`} fill="#C8A87C" stroke="#7A5A34" strokeWidth={1.5} />)}
      {[1300, 1720].map((x) => <g key={x} transform={`translate(${x},520)`}><path d="M -12 0 L -8 -160 L 8 -160 L 12 0 Z" fill="#D8B486" stroke="#7A5A34" strokeWidth={2} /><path d="M -8 -160 Q 0 -182 8 -160 Z" fill="#2E8AB0" /></g>)}
      <path d="M 1450 520 Q 1450 440 1520 430 Q 1590 440 1590 520 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={2} />
      {[1230, 1400, 1640, 1830].map((x, i) => <AppleTree key={x} x={x} y={612} s={0.35} seed={i} apples={6} />)}</g>}
    {P.map((p, i) => <g key={i} transform={`translate(${p.x},${p.y}) scale(${p.s})`}>
      <ellipse cx={0} cy={10} rx={170} ry={46} fill="rgba(0,0,0,0.18)" />
      <path d="M -170 6 Q -150 -50 -70 -60 Q 0 -66 70 -60 Q 150 -50 170 6 Q 0 40 -170 6 Z" fill="#B89A6A" stroke="#6A5034" strokeWidth={3} />
      <ellipse cx={0} cy={-34} rx={86} ry={24} fill="#8A6E48" stroke="#5A4026" strokeWidth={3} />
      <ellipse cx={0} cy={-32} rx={64} ry={16} fill="#1A100A" />
      {Array.from({length: 8}).map((_, j) => <circle key={j} cx={-140 + rnd(j + i * 9) * 280} cy={-10 + rnd(j + 3 + i) * 20} r={4 + rnd(j) * 5} fill="#9A7E54" />)}
      {i === winch && <g><path d="M -90 -30 L 0 -190 L 90 -30 M 0 -190 L 0 -40" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" fill="none" /><circle cx={0} cy={-190} r={14} fill="#5A3A1E" /><path d="M 0 -176 L 0 -40" stroke="#C8A870" strokeWidth={4} /></g>}
    </g>)}
    {children}
  </Land>; };

// ── кәріз кесігі: жер беті тау етегінен оңға қарай төмендейді; туннель жерден аз еңіспен төмендеп, оң жақта жер бетіне шығады → арық → бақ
export const KarizCut: React.FC<{children?: React.ReactNode; id?: string; water?: number; label?: boolean; front?: React.ReactNode}> = ({children, id = 'kc', water = 1, label = true, front}) => { const f = useCurrentFrame();
  const EX = 1600; const G = (x: number) => x < EX ? 380 + x * 0.27 : 380 + EX * 0.27 + (x - EX) * 0.03; // жер беті
  const T = (x: number) => 700 + x * 0.072; // туннель түбі (су ағатын еңіс)
  const ground = `M 0 ${G(0)} ${Array.from({length: 33}).map((_, i) => `L ${i * 60} ${G(i * 60)}`).join(' ')} L 1920 ${G(1920)}`;
  const shafts = [200, 560, 920, 1260];
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A9AD8" /><stop offset="1" stopColor="#CDEAF0" /></linearGradient>
      <linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8865A" /><stop offset="0.5" stopColor="#7A5A3A" /><stop offset="1" stopColor="#4A3422" /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <path d="M 0 420 L 0 260 L 160 170 L 300 240 L 470 150 L 640 280 L 900 380 L 0 420 Z" fill="#8A9AB0" opacity={0.7} />
    <path d="M 60 230 L 160 170 L 230 210 Z M 400 190 L 470 150 L 520 190 Z" fill="#F4F6FA" opacity={0.85} />
    <path d={`${ground} L 1920 1080 L 0 1080 Z`} fill={`url(#${id}e)`} />
    {Array.from({length: 70}).map((_, i) => { const x = rnd(i) * 1920; const y = G(x) + 30 + rnd(i + 70) * (1060 - G(x) - 30); return <ellipse key={i} cx={x} cy={y} rx={6 + rnd(i + 5) * 16} ry={4 + rnd(i + 9) * 8} fill={['#8A6E4A', '#5A4430', '#9A8060'][i % 3]} opacity={0.7} />; })}
    <path d={ground} stroke="#86A452" strokeWidth={14} fill="none" />
    {/* туннель және су */}
    <path d={`M -10 ${T(0) - 46} L ${EX} ${T(EX) - 46} L ${EX} ${T(EX) + 30} L -10 ${T(0) + 30} Z`} fill="#2A1C12" stroke="#1A100A" strokeWidth={4} />
    <path d={`M -10 ${T(0) + 6} L ${EX} ${T(EX) + 6} L ${EX} ${T(EX) + 30} L -10 ${T(0) + 30} Z`} fill="#3A8AB0" opacity={water} />
    {water > 0 && Array.from({length: 22}).map((_, i) => { const x = ((i * 90 + f * 2.4) % 1700) - 40; return <path key={i} d={`M ${x} ${T(x) + 16 + (i % 2) * 5} l 34 ${34 * 0.072}`} stroke="#C8EAF8" strokeWidth={3} opacity={0.75 * water} />; })}
    {/* құдықтар (сол жақта тереңірек) */}
    {shafts.map((x, i) => <g key={i}>
      <path d={`M ${x - 34} ${G(x - 34)} L ${x - 30} ${T(x) - 40} L ${x + 30} ${T(x) - 40} L ${x + 34} ${G(x + 34)} Z`} fill="#1E140C" stroke="#120A06" strokeWidth={3} />
      <path d={`M ${x - 30} ${G(x - 30) + 8} L ${x - 28} ${T(x) - 40}`} stroke="#5A4026" strokeWidth={5} opacity={0.6} />
      <path d={`M ${x - 110} ${G(x - 110)} Q ${x - 90} ${G(x) - 52} ${x - 40} ${G(x) - 56} L ${x + 40} ${G(x) - 56} Q ${x + 90} ${G(x) - 52} ${x + 110} ${G(x + 110)} Z`} fill="#B89A6A" stroke="#6A5034" strokeWidth={3} />
      <ellipse cx={x} cy={G(x) - 50} rx={40} ry={10} fill="#1A100A" />
    </g>)}
    {/* шығатын жер → арық → бақ */}
    <path d={`M ${EX - 4} ${T(EX) + 18} L ${EX + 30} ${G(EX + 30) + 6} L 1940 ${G(1940) + 6}`} stroke="#3A8AB0" strokeWidth={20 * water} fill="none" strokeLinecap="round" opacity={water > 0 ? 1 : 0} />
    <AppleTree x={1760} y={G(1760)} s={0.55} seed={4} apples={10} />
    {label && <g><text x={60} y={T(0) + 90} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#F2E2B8" stroke="#16100C" strokeWidth={6} paintOrder="stroke">жерасты арығы — КӘРІЗ</text>
      <path d={`M 920 ${G(920) - 96} L 1260 ${G(1260) - 96}`} stroke="#16100C" strokeWidth={3} strokeDasharray="10 6" />
      <text x={1090} y={G(1090) - 112} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#16100C" stroke="#F2E2B8" strokeWidth={5} paintOrder="stroke">≈ 12–15 м</text></g>}
    {children}
    {front}
    <Vignette id={id} k={0.9} />
  </g>; };
export const karizG = (x: number) => x < 1600 ? 380 + x * 0.27 : 380 + 1600 * 0.27 + (x - 1600) * 0.03;
export const karizT = (x: number) => 700 + x * 0.072;

// ── бесіктегі сәби: бесікте шалқасынан жатыр — басы (жастықта), денесі көрпенің астында, екі таңғыш, қолдары көрпенің үстінде
export const Swaddle: React.FC<{x?: number; y?: number; s?: number; awake?: number; smile?: number}> = ({x = 0, y = 0, s = 1, awake = 0, smile = 0}) => { const f = useCurrentFrame(); const br = Math.sin(f * 0.15) * 2.5; const hx = Math.sin(f * 0.07) * 3;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* бесіктің іші (қараңғы ойық) */}
    <path d="M -186 -138 Q 0 -168 186 -138 L 186 -128 Q 0 -150 -186 -128 Z" fill="#3A2010" />
    {/* жастық */}
    <ellipse cx={-130} cy={-150} rx={54} ry={20} fill="#E8E0F0" stroke="#8A7A9A" strokeWidth={3} />
    {/* дене: жөргек + көрпе (аяғы оң жақта, кеудесі тыныс алады) */}
    <path d={`M -96 -140 Q -92 ${-196 - br} -40 ${-200 - br} Q 40 -204 100 -188 Q 150 -176 162 -150 Q 164 -138 150 -136 L -96 -136 Z`} fill="#F4EEE2" stroke="#A89A80" strokeWidth={3} />
    <path d={`M -70 -138 Q -64 ${-190 - br} -10 ${-194 - br} Q 60 -196 110 -184 Q 150 -172 156 -146 L 150 -136 L -70 -136 Z`} fill="#B8302A" stroke="#6A1410" strokeWidth={3} />
    {[-30, 30, 90].map((ox, i) => <path key={i} d={`M ${ox - 16} -168 q 16 -14 32 0 q -16 14 -32 0 Z`} fill="none" stroke="#F2C860" strokeWidth={3} />)}
    {/* таңғыштар */}
    <path d={`M -40 -128 L -40 ${-196 - br} M 92 -128 L 92 -188`} stroke="#5A3A1E" strokeWidth={10} strokeLinecap="round" />
    <path d={`M -40 -128 L -40 ${-196 - br} M 92 -128 L 92 -188`} stroke="#D8A050" strokeWidth={4} strokeLinecap="round" />
    {/* қолдары көрпенің үстінде */}
    <circle cx={-66 + hx} cy={-196 - br} r={11} fill="#E8C0A0" stroke="#9A6A4A" strokeWidth={2.5} />
    <circle cx={-14 - hx} cy={-200 - br} r={11} fill="#E8C0A0" stroke="#9A6A4A" strokeWidth={2.5} />
    {/* басы: жастықта, шалқасынан — беті аспанға қарап (профиль): төбесі солға, иегі оңға, мойны көрпенің астына кіреді */}
    <g transform="translate(-118,-176)">
      <path d="M 18 22 Q 34 30 44 14 L 30 36 Z" fill="#E8C0A0" />
      <ellipse cx={0} cy={0} rx={40} ry={34} fill="#E8C0A0" stroke="#9A6A4A" strokeWidth={3} />
      {/* тақия — төбесінде (сол жақта), жастыққа тиіп */}
      <path d="M -40 6 Q -46 -30 -14 -36 Q -2 -38 4 -34 Q -18 -20 -22 10 Q -32 18 -40 6 Z" fill="#B82A2A" stroke="#6A1414" strokeWidth={2} />
      <circle cx={-34} cy={-24} r={5} fill="#F2C860" stroke="#8A6A14" strokeWidth={1.5} />
      {/* құлақ */}
      <path d="M -6 4 q 8 -8 14 2 q -4 10 -14 4" fill="#E0B090" stroke="#9A6A4A" strokeWidth={2} />
      {/* бет сызығы: маңдай → мұрын → ерін → иек (жоғары қарап) */}
      <path d="M 2 -33 Q 12 -36 16 -38 Q 20 -44 24 -38 Q 28 -34 30 -32 Q 33 -30 31 -28 Q 35 -26 33 -22 Q 40 -16 38 -6" stroke="#9A6A4A" strokeWidth={2.5} fill="#E8C0A0" />
      {awake > 0.5 ? <><ellipse cx={10} cy={-26} rx={4} ry={3} fill="#2A1A0E" /><circle cx={11} cy={-27} r={1.2} fill="#FFF" /></>
        : <path d="M 5 -26 q 5 -4 10 0" stroke="#5A3A24" strokeWidth={2.5} fill="none" />}
      <path d={smile > 0 ? 'M 30 -26 q 4 2 4 6' : 'M 31 -25 q 2 1 2 3'} stroke="#9A4A40" strokeWidth={2.5} fill="none" />
      <circle cx={14} cy={-14} r={7} fill="#F0A090" opacity={0.55} />
    </g>
    {/* көрпенің шеті иекті жауып тұр — бас пен дене біртұтас */}
    <path d={`M -86 -140 Q -84 ${-172 - br} -70 ${-184 - br} Q -60 ${-176 - br} -60 -140 Z`} fill="#F4EEE2" stroke="#A89A80" strokeWidth={2.5} />
  </g>; };

export const Turkestan: React.FC<{t?: TOD; id?: string; children?: React.ReactNode; snow?: boolean}> = ({t = 'day', id = 'tk', children, snow}) => { const f = useCurrentFrame(); const ink = '#4A3420';
  return <Land t={t} id={id} horizon={720} mount={false}>
    <g transform="translate(960,700)">
      {/* артқы үлкен көк күмбез (қабырғалы) */}
      <g transform="translate(260,-330)"><rect x={-130} y={-60} width={260} height={90} fill="#C8A274" stroke={ink} strokeWidth={3} /><rect x={-130} y={-60} width={260} height={16} fill="#2A7A9A" />
        <path d="M -118 -60 Q -126 -230 0 -270 Q 126 -230 118 -60 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={4} />
        {Array.from({length: 11}).map((_, i) => { const k = -100 + i * 20; return <path key={i} d={`M ${k} -62 Q ${k * 0.7} -200 0 -268`} stroke="#14607E" strokeWidth={3} fill="none" />; })}
        <path d="M -90 -120 Q -70 -220 -10 -250" stroke="#A8E8F4" strokeWidth={9} fill="none" opacity={0.5} /></g>
      <g transform="translate(-300,-260)"><path d="M -70 0 Q -74 -110 0 -130 Q 74 -110 70 0 Z" fill="#3A9AB8" stroke="#0E3A50" strokeWidth={3} /></g>
      {/* негізгі ғимарат */}
      <path d="M -520 0 L -520 -300 L 520 -300 L 520 0 Z" fill="#C8A274" stroke={ink} strokeWidth={4} />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M -520 ${-20 - i * 24} L 520 ${-20 - i * 24}`} stroke="#A8845A" strokeWidth={1.5} opacity={0.45} />)}
      <rect x={-520} y={-300} width={1040} height={22} fill="#2A7A9A" />{Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${-512 + i * 26} -289 l 9 -7 l 9 7 l -9 7 Z`} fill="#F0E2B8" />)}
      {[-420, -300, 300, 420].map((x) => <g key={x}><path d={`M ${x - 36} -40 L ${x - 36} -200 Q ${x} -240 ${x + 36} -200 L ${x + 36} -40 Z`} fill="#8A6A44" stroke={ink} strokeWidth={3} /><path d={`M ${x - 26} -50 L ${x - 26} -190 Q ${x} -222 ${x + 26} -190 L ${x + 26} -50 Z`} fill="#3A2A1A" /></g>)}
      {/* портал (пештақ) — орасан биік, жоғарғы жиегі аяқталмаған */}
      <path d="M -240 0 L -240 -560 L -220 -572 L -200 -560 L -170 -578 L -140 -562 L -90 -580 L -40 -566 L 0 -584 L 50 -568 L 100 -582 L 150 -566 L 200 -578 L 240 -560 L 240 0 Z" fill="#CBA676" stroke={ink} strokeWidth={4} />
      {Array.from({length: 16}).map((_, i) => <path key={i} d={`M -240 ${-30 - i * 34} L 240 ${-30 - i * 34}`} stroke="#A8845A" strokeWidth={1.5} opacity={0.45} />)}
      {/* сыртқа шығып тұрған бөренелер */}
      {[[-200, -470], [-200, -380], [200, -470], [200, -380], [-120, -540], [120, -540], [0, -555]].map(([x, y], i) => <rect key={i} x={x - 6} y={y - 5} width={i < 4 ? 70 : 12} height={10} transform={i < 4 && x > 0 ? `translate(${-58},0)` : ''} fill="#6A4A2A" stroke="#2A1A0C" strokeWidth={2} />)}
      <path d="M -150 0 L -150 -330 Q 0 -470 150 -330 L 150 0 Z" fill="#9A7A50" stroke={ink} strokeWidth={4} />
      <path d="M -120 0 L -120 -320 Q 0 -440 120 -320 L 120 0 Z" fill="#2A1E14" />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-110 + i * 44} -320 Q ${-90 + i * 36} -380 0 -425`} stroke="#4A3826" strokeWidth={3} fill="none" opacity={0.7} />)}
      <path d="M -60 0 L -60 -150 Q 0 -200 60 -150 L 60 0 Z" fill="#5A3A1E" stroke="#2A1A0C" strokeWidth={3} />
      <rect x={-240} y={-24} width={480} height={24} fill="#9A7A50" stroke={ink} strokeWidth={2} />
      {snow && <path d="M -520 -302 L 520 -302" stroke="#F4F6FA" strokeWidth={10} />}
    </g>
    {/* қала қабырғасы алдыңғы жоспарда (төмен) */}
    <path d="M -20 800 L -20 740 L 1940 740 L 1940 800 Z" fill="#C2A070" stroke="#6A4A2A" strokeWidth={3} opacity={0.95} />
    {Array.from({length: 56}).map((_, i) => <path key={i} d={`M ${-14 + i * 35} 740 l 0 -12 q 13 -13 26 0 l 0 12`} fill="#C2A070" stroke="#6A4A2A" strokeWidth={1.5} />)}
    {[180, 620, 1300, 1740].map((x, i) => <Poplar key={x} x={x} y={745} s={0.8} snow={snow} />)}
    {children}
  </Land>; };

// ── шейхтің бөлмесі: сыланған қабырға, тақша, кілем, дастархан (fold 0..1 — шетінен бүктеледі)
export const SheikhRoom: React.FC<{children?: React.ReactNode; id?: string; fold?: number; lamp?: boolean; food?: number}> = ({children, id = 'sr', fold = 0, lamp = true, food = 1}) => { const f = useCurrentFrame(); const fl = 1 + Math.sin(f * 0.8) * 0.06;
  const L = 520 + fold * 600; // дастарханның сол жиегі (бүктелген сайын оңға жылжиды)
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A6A48" /><stop offset="1" stopColor="#D8B890" /></linearGradient>
      <radialGradient id={`${id}l`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFE0A0" stopOpacity={0.55} /><stop offset="1" stopColor="#FFE0A0" stopOpacity={0} /></radialGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}w)`} />
    {/* тақшалар (қабырғадағы ойық) */}
    {[300, 760, 1160, 1620].map((x, i) => <g key={x}><path d={`M ${x - 90} 560 L ${x - 90} 300 Q ${x} 210 ${x + 90} 300 L ${x + 90} 560 Z`} fill="#A8865E" stroke="#5A3E24" strokeWidth={4} />
      <path d={`M ${x - 70} 560 L ${x - 70} 310 Q ${x} 240 ${x + 70} 310 L ${x + 70} 560 Z`} fill="#6A4A30" />
      {i === 1 && <g>{[0, 1, 2].map((k) => <rect key={k} x={x - 50 + k * 34} y={470 - k * 6} width={26} height={90 + k * 6} fill={['#7A2A1E', '#2A4A6A', '#4A6A2A'][k]} stroke="#1A100A" strokeWidth={2} />)}</g>}
      {i === 2 && <g transform={`translate(${x},540)`}><path d="M -40 0 Q -50 -60 0 -70 Q 50 -60 40 0 Z" fill="#2A6A8A" stroke="#0E2A3A" strokeWidth={3} /><path d="M -14 -70 L -10 -96 L 10 -96 L 14 -70" fill="#2A6A8A" stroke="#0E2A3A" strokeWidth={3} /></g>}
    </g>)}
    <rect x={0} y={600} width={1920} height={14} fill="#5A3E24" />
    {/* терезе сәулесі */}
    <path d="M 1700 0 L 1820 0 L 1500 1080 L 1180 1080 Z" fill="#FFF0C8" opacity={0.12} />
    {/* еден және кілем */}
    <rect x={0} y={612} width={1920} height={470} fill="#8A6444" />
    <path d="M 120 700 L 1800 700 L 1900 1080 L 20 1080 Z" fill="#8A1E1E" stroke="#4A0E0E" strokeWidth={4} />
    <path d="M 160 730 L 1760 730 L 1850 1060 L 70 1060 Z" fill="none" stroke="#D9AE4A" strokeWidth={6} />
    {Array.from({length: 7}).map((_, i) => <Oyu key={i} x={300 + i * 220} y={1000} s={1.2} c="#D9AE4A" />)}
    {/* дастархан */}
    <path d={`M ${L} 800 L 1440 800 L 1500 930 L ${L - 40 + fold * 40} 930 Z`} fill="#F4EEE0" stroke="#A89878" strokeWidth={3} />
    <path d={`M ${L + 20} 815 L 1420 815`} stroke="#B82A2A" strokeWidth={4} opacity={0.7} /><path d={`M ${L} 920 L 1480 920`} stroke="#B82A2A" strokeWidth={4} opacity={0.7} />
    {fold > 0 && <g><ellipse cx={L - 10} cy={866} rx={26 + fold * 10} ry={66} fill="#E8E0CC" stroke="#A89878" strokeWidth={3} /><path d={`M ${L - 10} 806 Q ${L + 10} 866 ${L - 10} 926`} stroke="#B82A2A" strokeWidth={3} fill="none" opacity={0.6} /></g>}
    {food > 0 && <g opacity={food}>
      {[[780, 860], [1240, 865]].map(([x, y], i) => x > L + 40 && <g key={i} transform={`translate(${x},${y})`}><ellipse cx={0} cy={0} rx={56} ry={20} fill="#D8A050" stroke="#8A5A24" strokeWidth={3} /><ellipse cx={0} cy={-4} rx={36} ry={10} fill="#E8BC70" /></g>)}
      {[[960, 850], [1090, 880]].map(([x, y], i) => x > L + 40 && <g key={'k' + i} transform={`translate(${x},${y})`}><path d="M -30 -12 Q -28 14 0 16 Q 28 14 30 -12 Z" fill="#F4F0E6" stroke="#2A6A8A" strokeWidth={3} /><path d="M -26 -4 L 26 -4" stroke="#2A6A8A" strokeWidth={3} /></g>)}
      {1340 > L + 40 && <g transform="translate(1340,840)">{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-20 + k * 10} cy={-Math.abs(k - 2) * 6} r={11} fill={['#C8281E', '#E8A830', '#8AB040'][k % 3]} stroke="#4A1A0A" strokeWidth={2} />)}</g>}
    </g>}
    {/* шам */}
    {lamp && <g transform="translate(1600,720)"><ellipse cx={0} cy={-40} rx={160 * fl} ry={130 * fl} fill={`url(#${id}l)`} /><path d="M -34 0 Q -30 -26 0 -28 Q 34 -26 40 -8 L 56 -14 L 44 0 Z" fill="#B8862A" stroke="#5A3E10" strokeWidth={3} />
      <path d={`M 52 -16 Q ${56 + Math.sin(f) * 2} -40 52 -54 Q 46 -38 50 -16 Z`} fill="#FFD060" /></g>}
    {children}
    <Vignette id={id} k={1.1} />
  </g>; };

// ── Соғұлық асуы: тік жартастар, арасында жол
export const Pass: React.FC<{t?: TOD; id?: string; children?: React.ReactNode; front?: React.ReactNode}> = ({t = 'day', id = 'ps', children, front}) => <Land t={t} id={id} horizon={720} mount>
  <path d="M -20 1090 L -20 300 L 120 180 L 260 260 L 420 140 L 560 330 L 700 520 L 820 720 L 760 1090 Z" fill="#8A7A64" stroke="#4A3E30" strokeWidth={4} />
  <path d="M 120 180 L 200 420 L 160 700 M 420 140 L 470 400 L 600 640" stroke="#6A5C4A" strokeWidth={4} fill="none" />
  <path d="M 1940 1090 L 1940 260 L 1800 160 L 1640 280 L 1500 220 L 1360 420 L 1220 560 L 1120 720 L 1180 1090 Z" fill="#7A6C58" stroke="#4A3E30" strokeWidth={4} />
  <path d="M 1800 160 L 1720 420 L 1760 700 M 1500 220 L 1440 480 L 1320 650" stroke="#5A4E3E" strokeWidth={4} fill="none" />
  {[[60, 260], [380, 190], [1760, 230], [1540, 260]].map(([x, y], i) => <path key={i} d={`M ${x - 30} ${y + 30} L ${x} ${y - 10} L ${x + 34} ${y + 26}`} fill="#F4F6FA" opacity={0.8} />)}
  <path d="M 820 720 L 1120 720 L 1260 1090 L 700 1090 Z" fill="#A8946E" />
  {Array.from({length: 18}).map((_, i) => <ellipse key={i} cx={720 + rnd(i) * 520} cy={760 + rnd(i + 18) * 300} rx={8 + rnd(i + 3) * 14} ry={5 + rnd(i + 5) * 8} fill="#7A6A50" />)}
  {children}
  {front}
</Land>;

// ── алыстағы шайқас: екі жақтан салт аттылар (сұлба), ортада шаң; қан жоқ
export const Rider: React.FC<{x: number; y: number; s: number; f: number; i: number; c: string; flag?: string}> = ({x, y, s, f, i, c, flag}) => { const b = Math.sin(f * 0.6 + i) * 2.5; const lg = Math.sin(f * 0.6 + i) * 10;
  return <g transform={`translate(${x},${y + b}) scale(${s})`}>
    <path d={`M -30 0 L ${-26 + lg * 0.3} -24 Q -30 -40 -10 -42 L 22 -42 Q 34 -46 40 -60 L 48 -56 Q 46 -40 34 -30 L ${30 - lg * 0.3} 0 L 24 0 L 22 -22 L -18 -22 L -22 0 Z`} fill={c} />
    <path d="M 0 -42 L -2 -66 Q 0 -78 8 -78 Q 14 -76 12 -64 L 10 -42 Z" fill={c} /><circle cx={6} cy={-84} r={6} fill={c} />
    <path d={`M 12 -62 L ${34 + Math.sin(f * 0.3 + i) * 4} -96`} stroke={c} strokeWidth={3} />
    {flag && <><path d="M 14 -60 L 20 -140" stroke={c} strokeWidth={3} /><path d={`M 20 -140 L ${44 + Math.sin(f * 0.2 + i) * 3} -132 L 22 -122 Z`} fill={flag} /></>}
  </g>; };
export const Clash: React.FC<{y?: number; k?: number; n?: number; meet?: number; cL?: string; cR?: string; flagL?: string; flagR?: string}> = ({y = 700, k = 1, n = 22, meet = 0.5, cL = '#2A1E1A', cR = '#1E1A22', flagL = '#2E6AB0', flagR = '#123A2E'}) => { const f = useCurrentFrame();
  const adv = ease(meet);
  return <g opacity={k}>
    <defs><filter id="clashd" x="-30%" y="-60%" width="160%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={11} /><feDisplacementMap in="SourceGraphic" scale={60} /><feGaussianBlur stdDeviation={14} /></filter></defs>
    <g filter="url(#clashd)">{Array.from({length: 12}).map((_, i) => { const tt = ((f * 0.004 + i / 12) % 1); return <ellipse key={i} cx={960 + (rnd(i) - 0.5) * 900 * (0.5 + adv)} cy={y - 40 - tt * 170} rx={150 + tt * 160} ry={50 + tt * 50} fill="#C9B194" opacity={0.55 - tt * 0.45} />; })}</g>
    {Array.from({length: n}).map((_, i) => { const L = i % 2 === 0; const j = Math.floor(i / 2); const base = L ? 120 + j * 60 + adv * 420 : 1800 - j * 60 - adv * 420; const yy = y + rnd(i + 3) * 40;
      return <g key={i} transform={L ? '' : `translate(${base * 2},0) scale(-1,1)`}><Rider x={base} y={yy} s={0.7 + rnd(i + 7) * 0.2} f={f} i={i} c={L ? cL : cR} flag={j % 3 === 0 ? (L ? flagL : flagR) : undefined} /></g>; })}
    <g filter="url(#clashd)">{Array.from({length: 9}).map((_, i) => <ellipse key={'g' + i} cx={300 + i * 165} cy={y + 20} rx={150} ry={26} fill="#BFA486" opacity={0.8} />)}</g>
  </g>; };

// ── қысқы ауыл: қар басқан киіз үйлер
export const WinterAul: React.FC<{children?: React.ReactNode; id?: string; n?: number}> = ({children, id = 'wa', n = 4}) => <g>
  <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A7A98" /><stop offset="1" stopColor="#D0D8E4" /></linearGradient></defs>
  <rect width={1920} height={1080} fill={`url(#${id}s)`} />
  <path d="M 0 580 L 200 470 L 420 540 L 700 430 L 980 540 L 1260 450 L 1560 520 L 1920 440 L 1920 620 L 0 620 Z" fill="#A8B4C8" opacity={0.8} />
  <path d="M 0 600 Q 500 560 960 590 T 1920 580 L 1920 1080 L 0 1080 Z" fill="#EEF2F6" />
  {Array.from({length: n}).map((_, i) => <g key={i}><Yurt13 x={260 + i * 430} y={610 + (i % 2) * 14} s={0.36} felt="#E4DED2" smoke={i % 2 === 0} />
    <path d={`M ${260 + i * 430 - 100} ${610 + (i % 2) * 14 - 120} Q ${260 + i * 430} ${610 + (i % 2) * 14 - 150} ${260 + i * 430 + 100} ${610 + (i % 2) * 14 - 120}`} stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
  {children}
</g>;
export const SnowFall: React.FC<{n?: number}> = ({n = 90}) => { const f = useCurrentFrame();
  return <g>{Array.from({length: n}).map((_, i) => { const x = (rnd(i) * 1920 + Math.sin(f * 0.05 + i) * 20 - f * 0.8) % 1920; const y = (rnd(i + 90) * 1080 + f * (1.5 + rnd(i) * 1.5)) % 1080; return <circle key={i} cx={(x + 1920) % 1920} cy={y} r={2 + rnd(i + 5) * 3} fill="#FFFFFF" opacity={0.85} />; })}</g>; };

// ── заттар
// қылыш (қисық жүзді): сабы қолда, жүзі алға (+x)
export const Qylysh: React.FC<{s?: number; sheath?: boolean; glint?: number}> = ({s = 1, sheath, glint = 0}) => <g transform={`scale(${s})`}>
  <rect x={-30} y={-18} width={50} height={11} rx={4} fill="#3A2414" stroke="#1A0E06" strokeWidth={1.6} />
  <ellipse cx={-32} cy={-12.5} rx={6} ry={7} fill="#C9C2B0" stroke="#4A4436" strokeWidth={1.4} />
  <path d="M 20 -28 L 28 -28 L 28 4 L 20 4 Z" fill="#D4A63A" stroke="#6A4E14" strokeWidth={1.4} />
  {sheath ? <path d="M 28 -19 Q 150 -22 250 -4 L 248 6 Q 150 -10 28 -7 Z" fill="#5A2E1A" stroke="#2A140A" strokeWidth={1.6} />
    : <g><path d="M 28 -19 Q 160 -22 268 4 Q 160 -8 28 -7 Z" fill="#D8DDE2" stroke="#4A5058" strokeWidth={1.6} />
      <path d="M 36 -15 Q 150 -17 240 -2" stroke="#FFFFFF" strokeWidth={1.4} fill="none" opacity={0.6 + glint * 0.4} /></g>}
</g>;
// таяқ (Жолбасшының)
export const Staff: React.FC<{r?: number}> = ({r = 0}) => <g transform={`rotate(${r})`}><path d="M 0 -150 L 0 330" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" /><path d="M -8 -150 Q 0 -168 8 -150" stroke="#4A2E18" strokeWidth={6} fill="none" /></g>;
// кетпен
export const Ketpen: React.FC<{r?: number}> = ({r = 0}) => <g transform={`rotate(${r})`}><path d="M 0 -40 L 0 200" stroke="#7A5A3A" strokeWidth={8} strokeLinecap="round" /><path d="M -34 200 L 34 200 L 30 236 Q 0 248 -30 236 Z" fill="#8A9098" stroke="#3A3E44" strokeWidth={2} /></g>;
// құмыра (саз)
export const Qumyra: React.FC<{s?: number; r?: number; water?: boolean}> = ({s = 1, r = 0, water}) => { const f = useCurrentFrame();
  return <g transform={`rotate(${r}) scale(${s})`}><path d="M -14 0 L -16 14 Q -46 30 -44 70 Q -40 112 0 116 Q 40 112 44 70 Q 46 30 16 14 L 14 0 Z" fill="#B8643A" stroke="#5A2A14" strokeWidth={3} />
    <path d="M -18 -2 L 18 -2" stroke="#5A2A14" strokeWidth={5} strokeLinecap="round" /><path d="M -38 60 Q 0 72 38 60" stroke="#E8C890" strokeWidth={4} fill="none" />
    <path d="M 40 40 Q 64 40 58 70 Q 52 86 40 86" stroke="#5A2A14" strokeWidth={5} fill="none" />
    {water && <path d={`M -10 -4 Q ${-20 + Math.sin(f) * 2} -30 -26 -60`} stroke="#8AD0E8" strokeWidth={6} fill="none" opacity={0.8} />}</g>; };
// кесе
export const Kese: React.FC<{s?: number; r?: number; full?: boolean}> = ({s = 1, r = 0, full = true}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -26 -10 Q -24 14 0 16 Q 24 14 26 -10 Z" fill="#F4F0E6" stroke="#2A6A8A" strokeWidth={3} /><path d="M -22 -2 L 22 -2" stroke="#2A6A8A" strokeWidth={3} />
  {full && <ellipse cx={0} cy={-10} rx={24} ry={4} fill="#7ABCD8" />}</g>;
// нан-тұз (табақта)
export const NanTuz: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={8} rx={70} ry={16} fill="#B8862A" stroke="#5A3E10" strokeWidth={3} />
  <ellipse cx={-10} cy={-4} rx={42} ry={16} fill="#D8A050" stroke="#8A5A24" strokeWidth={3} /><ellipse cx={-10} cy={-8} rx={26} ry={8} fill="#E8BC70" />
  <path d="M 30 -2 Q 32 -18 44 -18 Q 56 -18 58 -2 Z" fill="#F4F0E6" stroke="#5A5650" strokeWidth={2} /><ellipse cx={44} cy={-14} rx={10} ry={3} fill="#FFFFFF" />
</g>;
// бесік (ағаш, оюлы, жоғарғы доғасы)
export const Besik: React.FC<{x: number; y: number; s?: number; rock?: number; children?: React.ReactNode; dagger?: React.ReactNode}> = ({x, y, s = 1, rock = 0, children, dagger}) => { const f = useCurrentFrame(); const a = Math.sin(f * 0.12) * 6 * rock;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={22} fill="rgba(0,0,0,0.2)" />
    <g transform={`rotate(${a},0,-20)`}>
      <path d="M -220 -10 Q 0 50 220 -10 L 210 0 Q 0 64 -210 0 Z" fill="#7A4A22" stroke="#3A2010" strokeWidth={4} />
      <path d="M -200 -140 L -200 -10 L 200 -10 L 200 -140 Q 0 -110 -200 -140 Z" fill="#B8742E" stroke="#4A2A10" strokeWidth={4} />
      {Array.from({length: 4}).map((_, i) => <Oyu key={i} x={-140 + i * 94} y={-70} s={1.1} c="#5A2A10" />)}
      <path d="M -170 -136 Q 0 -110 170 -136 L 170 -120 Q 0 -96 -170 -120 Z" fill="#C8302A" />
      {children}
      <path d="M -200 -140 Q 0 -330 200 -140" stroke="#7A4A22" strokeWidth={14} fill="none" />
      <path d="M -200 -140 Q 0 -310 200 -140" stroke="#B8742E" strokeWidth={6} fill="none" />
      {dagger && <g transform="translate(0,-226)">{dagger}</g>}
    </g>
  </g>; };

// ── алыстағы Сауран сұлбасы (дала көрінісіне): қабырға, мұнаралар, күмбез
export const SauranFar: React.FC<{x: number; y: number; s?: number; snow?: boolean; dusk?: boolean}> = ({x, y, s = 1, snow, dusk}) => { const w = dusk ? '#B88A66' : '#C8A87C', ink = '#7A5A34';
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={0.92}>
    <path d="M -620 0 L -620 -150 L 620 -150 L 620 0 Z" fill={w} stroke={ink} strokeWidth={3} />
    {Array.from({length: 36}).map((_, i) => <path key={i} d={`M ${-614 + i * 34} -150 l 0 -12 q 13 -14 26 0 l 0 12`} fill={w} stroke={ink} strokeWidth={2} />)}
    {[-620, -330, -70, 70, 330, 620].map((bx) => <path key={bx} d={`M ${bx - 46} 0 L ${bx - 40} ${bx === -70 || bx === 70 ? -230 : -190} L ${bx + 40} ${bx === -70 || bx === 70 ? -230 : -190} L ${bx + 46} 0 Z`} fill={w} stroke={ink} strokeWidth={3} />)}
    {[-260, -170].map((mx) => <g key={mx}><path d="M -16 -150 L -11 -420 L 11 -420 L 16 -150 Z" transform={`translate(${mx},0)`} fill="#D8B486" stroke={ink} strokeWidth={2} /><path d={`M ${mx - 11} -420 Q ${mx} -450 ${mx + 11} -420 Z`} fill="#2E8AB0" /></g>)}
    <path d="M 260 -150 Q 256 -290 340 -310 Q 424 -290 420 -150 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={3} />
    {snow && <path d="M -620 -152 L 620 -152" stroke="#F4F6FA" strokeWidth={8} />}
    <path d="M -650 4 L 650 4 L 650 30 L -650 30 Z" fill={snow ? '#C8D8E4' : '#5A8A9A'} opacity={0.8} />
  </g>; };
// ── шиге оралған киіз (киіз басу): roll — домалау фазасы
export const FeltRoll: React.FC<{x: number; y: number; s?: number; roll?: number}> = ({x, y, s = 1, roll = 0}) => { const dx = Math.sin(roll) * 40;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -330 20 L 330 20 L 360 60 L -360 60 Z" fill="#E8DCC0" stroke="#9A8A68" strokeWidth={3} />
    <g transform={`translate(${dx},0)`}><rect x={-260} y={-60} width={520} height={80} rx={40} fill="#C8A870" stroke="#6A5034" strokeWidth={4} />
      {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${-250 + i * 29 + ((roll * 30) % 29)} -58 L ${-250 + i * 29 + ((roll * 30) % 29)} 18`} stroke="#8A6A3A" strokeWidth={2.5} />)}
      {[-180, 0, 180].map((k) => <path key={k} d={`M ${k} -62 L ${k} 22`} stroke="#5A3A1E" strokeWidth={6} />)}</g>
  </g>; };
// ── көшіп бара жатқан әскер (сұлба): dir +1 оңға, −1 солға; v — жылдамдық
export const Troop: React.FC<{x0: number; y: number; n?: number; dir?: 1 | -1; v?: number; s?: number; c?: string; flag?: string; k?: number}> = ({x0, y, n = 8, dir = 1, v = 1, s = 0.8, c = '#2A1E1A', flag, k = 1}) => { const f = useCurrentFrame();
  return <g opacity={k}>{Array.from({length: n}).map((_, i) => { const x = x0 + dir * (f * v) - dir * i * 70 * s; const yy = y + rnd(i + 5) * 30 * s;
    return <g key={i} transform={dir < 0 ? `translate(${x * 2},0) scale(-1,1)` : ''}><Rider x={x} y={yy} s={s * (0.9 + rnd(i) * 0.2)} f={f} i={i} c={c} flag={i % 3 === 0 ? flag : undefined} /></g>; })}</g>; };
export {Vignette};
export {Oyu, Yurt13};
