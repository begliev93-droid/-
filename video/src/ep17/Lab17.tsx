// ақ киіз көтеру калибровкасы: v=1..6 (grab/lift кезеңдері) + тор; v=11..16 — сол кезеңдер торсыз
import React from 'react';
import {Raise} from './shotsA';
export const Lab17: React.FC<{v: number}> = ({v: v0}) => { const v = v0 > 10 ? v0 - 10 : v0; const grid = v0 <= 10; return <svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <Raise grab={[0, 0.5, 1, 1, 1, 1][v - 1] ?? 1} lift={[0, 0, 0, 0.3, 0.65, 1][v - 1] ?? 0} id={'lb' + v} />
  {grid && Array.from({length: 11}).map((_, i) => <g key={i}><path d={`M 0 ${i * 100} H 1920`} stroke="#f00" strokeWidth={1} opacity={0.5} /><text x={4} y={i * 100 - 4} fontSize={22} fill="#f00">{i * 100}</text></g>)}
  {grid && Array.from({length: 20}).map((_, i) => <g key={'x' + i}><path d={`M ${i * 100} 0 V 1080`} stroke="#00f" strokeWidth={1} opacity={0.3} /><text x={i * 100 + 4} y={1074} fontSize={18} fill="#00f">{i * 100}</text></g>)}
</svg>; };
