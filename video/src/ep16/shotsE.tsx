// Эмоция дыбыстары E01–E19: әрқайсысы өз ірі планымен (кейіпкердің өз дауысы)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {F} from './h';
import {Aul, Qozy, NightPlain, Rope, Rod, Fish} from './sets16';
import {Bank, Meadow, Staff} from './shotsA';
import {CouncilIn} from './shotsB';
import {Spring} from './shotsC';
import {AkzholK as Akzhol, Ana, Zholbasshy, Toleu, Qarabai, Qutlyq, Bekbolat, Zhanbai, Ride, Y, SC} from './common16';

const bound = {A: {sh: 15, el: 95, ab: 30, hand: 'fist' as const}, B: {sh: 15, el: 95, hand: 'fist' as const}};
const laughP = (a = 0.06) => Array.from({length: 8}).map((_, k) => [k * 6, k % 2 ? -a : a] as [number, number]);

export const shotsE: ShotDef[] = [
  // E01 АҚЖОЛ «Ха-ха!» — Төлеудің балығына күледі
  {s: 'E01', r: () => <Camera z={[2.3, 2.35]} focus={[900, 540]}><Bank id="a9" n={4}>
    <Akzhol x={900} y={Y} s={SC} yaw={30} lookAt={1300} pitch={laughP()} emo="laugh" A={{sh: 30, el: 110, ab: 20, hand: 'chest'}} />
  </Bank></Camera>},
  // E02 АНАСЫ «Ех, балам...» — басын шайқайды
  {s: 'E02', r: () => <Camera z={[2.3, 2.35]} focus={[1100, 530]}><Bank id="a9" n={4}>
    <Ana x={1100} y={Y} s={SC} yaw={-30} lookAt={700} pitch={0.08} head={[[0, 0], [8, -10], [16, 10], [24, -8], [32, 0]]} emo={{bi: 0.8, sm: 0.1, lid: 0.6}} A={{sh: 30, el: 115, hand: 'chest'}} />
  </Bank></Camera>},
  // E03 ҚҰТЛЫҚ «Апырай!» — тапталған шөпті көріп, қолын шайқайды
  {s: 'E03', r: () => <Camera z={[2.3, 2.35]} focus={[1000, 540]}><Meadow id="a16" trampled={1} herd={false}>
    <Qutlyq x={1000} y={Y} s={SC} yaw={-30} lookAt={600} pitch={[[0, 0], [8, 0.15]]} emo={[[0, 'surprised'], [6, 'angry']]} A={{sh: [[0, 20], [6, 100]], el: 60, hand: 'open'}} />
  </Meadow></Camera>},
  // E04 ҚАРАБАЙ «Һм!» — қабағын түйіп, бұрылады
  {s: 'E04', r: () => <Camera z={[2.3, 2.35]} focus={[860, 540]}><Meadow id="a16" trampled={1} herd={false}>
    <Qarabai x={860} y={Y} s={SC} yaw={[[0, 30], [10, 5]]} lookAt={F() < 10 ? 1300 : 300} emo="disgust" A={{sh: 20, el: 110, ab: 30, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
  </Meadow></Camera>},
  // E05 ҚАРАБАЙ «Мм... жарайды.» — амалсыз басын изейді
  {s: 'E05', r: () => <Camera z={[2.3, 2.35]} focus={[860, 540]}><Meadow id="a16" trampled={1} herd={false}>
    <Qarabai x={860} y={Y} s={SC} yaw={30} lookAt={1300} pitch={[[0, 0], [20, 0.12], [30, 0]]} emo={[[0, 'suspicious'], [18, 'calm']]} A={{sh: [[0, 20], [20, 40]], el: 60, hand: 'palmUp'}} />
  </Meadow></Camera>},
  // E06 ҚҰТЛЫҚ «Ха-ха-ха!» — шын көңілден күледі
  {s: 'E06', r: () => <Camera z={[2.3, 2.35]} focus={[1050, 530]}><Aul t="sunset" id="a26" n={0} far={4}>
    <Qutlyq x={1050} y={Y} s={SC} yaw={-30} lookAt={600} pitch={laughP(0.08)} emo="laugh" A={{sh: 30, el: 110, ab: 20, hand: 'chest'}} />
  </Aul></Camera>},
  // E07 ТӨЛЕУ «Ыһ... ыһ...» — өкси жылайды
  {s: 'E07', r: () => <Camera z={[2.4, 2.45]} focus={[880, 600]}><Bank id="a29" n={3}>
    <Toleu x={880} y={Y} s={SC} yaw={30} lookAt={1200} pitch={[[0, 0.15], [8, 0.1], [16, 0.17], [24, 0.1], [32, 0.15]]} emo="cry" A={{sh: 40, el: 140, hand: 'fist'}} />
  </Bank></Camera>},
  // E08 ЖОЛБАСШЫ «Һе-һе...» — жымиып күледі
  {s: 'E08', r: () => <Camera z={[2.3, 2.35]} focus={[1000, 540]}><Bank t="sunset" id="a33" n={3}>
    <Zholbasshy x={1000} y={Y} s={SC} yaw={-30} lookAt={600} pitch={laughP(0.04)} emo="warm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
  </Bank></Camera>},
  // E09 АҚЖОЛ «Һһ...» — тынысын ішіне тартады
  {s: 'E09', r: () => <Camera z={[2.4, 2.45]} focus={[700, 560]}><Qozy id="b42">
    <Akzhol x={700} y={1000} s={SC} pose="crouch" yaw={30} lookAt={1400} pitch={[[0, 0], [10, -0.06]]} emo="scared" A={{sh: 30, el: 120, hand: 'chest'}} />
  </Qozy></Camera>},
  // E10 АҚЖОЛ «Шү, жануар!» — атты тебініп, қамшы сілтейді
  {s: 'E10', r: () => <Camera z={[1.8, 1.85]} focus={[960, 640]}><Qozy id="b44">
    <Ride who={Akzhol} x={960 - F() * 2} y={990} s={0.62} facing={-1} walk={1} name="e10" horse={{coat: '#8A5A34'}} p={{emo: 'determined', lean: 10, A: {sh: [[0, 60], [8, 150], [14, 60]], el: 20, hand: 'fist'}}} />
  </Qozy></Camera>},
  // E11 БЕКБОЛАТ «Ах...» — жерде ауырсынады
  {s: 'E11', r: () => <Camera z={[2.3, 2.35]} focus={[900, 700]}><NightPlain id="b49" herd={0}>
    <Bekbolat x={900} y={1010} s={SC} pose="crouch" yaw={20} lean={30} emo={{bi: 0.9, knit: 0.8, sm: -0.5, lid: 0.7}} A={{sh: 30, el: 100, hand: 'grip'}} />
  </NightPlain></Camera>},
  // E12 БЕКБОЛАТ «Ех...» — ауыр күрсінеді
  {s: 'E12', r: () => <Camera z={[2.4, 2.45]} focus={[1150, 520]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Bekbolat x={1150} y={Y} s={SC} yaw={-30} lookAt={800} pitch={[[0, 0.1], [15, 0.25]]} emo="sad" {...bound} /><Rope x={1140} y={Y - 300} s={1.1} />
  </Aul></Camera>},
  // E13 БЕКБОЛАТ «А?..» — сенбей таңданады
  {s: 'E13', r: () => <Camera z={[2.4, 2.45]} focus={[1150, 520]}><Aul t="dawn" id="b50" n={4} far={6}>
    <Bekbolat x={1150} y={Y} s={SC} yaw={-30} lookAt={650} pitch={-0.05} emo="surprised" A={{sh: 10, el: 30, hand: 'open'}} B={{sh: 10, el: 30, hand: 'open'}} />
  </Aul></Camera>},
  // E14 ЖАНБАЙ «Уһ...» — ауыр дем алып, отқа қарайды
  {s: 'E14', r: () => <Camera z={[2.3, 2.35]} focus={[700, 660]}><CouncilIn id="b64">
    <Zhanbai x={700} y={Y - 30} s={SC} pose="sitX" yaw={30} lookAt={960} pitch={[[0, 0], [15, 0.15]]} emo="tired" />
  </CouncilIn></Camera>},
  // E15 ҚАРАБАЙ «Ха-ха!» — құшақтасып тұрып күледі
  {s: 'E15', r: () => <Camera z={[2.2, 2.25]} focus={[720, 540]}><CouncilIn id="b64">
    <Zhanbai x={880} y={Y} s={SC} yaw={-30} lookAt={640} emo="joy" A={{sh: 78, el: 12, hand: 'open'}} />
    <Qarabai x={680} y={Y} s={SC} yaw={30} lookAt={900} pitch={laughP()} emo="laugh" A={{sh: 78, el: 12, hand: 'open'}} />
  </CouncilIn></Camera>},
  // E16 ҚАРАБАЙ «Һе-һе...» — ұялып күледі
  {s: 'E16', r: () => <Camera z={[2.3, 2.35]} focus={[900, 540]}><Spring id="c78" n={1}>
    <Qarabai x={900} y={Y} s={SC} yaw={25} lookAt={1400} pitch={laughP(0.04)} emo="embarrassed" A={{sh: 40, el: 140, hand: 'pinch'}} />
  </Spring></Camera>},
  // E17 АҚЖОЛ «Иә, апа...» — анасына жылы қарайды
  {s: 'E17', r: () => <Camera z={[2.3, 2.35]} focus={[1020, 540]}><Bank t="sunset" id="c86" n={1}>
    <Akzhol x={1020} y={Y} s={SC} yaw={-30} lookAt={700} pitch={[[0, 0], [10, 0.08]]} emo="moved" />
  </Bank></Camera>},
  // E18 ТӨЛЕУ «Ай-ай-ай!» — суға сүйретіледі
  {s: 'E18', r: () => { const f = F(); return <Camera z={[2.0, 2.05]} focus={[1000, 600]} shake={[0, 9999]} shakeAmp={3}><Bank id="c96" n={1}>
    <Toleu x={950 + f * 1.5} y={Y} s={SC} pose="walk" walkSp={0.35} yaw={30} lookAt={1500} lean={22} emo="scared" A={{sh: 80, el: 10, hand: 'hold'}} B={{sh: 75, el: 15, hand: 'grip'}} item={<Rod s={1.2} r={75} bend={1} line={180} />} />
  </Bank></Camera>; }},
  // E19 АҚЖОЛ «Ха-ха! Ұста, Төлеу!» — Төлеуді белінен ұстап, күледі
  {s: 'E19', r: () => { const f = F(); return <Camera z={[1.5, 1.55]} focus={[1050, 600]}><Bank id="c96" n={1}>
    <Toleu x={1150} y={Y} s={SC} yaw={30} lookAt={1500} lean={18} emo="scared" A={{sh: 80, el: 10, hand: 'hold'}} B={{sh: 75, el: 15, hand: 'grip'}} item={<Rod s={1.2} r={75} bend={1} line={180} />} />
    <g transform={`translate(1580,${712 + Math.sin(f * 0.6) * 8})`}><Fish big r={Math.sin(f * 0.5) * 30} s={0.9} /></g>
    <Akzhol x={930} y={Y} s={SC} yaw={30} lookAt={1150} lean={-10} pitch={laughP()} emo="laugh" A={{sh: 70, el: 30, hand: 'grip'}} B={{sh: 60, el: 40, hand: 'grip'}} />
  </Bank></Camera>; }},
];
