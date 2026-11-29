import React from 'react';
import {Rider, HorseProps} from '../lib/animals';
import {Tostik} from '../lib/cast';
import {Epti, Zhelayaq, Saqqulaq, Tausogar, Koltauysar, Qyragy} from '../lib/cast3';
import {Expr, Pose} from '../lib/Puppet';
export const SH: Omit<HorseProps, 'x' | 'y'> = {name: 'shal', color: '#8B4A22', mane: '#F2EEE6', tail: '#F2EEE6', saddle: true};
export const Hero: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; walk?: number; gallop?: number; talk?: number; expr?: Expr; pose?: Pose; look?: number; neigh?: boolean}> = ({x, y, s = 0.8, facing = 1, walk, gallop, talk, expr = 'determined', pose = 'sit', look, neigh}) =>
  <Rider horse={{...SH, x, y, scale: s, facing, walk, gallop, talk, neigh}} rider={<Tostik x={0} y={0} pose={pose} armor bowBack expr={expr} look_={look} />} />;
// команда: первые n друзей (порядок появления) идут/стоят рядом
export const Team: React.FC<{n: number; x: number; y: number; gap?: number; s?: number; pose?: Pose; expr?: Expr; facing?: 1 | -1; talkId?: string}> = ({n, x, y, gap = 170, s = 0.85, pose = 'stand', expr = 'happy', facing = 1, talkId}) => {
  const list = [
    (k: number) => <Epti key="e" x={x - k * gap} y={y} scale={s} pose={pose} expr={expr} facing={facing} talk={talkId === 'epti'} />,
    (k: number) => <Zhelayaq key="z" x={x - k * gap} y={y} scale={s} pose={pose} expr={expr} facing={facing} talk={talkId === 'zhelayaq'} />,
    (k: number) => <Saqqulaq key="s" x={x - k * gap} y={y} scale={s} pose={pose} expr={expr} facing={facing} talk={talkId === 'saqqulaq'} />,
    (k: number) => <Tausogar key="t" x={x - k * gap} y={y} scale={s * 0.85} pose={pose} expr={expr} facing={facing} talk={talkId === 'tausogar'} />,
    (k: number) => <Koltauysar key="k" x={x - k * gap} y={y} scale={s} pose={pose} expr={expr} facing={facing} talk={talkId === 'koltauysar'} />,
    (k: number) => <Qyragy key="q" x={x - k * gap} y={y} scale={s} pose={pose} expr={expr} facing={facing} talk={talkId === 'qyragy'} />,
  ];
  return <g>{list.slice(0, n).map((fn, i) => fn(i))}</g>;
};
