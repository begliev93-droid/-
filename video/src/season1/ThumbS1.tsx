// превью «Қазақ хандығы — 1-маусым, толық фильм» (ep14–ep18 біріккен)
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {fitSize} from '../lib/Cards';
import {Rays} from '../lib/fx';
import {Vignette} from '../lib/p2/scenery13';
import {Land} from '../ep13/sets';
import {Horde} from '../ep14/sets14';
import {Tu} from '../ep14/props14';
import {Kerey, Zhanibek, Ride} from '../ep14/common14';
import {Raise} from '../ep17/shotsA';
const INK = '#16100C', CREAM = '#FFF6E4', GOLD = '#FFC93C', RED = '#C0392B';
const T: React.FC<{lines: string[]; accent?: number; x?: number; anchor?: 'start' | 'middle'; maxW?: number; y0?: number; rot?: number}> = ({lines, accent = 1, x = 70, anchor = 'start', maxW = 860, y0 = 50, rot = -3}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 230)));
  return <g>{lines.map((l, i) => <text key={i} x={x} y={y0 + fs * 0.85 + i * fs * 1.02} textAnchor={anchor} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === accent ? GOLD : CREAM} stroke={INK} strokeWidth={fs * 0.17} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${rot} ${x} ${120 + i * fs})`}>{l}</text>)}</g>; };
// «ТОЛЫҚ ФИЛЬМ» ленточка
const Ribbon: React.FC<{x: number; y: number; w?: number; text?: string; anchor?: 'start' | 'middle'}> = ({x, y, w = 640, text = 'ТОЛЫҚ ФИЛЬМ · 1-МАУСЫМ', anchor = 'start'}) => { const x0 = anchor === 'middle' ? x - w / 2 : x;
  return <g><rect x={x0} y={y - 62} width={w} height={86} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
    <text x={x0 + w / 2} y={y} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={44} fill={CREAM} textLength={w - 60} lengthAdjust="spacingAndGlyphs">{text}</text></g>; };
const Years: React.FC<{x: number; y: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, anchor = 'start'}) =>
  <text x={x} y={y} textAnchor={anchor} fontFamily="Rubik" fontWeight={900} fontSize={64} fill={CREAM} stroke={INK} strokeWidth={11} paintOrder="stroke">1457–1474</text>;
const CARDS: [number, number][] = [[40, 30], [660, 20], [1280, 30], [300, 712], [980, 712]];
export const ThumbS1: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: '#000'}}>
    {v === 'C' && <AbsoluteFill style={{background: 'linear-gradient(180deg,#3A1E10,#16100C)'}}>
      {CARDS.map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 600, height: 338, borderRadius: 18, overflow: 'hidden', border: `8px solid ${GOLD}`, boxShadow: '0 10px 30px rgba(0,0,0,.6)', transform: `rotate(${[-2, 1.5, -1, 2, -1.5][i]}deg)`}}>
        <Img src={staticFile(`s1/c${i + 1}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>)}
    </AbsoluteFill>}
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
    {v === 'A' && <g>
      <Land t="sunset" id="sa" horizon={700} sun={[560, 640]}>
        <Rays x={560} y={620} o={0.3} />
        <Horde y={720} n={90} spread={1900} />
        <Tu x={1890} y={1080} h={900} c="#2E6AB0" />
        <Ride who={Zhanibek} x={1180} y={1120} s={1.35} name="saz" facing={-1} horse={{coat: '#2A1E18', mane: '#151010'}} p={{emo: 'determined', lookAt: 300}} />
        <Ride who={Kerey} x={1640} y={1100} s={1.25} name="sak" facing={-1} horse={{coat: '#E0D8C8', mane: '#6A6458'}} p={{emo: 'proud', lookAt: 300}} />
      </Land>
      <rect width={1920} height={1080} fill="#2A0A06" opacity={0.12} />
      <T lines={['ҚАЗАҚ', 'ХАНДЫҒЫ']} accent={1} x={70} maxW={760} y0={30} />
      <Ribbon x={80} y={560} w={720} />
      <Years x={90} y={680} />
      <Vignette id="sav" k={1.1} />
    </g>}
    {v === 'B' && <g>
      <g transform="translate(960,0) scale(1.3) translate(-960,0)"><Raise id="sb" lift={1} cheer={0} kerey={{emo: 'joy', A: {sh: 150, el: 20, ab: 20, hand: 'open'}}} /></g>
      <rect width={1920} height={1080} fill="#10203A" opacity={0.1} />
      <T lines={['ХАНДЫҚ ҚАЛАЙ ТУДЫ?']} accent={0} x={960} anchor="middle" maxW={1250} y0={10} rot={0} />
      <Ribbon x={960} y={1010} anchor="middle" w={720} />
      <Vignette id="sbv" k={1.0} />
    </g>}
    {v === 'C' && <g>
      {CARDS.map(([x, y], i) => <g key={i} transform={`translate(${x + 70},${y + 80})`}><circle r={50} fill={GOLD} stroke={INK} strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={60} fill={INK}>{i + 1}</text></g>)}
      <text x={960} y={540} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill={CREAM} stroke={INK} strokeWidth={24} paintOrder="stroke" transform="rotate(-2 960 540)">ҚАЗАҚ ХАНДЫҒЫ</text>
      <text x={960} y={665} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={84} fill={GOLD} stroke={INK} strokeWidth={16} paintOrder="stroke" transform="rotate(-2 960 665)">5 БӨЛІМ — 1 ТОЛЫҚ ФИЛЬМ</text>
    </g>}
  </svg></AbsoluteFill>; };
