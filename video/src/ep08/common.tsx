import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Savanna, Baobab, Drops, Lightning, SkyBg} from '../lib/scenery6';
import {GiantTrunk, Branch, sy} from '../lib/scenery8';
export {Griot, Day} from '../ep06/common';
export {Bush, Speed} from '../ep07/common';
export const Rain: React.FC<{n?: number}> = ({n = 160}) => <Drops x={960} y={-60} w={2400} h={1200} n={n} />;
// вид снизу: гроза, алып баобаб справа
export const Base: React.FC<{children?: React.ReactNode; flash?: number; every?: number; bx?: number; bs?: number; rain?: number}> = ({children, flash = 40, every = 110, bx = 1250, bs = 0.95, rain = 150}) => <Savanna sky="storm" trees={false}><Lightning x={600} at={flash} every={every} /><Baobab x={bx} y={1010} s={bs} night />{children}<Rain n={rain} /></Savanna>;
// вертикальный вид по стволу
export const Tree: React.FC<{up: number; children?: React.ReactNode; flash?: number; broken?: number; rain?: number; branches?: boolean}> = ({up, children, flash = 0, broken = 0, rain = 120, branches = true}) => <GiantTrunk up={up} flash={flash} broken={broken}>
  {branches && <><Branch h={450} up={up} d={-1} len={380} /><Branch h={1750} up={up} d={1} /><Branch h={2120} up={up} d={-1} /></>}
  {children}<Rain n={rain} /></GiantTrunk>;
// нить с висящим горшком
export const Hang: React.FC<{x: number; y: number; len: number; sway?: number; children?: React.ReactNode}> = ({x, y, len, sway = 1, children}) => { const f = useCurrentFrame(); const a = Math.sin(f * 0.07) * 8 * sway; const r = (a * Math.PI) / 180; const x2 = x + Math.sin(r) * len, y2 = y + Math.cos(r) * len;
  return <g><line x1={x} y1={y} x2={x2} y2={y2} stroke="#F4F4F4" strokeWidth={4} /><g transform={`translate(${x2},${y2})`}>{children}</g></g>; };
export const Flash: React.FC<{at: number; dur?: number; k?: number}> = ({at, dur = 10, k = 0.85}) => { const f = useCurrentFrame(); if (f < at || f > at + dur) return null; return <rect x={-800} y={-800} width={3520} height={2700} fill="#FFFFFF" opacity={k * (1 - (f - at) / dur)} />; };
export const Bolt: React.FC<{x: number; y0?: number; y1: number; at: number; dur?: number}> = ({x, y0 = -100, y1, at, dur = 8}) => { const f = useCurrentFrame(); if (f < at || f > at + dur) return null; const m = (y1 - y0) / 4;
  return <path d={`M ${x + 40} ${y0} L ${x - 40} ${y0 + m} L ${x + 30} ${y0 + 2 * m} L ${x - 30} ${y0 + 3 * m} L ${x} ${y1}`} stroke="#FFF8B0" strokeWidth={18} fill="none" strokeLinejoin="round" />; };
export {sy, SkyBg};
