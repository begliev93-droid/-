import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ShotCtx} from './lib/ctx';
import {Anansi, Ntikuma, Aso, Nyame, Osebo, Onini, Pot} from './lib/cast6';
// референс персонажей сериала «Өрмекші Ананси» для превью
export const Lab: React.FC = () => <ShotCtx.Provider value={{from: 0, dur: 30, lang: 'kk', env: []}}><AbsoluteFill style={{background: '#FFF8EC'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <Anansi x={330} y={1000} s={1.25} expr="smug" pose="hug" item="pot" potGlow={1} />
  <Ntikuma x={700} y={1000} s={1.2} expr="happy" pose="wave" />
  <Aso x={980} y={1000} s={1} expr="neutral" facing={-1} />
  <Osebo x={1500} y={1000} s={1} expr="angry" facing={-1} />
  <Nyame x={1500} y={330} s={0.6} smile={0.4} />
  <Onini x={900} y={420} s={0.6} mode="coil" />
  <Pot x={1150} y={500} s={0.9} glow={1} />
</svg></AbsoluteFill></ShotCtx.Provider>;
