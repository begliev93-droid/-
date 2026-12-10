// превью сборника «Ер Төстік — 5 бөлім» (1280x720)
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from './lib/theme';
import {loadFonts} from './lib/fonts';
import {fitSize} from './lib/Cards';
const Txt: React.FC<{lines: string[]; x?: number; maxW?: number}> = ({lines, x = 44, maxW = 560}) => { const fs = Math.min(...lines.map((l) => fitSize(l, maxW, 150)));
  return <>{lines.map((l, i) => <text key={i} x={x} y={34 + fs * 0.85 + i * fs * 1.0} fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === 1 ? C.gold : C.cream} stroke={C.ink} strokeWidth={fs * 0.16} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-3 ${x} ${100 + i * fs})`}>{l}</text>)}</>; };
const Badge: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => <g transform={`translate(${x},${y}) rotate(-3)`}><rect x={0} y={-46} width={text.length * 27 + 50} height={80} rx={22} fill="#D7262E" stroke={C.ink} strokeWidth={8} /><text x={25} y={14} fontFamily="Rubik" fontWeight={900} fontSize={44} fill="#FFFFFF">{text}</text></g>;
export const ThumbErt: React.FC<{v: 'A' | 'B'}> = ({v}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: C.ink}}>
    {v === 'A' && <><Img src={staticFile('thumb/ert/e5.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <AbsoluteFill style={{background: 'linear-gradient(160deg, rgba(20,18,46,0.75) 0%, rgba(20,18,46,0.0) 45%)'}} /></>}
    {v === 'B' && <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 700, height: 720, overflow: 'hidden'}}><Img src={staticFile('thumb/ert/e1.jpg')} style={{position: 'absolute', height: 720, left: -560}} /></div>
      {[2, 3, 4, 5].map((n, i) => <div key={n} style={{position: 'absolute', left: 700 + (i % 2) * 290, top: (Math.floor(i / 2)) * 360, width: 290, height: 360, overflow: 'hidden', border: `6px solid ${C.ink}`, boxSizing: 'border-box'}}><Img src={staticFile(`thumb/ert/e${n}.jpg`)} style={{position: 'absolute', height: 360, left: -260}} /></div>)}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,18,46,0.7) 0%, rgba(20,18,46,0.0) 40%)'}} /></>}
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute'}}>
      <Txt lines={['ЕР ТӨСТІК', 'ТОЛЫҚ ЕРТЕГІ']} />
      <Badge x={50} y={650} text="5 БӨЛІМ · 75 МИНУТ" />
    </svg></AbsoluteFill>; };
