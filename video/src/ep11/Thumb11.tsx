// превью ep11: сцена из тех же кукол + крупный текст (1920x1080 → 1280x720)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../lib/theme';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Bazaar, Bracelet, Wrist} from '../lib/ep11/scenery';
import {Aigerim, Erasyl, Alayaq} from '../lib/ep11/cast';
import {Rays} from '../lib/fx';
const T: React.FC<{lines: string[]; accent?: number; x?: number}> = ({lines, accent = 1, x = 70}) => { const fs = Math.min(...lines.map((l) => fitSize(l, 900, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={60 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? C.gold : C.cream} stroke={C.ink} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
export const Thumb11: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: C.ink}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <Bazaar leaves={false}>
      <Rays x={1380} y={560} o={0.55} />
      <Bracelet x={1380} y={560} s={3.4} tilt={0.55} rot={-12} green shine={false} />
      <Aigerim x={420} y={1075} s={1.95} expr="shock" item="magnifier" facing={1} />
      <Erasyl x={780} y={1075} s={1.55} expr="shock" item="magnet" facing={1} />
      <T lines={['АЛТЫН', 'ЕМЕС?!']} />
    </Bazaar>}
    {v === 'B' && <g>
      <rect width={1920} height={1080} fill="#F3D9A4" /><g transform="translate(-260,40)"><Wrist k={1} bracelet /></g>
      <Erasyl x={1560} y={1075} s={1.45} expr="shock" facing={-1} pose="hands" />
      <T lines={['ҚОЛЫ', 'ЖАСЫЛ!']} />
    </g>}
    {v === 'C' && <Bazaar leaves={false}>
      <Alayaq x={1380} y={1075} s={2.0} expr="smile" item="bracelet" facing={-1} ua={70} el={60} />
      <Aigerim x={430} y={1075} s={1.95} expr="focus" item="magnifier" facing={1} />
      <T lines={['АЛАЯҚ', 'КІМ?']} />
    </Bazaar>}
  </svg></AbsoluteFill>; };
