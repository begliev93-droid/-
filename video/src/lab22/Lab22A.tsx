// Сынақ A: қазіргі p2/s2 қуыршақтары + «3D-көлем» сүзгісі (жұмсақ жарық, жылтыр, контур жарығы, жерге көлеңке)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {Horse20} from '../lib/s2/horse';
import {Light20, Yurt20, Tu20} from '../lib/s2/world';
import {Stage3, Back3, scatter, kf3, Cam3, O3} from '../lib/s3/orbit';
import {Syrym47, Esen20} from '../ep20/cast20';

// көлем: альфаны бұлдыратып «биіктік картасы» → диффуз + жылтыр жарық, бастапқы түспен көбейту
export const VolDefs: React.FC<{id: string; az?: number; el?: number}> = ({id, az = 235, el = 50}) => <defs>
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="h" />
    <feDiffuseLighting in="h" surfaceScale="7" diffuseConstant="1.05" lightingColor="#FFF4E2" result="d"><feDistantLight azimuth={az} elevation={el} /></feDiffuseLighting>
    <feComposite in="d" in2="SourceAlpha" operator="in" result="d2" />
    <feBlend in="SourceGraphic" in2="d2" mode="multiply" result="lit" />
    <feSpecularLighting in="h" surfaceScale="7" specularConstant="0.55" specularExponent="22" lightingColor="#FFFFFF" result="s"><feDistantLight azimuth={az} elevation={el + 10} /></feSpecularLighting>
    <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
    <feComposite in="lit" in2="s2" operator="arithmetic" k1="0" k2="1.18" k3="0.45" k4="0" />
  </filter>
</defs>;
const V: React.FC<{on: boolean; id: string}> = ({on, id}) => { const f = useCurrentFrame(); const cam: Cam3 = {ang: kf3(f, [[0, -30], [150, 25]]), dist: 1250, h: 300, cz: 0};
  const W = (el: React.ReactNode) => on ? <g filter={`url(#${id})`}>{el}</g> : <g>{el}</g>;
  const sh = (x: number, y: number, w: number) => on ? <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.16} fill="#2A1A08" opacity={0.35} style={{filter: 'blur(6px)'}} /> : null;
  const objs: O3[] = [...scatter(240, 2600, 3),
    {X: -200, Z: 0, hd: 150, r: (p) => <g>{sh(p.x, p.y, 90 * p.k)}{W(<Syrym47 x={p.x} y={p.y} s={p.k * 1.0} yaw={p.yaw} emo="calm" />)}</g>},
    {X: 220, Z: 60, hd: 210, r: (p) => <g>{sh(p.x, p.y, 90 * p.k)}{W(<Esen20 x={p.x} y={p.y} s={p.k * 1.0} yaw={p.yaw} emo="think" />)}</g>},
    {X: 700, Z: 500, hd: 90, r: (p) => <g>{sh(p.x, p.y, 230 * p.k)}{W(<g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><Horse20 x={p.x} y={p.y} s={p.k * 0.9} facing={p.fc} coat="#E4E0D8" dapple name={id + 'h1'} /></g>)}</g>},
    {X: -800, Z: 700, hd: 60, r: (p) => <g>{sh(p.x, p.y, 230 * p.k)}{W(<g transform={`translate(${p.x},0) scale(${p.sq},1) translate(${-p.x},0)`}><Horse20 x={p.x} y={p.y} s={p.k * 0.9} facing={p.fc} coat="#5A3A26" pinto={1} gait="graze" name={id + 'h2'} /></g>)}</g>},
    {X: 0, Z: 1800, r: (p) => W(<Yurt20 x={p.x} y={p.y} s={p.k * 1.6} orda smoke />)},
    {X: -1300, Z: 2200, r: (p) => W(<Yurt20 x={p.x} y={p.y} s={p.k * 1.4} smoke />)},
    {X: 1200, Z: 2000, r: (p) => W(<Yurt20 x={p.x} y={p.y} s={p.k * 1.4} band="#2A6A8A" />)},
    {X: 500, Z: 1400, r: (p) => <Tu20 x={p.x} y={p.y} s={p.k * 1.2} />}];
  return <><VolDefs id={id} /><Back3 cam={cam} id={id + 'b'} t="gold" mount="snow" /><Stage3 cam={cam} objs={objs} /><Light20 id={id + 'l'} t="gold" sun={[1500, 260]} haze={0.2} /></>; };
// 0–4 с: жаңа көрініс; 4–5 с: «бұрын | кейін» шторка
export const Lab22A: React.FC<{mode?: number}> = ({mode = 0}) => { const f = useCurrentFrame(); const wipe = mode ? mode - 1 : interpolate(f, [105, 135], [1920, 960], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><defs><clipPath id="wl"><rect x={0} y={0} width={wipe} height={1080} /></clipPath><clipPath id="wr"><rect x={wipe} y={0} width={1920} height={1080} /></clipPath></defs>
    <g clipPath="url(#wl)"><V on id="va" /></g>{wipe < 1920 && <g clipPath="url(#wr)"><V on={false} id="vb" /></g>}
    {wipe < 1900 && <g><line x1={wipe} x2={wipe} y1={0} y2={1080} stroke="#fff" strokeWidth={4} />
      <text x={wipe - 30} y={70} textAnchor="end" fontSize={44} fontWeight={800} fill="#fff" stroke="#1E1B3A" strokeWidth={8} paintOrder="stroke" fontFamily="sans-serif">ЖАҢА</text>
      <text x={wipe + 30} y={70} fontSize={44} fontWeight={800} fill="#fff" stroke="#1E1B3A" strokeWidth={8} paintOrder="stroke" fontFamily="sans-serif">ҚАЗІРГІ</text></g>}
  </svg>; };
