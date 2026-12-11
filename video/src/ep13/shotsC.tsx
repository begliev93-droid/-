// 4. Әмиянның сыры + 5. Соңы (051–077)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Orda13, Bazaar13, Vignette} from '../lib/p2/scenery13';
import {rnd} from '../lib/util';
import {F, wf} from './h';
import {AyazOut, Land, Field} from './sets';
import {Purse, Coin, CoinPile, FlyCoin, Cow} from './props';
import {Ayaz2, Khan2, Tokbai2, KulmyrzaNP, Sarsen, Guard2, Kid, Wife, PurseIn, Y, SC} from './common';

type P = Record<string, unknown>;
// хан ордасы: хан тақта, жасауылдар; Сәрсен — сол, Аяз — орта, Құлмырза — оң
const Court: React.FC<{ay?: P; ku?: P; sa?: P; kh?: P; children?: React.ReactNode}> = ({ay = {}, ku = {}, sa = {}, kh = {}, children}) => <Orda13>
  <Guard2 x={250} y={830} s={0.9} yaw={30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
  <Guard2 x={1670} y={830} s={0.9} yaw={-30} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
  <Khan2 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40}} emo="stern" {...kh} />
  <Sarsen x={380} y={Y} s={SC} yaw={32} lookAt={760} emo="sad" {...sa} />
  <Ayaz2 x={760} y={Y} s={SC} yaw={30} lookAt={1300} emo="calm" {...ay} />
  <KulmyrzaNP x={1300} y={Y} s={SC} yaw={-30} lookAt={760} emo="proud" {...ku} />
  {children}
</Orda13>;
const PURSE_K = <PurseIn r={190} />;

// кілем үстіндегі алтын (ірі план, жоғарыдан)
const CarpetMacro: React.FC<{n: number; fill: number; peek?: boolean; hand?: number; children?: React.ReactNode}> = ({n, fill, peek, hand = 0, children}) => <g>
  <rect width={1920} height={1080} fill="#A8202A" />
  {Array.from({length: 6}).map((_, i) => <rect key={i} x={60 + i * 30} y={60 + i * 30} width={1800 - i * 60} height={960 - i * 60} fill="none" stroke={i % 2 ? '#F0C060' : '#1E5A6A'} strokeWidth={i % 2 ? 6 : 14} />)}
  {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${300 + (i % 6) * 260} ${300 + Math.floor(i / 6) * 240} q 40 -50 80 0 q -40 50 -80 0`} stroke="#F0C060" strokeWidth={5} fill="none" opacity={0.5} />)}
  <CoinPile x={760} y={640} n={n} s={2.2} spread={2.4} seed={3} />
  <Purse x={1300} y={600} s={4.2} open={1} fill={fill} peek={peek} />
  {children}
  {hand > 0 && <g transform={`translate(${mix0(760, 1300, hand)},${560 - Math.sin(hand * Math.PI) * 120})`}><path d="M -40 -200 L 30 -200 L 40 -20 Q 0 20 -40 -20 Z" fill="#D7A076" stroke="#7A4A2E" strokeWidth={4} /><rect x={-60} y={-320} width={110} height={130} rx={20} fill="#1D3466" /><Coin x={0} y={0} s={2.2} /></g>}
  <Vignette id="cm" k={1.2} />
</g>;
const mix0 = (a: number, b: number, t: number) => a + (b - a) * t;

// дала: сиыр жетектеген балалар
const Meadow: React.FC<{children?: React.ReactNode}> = ({children}) => <Land t="day" id="md" horizon={580}>{children}</Land>;
const Family: React.FC<{f: number; laugh?: boolean}> = ({f, laugh}) => { const x = 1500 - Math.min(f, 200) * 3.2; const walk = f < 200;
  return <>
    <Cow x={x + 40} y={1000} s={0.95} facing={-1} walk={walk} c="#9A3A1E" />
    <Cow x={x + 420} y={1020} s={1.0} facing={-1} walk={walk} ph={1.4} c="#6A2A14" />
    <Kid n={1} x={x - 140} y={1010} s={1.5} pose={walk ? 'walk' : 'stand'} yaw={-50} emo={laugh ? 'laugh' : 'joy'} A={{sh: 40, el: 20, hand: 'grip'}} voice="БАЛА" />
    <Kid n={2} x={x + 230} y={1020} s={1.5} pose={walk ? 'walk' : 'stand'} yaw={-40} emo={laugh ? 'laugh' : 'joy'} voice="ҚЫЗЫ" />
    <Wife x={420} y={1010} s={SC} yaw={30} lookAt={x} emo="moved" A={{sh: 30, el: 110, hand: 'chest'}} voice="ӘЙЕЛІ" />
    <Sarsen x={620} y={1010} s={SC} yaw={30} lookAt={x} emo="joy" A={{sh: 20, el: 40, ab: 20, hand: 'open'}} />
    <Kid n={3} x={250} y={1010} s={1.5} yaw={30} emo="joy" />
  </>; };

export const shotsC: ShotDef[] = [
  // 051 хан ордасы: хан тақта, жұрт жиналды
  {s: '051', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 560]}><Court ku={{item: PURSE_K, A: {sh: 40, el: 80, hand: 'grip'}}} /></Camera><NameTag name="ХАН" role="ел билеушісі" at={wf('051', 'Хан да')} dur={90} c="#D9AE4A" align="right" /></>},
  // 052 ҚҰЛМЫРЗА Сәрсенді нұсқайды
  {s: '052', r: () => <Camera z={[1.25, 1.3]} focus={[1050, 640]}><Court ku={{emo: 'angry', yaw: -30, lookAt: 380, item: PURSE_K, A: {sh: 40, el: 80, hand: 'grip'}, B: {sh: [[0, 10], [12, 84]], el: [[0, 20], [12, 6]], hand: 'point'}}} sa={{emo: 'worried'}} /></Camera>},
  // 053 СӘРСЕН басын төмен салып, сабырлы
  {s: '053', r: () => <Camera z={[1.3, 1.36]} focus={[560, 640]}><Court sa={{emo: [[0, 'sad'], [wf('053', 'Өзім аш'), 'determined']], pitch: [[0, 0.3], [wf('053', 'Өзім аш'), 0.05]], A: {sh: 40, el: 120, ab: 20, hand: 'chest'}}} /></Camera>},
  // 054 АЯЗ сұрайды
  {s: '054', r: () => <Camera z={[1.3, 1.35]} focus={[1000, 620]}><Court ay={{emo: 'think', A: {sh: [[0, 10], [14, 50]], el: [[0, 30], [14, 60]], ab: 20, hand: 'palmUp'}}} ku={{item: PURSE_K, A: {sh: 40, el: 80, hand: 'grip'}, emo: 'proud'}} /></Camera>},
  // 055 ҚҰЛМЫРЗА қолын көтеріп ант етеді
  {s: '055', r: () => <><Camera z={[1.3, 1.36]} focus={[1200, 600]}><Court ku={{emo: 'determined', item: PURSE_K, A: {sh: 40, el: 80, hand: 'grip'}, B: {sh: [[0, 10], [10, 150]], el: [[0, 20], [10, 30]], ab: 10, hand: 'open'}, pitch: -0.1}} /></Camera><KeyWord text="ЕКІ ЖҮЗ!" at={2} dur={60} x={600} y={190} size={110} accent="#F2C440" /></>},
  // 056 АЯЗ алақанын ашады; Құлмырза әмиянды береді
  {s: '056', r: () => { const f = F(); const h = wf('056', 'Әмиянды') + 14; return <Camera z={[1.25, 1.3]} focus={[1030, 640]}><Court
    ay={{yaw: 40, emo: 'calm', A: {sh: [[0, 10], [10, 70]], el: [[0, 30], [10, 20]], hand: f > h ? 'grip' : 'palmUp'}, item: f > h ? <PurseIn r={170} /> : undefined}}
    ku={{emo: 'suspicious', lean: [[0, 0], [h - 8, 10], [h + 6, 0]], A: {sh: [[0, 40], [h - 8, 80], [h + 6, 20]], el: [[0, 80], [h - 8, 10], [h + 6, 30]], hand: 'grip'}, item: f < h ? PURSE_K : undefined}} /></Camera>; }},
  // 057 ірі план: кілемге алтын төгіледі; бір-бірлеп салады; соңғы тиын әрең сыяды
  {s: '057', r: () => { const f = F(); const p1 = wf('057', 'Сосын'), p2 = wf('057', 'Жүзінші'); const dur = 270;
    const k = f < p1 ? 0 : Math.min(1, (f - p1) / (p2 - p1)); const n = Math.round(100 - k * 99);
    return <><Camera z={[1.0, 1.06]} focus={[960, 560]}><CarpetMacro n={f < 12 ? Math.round(f * 8) : n} fill={f < p1 ? 0.2 : 0.2 + k * 0.9} peek={f > p2} hand={f > p1 && f < p2 ? ((f - p1) % 18) / 18 : 0}>
      {f < 20 && Array.from({length: 14}).map((_, i) => <FlyCoin key={i} from={[1250, 420]} to={[620 + rnd(i) * 300, 600 + rnd(i + 4) * 100]} t={(f - i) / 10} s={2.2} />)}
    </CarpetMacro></Camera>
      <KeyWord text={`${Math.min(100, Math.max(1, 100 - n + 1))} / 100`} at={p1} dur={p2 - p1 + 50} x={480} y={180} size={90} accent="#F2C440" rot={0} />
      <KeyWord text="ӘРЕҢ СЫЙДЫ" at={p2 + 6} dur={70} x={1300} y={180} size={90} />{void dur}</>; }},
  // 058 АЯЗ толы әмиянды жоғары көтереді
  {s: '058', r: () => <><Camera z={[1.2, 1.25]} focus={[860, 600]}><Court ay={{yaw: 10, emo: 'determined', lookAt: 1300, A: {sh: [[0, 30], [14, 150]], el: [[0, 40], [14, 20]], ab: 8, hand: 'grip'}, item: <PurseIn r={180} s={0.7} />}} ku={{emo: 'flustered'}} sa={{emo: 'surprised'}} /></Camera>
    <KeyWord text="100 — ӘРЕҢ СЫЯДЫ" at={wf('058', 'Жүз алтынның')} dur={60} x={1300} y={180} size={76} /><KeyWord text="200 — СЫЙМАЙДЫ" at={wf('058', 'Екі жүз')} dur={60} x={1300} y={180} size={84} accent="#F26B3A" /></>},
  // 059 Құлмырзаның маңдайында тер
  {s: '059', r: () => <><Camera z={[1.55, 1.65]} focus={[1300, 540]}><Court ku={{emo: [[0, 'flustered'], [wf('059', 'Құлмырзаның'), 'caught']], head: [[0, 0], [30, -12], [60, 10], [90, 0]]}} /></Camera><KeyWord text="ТЕР ШЫҚТЫ" at={wf('059', 'тер')} dur={45} x={600} y={200} size={84} /></>},
  // E14 қобалжыған дем
  {s: 'E14', r: () => <Camera z={[1.55, 1.6]} focus={[1300, 540]}><Court ku={{emo: 'caught', pitch: [[0, 0], [30, 0.15], [60, 0], [90, 0.15]], A: {sh: [[0, 10], [40, 60]], el: [[0, 20], [40, 150]], hand: 'open'}}} /></Camera>},
  // 060 АЯЗ орта план
  {s: '060', r: () => { const a = wf('060', 'Ал мұнда'), b = wf('060', 'Ендеше'); return <><Camera z={[1.25, 1.3]} focus={[880, 620]}><Court ay={{yaw: 25, emo: [[0, 'calm'], [b, 'stern']], item: <PurseIn r={180} />, A: {sh: [[0, 30], [a, 70], [b, 40]], el: [[0, 60], [a, 30]], hand: 'grip'}, B: {sh: [[0, 10], [b, 70]], el: [[0, 30], [b, 10]], hand: 'point'}}} ku={{emo: 'caught'}} /></Camera>
    <KeyWord text="БҰЛ СІЗДІҢ ӘМИЯН ЕМЕС" at={b} dur={70} x={1300} y={180} size={74} accent="#F26B3A" /></>; }},
  // E15 Құлмырза шошып ішке тыныс алады
  {s: 'E15', r: () => <Camera z={[1.45, 1.48]} focus={[1300, 560]}><Court ku={{emo: 'shock', lean: [[0, 0], [5, -6]]}} /></Camera>},
  // 061 «Қалайша менікі емес?!» — орнынан ұшып тұрады
  {s: '061', r: () => <Camera z={[1.3, 1.35]} focus={[1250, 600]} shake={[3]} shakeAmp={10}><Court ku={{emo: 'rage', lean: [[0, -6], [6, 10]], A: {sh: [[0, 20], [6, 60]], el: [[0, 60], [6, 30]], ab: 40, hand: 'open'}, B: {sh: [[0, 20], [6, 60]], el: [[0, 60], [6, 30]], ab: 40, hand: 'open'}}} /></Camera>},
  // 062 АЯЗ әмиянды Сәрсенге қарай бұрады
  {s: '062', r: () => { const t = wf('062', 'Ал мына'); return <><Camera z={[1.1, 1.15]} focus={[760, 640]}><Court ay={{yaw: [[0, 30], [t, -30]], lookAt: undefined, emo: 'warm', item: <PurseIn r={180} />, A: {sh: [[0, 30], [t + 10, 70]], el: [[0, 60], [t + 10, 20]], hand: 'grip'}}} sa={{emo: [[0, 'sad'], [t + 20, 'surprised']]}} ku={{emo: 'flustered'}} /></Camera>
    <KeyWord text="КҮТЕ ТҰРЫҢЫЗ" at={wf('062', 'Күте')} dur={45} x={1350} y={190} size={78} /></>; }},
  // 063 Сәрсеннің қолына әмиян; Құлмырза бозарады
  {s: '063', r: () => { const f = F(); const g = 24; const k = wf('063', 'Құлмырзаның'); return <Camera z={[1.1, 1.15]} focus={[900, 640]}><Court
    ay={{yaw: -30, lookAt: 380, emo: 'warm', item: f < g ? <PurseIn r={180} /> : undefined, A: {sh: [[0, 70], [g + 6, 10]], el: [[0, 20], [g + 6, 30]], hand: f < g ? 'grip' : 'relax'}}}
    sa={{emo: [[0, 'surprised'], [g, 'moved']], A: {sh: [[0, 10], [g - 6, 70], [g + 30, 50]], el: [[0, 20], [g - 6, 20], [g + 30, 70]], hand: f < g ? 'palmUp' : 'grip'}, item: f >= g ? <PurseIn r={170} /> : undefined}}
    ku={{emo: [[0, 'flustered'], [k, {pale: 1, bi: 0.7, lid: 1.15, jaw: 0.25, sm: -0.3, sweat: 0.8}]]}} /></Camera>; }},
  // E16 сасқан күлкі
  {s: 'E16', r: () => <Camera z={[1.45, 1.5]} focus={[1300, 560]}><Court ku={{emo: {sm: 0.45, bi: 0.6, lid: 0.95, pale: 0.6, sweat: 0.9, asym: 0.4, blush: 0.3}, head: [[0, 0], [10, -6], [22, 6], [34, 0]], A: {sh: 20, el: 120, ab: 30, hand: 'open'}}} /></Camera>},
  // 064 «Жүз... Жүз болатын» — қолын созып кекештенеді
  {s: '064', r: () => <Camera z={[1.25, 1.3]} focus={[1100, 620]}><Court ku={{emo: [[0, 'pleading'], [wf('064', 'Шатастырып'), 'ashamed']], lean: 8, A: {sh: 70, el: 20, ab: 10, hand: 'open'}, B: {sh: [[0, 10], [20, 60]], el: 40, hand: 'open'}, lookAt: 380}} sa={{item: <PurseIn r={170} />, A: {sh: 40, el: 80, hand: 'grip'}, emo: 'worried'}} /></Camera>},
  // E17 хан: «Һм-м.»
  {s: 'E17', r: () => <Camera z={[1.7, 1.72]} focus={[960, 470]}><Court kh={{emo: 'stern', pitch: [[0, 0], [8, 0.12], [18, 0]]}} /></Camera>},
  // 065 ХАН тақтан қабағын түйіп сөйлейді
  {s: '065', r: () => <><Camera z={[1.55, 1.6]} focus={[960, 500]}><Court kh={{emo: 'angry', yaw: -15, A: {sh: [[0, 28], [20, 60]], el: [[0, 38], [20, 50]], hand: 'point'}}} /></Camera><KeyWord text="КІМ СЕНЕДІ?" at={wf('065', 'кім сенеді')} dur={50} x={1450} y={220} size={84} /></>},
  // 066 Құлмырза басын төмен салады; 5-сабақ
  {s: '066', r: () => <Camera z={[1.25, 1.3]} focus={[1250, 640]}><Court ku={{emo: 'ashamed', pitch: [[0, 0], [20, 0.5]], lean: [[0, 0], [20, 6]], A: {sh: 6, el: 10}, B: {sh: 4, el: 10}}} sa={{item: <PurseIn r={170} />, A: {sh: 40, el: 80, hand: 'grip'}, emo: 'calm'}} /></Camera>},
  // 067 АЯЗ үкім: он + он
  {s: '067', r: () => { const f = F(); const a = wf('067', 'Он алтын'), b = wf('067', 'Тағы он'); return <><Camera z={[1.1, 1.15]} focus={[900, 640]}><Court
    ay={{yaw: 20, emo: 'stern', A: {sh: [[0, 10], [a, 70]], el: [[0, 30], [a, 40]], ab: 20, hand: 'open'}, B: {sh: [[0, 10], [b, 70]], el: [[0, 30], [b, 40]], ab: 20, hand: 'open'}}}
    sa={{emo: [[0, 'worried'], [a, 'surprised']], A: {sh: [[0, 60], [10, 70], [24, 6]], el: [[0, 20], [24, 14]], hand: f < 14 ? 'palmUp' : 'relax'}, item: f < 14 ? <PurseIn r={170} /> : undefined}}
    ku={{emo: 'ashamed', item: f > 20 ? PURSE_K : undefined, A: {sh: 40, el: 80, hand: 'grip'}}} /></Camera>
    <KeyWord text="ЕКІ ЕСЕ" at={wf('067', 'екі есе')} dur={50} x={1350} y={190} size={96} accent="#F2C440" /><KeyWord text="10 + 10" at={b} dur={70} x={1350} y={190} size={110} accent="#F2C440" /></>; }},
  // 068 Құлмырза жиырма алтынды Сәрсеннің алақанына санап салады; Сәрсеннің көзінде жас
  {s: '068', r: () => { const f = F(); const tear = wf('068', 'Сәрсеннің көзіне'); return <><Camera z={[1.35, 1.4]} focus={[660, 620]}><Orda13>
    <Sarsen x={460} y={Y} s={SC} yaw={40} lookAt={860} emo={[[0, 'surprised'], [tear, 'moved']]} A={{sh: 50, el: 40, hand: 'palmUp'}} item={<CoinPile x={0} y={0} n={Math.min(20, Math.floor(f / 6))} s={0.45} spread={0.3} />} />
    <KulmyrzaNP x={860} y={Y} s={SC} yaw={-40} lookAt={460} pitch={0.25} emo="ashamed" A={{sh: 55, el: 50, hand: 'pinch'}} B={{sh: 40, el: 80, hand: 'grip'}} itemB={<PurseIn r={190} s={0.45} open={0.8} />} />
    {f < tear && Array.from({length: 20}).map((_, i) => <FlyCoin key={i} from={[740, 600]} to={[600, 640]} t={(f - i * 6) / 8} s={0.6} />)}
  </Orda13></Camera><KeyWord text="ЖИЫРМА АЛТЫН" at={4} dur={60} x={1300} y={190} size={84} accent="#F2C440" /></>; }},
  // E18 «Һ... рахмет...»
  {s: 'E18', r: () => <Camera z={[1.5, 1.55]} focus={[560, 560]}><Orda13>
    <Sarsen x={520} y={Y} s={SC} yaw={30} lookAt={860} emo={{bi: 0.7, bo: -0.2, sm: 0.4, lid: 0.7, tear: 1, blush: 0.5}} pitch={[[0, 0], [10, 0.1], [20, 0]]} A={{sh: 50, el: 40, hand: 'palmUp'}} item={<CoinPile x={0} y={0} n={20} s={0.45} spread={0.3} />} />
  </Orda13></Camera>},
  // 069 СӘРСЕН қолын кеудесіне қойып иіледі
  {s: '069', r: () => <Camera z={[1.1, 1.15]} focus={[760, 640]}><Court sa={{emo: 'moved', yaw: 20, lookAt: 760, pose: 'bow', lean: [[0, 0], [20, 8], [60, 8], [80, 2]], A: {sh: 40, el: 120, ab: 20, hand: 'chest'}}} ay={{yaw: -25, lookAt: 380, emo: 'warm'}} ku={{emo: 'ashamed', pitch: 0.4}} /></Camera>},
  // 070 6-сабақ: хан ордасы, жалпы
  {s: '070', r: () => <Camera z={[1.0, 1.04]} focus={[960, 560]}><Court sa={{emo: 'joy'}} ay={{emo: 'calm', yaw: 0}} ku={{emo: 'ashamed', pitch: 0.4, yaw: 40}} /></Camera>},
  // 071 хан мен Аяз ордада оңаша
  {s: '071', r: () => <Camera z={[1.25, 1.3]} focus={[960, 640]}><Orda13>
    <Khan2 x={1160} y={Y} s={SC} yaw={-35} lookAt={760} emo="suspicious" A={{sh: [[0, 10], [20, 40]], el: [[0, 30], [20, 70]], hand: 'palmUp'}} />
    <Ayaz2 x={760} y={Y} s={SC} yaw={35} lookAt={1160} emo="calm" />
  </Orda13></Camera>},
  // 072 АЯЗ байсалды
  {s: '072', r: () => <Camera z={[1.4, 1.45]} focus={[820, 600]}><Orda13>
    <Khan2 x={1160} y={Y} s={SC} yaw={-35} lookAt={760} emo="think" />
    <Ayaz2 x={760} y={Y} s={SC} yaw={30} lookAt={1160} emo={[[0, 'calm'], [wf('072', 'Оны өз'), 'warm']]} />
  </Orda13></Camera>},
  // E20 жылы жымиыс
  {s: 'E20', r: () => <Camera z={[1.5, 1.52]} focus={[800, 560]}><Orda13>
    <Ayaz2 x={760} y={Y} s={SC} yaw={30} lookAt={1160} emo={{sm: 0.7, lid: 0.75, squint: 0.3}} />
  </Orda13></Camera>},
  // 073 хан басын изейді
  {s: '073', r: () => <Camera z={[1.45, 1.5]} focus={[1120, 600]}><Orda13>
    <Khan2 x={1160} y={Y} s={SC} yaw={-30} lookAt={760} emo={[[0, 'think'], [40, 'warm']]} pitch={[[0, 0], [50, 0], [58, 0.2], [66, 0], [74, 0.18], [82, 0]]} />
    <Ayaz2 x={760} y={Y} s={SC} yaw={35} lookAt={1160} emo="calm" />
  </Orda13></Camera>},
  // E19 «Һм. Жөн.»
  {s: 'E19', r: () => <Camera z={[1.5, 1.55]} focus={[1120, 560]}><Orda13>
    <Khan2 x={1160} y={Y} s={SC} yaw={-30} lookAt={760} emo="warm" A={{sh: [[0, 10], [20, 40]], el: [[0, 30], [20, 60]], hand: 'open'}} />
  </Orda13></Camera>},
  // 074 Сәрсеннің балалары екі сиырды жетектеп келеді; базарда Құлмырза әмиянын екі рет байлайды
  {s: '074', r: () => { const f = F(); const k = wf('074', 'Ал Құлмырза'); return f < k ? <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Meadow><Family f={f} /></Meadow></Camera><KeyWord text="ЕКІ САУЫН СИЫР" at={wf('074', 'екі сауын')} dur={50} x={960} y={180} size={84} /></>
    : <><Camera z={[1.4, 1.5]} focus={[1000, 580]}><Bazaar13>
      <KulmyrzaNP x={1000} y={Y} s={SC} yaw={-10} pitch={0.35} emo="suspicious" A={{sh: 50, el: 60 + Math.sin(f * 0.4) * 20, hand: 'pinch'}} B={{sh: 45, el: 70, hand: 'grip'}} itemB={<g transform="rotate(190)"><Purse s={0.55} tied={Math.min(2, (f - k) / 40)} /></g>} />
    </Bazaar13></Camera><KeyWord text="ЕКІ ҚАБАТ" at={wf('074', 'екі қабат') - k + k} dur={50} x={600} y={190} size={84} /></>; }},
  // E21–E23 балалар мен әйелінің қуанышы
  {s: 'E21', r: () => <Camera z={[1.15, 1.2]} focus={[800, 640]}><Meadow><Family f={200} laugh /></Meadow></Camera>},
  // 075 Аяз ақ ордасының алдында, күн батып барады
  {s: '075', r: () => <Camera z={[1.0, 1.1]} focus={[960, 620]}><AyazOut t="sunset" id="ss">
    <Ayaz2 x={1200} y={Y} s={SC} yaw={-20} lookAt={300} emo="calm" A={{sh: -20, el: 40, hand: 'grip'}} B={{sh: -20, el: 40}} />
  </AyazOut></Camera>},
  // 076 жазылу
  {s: '076', r: () => <Camera z={[1.1, 1.0]} focus={[960, 580]}><AyazOut t="sunset" id="ss2">
    <Ayaz2 x={1200} y={Y} s={SC} yaw={-30} lookAt={300} emo="warm" />
  </AyazOut></Camera>},
  // 077 Тоқбай егістікке бидай шашып, жерге үңіліп отыр
  {s: '077', r: () => { const f = F(); const sit = wf('077', 'көктемін'); return <Camera z={[1.05, 1.15]} focus={[960, 640]}><Field t="day">
    <Tokbai2 x={900 + Math.min(f, sit) * 1.2} y={Y} s={SC} pose={f < sit ? 'walk' : 'crouch'} walkSp={0.08} yaw={f < sit ? 50 : 30} pitch={f < sit ? 0 : 0.4} emo={f < sit ? 'determined' : 'think'}
      A={f < sit ? {sh: 50 + Math.sin(f * 0.3) * 30, el: 30, ab: 30, hand: 'open'} : {sh: 50, el: 120, hand: 'relax'}} B={{sh: 40, el: 90, hand: 'grip'}} />
    {f < sit && Array.from({length: 18}).map((_, i) => { const t = ((f + i * 7) % 26) / 26; return <ellipse key={i} cx={1000 + Math.min(f, sit) * 1.2 + t * 80 + i * 3} cy={720 + t * t * 280} rx={3} ry={1.8} fill="#F2D07A" />; })}
  </Field></Camera>; }},
  // E24 «Ех... неге көктемейді екен?»
  {s: 'E24', r: () => <Camera z={[1.45, 1.5]} focus={[1050, 660]}><Field t="sunset" id="fs">
    <Tokbai2 x={1050} y={Y} s={SC} pose="crouch" yaw={20} pitch={0.3} emo={{bi: 0.7, knit: 0.3, sm: -0.3, lid: 0.9, asym: 0.5}} head={[[0, 0], [30, -10], [60, 10]]} A={{sh: 50, el: 130, hand: 'relax'}} />
  </Field></Camera>},
];
void Vignette; void Coin; void useCurrentFrame;
