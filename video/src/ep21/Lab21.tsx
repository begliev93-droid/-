// ep21 тест: v = үлгі*1000 + кадр. 1 — 3D айналу, 2 — төбеден әскер, 3 — биіктен әскер, 4 — ат түстері
import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {Horse20} from '../lib/s2/horse';
import {Ride20} from '../lib/s2/ride';
import {Light20, Yurt20, Tu20} from '../lib/s2/world';
import {Stage3, Back3, scatter, kf3, Cam3, O3} from '../lib/s3/orbit';
import {army3, TopArmy, AerialField, COATS3} from '../lib/s3/army';
import {Syrym47, Esen20, Qasym} from '../ep20/cast20';
const V1: React.FC = () => { const f = useCurrentFrame(); const cam: Cam3 = {ang: kf3(f, [[0, -35], [300, 35]]), dist: 1500, h: 330, cz: 0};
  const objs: O3[] = [...scatter(240, 2600, 3),
    {X: -200, Z: 0, hd: 150, r: (p) => <Syrym47 x={p.x} y={p.y} s={p.k * 1.0} yaw={p.yaw} emo="calm" />},
    {X: 220, Z: 60, hd: 210, r: (p) => <Esen20 x={p.x} y={p.y} s={p.k * 1.0} yaw={p.yaw} emo="think" />},
    {X: 700, Z: 500, hd: 90, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><Horse20 x={p.x} y={p.y} s={p.k * 0.9} facing={p.fc} coat="#E4E0D8" dapple name="h1" /></g>},
    {X: -800, Z: 700, hd: 60, r: (p) => <g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><Horse20 x={p.x} y={p.y} s={p.k * 0.9} facing={p.fc} coat="#5A3A26" pinto={1} gait="graze" name="h2" /></g>},
    {X: 0, Z: 1800, r: (p) => <Yurt20 x={p.x} y={p.y} s={p.k * 1.6} orda smoke />},
    {X: -1300, Z: 2200, r: (p) => <Yurt20 x={p.x} y={p.y} s={p.k * 1.4} smoke />},
    {X: 1200, Z: 2000, r: (p) => <Yurt20 x={p.x} y={p.y} s={p.k * 1.4} band="#2A6A8A" />},
    {X: 500, Z: 1400, r: (p) => <Tu20 x={p.x} y={p.y} s={p.k * 1.2} />}];
  return <><Back3 cam={cam} id="b1" t="gold" mount="snow" /><Stage3 cam={cam} objs={objs} /><Light20 id="l1" t="gold" sun={[1500, 260]} haze={0.2} /></>; };
const V2: React.FC = () => { const f = useCurrentFrame(); const rot = kf3(f, [[0, -14], [300, 6]]), z = kf3(f, [[0, 1.5], [300, 2.1]]);
  return <g transform={`translate(960,540) scale(${z}) rotate(${rot}) translate(${-f * 3 * 0.85 - 200},0)`}>
    <AerialField id="af" g="gold" river="M -3000 900 Q -1000 500 0 800 Q 1200 1100 3000 700" />
    <TopArmy x={300} y={-120} rows={16} cols={7} dx={46} dy={120} v={3} flagEvery={30} seed={2} />
    <TopArmy x={-500} y={300} rows={14} cols={6} dx={46} dy={120} v={3} flagEvery={30} seed={3} flag="#B82A2A" />
  </g>; };
const V3: React.FC = () => { const f = useCurrentFrame(); const cam: Cam3 = {ang: kf3(f, [[0, 20], [300, -10]]), dist: 2600, h: 1300, cz: 0, hy: 330};
  const objs: O3[] = [...scatter(300, 4000, 5), ...army3({X: 0, Z: 3400, rows: 8, cols: 16, dx: 300, dz: 420, hd: 90, vx: 12, f, flagEvery: 25}), ...army3({X: -600, Z: 7400, rows: 8, cols: 18, dx: 300, dz: 420, hd: 90, vx: 12, f, flagEvery: 25, seed: 4})];
  return <><Back3 cam={cam} id="b3" t="gold" mount="blue" /><Stage3 cam={cam} objs={objs} /><Light20 id="l3" t="gold" sun={[1500, 200]} haze={0.35} /></>; };
const V4: React.FC = () => <><rect width={1920} height={1080} fill="#C8B88A" />{COATS3.map((c, i) => <Horse20 key={i} x={250 + (i % 4) * 470} y={330 + Math.floor(i / 4) * 340} s={0.55} coat={c.c} points={c.pts as any} dapple={(c as any).dapple} pinto={(c as any).pinto} mane={(c as any).mane} name={'c' + i} tack={i % 3 ? false : undefined} />)}</>;
export const Lab21: React.FC<{v: number}> = ({v}) => { const k = Math.floor(v / 1000), off = v % 1000;
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Sequence from={45 - off} layout="none">{k === 1 ? <V1 /> : k === 2 ? <V2 /> : k === 3 ? <V3 /> : <V4 />}</Sequence></svg>; };
