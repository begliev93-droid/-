import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../lib/theme';
import {lerp, pop} from '../lib/util';
export {lerp, pop};
// большая цифра/надпись в кадре (минимум текста — только числа/годы)
export const Big: React.FC<{x: number; y: number; t: string; at?: number; size?: number; color?: string; rot?: number}> = ({x, y, t, at = 0, size = 160, color = '#FFD23F', rot = -4}) => { const f = useCurrentFrame(); if (f < at) return null; const k = pop(f, at, 12);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={size} fill={color} stroke={OUT} strokeWidth={size * 0.09} paintOrder="stroke">{t}</text></g>; };
export const Bubble: React.FC<{x: number; y: number; t: string; at?: number; s?: number}> = ({x, y, t, at = 0, s = 1}) => { const f = useCurrentFrame(); if (f < at) return null; const k = pop(f, at, 10);
  return <g transform={`translate(${x},${y}) scale(${k * s})`}><path d="M -110 -70 Q -110 -110 -70 -110 L 70 -110 Q 110 -110 110 -70 L 110 10 Q 110 50 70 50 L 0 50 L -30 90 L -30 50 L -70 50 Q -110 50 -110 10 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={7} /><text y={-10} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={90} fill={OUT}>{t}</text></g>; };
export const Frame: React.FC<{color?: string; k?: number}> = ({color = '#000', k = 0.5}) => <rect x={0} y={0} width={1920} height={1080} fill="none" stroke={color} strokeWidth={160} opacity={k} />;
export const Sepia: React.FC<{k?: number}> = ({k = 0.25}) => <rect x={-600} y={-600} width={3120} height={2400} fill="#E6C48A" opacity={k} style={{mixBlendMode: 'multiply'}} />;
// фото-рамка (воспоминание)
export const Photo: React.FC<{x: number; y: number; s?: number; rot?: number; children: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-230} y={-200} width={460} height={420} fill="#FFFDF6" stroke={OUT} strokeWidth={6} /><svg x={-200} y={-170} width={400} height={320} viewBox="0 0 400 320"><rect width={400} height={320} fill="#9ED7F0" />{children}</svg></g>;
