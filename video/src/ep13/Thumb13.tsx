// превью ep13 «Жоғалған әмиян»: p2 қуыршақтар + ірі мәтін
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Rays} from '../lib/fx';
import {Bazaar13, Orda13, Vignette} from '../lib/p2/scenery13';
import {Purse, CoinPile, Coin} from './props';
import {Ayaz2, KulmyrzaNP, Sarsen, PurseIn} from './common';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; anchor?: 'start' | 'middle'; maxW?: number}> = ({lines, accent = 1, x = 70, anchor = 'start', maxW = 860}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={50 + fs * 0.85 + i * fs * 1.02} textAnchor={anchor} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
export const Thumb13: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <Bazaar13 /><rect width={1920} height={1080} fill="#1A0E06" opacity={0.25} />
      <Rays x={1400} y={420} o={0.35} />
      <KulmyrzaNP x={1420} y={1640} s={2.5} yaw={-25} lookAt={500} emo="rage" A={{sh: 84, el: 6, ab: 10, hand: 'point'}} />
      <Sarsen x={520} y={1760} s={2.3} yaw={30} lookAt={1400} emo="scared" A={{sh: 40, el: 60, hand: 'grip'}} item={<PurseIn r={170} s={0.6} />} />
      <T lines={['ҰРЫ', 'МА?!']} accent={1} x={80} />
      <Vignette id="ta" k={1.2} />
    </g>}
    {v === 'B' && <g>
      <rect width={1920} height={1080} fill="#A8202A" />
      {Array.from({length: 5}).map((_, i) => <rect key={i} x={60 + i * 30} y={60 + i * 30} width={1800 - i * 60} height={960 - i * 60} fill="none" stroke={i % 2 ? '#F0C060' : '#1E5A6A'} strokeWidth={i % 2 ? 6 : 14} />)}
      <Rays x={1320} y={600} o={0.5} />
      <CoinPile x={640} y={820} n={70} s={2.6} spread={2.6} seed={5} />
      <Purse x={1320} y={640} s={6} open={1} fill={1.1} peek />
      <Coin x={1320} y={380} s={3.2} tilt={0.2} />
      <T lines={['200', 'СЫЯ МА?']} accent={1} x={80} />
      <Vignette id="tb" k={1.4} />
    </g>}
    {v === 'C' && <g>
      <Orda13 /><rect width={1920} height={1080} fill="#1A0E06" opacity={0.3} />
      <Rays x={1350} y={520} o={0.45} />
      <Ayaz2 x={1350} y={1640} s={2.5} yaw={-15} lookAt={400} emo="sly" A={{sh: 150, el: 20, ab: 8, hand: 'grip'}} item={<PurseIn r={180} s={0.7} />} />
      <T lines={['ӘМИЯН', 'ӨТІРІК АЙТПАЙДЫ']} accent={1} x={70} maxW={900} />
      <Vignette id="tc" k={1.2} />
    </g>}
  </svg></AbsoluteFill>; };
