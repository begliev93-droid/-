// логотип канала (водяной знак YouTube): 600x600 → 150x150 PNG
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from './lib/fonts';
import {Tostik} from './lib/cast';
const INK = '#1E1B3A';
export const Logo: React.FC<{tx?: number; ty?: number; ts?: number}> = ({tx = 300, ty = 760, ts = 1.8}) => { loadFonts();
  return <AbsoluteFill style={{backgroundColor: 'transparent'}}><svg width={600} height={600} viewBox="0 0 600 600">
    <defs><clipPath id="c"><circle cx={300} cy={300} r={270} /></clipPath>
      <radialGradient id="g" cx="50%" cy="40%" r="60%"><stop offset="0%" stopColor="#FFD873" /><stop offset="100%" stopColor="#E8892B" /></radialGradient></defs>
    <circle cx={300} cy={300} r={290} fill={INK} />
    <circle cx={300} cy={300} r={270} fill="url(#g)" />
    <g clipPath="url(#c)"><g transform={`translate(${tx},${ty}) scale(${ts}) translate(${-tx},${-ty})`}><Tostik x={tx} y={ty} expr="happy" /></g></g>
    <circle cx={300} cy={300} r={270} fill="none" stroke="#F2C14E" strokeWidth={14} />
    <g transform="translate(300,470) rotate(-4)"><rect x={-235} y={-62} width={470} height={124} rx={30} fill="#D7262E" stroke={INK} strokeWidth={14} />
      <text x={0} y={33} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={92} fill="#FFFFFF" letterSpacing={2}>ЖАЗЫЛ</text></g>
  </svg></AbsoluteFill>; };
