// Эмоция дыбыстары E01–E19: әрқайсысы өз ірі планымен (кейіпкердің өз дауысы)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {F} from './h';
import {Camel2, EsenTent} from '../ep14/props14';
import {ChuValley} from '../ep14/sets14';
import {Betpaq, Storm, Saxaul, Lantern, Tostagan} from './sets15';
import {WellSet} from './shotsA';
import {AkzholK as Akzhol, Ana, Azhe, Zholbasshy, Toleu, Qarabai, Qashqyn, EsenBuga, Y, SC} from './common15';

const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
// дем алу: кеуде/бас тербелісі
const breath = (n: number, a = 0.06, p = 0) => Array.from({length: n}).map((_, k) => [k * 10, (k % 2 ? -a : a) + p] as [number, number]);

export const shotsE: ShotDef[] = [
  // E01 АНАСЫ «Ех, балам-ай...» — басын шайқап, ұлына мұңая қарайды
  {s: 'E01', r: () => <Camera z={[2.3, 2.35]} focus={[1140, 560]}><Betpaq t="noon" id="s3" horizon={600} heat={0.6}>
    <Ana x={1140} y={Y} s={SC} yaw={-35} lookAt={760} pitch={0.1} head={[[0, 0], [8, -10], [16, 10], [24, -8], [32, 0]]} emo={{bi: 0.85, bo: -0.3, sm: -0.2, lid: 0.75, tear: 0.3}} A={{sh: 35, el: 110, ab: 20, hand: 'chest'}} />
  </Betpaq></Camera>},
  // E02 АҚЖОЛ «Ой!» — түйе құлағанда шошып кетеді
  {s: 'E02', r: () => <Camera z={[2.3, 2.35]} focus={[600, 520]} shake={[0, 6]} shakeAmp={5}><Betpaq t="noon" id="s10" horizon={600} heat={0.8}>
    <Akzhol x={600} y={Y} s={SC} yaw={35} lookAt={900} lean={[[0, 0], [4, -6], [20, -3]]} emo={[[0, 'neutral'], [3, 'shock']]} A={{sh: [[0, 10], [5, 60]], el: [[0, 20], [5, 90]], hand: 'open'}} />
  </Betpaq></Camera>},
  // E03 АҚЖОЛ «Ех...» — сағым жоғалғанда көңілі түседі
  {s: 'E03', r: () => <Camera z={[2.3, 2.35]} focus={[920, 540]}><Betpaq t="noon" id="s19" horizon={600} heat={1}>
    <Akzhol x={900} y={Y} s={SC} yaw={40} lookAt={1600} pitch={[[0, 0], [15, 0.15]]} emo={[[0, 'surprised'], [10, 'sad']]} />
  </Betpaq></Camera>},
  // E04 ЖОЛБАСШЫ «Һе-һе...» — жымиып күледі
  {s: 'E04', r: () => <Camera z={[2.3, 2.35]} focus={[660, 540]}><Betpaq t="noon" id="s19" horizon={600} heat={0.8}>
    <Zholbasshy x={640} y={Y} s={SC} yaw={30} lookAt={900} pitch={breath(6, 0.05)} emo="laugh" A={{sh: 80, el: 20, hand: 'open'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </Betpaq></Camera>},
  // E05 ҚАРАБАЙ «Һм!» — мырс етіп, басын бұрады
  {s: 'E05', r: () => <Camera z={[2.3, 2.35]} focus={[800, 540]}><WellSet id="s29">
    <Qarabai x={800} y={Y} s={SC} yaw={[[0, 35], [6, 10]]} lookAt={1260} pitch={[[0, 0], [4, -0.12], [12, -0.05]]} emo={{knit: 0.9, sneer: 0.8, asym: 0.6, lid: 0.8, bi: -0.6, blush: 0.4}} A={{sh: 20, el: 110, ab: 30, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
  </WellSet></Camera>},
  // E06 ҚАРАБАЙ «Мм...» — ұялып, төмен қарайды
  {s: 'E06', r: () => <Camera z={[2.3, 2.35]} focus={[780, 540]}><WellSet id="s33">
    <Qarabai x={760} y={Y} s={SC} yaw={30} lookAt={1160} pitch={[[0, 0], [12, 0.25]]} head={[[0, 0], [12, -12]]} emo={[[0, 'stern'], [8, 'ashamed']]} />
  </WellSet></Camera>},
  // E07 ӘЖЕ «Уһ...» — су ішіп, рахаттана дем алады
  {s: 'E07', r: () => <Camera z={[2.4, 2.45]} focus={[780, 760]}><Betpaq t="noon" id="s40" horizon={600}>
    <Camel2 x={500} y={880} s={0.62} load="felt" rope={false} />
    <Azhe x={760} y={Y + 10} s={SC} pose="sitX" yaw={25} lookAt={1000} pitch={[[0, -0.15], [15, 0.1]]} emo={[[0, {lid: 0.3, sm: 0.2}], [12, {lid: 0.6, sm: 0.45, bi: 0.4, tear: 0.5}]]} A={{sh: 40, el: 80, hand: 'chest'}} />
  </Betpaq></Camera>},
  // E08 ТӨЛЕУ «Кх-кх-кх!» — құйын ішінде жөтеледі
  {s: 'E08', r: () => <><Camera z={[2.0, 2.05]} focus={[780, 680]} shake={[0, 40]} shakeAmp={4}><Betpaq t="day" id="s54" horizon={640} dark={0.4}>
    <Toleu x={760} y={Y} s={SC} yaw={20} pitch={[[0, 0.3], [5, 0.05], [10, 0.3], [15, 0.05], [20, 0.3], [25, 0.1]]} lean={[[0, 8], [5, 2], [10, 8], [15, 2], [20, 8]]} emo={{knit: 0.6, lid: 0.3, jaw: 0.4, bi: 0.7, blush: 0.5}} A={{sh: 70, el: 130, hand: 'fist'}} B={{sh: 40, el: 80, hand: 'open'}} />
  </Betpaq></Camera><g><Storm k={0.45} /></g></>},
  // E09 АҚЖОЛ «Һһ... һһ...» — құйын ішінде ентігеді
  {s: 'E09', r: () => <><Camera z={[2.1, 2.15]} focus={[960, 560]} shake={[0, 60]} shakeAmp={4}><Betpaq t="day" id="s56" horizon={640} dark={0.35}>
    <Akzhol x={960} y={Y} s={SC} yaw={20} pitch={breath(8, 0.07, 0.05)} emo={{bi: 0.9, knit: 0.5, lid: 1.1, jaw: 0.35, pale: 0.4, sweat: 1}} A={{sh: 40, el: 60, hand: 'open'}} />
  </Betpaq></Camera><g><Storm k={0.4} /></g></>},
  // E10 АНАСЫ «Ой, құлыным-ай...» — ұлын құшақтап, өксиді
  {s: 'E10', r: () => <Camera z={[2.1, 2.15]} focus={[880, 540]}><Betpaq t="dusk" id="s58" horizon={600}>
    <Akzhol x={820} y={Y} s={SC} yaw={30} lookAt={1000} pitch={0.2} emo="cry" />
    <Ana x={940} y={Y} s={SC} yaw={-35} lookAt={820} pitch={breath(6, 0.06, 0.1)} emo={{bi: 1, bo: -0.4, sm: 0.25, lid: 0.55, tear: 1, blush: 0.4}} A={{sh: 75, el: 20, hand: 'open'}} B={{sh: 80, el: 25, hand: 'open'}} />
  </Betpaq></Camera>},
  // E11 АҚЖОЛ «Һһ...» — дірілдей дем алып, тайсалмай алға шығады
  {s: 'E11', r: () => <Camera z={[2.4, 2.45]} focus={[880, 520]}><Betpaq t="dusk" id="s58" horizon={600}>
    <Akzhol x={860} y={Y} s={SC} yaw={25} lookAt={1300} pitch={[[0, 0.2], [15, 0]]} emo={[[0, {bi: 0.9, sm: -0.4, press: 0.5, lid: 0.8}], [15, 'determined']]} />
  </Betpaq></Camera>},
  // E12 ТӨЛЕУ «Мм...» — сексеуіл түбінде әлсіз ыңырсиды
  {s: 'E12', r: () => <Camera z={[2.5, 2.55]} focus={[1400, 800]}><Betpaq t="night" id="s65" horizon={620}>
    <Saxaul x={1450} y={960} s={1.2} night />
    <circle cx={1180} cy={900} r={320} fill="#FFC060" opacity={0.12} />
    <Toleu x={1420} y={Y} s={SC} pose="crouch" yaw={-30} lookAt={1100} pitch={breath(5, 0.04, -0.05)} emo={{lid: 0.4, bi: 0.9, sm: -0.5, pale: 0.5, jaw: 0.08, tear: 0.4}} A={{sh: 30, el: 120, hand: 'grip'}} B={{sh: 30, el: 120, hand: 'grip'}} />
  </Betpaq></Camera>},
  // E13 АҚЖОЛ «Таптым... таптым!» — тізерлеп, баланы құшағына алады
  {s: 'E13', r: () => <Camera z={[1.9, 1.95]} focus={[1280, 720]}><Betpaq t="night" id="s65" horizon={620}>
    <Saxaul x={1450} y={960} s={1.2} night />
    <g transform="translate(1030,960)"><Lantern s={0.6} /></g>
    <Toleu x={1420} y={Y} s={SC} pose="crouch" yaw={-30} lookAt={1180} emo={[[0, {lid: 0.4, bi: 0.8}], [20, 'moved']]} A={{sh: [[0, 30], [20, 70]], el: [[0, 120], [20, 30]], hand: 'open'}} />
    <Akzhol x={1180} y={Y} s={SC} pose="kneel" yaw={35} lookAt={1420} emo={[[0, 'surprised'], [10, {sm: 0.7, low: 0.4, tear: 0.8, bi: 0.5, jaw: 0.25}]]} A={{sh: 80, el: 25, hand: 'open'}} B={{sh: 85, el: 30, hand: 'open'}} />
  </Betpaq></Camera>},
  // E14 ҚАШҚЫН «Һһ...» — шаршап ентігеді
  {s: 'E14', r: () => <Camera z={[2.3, 2.35]} focus={[1150, 620]}><Betpaq t="day" id="s72" horizon={600}>
    <Qashqyn x={1150} y={Y} s={SC} pose="kneel" yaw={-35} lookAt={700} pitch={breath(7, 0.06, 0.1)} emo={{bi: 0.9, lid: 0.85, jaw: 0.3, sweat: 1, sm: -0.3}} A={{sh: 50, el: 60, hand: 'open'}} />
  </Betpaq></Camera>},
  // E15 ҚАРАБАЙ «Ха-ха.» — ақкөңіл күледі
  {s: 'E15', r: () => <Camera z={[2.2, 2.25]} focus={[1080, 540]}><Betpaq t="day" id="s72" horizon={600}>
    <Camel2 x={1330} y={920} s={0.62} facing={-1} load="none" />
    <Qarabai x={1000} y={Y} s={SC} yaw={-30} lookAt={600} pitch={breath(4, 0.06, -0.05)} emo="laugh" B={{sh: 60, el: 20, hand: 'grip'}} A={{sh: 40, el: 90, hand: 'open'}} />
  </Betpaq></Camera>},
  // E16 ЕСЕН-БҰҒА «Хм...» — ойланып, сақалын сипайды
  {s: 'E16', r: () => <Camera z={[2.2, 2.25]} focus={[960, 560]}><EsenTent>
    <EsenBuga x={960} y={830} s={0.95} pose="sitThrone" yaw={-25} lookAt={500} head={[[0, 0], [20, 8]]} emo="think" A={{sh: [[0, 40], [10, 75]], el: [[0, 50], [10, 135]], hand: 'pinch'}} />
  </EsenTent></Camera>},
  // E17 ТӨЛЕУ «Уа-а!» — Шуды көріп қуанады
  {s: 'E17', r: () => <Camera z={[2.2, 2.25]} focus={[1020, 600]}><ChuValley t="day" id="s93" yurts={0}>
    <path d="M 0 860 Q 500 760 1000 800 Q 1500 840 1920 780 L 1920 1080 L 0 1080 Z" fill="#D8B070" />
    <Toleu x={1020} y={Y - Math.max(0, Math.sin(F() * 0.3)) * 30} s={SC} yaw={45} lookAt={1700} emo={{sm: 0.9, jaw: 0.6, low: 0.6, bi: 0.6, bo: 0.6, lid: 1.15}} A={{sh: [[0, 20], [8, 160]], el: 20, hand: 'open'}} B={{sh: [[0, 20], [8, 150]], el: 25, hand: 'open'}} />
  </ChuValley></Camera>},
  // E18 АҚЖОЛ «Уһ...» — көзіне жас алып, ауыр дем шығарады
  {s: 'E18', r: () => <Camera z={[2.3, 2.35]} focus={[1000, 640]}><ChuValley t="day" id="s98" yurts={3}>
    <Akzhol x={1000} y={Y} s={SC} pose="kneel" yaw={30} pitch={[[0, -0.3], [20, 0.1]]} emo={{bi: 0.7, bo: -0.2, sm: 0.3, lid: 0.6, tear: 1, blush: 0.3}} A={{sh: 20, el: 100, ab: 20, hand: 'chest'}} />
  </ChuValley></Camera>},
  // E19 ЖОЛБАСШЫ «Ай! Һе-һе...» — шымшып, сосын күледі
  {s: 'E19', r: () => <Camera z={[2.1, 2.15]} focus={[960, 760]}><ChuValley t="day" id="s103" yurts={3}>
    <Zholbasshy x={960} y={Y} s={SC} pose="sitX" yaw={25} lean={[[0, 0], [3, -5], [12, 0]]}
      emo={[[0, {knit: 0.4, lid: 1.2, bi: 0.7, jaw: 0.35}], [12, 'laugh']]} head={[[12, 0], [20, -12], [28, 12], [36, -10], [44, 0]]}
      A={{sh: 45, el: 70, hand: 'hold'}} item={<Tostagan r={115} water={0.4} />} B={{sh: [[0, 60], [10, 40]], el: 70, hand: 'pinch'}} />
  </ChuValley></Camera>},
];
