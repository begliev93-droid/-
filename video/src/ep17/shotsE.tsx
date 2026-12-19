// Эмоция дыбыстары E01–E18: әрқайсысы өз ірі планымен (кейіпкердің өз дауысы)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {F} from './h';
import {Dagger, AqKiiz} from '../ep14/props14';
import {Aul, HayStack} from '../ep16/sets16';
import {Council, FeltField, Rock, Nan, Baursaq} from './sets17';
import {CouncilScene, Raise} from './shotsA';
import {Kerey, Zhanibek, Akzhol, Ana, Zholbasshy, ToleuT, Toleu, Qarabai, Zhanbai, Bekbolat, Salyqshy, Qyz, Y, SC} from './common17';

const laughP = (a = 0.06) => Array.from({length: 8}).map((_, k) => [k * 6, k % 2 ? -a : a] as [number, number]);
const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
const Whip: React.FC = () => <g><path d="M 0 -10 L 0 90" stroke="#4A2E18" strokeWidth={8} strokeLinecap="round" /><path d="M 0 90 Q 40 160 10 230" stroke="#2A1A10" strokeWidth={4} fill="none" /></g>;
const Edge: React.FC<{children?: React.ReactNode}> = ({children}) => <Aul t="dawn" id="b41" n={2} far={6}>{children}</Aul>;

export const shotsE: ShotDef[] = [
  // E01 ЖОЛБАСШЫ «Һе-һе...» — Төлеуге күледі
  {s: 'E01', r: () => <Camera z={[2.2, 2.25]} focus={[1350, 520]}><Aul t="day" id="a4" n={3} far={8}>
    <Rock x={900} y={980} s={0.9} />
    <Zholbasshy x={1350} y={Y} s={SC} yaw={-30} lookAt={900} pitch={laughP(0.04)} emo="laugh" A={{sh: 20, el: 15, hand: 'grip'}} item={<Staff />} />
  </Aul></Camera>},
  // E02 ҚАРАБАЙ «Пф!» — менсінбей қолын сілтейді
  {s: 'E02', r: () => <Camera z={[2.0, 2.05]} focus={[560, 780]}><CouncilScene id="c9" qa={{emo: 'disgust', yaw: 30, head: [[0, 0], [6, -15]], A: {sh: [[0, 30], [6, 70]], el: [[0, 50], [6, 20]], hand: 'open'}}} /></Camera>},
  // E03 ЖАНБАЙ «Тц!» — басын шайқайды
  {s: 'E03', r: () => <Camera z={[2.0, 2.05]} focus={[1480, 800]}><CouncilScene id="c16" ja={{emo: 'stern', yaw: -40, lookAt: 500, head: [[0, 0], [5, -10], [10, 10], [15, 0]]}} /></Camera>},
  // E04 ЖӘНІБЕК «Ха-ха...» — жылы күлкі
  {s: 'E04', r: () => <Camera z={[2.2, 2.25]} focus={[1150, 520]}><Council id="c18">
    <Kerey x={930} y={Y} s={SC} yaw={30} lookAt={1200} emo="warm" A={{sh: 72, el: 4, hand: 'open'}} />
    <Zhanibek x={1150} y={Y} s={SC} yaw={-30} lookAt={900} pitch={laughP(0.04)} emo="laugh" />
  </Council></Camera>},
  // E05 ҚАРАБАЙ «Ыһ-һ!» — күшеніп көтереді
  {s: 'E05', r: () => <Camera z={[1.45, 1.5]} focus={[800, 500]}><Raise id="r24" lift={0.12 + 0.88 * Math.min(1, F() / 26)} cheer={0} /></Camera>},
  // E06 ЖӘНІБЕК «Ха-ха! Хан Керей!» — қолын көкке көтереді
  {s: 'E06', r: () => <Camera z={[1.9, 1.95]} focus={[1300, 560]}><FeltField id="r24" cheer={0}>
    <Zhanibek x={1300} y={Y} s={SC} yaw={-25} lookAt={960} pitch={-0.1} emo="laugh" A={{sh: [[0, 60], [10, 165]], el: 10, hand: 'fist'}} />
  </FeltField></Camera>},
  // E07 БЕКБОЛАТ «Һа... һа...» — ентігеді
  {s: 'E07', r: () => <Camera z={[2.2, 2.25]} focus={[1000, 560]}><Aul t="day" id="b32" n={4} far={10}>
    <Bekbolat x={1000} y={Y} s={SC} yaw={20} lookAt={1400} pitch={[[0, 0.15], [8, 0.05], [16, 0.15], [24, 0.05], [32, 0.15]]} emo={{bi: 0.6, lid: 0.7, jaw: 0.35}} A={{sh: 20, el: 40, hand: 'open'}} B={{sh: 20, el: 40, hand: 'open'}} />
  </Aul></Camera>},
  // E08 ҚАРАБАЙ «Һа-ха!» — кекті күлкі
  {s: 'E08', r: () => <Camera z={[2.2, 2.25]} focus={[760, 520]}><Aul t="day" id="b36" n={4} far={10}>
    <Qarabai x={760} y={Y} s={SC} yaw={25} lookAt={1300} pitch={laughP(0.05)} emo={{sm: 0.6, sneer: 0.6, jaw: 0.5, knit: 0.6}} A={{sh: 160, el: 15, hand: 'hold'}} item={<Whip />} />
  </Aul></Camera>},
  // E09 АНАСЫ «Ех...» — уайыммен күрсінеді
  {s: 'E09', r: () => <Camera z={[2.3, 2.35]} focus={[1150, 520]}><Aul t="day" id="b36" n={4} far={10}>
    <Ana x={1150} y={Y} s={SC} yaw={-30} lookAt={800} pitch={[[0, 0], [12, 0.12]]} emo="worried" A={{sh: 30, el: 115, hand: 'chest'}} />
  </Aul></Camera>},
  // E10 АҚЖОЛ «Һ!» — ашумен демін ішке тартады
  {s: 'E10', r: () => <Camera z={[2.3, 2.35]} focus={[720, 520]}><Edge>
    <Akzhol x={720} y={Y} s={SC} yaw={30} lookAt={1250} pitch={[[0, 0], [4, -0.1], [14, 0]]} emo={[[0, 'shock'], [6, 'angry']]} />
  </Edge></Camera>},
  // E11 САЛЫҚШЫ «Ех...» — ұялып күрсінеді
  {s: 'E11', r: () => <Camera z={[2.3, 2.35]} focus={[1250, 520]}><Edge>
    <Salyqshy x={1250} y={Y} s={SC} yaw={-30} lookAt={700} pitch={[[0, 0.1], [14, 0.24]]} emo="ashamed" />
  </Edge></Camera>},
  // E12 ТӨЛЕУ «Хи-хи...» — ұялып күледі
  {s: 'E12', r: () => <Camera z={[2.0, 2.05]} focus={[1040, 700]}><Edge>
    <Toleu x={950} y={Y + 20} s={SC} pose="crouch" yaw={35} lookAt={1110} pitch={laughP(0.03)} emo={{sm: 0.8, blush: 0.6, lid: 0.6, bi: 0.3}} A={{sh: 30, el: 100, ab: 20, hand: 'open'}} />
    <Qyz x={1150} y={Y} s={SC} yaw={-30} lookAt={950} emo="joy" A={{sh: 50, el: 90, hand: 'hold'}} item={<Baursaq s={1.2} />} />
  </Edge></Camera>},
  // E13 АҚЖОЛ «Уф...» — дірілдеп дем шығарады, қолын қанжардан алады
  {s: 'E13', r: () => <Camera z={[2.3, 2.35]} focus={[760, 540]}><Edge>
    <Akzhol x={760} y={Y} s={SC} yaw={30} lookAt={1250} pitch={[[0, -0.05], [14, 0.1]]} emo={[[0, 'angry'], [12, 'sad']]} A={{sh: [[0, 15], [14, 25]], el: [[0, 60], [14, 30]], ab: 10, hand: 'relax'}} />
  </Edge></Camera>},
  // E14 САЛЫҚШЫ «Ыһ... рахмет, балам» — жылайды
  {s: 'E14', r: () => <Camera z={[2.3, 2.35]} focus={[1240, 520]}><Edge>
    <Salyqshy x={1250} y={Y} s={SC} yaw={-30} lookAt={760} pitch={[[0, 0.12], [10, 0.2], [20, 0.12], [30, 0.2]]} emo="cry" A={{sh: 35, el: 120, ab: 20, hand: 'hold'}} item={<Nan s={1.3} />} />
  </Edge></Camera>},
  // E15 ТӨЛЕУ «Хе-хе!» — мақтанып күледі
  {s: 'E15', r: () => <Camera z={[2.3, 2.35]} focus={[1100, 540]}><Aul t="day" id="b58" n={4} far={10}>
    <Toleu x={1100} y={Y} s={SC} yaw={-30} lookAt={700} pitch={laughP(0.04)} emo="laugh" A={{sh: 40, el: 110, ab: 20, hand: 'fist'}} />
  </Aul></Camera>},
  // E16 АҚЖОЛ «Иә, апа...» — көзі жасаурап
  {s: 'E16', r: () => <Camera z={[2.3, 2.35]} focus={[830, 530]}><Aul t="sunset" id="c77" n={3} far={8}>
    <Akzhol x={830} y={Y} s={SC} yaw={30} lookAt={1100} pitch={0.06} emo="moved" />
  </Aul></Camera>},
  // E17 ТӨЛЕУ «Ойбай-ай!» — пішен маясына құлайды
  {s: 'E17', r: () => { const k = Math.min(1, F() / 18); return <Camera z={[1.8, 1.85]} focus={[1600, 640]}><FeltField id="c81" t="sunset" crowd={false}>
    <HayStack x={1600} y={960} s={0.7} />
    <Toleu x={1600} y={600 + k * 300} s={0.9} pose="sitX" yaw={-20} emo="shock" A={{sh: 150, el: 20, hand: 'open'}} B={{sh: 140, el: 20, hand: 'open'}} />
  </FeltField></Camera>; }},
  // E18 ҚАРАБАЙ «Ха-ха! Ұшқыр хан екенсің!» — қарқылдап күледі
  {s: 'E18', r: () => <Camera z={[2.1, 2.15]} focus={[700, 520]}><FeltField id="c81" t="sunset" crowd={false}>
    <AqKiiz x={965} y={960} w={600} d={90} sag={10} />
    <Qarabai x={700} y={Y} s={SC} yaw={30} lookAt={1600} pitch={laughP(0.06)} emo="laugh" A={{sh: 60, el: 60, hand: 'point'}} B={{sh: 30, el: 110, ab: 20, hand: 'chest'}} />
  </FeltField></Camera>},
];
