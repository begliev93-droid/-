// превью ep16 «Қазақ хандығы. 3-бөлім: Шу бойы»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {Aul, Qozy, Fish, Rod} from './sets16';
import {Horse} from '../lib/ayaz/animals';
import {AkzholK as Akzhol, Toleu, Bekbolat, Ride} from './common16';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 3</text></g>;
const bound = {A: {sh: -25, el: 25, ab: 10, hand: 'fist' as const}, B: {sh: -25, el: 25, hand: 'fist' as const}};
export const Thumb16: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <Aul t="dawn" id="ta" n={3} far={6} />
      <rect width={1920} height={1080} fill="#3A1A10" opacity={0.15} />
      <Bekbolat x={1500} y={1520} s={2.6} yaw={-30} lookAt={900} pitch={0.12} emo="ashamed" {...bound} />
      <Akzhol x={1020} y={1560} s={2.7} yaw={30} lookAt={1560} emo={{bi: 0.7, knit: 0.5, sm: -0.2, lid: 0.2}} A={{sh: 40, el: 60, hand: 'palmUp'}} />
      <T lines={['КЕШІРЕСІҢ', 'БЕ?!']} accent={1} x={70} maxW={760} />
      <Badge />
      <Vignette id="tav" k={1.2} />
    </g>}
    {v === 'B' && <g>
      <Qozy id="tb" valley={<g>{Array.from({length: 6}).map((_, i) => <Ride key={i} who={Bekbolat} x={980 + i * 130} y={720 + (i % 2) * 14} s={0.2} walk={1} name={'tr' + i} horse={{coat: '#1A1612', mane: '#0A0806'}} p={{emo: 'stern', yaw: 40}} />)}</g>}>
        <Akzhol x={560} y={1300} s={2.3} pose="crouch" yaw={35} lookAt={1300} emo="scared" A={{sh: 70, el: 60, hand: 'open'}} />
      </Qozy>
      <T lines={['ЖАУ', 'КЕЛДІ!']} accent={1} x={1080} y0={60} maxW={760} />
      <g transform="translate(1160,960)"><rect x={0} y={-62} width={640} height={92} rx={18} fill={INK} opacity={0.88} /><text x={30} y={6} fontFamily="Rubik" fontWeight={900} fontSize={58} fill={GOLD}>3-бөлім: Шу бойы</text></g>
      <Vignette id="tbv" k={1.1} />
    </g>}
    {v === 'C' && <g>
      <Aul t="day" id="tc" n={2} far={5} />
      <g transform="translate(1560,520)"><Fish big r={-25} s={1.5} /></g>
      <Toleu x={1050} y={1180} s={2.3} yaw={30} lookAt={1500} lean={18} emo="scared" A={{sh: 80, el: 10, hand: 'hold'}} B={{sh: 75, el: 15, hand: 'grip'}} item={<Rod s={1.2} r={75} bend={1} line={180} />} />
      <T lines={['БАЛЫҚ', 'МЕНІ', 'ҰСТАДЫ!']} accent={2} x={70} y0={40} maxW={560} />
      <Badge />
      <Vignette id="tcv" k={1.2} />
    </g>}
  </svg></AbsoluteFill>; };
