// ep20 ортақ: кейіпкерлер, s2 кітапханасы, қол заттары
import React from 'react';
export * from './cast20';
export {Y, SC} from '../ep15/common15';
export {Ride20} from '../lib/s2/ride';
export {Horse20} from '../lib/s2/horse';
export {Light20, Yurt20, Tu20, Dust20} from '../lib/s2/world';
export {Map20} from '../lib/s2/map';
export {Folk} from '../ep14/kosh14';
export {Staff} from '../ep18/sets18';
export {Whip} from '../ep15/shotsA';
// күрек (ағаш сап, темір жүзі): қолда ұстағанда сабы білекпен бір сызықта
export const Spade: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => <g transform={`rotate(${r}) scale(${s})`}>
  <path d="M -5 -120 L 5 -120 L 5 150 L -5 150 Z" fill="#8A6438" stroke="#3A2414" strokeWidth={2} /><path d="M -14 -126 L 14 -126 L 10 -116 L -10 -116 Z" fill="#6A4A2A" stroke="#3A2414" strokeWidth={2} />
  <path d="M -26 150 L 26 150 L 30 230 Q 0 260 -30 230 Z" fill="#8E949C" stroke="#2A2A2A" strokeWidth={2.4} /><path d="M -14 160 L -16 228" stroke="#C8CED6" strokeWidth={3} /></g>;
// кілт (Сайрам қақпасының): ұзын темір
export const Key: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => <g transform={`rotate(${r}) scale(${s})`}><circle cx={0} cy={0} r={18} fill="none" stroke="#B8963A" strokeWidth={7} /><path d="M 0 18 L 0 120" stroke="#B8963A" strokeWidth={8} /><path d="M 0 100 L 18 100 M 0 116 L 22 116" stroke="#B8963A" strokeWidth={7} /></g>;
// дорба (асық салатын)
export const Pouch: React.FC<{s?: number; empty?: boolean}> = ({s = 1, empty}) => <g transform={`scale(${s})`}><path d="M -16 0 Q -24 36 -14 50 Q 0 58 14 50 Q 24 36 16 0 Z" fill="#8A5A2A" stroke="#3A2010" strokeWidth={2} transform={empty ? 'scale(1,0.7)' : undefined} /><path d="M -14 4 Q 0 10 14 4" stroke="#3A2010" strokeWidth={3} fill="none" /></g>;
export const Asyq: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#EADCC0'}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M -12 -8 Q -16 0 -12 8 Q 0 12 12 8 Q 16 0 12 -8 Q 0 -12 -12 -8 Z" fill={c} stroke="#6A5A3A" strokeWidth={1.6} /><path d="M -6 -4 Q 0 0 -6 4 M 6 -4 Q 0 0 6 4" stroke="#8A7A5A" strokeWidth={1.4} fill="none" /></g>;
