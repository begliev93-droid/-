// превью ep14 «Қазақ хандығы. 1-бөлім: Таңдау»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Rays} from '../lib/fx';
import {Vignette} from '../lib/p2/scenery13';
import {Land} from '../ep13/sets';
import {Horde} from './sets14';
import {Tu} from './props14';
import {Orda} from './shotsA';
import {Akzhol, Kerey, Zhanibek, Ride} from './common14';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; anchor?: 'start' | 'middle'; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, anchor = 'start', maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} textAnchor={anchor} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 1</text></g>;
export const Thumb14: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <Land t="sunset" id="ta" horizon={640}><Horde y={660} n={70} spread={1900} /></Land>
      <rect width={1920} height={1080} fill="#2A0A06" opacity={0.25} />
      <Akzhol x={1380} y={2000} s={3.4} yaw={-20} lookAt={300} emo="scared" A={{sh: 60, el: 70, hand: 'grip'}} />
      <T lines={['ҚАЛАСЫҢ', 'БА?!']} accent={1} x={80} />
      <Badge />
      <Vignette id="tav" k={1.2} />
    </g>}
    {v === 'B' && <g>
      <Land t="dawn" id="tb" horizon={760} sun={[1500, 700]}><path d="M 600 1080 Q 1200 760 1920 1000 L 1920 1080 Z" fill="#6A6A3A" />
        <Tu x={1880} y={1060} h={820} c="#2E6AB0" />
        <Rays x={1500} y={640} o={0.35} />
        <Ride who={Kerey} x={1650} y={1010} s={1.05} name="tbk" facing={-1} horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'determined'}} />
        <Ride who={Zhanibek} x={1080} y={1070} s={1.2} name="tbz" facing={-1} horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'determined'}} />
      </Land>
      <T lines={['ҚАЗАҚ', 'ХАНДЫҒЫ']} accent={1} x={70} maxW={820} />
      <g transform="translate(80,700)"><rect x={0} y={-62} width={600} height={92} rx={18} fill={INK} opacity={0.88} /><text x={30} y={6} fontFamily="Rubik" fontWeight={900} fontSize={58} fill={GOLD}>1-бөлім: Таңдау</text></g>
      <Vignette id="tbv" k={1.1} />
    </g>}
    {v === 'C' && <g>
      <g transform="translate(-762,-680) scale(2.2)"><Orda ab={{emo: 'rage', yaw: -15, lookAt: 300, A: {sh: 88, el: 0, hand: 'point'}}} guards={false} /></g>
      <rect width={1920} height={1080} fill="#1A0E06" opacity={0.3} />
      <T lines={['ХАНҒА', 'ҚАРСЫ?!']} accent={1} x={80} maxW={760} />
      <Badge />
      <Vignette id="tcv" k={1.2} />
    </g>}
  </svg></AbsoluteFill>; };
