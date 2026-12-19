// ep15 «2-бөлім: Бетпақдала» — тік превью 9:16 (TikTok / Shorts)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Vignette} from '../lib/p2/scenery13';
import {Betpaq, Mes, Mirage} from './sets15';
import {Camel2} from '../ep14/props14';
import {AkzholK as Akzhol} from './common15';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C';
const T: React.FC<{lines: string[]; accent?: number; y0?: number; maxW?: number}> = ({lines, accent = 1, y0 = 120, maxW = 600}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 230)));
  return <g>{lines.map((l, i) => <text key={i} x={540} y={y0 + fs * 0.85 + i * fs * 1.04} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 540 ${y0 + i * fs})`}>{l}</text>)}</g>; };
const Badge: React.FC<{y?: number; text?: string}> = ({y = 1800, text = 'ҚАЗАҚ ХАНДЫҒЫ · 2-бөлім'}) => <g transform={`translate(540,${y})`}>
  <rect x={-450} y={-62} width={900} height={96} rx={20} fill={INK} opacity={0.9} /><rect x={-450} y={-62} width={14} height={96} rx={4} fill="#E8A13A" />
  <text x={0} y={6} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={56} fill={CREAM}>{text}</text></g>;
const Wide: React.FC<{cx?: number; children: React.ReactNode}> = ({cx = 960, children}) => { const k = 1920 / 1080;
  return <g transform={`translate(${540 - cx * k},0) scale(${k})`}>{children}</g>; };
export const Thumb15v: React.FC = () => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <Wide cx={800}><Betpaq t="noon" id="v15" horizon={560} heat={1}>
      <Mirage x={760} y={580} w={620} />
      <Camel2 x={980} y={590} s={0.1} facing={-1} load="felt" rope={false} />
    </Betpaq></Wide>
    <circle cx={860} cy={560} r={120} fill="#FFF4D0" opacity={0.85} /><circle cx={860} cy={560} r={220} fill="#FFF4D0" opacity={0.18} />
    <rect width={1080} height={1920} fill="#5A2A06" opacity={0.16} />
    <Akzhol x={540} y={2350} s={3.4} yaw={-10} lookAt={480} pitch={-0.04} emo="scared" A={{sh: 30, el: 100, hand: "hold"}} item={<g transform="scale(0.75)"><Mes r={95} full={0.1} /></g>} />
    <T lines={["СОҢҒЫ", "ЖҰТЫМ?!"]} accent={1} y0={110} />
    <Badge y={1790} text="2-бөлім: БЕТПАҚДАЛА" />
    <Vignette id="v15v" k={1.2} />
  </svg></AbsoluteFill>; };
