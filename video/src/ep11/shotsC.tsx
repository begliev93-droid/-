import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {Aigerim, Erasyl, Ata, Ana, Alayaq, Sybailas, Policei, Azhe, Kempir} from '../lib/ep11/cast';
import {Bazaar, Stall, Handbag, PhoneBig, Dastarkhan, Wrist, Bracelet} from '../lib/ep11/scenery';
import {Table} from '../lib/ep10/scenery';
import {Sparkle, Vignette, Rays, Hearts} from '../lib/fx';
import {lerp} from '../lib/util';
import {OUT} from '../lib/theme';
import {F, D, wf} from './h';
import {Notebook, Home, Thought} from './common';

const Hide: React.FC<{children?: React.ReactNode}> = ({children}) => <>{children}<Stall x={1440} y={1080} kind="melon" c={2} ah={170} /></>;
const Scam: React.FC<{f: number; kemp?: any; ala?: any; ala2?: any}> = ({kemp = {}, ala = {}}) => <g><Kempir x={1150} y={1000} s={0.95} facing={-1} {...kemp} /><Alayaq x={900} y={1000} {...ala} /></g>;
const Party: React.FC<{children?: React.ReactNode}> = ({children}) => <Home>{children}<Dastarkhan x={960} y={960} s={1.05} /></Home>;

export const shotsC: ShotDef[] = [
  // ── 7. Тексеру
  {s: '077', r: () => <Camera z={[1.9, 2.0]} focus={[1400, 760]}><Bazaar back={false}><Hide><Ata x={1330} y={1000} item="cane" expr="focus" /><Aigerim x={1450} y={1000} s={1.05} facing={-1} talk expr="angry" pose="point" /></Hide></Bazaar></Camera>},
  {s: '078', r: () => { const f = F(); return <Camera z={[1.9, 2.0]} focus={[1380, 760]}><Bazaar back={false}><Hide><Ata x={1330} y={1000} item="cane" talk expr="focus" ua={lerp(f, 0, 15, 20, 75)} el={10} /><Aigerim x={1450} y={1000} s={1.05} facing={-1} expr="tired" /></Hide></Bazaar></Camera>; }},
  {s: '079', r: () => { const f = F(); const b = wf('079', 'Бір'), n = wf('079', 'Нөл'), e = wf('079', 'Екі'); if (f < b) return <Camera z={[2.0, 2.1]} focus={[1330, 740]}><Bazaar back={false}><Hide><Ata x={1330} y={1000} item="phone" ua={lerp(f, 0, 20, 10, 80)} el={lerp(f, 0, 20, 10, 60)} expr="focus" /></Hide></Bazaar></Camera>;
    return <Camera z={[1, 1.03]} focus={[960, 540]}><PhoneBig typed={f < n ? '1' : f < e ? '10' : f < e + 30 ? '102' : '102'} calling={f > e + 30} /></Camera>; }},
  {s: '080', r: () => <Camera z={[1.9, 2.0]} focus={[1330, 720]}><Bazaar back={false}><Hide><Ata x={1330} y={1000} item="phone" pose="think" talk expr="focus" /></Hide></Bazaar></Camera>},
  {s: '081', r: () => { const f = F(); const w = wf('081', 'Уақытты'); if (f < w) return <Camera z={[1.8, 1.9]} focus={[1450, 760]}><Bazaar back={false}><Hide><Aigerim x={1450} y={1000} s={1.05} facing={-1} item="notebook" ua={70} el={70} expr="focus" /></Hide></Bazaar></Camera>;
    return <Camera z={[1, 1.04]} focus={[960, 540]}><rect width={1920} height={1080} fill="#6A4A2A" /><g transform="translate(96,90) scale(0.9)"><Notebook lines={['14:20', 'ӘЙЕЛ: ЖАСЫЛ ОРАМАЛ', 'ЕР: ҰЗЫН, ҚАРА КУРТКА', 'СӨМКЕДЕ: ЖЫЛТЫР ЗАТ']} k={Math.min(1, (f - w) / ((D() - w) * 0.85))} /></g></Camera>; }},
  {s: '082', r: () => { const f = F(); return <Camera z={[1.9, 2.0]} focus={[1080, 720]}><Bazaar back={false}><Scam f={f} kemp={{item: 'money', ua: 60 + Math.sin(f * 0.4) * 10, el: 60, expr: 'focus'}} ala={{expr: 'smile', item: 'bracelet', ua: 70, el: 20, look: 0.6}} /></Bazaar></Camera>; }},
  {s: '083', r: () => <Camera z={[2.0, 2.1]} focus={[1520, 760]}><Bazaar back={false}><Hide><Aigerim x={1440} y={1000} s={1.05} facing={-1} expr="focus" /><Erasyl x={1580} y={1000} talk expr="shock" pose="hands" /></Hide></Bazaar></Camera>},
  {s: '084', r: () => { const f = F(); const g = wf('084', 'жай ғана'); return <Camera z={[1.3, 1.4]} focus={[1150, 700]}><Bazaar back={false}><Scam f={f} kemp={{item: 'money', ua: 60, el: 60, expr: 'focus'}} ala={{expr: 'smile', item: 'bracelet', ua: 70, el: 20}} /><Aigerim x={f < g ? lerp(f, 0, g, 1700, 1330) : 1330} y={1000} s={1.05} facing={-1} pose={f < g ? 'walk' : 'wave'} expr="smile" /><Stall x={1800} y={1080} kind="melon" c={2} /></Bazaar></Camera>; }},
  {s: '085', r: () => <Camera z={[1.6, 1.65]} focus={[1150, 700]}><Bazaar back={false}><Scam f={0} kemp={{item: 'money', ua: 60, el: 60, expr: 'shock'}} ala={{expr: 'angry', item: 'bracelet', ua: 50, el: 20}} /><Aigerim x={1330} y={1000} s={1.05} facing={-1} talk expr="focus" /></Bazaar></Camera>},
  {s: '086', r: () => { const f = F(); const s2 = wf('086', 'Жасыл білек'), m = wf('086', 'Әже ақшасын'); if (f >= s2 && f < m) return <Camera z={[1, 1.02]} focus={[960, 540]}><rect width={1920} height={1080} fill="#5A4A3A" /><g transform="translate(960,540) rotate(-4)"><rect x={-330} y={-500} width={660} height={1000} rx={60} fill="#1E1B3A" stroke={OUT} strokeWidth={8} /><svg x={-300} y={-450} width={600} height={900} viewBox="500 300 900 600" preserveAspectRatio="xMidYMid slice"><Wrist /></svg></g></Camera>;
    return <Camera z={[1.6, 1.65]} focus={[1180, 700]}><Bazaar back={false}><Scam f={f} kemp={{item: f > m ? 'bag' : 'money', ua: f > m ? lerp(f, m, m + 20, 60, 20) : 60, el: 60, expr: f > m ? 'angry' : 'shock'}} ala={{expr: 'angry', item: 'bracelet', ua: 40, el: 20}} /><Aigerim x={1330} y={1000} s={1.05} facing={-1} item="phone" ua={80} el={20} expr="focus" /></Bazaar></Camera>; }},
  {s: '087', r: () => { const f = F(); const r = wf('087', 'Ол бұрылып'); if (f < r) return <Camera z={[2.6, 2.4]} focus={[900, 640]}><Bazaar back={false}><Alayaq x={900} y={1000} expr={f < r * 0.4 ? 'smile' : 'angry'} item="bracelet" /></Bazaar></Camera>;
    return <Camera z={[1.2, 1.25]} focus={[900, 700]}><Bazaar><Kempir x={1150} y={1000} s={0.95} facing={-1} expr="shock" /><Aigerim x={1330} y={1000} s={1.05} facing={-1} expr="shock" /><Alayaq x={lerp(f, r, D(), 880, -250)} y={1000} pose="run" facing={-1} expr="shock" /></Bazaar></Camera>; }},
  // ── 8. Әшкере
  {s: '088', r: () => { const f = F(); const stop = 35; return <Camera z={[1.3, 1.35]} focus={[700, 700]}><Bazaar><Policei x={420} y={1000} facing={1} pose={f > stop ? 'stand' : 'stand'} ua={f > stop - 10 ? 100 : 20} el={0} item="whistle" />
    <Alayaq x={f < stop ? lerp(f, 0, stop, 1500, 640) : 640} y={1000} pose={f < stop ? 'run' : 'stand'} facing={-1} expr="shock" sweat />
    <Sybailas x={f < stop + 10 ? lerp(f, 0, stop + 10, 1900, 900) : 900} y={980} pose={f < stop + 10 ? 'run' : 'stand'} facing={-1} expr="shock" /></Bazaar></Camera>; }},
  {s: '089', r: () => <Camera z={[1.8, 1.85]} focus={[540, 680]}><Bazaar back={false}><Policei x={420} y={1000} talk expr="determined" ua={90} el={0} /><Alayaq x={680} y={1000} facing={-1} expr="sad" item="bag" /></Bazaar></Camera>},
  {s: '090', r: () => { const f = F(); return <Camera z={[1, 1.06]} focus={[960, 560]}><rect width={1920} height={1080} fill="#CDBFA8" /><Handbag x={960} y={900} s={2.2} open={lerp(f, 0, 25, 0, 1)} n={20} />{f > 30 && <Sparkle x={760} y={420} s={1.4} />}{f > 30 && <Sparkle x={1200} y={450} s={1.2} at={30} />}</Camera>; }},
  {s: '091', r: () => <Camera z={[1.8, 1.9]} focus={[960, 720]}><Bazaar back={false}><Aigerim x={800} y={1000} s={1.05} expr="smile" /><Erasyl x={1000} y={1000} talk expr="shock" pose="hands" item="apple" /><Ata x={1200} y={1000} facing={-1} item="cane" expr="smile" /></Bazaar></Camera>},
  {s: '092', r: () => <Camera z={[1.6, 1.65]} focus={[800, 680]}><Bazaar back={false}><Policei x={600} y={1000} talk expr="smile" ua={60} el={40} /><Aigerim x={900} y={1000} s={1.05} facing={-1} item="notebook" ua={75} el={30} expr="happy" /></Bazaar></Camera>},
  {s: '093', r: () => <Camera z={[1.4, 1.45]} focus={[800, 680]}><Bazaar back={false}><Policei x={600} y={1000} talk expr="focus" /><Alayaq x={250} y={1000} expr="sad" /><Sybailas x={120} y={980} expr="sad" /><Aigerim x={900} y={1000} s={1.05} facing={-1} expr="focus" /><Ana x={1100} y={1000} facing={-1} expr="sad" item="bag" /></Bazaar></Camera>},
  {s: '094', r: () => <Camera z={[1.9, 2.0]} focus={[1100, 700]}><Bazaar back={false}><Ana x={1100} y={1000} facing={-1} talk expr="sad" look={-0.4} /><Aigerim x={900} y={1000} s={1.05} expr="sad" /></Bazaar></Camera>},
  {s: '095', r: () => { const f = F(); return <Camera z={[1.7, 1.8]} focus={[1220, 700]}><Bazaar back={false}><Ana x={1100} y={1000} facing={1} expr={f > 60 ? 'smile' : 'sad'} /><Ata x={1340} y={1000} facing={-1} talk expr="smile" ua={lerp(f, 0, 20, 20, 80)} el={20} item="cane" /></Bazaar></Camera>; }},
  {s: '096', r: () => { const f = F(); return <Camera z={[1.3, 1.35]} focus={[960, 700]}><Home><Table x={960} y={930} s={0.7} food={false} /><Ana x={760} y={1000} pose="sit" item="pencil" ua={60 + Math.sin(f * 0.8) * 4} el={70} expr="determined" /><Policei x={1250} y={1000} facing={-1} expr="smile" /><rect x={860} y={880} width={140} height={60} fill="#FFFFFF" stroke={OUT} strokeWidth={4} transform="rotate(-6,930,910)" /></Home></Camera>; }},
  // ── 9. Нағыз алтын
  {s: '097', r: () => <Camera z={[1, 1.1]} focus={[960, 590]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="happy" /><Ana x={560} y={872} expr="smile" /><Ata x={1400} y={872} hat={undefined} expr="smile" /></Party></Camera>},
  {s: '098', r: () => <Camera z={[1.6, 1.65]} focus={[760, 610]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="smile" /><Ana x={600} y={872} talk expr="sad" ua={60} el={60} /></Party></Camera>},
  {s: '099', r: () => { const f = F(); return <Camera z={[1.4, 1.5]} focus={[960, 610]}><Party><Azhe x={960} y={872} s={0.95} pose={f > 25 ? 'hug' : 'sit'} expr="happy" /><Aigerim x={lerp(f, 0, 25, 700, 860)} y={872} s={1.05} facing={1} expr="happy" pose={f > 25 ? 'hug' : 'walk'} /><Erasyl x={lerp(f, 0, 25, 1250, 1060)} y={872} facing={-1} expr="happy" pose={f > 25 ? 'hug' : 'walk'} />{f > 30 && <Hearts x={960} y={450} />}</Party></Camera>; }},
  {s: '100', r: () => <Camera z={[1.8, 1.9]} focus={[1040, 650]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="smile" /><Erasyl x={1120} y={872} facing={-1} talk expr="happy" ua={80} el={20} /></Party></Camera>},
  {s: '101', r: () => { const f = F(); const o = 10; return <Camera z={[1, 1.06]} focus={[960, 560]}><rect width={1920} height={1080} fill="#FCE1C8" /><Rays x={960} y={520} o={f > o ? 0.5 : 0} />
    {(() => { const k = Math.min(1, Math.max(0, (f - 4) / 14)); const SK = '#E2AE88'; const fl = (n: number, len: number) => 40 + (len - 40) * k;
      return <g><path d="M 760 1080 L 760 960 Q 960 930 1160 960 L 1160 1080 Z" fill="#2FB39A" stroke={OUT} strokeWidth={8} /><path d="M 760 975 Q 960 945 1160 975" stroke={OUT} strokeWidth={6} fill="none" />
        {[[-150, 200, -10], [-50, 235, -3], [50, 225, 3], [145, 185, 10]].map(([dx, len, rot], n) => <rect key={n} x={960 + dx - 42} y={660 - fl(n, len)} width={84} height={fl(n, len) + 60} rx={42} fill={SK} stroke={OUT} strokeWidth={7} transform={`rotate(${rot},${960 + dx},${700})`} />)}
        <path d={`M 770 860 Q ${lerp(k, 0, 1, 800, 640)} ${lerp(k, 0, 1, 760, 700)} ${lerp(k, 0, 1, 830, 680)} ${lerp(k, 0, 1, 700, 640)} Q ${lerp(k, 0, 1, 880, 740)} ${lerp(k, 0, 1, 690, 640)} 860 800 Z`} fill={SK} stroke={OUT} strokeWidth={7} />
        <path d="M 770 960 Q 740 760 800 680 L 1120 680 Q 1180 760 1150 960 Z" fill={SK} stroke={OUT} strokeWidth={8} />
        <path d="M 840 760 Q 960 800 1080 740" stroke="#C98E6A" strokeWidth={5} fill="none" opacity={k} />
        {k > 0.5 && <g opacity={Math.min(1, (k - 0.5) * 3)} transform="translate(930,860) rotate(-30) scale(3.4)"><path d="M 0 0 Q 10 -50 50 -60 Q 52 -20 0 0 Z" fill="#F2B632" stroke={OUT} strokeWidth={2} /><path d="M 4 -4 Q 24 -30 46 -54" stroke="#C9851E" strokeWidth={2} fill="none" /></g>}</g>; })()}
    {f > 20 && <Sparkle x={1110} y={640} s={1.5} />}</Camera>; }},
  {s: '102', r: () => { const f = F(); return <Camera z={[1.7, 1.8]} focus={[1040, 630]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="happy" ua={80} el={30} item="leaf" /><Erasyl x={1120} y={872} facing={-1} talk expr="happy" /></Party></Camera>; }},
  {s: '103', r: () => <Camera z={[1.7, 1.8]} focus={[1350, 630]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="happy" item="leaf" ua={70} el={40} /><Ata x={1400} y={872} hat={undefined} facing={-1} talk expr="smile" /></Party></Camera>},
  {s: '104', r: () => { const f = F(); return <Camera z={[1, 1.04]} focus={[960, 540]}><Notebook lines={['ІС № 2. ШЕШІЛДІ.', 'ЖЫЛТЫР — АЛТЫН ЕМЕС.', 'АЛТЫН — АДАМ.']} k={Math.min(1, Math.max(0, f - 20) / (D() * 0.75))} underline={2} /></Camera>; }},
  {s: '105', r: () => <Camera z={[1.9, 2.0]} focus={[760, 630]}><Party><Aigerim x={720} y={872} s={1.05} talk expr="smile" item="notebook" ua={60} el={60} /><Azhe x={960} y={872} s={0.95} pose="sit" expr="happy" item="leaf" ua={70} el={40} /></Party></Camera>},
  {s: '106', r: () => { const f = F(); return <Camera z={[1.4, 1]} focus={[960, 570]}><Party><Azhe x={960} y={872} s={0.95} pose="sit" expr="happy" item="leaf" ua={70} el={40} /><Ana x={460} y={872} expr="happy" /><Aigerim x={700} y={872} s={1.05} expr="happy" pose={f > 60 ? 'wave' : 'stand'} /><Erasyl x={1220} y={872} facing={-1} expr="happy" item="apple" /><Ata x={1460} y={872} hat={undefined} facing={-1} expr="smile" /></Party></Camera>; }},
];
