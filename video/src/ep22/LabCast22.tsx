import React from 'react';
import {Shigai, Tauekel, Esim, Abdolla, Baba, Erbol, Zhomart58, Ulzhan73, Esen80, Bakai, Bi, Guard, BukharaW} from './cast22';
const N: [React.FC<any>, string][] = [[Shigai, 'Шығай'], [Tauekel, 'Тәуекел'], [Esim, 'Есім'], [Abdolla, 'Абдолла'], [Baba, 'Баба'], [Erbol, 'Ербол'], [Zhomart58, 'Жомарт'], [Ulzhan73, 'Ұлжан'], [Esen80, 'Есен'], [Bakai, 'Бақай'], [Bi, 'Би']];
export const LabCast22: React.FC<{v?: number}> = ({v = 0}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#D8C8A0" />
  {v === 0 ? N.map(([C, n], i) => <g key={i}><C x={110 + (i % 6) * 330} y={480 + Math.floor(i / 6) * 520} s={0.95} yaw={20} emo="neutral" /><text x={110 + (i % 6) * 330} y={520 + Math.floor(i / 6) * 520} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily="Rubik">{n}</text></g>)
    : <g>{N.slice(0, 6).map(([C], i) => <g key={i} transform={`translate(${160 + i * 320},1500) scale(3.2) translate(-0,-0)`}><C x={0} y={0} s={1} yaw={10} emo="neutral" /></g>)}</g>}
  {v === 0 && <g><Guard i={1} x={1780} y={1000} s={0.9} yaw={-30} /><Guard i={2} x={1600} y={1000} s={0.9} yaw={30} bukhara /><BukharaW i={3} x={1450} y={1000} s={0.9} yaw={-20} /></g>}
</svg>;
