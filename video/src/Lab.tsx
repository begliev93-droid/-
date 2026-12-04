import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ShotCtx} from './lib/ctx';
import {Anansi, Ntikuma, Aso, Nyame, Osebo, Onini, Swarm, Nest, Pot, Gourd, Kente, TalkDrum, Villager, PalmBranch, WisdomSpark, NightEyes, Forget, BigHand} from './lib/cast6';
import {Village, Forest, Heaven, River, Savanna, PitTrap, Campfire, Fireflies, Baobab} from './lib/scenery6';
const Q: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <g transform={`translate(${x},${y}) scale(0.5)`}><g clipPath="url(#q)">{children}</g></g>;
export const Lab: React.FC = () => <ShotCtx.Provider value={{from: 0, dur: 30, lang: 'kk', env: []}}><AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><defs><clipPath id="q"><rect x={0} y={0} width={1920} height={1080} /></clipPath></defs>
  <Q x={0} y={0}><Village><Anansi x={700} y={1000} s={1.1} expr="smug" pose="point" item="banana" /><Aso x={1150} y={1000} s={1} expr="neutral" facing={-1} /><Ntikuma x={1450} y={1010} s={1} expr="happy" facing={-1} /></Village></Q>
  <Q x={960} y={0}><Heaven><Nyame x={960} y={420} s={0.9} smile={0.5} /><Pot x={960} y={940} s={0.9} glow={1} /><Anansi x={450} y={1000} s={0.8} expr="shock" pose="armsUp" /></Heaven></Q>
  <Q x={0} y={540}><River><Onini x={1500} y={900} len={1100} mode="line" ties={1} talk expr="angry" /><PalmBranch x={380} y={960} len={1200} /><Anansi x={300} y={1080} s={0.7} pose="tie" expr="sneaky" /><Nest x={1600} y={150} s={0.6} /><Swarm x={1500} y={300} n={14} r={160} /></River></Q>
  <Q x={960} y={540}><Forest night><Osebo x={900} y={1000} s={1.1} pose="walk" expr="angry" /><NightEyes x={1600} y={500} /><Campfire x={300} y={1000} /><Villager who="griot" x={500} y={1000} pose="point" /><Kente x={1700} y={1000} w={300} h={200} /><TalkDrum x={1450} y={1000} /><Fireflies /></Forest></Q>
</svg></AbsoluteFill></ShotCtx.Provider>;
