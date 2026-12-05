import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Anansi, Ntikuma, Pot} from '../lib/cast6';
import {Savanna, Baobab} from '../lib/scenery6';
import {NyameEye} from '../lib/scenery8';
import {Burst, Vignette, Sparkle, Rays} from '../lib/fx';
import {lerp, pop} from '../lib/util';
import {F, D, wf} from './h';
import {Base, Tree, Rain, Flash, Bolt, Hang, Bush, sy} from './common';
// Ананси висит на ветке h=2120 (слева, d −1): лапы у x≈560
const U = 0.62; const BY = sy(2120, U); // ≈ 940 → поправка ниже
const AY = BY + 30;
type AP = {expr?: any; talk?: boolean; sweat?: boolean; item?: boolean; rot?: number; x?: number; s?: number; look_?: number};
const Ana: React.FC<AP> = ({expr = 'scared', talk, sweat, item = true, rot = 0, x = 560, s = 0.6, look_}) => <Anansi x={x} y={AY} s={s} pose="hug" item={item ? 'pot' : undefined} potGlow={1} expr={expr} talk={talk} sweat={sweat} rot={rot} look_={look_} />;
// горшок на нитях под Ананси: n — число нитей (1–3)
const HPot: React.FC<{n?: number; len?: number; sway?: number; tilt?: number; x?: number; stretch?: number}> = ({n = 2, len = 150, sway = 1.4, tilt = 0, x = 560, stretch = 0}) => (
  <g>{n > 1 && <line x1={x - 18} y1={AY - 10} x2={x - 30} y2={AY + len} stroke="#F4F4F4" strokeWidth={3} opacity={0.8} />}{n > 2 && <line x1={x + 18} y1={AY - 10} x2={x + 30} y2={AY + len} stroke="#F4F4F4" strokeWidth={3} opacity={0.8} />}
    <Hang x={x} y={AY - 10} len={len + stretch} sway={sway}><circle cx={0} cy={50} r={110} fill="#FFD86B" opacity={0.18} /><Pot x={0} y={50} s={0.5} glow={1} rot={tilt} /></Hang></g>);
const Kid: React.FC<{x?: number; y?: number; s?: number; expr?: any; talk?: boolean; tears?: boolean; pose?: any}> = ({x = 420, y = 1000, s = 0.6, expr = 'determined', talk, tears, pose = 'stand'}) => <Ntikuma x={x} y={y} s={s} expr={expr} talk={talk} tears={tears} pose={pose} />;
const Ground: React.FC<{children?: React.ReactNode}> = ({children}) => <Tree up={0}>{children}</Tree>;
// вертикальная «панорама» вниз-вверх по стволу
const tilt = (f: number, a: number, b: number, from: number, to: number) => lerp(f, a, b, from, to);
const Inset: React.FC = () => <g transform="translate(1300,700)"><clipPath id="ins"><circle r={210} /></clipPath><g clipPath="url(#ins)"><g transform="translate(-760,-860)"><Tree up={0} rain={60}><Kid x={760} s={0.6} expr="determined" /></Tree></g></g><circle r={210} fill="none" stroke="#FFF4DC" strokeWidth={10} /></g>;
export const shotsC: ShotDef[] = [
  // ── 8. Ауыр жүк
  {s: '094', r: () => { const f = F(); return <Camera z={[1, 1.25]} focus={[700, 500]}><Tree up={U} flash={f < 8 ? 0.4 : 0}><Ana expr="sad" sweat /></Tree></Camera>; }},
  {s: '095', r: () => <Camera z={[1.9, 2]} focus={[600, 480]}><Tree up={U}><Ana expr="determined" talk sweat /></Tree><Vignette k={0.5} /></Camera>},
  {s: '096', r: () => { const f = F(); return <Camera z={[1, 1]} focus={[960, 540]} focus2={[960, 400]}><Tree up={tilt(f, 0, D(), U, 0.8)}><Anansi x={560} y={sy(2120, tilt(f, 0, D(), U, 0.8)) + 30} s={0.55} pose="hug" item="pot" potGlow={1} expr="sad" /></Tree></Camera>; }},
  {s: '097', r: () => { const f = F(); const k = Math.sin(f * 0.15) * 4; return <Camera z={[1.6, 1.7]} focus={[700, 480]}><Tree up={U}><Ana expr="scared" rot={k} />{f > D() * 0.5 && <path d={`M 640 ${AY - 60} l -${lerp(f, D() * 0.5, D(), 0, 160)} 0`} stroke="#E8735A" strokeWidth={10} markerEnd="" strokeLinecap="round" />}</Tree></Camera>; }},
  {s: '098', r: () => <Camera z={[1.8, 1.9]} focus={[600, 480]}><Tree up={U}><Ana expr="shock" talk sweat rot={-6} /></Tree></Camera>},
  {s: '099', r: () => { const f = F(); const b = wf('099', 'Алыстаса'); const far = f > b;
    return <Camera z={[1, 1.03]} focus={[960, 540]}><Savanna sky="night" trees={false}><rect x={300} y={0} width={260} height={1080} fill="#5A3A30" stroke="#1E1B3A" strokeWidth={10} />
      {[0, 1].map((i) => { const cx = i === 0 ? 680 : 1150; const y = 420; return (i === 0 || far) && <g key={i} opacity={i === 0 ? 1 : Math.min(1, (f - b) / 10)}>
        {i === 1 && <line x1={560} y1={y} x2={cx - 110} y2={y} stroke="#FFF4DC" strokeWidth={6} strokeDasharray="16 12" />}
        <ellipse cx={cx} cy={y} rx={110} ry={70} fill={i === 0 ? '#7BC47F' : '#E8735A'} stroke="#1E1B3A" strokeWidth={8} /><circle cx={cx} cy={y} r={22} fill="#FFF4DC" stroke="#1E1B3A" strokeWidth={6} />
        <line x1={cx} y1={y} x2={cx} y2={y + 220} stroke="#FFF4DC" strokeWidth={8} strokeDasharray="16 12" />
        <text x={cx} y={y - 110} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill={i === 0 ? '#7BC47F' : '#E8735A'} stroke="#1E1B3A" strokeWidth={5}>{i === 0 ? '✓' : '✗'}</text>
        {i === 1 && <path d={`M ${cx + 40} ${y + 60} q 120 120 80 ${300}`} stroke="#E8735A" strokeWidth={12} fill="none" />}</g>; })}
      <Rain n={60} /></Savanna></Camera>; }},
  {s: '100', r: () => { const f = F(); return <Camera z={[1.5, 1.6]} focus={[650, 480]}><Tree up={U}><Ana expr="scared" rot={-8 + Math.sin(f * 0.1) * 3} /><circle cx={560} cy={AY - 50} r={lerp(f, 0, D(), 40, 70)} fill="none" stroke="#E8735A" strokeWidth={6} opacity={0.8} /></Tree></Camera>; }},
  {s: '101', r: () => { const f = F(); const k = wf('101', 'шешілді'); return <Camera z={[1.8, 1.4]} focus={[580, 480]} focus2={[600, 600]} shake={[k]} shakeAmp={6}><Tree up={U}><Ana expr={f > k ? 'shock' : 'determined'} item={f < k} />{f >= k && <HPot n={2} len={lerp(f, k, k + 8, 30, 150)} />}{f >= k && f < k + 15 && <Burst x={560} y={AY - 20} at={k} color="#F4F4F4" />}</Tree></Camera>; }},
  {s: '102', r: () => <Camera z={[1.7, 1.8]} focus={[560, 600]} shake={[0, 20]} shakeAmp={3}><Tree up={U}><Ana expr="scared" talk sweat item={false} /><HPot n={2} sway={2} /></Tree></Camera>},
  {s: '103', r: () => { const f = F(); return <Camera z={[1.3, 1.35]} focus={[600, 650]}><Tree up={U}><Ana expr="scared" item={false} /><HPot n={2} sway={2.2} tilt={20 + Math.sin(f * 0.12) * 12} /></Tree></Camera>; }},
  {s: '104', r: () => { const f = F(); const r = Math.sin(f * 0.08) * 10; return <Camera z={[1, 1.06]} focus={[700, 600]}><Tree up={U} rain={200}><g transform={`rotate(${r},560,${AY - 60})`}><Ana expr="determined" item={false} /><HPot n={2} sway={0.5} /></g></Tree></Camera>; }},
  // ── 9. Аспандағы көз
  {s: '105', r: () => { const f = F(); const o = Math.min(1, Math.max(0, (f - wf('105', 'ашылды')) / 25)); return <Camera z={[1.05, 1]} focus={[960, 400]}><Tree up={0.95}><NyameEye x={960} y={260} s={1.4} open={o} />{o > 0.5 && <Rays x={960} y={260} o={0.35} />}</Tree></Camera>; }},
  {s: '106', r: () => <Camera z={[1.4, 1.5]} focus={[960, 300]}><Tree up={0.95}><NyameEye x={960} y={260} s={1.4} /><Rays x={960} y={260} o={0.4} /></Tree></Camera>},
  {s: '107', r: () => <Camera z={[1.6, 1.7]} focus={[600, 600]}><Tree up={U}><Ana expr="scared" talk look_={1} item={false} /><HPot n={2} /></Tree><Rays x={1600} y={-100} o={0.3} /></Camera>},
  {s: '108', r: () => { const f = F(); const w = (t: string) => wf('108', t); const pics = [['Барыс', '#E3A83A'], ['Питон', '#7BC47F'], ['ауыл', '#F2D36B']];
    return <Camera z={[1.2, 1.25]} focus={[960, 400]}><Tree up={0.95}><NyameEye x={960} y={260} s={1.2} />{pics.map(([t, c], i) => f > w(t) && <g key={t} transform={`translate(${560 + i * 400},700) scale(${pop(f, w(t))})`}><circle r={110} fill={c} stroke="#1E1B3A" strokeWidth={8} opacity={0.9} /><text y={30} textAnchor="middle" fontSize={90} fontFamily="Rubik" fontWeight={900} fill="#1E1B3A">?</text></g>)}</Tree></Camera>; }},
  {s: '109', r: () => <Camera z={[2, 2.1]} focus={[560, 520]}><Tree up={U}><Ana expr="sad" item={false} /><HPot n={2} sway={0.6} /></Tree><Vignette k={0.65} /></Camera>},
  {s: '110', r: () => { const f = F(); const t = wf('110', 'жоғарыдан'); return <Camera z={[1.3, 1.1]} focus={[960, 300]} focus2={[960, 800]}><Tree up={0.95}><NyameEye x={960} y={260} s={1.3} />{f > t && <path d={`M 960 420 L 960 ${lerp(f, t, t + 30, 420, 1050)}`} stroke="#F2D36B" strokeWidth={10} strokeDasharray="20 16" />}</Tree></Camera>; }},
  {s: '111', r: () => { const f = F(); return <Camera z={[1, 1.04]} focus={[960, 400]}><Tree up={0.95} rain={220}><NyameEye x={960} y={260} s={1.3} open={lerp(f, 0, D() * 0.5, 1, 0)} /></Tree></Camera>; }},
  {s: '112', r: () => { const f = F(); const s = lerp(f, 0, D(), 0.5, 0.9); return <Camera z={[1.5, 1.7]} focus={[560, 600]}><Tree up={U}><Ana expr="sad" item={false} rot={-4} /><Hang x={560} y={AY - 10} len={150} sway={0.4}><Pot x={0} y={50} s={s} glow={1} /></Hang></Tree><Vignette k={0.6} /></Camera>; }},
  // ── 10. Төменнен шыққан дауыс
  {s: '113', r: () => { const f = F(); return <Camera z={[1.2, 1.3]} focus={[700, 800]}><Ground><Bush x={300} y={1050} s={1} dark /><Kid x={lerp(f, 0, D() * 0.7, 250, 700)} s={0.5} pose="run" expr="determined" /></Ground></Camera>; }},
  {s: '114', r: () => <Camera z={[1.8, 1.9]} focus={[700, 820]}><Ground><Kid x={700} s={0.6} pose="wave" talk expr="happy" /></Ground></Camera>},
  {s: '115', r: () => { const f = F(); return <Camera z={[1.6, 1.7]} focus={[560, 560]}><Tree up={U}><Ana expr={f < 30 ? 'shock' : 'angry'} talk look_={-1} item={false} /><HPot n={2} /></Tree></Camera>; }},
  {s: '116', r: () => <Camera z={[1.7, 1.8]} focus={[700, 820]}><Ground><Kid x={700} s={0.6} pose="point" talk expr="smug" /><Sparkle x={780} y={760} s={0.6} /></Ground></Camera>},
  {s: '117', r: () => <Camera z={[1.9, 2]} focus={[560, 520]}><Tree up={U}><Ana expr="shock" talk item={false} /><HPot n={2} sway={0.6} /></Tree></Camera>},
  {s: '118', r: () => <Camera z={[1.8, 1.9]} focus={[700, 820]}><Ground><Kid x={700} s={0.6} talk expr="happy" pose="shrug" /></Ground></Camera>},
  {s: '119', r: () => { const f = F(); const u = lerp(f, 0, D(), U, 0); return <Camera z={[1, 1]} focus={[760, 540]}><Tree up={u}><Anansi x={560} y={sy(2120, u) + 30} s={0.55} pose="hug" expr="think" /><Hang x={560} y={sy(2120, u) + 20} len={260} sway={1}><Pot x={0} y={50} s={0.5} glow={1} /></Hang><Kid x={700} y={sy(0, u)} s={0.5} expr="determined" /></Tree></Camera>; }},
  {s: '120', r: () => { const f = F(); const t = wf('120', 'істегенді'); const lift = f > t ? Math.max(0, Math.sin((f - t) * 0.15)) * 40 : 0;
    return <Camera z={[1, 1.05]} focus={[960, 650]}><Savanna sky="day"><Baobab x={1500} y={1010} s={0.6} /><Anansi x={760} y={980 - lift} s={0.65} pose={f > t ? 'armsUp' : 'point'} expr="happy" /><Ntikuma x={1060} y={980 - lift} s={0.45} pose={f > t ? 'armsUp' : 'point'} expr="happy" /></Savanna><rect x={0} y={0} width={1920} height={1080} fill="#E6C48A" opacity={0.25} /><Vignette k={0.7} color="#3A2A1A" /></Camera>; }},
  {s: '121', r: () => <Camera z={[1.7, 1.8]} focus={[560, 540]}><Tree up={U}><Ana expr="smug" talk item={false} /><HPot n={2} /></Tree></Camera>},
  {s: '122', r: () => <Camera z={[1.8, 1.9]} focus={[700, 820]}><Ground><Kid x={700} s={0.6} talk expr="think" pose="point" /></Ground></Camera>},
  {s: '123', r: () => { const f = F(); return <Camera z={[1.4, 1.7]} focus={[560, 540]} shake={[wf('123', 'Ананси'), wf('123', 'үйретпексің')]} shakeAmp={3}><Tree up={U}><Ana expr="angry" talk item={false} rot={Math.sin(f * 0.2) * 5} /><HPot n={2} sway={2} /></Tree></Camera>; }},
  {s: '124', r: () => { const f = F(); const a = wf('124', 'жарқ'); const k = wf('124', 'шешілді'); return <Camera z={[1.3, 1.6]} focus={[560, 560]} shake={[a, k]} shakeAmp={7}><Tree up={U} flash={f > a && f < a + 10 ? lerp(f, a, a + 10, 0.9, 0) : 0}><Bolt x={1500} y1={900} at={a} /><Ana expr={f > k ? 'shock' : 'angry'} item={false} rot={f > a ? -12 : 0} /><HPot n={f > k ? 1 : 2} sway={f > k ? 3 : 1} />{f > k && f < k + 15 && <Burst x={530} y={AY + 60} at={k} color="#F4F4F4" />}</Tree></Camera>; }},
  {s: '125', r: () => { const f = F(); const u = lerp(f, 0, D(), U, 0.35); return <Camera z={[1.2, 1]} focus={[600, 500]} focus2={[700, 540]}><Tree up={u}><Anansi x={560} y={sy(2120, u) + 30} s={0.55} pose="hug" expr="scared" /><Hang x={560} y={sy(2120, u) + 20} len={300} sway={1.5}><Pot x={0} y={50} s={0.5} glow={1} /><circle cx={0} cy={50} r={110} fill="#FFD86B" opacity={0.18} /></Hang></Tree><Vignette k={0.75} /></Camera>; }},
  // ── 11. Соңғы жіп
  {s: '126', r: () => { const f = F(); return <Camera z={[1.4, 1.5]} focus={[560, 650]}><Tree up={U}><Ana expr="determined" sweat item={false} rot={-6 + Math.sin(f * 0.3) * 2} /><HPot n={1} len={lerp(f, 0, D(), 150, 110)} sway={0.4} /></Tree></Camera>; }},
  {s: '127', r: () => <Camera z={[2, 2.2]} focus={[560, 500]} shake={[10, 40, 70]} shakeAmp={2}><Tree up={U}><Ana expr="determined" talk sweat item={false} /><HPot n={1} len={110} sway={0.4} /></Tree><Vignette k={0.6} /></Camera>},
  {s: '128', r: () => { const f = F(); const t = wf('128', 'Шытыр'); return <Camera z={[2.4, 2.6]} focus={[560, 640]} shake={[t, t + 12, t + 24]} shakeAmp={3}><Tree up={U}><HPot n={1} len={lerp(f, 0, D(), 110, 150)} sway={0.4} />{f > t && [0, 1, 2].map((i) => <line key={i} x1={548 + i * 10} y1={AY + 70 + i * 18} x2={560 + i * 10} y2={AY + 60 + i * 18} stroke="#FFF8EC" strokeWidth={3} />)}</Tree></Camera>; }},
  {s: '129', r: () => <Camera z={[1.9, 2]} focus={[700, 800]}><Ground><Kid x={700} s={0.62} talk expr="sad" tears pose="armsUp" /></Ground></Camera>},
  {s: '130', r: () => { const f = F(); const u = lerp(f, 0, D() * 0.6, U, 0.02); return <Camera z={[1, 1.5]} focus={[960, 540]} focus2={[700, 760]}><Tree up={u} rain={220}><Anansi x={560} y={sy(2120, u) + 30} s={0.55} pose="hug" expr="sad" /><Kid x={700} y={sy(0, u)} s={0.55} expr="determined" tears /></Tree></Camera>; }},
  {s: '131', r: () => { const f = F(); const half = D() * 0.5; const top = f < half; const u = top ? U : 0;
    return <Camera z={[1.2, 1.3]} focus={top ? [560, 540] : [700, 820]}><Tree up={u}>{top ? <><Ana expr="sad" item={false} /><HPot n={1} sway={0.6} /></> : <Kid x={700} s={0.55} expr="determined" />}</Tree><Vignette k={0.6} /></Camera>; }},
  {s: '132', r: () => { const f = F(); const t = wf('132', 'Әлде'); return <Camera z={[2.1, 2.3]} focus={[560, 500]}><Tree up={U}><Ana expr={f > t ? 'think' : 'sad'} talk={f > 10 && f < 25} item={false} /><HPot n={1} sway={0.6} /></Tree><Vignette k={0.6} /></Camera>; }},
  {s: '133', r: () => { const f = F(); const t = wf('133', 'үзіле'); return <Camera z={[2.6, 1.3]} focus={[560, 640]} focus2={[560, 620]} shake={[t, t + 8]} shakeAmp={6}><Tree up={U} flash={f > t && f < t + 8 ? 0.6 : 0}><Ana expr="shock" item={false} /><HPot n={1} len={lerp(f, t, D(), 150, 180)} sway={0.3} />{f > t && <Burst x={560} y={AY + 40} at={t} color="#FFF8EC" />}</Tree></Camera>; }},
  {s: '134', r: () => { const f = F(); const u = lerp(f, 0, D() * 0.7, U, -0.07); return <Camera z={[1, 1]} focus={[760, 540]}><Tree up={u}><Anansi x={560} y={sy(2120, u) + 30} s={0.55} pose="hug" expr="shock" /><Hang x={560} y={sy(2120, u) + 20} len={280} sway={0.6}><Pot x={0} y={50} s={0.5} glow={1} /></Hang><Kid x={700} y={sy(0, u)} s={0.55} expr="determined" pose="armsUp" /><Sparkle x={700} y={sy(0, u) - 140} s={0.8} at={Math.round(D() * 0.6)} /></Tree></Camera>; }},
  {s: '135', r: () => { const f = F(); const pts = [['Құмыра', 'құлай'], ['Нтикума', 'айтты'], ['Даналық', 'бұйырады']]; return <Camera z={[1, 1.05]} focus={[960, 540]}><Base flash={30} every={90} bx={960} bs={0.85}>{pts.map(([w], i) => f > wf('135', w) && <g key={w} transform={`translate(${520 + i * 440},300) scale(${pop(f, wf('135', w))})`}><circle r={95} fill="#FFF8EC" stroke="#1E1B3A" strokeWidth={8} /><text y={38} textAnchor="middle" fontSize={110} fontFamily="Rubik" fontWeight={900} fill="#1E1B3A">?</text></g>)}</Base></Camera>; }},
  {s: '136', r: () => { const f = F(); return <Camera z={[1.15, 1.05]} focus={[700, 560]}><Tree up={U} flash={(f % 120) < 6 ? 0.6 : 0}><Ana expr="scared" item={false} /><HPot n={1} len={170} sway={1.2} /></Tree><Vignette k={0.5} /><Inset /></Camera>; }},
];
