// 3. Ордадағы дау + 4. От басындағы кеңес + 5. Әр үйдің таңдауы (047–082)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {AyazIn, Land, Yurt13} from '../ep13/sets';
import {Thought, Lamp} from '../ep13/props';
import {F, wf} from './h';
import {Camel2, Dombra, Campfire} from './props14';
import {HMap, Tree, Winter, Stamp, Fortress, Qulpytas} from './sets14';
import {Orda, AkHome} from './shotsA';
import {Abulkhair, Kerey, Zhanibek, Akzhol, Ana, Asan, Uazir, Serik, Zharshy, AqsaqalV, Aqsaqal1, Aqsaqal2, Guard14, Ride, Y, SC} from './common14';

type P = Record<string, unknown>;
// ордадағы дау: хан, Керей (сол), Жәнібек (оң), уәзір
const Court: React.FC<{ab?: P; ke?: P; zh?: P; uz?: P; light?: number}> = ({ab = {}, ke = {}, zh = {}, uz = {}, light}) => <Orda ab={ab} light={light}>
  <Uazir x={1180} y={860} s={0.9} yaw={-25} lookAt={960} emo="suspicious" {...uz} />
  <Kerey x={560} y={Y} s={SC} yaw={35} lookAt={960} emo="calm" {...ke} />
  <Zhanibek x={1400} y={Y} s={SC} yaw={-35} lookAt={960} emo="stern" {...zh} />
</Orda>;
// түнгі от басы
export const FireNight: React.FC<{ke?: P; zh?: P; asan?: boolean | P}> = ({ke = {}, zh = {}, asan}) => <Land t="night" id="fn" horizon={600}>
  <Yurt13 x={300} y={700} s={0.55} night smoke /><Yurt13 x={1600} y={690} s={0.5} night />
  <Kerey x={650} y={Y - 30} s={SC} pose="sitX" yaw={40} lookAt={1270} emo="worried" A={{sh: 30, el: 60, hand: 'open'}} {...ke} />
  <Campfire x={960} y={Y - 20} s={1.1} />
  <Zhanibek x={1270} y={Y - 30} s={SC} pose="sitX" yaw={-40} lookAt={650} emo="determined" A={{sh: 30, el: 50, hand: 'relax'}} {...zh} />
  {asan && <Asan x={960} y={Y - 160} s={SC * 0.92} pose="sitX" yaw={0} emo="calm" A={{sh: 40, el: 60, hand: 'grip'}} item={<g transform="rotate(150)"><Dombra s={0.7} /></g>} {...(typeof asan === 'object' ? asan : {})} />}
</Land>;
export const FireGlow: React.FC = () => <><defs><radialGradient id="fgl"><stop offset="0" stopColor="#FFA040" stopOpacity={0.55} /><stop offset="1" stopColor="#FFA040" stopOpacity={0} /></radialGradient></defs><ellipse cx={960} cy={860} rx={900} ry={560} fill="url(#fgl)" style={{mixBlendMode: 'screen'}} /></>;
// киіз үй іші: ақсақалдар жиыны / Ақжол мен анасы (кеш, шам)
const Elders: React.FC<{aq?: P}> = ({aq = {}}) => <AyazIn id="el">
  <AqsaqalV x={960} y={Y - 30} s={SC} pose="sitX" yaw={0} emo="stern" {...aq} />
  <Aqsaqal2 x={480} y={Y - 10} s={SC} pose="sitX" yaw={35} lookAt={960} emo="think" />
  <Aqsaqal1 x={1440} y={Y - 10} s={SC} pose="sitX" yaw={-35} lookAt={960} emo="worried" />
</AyazIn>;
const HomeNight: React.FC<{an?: P; ak?: P; lamp?: number}> = ({an = {}, ak = {}, lamp = 1}) => <AyazIn night id="hn">
  <g opacity={lamp}><Lamp x={960} y={760} s={1} /></g>
  <Ana x={720} y={Y} s={SC} pose="kneel" yaw={30} lookAt={1200} emo="sad" {...an} />
  <Akzhol v="akzholK" x={1200} y={Y} s={SC} pose="kneel" yaw={-30} lookAt={720} emo="worried" {...ak} />
</AyazIn>;
// қыстау
const WinterAul: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id}) => <Winter id={id}>
  {[200, 560, 1500, 1760].map((x, i) => <Yurt13 key={i} x={x} y={640 + (i % 2) * 20} s={0.32} band={['#7A2A2A', '#2A6A5A'][i % 2]} smoke />)}
  {children}
</Winter>;

export const shotsB: ShotDef[] = [
  // 047 шежіре ағашы
  {s: '047', r: () => <><Tree k={Math.min(1, F() / 160)} /><Stamp kind="дерек" src="Iranica; «Тарих-и Рашиди»" /></>},
  // 048 сұлтандар қамал қақпасынан кіреді
  {s: '048', r: () => <Camera z={[1.1, 1.15]} focus={[960, 620]}><Land t="day" id="s48" horizon={600}>
    <Fortress x={960} y={880} s={0.95} gate={1} />
    <Kerey x={1250 - F() * 1.7} y={Y + 40 - F() * 0.25} s={SC * 0.9} pose="walk" walkSp={0.11} yaw={-70} emo="calm" /><Zhanibek x={1480 - F() * 1.7} y={Y + 50 - F() * 0.25} s={SC * 0.92} pose="walk" walkSp={0.11} yaw={-70} emo="stern" phase={8} />
  </Land></Camera>},
  // 049 ӘБІЛҚАЙЫР: «Сендер менің жарлығымнан жоғарысыңдар ма?!»
  {s: '049', r: () => <Camera z={[1.0, 1.05]} focus={[960, 560]}><Court ab={{emo: 'rage', A: {sh: [[0, 30], [12, 85]], el: [[0, 40], [12, 5]], hand: 'point'}}} ke={{emo: 'calm'}} zh={{emo: 'stern'}} /></Camera>},
  // 050 КЕРЕЙ: «Қамшы елді қорқытады, бірақ біріктірмейді»
  {s: '050', r: () => <><Camera z={[1.55, 1.6]} focus={[680, 560]}><Court ke={{emo: 'calm', A: {sh: [[0, 40], [wf('050', 'Қамшы'), 50]], el: [[0, 115], [wf('050', 'Қамшы'), 30]], ab: 15, hand: 'palmUp'}}} ab={{emo: 'suspicious'}} /></Camera><KeyWord text="ҚАМШЫ ЕЛДІ БІРІКТІРМЕЙДІ" at={wf('050', 'Қамшы')} dur={110} y={170} size={64} stagger={0} /></>},
  // 051 ӘБІЛҚАЙЫР: «Әлде менің орнымды аңдып жүрсің бе?» — төменнен
  {s: '051', r: () => <Camera z={[1.75, 1.8]} focus={[960, 470]} shake={[wf('051', 'Керей')]} shakeAmp={7}><Court light={0.45} ab={{emo: 'rage', yaw: -30, lookAt: 560, pitch: -0.12, A: {sh: 88, el: 0, hand: 'point'}}} /></Camera>},
  // 052 ЖӘНІБЕК алға шығады; жасауылдар қылышқа қол салады
  {s: '052', r: () => <Camera z={[1.3, 1.35]} focus={[1250, 580]}><Court zh={{x: 1320, emo: 'determined', A: {sh: [[0, 20], [20, 70]], el: [[0, 30], [20, 30]], hand: 'palmUp'}}} uz={{emo: 'shock'}} ab={{emo: 'angry'}} /></Camera>},
  // 053 тым-тырыс тыныштық — жалпы план
  {s: '053', r: () => <Camera z={[1.0, 0.98]} focus={[960, 560]}><Court ab={{emo: 'shock'}} ke={{emo: 'worried'}} zh={{emo: 'determined'}} uz={{emo: 'scared'}} /></Camera>},
  // E13 ӘБІЛҚАЙЫР «Һм!» — ашумен мырс етеді
  {s: 'E13', r: () => <Camera z={[2.1, 2.15]} focus={[960, 470]}><Court ab={{emo: [[0, 'shock'], [6, {knit: 1, sneer: 0.8, press: 0.7, blush: 0.6, bi: -0.8}]], pitch: [[0, 0], [5, -0.12], [14, 0]]}} /></Camera>},
  // 054 ӘБІЛҚАЙЫР: «Шығыңдар…» — есікті көрсетеді
  {s: '054', r: () => <Camera z={[1.4, 1.45]} focus={[960, 520]}><Court ab={{emo: 'disgust', yaw: 20, A: {sh: 80, el: 10, ab: 30, hand: 'point'}}} /></Camera>},
  // 055 5-сабақ: сұлтандар шығып барады
  {s: '055', r: () => <Camera z={[1.0, 1.04]} focus={[960, 560]}><Orda ab={{emo: 'stern'}}>
    <Uazir x={1180} y={860} s={0.9} yaw={-25} lookAt={600} emo="sly" />
    <Kerey x={560 - F() * 1.5} y={Y} s={SC} pose="walk" yaw={-60} emo="sad" /><Zhanibek x={800 - F() * 1.5} y={Y} s={SC} pose="walk" yaw={-60} emo="angry" phase={8} />
  </Orda></Camera>},
  // 056 уәзір ханға еңкейеді
  {s: '056', r: () => <Camera z={[1.6, 1.65]} focus={[1050, 520]}><Orda guards={false} ab={{emo: 'suspicious', yaw: 20, lookAt: 1140}}>
    <Uazir x={1140} y={850} s={0.9} yaw={-30} lookAt={960} emo="sly" lean={12} pitch={0.15} />
  </Orda></Camera>},
  // 057 УӘЗІР сыбырлайды (ірі)
  {s: '057', r: () => <Camera z={[2.1, 2.15]} focus={[1120, 470]}><Orda guards={false} ab={{emo: 'suspicious', yaw: 20, lookAt: 1140}}>
    <Uazir x={1140} y={850} s={0.9} yaw={-30} lookAt={960} emo="sly" lean={12} A={{sh: 80, el: 90, hand: 'open'}} />
  </Orda></Camera>},
  // 058 ӘБІЛҚАЙЫР: «Көзіңді олардан алма»
  {s: '058', r: () => <Camera z={[2.0, 2.05]} focus={[960, 470]}><Orda guards={false} light={0.4} ab={{emo: 'suspicious', yaw: -15, A: {sh: 30, el: 70, hand: 'fist'}}} /></Camera>},
  // 059 түн: от басында Керей мен Жәнібек
  {s: '059', r: () => <><Camera z={[1.0, 1.12]} focus={[960, 700]}><FireNight /></Camera><FireGlow /></>},
  // 060 КЕРЕЙ: «Бүгін — салық, ертең — біздің басымыз»
  {s: '060', r: () => <><Camera z={[1.3, 1.35]} focus={[820, 660]}><FireNight ke={{emo: 'worried', A: {sh: 30, el: 60, ab: 10, hand: 'palmUp'}}} /></Camera><FireGlow /></>},
  // 061 ЖӘНІБЕК: «Шу мен Талас бойында — Моғолстан» → карта
  {s: '061', r: () => F() < 70 ? <><Camera z={[1.55, 1.6]} focus={[1230, 680]}><FireNight zh={{emo: 'determined', A: {sh: 60, el: 30, hand: 'point'}}} /></Camera><FireGlow /></>
    : <><HMap zoom={[1150, 600, 1.35]} hi={['mog', 'chu', 'bet']} pins={['sygnak', 'chu', 'talas']} route={Math.min(1, (F() - 70) / 90)} /><NameTag name="ЕСЕН-БҰҒА ХАН" role="Моғолстан билеушісі" at={wf('061', 'Есен')} dur={110} align="right" c="#4AB88A" /></>},
  // 062 КЕРЕЙ: «Алда — сусыз Бетпақдала. Артта — ашулы хан»
  {s: '062', r: () => <><Camera z={[1.5, 1.55]} focus={[720, 680]}><FireNight ke={{emo: 'worried', A: {sh: 50, el: 30, ab: 20, hand: 'palmUp'}, B: {sh: 50, el: 30, hand: 'palmUp'}}} /></Camera><FireGlow /></>},
  // E14 КЕРЕЙ «Ех...» — ауыр күрсінеді
  {s: 'E14', r: () => <><Camera z={[2.0, 2.05]} focus={[640, 640]}><FireNight ke={{emo: [[0, 'worried'], [10, {bi: 0.9, lid: 0.7, sm: -0.3, gy: 0.4}]], pitch: [[0, 0], [20, 0.22]], A: {sh: 30, el: 60, ab: 20, hand: 'relax'}, B: {sh: 30, el: 60, hand: 'relax'}}} /></Camera><FireGlow /></>},
  // 063 ЖӘНІБЕК: «Қалсақ та қырыламыз, тек баяу әрі намыссыз»
  {s: '063', r: () => <><Camera z={[1.6, 1.65]} focus={[1230, 680]}><FireNight zh={{emo: 'determined', A: {sh: 40, el: 80, hand: 'fist'}}} /></Camera><FireGlow /></>},
  // 064 қараңғыдан домбыралы қарт шығады — Асан қайғы
  {s: '064', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 640]}><Land t="night" id="s64" horizon={600}>
    <Yurt13 x={300} y={700} s={0.55} night smoke />
    <Kerey x={650} y={Y - 30} s={SC} pose="sitX" yaw={40} lookAt={1400} emo="surprised" /><Campfire x={960} y={Y - 20} s={1.1} />
    <Asan x={1450 - Math.min(F(), 60) * 2} y={Y} s={SC} pose={F() < 60 ? 'walk' : 'stand'} yaw={-50} emo="calm" A={{sh: 10, el: 10, hand: 'grip'}} item={<g transform="rotate(180)"><Dombra s={0.7} /></g>} />
  </Land></Camera><FireGlow /><NameTag name="АСАН ҚАЙҒЫ" role="жырау, ойшыл" at={wf('064', 'Асан')} dur={110} align="right" c="#E8C060" /><Stamp kind="аңыз" at={wf('064', 'Асан')} /></>},
  // 065 аңыз-сурет: Асан желмаямен Жерұйықты іздейді
  {s: '065', r: () => <><Camera z={[1.0, 1.06]} focus={[960, 600]}><Land t="sunset" id="s65" horizon={680}>
    <Camel2 x={900 - F() * 0.8} y={940} s={0.55} walk={0.8} c="#E0C8A0" rope={false} />
    <Asan x={760 - F() * 0.8} y={Y} s={SC * 0.9} pose="walk" yaw={60} emo="think" A={{sh: 10, el: 10, hand: 'grip'}} />
  </Land></Camera><Thought x={1450} y={260} w={560} h={300} from={[900, 600]}><g>
      <rect x={-300} y={-170} width={600} height={340} fill="#8FD3EE" />
      <circle cx={170} cy={-90} r={34} fill="#FFE27A" />
      <path d="M -300 -10 Q -200 -90 -90 -30 Q 20 -110 140 -40 Q 230 -90 300 -30 L 300 170 L -300 170 Z" fill="#7FB86A" />
      <path d="M -300 40 Q -120 0 0 30 Q 150 60 300 20 L 300 170 L -300 170 Z" fill="#5FA34E" />
      <path d="M -300 110 Q -150 60 -20 90 Q 120 120 300 70" stroke="#4FC3D9" strokeWidth={22} fill="none" />
      {[-220, -150, 60, 200, 250].map((tx, i) => <g key={i} transform={`translate(${tx},${20 + (i % 2) * 15})`}><rect x={-4} y={0} width={8} height={26} fill="#6B4A2A" /><circle cx={0} cy={-6} r={20} fill="#3E8A3A" /></g>)}
      {[-80, -50, -20, 110, 140].map((sx, i) => <ellipse key={i} cx={sx} cy={135 + (i % 2) * 8} rx={9} ry={6} fill="#FFFDF6" />)}
    </g></Thought>
    <KeyWord text="ЖЕРҰЙЫҚ" at={wf('065', 'Жерұйық')} dur={90} x={1450} y={500} size={70} stagger={0} /><Stamp kind="аңыз" /></>},
  // E15 АСАН «Аһ...» — терең күрсініп, домбырасына қарайды
  {s: 'E15', r: () => <><Camera z={[1.9, 1.95]} focus={[960, 600]}><FireNight asan={{emo: [[0, 'think'], [6, 'sad']], pitch: [[0, 0], [10, 0.2]]}} ke={{emo: 'think'}} zh={{emo: 'think'}} /></Camera><FireGlow /></>},
  // 066 АСАН: «Бірлігі бар ел шөлде де өседі»
  {s: '066', r: () => <><Camera z={[1.45, 1.5]} focus={[960, 600]}><FireNight asan={{emo: [[0, 'sad'], [wf('066', 'Бірақ'), 'warm']]}} ke={{emo: 'think'}} zh={{emo: 'think'}} /></Camera><FireGlow /><KeyWord text="БІРЛІГІ БАР ЕЛ ШӨЛДЕ ДЕ ӨСЕДІ" at={wf('066', 'бірлігі бар')} dur={120} y={160} size={58} stagger={0} /></>},
  // 067 КЕРЕЙ орнынан тұрады: «Халық өзі таңдасын»
  {s: '067', r: () => <><Camera z={[1.3, 1.35]} focus={[760, 600]}><FireNight asan ke={{pose: 'stand', y: Y, emo: 'determined', A: {sh: [[0, 20], [20, 60]], el: [[0, 30], [20, 30]], hand: 'open'}}} /></Camera><FireGlow /></>},
  // 068 6-сабақ: үшеуі от басында
  {s: '068', r: () => <><Camera z={[1.15, 1.06]} focus={[960, 680]}><FireNight asan ke={{emo: 'calm'}} zh={{emo: 'calm'}} /></Camera><FireGlow /></>},
  // 069 қыс: шабарман ауылдан ауылға
  {s: '069', r: () => <Camera z={[1.0, 1.04]} focus={[960, 600]}><WinterAul>
    <Ride who={Zharshy} x={1500 - F() * 4} y={930} s={0.8} facing={-1} walk={2} name="msg" horse={{coat: '#B88A5A'}} p={{emo: 'determined'}} />
  </WinterAul></Camera>},
  // 070 ЖАРШЫ ауыл ортасында жар салады
  {s: '070', r: () => <><Camera z={[1.15, 1.2]} focus={[960, 600]}><WinterAul id="w70">
    <Aqsaqal1 x={420} y={Y} s={SC} yaw={35} lookAt={1000} emo="think" /><Akzhol v="akzholK" x={640} y={Y} s={SC} yaw={35} lookAt={1000} emo="surprised" /><Serik x={1500} y={Y} s={SC} yaw={-35} lookAt={1000} emo="worried" />
    <Zharshy x={1050} y={Y} s={SC} yaw={0} emo={{jaw: 0.5, bi: 0.3, lid: 1.1}} A={{sh: 150, el: 90, hand: 'open'}} B={{sh: 150, el: 90, hand: 'open'}} />
  </WinterAul></Camera><KeyWord text="ЕРКІН ӨМІР" at={wf('070', 'еркін')} dur={80} y={170} stagger={0} /></>},
  // 071 ақсақалдар жиыны: ел екіге жарылды
  {s: '071', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><Elders /></Camera>},
  // 072 АҚСАҚАЛ: «Ата-баба жерін тастап, қаңғып кетеміз бе?»
  {s: '072', r: () => <Camera z={[1.3, 1.35]} focus={[960, 640]}><Elders aq={{emo: 'angry', A: {sh: [[0, 30], [20, 70]], el: [[0, 40], [20, 30]], hand: 'palmUp'}}} /></Camera>},
  // E16 АҚСАҚАЛ «Тц-тц-тц...» — басын шайқайды
  {s: 'E16', r: () => <Camera z={[2.0, 2.05]} focus={[960, 700]}><Elders aq={{emo: {knit: 0.7, bi: 0.5, press: 0.6, sm: -0.4, lid: 0.4}, head: [[0, 0], [8, -22], [16, 18], [24, -20], [32, 16], [40, -10], [48, 0]], pitch: 0.12}} /></Camera>},
  // 073 СЕРІК: «Мен қаламын. Әкем науқас»
  {s: '073', r: () => <><Camera z={[1.3, 1.35]} focus={[1000, 600]}><WinterAul id="w73">
    <Aqsaqal2 x={1600} y={Y - 20} s={SC} pose="sitX" yaw={-30} emo="tired" />
    <Akzhol v="akzholK" x={780} y={Y} s={SC} yaw={35} lookAt={1200} emo="worried" />
    <Serik x={1200} y={Y} s={SC} yaw={-35} lookAt={780} emo="sad" A={{sh: 50, el: 20, ab: 30, hand: 'open'}} />
  </WinterAul></Camera><NameTag name="СЕРІК" role="Ақжолдың досы" at={6} dur={90} align="right" c="#5AB8E8" /></>},
  // E17 АҚЖОЛ «Ех...» — досынан айрылатынын түсініп күрсінеді
  {s: 'E17', r: () => <Camera z={[2.0, 2.05]} focus={[800, 560]}><WinterAul id="w74">
    <Akzhol v="akzholK" x={780} y={Y} s={SC} yaw={35} lookAt={1200} emo={[[0, 'worried'], [8, {bi: 0.9, lid: 0.7, sm: -0.4, gy: 0.4}]]} pitch={[[0, 0], [15, 0.22]]} gest={false} A={{sh: 8, el: 15, hand: 'relax'}} B={{sh: 8, el: 15, hand: 'relax'}} />
  </WinterAul></Camera>},
  // 074 АҚЖОЛ: «Біз бала күннен бірге өстік қой»
  {s: '074', r: () => <Camera z={[1.6, 1.65]} focus={[820, 560]}><WinterAul id="w74">
    <Akzhol v="akzholK" x={780} y={Y} s={SC} yaw={35} lookAt={1200} emo="sad" />
    <Serik x={1200} y={Y} s={SC} yaw={-35} lookAt={780} emo="sad" />
  </WinterAul></Camera>},
  // 075 СЕРІК Ақжолды құшақтайды: «Әркімнің өз жолы бар»
  {s: '075', r: () => <Camera z={[1.5, 1.55]} focus={[980, 600]}><WinterAul id="w75">
    <Akzhol v="akzholK" x={900} y={Y} s={SC} yaw={35} lookAt={1060} emo="moved" A={{sh: 80, el: 60, ab: 10, hand: 'open'}} />
    <Serik x={1060} y={Y} s={SC} yaw={-35} lookAt={900} emo="moved" A={{sh: 80, el: 60, ab: 10, hand: 'open'}} />
  </WinterAul></Camera>},
  // 076 7-сабақ: достар екі жаққа бөлінеді
  {s: '076', r: () => <Camera z={[1.0, 1.04]} focus={[960, 600]}><WinterAul id="w76">
    <Akzhol v="akzholK" x={760 - F() * 1.2} y={Y} s={SC} pose="walk" yaw={-60} emo="sad" /><Serik x={1160 + F() * 1.2} y={Y} s={SC} pose="walk" yaw={60} emo="sad" />
  </WinterAul></Camera>},
  // 077 киіз үй іші, кеш: АНАСЫ «әкеңнің зираты жатыр»
  {s: '077', r: () => <Camera z={[1.45, 1.5]} focus={[800, 640]}><HomeNight an={{emo: 'cry', A: {sh: 40, el: 115, ab: 20, hand: 'chest'}}} /></Camera>},
  // 078 АҚЖОЛ анасының алдына тізерлеп, қанжарды көрсетеді
  {s: '078', r: () => <Camera z={[1.45, 1.5]} focus={[1120, 640]}><HomeNight ak={{emo: 'pleading', A: {sh: 60, el: 40, hand: 'grip'}, item: <g transform="rotate(90)"><path d="M -6 0 L 6 0 L 4 30 L -4 30 Z" fill="#5A3A1E" /><path d="M -6 30 L 6 30 L 2 110 L 0 118 L -2 110 Z" fill="#C8D0D8" /></g>}} /></Camera>},
  // 079 анасы үнсіз, сосын басын изейді
  {s: '079', r: () => <Camera z={[1.85, 1.9]} focus={[740, 580]}><HomeNight an={{emo: [[0, 'sad'], [45, 'moved']], pitch: [[0, 0.25], [45, 0.25], [55, 0], [65, 0.25], [75, 0]]}} /></Camera>},
  // E18 АНАСЫ «Аһ...» — көзіне жас алып, ұлына қарайды
  {s: 'E18', r: () => <Camera z={[2.0, 2.05]} focus={[740, 600]}><HomeNight an={{emo: {bi: 0.8, sm: 0.25, tear: 0.6, lid: 0.5, blush: 0.3}, pitch: [[0, 0.2], [20, 0]], A: {sh: 40, el: 115, ab: 20, hand: 'chest'}}} /></Camera>},
  // 080 АНАСЫ: «Біз де көшеміз» — ұлының бетін сипайды
  {s: '080', r: () => <Camera z={[1.35, 1.4]} focus={[960, 640]}><HomeNight an={{emo: 'warm', A: {sh: 85, el: 30, hand: 'open'}}} ak={{emo: 'moved'}} /></Camera>},
  // 081 8-сабақ: шам сөнеді
  {s: '081', r: () => <Camera z={[1.1, 1.05]} focus={[960, 640]}><HomeNight lamp={Math.max(0.15, 1 - F() / 120)} an={{emo: 'calm'}} ak={{emo: 'determined'}} /></Camera>},
  // 082 ТОҚТА — Ақжол екі жолдың айрығында
  {s: '082', r: () => <Camera z={[1.0, 1.0]} focus={[960, 560]}><Land t="dawn" id="s82" horizon={620}>
    <Yurt13 x={260} y={720} s={0.5} smoke /><Yurt13 x={470} y={730} s={0.35} band="#2A6A5A" /><Qulpytas x={640} y={740} s={0.5} />
    <path d="M 960 1080 Q 900 800 640 700 M 960 1080 Q 1100 800 1600 660" stroke="#C8A070" strokeWidth={60} fill="none" opacity={0.6} />
    <Akzhol v="akzholK" x={960} y={Y} s={SC} yaw={0} emo="think" A={{sh: 10, el: 20}} />
  </Land></Camera>},
];
export {Abulkhair, Guard14};
