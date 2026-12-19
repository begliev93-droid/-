// ep14 «1-бөлім: Таңдау» — тік превью 9:16 (TikTok / Shorts)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Rays} from '../lib/fx';
import {Vignette} from '../lib/p2/scenery13';
import {Land} from '../ep13/sets';
import {Horde} from './sets14';
import {Tu} from './props14';
import {Akzhol, Kerey, Zhanibek, Ride} from './common14';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; y0?: number; maxW?: number}> = ({lines, accent = 1, y0 = 120, maxW = 600}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 230)));
  return <g>{lines.map((l, i) => <text key={i} x={540} y={y0 + fs * 0.85 + i * fs * 1.04} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 540 ${y0 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{y?: number; text?: string}> = ({y = 1700, text = 'ҚАЗАҚ ХАНДЫҒЫ · 1-бөлім'}) => <g transform={`translate(540,${y})`}>
  <rect x={-450} y={-62} width={900} height={96} rx={20} fill={INK} opacity={0.9} /><rect x={-450} y={-62} width={14} height={96} rx={4} fill="#E8A13A" />
  <text x={0} y={6} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={56} fill={CREAM}>{text}</text></g>;
// 1920×1080 сахнаны тік кадрға толтыру: биіктігі бойынша масштаб, ортасынан кесу
const Wide: React.FC<{cx?: number; children: React.ReactNode}> = ({cx = 960, children}) => { const k = 1920 / 1080;
  return <g transform={`translate(${540 - cx * k},0) scale(${k})`}>{children}</g>; };
export const Thumb14v: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920">
    {v === 'A' && <g>
      <Wide cx={900}><Land t="sunset" id="va" horizon={560}><Horde y={580} n={70} spread={1900} /></Land></Wide>
      <rect width={1080} height={1920} fill="#2A0A06" opacity={0.25} />
      <Akzhol x={560} y={3050} s={4.6} yaw={-15} lookAt={-300} emo="scared" A={{sh: 60, el: 70, hand: 'grip'}} />
      <T lines={['ҚАЛАСЫҢ', 'БА?!']} accent={1} y0={110} />
      <Badge y={1800} />
      <Vignette id="vav" k={1.2} />
    </g>}
    {v === 'B' && <g>
      <Wide cx={1350}><Land t="dawn" id="vb" horizon={760} sun={[1500, 700]}><path d="M 600 1080 Q 1200 760 1920 1000 L 1920 1080 Z" fill="#6A6A3A" />
        <Rays x={1500} y={640} o={0.35} />
        <Tu x={1880} y={1060} h={820} c="#2E6AB0" />
      </Land></Wide>
      <Ride who={Kerey} x={760} y={1720} s={1.55} name="vbk" facing={-1} horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'determined'}} />
      <Ride who={Zhanibek} x={330} y={1840} s={1.75} name="vbz" facing={-1} horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'determined'}} />
      <T lines={['ҚАЗАҚ', 'ХАНДЫҒЫ']} accent={1} y0={110} />
      <Badge y={640} text="1-бөлім: ТАҢДАУ" />
      <Vignette id="vbv" k={1.1} />
    </g>}
  </svg></AbsoluteFill>; };
