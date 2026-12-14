// превью ep15 «Қазақ хандығы. 2-бөлім: Бетпақдала»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {Betpaq, Storm, Mes, Mirage} from './sets15';
import {Camel2} from '../ep14/props14';
import {AkzholK as Akzhol, Toleu, Zholbasshy} from './common15';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 2</text></g>;
export const Thumb15: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <Betpaq t="noon" id="ta" horizon={700} heat={0.8}>
        <Camel2 x={300} y={860} s={0.5} facing={1} load="felt" rope={false} />
      </Betpaq>
      <rect width={1920} height={1080} fill="#5A2A06" opacity={0.18} />
      <Akzhol x={1340} y={1950} s={3.0} yaw={-25} lookAt={600} emo="scared" A={{sh: 12, el: 25, hand: 'hold'}} item={<Mes r={95} full={0.1} />} />
      <T lines={['СОҢҒЫ', 'ЖҰТЫМ?!']} accent={1} x={80} maxW={780} />
      <Badge />
      <Vignette id="tav" k={1.2} />
    </g>}
    {v === 'B' && <g>
      <Betpaq t="day" id="tb" horizon={760} dark={0.25}>
        <Storm k={0} wall={1} />
        <path d="M 0 1080 L 0 690 Q 600 660 1200 680 Q 1600 690 1920 680 L 1920 1080 Z" fill="#B88A55" />
        <Akzhol x={1420} y={1200} s={1.7} yaw={-20} lookAt={200} emo="scared" A={{sh: 40, el: 30, hand: 'grip'}} />
        <Toleu x={1150} y={1200} s={1.7} yaw={-20} lookAt={200} emo="scared" A={{sh: 40, el: 40, hand: 'grip'}} />
      </Betpaq>
      <Storm k={0.25} />
      <T lines={['ҚҰМДЫ', 'ҚҰЙЫН!']} accent={1} x={70} maxW={760} />
      <g transform="translate(80,700)"><rect x={0} y={-62} width={640} height={92} rx={18} fill={INK} opacity={0.88} /><text x={30} y={6} fontFamily="Rubik" fontWeight={900} fontSize={58} fill={GOLD}>2-бөлім: Бетпақдала</text></g>
      <Vignette id="tbv" k={1.1} />
    </g>}
    {v === 'C' && <g>
      <Betpaq t="noon" id="tc" horizon={640} heat={1}>
        <Mirage x={560} y={660} w={760} />
      </Betpaq>
      <Zholbasshy x={1450} y={1820} s={2.8} yaw={-30} lookAt={500} emo="stern" A={{sh: 88, el: 5, hand: 'point'}} />
      <T lines={['КӨЛ', 'ЕМЕС!']} accent={1} x={80} y0={140} maxW={620} />
      <Badge />
      <Vignette id="tcv" k={1.2} />
    </g>}
  </svg></AbsoluteFill>; };
