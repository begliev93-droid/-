// «Қазақ хандығы. 6-бөлім» — жаңа локациялар: қысқы дала, өзек, қатқан Сырдария, қардағы шайқас алаңы,
// арбадағы киіз үйлер, Самарқанд, сарай іші, Сауран базары (толы/бос), ұста көрігі, карта, қолжазба, кино-грейд.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import {darken, lighten} from '../lib/p2/face';
import {Vignette} from '../lib/p2/scenery13';
import {Horse} from '../lib/ayaz/animals';
import {Rider, Poplar, MudHouse} from '../ep18/sets18';
import {Cow} from '../ep14/kosh14';
import {Ride} from '../ep14/common14';
import {Warrior} from './cast19';
const Sabre: React.FC = () => <g><rect x={-30} y={-6} width={44} height={12} rx={4} fill="#3A2414" /><rect x={12} y={-16} width={8} height={32} rx={3} fill="#B88A3A" /><path d="M 20 -5 Q 140 -14 230 -46 Q 150 -2 20 6 Z" fill="#D8DEE8" stroke="#5A6270" strokeWidth={2} /></g>;

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// ══ КИНО-ГРЕЙД: түс реңкі, дән (grain), жарық дағы, кең экран жолақтары
export const Grade: React.FC<{tint?: string; k?: number; grain?: number; bars?: number; leak?: string; id?: string; cold?: boolean}> = ({tint = '#1A2A4A', k = 0.12, grain = 0.07, bars = 0, leak, id = 'gd', cold}) => { const f = useCurrentFrame();
  return <g style={{pointerEvents: 'none'}}>
    <defs><filter id={`${id}gr`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 9} /><feColorMatrix type="saturate" values="0" /></filter>
      {leak && <radialGradient id={`${id}lk`} cx="0.08" cy="0.12" r="0.6"><stop offset="0" stopColor={leak} stopOpacity={0.35} /><stop offset="1" stopColor={leak} stopOpacity={0} /></radialGradient>}</defs>
    <rect width={1920} height={1080} fill={tint} opacity={k} style={{mixBlendMode: cold ? 'color' : 'soft-light'}} />
    {leak && <rect width={1920} height={1080} fill={`url(#${id}lk)`} style={{mixBlendMode: 'screen'}} />}
    {grain > 0 && <rect width={1920} height={1080} filter={`url(#${id}gr)`} opacity={grain} style={{mixBlendMode: 'overlay'}} />}
    {bars > 0 && <><rect x={0} y={0} width={1920} height={bars} fill="#050304" /><rect x={0} y={1080 - bars} width={1920} height={bars} fill="#050304" /></>}
  </g>; };

// ══ ҚЫСҚЫ ДАЛА: бұлтты аспан, қарлы Қаратау, қар толқындары (застругалар), қураған шөп, өзек, қатқан өзен, жер боран
type SnowT = 'day' | 'dusk' | 'storm' | 'night' | 'dawn';
const SNOWSKY: Record<SnowT, [string, string, string]> = {day: ['#7E8CA6', '#B8C4D4', '#DDE3EA'], dusk: ['#3A3E62', '#9A7A90', '#E2B0A0'], storm: ['#5A6274', '#8A94A4', '#B0B8C4'], night: ['#0C1228', '#1E2A4A', '#3A4A6A'], dawn: ['#5A6A8E', '#C8A8B0', '#F2D2B8']};
export const SnowSteppe: React.FC<{t?: SnowT; id?: string; horizon?: number; ravine?: boolean; river?: boolean; drift?: number; snow?: number; hills?: boolean; children?: React.ReactNode; front?: React.ReactNode; grass?: boolean}> = ({t = 'day', id = 'ss', horizon = 600, ravine, river, drift = 0.6, snow = 0, hills = true, children, front, grass = true}) => {
  const f = useCurrentFrame(); const [a, b, c] = SNOWSKY[t]; const night = t === 'night'; const gS = night ? '#8A9AB8' : t === 'dusk' ? '#E8D4D8' : '#F2F5F8'; const gD = night ? '#4A5A7A' : t === 'dusk' ? '#9A8AAA' : '#B8C6D8';
  return <g>
    <defs>
      <linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.7" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
      <linearGradient id={`${id}gd`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={gD} /><stop offset="0.25" stopColor={gS} /><stop offset="1" stopColor={lighten(gD, 0.2)} /></linearGradient>
      <filter id={`${id}b2`}><feGaussianBlur stdDeviation={2} /></filter><filter id={`${id}b6`}><feGaussianBlur stdDeviation={6} /></filter><filter id={`${id}b14`}><feGaussianBlur stdDeviation={14} /></filter>
      <filter id={`${id}cl`} x="-20%" y="-50%" width="140%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={4} seed={5} /><feDisplacementMap in="SourceGraphic" scale={80} /><feGaussianBlur stdDeviation={10} /></filter>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}sk)`} />
    {night && Array.from({length: 70}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 40) * horizon * 0.8} r={0.8 + rnd(i + 9) * 1.6} fill="#FFFFFF" opacity={0.3 + 0.5 * Math.abs(Math.sin(f * 0.04 + i))} />)}
    {/* күңгірт күн / ай бұлт артында */}
    <circle cx={t === 'dusk' ? 1450 : 1380} cy={t === 'dusk' ? horizon - 70 : 190} r={night ? 34 : 60} fill={night ? '#E8ECF4' : t === 'dusk' ? '#F8C8A0' : '#FAF6EC'} opacity={t === 'storm' ? 0.25 : 0.7} filter={`url(#${id}b6)`} />
    {/* бұлт қабаттары */}
    {!night && <g filter={`url(#${id}cl)`} opacity={t === 'storm' ? 0.95 : 0.7}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((rnd(i + 2) * 2200 + f * (0.2 + i * 0.06)) % 2400) - 240} cy={70 + i * 60} rx={520} ry={58} fill={t === 'dusk' ? (i % 2 ? '#8A6A8A' : '#C890A0') : i % 2 ? '#9AA4B4' : '#C8D0DA'} />)}</g>}
    {/* Қаратау: қарлы жоталар */}
    {hills && <g filter={`url(#${id}b2)`} opacity={0.9}>
      <path d={`M 0 ${horizon} L 0 ${horizon - 110} L 180 ${horizon - 170} L 330 ${horizon - 120} L 520 ${horizon - 220} L 700 ${horizon - 140} L 930 ${horizon - 190} L 1120 ${horizon - 110} L 1340 ${horizon - 200} L 1560 ${horizon - 130} L 1760 ${horizon - 180} L 1920 ${horizon - 120} L 1920 ${horizon} Z`} fill={night ? '#2A3656' : darken(b, 0.18)} />
      <path d={`M 520 ${horizon - 220} L 560 ${horizon - 190} L 540 ${horizon - 170} L 600 ${horizon - 175} L 470 ${horizon - 185} Z M 1340 ${horizon - 200} L 1390 ${horizon - 165} L 1300 ${horizon - 168} Z M 930 ${horizon - 190} L 970 ${horizon - 160} L 900 ${horizon - 164} Z M 180 ${horizon - 170} L 215 ${horizon - 145} L 150 ${horizon - 148} Z M 1760 ${horizon - 180} L 1800 ${horizon - 152} L 1730 ${horizon - 155} Z`} fill={night ? '#9AA8C4' : '#F4F6FA'} opacity={0.9} />
    </g>}
    <path d={`M 0 ${horizon - 20} Q 480 ${horizon - 60} 960 ${horizon - 25} T 1920 ${horizon - 40} L 1920 ${horizon + 30} L 0 ${horizon + 30} Z`} fill={gD} opacity={0.6} filter={`url(#${id}b6)`} />
    {/* жер */}
    <rect x={0} y={horizon - 8} width={1920} height={1090 - horizon} fill={`url(#${id}gd)`} />
    {/* қар толқындары */}
    {Array.from({length: 26}).map((_, i) => { const y = horizon + 20 + (i / 26) ** 1.6 * (1080 - horizon); const k = (y - horizon) / (1080 - horizon); const x = rnd(i + 3) * 1920 - 200;
      return <path key={'w' + i} d={`M ${x} ${y} q ${120 + 200 * k} ${-10 - 14 * k} ${300 + 400 * k} ${2}`} stroke={gD} strokeWidth={2 + 5 * k} fill="none" opacity={0.35 + 0.3 * k} strokeLinecap="round" />; })}
    {/* қатқан Сырдария: мұз, жарықтар, қардан шыққан қамыс */}
    {river && <g>
      <path d={`M -20 ${horizon + 110} Q 600 ${horizon + 70} 1100 ${horizon + 120} T 1940 ${horizon + 95} L 1940 ${horizon + 190} Q 1300 ${horizon + 230} 800 ${horizon + 185} T -20 ${horizon + 210} Z`} fill={night ? '#5A6E94' : '#BFD4E4'} stroke="#8AA4BC" strokeWidth={3} />
      <path d={`M -20 ${horizon + 140} Q 600 ${horizon + 110} 1100 ${horizon + 150} T 1940 ${horizon + 130}`} stroke="#E8F2FA" strokeWidth={10} fill="none" opacity={0.6} />
      {Array.from({length: 14}).map((_, i) => { const x = 80 + i * 135 + rnd(i) * 60; const y = horizon + 140 + rnd(i + 4) * 40; return <path key={'cr' + i} d={`M ${x} ${y} l ${18 + rnd(i) * 20} ${-8} l ${14} ${10} m -14 -10 l 6 -14`} stroke="#7A94AC" strokeWidth={1.6} fill="none" opacity={0.8} />; })}
      {Array.from({length: 40}).map((_, i) => { const x = rnd(i + 11) * 1920; const y = horizon + 100 + (i % 2) * 105 + rnd(i) * 12; const h = 30 + rnd(i + 2) * 50; const sw = Math.sin(f * 0.07 + i) * 4;
        return <g key={'rd' + i}><path d={`M ${x} ${y} Q ${x + sw} ${y - h * 0.6} ${x + sw * 2} ${y - h}`} stroke="#A8946A" strokeWidth={2.2} fill="none" /><ellipse cx={x + sw * 2} cy={y - h - 6} rx={3} ry={9} fill="#8A6A44" /></g>; })}
    </g>}
    {/* өзек (жыра): алдыңғы жоспарда қарлы жар, ішінде көлеңке */}
    {ravine && <g>
      <path d={`M -20 ${horizon + 210} Q 400 ${horizon + 170} 760 ${horizon + 260} Q 1100 ${horizon + 330} 1500 ${horizon + 250} Q 1760 ${horizon + 210} 1940 ${horizon + 240} L 1940 ${horizon + 420} Q 1400 ${horizon + 470} 900 ${horizon + 420} Q 400 ${horizon + 380} -20 ${horizon + 430} Z`} fill={night ? '#344262' : '#8C9CB4'} />
      <path d={`M -20 ${horizon + 210} Q 400 ${horizon + 170} 760 ${horizon + 260} Q 1100 ${horizon + 330} 1500 ${horizon + 250} Q 1760 ${horizon + 210} 1940 ${horizon + 240}`} stroke={night ? '#AAB8D0' : '#FFFFFF'} strokeWidth={12} fill="none" />
      {Array.from({length: 18}).map((_, i) => <path key={'rs' + i} d={`M ${i * 110 + 20} ${horizon + 240 + rnd(i) * 40} l ${10 + rnd(i + 1) * 20} ${60 + rnd(i + 2) * 60}`} stroke={night ? '#26304A' : '#6A7A94'} strokeWidth={3} opacity={0.6} />)}
    </g>}
    {/* қураған шөп, шилі, қарға батқан бұталар */}
    {grass && Array.from({length: 46}).map((_, i) => { const x = rnd(i * 3 + 1) * 1920; const y = horizon + 30 + rnd(i * 3 + 2) ** 0.6 * (1060 - horizon); const k = (y - horizon) / (1080 - horizon); const sw = Math.sin(f * 0.09 + i) * 3 * k;
      return <g key={'g' + i} opacity={0.85}>{[-1, 0, 1, 2].map((j) => <path key={j} d={`M ${x + j * 4 * k} ${y} q ${j * 3 * k + sw} ${-16 * k - 4} ${j * 7 * k + sw * 2} ${-(30 + rnd(i + j) * 26) * k - 6}`} stroke="#9A8058" strokeWidth={1.2 + 1.6 * k} fill="none" />)}
        <ellipse cx={x} cy={y + 1} rx={14 * k + 4} ry={3 * k + 1} fill="#FFFFFF" opacity={0.9} /></g>; })}
    {children}
    {/* жер боран: жерге жабысқан қар ағыны */}
    {drift > 0 && <g filter={`url(#${id}b6)`} opacity={drift}>{Array.from({length: 22}).map((_, i) => { const y = horizon + 60 + rnd(i + 30) * (1040 - horizon); const k = (y - horizon) / (1080 - horizon); const x = ((rnd(i) * 2400 - f * (6 + 10 * k)) % 2400 + 2400) % 2400 - 240;
      return <path key={'d' + i} d={`M ${x} ${y} q 120 ${-12 * k - 4} 300 ${-4} t 260 6`} stroke="#FFFFFF" strokeWidth={6 + 14 * k} fill="none" opacity={0.55} strokeLinecap="round" />; })}</g>}
    {snow > 0 && Array.from({length: Math.round(110 * snow)}).map((_, i) => { const sp = 1 + rnd(i) * 2.2; const x = ((rnd(i) * 2200 - f * (2.5 + sp) + Math.sin(f * 0.05 + i) * 18) % 2200 + 2200) % 2200 - 140; const y = (rnd(i + 90) * 1080 + f * (2 + sp)) % 1080; const r = 1.5 + rnd(i + 5) * 3.5;
      return <circle key={'sn' + i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.55 + 0.4 * rnd(i + 3)} filter={r > 4 ? `url(#${id}b2)` : undefined} />; })}
    {front}
    {night && <rect width={1920} height={1080} fill="#06102A" opacity={0.3} />}
    <Vignette id={id} k={night ? 1.5 : 1.0} />
  </g>; };

// ══ қар бұрқағы (тұяқтан шыққан қар шаңы)
export const SnowPuff: React.FC<{x: number; y: number; w?: number; k?: number; id?: string}> = ({x, y, w = 260, k = 1, id = 'sp'}) => { const f = useCurrentFrame();
  return <g opacity={k}><defs><filter id={id} x="-50%" y="-80%" width="200%" height="260%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={3} /><feDisplacementMap in="SourceGraphic" scale={40} /><feGaussianBlur stdDeviation={9} /></filter></defs>
    <g filter={`url(#${id})`}>{Array.from({length: 7}).map((_, i) => { const p = ((f * 0.02 + i / 7) % 1); return <ellipse key={i} cx={x - p * w * 0.8 + (i - 3) * 20} cy={y - p * 70} rx={w * (0.25 + p * 0.35)} ry={34 + p * 30} fill="#F6F8FC" opacity={0.85 * (1 - p)} />; })}</g></g>; };

// ══ ҚАРДАҒЫ ШАЙҚАС АЛАҢЫ: алыстағы сұлбалар (қар шаңы), орта жоспар — нақты аттылар, жебелер, тулар
export const SnowBattle: React.FC<{meet?: number; horizon?: number; nFar?: number; mid?: boolean; arrows?: number; cL?: string; cR?: string; flagL?: string; flagR?: string; id?: string; win?: number}> = ({meet = 0.5, horizon = 600, nFar = 26, mid = true, arrows = 1, cL = '#2A221E', cR = '#3A2420', flagL = '#2A6A4A', flagR = '#6A1E2A', id = 'sb', win = 0}) => { const f = useCurrentFrame(); const adv = ease(meet);
  const yF = horizon + 40;
  return <g>
    <defs><filter id={`${id}pw`} x="-30%" y="-80%" width="160%" height="260%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={13} /><feDisplacementMap in="SourceGraphic" scale={60} /><feGaussianBlur stdDeviation={12} /></filter></defs>
    {/* қар шаңы түйіскен жерде */}
    <g filter={`url(#${id}pw)`} opacity={0.25 + adv * 0.35}>{Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={360 + i * 130 + Math.sin(f * 0.03 + i) * 20} cy={yF + 10 - (i % 3) * 14} rx={170} ry={40} fill="#F4F6FA" />)}</g>
    {/* алыс сап: екі жақтан шабады */}
    {Array.from({length: nFar}).map((_, i) => { const L = i % 2 === 0; const j = Math.floor(i / 2); const base = L ? 80 + j * 38 + adv * 520 - win * f * 0.4 : 1840 - j * 38 - adv * 520 + win * f * 1.6; const yy = yF + rnd(i + 3) * 40 + (j % 3) * 10;
      return <g key={i} transform={L ? '' : `translate(${base * 2},0) scale(-1,1)`}><Rider x={base} y={yy} s={0.5 + rnd(i + 7) * 0.15} f={f} i={i} c={L ? cL : cR} flag={j % 4 === 0 ? (L ? flagL : flagR) : undefined} /></g>; })}
    {/* жебелер легені */}
    {arrows > 0 && Array.from({length: Math.round(16 * arrows)}).map((_, i) => { const p = ((f * 0.025 + rnd(i) ) % 1); const x0 = 300 + rnd(i + 2) * 300, x1 = 1200 + rnd(i + 4) * 400; const x = x0 + (x1 - x0) * p; const y = yF - 40 - Math.sin(p * Math.PI) * (220 + rnd(i) * 80); const ang = Math.atan2(-Math.cos(p * Math.PI) * (220 + rnd(i) * 80) * Math.PI, x1 - x0) * 57.3;
      return <g key={'ar' + i} transform={`translate(${x},${y}) rotate(${ang})`} opacity={0.75}><path d="M -26 0 L 24 0" stroke="#2A1E14" strokeWidth={2} /><path d="M 24 0 l -7 -3 l 0 6 Z" fill="#2A1E14" /><path d="M -26 0 l -6 -4 M -26 0 l -6 4" stroke="#6A5A44" strokeWidth={1.6} /></g>; })}
    {/* орта жоспар: нақты аттылар (қуыршақтар) қарда шабады, артында қар бұрқағы */}
    {mid && [0, 1, 2, 3, 4].map((i) => { const L = i < 3; const x = L ? 160 + i * 250 + adv * 280 : 1800 - (i - 3) * 270 - adv * 280; const y = 930 + (i % 2) * 60; const s = 0.42 + (i % 2) * 0.06;
      return <g key={'m' + i}><SnowPuff x={x - (L ? 90 : -90)} y={y - 10} w={240} k={0.85} id={`${id}p${i}`} />
        <Ride who={(p) => <Warrior i={i + (L ? 0 : 7)} winter {...p} />} x={x} y={y} s={s} facing={L ? 1 : -1} walk={3.4} name={`${id}h${i}`}
          horse={{coat: ['#4A2E1E', '#8A6A44', '#2A1E18', '#6A4428', '#B8A080'][i], head: -10, tailSwish: 1, phase: i * 7}}
          p={{emo: L ? 'determined' : 'angry', lean: 14, item: i % 2 === 0 ? <g transform="rotate(-30)"><path d="M -40 0 L 260 0" stroke="#5A3A1E" strokeWidth={7} /><path d="M 260 -9 L 300 0 L 260 9 Z" fill="#B8C0C8" /></g> : <g transform="rotate(-55)"><Sabre /></g>,
            A: {sh: i % 2 === 0 ? 70 : 150, el: 20, hand: 'hold'}}} />
        {i === 0 && <g transform={`translate(${x - 60},${y - 360 * s})`}><Banner x={0} y={0} h={420 * s * 2} c={flagL} s={0.5} /></g>}</g>; })}
  </g>; };

// ══ АРБАДАҒЫ КИІЗ ҮЙ (Рузбихан сипаттаған): екі доңғалақты арба, үстінде күмбез киіз үй, өгіз/түйе сүйрейді
export const ArbaUi: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; roll?: number; felt?: string; band?: string; puller?: 'ox' | 'camel' | 'none'; smoke?: boolean; walk?: number; i?: number}> = ({x, y, s = 1, facing = 1, roll = 0, felt = '#E8DCC0', band = '#8A2A1E', puller = 'ox', smoke, walk = 0, i = 0}) => { const f = useCurrentFrame(); const ink = '#2A1E14';
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    {puller === 'ox' && <><g transform="translate(300,0)"><Cow x={0} y={0} s={0.62} walk={walk} c={['#5A3A2A', '#8A6A44', '#3A2A22'][i % 3]} ph={i} /></g><g transform="translate(250,-8)"><Cow x={0} y={0} s={0.58} walk={walk} c={['#7A5A3A', '#4A3226', '#9A7A52'][i % 3]} ph={i + 1.3} /></g>
      <path d="M 200 -150 L 380 -170" stroke="#6A4A2A" strokeWidth={12} strokeLinecap="round" /><path d="M 330 -175 L 400 -175" stroke="#4A2E18" strokeWidth={10} /></>}
    {puller === 'camel' && <path d="M 200 -150 L 330 -190" stroke="#6A4A2A" strokeWidth={10} strokeLinecap="round" />}
    {/* тұғыр */}
    <rect x={-230} y={-200} width={440} height={38} rx={6} fill="#8A6A44" stroke={ink} strokeWidth={4} />
    {Array.from({length: 8}).map((_, k) => <path key={k} d={`M ${-220 + k * 58} -200 L ${-220 + k * 58} -162`} stroke="#5A4028" strokeWidth={3} />)}
    {/* күмбез киіз үй: қабырғасыз, кереге тұғырда */}
    <path d="M -200 -200 L -200 -280 Q -190 -430 0 -450 Q 190 -430 200 -280 L 200 -200 Z" fill={felt} stroke={darken(felt, 0.45)} strokeWidth={5} />
    <path d="M -200 -280 Q 0 -300 200 -280" stroke={band} strokeWidth={16} fill="none" />
    {[-140, -70, 0, 70, 140].map((k) => <path key={k} d={`M ${k} -292 Q ${k * 0.7} -390 ${k * 0.2} -440`} stroke={darken(felt, 0.2)} strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d="M 60 -200 L 60 -300 L 140 -300 L 140 -200 Z" fill="#6A2A1E" stroke={ink} strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M ${70 + k * 25} -290 l 10 10 l 10 -10`} stroke="#E8C070" strokeWidth={2} fill="none" />)}
    <ellipse cx={0} cy={-448} rx={40} ry={10} fill={darken(felt, 0.3)} />
    {smoke && Array.from({length: 5}).map((_, k) => { const p = ((f * 0.012 + k / 5) % 1); return <circle key={k} cx={Math.sin(p * 6 + k) * 20 - p * 60} cy={-460 - p * 200} r={14 + p * 36} fill="#C8CCD4" opacity={0.45 * (1 - p)} />; })}
    {/* доңғалақтар: биік, шабақты */}
    {[-110, 110].map((wx) => <g key={wx} transform={`translate(${wx},-90) rotate(${roll})`}><circle r={88} fill="none" stroke="#4A2E18" strokeWidth={14} />
      {[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M -84 0 L 84 0" transform={`rotate(${a})`} stroke="#6A4A2A" strokeWidth={6} />)}<circle r={16} fill="#3A2414" /><circle r={88} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeDasharray="20 30" /></g>)}
    {/* қар жамылғысы */}
    <path d="M -170 -420 Q 0 -462 170 -420 Q 100 -440 0 -446 Q -100 -440 -170 -420 Z" fill="#FFFFFF" opacity={0.9} />
  </g>; };

// ══ САМАРҚАНД: қамал, көк күмбездер, мұнаралар
export const Samarkand: React.FC<{t?: 'day' | 'dusk'; id?: string; children?: React.ReactNode; near?: boolean}> = ({t = 'day', id = 'sm', children, near}) => { const f = useCurrentFrame(); const ink = '#4A3420'; const sk = t === 'dusk' ? ['#3A3A6A', '#D88A6A', '#F8D0A0'] : ['#4A8AC8', '#9AC8E8', '#E8EEDC'];
  const Dome: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#2E8AB0'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={60} fill="#C8A274" stroke={ink} strokeWidth={3} /><rect x={-80} y={-40} width={160} height={12} fill="#1E6A8A" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-70 + i * 20} -40 l 7 -6 l 7 6`} fill="#F0E2B8" />)}
    <path d="M -74 -40 Q -86 -170 0 -200 Q 86 -170 74 -40 Z" fill={c} stroke="#0E3A50" strokeWidth={3} />
    {Array.from({length: 9}).map((_, i) => { const k = -64 + i * 16; return <path key={i} d={`M ${k} -42 Q ${k * 0.7} -150 0 -198`} stroke="#14607E" strokeWidth={2.5} fill="none" />; })}
    <path d="M -52 -80 Q -40 -160 -8 -184" stroke="#B8F0FA" strokeWidth={7} fill="none" opacity={0.45} /><path d="M 0 -200 L 0 -226" stroke="#C8A04A" strokeWidth={4} /><circle cx={0} cy={-230} r={5} fill="#C8A04A" /></g>;
  const Minaret: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => <g><path d={`M ${x - 22} ${y} L ${x - 15} ${y - h} L ${x + 15} ${y - h} L ${x + 22} ${y} Z`} fill="#C8A274" stroke={ink} strokeWidth={3} />
    {Array.from({length: Math.floor(h / 40)}).map((_, i) => <rect key={i} x={x - 20 + i * 0.25} y={y - 30 - i * 40} width={40 - i * 0.5} height={8} fill={i % 2 ? '#2E8AB0' : '#E8D8B0'} opacity={0.9} />)}
    <path d={`M ${x - 24} ${y - h} L ${x + 24} ${y - h} L ${x + 20} ${y - h - 16} L ${x - 20} ${y - h - 16} Z`} fill="#8A6A44" stroke={ink} strokeWidth={2} /><path d={`M ${x - 12} ${y - h - 16} Q ${x} ${y - h - 46} ${x + 12} ${y - h - 16} Z`} fill="#2E8AB0" stroke={ink} strokeWidth={2} /></g>;
  const Portal: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-180} y={-420} width={360} height={420} fill="#CBA676" stroke={ink} strokeWidth={4} />
    <rect x={-180} y={-420} width={360} height={36} fill="#1E6A8A" />{Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-172 + i * 26} -402 l 9 -9 l 9 9 l -9 9 Z`} fill="#F0E2B8" />)}
    <path d="M -120 0 L -120 -260 Q 0 -380 120 -260 L 120 0 Z" fill="#2E8AB0" stroke={ink} strokeWidth={4} />
    <path d="M -96 0 L -96 -250 Q 0 -350 96 -250 L 96 0 Z" fill="#1A2A34" />
    {Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${-90 + i * 45} -250 Q ${-70 + i * 35} -300 0 -330`} stroke="#3A6A8A" strokeWidth={4} fill="none" />)}
    {[-150, 150].map((k) => <g key={k}>{Array.from({length: 6}).map((_, i) => <rect key={i} x={k - 14} y={-360 + i * 56} width={28} height={40} fill={i % 2 ? '#2E8AB0' : '#E8D8B0'} stroke={ink} strokeWidth={1.5} />)}</g>)}
    <path d="M -50 0 L -50 -120 Q 0 -160 50 -120 L 50 0 Z" fill="#5A3A1E" stroke="#2A1A0C" strokeWidth={3} /></g>;
  const hz = near ? 860 : 760;
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sk[0]} /><stop offset="0.7" stopColor={sk[1]} /><stop offset="1" stopColor={sk[2]} /></linearGradient><filter id={`${id}b`}><feGaussianBlur stdDeviation={3} /></filter></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    {/* Зарафшан тауы */}
    <path d={`M 0 ${hz - 140} L 260 ${hz - 260} L 520 ${hz - 180} L 820 ${hz - 300} L 1100 ${hz - 200} L 1420 ${hz - 290} L 1700 ${hz - 190} L 1920 ${hz - 240} L 1920 ${hz} L 0 ${hz} Z`} fill={t === 'dusk' ? '#6A5A7A' : '#9AA8C0'} opacity={0.7} filter={`url(#${id}b)`} />
    {/* күмбездер мен мұнаралар */}
    <g transform={`translate(0,${hz - 760})`}>
      <Dome x={480} y={520} s={1.1} /><Dome x={1420} y={500} s={1.35} c="#2A7AA8" /><Dome x={980} y={460} s={1.7} c="#2E8AB0" /><Dome x={1720} y={560} s={0.8} c="#3A9AB8" /><Dome x={200} y={560} s={0.75} c="#3A9AB8" />
      <Minaret x={700} y={600} h={360} /><Minaret x={1240} y={600} h={420} /><Minaret x={1600} y={610} h={300} />
      <Portal x={980} y={720} s={0.9} />
      {[120, 380, 820, 1150, 1820].map((x, i) => <Poplar key={x} x={x} y={720} s={0.9 + (i % 2) * 0.2} />)}
    </g>
    {/* қала қабырғасы мен мұнаралары */}
    <g transform={`translate(0,${hz})`}>
      <path d="M -20 0 L -20 -150 L 1940 -150 L 1940 0 Z" fill="#B89466" stroke="#6A4A2A" strokeWidth={3} />
      {Array.from({length: 46}).map((_, i) => <path key={i} d={`M ${-14 + i * 43} -150 l 0 -20 l 30 0 l 0 20`} fill="#B89466" stroke="#6A4A2A" strokeWidth={2} />)}
      {[160, 620, 1300, 1760].map((x) => <g key={x}><path d={`M ${x - 70} 0 L ${x - 60} -220 L ${x + 60} -220 L ${x + 70} 0 Z`} fill="#A8845A" stroke="#5A3A1E" strokeWidth={3} />{Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${x - 64 + i * 28} -220 l 0 -18 l 18 0 l 0 18`} fill="#A8845A" stroke="#5A3A1E" strokeWidth={2} />)}
        <rect x={x - 10} y={-170} width={20} height={34} rx={10} fill="#2A1A0E" /></g>)}
      {Array.from({length: 18}).map((_, i) => <path key={'c' + i} d={`M ${rnd(i) * 1920} ${-140 + rnd(i + 1) * 120} l ${20 + rnd(i) * 30} ${4}`} stroke="#8A6A44" strokeWidth={2} opacity={0.5} />)}
      <rect x={-20} y={0} width={1960} height={400} fill={t === 'dusk' ? '#8A6A4A' : '#C8AA7A'} />
    </g>
    {children}
    <Vignette id={id} k={0.9} />
  </g>; };

// ══ САРАЙ ІШІ: көк плиталы айван, кілем, тақ-сөре, мыс шамдар, терезеден түскен сәуле
export const Palace: React.FC<{id?: string; children?: React.ReactNode; throne?: boolean; dark?: number; rays?: boolean}> = ({id = 'pl', children, throne = true, dark = 0, rays = true}) => { const f = useCurrentFrame(); const ink = '#3A2414';
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4430" /><stop offset="1" stopColor="#C8A274" /></linearGradient>
      <pattern id={`${id}t`} width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill="#1E6A8A" /><path d="M 30 4 L 56 30 L 30 56 L 4 30 Z" fill="#2E8AB0" stroke="#E8D8B0" strokeWidth={2} /><circle cx={30} cy={30} r={7} fill="#F0E2B8" /></pattern>
      <pattern id={`${id}k`} width={80} height={80} patternUnits="userSpaceOnUse"><rect width={80} height={80} fill="#8A1E1E" /><path d="M 40 6 L 74 40 L 40 74 L 6 40 Z" fill="none" stroke="#E8C070" strokeWidth={3} /><path d="M 40 22 L 58 40 L 40 58 L 22 40 Z" fill="#2A3A6A" /></pattern>
      <linearGradient id={`${id}r`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF4D0" stopOpacity={0} /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}w)`} />
    {/* үш арка */}
    {[-560, 0, 560].map((dx) => <g key={dx} transform={`translate(${960 + dx},700)`}>
      <path d="M -230 0 L -230 -420 Q 0 -640 230 -420 L 230 0 Z" fill={`url(#${id}t)`} stroke={ink} strokeWidth={5} />
      <path d="M -190 0 L -190 -400 Q 0 -580 190 -400 L 190 0 Z" fill={dx === 0 ? '#2A1E16' : '#3A2A1E'} />
      {dx !== 0 && <><path d="M -120 -260 L -120 -420 Q 0 -500 120 -420 L 120 -260 Z" fill="#E8DCB8" opacity={0.85} />{Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${-120 + i * 60} -260 L ${-120 + i * 60} -440`} stroke="#6A4A2A" strokeWidth={4} />)}</>}
    </g>)}
    <rect x={0} y={700} width={1920} height={380} fill="#7A5A3A" />
    <path d="M 160 1080 L 420 760 L 1500 760 L 1760 1080 Z" fill={`url(#${id}k)`} stroke="#4A2A14" strokeWidth={4} />
    {throne && <g transform="translate(960,770)"><rect x={-260} y={-60} width={520} height={60} fill="#6A4A2A" stroke={ink} strokeWidth={4} /><rect x={-240} y={-90} width={480} height={34} rx={10} fill="#B82A2A" stroke={ink} strokeWidth={3} />
      <path d="M -200 -90 Q -200 -260 0 -280 Q 200 -260 200 -90" fill="#C8962A" stroke={ink} strokeWidth={4} /><path d="M -170 -90 Q -170 -230 0 -248 Q 170 -230 170 -90" fill="#8A1E1E" />
      {Array.from({length: 9}).map((_, i) => <circle key={i} cx={-160 + i * 40} cy={-30} r={6} fill="#E8C070" />)}</g>}
    {/* мыс шамдар */}
    {[420, 1500].map((x) => <g key={x}><path d={`M ${x} 0 L ${x} 220`} stroke="#4A3420" strokeWidth={3} /><path d={`M ${x - 40} 220 Q ${x} 290 ${x + 40} 220 Z`} fill="#B8863A" stroke={ink} strokeWidth={2} />
      <circle cx={x} cy={236} r={60} fill="#FFD890" opacity={0.18 + 0.05 * Math.sin(f * 0.2 + x)} /></g>)}
    {rays && [0, 1].map((i) => <path key={i} d={`M ${300 + i * 1200} 240 L ${420 + i * 1200} 240 L ${720 + i * 1000} 1080 L ${460 + i * 1000} 1080 Z`} fill={`url(#${id}r)`} style={{mixBlendMode: 'screen'}} opacity={0.7 + 0.1 * Math.sin(f * 0.03)} />)}
    {children}
    {dark > 0 && <rect width={1920} height={1080} fill="#0A0604" opacity={dark} />}
    <Vignette id={id} k={1.2} />
  </g>; };

// ══ ҚОЛЖАЗБА: ашық кітап, жолдар, миниатюра; қалам мен сия
export const Manuscript: React.FC<{x: number; y: number; s?: number; mini?: 'arba' | 'battle' | 'none'; write?: number; r?: number}> = ({x, y, s = 1, mini = 'arba', write = 1, r = 0}) => { const ink = '#3A2414';
  const lines = (x0: number, n: number, k: number) => Array.from({length: n}).map((_, i) => { const w = 150 - (i === n - 1 ? 60 : 0); return <path key={i} d={`M ${x0} ${-140 + i * 22} l ${w * clamp(k * n - i, 0, 1)} 0`} stroke="#3A2A1E" strokeWidth={3} strokeDasharray="12 4 6 4" />; });
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M -220 -180 Q -110 -200 0 -176 Q 110 -200 220 -180 L 220 60 Q 110 40 0 64 Q -110 40 -220 60 Z" fill="#6A3A1E" stroke={ink} strokeWidth={4} />
    <path d="M -206 -170 Q -100 -186 0 -166 L 0 56 Q -100 34 -206 50 Z" fill="#F0E2C0" stroke="#A8865A" strokeWidth={2} />
    <path d="M 206 -170 Q 100 -186 0 -166 L 0 56 Q 100 34 206 50 Z" fill="#EEDDB8" stroke="#A8865A" strokeWidth={2} />
    <path d="M 0 -166 L 0 56" stroke="#8A6A44" strokeWidth={3} />
    {lines(-186, 4, write)}
    {mini !== 'none' && <g transform="translate(-100,20)"><rect x={-80} y={-60} width={160} height={70} fill="#E8D4A0" stroke="#B8863A" strokeWidth={3} />
      {mini === 'arba' ? <><path d="M -50 -10 Q -46 -48 -20 -50 Q 6 -48 10 -10 Z" fill="#F4ECD8" stroke={ink} strokeWidth={1.5} /><circle cx={-40} cy={-2} r={10} fill="none" stroke={ink} strokeWidth={2} /><circle cx={0} cy={-2} r={10} fill="none" stroke={ink} strokeWidth={2} /><path d="M 20 -14 q 16 -10 30 0 l 0 12 m -26 -12 l 0 12" stroke="#5A3A1E" strokeWidth={4} fill="none" /></>
        : <>{[-50, -10, 30].map((k) => <path key={k} d={`M ${k} -6 l 10 -20 l 20 0 l 6 -8 l 4 4 l -6 10 l -4 14`} stroke={ink} strokeWidth={2} fill="#8A6A44" />)}</>}</g>}
    {lines(24, 8, write)}
  </g>; };
export const Qalam: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => <g transform={`rotate(${r}) scale(${s})`}><path d="M -4 -6 L 70 -2 L 76 0 L 70 2 L -4 6 Z" fill="#C8A26A" stroke="#5A3A1E" strokeWidth={1.5} /><path d="M 70 -2 L 82 0 L 70 2 Z" fill="#1A120C" /></g>;
export const Inkpot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M -20 0 Q -26 -30 -12 -36 L 12 -36 Q 26 -30 20 0 Z" fill="#2A3A5A" stroke="#0E1424" strokeWidth={2} /><rect x={-10} y={-44} width={20} height={10} fill="#1A2030" /></g>;

// ══ САУРАН БАЗАРЫ: саманнан дүкендер, шатыр-күнқағар; тауар (мата, мыс, қауын) → бос (empty 0..1), жабық қақпақтар
export const SauranBazaar: React.FC<{empty?: number; id?: string; children?: React.ReactNode; snow?: boolean; forge?: number}> = ({empty = 0, id = 'bz', children, snow, forge}) => { const f = useCurrentFrame(); const ink = '#4A3420'; const full = 1 - empty;
  const Stall: React.FC<{x: number; w: number; awn: string; goods: 'cloth' | 'copper' | 'melon' | 'spice'; i: number}> = ({x, w, awn, goods, i}) => <g transform={`translate(${x},760)`}>
    <rect x={-w / 2} y={-300} width={w} height={300} fill="#C8A274" stroke={ink} strokeWidth={4} />{Array.from({length: 7}).map((_, k) => <path key={k} d={`M ${-w / 2} ${-20 - k * 40} L ${w / 2} ${-20 - k * 40}`} stroke="#A8845A" strokeWidth={1.5} opacity={0.5} />)}
    <rect x={-w / 2 + 24} y={-250} width={w - 48} height={200} fill="#2A1E14" />
    {/* жабық тақтай қақпақтар (empty) */}
    <g opacity={ease(empty * 1.4 - 0.2)}>{Array.from({length: Math.floor((w - 48) / 30)}).map((_, k) => <rect key={k} x={-w / 2 + 24 + k * 30} y={-250} width={28} height={200} fill="#7A5A38" stroke="#4A3420" strokeWidth={2} />)}<rect x={-20} y={-160} width={40} height={14} fill="#3A2A1A" /></g>
    <g opacity={full}>{goods === 'cloth' && ['#B82A2A', '#2A6A8A', '#D9AE4A', '#4A6A3A', '#8A3A6A'].map((c, k) => <rect key={k} x={-w / 2 + 34 + k * ((w - 68) / 5)} y={-240} width={(w - 68) / 5 - 6} height={150} rx={6} fill={c} stroke={ink} strokeWidth={2} />)}
      {goods === 'copper' && Array.from({length: 5}).map((_, k) => <g key={k} transform={`translate(${-w / 2 + 60 + k * ((w - 100) / 4)},${-80 - (k % 2) * 60})`}><path d="M -28 0 Q -34 -40 0 -46 Q 34 -40 28 0 Z" fill="#C0743A" stroke="#6A3A1A" strokeWidth={2} /><path d="M -10 -44 Q 0 -60 10 -44" stroke="#8A4A1E" strokeWidth={4} fill="none" /><path d="M -16 -30 Q -8 -38 2 -40" stroke="#F8C890" strokeWidth={3} fill="none" /></g>)}
      {goods === 'melon' && Array.from({length: 7}).map((_, k) => <ellipse key={k} cx={-w / 2 + 50 + k * ((w - 90) / 6)} cy={-70 - (k % 2) * 30} rx={30} ry={22} fill={k % 2 ? '#D8B84A' : '#A8B84A'} stroke="#6A6A2A" strokeWidth={2} />)}
      {goods === 'spice' && Array.from({length: 5}).map((_, k) => <g key={k} transform={`translate(${-w / 2 + 56 + k * ((w - 100) / 4)},-60)`}><path d="M -26 0 L -22 -36 L 22 -36 L 26 0 Z" fill="#8A6A44" stroke={ink} strokeWidth={2} /><ellipse cx={0} cy={-38} rx={22} ry={12} fill={['#D84A1E', '#E8B030', '#8A4A1E', '#C8A040', '#5A6A2A'][k]} /></g>)}</g>
    {/* күнқағар */}
    <path d={`M ${-w / 2 - 20} -300 L ${w / 2 + 20} -300 L ${w / 2 + 50} ${-220 + (empty > 0.5 ? 20 : 0)} L ${-w / 2 - 50} ${-220 + (empty > 0.5 ? 20 : 0)} Z`} fill={awn} stroke={ink} strokeWidth={3} opacity={0.4 + full * 0.6} />
    {Array.from({length: 6}).map((_, k) => <path key={k} d={`M ${-w / 2 - 30 + k * (w + 60) / 5} -300 L ${-w / 2 - 50 + k * (w + 100) / 5} -220`} stroke={darken(awn, 0.3)} strokeWidth={4} opacity={full} />)}
    {[-w / 2 - 40, w / 2 + 40].map((px) => <path key={px} d={`M ${px} -224 L ${px} 0`} stroke="#5A3A1E" strokeWidth={8} />)}
    {snow && <path d={`M ${-w / 2 - 20} -302 L ${w / 2 + 20} -302`} stroke="#F4F6FA" strokeWidth={10} />}
  </g>;
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={snow ? '#8A98B0' : '#7AAAD0'} /><stop offset="1" stopColor={snow ? '#D8DEE6' : '#F0E2C0'} /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <g transform="translate(0,-30)"><MudHouse x={140} y={520} s={0.9} w={260} h={190} win /><MudHouse x={1780} y={520} s={0.9} w={260} h={200} door snow={snow} /></g>
    <Poplar x={980} y={470} s={0.9} snow={snow} />
    <Stall x={300} w={420} awn="#B84A2A" goods="cloth" i={0} /><Stall x={980} w={460} awn="#2A6A8A" goods="copper" i={1} /><Stall x={1640} w={420} awn="#8A7A2A" goods="melon" i={2} />
    <rect x={0} y={760} width={1920} height={320} fill={snow ? '#E6EAF0' : '#C8AA7A'} />
    {Array.from({length: 30}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1920} cy={790 + rnd(i + 2) * 270} rx={14 + rnd(i) * 14} ry={5} fill={snow ? '#C8D0DC' : '#A8885A'} opacity={0.6} />)}
    {/* ұста көрігі (алдыңғы жоспар, сол жақта): жанып тұр / сөнген */}
    {forge !== undefined && <g transform="translate(260,1010)"><path d="M -120 0 L -100 -120 L 100 -120 L 120 0 Z" fill="#6A4A2A" stroke={ink} strokeWidth={4} /><ellipse cx={0} cy={-120} rx={100} ry={22} fill="#2A1A10" />
      {forge > 0 && <><ellipse cx={0} cy={-124} rx={80 * forge} ry={16 * forge} fill="#FF8A2A" opacity={0.7 + 0.2 * Math.sin(f * 0.4)} /><circle cx={0} cy={-150} r={120 * forge} fill="#FFB060" opacity={0.15} /></>}
      {forge === 0 && <>{[0, 1, 2].map((k) => { const p = ((f * 0.01 + k / 3) % 1); return <circle key={k} cx={-10 + k * 10 + p * 20} cy={-130 - p * 120} r={8 + p * 20} fill="#8A8A8A" opacity={0.25 * (1 - p)} />; })}</>}
      <g transform="translate(220,-30)"><path d="M -60 0 L 60 0 L 40 -40 L 70 -60 L -70 -60 L -40 -40 Z" fill="#4A4A50" stroke="#1A1A1E" strokeWidth={3} /><rect x={-20} y={0} width={40} height={30} fill="#3A2A1E" /></g></g>}
    {children}
    <Vignette id={id} k={1} />
  </g>; };

// ══ КАРТА: Орта Азия — Дешті Қыпшақ, Сырдария, Мәуереннахр, Хорасан
const P19: Record<string, [number, number, string]> = {sygnak: [930, 300, 'Сығанақ'], sauran: [1010, 360, 'Сауран'], turk: [1070, 400, 'Түркістан'], otyrar: [1130, 440, 'Отырар'], tashkent: [1290, 520, 'Ташкент'],
  samar: [1130, 690, 'Самарқанд'], bukhara: [900, 700, 'Бұхара'], merv: [700, 900, 'Мерв'], herat: [880, 1000, 'Һерат']};
export const Map19: React.FC<{pins?: string[]; hi?: ('dk' | 'mav' | 'hor' | 'syr')[]; arrows?: [number, number, number, number, string][]; zoom?: [number, number, number]; ban?: number; skull?: boolean}> = ({pins = [], hi = [], arrows = [], zoom = [960, 540, 1], ban = 0}) => { const f = useCurrentFrame(); const [zx, zy, zs] = zoom; const ink = '#4A3018';
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.15);
  return <g>
    <rect width={1920} height={1080} fill="#2A1C10" />
    <g transform={`translate(960,540) scale(${zs}) translate(${-zx},${-zy})`}>
      <defs><filter id="m19p"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={4} seed={8} /><feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.74  0 0 0 0 0.52  0 0 0 0.35 0" /><feComposite in2="SourceGraphic" operator="in" /></filter></defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#E8D6AE" />
      <rect x={-200} y={-200} width={2320} height={1480} fill="#E8D6AE" filter="url(#m19p)" />
      {/* Каспий, Арал, Балқаш */}
      <path d="M 40 180 Q 120 120 180 260 Q 230 420 160 600 Q 120 760 60 820 Q -20 600 20 400 Z" fill="#9EC0C8" stroke={ink} strokeWidth={3} />
      <path d="M 560 220 Q 640 170 700 240 Q 720 320 640 350 Q 560 340 545 280 Z" fill="#9EC0C8" stroke={ink} strokeWidth={3} />
      <path d="M 1500 160 Q 1640 120 1760 180 Q 1700 210 1580 200 Z" fill="#9EC0C8" stroke={ink} strokeWidth={3} />
      {/* өзендер */}
      <path d="M 680 330 Q 820 300 930 300 Q 1050 360 1130 440 Q 1220 500 1290 520 Q 1380 560 1480 600" stroke={hi.includes('syr') ? '#1E6A9A' : '#5A8AAA'} strokeWidth={hi.includes('syr') ? 12 : 7} fill="none" />
      <path d="M 640 350 Q 700 480 760 600 Q 860 760 1000 820 Q 1200 880 1400 860" stroke="#5A8AAA" strokeWidth={7} fill="none" />
      <path d="M 900 700 Q 1020 700 1130 690 Q 1260 680 1380 700" stroke="#5A8AAA" strokeWidth={4} fill="none" />
      {/* Қаратау */}
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${1000 + i * 30} ${330 - i * 14} l 16 -26 l 16 26`} stroke={ink} strokeWidth={2} fill="#C8B080" />)}
      {/* аймақтар */}
      <g opacity={0.85}>
        <path d="M 200 40 L 1900 40 L 1900 280 Q 1400 300 1130 420 Q 900 300 640 360 Q 400 300 200 300 Z" fill={hi.includes('dk') ? '#E0A040' : 'none'} opacity={hi.includes('dk') ? 0.35 + 0.1 * pulse : 0} />
        <path d="M 760 600 Q 900 560 1130 600 Q 1300 620 1420 660 Q 1380 820 1200 860 Q 960 860 820 780 Z" fill={hi.includes('mav') ? '#B83A2A' : 'none'} opacity={hi.includes('mav') ? 0.35 + 0.1 * pulse : 0} />
        <path d="M 480 820 Q 700 800 900 880 Q 1000 980 900 1080 L 420 1080 Q 380 940 480 820 Z" fill={hi.includes('hor') ? '#3A6A2A' : 'none'} opacity={hi.includes('hor') ? 0.35 + 0.1 * pulse : 0} />
      </g>
      <text x={900} y={160} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={54} fill="#5A3A1E" opacity={0.75} letterSpacing={8}>ДЕШТІ ҚЫПШАҚ</text>
      <text x={1100} y={790} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={40} fill="#5A2A1E" opacity={0.8} letterSpacing={4}>МӘУЕРЕННАХР</text>
      <text x={600} y={1000} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={40} fill="#2A4A1E" opacity={0.8} letterSpacing={4}>ХОРАСАН</text>
      <text x={1620} y={420} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={36} fill="#5A3A1E" opacity={0.6} letterSpacing={4}>МОҒОЛСТАН</text>
      <text x={1240} y={470} fontFamily="Rubik" fontWeight={600} fontSize={26} fill="#1E5A8A" fontStyle="italic" transform="rotate(22,1240,470)">Сырдария</text>
      {arrows.map(([x1, y1, x2, y2, c], i) => { const p = ease((f - i * 15) / 40); const mx = (x1 + x2) / 2 + (y2 - y1) * 0.2, my = (y1 + y2) / 2 - (x2 - x1) * 0.2; const len = Math.hypot(x2 - x1, y2 - y1) * 1.2;
        return <g key={i}><path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} stroke={c} strokeWidth={10} fill="none" strokeDasharray={`${len * p} ${len}`} strokeLinecap="round" opacity={0.9} />
          {p > 0.95 && <circle cx={x2} cy={y2} r={16} fill={c} />}</g>; })}
      {pins.map((p) => { const [x, y, n] = P19[p]; return <g key={p}><circle cx={x} cy={y} r={14} fill="#16100C" /><circle cx={x} cy={y} r={7} fill="#F2C860" />
        <text x={x + 22} y={y + 10} fontFamily="Rubik" fontWeight={800} fontSize={30} fill="#16100C" stroke="#F2E4C0" strokeWidth={6} paintOrder="stroke">{n}</text></g>; })}
      {/* сауда тыйымы: Бұхара → дала жолы кесілген */}
      {ban > 0 && <g opacity={ban}><path d="M 900 700 Q 920 520 1010 360" stroke="#8A6A3A" strokeWidth={8} strokeDasharray="20 14" fill="none" />
        <g transform="translate(950,520)"><circle r={50} fill="#F4E8D0" stroke="#B82A2A" strokeWidth={10} /><path d="M -34 -34 L 34 34" stroke="#B82A2A" strokeWidth={10} /></g></g>}
    </g>
    <rect x={20} y={20} width={1880} height={1040} fill="none" stroke="#2A1A0A" strokeWidth={30} opacity={0.5} rx={30} />
    <Vignette id="m19" k={1.2} />
  </g>; };

// ══ КЕРУЕН ҚАҚПАДА: Сауран қақпасы жақын план (қақпа, мұнара, сарғыш қабырға)
export const GateNear: React.FC<{id?: string; children?: React.ReactNode; snow?: boolean; t?: 'day' | 'dusk'}> = ({id = 'gn', children, snow, t = 'day'}) => { const ink = '#4A3420';
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t === 'dusk' ? '#4A3A5A' : snow ? '#8A98B0' : '#6AA0CC'} /><stop offset="1" stopColor={t === 'dusk' ? '#E8A880' : snow ? '#DEE2EA' : '#F2E4C4'} /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <path d="M -20 820 L -20 300 L 1940 300 L 1940 820 Z" fill="#C8A274" stroke={ink} strokeWidth={4} />
    {Array.from({length: 46}).map((_, i) => <path key={i} d={`M ${-14 + i * 43} 300 l 0 -24 l 30 0 l 0 24`} fill="#C8A274" stroke={ink} strokeWidth={2} />)}
    {Array.from({length: 14}).map((_, i) => <path key={'l' + i} d={`M -20 ${330 + i * 36} L 1940 ${330 + i * 36}`} stroke="#A8845A" strokeWidth={1.5} opacity={0.4} />)}
    {[640, 1280].map((x) => <g key={x}><path d={`M ${x - 140} 820 L ${x - 120} 160 L ${x + 120} 160 L ${x + 140} 820 Z`} fill="#B89466" stroke={ink} strokeWidth={4} />{Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${x - 116 + i * 40} 160 l 0 -26 l 26 0 l 0 26`} fill="#B89466" stroke={ink} strokeWidth={2} />)}
      <rect x={x - 14} y={260} width={28} height={60} rx={14} fill="#2A1A0E" /></g>)}
    <path d="M 780 820 L 780 470 Q 960 340 1140 470 L 1140 820 Z" fill="#2A1C12" stroke={ink} strokeWidth={5} />
    <path d="M 800 820 L 800 480 Q 960 370 1120 480 L 1120 820" fill="none" stroke="#8A6A44" strokeWidth={14} />
    {/* ашық қақпа жармалары */}
    <path d="M 800 820 L 800 490 L 700 520 L 700 840 Z" fill="#6A4A2A" stroke={ink} strokeWidth={3} /><path d="M 1120 820 L 1120 490 L 1220 520 L 1220 840 Z" fill="#6A4A2A" stroke={ink} strokeWidth={3} />
    {[560, 640, 720].map((y) => <g key={y}><path d={`M 704 ${y} L 796 ${y - 20}`} stroke="#3A2414" strokeWidth={6} /><path d={`M 1124 ${y - 20} L 1216 ${y}`} stroke="#3A2414" strokeWidth={6} /></g>)}
    {snow && <path d="M -20 298 L 1940 298" stroke="#F4F6FA" strokeWidth={12} />}
    <rect x={-20} y={820} width={1960} height={260} fill={snow ? '#E6EAF0' : '#C8AA7A'} />
    {Array.from({length: 24}).map((_, i) => <ellipse key={i} cx={rnd(i + 3) * 1920} cy={850 + rnd(i + 5) * 220} rx={16 + rnd(i) * 12} ry={5} fill={snow ? '#C8D0DC' : '#A8885A'} opacity={0.6} />)}
    {children}
    <Vignette id={id} k={1} />
  </g>; };

// ══ ТҰЯҚҚА ОРАЛҒАН КИІЗ (ірі план): ат аяғы, киіз, жіп
export const HoofFelt: React.FC<{x: number; y: number; s?: number; wrap?: number; coat?: string}> = ({x, y, s = 1, wrap = 1, coat = '#5A3A26'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -40 -420 Q -46 -260 -34 -150 L -30 -60 L 34 -60 L 40 -150 Q 52 -260 44 -420 Z" fill={coat} stroke="#1A0E08" strokeWidth={5} />
  <path d="M -30 -200 Q 0 -190 34 -200" stroke={darken(coat, 0.3)} strokeWidth={4} fill="none" />
  <path d="M -42 -60 L 44 -60 L 56 0 L -54 0 Z" fill="#2A1A10" stroke="#0A0604" strokeWidth={4} />
  <g opacity={ease(wrap * 1.5)}><path d={`M -62 6 L -50 ${-60 - 70 * wrap} L 54 ${-60 - 70 * wrap} L 66 6 Z`} fill="#D8C8A8" stroke="#7A6A4A" strokeWidth={4} />
    {Array.from({length: 6}).map((_, i) => <circle key={i} cx={-40 + i * 18} cy={-30 - (i % 2) * 40} r={3} fill="#A8987A" />)}
    {wrap > 0.6 && <><path d={`M -54 ${-60 - 50 * wrap} Q 0 ${-74 - 50 * wrap} 58 ${-60 - 50 * wrap}`} stroke="#6A4A2A" strokeWidth={7} fill="none" /><path d="M -58 -40 Q 0 -54 62 -40" stroke="#6A4A2A" strokeWidth={7} fill="none" /></>}</g>
  <ellipse cx={0} cy={6} rx={90} ry={14} fill="#FFFFFF" opacity={0.7} />
</g>;

// ══ ТУ ҰСЫНУ: ақ-көк ту, сыпатау
export const Banner: React.FC<{x: number; y: number; h?: number; c?: string; s?: number; wave?: number; fallen?: number}> = ({x, y, h = 520, c = '#2A6A4A', s = 1, wave = 1, fallen = 0}) => { const f = useCurrentFrame(); const w = Math.sin(f * 0.2) * 14 * wave;
  return <g transform={`translate(${x},${y}) rotate(${fallen * 80}) scale(${s})`}>
    <path d={`M 0 0 L 0 ${-h}`} stroke="#5A3A1E" strokeWidth={10} strokeLinecap="round" /><path d={`M -10 ${-h} L 0 ${-h - 40} L 10 ${-h} Z`} fill="#C8A04A" stroke="#5A3A12" strokeWidth={2} />
    <path d={`M 0 ${-h + 10} Q 90 ${-h + w} 190 ${-h + 20} L 170 ${-h + 70} L 190 ${-h + 130} Q 90 ${-h + 110 - w} 0 ${-h + 140} Z`} fill={c} stroke={darken(c, 0.4)} strokeWidth={3} />
    <circle cx={86} cy={-h + 74} r={22} fill="none" stroke="#E8C070" strokeWidth={4} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M 6 ${-h + 140 + i * 6} q ${4 + i} 20 ${-4 + i * 2} 40`} stroke="#E8DCC0" strokeWidth={3} fill="none" />)}
  </g>; };

// ══ БӘЙГЕ: жазғы кешкі дала, той киіз үйлері (финал)
export const Toi: React.FC<{id?: string; children?: React.ReactNode; race?: number}> = ({id = 'toi', children, race = 0}) => { const f = useCurrentFrame();
  return <g>{children}{race > 0 && [0, 1, 2, 3, 4].map((i) => { const x = ((f * (7 + i * 0.6) + i * 340) % 2600) - 340; return <g key={i}><Horse x={x} y={700 + i * 8} s={0.16} walk={3.4} head={-10} coat={['#6A4428', '#2A1E18', '#9A7A52', '#4A3226', '#B8A080'][i]} saddle="kz" bridle reins="up" name={'bg' + i} phase={i * 5} /></g>; })}</g>; };
