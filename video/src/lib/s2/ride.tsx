// 2-маусым: салт атты. Шабандоз ердің ортасында, аяғы үзеңгіде; шабыста алға еңкейеді, ат ырғағымен көтеріледі.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Horse20, Horse20P, horsePose, SEAT, Gait} from './horse';
import type {PersonP} from '../p2/person';
type CP = Omit<PersonP, 'look'>;
export const Ride20: React.FC<{who: React.FC<CP>; x: number; y: number; s?: number; facing?: 1 | -1; gait?: Gait; horse?: Partial<Horse20P>; p?: Partial<CP>; name?: string; rs?: number}> = ({who: W, x, y, s = 1, facing = 1, gait = 'stand', horse = {}, p = {}, name = 'rh', rs = 0.96}) => {
  const f = useCurrentFrame(); const {bob, pitch} = horsePose(f, gait, name, horse.phase ?? 0, horse.speed ?? 1);
  const ps = s * rs; const lean = gait === 'gallop' ? 16 : gait === 'trot' ? 6 : 2;
  // ер ортасы (дене ырғағы мен бұрылысын ескеріп)
  const a = (-pitch * Math.PI) / 180; const sx = SEAT[0] * Math.cos(a) - (SEAT[1] + 320) * Math.sin(a), sy = SEAT[0] * Math.sin(a) + (SEAT[1] + 320) * Math.cos(a) - 320;
  const seatX = x + sx * s * facing, seatY = y + (sy + bob) * s;
  const rb = gait === 'gallop' ? Math.sin(f * 0.5) * 4 : gait === 'trot' ? Math.abs(Math.sin(f * 0.3)) * 6 : 0; // шабандоз аттан сәл кешігеді
  const ry = seatY + 168 * ps - rb * s;
  return <g>
    <Horse20 x={x} y={y} s={s} facing={facing} gait={gait} name={name} reins="up" {...horse} />
    <W x={seatX + 6 * ps * facing} y={ry} s={ps} pose="ride" yaw={72 * facing} shadow={false} lean={lean} A={{sh: 46, el: 62, hand: 'grip'}} B={{sh: 42, el: 66, hand: 'grip'}} {...p} />
    {/* үзеңгі: ерден табанға */}
    <g transform={`translate(${seatX},${seatY}) scale(${s * facing},${s})`}><path d={`M 0 10 L ${40} ${170}`} stroke="#3A2418" strokeWidth={7} /><path d={`M 22 170 Q 40 192 60 170 L 56 160 Q 40 176 26 160 Z`} fill="#A8AEB6" stroke="#1E140E" strokeWidth={2} /></g>
  </g>;
};
