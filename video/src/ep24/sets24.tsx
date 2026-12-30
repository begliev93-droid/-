// ep24 сахналары: Түркістан — Қожа Ахмет Ясауи кесенесі (үлкен портал, екі бүйір мұнара, қабырғалы көк күмбез),
// Түркістан қаласы (2D фон), Есім хан кесенесі (кіші), қатаған қонысы (бос), билер шеңбері үшін кілем.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {rnd} from '../lib/util';
import type {O3} from '../ep21/sets21';

const INK = '#4A3420';
// Ясауи кесенесі: сол жақта биік портал (пештақ, аяқталмаған — кірпіш қаңқа ағаштары шығып тұр), оң жақта үлкен көк қабырғалы күмбез + кіші күмбез
export const Yasawi: React.FC<{x: number; y: number; s?: number; dusk?: number}> = ({x, y, s = 1, dusk = 0}) => {
  const br = '#C8A47A', br2 = '#B48C62';
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* негізгі ғимарат */}
    <rect x={-420} y={-300} width={860} height={300} fill={br} stroke={INK} strokeWidth={4} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M -420 ${-30 - i * 32} L 440 ${-30 - i * 32}`} stroke={br2} strokeWidth={1.6} opacity={0.5} />)}
    {[-260, -120, 140, 300].map((a) => <g key={a}><path d={`M ${a - 34} -40 L ${a - 34} -200 Q ${a} -240 ${a + 34} -200 L ${a + 34} -40 Z`} fill="#8A6A44" stroke={INK} strokeWidth={3} />
      <path d={`M ${a - 22} -60 L ${a - 22} -190 Q ${a} -216 ${a + 22} -190 L ${a + 22} -60 Z`} fill="#2A1E14" opacity={0.7} /></g>)}
    {/* көк жиек (плитка) */}
    <rect x={-420} y={-300} width={860} height={22} fill="#1E6A8A" />{Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${-412 + i * 28} -289 l 8 -7 l 8 7 l -8 7 Z`} fill="#F0E2B8" />)}
    {/* үлкен күмбез (оң жақта) — қабырғалы, көк */}
    <g transform="translate(220,-300)"><rect x={-150} y={-90} width={300} height={90} fill={br} stroke={INK} strokeWidth={4} /><rect x={-150} y={-90} width={300} height={16} fill="#1E6A8A" />
      <path d="M -140 -90 Q -160 -300 0 -340 Q 160 -300 140 -90 Z" fill="#2E8AB0" stroke="#0E3A50" strokeWidth={4} />
      {Array.from({length: 13}).map((_, i) => { const k = -128 + i * 21.3; return <path key={i} d={`M ${k} -92 Q ${k * 0.78} -270 0 -338`} stroke="#14607E" strokeWidth={3} fill="none" />; })}
      <path d="M -96 -140 Q -80 -270 -14 -318" stroke="#B8F0FA" strokeWidth={10} fill="none" opacity={0.4} /><path d="M 0 -340 L 0 -380" stroke="#C8A04A" strokeWidth={5} /><circle cx={0} cy={-386} r={7} fill="#C8A04A" /></g>
    {/* кіші күмбез */}
    <g transform="translate(-40,-300)"><path d="M -70 0 Q -80 -110 0 -130 Q 80 -110 70 0 Z" fill="#3A9AB8" stroke="#0E3A50" strokeWidth={3} />{Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-60 + i * 20} -2 Q ${(-60 + i * 20) * 0.7} -100 0 -128`} stroke="#14607E" strokeWidth={2} fill="none" />)}</g>
    {/* ПОРТАЛ (сол жақта, ең биік) */}
    <g transform="translate(-300,0)">
      <path d="M -230 0 L -230 -560 L 230 -560 L 230 0 Z" fill={br} stroke={INK} strokeWidth={5} />
      {Array.from({length: 16}).map((_, i) => <path key={i} d={`M -230 ${-30 - i * 34} L 230 ${-30 - i * 34}`} stroke={br2} strokeWidth={1.6} opacity={0.5} />)}
      {/* қақпа ойығы */}
      <path d="M -140 0 L -140 -360 Q 0 -500 140 -360 L 140 0 Z" fill="#6A4A30" stroke={INK} strokeWidth={4} /><path d="M -112 0 L -112 -350 Q 0 -460 112 -350 L 112 0 Z" fill="#2A1E14" />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-104 + i * 42} -340 Q ${-80 + i * 32} -400 0 -440`} stroke="#4A3220" strokeWidth={4} fill="none" />)}
      <path d="M -50 0 L -50 -140 Q 0 -180 50 -140 L 50 0 Z" fill="#5A3A1E" stroke="#2A1A0C" strokeWidth={3} />
      {/* аяқталмаған: шыққан ағаш бөренелер */}
      {Array.from({length: 7}).map((_, i) => <rect key={'w' + i} x={-200 + i * 64} y={-574} width={10} height={30} fill="#5A3A1E" />)}
      {/* бүйір мұнаралар */}
      {[-250, 250].map((a) => <g key={a}><path d={`M ${a - 48} 0 L ${a - 40} -600 L ${a + 40} -600 L ${a + 48} 0 Z`} fill={br2} stroke={INK} strokeWidth={4} />
        {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${a - 44} ${-40 - i * 48} L ${a + 44} ${-40 - i * 48}`} stroke="#9A7650" strokeWidth={2} opacity={0.6} />)}</g>)}
      <rect x={-230} y={-560} width={460} height={20} fill="#1E6A8A" opacity={0.85} />
    </g>
    {dusk > 0 && <rect x={-620} y={-1000} width={1120} height={1000} fill="#2A2A5A" opacity={0.25 * dusk} style={{mixBlendMode: 'multiply'}} />}
  </g>;
};
export const Yasawi3d = (X: number, Z: number, sc = 1, dusk = 0): O3 => ({X, Z, r: (p) => <Yasawi x={p.x} y={p.y} s={p.k * sc} dusk={dusk} />});
// Түркістан (2D фон): аспан, алыста Қаратау, Ясауи кесенесі, саз үйлер, терек; t: day | dusk
export const Turkestan: React.FC<{t?: 'day' | 'dusk' | 'night'; id?: string; children?: React.ReactNode; near?: boolean; pan?: number; smoke?: number}> = ({t = 'day', id = 'tk', children, near, pan = 0, smoke = 0}) => { const f = useCurrentFrame();
  const sk = t === 'night' ? ['#141838', '#2A2E5A', '#4A3E5A'] : t === 'dusk' ? ['#3A3A6A', '#D88A6A', '#F8D0A0'] : ['#4A8AC8', '#9AC8E8', '#ECEEDC']; const hz = near ? 880 : 790;
  return <g><defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sk[0]} /><stop offset="0.7" stopColor={sk[1]} /><stop offset="1" stopColor={sk[2]} /></linearGradient><filter id={`${id}b`}><feGaussianBlur stdDeviation={3} /></filter></defs>
    <rect width={1920} height={1080} fill={`url(#${id}s)`} />
    <path d={`M 0 ${hz - 120} L 300 ${hz - 220} L 640 ${hz - 160} L 980 ${hz - 250} L 1300 ${hz - 170} L 1640 ${hz - 240} L 1920 ${hz - 180} L 1920 ${hz} L 0 ${hz} Z`} fill={t === 'day' ? '#A8A8B8' : '#5A4A6A'} opacity={0.65} filter={`url(#${id}b)`} />
    <g transform={`translate(${-pan},0)`}>
      {Array.from({length: 14}).map((_, i) => { const hx = 60 + i * 150 + (rnd(i) - 0.5) * 40; const w = 110 + rnd(i * 3) * 50; return <g key={i}><rect x={hx} y={hz - 70 - rnd(i * 5) * 30} width={w} height={90} fill={i % 3 ? '#C8A47A' : '#BC9670'} stroke={INK} strokeWidth={2.5} />
        <rect x={hx + w * 0.4} y={hz - 40} width={18} height={26} fill="#2A1E14" /></g>; })}
      <Yasawi x={near ? 1100 : 1060} y={hz + 10} s={near ? 1.05 : 0.8} dusk={t === 'day' ? 0 : 1} />
      {[180, 420, 1700, 1860].map((x, i) => <g key={x} transform={`translate(${x},${hz + 20}) rotate(${Math.sin(f * 0.03 + i) * 1.2})`}><rect x={-6} y={-60} width={12} height={60} fill="#5A3A1E" /><ellipse cx={0} cy={-200} rx={40} ry={160} fill={['#4A6A2A', '#3A5A26', '#5A7A30'][i % 3]} stroke="#2A3A16" strokeWidth={3} /></g>)}
    </g>
    {smoke > 0 && Array.from({length: 9}).map((_, i) => { const tt = ((f * 0.5 + i * 30) % 260) / 260; return <circle key={i} cx={300 + i * 180 + tt * 60} cy={hz - 80 - tt * 500} r={40 + tt * 90} fill="#3A3434" opacity={smoke * 0.5 * (1 - tt)} />; })}
    <rect y={hz} width={1920} height={1080 - hz} fill={t === 'day' ? '#C8AE80' : '#8A7258'} />
    <path d={`M 0 ${hz + 6} L 1920 ${hz + 6}`} stroke="#A88A60" strokeWidth={4} opacity={0.5} />
    {children}</g>;
};
// Есім хан кесенесі (кейінгі): шағын кірпіш ғимарат, қос күмбез
export const EsimTomb: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-160} y={-160} width={320} height={160} fill="#C8A47A" stroke={INK} strokeWidth={4} /><path d="M -50 0 L -50 -110 Q 0 -150 50 -110 L 50 0 Z" fill="#3A2A1A" stroke={INK} strokeWidth={3} />
  <path d="M -130 -160 Q -140 -280 0 -300 Q 140 -280 130 -160 Z" fill="#C0A070" stroke={INK} strokeWidth={4} />{Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-120 + i * 30} -162 Q ${(-120 + i * 30) * 0.7} -260 0 -298`} stroke="#9A7A50" strokeWidth={2} fill="none" />)}</g>;
// бос қоныс (сепия): күйген шаңырақтың орны, тасталған қазан, жел
export const EmptyCamp3d = (X: number, Z: number, seed = 1): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y}) scale(${p.k})`}>
  <ellipse rx={260} ry={260 * p.fo} fill="#6A5A44" opacity={0.6} />{Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${(rnd(seed + i) - 0.5) * 360} ${(rnd(seed * 3 + i) - 0.5) * 120 * p.fo} l ${40 + rnd(i) * 60} -${10 + rnd(i * 2) * 30}`} stroke="#3A2A1A" strokeWidth={8} strokeLinecap="round" />)}
  <path d="M -40 -10 Q -40 -60 0 -62 Q 40 -60 40 -10 Z" fill="#2A2420" stroke="#141010" strokeWidth={3} transform="translate(120,-6) rotate(20)" /></g>});
// билер кілемі (3D жерде)
export const Carpet3d = (X: number, Z: number, W = 900, c = '#7A1E24'): O3 => ({X, Z, r: (p) => <g transform={`translate(${p.x},${p.y})`}><ellipse rx={W * p.k} ry={W * p.k * p.fo * 0.9} fill={c} stroke="#3A0A10" strokeWidth={6 * p.k} />
  <ellipse rx={W * p.k * 0.8} ry={W * p.k * p.fo * 0.72} fill="none" stroke="#D9AE4A" strokeWidth={10 * p.k} strokeDasharray={`${40 * p.k} ${20 * p.k}`} /></g>});
