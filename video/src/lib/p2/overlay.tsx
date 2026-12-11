// экрандағы жазулар: кейіпкердің аты (алғаш көрінгенде), диктордың кілт сөздері (кинетикалық типография)
import React from 'react';
import {useCurrentFrame, Easing, interpolate} from 'remotion';
import {clamp} from './motion';

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
// Кейіпкер аты: төменгі сол/оң жақта, түсті жолақ + рөлі. at — кадр, dur — ұзақтығы
export const NameTag: React.FC<{name: string; role?: string; at?: number; dur?: number; x?: number; y?: number; c?: string; align?: 'left' | 'right'}> = ({name, role, at = 6, dur = 110, x = 90, y = 860, c = '#E8A13A', align = 'left'}) => {
  const f = useCurrentFrame() - at; if (f < 0 || f > dur) return null; const k = ease(f, 0, 14) * (1 - ease(f, dur - 12, dur));
  const w = Math.max(name.length * 34, (role ?? '').length * 17) + 90; const sx = align === 'left' ? x : 1920 - x - w;
  return <g opacity={k} transform={`translate(${sx + (1 - k) * (align === 'left' ? -60 : 60)},${y})`}>
    <rect x={0} y={0} width={w} height={role ? 112 : 78} rx={14} fill="#16100C" opacity={0.82} />
    <rect x={0} y={0} width={10} height={role ? 112 : 78} rx={4} fill={c} />
    <text x={34} y={54} fontFamily="Rubik" fontWeight={900} fontSize={46} fill="#FFF6E4" letterSpacing={2}>{name}</text>
    {role && <text x={36} y={94} fontFamily="Rubik" fontWeight={500} fontSize={27} fill={c}>{role}</text>}
  </g>;
};
// Кілт сөз: кадрдың бос жерінде үлкен, біртіндеп пайда болады (әр сөз бөлек). at — кадр
export const KeyWord: React.FC<{text: string; at?: number; dur?: number; x?: number; y?: number; size?: number; c?: string; accent?: string; rot?: number; stagger?: number}> = ({text, at = 0, dur = 75, x = 960, y = 180, size = 92, c = '#FFF6E4', accent = '#E8A13A', rot = -2, stagger = 5}) => {
  const f = useCurrentFrame() - at; if (f < 0 || f > dur) return null; const words = text.split(' ');
  const out = 1 - ease(f, dur - 10, dur);
  const pop = 0.7 + 0.3 * ease(f, 0, 10);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${pop})`} opacity={out}>
    <text textAnchor="middle" y={size * 0.35} fontFamily="Rubik" fontWeight={900} fontSize={size} stroke="#16100C" strokeWidth={size * 0.12} paintOrder="stroke" strokeLinejoin="round">
      {words.map((wd, i) => <tspan key={i} fill={i === words.length - 1 ? accent : c} fillOpacity={ease(f, i * stagger, i * stagger + 9)} strokeOpacity={ease(f, i * stagger, i * stagger + 9)}>{(i ? ' ' : '') + wd}</tspan>)}</text>
    <rect x={-clamp(f * 40, 0, text.length * size * 0.33)} y={size * 0.55} width={clamp(f * 80, 0, text.length * size * 0.66)} height={size * 0.08} rx={4} fill={accent} opacity={0.9} />
  </g>;
};
