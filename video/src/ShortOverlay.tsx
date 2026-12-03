import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './lib/theme';
import {loadFonts} from './lib/fonts';
import {fitSize} from './lib/Cards';
// Оверлей для Shorts 1080x1920 (прозрачный): крючок сверху, подпись снизу. Видео 1080x1100 кладётся в y=410..1510.
export const ShortOverlay: React.FC<{hook: string[]; ep: number; name: string}> = ({hook, ep, name}) => {
  loadFonts();
  const fs = Math.min(...hook.map((l) => fitSize(l, 800, 108)));
  return <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      <rect x={0} y={404} width={1080} height={6} fill={C.gold} /><rect x={0} y={1510} width={1080} height={6} fill={C.gold} />
      {hook.map((l, i) => <text key={i} x={540} y={(410 - hook.length * fs * 1.05) / 2 + fs * 0.88 + i * fs * 1.05} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={fs} fill={i === hook.length - 1 ? C.gold : C.cream} stroke={C.ink} strokeWidth={fs * 0.16} paintOrder="stroke" strokeLinejoin="round">{l}</text>)}
      <text x={540} y={1640} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={84} fill={C.cream} stroke={C.ink} strokeWidth={13} paintOrder="stroke" strokeLinejoin="round">ЕР ТӨСТІК · {ep}-бөлім</text>
      <text x={540} y={1740} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={58} fill={C.gold} stroke={C.ink} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">«{name}»</text>
      <text x={540} y={1850} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={50} fill={C.cream} stroke={C.ink} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">Толық бөлім — арнада ▶</text>
    </svg>
  </AbsoluteFill>;
};
