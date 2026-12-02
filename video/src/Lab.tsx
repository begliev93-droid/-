import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Steppe} from './lib/scenery';
import {Camel} from './lib/animals';
import {PitInside, PitTop, Spring, TallGrass, FeatherFire} from './lib/scenery5';
import {OldTostik, Elik, Herd, BlackChest, NineChests, ChickFlock, Besik, Belt, Flint, Sparks, Stone, Oramal} from './lib/cast5';
import {Shoiyn, Kunke} from './lib/cast4';
import {Tostik} from './lib/cast';
import {Shalkuyryk} from './lib/cast2';
import {ShotCtx} from './lib/ctx';
export const Lab: React.FC = () => <ShotCtx.Provider value={{from: 0, dur: 30, lang: 'kk', env: []}}><AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><defs><clipPath id="q"><rect x={0} y={0} width={1920} height={1080} /></clipPath></defs>
  <g transform="scale(0.5)"><g clipPath="url(#q)"><PitInside glow={0.5} /><Tostik x={960} y={1050} scale={1.2} armor rot={-60} expr="sad" /><FeatherFire x={1100} y={900} /></g></g>
  <g transform="translate(960,0) scale(0.5)"><g clipPath="url(#q)"><Steppe /><Spring x={960} y={900} /><TallGrass x0={0} x1={1920} y={1080} /><Herd n={10} x0={200} x1={1700} y={850} s={0.7} drink={1} /><Elik x={1500} y={1000} s={1} dark fat={1} name="qq" /></g></g>
  <g transform="translate(0,540) scale(0.5)"><g clipPath="url(#q)"><Steppe sky="sunset" /><PitTop x={500} y={950} /><Shalkuyryk x={900} y={1000} scale={0.8} saddle /><Belt d="M 900 960 Q 700 1000 560 940" flint={[560, 940]} /><Besik x={1450} y={1000} cry rock /><Shoiyn x={1750} y={1000} scale={0.6} facing={-1} /></g></g>
  <g transform="translate(960,540) scale(0.5)"><g clipPath="url(#q)"><Steppe /><Camel x={500} y={1000} scale={0.9} color="#D9BC8C" kneel={1} /><Camel x={760} y={1000} scale={0.4} color="#F4EEE2" /><OldTostik x={1100} y={1000} scale={1.1} /><Oramal x={1500} y={700} unwind={0.7} /><NineChests x={1500} y={1000} k={3} /><ChickFlock x={1700} y={500} n={9} fly={1} /><Stone k={1} id="st"><Shoiyn x={300} y={1000} scale={0.5} /></Stone><Flint x={1300} y={1000} /><Sparks x={1300} y={1000} at={-5} /></g></g>
</svg></AbsoluteFill></ShotCtx.Provider>;
