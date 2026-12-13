// 5. Елшілік + 6. Шу бойы (082–103)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Horse, Sheep} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F, wf, durS} from './h';
import {Camel2, Campfire, EsenTent, Tu} from '../ep14/props14';
import {HMap, Stamp, ChuValley, EsenOut} from '../ep14/sets14';
import {Kosh, Folk} from '../ep14/kosh14';
import {Betpaq, Mes, Tostagan, Qalta} from './sets15';
import {Kerey, Zhanibek, AkzholK as Akzhol, Ana, EsenBuga, Guard14, Zholbasshy, Toleu, Qarabai, Zhanbai, Qashqyn, Ride, Y, SC, Crowd} from './common15';

const Staff: React.FC = () => <path d="M 0 -130 L 0 330" transform="rotate(45)" stroke="#6A4A2A" strokeWidth={9} strokeLinecap="round" />;
const run = (x0: number, v: number) => x0 + F() * v;
// түнгі қос (кеңес)
const Council: React.FC<{children?: React.ReactNode}> = ({children}) => <Betpaq t="night" id="cn" horizon={620} bushes={false}>
  {Array.from({length: 4}).map((_, i) => <Camel2 key={i} x={200 + i * 500} y={720} s={0.24} ph={i} load="none" rope={false} facing={i % 2 ? -1 : 1} c="#5A4A44" />)}
  <Campfire x={960} y={1010} s={0.8} />
  {children}
</Betpaq>;
// Шу алқабы құм төбеден: алдыңғы планда соңғы бархан
const ChuFromDune: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'cfd'}) => <ChuValley t="day" id={id} yurts={0}>
  {Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${rnd(i + 11) * 1920} 700 q -6 -50 -2 -90 M ${rnd(i + 11) * 1920 + 8} 700 q 4 -40 10 -75`} stroke="#6A8A3A" strokeWidth={4} fill="none" />)}
  <path d="M 0 860 Q 500 760 1000 800 Q 1500 840 1920 780 L 1920 1080 L 0 1080 Z" fill="#D8B070" />
  <path d="M 0 860 Q 500 760 1000 800 Q 1500 840 1920 780" stroke="#C09050" strokeWidth={6} fill="none" />
  {children}
</ChuValley>;
// Шу жағасы (жақын)
const ChuBank: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'cb'}) => <ChuValley t="day" id={id} yurts={3}>
  {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${rnd(i + 21) * 1920} 760 q -6 -70 -2 -120 M ${rnd(i + 21) * 1920 + 8} 760 q 4 -60 12 -100`} stroke="#7A9A3A" strokeWidth={5} fill="none" />)}
  {children}
</ChuValley>;

export const shotsC: ShotDef[] = [
  // 082 КАРТА: Шу, Қозыбасы — Моғолстан; Есен-Бұғаның туы
  {s: '082', r: () => <><HMap hi={['mog', 'chu', 'bet']} route={0.8} pins={['chu', 'kozy']} zoom={[1250, 600, 1.2 + Math.min(1, F() / 160) * 0.4]} /><KeyWord text="МОҒОЛСТАН" at={wf('082', 'Моғолстан')} dur={90} y={170} stagger={0} /><KeyWord text="ЕСЕН-БҰҒА ХАН" at={wf('082', 'Есен-Бұға')} dur={80} y={290} size={60} stagger={0} /></>},
  // 083 КЕРЕЙ: «Алдын ала елші жіберейік» — түнгі кеңес
  {s: '083', r: () => <Camera z={[1.5, 1.55]} focus={[960, 760]}><Council>
    <Zhanibek x={1200} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={720} emo="think" />
    <Kerey x={720} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1200} emo="worried" A={{sh: [[0, 20], [40, 60]], el: 40, hand: 'palmUp'}} />
  </Council></Camera>},
  // 084 ЖӘНІБЕК Ақжолға бұрылады
  {s: '084', r: () => <Camera z={[1.4, 1.45]} focus={[1000, 600]}><Council>
    <Kerey x={640} y={Y} s={SC} yaw={30} lookAt={1100} emo="calm" />
    <Zhanibek x={1000} y={Y} s={SC} yaw={[[0, -10], [15, 35]]} lookAt={1400} emo="determined" A={{sh: [[0, 15], [20, 75]], el: 10, hand: 'point'}} />
    <Akzhol x={1400} y={Y} s={SC} yaw={-30} lookAt={1000} emo={[[0, 'calm'], [30, 'surprised']]} />
  </Council></Camera>},
  // 085 КЕРЕЙ Ақжолдың иығына қол қояды
  {s: '085', r: () => <Camera z={[1.9, 1.95]} focus={[960, 560]}><Council>
    <Akzhol x={1100} y={Y} s={SC} yaw={-30} lookAt={820} pitch={0.05} emo="determined" />
    <Kerey x={820} y={Y} s={SC} yaw={30} lookAt={1100} emo="stern" A={{sh: [[0, 20], [20, 80]], el: [[0, 20], [20, 20]], hand: 'open'}} />
  </Council></Camera>},
  // 086 8-САБАҚ: елшілер таң ата шығысқа аттанады
  {s: '086', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Betpaq t="dawn" id="s86" horizon={640}>
    {[0, 1, 2].map((i) => <Ride key={i} who={i === 1 ? Kerey : Guard14} x={run(200 + i * 330, 3)} y={940 + (i % 2) * 30} s={0.62} walk={1} name={'el' + i} p={{emo: 'determined'}} />)}
    <Ride who={Akzhol} x={run(1150, 3)} y={990} s={0.7} walk={1} name="elak" horse={{coat: '#8A5A34'}} p={{emo: 'determined'}} />
  </Betpaq></Camera>},
  // 087 Есен-Бұғаның ордасы: шатыр, ту, жасауылдар
  {s: '087', r: () => <><Camera z={[1.0, 1.1]} focus={[960, 620]}><EsenOut>
    <Tu x={1380} y={980} h={620} c="#2E6AB0" />
    <Guard14 x={700} y={Y} s={SC} yaw={20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} /><Guard14 x={1220} y={Y} s={SC} yaw={-20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
    <Ride who={Akzhol} x={Math.min(420, run(-100, 4))} y={990} s={0.7} walk={F() < 120 ? 1 : 0} name="ak87" horse={{coat: '#8A5A34'}} p={{emo: 'calm'}} />
  </EsenOut></Camera><KeyWord text="4 КҮННЕН КЕЙІН" at={6} dur={80} y={170} stagger={0} /></>},
  // 088 ЕСЕН-БҰҒА тақта, қабағы түйілген
  {s: '088', r: () => <><Camera z={[1.5, 1.55]} focus={[960, 560]}><EsenTent>
    <EsenBuga x={960} y={830} s={0.95} pose="sitThrone" yaw={-10} lookAt={400} emo="suspicious" A={{sh: [[0, 25], [40, 55]], el: 40, hand: 'palmUp'}} B={{sh: 25, el: 50, hand: 'relax'}} />
    <Guard14 x={420} y={Y} s={SC} yaw={20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} /><Guard14 x={1500} y={Y} s={SC} yaw={-20} emo="stern" A={{sh: 10, el: 20, hand: 'grip'}} />
  </EsenTent></Camera><NameTag name="ЕСЕН-БҰҒА ХАН" role="Моғолстан билеушісі" at={10} dur={120} c="#E2B83A" /></>},
  // 089 АҚЖОЛ тізерлеп, бірақ басын тік ұстап сөйлейді
  {s: '089', r: () => <Camera z={[1.3, 1.35]} focus={[760, 640]}><EsenTent>
    <EsenBuga x={960} y={830} s={0.95} pose="sitThrone" yaw={-25} lookAt={500} emo={[[0, 'suspicious'], [wf('089', 'шекараның'), 'think']]} />
    <Kerey x={300} y={Y} s={SC} pose="kneel" yaw={30} lookAt={960} emo="calm" />
    <Akzhol x={540} y={Y} s={SC} pose="kneel" yaw={30} lookAt={1300} pitch={-0.05} emo="determined" A={{sh: [[0, 20], [40, 55]], el: 30, hand: 'palmUp'}} />
  </EsenTent></Camera>},
  // 090 Есен-Бұға жымиып қолын көтереді → КАРТА: Шу мен Қозыбасы
  {s: '090', r: () => { const m = durS('090') * 0.35; return F() < m
    ? <Camera z={[1.7, 1.75]} focus={[1100, 560]}><EsenTent><EsenBuga x={1100} y={830} s={0.95} pose="sitThrone" yaw={-20} lookAt={600} emo="smile" A={{sh: [[0, 25], [30, 110]], el: [[0, 40], [30, 20]], hand: 'open'}} /></EsenTent></Camera>
    : <><HMap hi={['chu', 'mog']} pins={['chu', 'kozy']} route={0.9} zoom={[1250, 620, 2.0]} /><Stamp kind="дерек" src="«Тарих-и Рашиди»; себебі — тарихшылар пікірі" /><KeyWord text="ШУ · ҚОЗЫБАСЫ" at={0} dur={120} y={170} stagger={0} /></>; }},
  // 091 ЕСЕН-БҰҒА тағынан тұрып, Ақжолға қарайды
  {s: '091', r: () => <Camera z={[1.4, 1.45]} focus={[960, 600]}><EsenTent>
    <EsenBuga x={1200} y={F() < 25 ? 830 : Y - 10} s={F() < 25 ? 0.95 : SC} pose={F() < 25 ? 'sitThrone' : 'stand'} yaw={-30} lookAt={700} emo="warm" A={{sh: [[0, 25], [40, 45]], el: 40, hand: 'palmUp'}} />
    <Akzhol x={700} y={Y} s={SC} yaw={30} lookAt={1200} emo={[[0, 'surprised'], [wf('091', 'ұнады'), 'moved']]} />
  </EsenTent></Camera>},
  // 092 Ақжол шауып келеді; көш құм төбеге көтеріліп жатыр
  {s: '092', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Betpaq t="day" id="s92" horizon={600}>
    <g transform="translate(0,-60)"><Kosh sp={0.6} far={false} mid seed={8} /></g>
    <path d="M 0 900 Q 700 760 1300 800 Q 1700 830 1920 880 L 1920 1080 L 0 1080 Z" fill="#D8B070" />
    <Ride who={Akzhol} x={run(1900, -8)} y={1010} s={0.75} facing={-1} walk={1} name="ak92" horse={{coat: '#8A5A34'}} p={{emo: 'joy', yaw: -60}} />
  </Betpaq></Camera>},
  // 093 ТӨЛЕУ: «Тағы да сағым ба?» — алда жасыл алқап
  {s: '093', r: () => <Camera z={[1.35, 1.4]} focus={[900, 640]}><ChuFromDune id="s93">
    <Akzhol x={800} y={Y} s={SC} yaw={70} lookAt={1600} emo="surprised" />
    <Toleu x={1020} y={Y} s={SC} yaw={60} lookAt={1700} emo="surprised" A={{sh: 85, el: 5, hand: 'point'}} />
  </ChuFromDune></Camera>},
  // 094 ЖОЛБАСШЫ: «Бұл — Шу» — көзін сүртеді, жымияды
  {s: '094', r: () => <><Camera z={[1.8, 1.85]} focus={[880, 560]}><ChuFromDune id="s93">
    <Zholbasshy x={880} y={Y} s={SC} yaw={40} lookAt={1600} emo={[[0, 'moved'], [wf('094', 'Шу'), {sm: 0.7, low: 0.4, tear: 0.8, lid: 0.7, bi: 0.4}]]} A={{sh: [[0, 25], [20, 140], [60, 140], [80, 25]], el: [[0, 25], [20, 140]], hand: 'relax'}} B={{sh: 25, el: 25, hand: 'hold'}} itemB={<Staff />} />
  </ChuFromDune></Camera><KeyWord text="ШУ ӨЗЕНІ" at={wf('094', 'Шу')} dur={80} y={170} stagger={0} /></>},
  // 095 панорама: Шу, қамыс, шалғын, таулар; көш төбеде тоқтайды
  {s: '095', r: () => <Camera z={[1.0, 1.08]} focus={[960, 600]}><ChuFromDune id="s95">
    {Array.from({length: 7}).map((_, i) => <Camel2 key={i} x={200 + i * 230} y={820 + (i % 2) * 14} s={0.3} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} head={-10} c={i % 2 ? '#A87A4E' : '#C0905E'} />)}
    <Crowd n={12} x0={100} x1={1800} y0={900} y1={1000} s0={0.6} s1={0.8} yaw={45} lookAt={1700} seed={12} emo="moved" />
  </ChuFromDune></Camera>},
  // 096 балалар өзенге жүгіреді; Қарабай мен Жанбай құшақтасады
  {s: '096', r: () => <Camera z={[1.15, 1.2]} focus={[960, 640]}><ChuBank id="s96">
    {[0, 1, 2, 3].map((i) => <Folk key={i} i={140 + i} kind={i % 2 ? 'girl' : 'boy'} x={run(300 + i * 120, 4.5)} y={900 + (i % 2) * 30} s={0.75} pose="run" walkSp={0.2} yaw={45} emo="joy" phase={i * 7} />)}
    <Toleu x={run(160, 4.5)} y={930} s={0.8} pose="run" walkSp={0.2} yaw={45} emo="laugh" />
    {Array.from({length: 3}).map((_, i) => <Camel2 key={i} x={1500 + i * 150} y={720} s={0.3} ph={i} head={50} rope={false} load="felt" />)}
    {Array.from({length: 8}).map((_, i) => <Sheep key={i} x={900 + rnd(i) * 500} y={760 + rnd(i + 4) * 60} s={0.3} graze={1} name={'cs' + i} />)}
    <Qarabai x={1280} y={Y} s={SC} yaw={30} lookAt={1450} emo="laugh" A={{sh: 78, el: 12, hand: 'open'}} />
    <Zhanbai x={1450} y={Y} s={SC} yaw={-30} lookAt={1250} emo="laugh" A={{sh: 78, el: 12, hand: 'open'}} />
  </ChuBank></Camera>},
  // 097 ірі план: Ақжол топырақты Шу жағасына сеуіп, алақанымен басады
  {s: '097', r: () => { const t = wf('097', 'сеуіп'); const f = F(); return <Camera z={[1.8, 1.85]} focus={[1000, 780]}><ChuBank id="s97">
    <Akzhol x={960} y={Y} s={SC} pose="kneel" yaw={35} pitch={0.3} emo="moved"
      A={{sh: [[0, 30], [t, 60], [t + 30, 40]], el: [[0, 60], [t, 20], [t + 30, 10]], hand: f < t + 30 ? 'hold' : 'open'}} item={f < t + 30 ? <Qalta s={0.55} r={f > t ? 160 : 60} open={f > t ? 1 : 0} /> : undefined}
      B={{sh: 25, el: 15, hand: 'relax'}} />
    {f > t && <g>{Array.from({length: 18}).map((_, i) => { const tt = Math.min(1, (f - t) / 25 + rnd(i) * 0.2); return <circle key={i} cx={1140 + rnd(i + 3) * 60 + tt * 30} cy={880 + tt * 110} r={4} fill="#4A3420" opacity={tt < 1 ? 1 : 0.6} />; })}
      <ellipse cx={1170} cy={1000} rx={60 * Math.min(1, (f - t) / 25)} ry={14} fill="#4A3420" /></g>}
  </ChuBank></Camera>; }},
  // 098 АҚЖОЛ: «Әке... біз жеттік» — тізерлеп, аспанға қарайды; анасы артында
  {s: '098', r: () => <Camera z={[1.5, 1.55]} focus={[880, 700]}><ChuBank id="s98">
    <Ana x={700} y={Y} s={SC} yaw={30} lookAt={1000} emo="moved" A={{sh: 35, el: 110, ab: 20, hand: 'chest'}} />
    <Akzhol x={1000} y={Y} s={SC} pose="kneel" yaw={30} pitch={-0.3} emo="moved" />
  </ChuBank></Camera>},
  // 099 9-САБАҚ: Ақжол мен анасы Шу жағасында
  {s: '099', r: () => <Camera z={[1.2, 1.25]} focus={[960, 620]}><ChuBank id="s99">
    <Akzhol x={run(760, 0.8)} y={Y} s={SC} pose="walk" walkSp={0.05} yaw={40} lookAt={1600} emo="warm" />
    <Ana x={run(560, 0.8)} y={Y} s={SC} pose="walk" walkSp={0.05} yaw={40} lookAt={1000} emo="warm" phase={9} />
  </ChuBank></Camera>},
  // 100 10-САБАҚ: көш адамдары Шу жағасында бірге: екі ауыл, қашқындар, сұлтандар
  {s: '100', r: () => <Camera z={[1.1, 1.15]} focus={[960, 680]}><ChuBank id="s100">
    <Campfire x={960} y={1010} s={0.6} glow={0.4} />
    <Kerey x={760} y={Y - 60} s={SC * 0.9} pose="sitX" yaw={30} emo="warm" /><Zhanibek x={1160} y={Y - 60} s={SC * 0.9} pose="sitX" yaw={-30} emo="warm" />
    <Qarabai x={400} y={Y} s={SC} pose="sitX" yaw={30} emo="smile" /><Zhanbai x={560} y={Y + 20} s={SC} pose="sitX" yaw={30} emo="smile" />
    <Qashqyn x={1380} y={Y} s={SC} pose="sitX" yaw={-30} emo="warm" /><Toleu x={1540} y={Y + 20} s={SC} pose="sitX" yaw={-30} emo="joy" />
    <Zholbasshy x={1700} y={Y} s={SC} pose="sitX" yaw={-30} emo="warm" /><Akzhol x={240} y={Y + 20} s={SC} pose="sitX" yaw={30} emo="warm" />
  </ChuBank></Camera>},
  // 101 Ақжол бос месті ұстап тұр; ПІКІРГЕ ЖАЗ
  {s: '101', r: () => <Camera z={[1.6, 1.65]} focus={[960, 680]}><ChuBank id="s101">
    <Akzhol x={960} y={Y} s={SC} yaw={20} pitch={0.15} emo="think" A={{sh: 25, el: 70, hand: 'hold'}} item={<Mes s={0.8} r={95} full={0} />} />
  </ChuBank></Camera>},
  // 102 Шу алқабының панорамасы; ЖАЗЫЛ
  {s: '102', r: () => <Camera z={[1.0, 1.1]} focus={[960, 560]}><ChuValley t="sunset" id="s102" yurts={8}>
    {Array.from({length: 14}).map((_, i) => <Sheep key={i} x={200 + rnd(i) * 1500} y={760 + rnd(i + 9) * 120} s={0.3} graze={1} name={'p' + i} />)}
    {Array.from({length: 3}).map((_, i) => <Horse key={i} x={1200 + i * 200} y={820} s={0.3} coat={['#7A4A2A', '#2A1E18', '#C8B8A0'][i]} name={'ph' + i} head={50} />)}
  </ChuValley></Camera>},
  // 103 қарт тостағанмен су ішіп, білегін шымшиды; жымиып басын шайқайды
  {s: '103', r: () => { const p = wf('103', 'шымшып'); return <><Camera z={[1.7, 1.75]} focus={[960, 760]}><ChuBank id="s103">
    <Zholbasshy x={960} y={Y} s={SC} pose="sitX" yaw={25}
      pitch={[[0, 0], [30, -0.25], [p - 10, -0.25], [p, 0.05]]} head={[[p + 30, 0], [p + 40, -12], [p + 50, 12], [p + 60, -12], [p + 70, 0]]}
      emo={[[0, 'calm'], [p, {knit: 0.3, lid: 1.15, bi: 0.6, jaw: 0.2}], [p + 25, 'laugh']]}
      A={{sh: [[0, 40], [30, 85], [p - 10, 85], [p, 45]], el: [[0, 40], [30, 95], [p - 10, 95], [p, 70]], hand: 'hold'}} item={<Tostagan r={150} water={0.5} />}
      B={{sh: [[0, 25], [p, 60]], el: [[0, 30], [p, 70]], hand: F() > p ? 'pinch' : 'relax'}} />
  </ChuBank></Camera><Stamp kind="аңыз" src="халық әзілі" /></>; }},
];
