// превью ep17 «Қазақ хандығы. 4-бөлім: Ақ киіз»
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {Dagger} from '../ep14/props14';
import {Raise} from './shotsA';
import {Edge, SalyqPair} from './shotsB';
import {FeltField} from './sets17';
import {HayStack} from '../ep16/sets16';
import {Akzhol, Toleu, Qarabai, Bekbolat} from './common17';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; x?: number; maxW?: number; y0?: number}> = ({lines, accent = 1, x = 70, maxW = 860, y0 = 50}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 210)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{x?: number; y?: number}> = ({x = 80, y = 960}) => <g transform={`translate(${x},${y})`}>
  <rect x={0} y={-58} width={660} height={84} rx={16} fill={INK} opacity={0.88} /><rect x={0} y={-58} width={12} height={84} rx={4} fill="#E8A13A" />
  <text x={34} y={0} fontFamily="Rubik" fontWeight={900} fontSize={50} fill={CREAM}>ҚАЗАҚ ХАНДЫҒЫ · 4</text></g>;
const zoom = (s: number, cx: number, cy: number) => `translate(960,540) scale(${s}) translate(${-cx},${-cy})`;
export const Thumb17: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {v === 'A' && <g>
      <g transform={zoom(1.75, 760, 420)}><Raise id="ta" lift={1} cheer={0} kerey={{emo: 'determined', lookAt: 1600, A: {sh: 60, el: 40, ab: 20, hand: 'palmUp'}}} /></g>
      <T lines={['ХАН', 'БОЛАСЫҢ', 'БА?!']} accent={2} x={60} y0={40} maxW={620} />
      <Badge />
      <Vignette id="tav" k={1.1} />
    </g>}
    {v === 'B' && <g>
      <g transform={zoom(1.9, 1000, 560)}><Edge id="tb" kosh={false}>
        <Akzhol x={800} y={1010} s={1.15} yaw={30} lookAt={1250} emo="angry" A={{sh: 30, el: 45, hand: 'hold'}} item={<Dagger sheath={false} glint={1} />} />
        <SalyqPair x={1220} sal={{lookAt: 800, emo: 'ashamed'}} />
      </Edge></g>
      <T lines={['КЕК ПЕ,', 'КЕШІРІМ БЕ?']} accent={1} x={60} y0={30} maxW={820} />
      <Badge x={1180} />
      <Vignette id="tbv" k={1.2} />
    </g>}
    {v === 'C' && <g>
      <g transform={zoom(1.45, 1000, 520)}><FeltField id="tc" t="sunset" crowd={false}>
        <HayStack x={1600} y={960} s={0.7} />
        <Qarabai x={760} y={1010} s={1.15} yaw={30} lookAt={1100} pitch={-0.2} emo="laugh" A={{sh: 160, el: 10, hand: 'open'}} B={{sh: 150, el: 15, hand: 'open'}} />
        <Bekbolat x={1360} y={1010} s={1.1} yaw={-30} lookAt={1100} pitch={-0.2} emo="laugh" A={{sh: 160, el: 10, hand: 'open'}} B={{sh: 150, el: 15, hand: 'open'}} />
        <Toleu x={1080} y={560} s={1.15} pose="sitX" yaw={0} emo="scared" A={{sh: 165, el: 10, hand: 'open'}} B={{sh: 165, el: 10, hand: 'open'}} />
      </FeltField></g>
      <T lines={['ТЫМ', 'ЖОҒАРЫ!']} accent={1} x={60} y0={40} maxW={560} />
      <Badge />
      <Vignette id="tcv" k={1.1} />
    </g>}
  </svg></AbsoluteFill>; };
