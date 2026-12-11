import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ayaz2, Khan2, Tokbai2, Daulet, Kulmyrza, Sarsen, Zharshy, Qyzmetshi, Wife, Kid, Guard2} from '../lib/p2/cast13';
export const LabCast: React.FC<{v?: number}> = ({v = 0}) => { const f = useCurrentFrame();
  const row = [Khan2, Ayaz2, Kulmyrza, Sarsen, Tokbai2, Daulet, Zharshy, Qyzmetshi, Wife, Guard2];
  const names = ['Хан', 'Аяз би', 'Құлмырза', 'Сәрсен', 'Тоқбай', 'Дәулет', 'Жаршы', 'Қызметші', 'Сәрсеннің әйелі', 'Жасауыл'];
  const yaw = [20, 30, -25, 35, 15, 40, -30, 25, 20, 10][v ? 0 : 0];
  return <AbsoluteFill style={{background: 'linear-gradient(#8FC4D8,#E8D6A8)'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    <rect y={760} width={1920} height={320} fill="#C9A66A" />
    {row.map((C, i) => <g key={i}><C x={110 + i * 190} y={900} s={1.25} yaw={v === 1 ? [0, 0] [0] : [20, 30, -25, 35, 15, 40, -30, 25, 20, 10][i] * (v === 2 ? -1 : 1)} name={names[i]} />
      <text x={110 + i * 190} y={960} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={24} fill="#2A1E14">{names[i]}</text></g>)}
    <Kid n={1} x={1700} y={1040} s={1.25} yaw={30} /><Kid n={2} x={1790} y={1040} s={1.25} yaw={-20} /><Kid n={3} x={1860} y={1040} s={1.25} yaw={10} />
  </svg></AbsoluteFill>; };
