// превью ep12 «Аяз би»: сол куклалар + ірі мәтін (1920x1080 → 1280x720)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Rays} from '../lib/fx';
import {Ayaz, Berdibek, Zhaken, Erbol, Khan} from '../lib/ayaz/cast';
import {Horse, HorseFace} from '../lib/ayaz/animals';
import {OrdaIn, Chest} from '../lib/ayaz/scenery';
import {BigHand, TOR, TOR_D, Vig} from './common';
const INK = '#1E120A', CREAM = '#FFF4DC', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; anchor?: 'start' | 'middle'; maxW?: number}> = ({lines, accent = 1, x = 70, anchor = 'start', maxW = 860}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 200)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={50 + fs * 0.85 + i * fs * 1.02} textAnchor={anchor} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Drop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <path transform={`translate(${x},${y}) scale(${s})`} d="M 0 -30 Q 20 0 0 18 Q -20 0 0 -30 Z" fill="#CFEFFF" stroke={INK} strokeWidth={4} />;
export const Thumb12: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <OrdaIn /><rect width={1920} height={1080} fill="#2A1A10" opacity={0.35} />
      <Rays x={1380} y={520} o={0.4} />
      <HorseFace x={1380} y={700} s={1.55} coat={TOR} />
      <BigHand x={1150} y={805} s={0.98} rot={-20} /><BigHand x={1610} y={805} s={0.98} rot={20} flip />
      <Zhaken x={420} y={1500} s={2.6} expr="scared" eyes="side" ua={40} el={120} hand="open" />
      <Drop x={600} y={470} s={1.3} /><Drop x={250} y={520} />
      <T lines={['ҚАЙ', 'КӨЗІ?']} />
      <Vig />
    </g>}
    {v === 'B' && <g>
      <OrdaIn /><Rays x={960} y={480} o={0.3} />
      <g transform="translate(960,1090) scale(1.22) translate(-960,-1040)">
        <Horse x={960} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="up" head={-8} name="tor" />
        <Erbol x={760} y={1060} s={1.2} ua={78} el={10} hand="grip" expr="angry" tilt={-6} talk={0.8} />
        <Zhaken x={1450} y={1060} s={1.2} facing={-1} ua={82} el={4} hand="grip" uaB={70} elB={30} expr="angry" tilt={-6} talk={0.8} />
      </g>
      <T lines={['КІМНІҢ АТЫ?']} accent={0} x={960} anchor="middle" maxW={1500} />
      <Vig />
    </g>}
    {v === 'C' && <g>
      <OrdaIn rich={false} light={1.6} /><rect width={1920} height={1080} fill="#1A0E06" opacity={0.45} />
      <Rays x={1340} y={700} o={0.7} />
      <Chest x={1340} y={1040} s={1.9} open={0.55} view="low" inside={false} />
      <Berdibek x={420} y={1540} s={2.7} expr="sly" eyes="side" ua={30} el={120} hand="open" />
      <T lines={['САНДЫҚТА', 'НЕ БАР?']} />
      <Vig />
    </g>}
  </svg></AbsoluteFill>; };
