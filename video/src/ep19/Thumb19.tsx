// превью ep19 «Қазақ хандығы. 6-бөлім: Қасым сұлтан»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {SauranBazaar, SnowSteppe, SnowBattle, Banner, Grade} from './sets19';
import {Kopes, QasymW, QasymKhan, Toleu50, Ride, Y, SC} from './common19';
import {Raise} from './shotsD';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 6</text></g>;
const zoom = (s: number, cx: number, cy: number) => `translate(960,540) scale(${s}) translate(${-cx},${-cy})`;
export const Thumb19: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <g transform={zoom(1.3, 1150, 560)}><SauranBazaar id="ta" empty={1} forge={0}>
        <Toleu50 x={1380} y={Y} s={SC} yaw={-25} lookAt={900} emo="shock" A={{sh: 150, el: 40, hand: 'open'}} B={{sh: 140, el: 50, hand: 'open'}} />
        <Kopes x={980} y={Y} s={SC} yaw={30} lookAt={1380} emo="sad" />
      </SauranBazaar></g>
      <T lines={['БАЗАР', 'ЖАБЫЛДЫ?!']} accent={1} x={50} y0={30} maxW={760} />
      <Badge x={1180} />
      <Vignette id="tav" k={1.1} />
    </g>}
    {v === 'B' && <g>
      <g transform={zoom(1.15, 960, 600)}><SnowSteppe id="tb" t="storm" snow={0.7} drift={0.8} ravine>
        <SnowBattle meet={0.7} horizon={600} />
        <Ride who={QasymW} x={1350} y={1060} s={0.78} facing={-1} name="tb" horse={{coat: '#2A1E18', head: -10, snort: 1}} p={{emo: 'determined', lookAt: 600, A: {sh: 120, el: 20, hand: 'point'}}} />
      </SnowSteppe></g>
      <Grade tint="#3A5070" k={0.12} grain={0.05} cold />
      <T lines={['ҚЫСТАҒЫ', 'ЖЕҢІС!']} accent={1} x={60} y0={40} maxW={720} />
      <Badge />
      <Vignette id="tbv" k={1.1} />
    </g>}
    {v === 'C' && <g>
      <g transform={zoom(1.45, 980, 560)}><Raise>
        <QasymKhan x={960} y={Y} s={SC} yaw={-10} lookAt={760} emo="determined" A={{sh: 100, el: 40, hand: 'grip'}} />
        <g transform={`translate(1060,${Y - 120})`}><Banner x={0} y={0} h={560} c="#2A6A4A" s={0.9} /></g>
      </Raise></g>
      <T lines={['ЖАҢА', 'ХАН!']} accent={1} x={60} y0={40} maxW={520} />
      <Badge x={1180} />
      <Vignette id="tcv" k={1.1} />
    </g>}
  </svg></AbsoluteFill>; };
