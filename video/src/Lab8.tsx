import React from 'react';
import {AbsoluteFill} from 'remotion';
import {GiantTrunk, Branch, NyameEye, sy} from './lib/scenery8';
import {Anansi, Onini, Osebo} from './lib/cast6';
// проверка декораций ep08: up — через props
export const Lab8: React.FC<{up: number; eye?: boolean}> = ({up, eye}) => <AbsoluteFill style={{backgroundColor: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  {eye ? <><rect width={1920} height={1080} fill="#3A4256" /><NyameEye x={960} y={500} s={1.2} /></> :
  <GiantTrunk up={up}><Branch h={1700} up={up} d={1} /><Branch h={2100} up={up} d={-1} /><Anansi x={900} y={sy(up * 2400 + 100, up)} s={0.5} pose="climb" item="pot" potGlow={1} expr="determined" /><Onini x={1150} y={sy(1700, up)} s={0.5} mode="hang" /><Osebo x={500} y={sy(0, up)} s={0.7} pose="sit" /></GiantTrunk>}
</svg></AbsoluteFill>;
