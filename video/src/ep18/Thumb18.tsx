// превью ep18 «Қазақ хандығы. 5-бөлім: Сауран»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {SauranOut, KarizCut, Qylysh} from './sets18';
import {Erenshi, Buryndyq, Bekbolat, Qarabai, Akzhol, Ride} from './common18';
import {Raise} from '../ep17/shotsA';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 5</text></g>;
const zoom = (s: number, cx: number, cy: number) => `translate(960,540) scale(${s}) translate(${-cx},${-cy})`;
export const Thumb18: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <g transform={zoom(1.35, 1060, 560)}><SauranOut t="sunset" id="ta" gate={0}>
        <Ride who={Erenshi} x={1350} y={1010} s={0.78} facing={-1} name="ta" horse={{coat: '#E8E0D0', mane: '#8A8070', head: 10}} p={{item: <Qylysh glint={1} />, emo: 'determined', lookAt: 600, A: {sh: 160, el: 10, hand: 'hold'}}} />
      </SauranOut></g>
      <T lines={['ҚЫЛЫШПЕН', 'БЕ?!']} accent={1} x={60} y0={40} maxW={760} />
      <Badge />
      <Vignette id="tav" k={1.1} />
    </g>}
    {v === 'B' && <g>
      <KarizCut id="tb" label={false} />
      <T lines={['ЖЕР АСТЫНДАҒЫ', 'ӨЗЕН!']} accent={1} x={60} y0={30} maxW={820} />
      <Badge x={1180} />
      <Vignette id="tbv" k={1.1} />
    </g>}
    {v === 'C' && <g>
      <g transform={zoom(1.25, 960, 600)}><Raise id="tc" lift={1} cheer={0} center={Buryndyq} four={[Erenshi, Bekbolat, Qarabai, Akzhol]} kerey={{emo: 'joy', A: {sh: 150, el: 20, ab: 20, hand: 'open'}}} /></g>
      <T lines={['ЖАҢА', 'ХАН!']} accent={1} x={60} y0={40} maxW={520} />
      <Badge x={1180} />
      <Vignette id="tcv" k={1.1} />
    </g>}
  </svg></AbsoluteFill>; };
