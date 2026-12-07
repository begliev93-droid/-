// превью ep10: отдельная сцена из тех же кукол + крупный текст (рендерится 1920x1080, потом 1280x720)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../lib/theme';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {City, Spruce, KariShyrsha, Trail, Needles, Mountains} from '../lib/ep10/scenery';
import {Aigerim, Erasyl} from '../lib/ep10/cast';
const T: React.FC<{lines: string[]; accent?: number; x?: number}> = ({lines, accent = 1, x = 70}) => { const fs = Math.min(...lines.map((l) => fitSize(l, 900, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={60 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? C.gold : C.cream} stroke={C.ink} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
export const Thumb10: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: C.ink}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <City k="night" horizon={700}>
      <Trail y={760} />
      {[0, 1, 2, 3, 4].map((i) => <Spruce key={i} x={1060 + i * 190} y={700 + (i % 2) * 40} s={1.15 - i * 0.1} walk deco={i === 0} star={i === 0} lights={i === 0} id={i} />)}
      <Needles x={300} y={900} w={900} n={30} />
      <Erasyl x={760} y={1075} s={1.65} expr="shock" item="cookie" facing={1} />
      <Aigerim x={430} y={1075} s={1.95} expr="shock" item="magnifier" facing={1} pose="stand" />
      <T lines={['ШЫРШАЛАР', 'ҚАЙДА?']} />
    </City>}
    {v === 'B' && <Mountains k="night" forest={1} ground={820}>
      <KariShyrsha x={1380} y={1060} s={0.95} talk eyes={1} glow />
      <Aigerim x={330} y={1075} s={1.8} expr="shock" item="magnifier" facing={1} />
      <Erasyl x={640} y={1075} s={1.5} expr="shock" item="cookie" facing={1} />
      <T lines={['ШЫРШАЛАР', 'СӨЙЛЕДІ!']} />
    </Mountains>}
    {v === 'C' && <City k="night" horizon={620}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Spruce key={i} x={820 + i * 200} y={640 + (i % 2) * 20} s={0.8 - i * 0.04} walk id={i} star={i === 2} deco={i === 2} />)}
      <Trail y={700} x0={-40} x1={1960} n={6} />
      <Needles x={200} y={960} w={1400} n={50} />
      <Aigerim x={430} y={1075} s={1.95} expr="focus" item="magnifier" facing={1} />
      <T lines={['КІМ', 'ҰРЛАДЫ?']} />
    </City>}
  </svg></AbsoluteFill>; };
