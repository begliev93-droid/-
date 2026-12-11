import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from './lib/fonts';
import {Ayaz, Khan, Berdibek, Tokbai, Zhaqyp, Erbol, Zhaken, Guard, Villager} from './lib/ayaz/cast';
const N: React.FC<{x: number; t: string}> = ({x, t}) => <text x={x} y={1050} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={30} fill="#3A2A1E">{t}</text>;
export const LabAyaz: React.FC<{v?: number}> = ({v = 0}) => { loadFonts(); return <AbsoluteFill style={{background: '#EADFC8'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <rect y={1000} width={1920} height={80} fill="#CDBF9F" />
  {v === 0 && <g>
    <Ayaz x={130} y={1000} s={1.45} item="staff" />
    <Ayaz v="ayazBi" name="ab" x={340} y={1000} s={1.45} expr="calm" />
    <Khan x={560} y={1000} s={1.5} expr="stern" />
    <Khan v="khanDis" name="kd" x={780} y={1000} s={1.5} />
    <Berdibek x={990} y={1000} s={1.48} expr="sly" item="rosary" ua={30} el={70} hand="grip" />
    <Tokbai x={1200} y={1000} s={1.36} expr="angry" />
    <Zhaqyp x={1390} y={1000} s={1.3} item="cane" ua={20} el={-10} hand="grip" expr="sad" />
    <Erbol x={1560} y={1000} s={1.42} item="bridle" />
    <Zhaken x={1760} y={1000} s={1.4} expr="sly" />
    {['Аяз', 'Аяз би', 'Хан', 'Хан (жолаушы)', 'Бердібек', 'Тоқбай', 'Жақып', 'Ербол', 'Жәкен'].map((t, i) => <N key={i} x={[130, 340, 560, 780, 990, 1200, 1390, 1560, 1760][i]} t={t} />)}
  </g>}
  {v === 1 && <g>
    {[['ayaz', 'calm'], ['khan', 'stern'], ['berdibek', 'sly'], ['tokbai', 'angry'], ['zhaqyp', 'sad'], ['zhaken', 'shock']].map(([k, e], i) => { const C = {ayaz: Ayaz, khan: Khan, berdibek: Berdibek, tokbai: Tokbai, zhaqyp: Zhaqyp, zhaken: Zhaken}[k]!; const cx = 320 + (i % 3) * 640, cy = 280 + Math.floor(i / 3) * 540;
      return <svg key={k} x={(i % 3) * 640} y={Math.floor(i / 3) * 540} width={640} height={540} viewBox={`${-320} ${-300} 640 540`}><rect x={-320} y={-300} width={640} height={540} fill={i % 2 ? '#E2D4B8' : '#EADFC8'} /><g transform="scale(3.2) translate(-5,405)"><C x={0} y={0} s={1} expr={e as any} talk={i === 5 ? 0.7 : 0} /></g></svg>; })}
  </g>}
</svg></AbsoluteFill>; };
