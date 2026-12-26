// 9. Аманат және финал: 076–086, E17, E18
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Person, Look2} from '../lib/p2/person';
import {F, D, wf} from './h';
import {folkLook} from '../ep14/kosh14';
import {Esen79, Zhomart56h, Ulzhan72, Akzhol85, Syrym65, Zhomart13, Bakai, L21,
  cam, P3d, Y3d, Any3d, Hearth3d, Air, Dolly, Shadow, aul3, herd3, sm, Light20, scatter, O3, TopYurt, TopHerd, AerialField, Shaft3d, YurtIn20, Lamp, Dagger, Staff, Spade} from './common21';
import {Sc} from './shotsA';

const kk = () => F() / D();
const DG = (r = 0, s = 1.4) => <g transform={`rotate(${r}) scale(${s})`}><Dagger sheath /></g>;
// қазіргі жастар (заманауи киім)
const modern = (i: number, kind: 'man' | 'woman'): Look2 => { const b = folkLook(i + 80, kind); return {...b, hat: {kind: 'none', c: '#000'}, coat: {kind: 'shirt', c: ['#2A5A8A', '#E8E4DA', '#8A2A3A', '#3A5A3A'][i % 4], len: 200}, pants: '#2A3A5A', boots: '#E8E8E8', face: {...b.face, hairStyle: kind === 'woman' ? 'long' as any : 'short'}}; };
const Room: React.FC<{k: number; id: string; children: React.ReactNode; z?: [number, number]; dx?: number; fy?: number; lamp?: number}> = ({k, id, children, z = [1.35, 1.5], dx = 140, fy = 800, lamp = 1}) =>
  <><Dolly k={k} dx={dx} z={z} fy={fy} back={<YurtIn20 id={id} night chest />} mid={<g>{children}<Lamp x={960} y={1000} s={1.1} k={lamp} id={id + 'lp'} /></g>} /><Light20 id={id + 'l'} t="night" sun={[960, 800]} vig={0.65} /></>;

export const shotsD: ShotDef[] = [
  // 076 1580 күз: киіз үй, шырақ; Есен сандықтан ескі қанжарды алады
  {s: '076', r: () => { const k = kk(); return <Room k={k} id="i76"><Esen79 x={1450} y={1000} s={1.1} yaw={-40} hinge={30 * (1 - sm(k * 2 - 0.6))} emo="moved" A={{sh: [[0, 60], [D() * 0.6, 40]], el: 60, hand: 'hold'}} item={k > 0.45 ? DG(-80) : undefined} /><Zhomart56h x={560} y={1010} s={1.1} pose="sitX" yaw={40} emo="calm" /></Room>; } },
  // 077 Есен қанжарды екі қолымен ұсынады
  {s: '077', r: () => { const k = kk(); return <Room k={k} id="i77" z={[1.25, 1.35]} dx={-120}><Esen79 x={1180} y={1010} s={1.12} pose="sitX" yaw={-45} emo="moved" A={{sh: 70, el: 30, hand: 'palmUp'}} B={{sh: 66, el: 34, hand: 'palmUp'}} item={DG(-90)} /><Zhomart56h x={720} y={1010} s={1.12} pose="sitX" yaw={45} emo="moved" /></Room>; } },
  // 078 Жомарт қол созуға бата алмайды
  {s: '078', r: () => { const k = kk(); return <Room k={k} id="i78" z={[1.45, 1.55]} dx={100}><Esen79 x={1180} y={1010} s={1.12} pose="sitX" yaw={-45} emo="warm" A={{sh: 70, el: 30, hand: 'palmUp'}} B={{sh: 66, el: 34, hand: 'palmUp'}} item={DG(-90)} />
    <Zhomart56h x={720} y={1010} s={1.12} pose="sitX" yaw={45} emo="worried" A={{sh: [[0, 20], [D() * 0.3, 55], [D() * 0.5, 30], [D() * 0.7, 50]], el: 30, hand: 'open'}} /></Room>; } },
  // 079 ІРІ ПЛАН, БАЯУ ЖАҚЫНДАУ: Есен Жомарттың қолын қанжардың үстіне жабады
  {s: '079', r: () => { const k = kk(); return <><Camera z={[1.5, 2.6]} focus={[960, 860]} focus2={[960, 800]}><YurtIn20 id="i79" night chest={false}>
    <Esen79 x={1160} y={1010} s={1.12} pose="sitX" yaw={-45} emo="moved" A={{sh: [[0, 70], [D() * 0.4, 66]], el: 30, hand: 'palmUp'}} B={{sh: [[0, 66], [D() * 0.4, 75]], el: [[0, 34], [D() * 0.4, 50]], hand: 'hold'}} item={DG(-90)} />
    <Zhomart56h x={760} y={1010} s={1.12} pose="sitX" yaw={45} emo="moved" A={{sh: [[0, 40], [D() * 0.3, 72]], el: 10, hand: 'open'}} /><Lamp x={960} y={1060} s={1} id="lp79" /></YurtIn20></Camera><Light20 id="l79" t="night" sun={[960, 800]} vig={0.7} /></>; } },
  // E17 Есен: «Һм...»
  {s: 'E17', r: () => <><Camera z={[2.0, 2.1]} focus={[1160, 620]}><YurtIn20 id="ie17" night chest={false}><Esen79 x={1160} y={1010} s={1.12} pose="sitX" yaw={-35} emo="moved" /><Lamp x={960} y={1060} s={1} id="lpe17" /></YurtIn20></Camera><Light20 id="le17" t="night" sun={[960, 800]} vig={0.7} /></> },
  // 080 Жомарт қанжарды кеудесіне басады
  {s: '080', r: () => { const k = kk(); return <Room k={k} id="i80" z={[1.45, 1.6]} dx={-100}><Zhomart56h x={860} y={1010} s={1.15} pose="sitX" yaw={30} emo="moved" A={{sh: 40, el: 120, ab: 20, hand: 'hold'}} item={DG(-30)} /><Esen79 x={1300} y={1010} s={1.1} pose="sitX" yaw={-45} emo="warm" /></Room>; } },
  // 081 жетпістен асқан Ұлжан шырақты түзетеді
  {s: '081', r: () => { const k = kk(); return <><Room k={k} id="i81" z={[1.3, 1.45]} dx={120}><Ulzhan72 x={1160} y={1010} s={1.08} pose="sitX" yaw={-30} emo="warm" A={{sh: [[0, 30], [D() * 0.3, 60]], el: 30, hand: 'pinch'}} /><Esen79 x={560} y={1010} s={1.1} pose="sitX" yaw={40} emo="smile" /></Room>
    <NameTag name="ҰЛЖАН" role="70-тен асқан" at={8} align="right" /></>; } },
  // 082 шырақтың жарығы, киізге түскен бес ұрпақтың көлеңкесі (9-сабақ)
  {s: '082', r: () => { const k = kk(); const W = [[Akzhol85, 420, 1.05], [Syrym65, 700, 1.1], [Esen79, 960, 1.08], [Zhomart56h, 1220, 1.1], [Zhomart13, 1460, 0.95]] as const;
    return <><Camera z={[1.0, 1.1]} focus={[960, 560]}><YurtIn20 id="i82" night chest={false}>
      <Shadow id="sh82" o={0.85} blur={3}>{W.map(([C, x, s], i) => <g key={i} transform={`translate(${x},0) scale(${1 + 0.15 * Math.sin(F() * 0.06 + i)},1) translate(${-x},0)`}><C x={x} y={800} s={s * 1.3} yaw={0} emo="calm" /></g>)}</Shadow>
      <Lamp x={960} y={1040} s={1.3} id="lp82" /></YurtIn20></Camera><Light20 id="l82" t="night" sun={[960, 900]} vig={0.7} />
    <KeyWord text="5 ҰРПАҚ" at={Math.round(D() * 0.15)} size={60} y={1010} accent="#E8A13A" /></>; } },
  // 083 таң; Бақай кәріз басында күлімсірейді
  {s: '083', r: () => { const k = kk(); const c = cam(k, {ang: [30, 0], dist: [800, 650], h: 260, cx: 0, cz: 200}); return <Sc id="s83" t="dawn" mount="snow" sun={[420, 430]} rays={0.6} c={c} objs={[...scatter(200, 2400, 111), Shaft3d(-350, 300), Shaft3d(400, 1100), Shaft3d(1000, 1900), ...aul3(-1400, 2600, 5, 900, 13, {smoke: true}),
    P3d(Bakai, 0, 200, 200, {emo: 'smile', A: {sh: [[0, 20], [30, 70]], el: 40, hand: 'open'}, B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />; } },
  // E18 Бақай: «Ха-ха!»
  {s: 'E18', r: () => { const c = cam(kk(), {ang: [-6, 4], dist: 420, h: 230, cx: 0, cz: 200}); return <Sc id="e18" t="dawn" mount="snow" sun={[420, 430]} c={c} objs={[...scatter(140, 2000, 111), Shaft3d(-350, 300), P3d(Bakai, 0, 200, 180, {emo: 'laugh', B: {sh: 18, el: 26, hand: 'grip'}, itemB: <Spade r={0} s={0.9} />})]} />; } },
  // 084 қазіргі дала, жастар (10-сабақ) — айналып түсіру
  {s: '084', r: () => { const k = kk(); const c = cam(k, {ang: [-35, 35], dist: [1100, 950], h: 300, cz: 200}); const Y = (i: number, k2: 'man' | 'woman') => (p: any) => <Person name={'mod' + i} look={modern(i, k2)} {...p} />;
    return <Sc id="s84" t="gold" mount="snow" c={c} objs={[...scatter(220, 2600, 113), ...herd3(-1600, 1800, 8, 500, 15), Y3d(1400, 2400, 1.5, {smoke: true}),
      ...[[-420, 200, 'man'], [-140, 120, 'woman'], [140, 140, 'man'], [420, 220, 'woman']].map(([x, z, g], i) => P3d(Y(i, g as any), x as number, z as number, 180, {emo: i % 2 ? 'smile' : 'joy'}))]} />; } },
  // 085 кешкі дала, ауылдар (төбеден баяу)
  {s: '085', r: () => { const k = kk(); return <><Air k={k} x={[-200, 300]} y={[100, -100]} rot={[6, -10]} z={[1.0, 1.3]}><AerialField id="a85" g="gold" river="M -3000 500 Q -1000 200 0 450 Q 1300 700 3000 300" />
    {[[-500, -200], [-380, -150], [-460, -60], [300, 100], [420, 170], [260, 200], [900, -300], [1000, -260]].map(([x, y], i) => <TopYurt key={i} x={x} y={y} r={64} smoke band={['#B8302A', '#2A6A8A', '#3A6A3A'][i % 3]} />)}
    <TopHerd x={0} y={-300} n={22} R={180} seed={21} /></Air><Light20 id="l85" t="dusk" sun={[1500, 300]} vig={0.55} /></>; } },
  // 086 кешкі дала: ауыл, жылқылар — камера көтеріледі (жазылу)
  {s: '086', r: () => { const k = kk(); const c = cam(k, {ang: [-10, 20], dist: [1400, 1800], h: [300, 900], cz: 800}); return <Sc id="s86" t="dusk" g="dusk" mount="snow" sun={[1450, 450]} rays={0.6} c={c} objs={[...scatter(240, 3000, 115, 'dusk'), ...aul3(0, 1800, 8, 1100, 17, {smoke: true}), ...herd3(-1600, 900, 10, 500, 17)]} />; } },
];
