// ep12: 2. Ордаға шақыру, 3. Екі иесі бар ат (029–056)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Ayaz, Khan, Berdibek, Zhaken, Erbol, Guard} from '../lib/ayaz/cast';
import {Horse, HorseFace} from '../lib/ayaz/animals';
import {Steppe, Yurt, OrdaIn} from '../lib/ayaz/scenery';
import {lerp} from '../lib/util';
import {F, D} from './h';
import {R, WALK, HWALK, AyazHome, Sweat, Flush, BigHand, TOR, TOR_D, Vig} from './common';
import {Court, Dispute} from './shotsA';

const BERD_SIT = {pose: 'sit' as const};
// «көз» сахнасы: ат солға қарап тұр (басы төмен), Аяз сол жақтан алақанымен көзін басады
const EyeStage: React.FC<{f: number; ayaz?: object; zhaken?: object; erbol?: object; head?: number; cover?: boolean; noAyaz?: boolean}> = ({f, ayaz = {}, zhaken = {}, erbol = {}, head = 28, cover = true, noAyaz}) =>
  <Court guards={false} berdibek={{...BERD_SIT, x: 640}}>
    <Erbol x={300} y={1060} s={1.2} expr="neutral" {...erbol} />
    <Horse x={1120} y={1040} s={1.05} facing={-1} coat={TOR} dark={TOR_D} blaze reins="down" head={head} name="tor" />
    {!noAyaz && <Ayaz x={630} y={1050} s={1.2} ua={cover ? 98 : 20} el={cover ? 14 : 14} hand={cover ? 'open' : 'relax'} uaB={cover ? 93 : -4} elB={cover ? 18 : 12} handB={cover ? 'open' : 'relax'} expr="calm" {...ayaz} />}
    <Zhaken x={1600} y={1050} s={1.2} facing={-1} expr="sly" {...zhaken} />
  </Court>;

export const shotsB: ShotDef[] = [
  // ── 2. Ордаға шақыру
  {s: '029', r: () => { const f = F(); return <Camera z={[1.05, 1.15]} focus={[800, 680]}><AyazHome t="dawn">
    <Ayaz x={1250} y={900} s={0.95} facing={-1} expr="calm" item="staff" hand="grip" ua={18} el={12} />
    {[[60, 960, 0.8, '#2A2420', '#141010', 0], [-160, 1010, 0.85, '#8A6A4A', '#4A3424', 20]].map(([x0, y, s, c, d, ph], i) => { const x = (x0 as number) + Math.min(f, 110) * HWALK(s as number); const w = f < 110 ? 1 : 0;
      return <g key={i}><Horse x={x} y={y as number} s={s as number} coat={c as string} dark={d as string} saddle="kz" walk={w} phase={ph as number} name={'gh' + i} reins="up" /><Guard name={'g' + i} {...R(x, y as number, s as number)} ua={40} el={50} hand="grip" /></g>; })}
  </AyazHome></Camera>; }},
  {s: '030', r: () => { const f = F(); const ax = 520 + f * WALK(1) * 0.4; return <Camera z={[1, 1.04]} focus={[960, 620]}><Steppe t="day" sun={[1500, 380]}><Yurt x={1650} y={700} s={1.1} felt="#F6F2E8" band="#9A1E1E" door="#C9A24A" smoke /><Yurt x={1880} y={690} s={0.7} />
    <Ayaz x={ax} y={980} s={1.0} pose="walk" walkSp={0.07} item="staff" hand="grip" ua={20} el={10} />
    {[0, 1].map((i) => { const x = ax - 330 - i * 260; return <g key={i}><Horse x={x} y={1000 + i * 20} s={0.85} coat={i ? '#8A6A4A' : '#2A2420'} dark={i ? '#4A3424' : '#141010'} saddle="kz" walk={1} phase={i * 20} name={'gh' + i} reins="up" /><Guard name={'g' + i} {...R(x, 1000 + i * 20, 0.85)} ua={40} el={50} hand="grip" /></g>; })}
  </Steppe></Camera>; }},
  {s: '030', w: 'Басқа киімі', r: () => <Camera z={[2.3, 2.5]} focus={[960, 700]}><Steppe t="day" sun={[1500, 380]}><Yurt x={1300} y={1000} s={2.2} felt="#F6F2E8" band="#9A1E1E" door="#C9A24A" /><Ayaz x={960} y={1010} s={1.2} item="staff" hand="grip" ua={18} el={14} uaB={30} elB={60} handB="open" eyes="down" expr="calm" /></Steppe><Vig /></Camera>},
  {s: '031', r: () => <Camera z={[1, 1.1]} focus={[860, 600]}><Court berdibek={BERD_SIT}><Ayaz x={1400} y={1040} s={1.2} facing={-1} item="staff" hand="grip" ua={18} el={12} expr="calm" /></Court></Camera>},
  {s: '031', w: 'Үстінде жібек', r: () => <Camera z={[2.6, 2.8]} focus={[710, 650]}><Court guards={false} berdibek={{...BERD_SIT, expr: 'sly'}} /><Vig /></Camera>},
  {s: '032', r: () => <Camera z={[1.4, 1.5]} focus={[960, 600]}><Court berdibek={{...BERD_SIT, talk: true, ua: 60, el: 60, hand: 'point', item: 'none'}}><Ayaz x={1400} y={1040} s={1.2} facing={-1} item="staff" hand="grip" ua={18} el={12} expr="calm" /></Court><Vig /></Camera>},
  {s: '032', w: 'Ордаға енді', r: () => <Camera z={[2.4, 2.5]} focus={[720, 600]}><Court guards={false} berdibek={{...BERD_SIT, talk: true, expr: 'laugh'}} /><Vig /></Camera>},
  {s: '033', r: () => <Camera z={[2.0, 2.1]} focus={[930, 440]}><Court guards={false} berdibek={BERD_SIT} khan={{talk: true, expr: 'stern', ua: 50, el: 60, hand: 'open'}} /><Vig /></Camera>},
  {s: '033', w: 'Ал сен', r: () => <Camera z={[1.7, 1.8]} focus={[820, 520]}><Court guards={false} berdibek={{...BERD_SIT, expr: 'shock'}} khan={{talk: true, expr: 'angry', eyes: 'back', head: -6, ua: 88, el: 4, hand: 'point'}} /><Vig /></Camera>},
  {s: '034', r: () => <Camera z={[2.8, 3.0]} focus={[710, 620]}><Court guards={false} berdibek={{...BERD_SIT, expr: 'angry'}} /><Flush x={724} y={638} k={1} /><Vig /></Camera>},
  {s: '034', w: 'көзінің қиығымен', r: () => <Camera z={[1.4, 1.45]} focus={[1000, 620]}><Court berdibek={{...BERD_SIT, expr: 'sly', eyes: 'side'}}><Ayaz x={1400} y={1040} s={1.2} facing={-1} item="staff" hand="grip" ua={18} el={12} expr="calm" /></Court><Vig /></Camera>},
  {s: '035', r: () => <Camera z={[1.2, 1.3]} focus={[1000, 660]}><Court berdibek={{...BERD_SIT, expr: 'sly'}}><Ayaz x={1300} y={1040} s={1.2} facing={-1} item="staff" hand="grip" ua={18} el={12} expr="calm" /></Court></Camera>},
  // ── 3. Екі иесі бар ат
  {s: '036', r: () => { const f = F(); const hx = -280 + Math.min(f, 120) * HWALK(1.05); const w = f < 120 ? 1 : 0; return <Camera z={[1, 1.05]} focus={[700, 620]}><Court berdibek={BERD_SIT}>
    <Horse x={hx} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="down" walk={w} name="tor" />
    <Erbol x={hx + 420} y={1050} s={1.2} pose={w ? 'walk' : 'stand'} walkSp={0.07} ua={w ? undefined : 30} el={30} expr="neutral" />
    <Zhaken x={hx - 330} y={1060} s={1.2} pose={w ? 'walk' : 'stand'} walkSp={0.07} expr="sly" /></Court></Camera>; }},
  {s: '036', w: 'Ортасында', r: () => <Camera z={[2.6, 2.7]} focus={[1230, 560]}><Court guards={false} berdibek={false}><Horse x={960} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="down" name="tor" /></Court><Vig /></Camera>},
  {s: '037', r: () => { const f = F(); return <Camera z={[1.6, 1.7]} focus={[900, 620]}><Court guards={false} berdibek={BERD_SIT}><Horse x={960} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="down" head={4} name="tor" /><Erbol x={820} y={1060} s={1.2} ua={96 + Math.sin(f * 0.15) * 8} el={22} hand="open" expr="sad" talk /></Court><Vig /></Camera>; }},
  {s: '037', w: 'Үш күн бұрын', r: () => { const f = F(); return <Camera z={[1.2, 1.25]} focus={[1000, 640]}><Court berdibek={BERD_SIT}><Dispute f={f} pull={false} erbol={{x: 820, talk: true, expr: 'angry', ua: 90, el: 0, hand: 'point', tilt: 0}} zhaken={{expr: 'sly', ua: 20, el: 30, hand: 'relax'}} /></Court></Camera>; }},
  {s: '038', r: () => { const f = F(); return <Camera z={[2.0, 2.1]} focus={[1380, 540]} shake={[2]} shakeAmp={6}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 820}} zhaken={{talk: true, expr: 'angry', ua: 60 + Math.sin(f * 0.2) * 25, el: 50, hand: 'open', uaB: 30, elB: 40, handB: 'open'}} /></Court><Vig /></Camera>; }},
  {s: '038', w: 'алтын беріп', r: () => { const f = F(); return <Camera z={[2.2, 2.3]} focus={[1420, 520]}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 820}} zhaken={{talk: true, expr: 'sly', ua: 30, el: 125, hand: 'open', uaB: 10, elB: 20}} /></Court><Vig /></Camera>; }},
  {s: '038', w: 'Мына жігіт', r: () => { const f = F(); return <Camera z={[1.3, 1.35]} focus={[1100, 600]}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 820, expr: 'shock'}} zhaken={{talk: true, expr: 'angry', ua: 92, el: 0, hand: 'point'}} /></Court></Camera>; }},
  {s: '039', r: () => { const f = F(); return <g><Camera z={[1.05, 1.2]} focus={[1000, 600]}><Court berdibek={BERD_SIT}><Dispute f={f} pull={false} erbol={{x: 820, expr: 'neutral'}} zhaken={{expr: 'neutral'}} /><Ayaz x={240} y={1070} s={1.3} item="staff" hand="grip" ua={18} el={12} expr="calm" eyes="side" /></Court></Camera>
    <rect width={1920} height={1080} fill="#0A0604" opacity={lerp(f, 0, 25, 0, 0.45)} />
    <g opacity={lerp(f, 40, 60, 0, 1)} transform="translate(960,960)"><rect x={-300} y={-58} width={600} height={116} rx={28} fill="#2A1E14" stroke="#C9A24A" strokeWidth={5} opacity={0.95} /><path d="M -250 -26 h 60 a 12 12 0 0 1 12 12 v 34 a 12 12 0 0 1 -12 12 h -30 l -18 16 v -16 h -12 a 12 12 0 0 1 -12 -12 v -34 a 12 12 0 0 1 12 -12 Z" fill="#E8C870" /><text x={50} y={20} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={56} fill="#F6ECD6">ПІКІРГЕ ЖАЗ</text></g></g>; }},
  {s: '040', r: () => { const f = F(); const half = D() / 2; return <Camera z={[1.25, 1.3]} focus={[760, 640]}><Court berdibek={BERD_SIT}><Dispute f={f} pull={false} erbol={{x: 820, talk: f < half ? 0.3 + Math.abs(Math.sin(f * 0.4)) * 0.5 : 0, expr: 'sad'}} zhaken={{talk: f >= half ? 0.3 + Math.abs(Math.sin(f * 0.45)) * 0.5 : 0, expr: 'angry'}} /><Ayaz x={360} y={1070} s={1.3} item="staff" hand="grip" ua={18} el={12} expr="calm" head={Math.sin(f * 0.08) * 4} eyes={f < half ? 'open' : 'side'} /></Court></Camera>; }},
  {s: '041', r: () => { const f = F(); return <Camera z={[2.2, 2.4]} focus={[400, 600]}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 820}} /><Ayaz x={360} y={1070} s={1.3} ua={18} el={12} item="staff" hand="grip" uaB={60} elB={120} expr="calm" eyes="side" head={4} /></Court><Vig /></Camera>; }},
  {s: '042', r: () => { const f = F(); return <Camera z={[1.4, 1.45]} focus={[1250, 620]}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 640}} zhaken={{x: 1560, expr: 'sly', ua: 20, el: 20, hand: 'relax'}} /><Ayaz x={1270} y={1070} s={1.25} facing={1} ua={60} el={30} hand="palmUp" expr="calm" talk /></Court><Vig /></Camera>; }},
  {s: '043', r: () => { const f = F(); return <Camera z={[2.1, 2.2]} focus={[1500, 540]}><Court guards={false}><Dispute f={f} pull={false} erbol={{x: 640}} zhaken={{x: 1560, expr: 'laugh', ua: 30, el: 125, hand: 'open', talk: true}} /><Ayaz x={1270} y={1070} s={1.25} facing={1} expr="calm" /></Court><Vig /></Camera>; }},
  {s: '044', r: () => { const f = F(); const arrive = 40; return <Camera z={[1.3, 1.4]} focus={[860, 620]}><EyeStage f={f} head={lerp(f, 20, 60, 0, 28)} cover={false} ayaz={{x: lerp(f, 0, arrive, 330, 630, (t) => t), pose: f < arrive ? 'walk' : 'stand', ua: lerp(f, arrive, arrive + 40, 20, 110), el: lerp(f, arrive, arrive + 40, 14, 10), uaB: lerp(f, arrive, arrive + 40, -4, 104), elB: 14, hand: f > arrive + 20 ? 'open' : 'relax', handB: f > arrive + 20 ? 'open' : 'relax'}} /></Camera>; }},
  {s: '044', w: 'екі алақанымен', r: () => { const f = F(); const k = lerp(f, 0, 25, 0, 1); return <g><OrdaIn /><rect width={1920} height={1080} fill="#2A1A10" opacity={0.3} /><HorseFace x={960} y={560} s={1.45} coat={TOR} /><BigHand x={745 - (1 - k) * 600} y={660 + (1 - k) * 300} s={0.92} rot={-20} /><BigHand x={1175 + (1 - k) * 600} y={660 + (1 - k) * 300} s={0.92} rot={20} flip /><Vig /></g>; }},
  {s: '045', r: () => { const f = F(); return <Camera z={[1.6, 1.65]} focus={[860, 600]}><EyeStage f={f} ayaz={{talk: true}} /><Vig /></Camera>; }},
  {s: '045', w: 'Қай көзі', r: () => { const f = F(); return <Camera z={[1.2, 1.25]} focus={[1100, 620]}><EyeStage f={f} ayaz={{talk: true, eyes: 'back'}} zhaken={{expr: 'shock'}} /></Camera>; }},
  {s: '046', r: () => { const f = F(); return <Camera z={[2.6, 2.7]} focus={[1610, 640]}><EyeStage f={f} zhaken={{expr: 'scared', eyes: Math.floor(f / 18) % 2 ? 'side' : 'back', ua: 30, el: 60, hand: 'open'}} /><Sweat x={1585} y={445} s={1.1} /><Vig /></Camera>; }},
  {s: '046', w: 'Бірақ өтірікші', r: () => { const f = F(); return <Camera z={[2.2, 2.3]} focus={[1610, 650]}><EyeStage f={f} zhaken={{expr: 'sly', eyes: 'side'}} /><Vig /></Camera>; }},
  {s: '047', r: () => { const f = F(); return <Camera z={[2.0, 2.1]} focus={[1540, 640]} shake={[2]} shakeAmp={6}><EyeStage f={f} zhaken={{talk: true, expr: 'scared', ua: 92, el: 0, hand: 'point'}} /><Sweat x={1585} y={445} s={1.1} /><Vig /></Camera>; }},
  {s: '048', r: () => { const f = F(); return <Camera z={[2.6, 2.6]} focus={[660, 630]} shake={[2]} shakeAmp={10}><EyeStage f={f} ayaz={{talk: true, expr: 'stern'}} /><Vig /></Camera>; }},
  {s: '049', r: () => { const f = F(); return <Camera z={[2.2, 2.3]} focus={[1580, 640]}><EyeStage f={f} zhaken={{talk: true, expr: 'scared', ua: 70 + Math.sin(f * 0.5) * 30, el: 40, hand: 'open', uaB: 60 + Math.cos(f * 0.5) * 30, elB: 40, handB: 'open'}} /><Sweat x={1585} y={445} s={1.1} /><Sweat x={1640} y={470} s={0.9} /><Vig /></Camera>; }},
  {s: '050', r: () => { const f = F(); return <Camera z={[1.7, 1.75]} focus={[470, 560]}><EyeStage f={f} ayaz={{talk: true, eyes: 'back', head: -4}} /><Vig /></Camera>; }},
  {s: '051', r: () => { const f = F(); return <Camera z={[2.3, 2.4]} focus={[330, 690]}><EyeStage f={f} erbol={{talk: true, expr: 'calm', ua: 30, el: 60, hand: 'open'}} /><Vig /></Camera>; }},
  {s: '052', r: () => { const f = F(); const k = lerp(f, 0, 45, 0, 1); return <g><OrdaIn /><rect width={1920} height={1080} fill="#2A1A10" opacity={0.3} /><HorseFace x={960} y={560} s={1.45} coat={TOR} eyesShine={lerp(f, 30, 60, 0, 1)} /><BigHand x={745 - k * 700} y={660 + k * 260} s={0.92} rot={-20 - k * 20} /><BigHand x={1175 + k * 700} y={660 + k * 260} s={0.92} rot={20 + k * 20} flip /><Vig /></g>; }},
  {s: '052', w: 'жалт-жұлт', r: () => { const f = F(); return <Camera z={[1.15, 1.2]} focus={[960, 600]}><EyeStage f={f} head={lerp(f, 0, 30, 28, 0)} cover={false} zhaken={{expr: 'shock'}} erbol={{expr: 'smile'}} /></Camera>; }},
  {s: '053', r: () => { const f = F(); return <Camera z={[1.6, 1.7]} focus={[700, 560]}><EyeStage f={f} head={0} cover={false} ayaz={{talk: true, ua: 60, el: 40, hand: 'palmUp'}} /><Vig /></Camera>; }},
  {s: '053', w: 'Ал бөтеннің', r: () => { const f = F(); return <Camera z={[1.15, 1.2]} focus={[1100, 600]}><EyeStage f={f} head={0} cover={false} ayaz={{talk: true, facing: 1, ua: 95, el: 0, hand: 'point', expr: 'stern'}} zhaken={{expr: 'scared'}} /><Sweat x={1585} y={445} s={1.1} /></Camera>; }},
  {s: '054', r: () => { const f = F(); const kn = 35; return <Camera z={[1.4, 1.5]} focus={[1300, 640]}><EyeStage f={f} head={0} cover={false} zhaken={{pose: f < kn ? 'stand' : 'kneel2', expr: 'ashamed', ua: f < kn ? 20 : 60, el: 70, hand: 'open', uaB: 50, elB: 80, handB: 'open', y: 1050}} /></Camera>; }},
  {s: '055', r: () => <Camera z={[1.9, 2.0]} focus={[940, 440]}><Court guards={false} berdibek={BERD_SIT} khan={{talk: true, ua: 88, el: 4, hand: 'point', expr: 'stern'}} /><Vig /></Camera>},
  {s: '055', w: 'Ал Жәкен айыбы', r: () => { const f = F(); return <Camera z={[1.1, 1.15]} focus={[960, 620]}><EyeStage f={f} head={0} cover={false} ayaz={{x: 560}} zhaken={{pose: 'kneel2', expr: 'ashamed', ua: 60, el: 70, hand: 'open'}} erbol={{x: lerp(f, 0, 40, 300, 700), pose: f < 40 ? 'walk' : 'stand', ua: f < 40 ? undefined : 80, el: 10, hand: 'grip', expr: 'smile'}} noAyaz /></Camera>; }},
  {s: '056', r: () => { const f = F(); const hx = 1200 - f * HWALK(1.05); return <Camera z={[1, 1.05]} focus={[960, 640]}><Court><Horse x={hx} y={1040} s={1.05} facing={-1} coat={TOR} dark={TOR_D} blaze reins="down" walk={1} name="tor" /><Erbol x={hx - 430} y={1050} s={1.2} facing={-1} pose="walk" walkSp={0.07} expr="smile" /></Court></Camera>; }},
];
