import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Steppe} from './lib/scenery';
import {Cave} from './lib/scenery3';
import {IronPalace, Woodpile, Flames, Storm} from './lib/scenery4';
import {TemirQyzy, Kunke, Shoiyn, StoneWitch, Baiterek, Chick, Aidahar, Samuryq, Feather} from './lib/cast4';
import {Tostik} from './lib/cast';
import {ShotCtx} from './lib/ctx';
export const Lab: React.FC = () => <ShotCtx.Provider value={{from: 0, dur: 30, lang: 'kk', env: []}}><AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Cave open />
  <g transform="translate(-200,0) scale(0.5)"><IronPalace x={700} y={1500} heat={0.6} /><Woodpile x={300} y={1500} /><Flames x={700} y={1500} w={900} /></g>
  <Baiterek x={1000} y={1060} s={0.75} /><Chick x={960} y={300} s={0.5} open name="c1" /><Chick x={1060} y={300} s={0.5} name="c2" facing={-1} />
  <Aidahar x={1150} y={850} s={0.5} rot={-70} />
  <Samuryq x={1550} y={700} s={0.55} wingsOpen={1} talk={0.5} />
  <TemirQyzy x={180} y={1030} scale={0.8} /><Kunke x={330} y={1030} scale={0.8} /><Shoiyn x={560} y={1030} scale={0.55} expr="angry" /><StoneWitch x={760} y={1030} s={0.6} /><Feather x={1850} y={1000} s={0.6} glow />
  <Tostik x={1300} y={1050} scale={0.6} armor bowBack />
</svg></AbsoluteFill></ShotCtx.Provider>;
