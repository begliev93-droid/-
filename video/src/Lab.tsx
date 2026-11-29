import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cave, SnakePalace, LiftMountain, Lake, Oba, Foam, TripleRope} from './lib/scenery3';
import {BapyKhan, Epti, Zhelayaq, Saqqulaq, Tausogar, Koltauysar, Qyragy, TemirKhan, KesheKhan, Mystan, Snake, Magpie, UKid} from './lib/cast3';
import {ShotCtx} from './lib/ctx';
export const Lab: React.FC = () => <ShotCtx.Provider value={{from: 0, dur: 30, lang: 'kk', env: []}}><AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Cave open />
  <SnakePalace x={1600} y={640} s={0.6} /><Oba x={250} y={650} s={0.5} /><LiftMountain x={1000} y={420} s={0.5} /><Lake x={1450} y={800} w={600} level={0.6} /><Foam x={1450} y={780} color="#C0392B" k={0.6} />
  <TripleRope x={300} y={1040} w={400} broken={2} />
  <BapyKhan x={120} y={1000} scale={0.9} /><Epti x={300} y={1000} scale={0.9} /><Zhelayaq x={480} y={1000} scale={0.9} stones /><Saqqulaq x={660} y={1000} scale={0.9} /><Tausogar x={880} y={1000} scale={0.8} />
  <Koltauysar x={1100} y={1000} scale={0.9} /><Qyragy x={1280} y={1000} scale={0.9} /><TemirKhan x={1460} y={1000} scale={0.9} /><KesheKhan x={1640} y={1000} scale={0.9} /><Mystan x={1800} y={1000} scale={0.9} />
  <Snake x={700} y={720} s={0.5} color="#2A2A2A" spots="#E8E8E8" /><Snake x={1100} y={720} s={0.5} color="#D9B23A" rise={80} hiss /><Magpie x={200} y={380} /><Magpie x={360} y={380} facing={-1} /><UKid n={1} x={1880} y={760} scale={0.6} />
</svg></AbsoluteFill></ShotCtx.Provider>;
