// 6. Көктемгі көш + 7. Шу жағасында (076–097)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {KeyWord} from '../lib/p2/overlay';
import {Horse, Sheep} from '../lib/ayaz/animals';
import {F, wf} from './h';
import {Camel2} from '../ep14/props14';
import {HMap, Stamp} from '../ep14/sets14';
import {Folk} from '../ep14/kosh14';
import {Aul, Cart, HayStack, Fish, Rod, Reeds} from './sets16';
import {Bank, Staff} from './shotsA';
import {AkzholK as Akzhol, Ana, Zholbasshy, Toleu, Qarabai, Qutlyq, Bekbolat, Ride, Y, SC} from './common16';

const run = (x0: number, v: number) => x0 + F() * v;
// көктемгі алқап: гүлдер
export const Spring: React.FC<{id?: string; children?: React.ReactNode; n?: number}> = ({id = 'sp', children, n = 3}) => <Aul t="day" id={id} n={n} far={6}>
  {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i * 137) % 1920} cy={800 + ((i * 53) % 260)} r={5 + (i % 3) * 2} fill={['#E04A3A', '#F2C860', '#F0F0F0', '#C060B0'][i % 4]} />)}
  {children}
</Aul>;
// жаңа көш: түйелер, арба, қойлар, адамдар (оңнан солға / солдан оңға)
const NewKosh: React.FC<{x0: number; v: number; s?: number; y?: number}> = ({x0, v, s = 0.3, y = 760}) => { const x = x0 + F() * v; const k = s / 0.3;
  return <g>
    {[0, 1, 2].map((i) => <Camel2 key={i} x={x + 260 * k + i * 230 * k} y={y + i * 6} s={s * 0.6} walk={1} ph={i} load={(['yurt', 'felt', 'chest'] as const)[i]} rope={false} />)}
    <Cart x={x + 1000 * k} y={y + 40} s={s * 0.9} roll={F() * 3} />
    {[0, 1, 2, 3, 4].map((i) => <Sheep key={i} x={x + 1150 * k + i * 60 * k} y={y + 70 + (i % 2) * 14} s={s * 0.5} walk={1} name={'nk' + i} />)}
    {(['woman', 'boy', 'oldman', 'girl'] as const).map((kd, i) => <Folk key={i} i={760 + i} kind={kd} x={x + 420 * k + i * 170 * k} y={y + 110} s={s * 0.75} pose="walk" walkSp={0.1} yaw={30} emo="warm" />)}
  </g>; };

export const shotsC: ShotDef[] = [
  // 076 алқап гүлдеген; көкжиекте шаң
  {s: '076', r: () => { const k = Math.min(1, F() / 120); return <Camera z={[1.0, 1.08]} focus={[960, 620]}><Spring id="c76">
    <ellipse cx={200} cy={660} rx={180 + k * 160} ry={40 + k * 30} fill="#C8A878" opacity={0.55} filter="url(#blur8)" />
    {[0, 1, 2].map((i) => <Folk key={i} i={760 + i} kind="man" x={1300 + i * 160} y={Y - 40} s={SC * 0.8} yaw={-30} lookAt={200} emo="calm" A={{sh: 10, el: 20, hand: 'relax'}} />)}
    <defs><filter id="blur8"><feGaussianBlur stdDeviation={18} /></filter></defs>
  </Spring></Camera>; }},
  // 077 шаңның ішінен көш; алдында Бекболат
  {s: '077', r: () => <Camera z={[1.1, 1.15]} focus={[900, 640]}><Spring id="c77" n={1}>
    <NewKosh x0={-900} v={2} s={0.3} y={760} />
    <Ride who={Bekbolat} x={run(250, 2)} y={900} s={0.42} walk={1} name="bk77" horse={{coat: '#1A1612'}} p={{emo: 'joy', A: {sh: 120, el: 20, hand: 'open'}}} />
  </Spring></Camera>},
  // 078 БЕКБОЛАТ аттан қарғып түседі
  {s: '078', r: () => { const f = F(); const off = f > 25; return <Camera z={[1.5, 1.55]} focus={[960, 600]}><Spring id="c78" n={1}>
    {off ? <><Horse x={700} y={990} s={0.62} coat="#1A1612" saddle="kz" bridle head={15} name="bk78" /><Bekbolat x={1000} y={Y} s={SC} yaw={30} lookAt={1600} emo="joy" A={{sh: [[25, 30], [40, 120]], el: 20, hand: 'open'}} B={{sh: [[25, 20], [50, 60]], el: 40, hand: 'chest'}} /></>
      : <Ride who={Bekbolat} x={800 + f * 2} y={990} s={0.62} name="bk78r" horse={{coat: '#1A1612'}} p={{emo: 'joy'}} />}
  </Spring></Camera>; }},
  // 079 АҚЖОЛ жүгіріп барып құшақтайды
  {s: '079', r: () => { const f = F(); const x = Math.min(1250, run(1800, -9)); const hug = x <= 1250 && f > 40; return <Camera z={[1.5, 1.55]} focus={[1100, 600]}><Spring id="c78" n={1}>
    <Bekbolat x={1000} y={Y} s={SC} yaw={30} lookAt={x} emo="joy" A={{sh: hug ? 78 : 60, el: 12, hand: 'open'}} />
    <Akzhol x={hug ? 1180 : x} y={Y} s={SC} pose={hug ? 'stand' : 'run'} yaw={-30} lookAt={1000} emo="joy" A={{sh: hug ? 78 : 40, el: 12, hand: 'open'}} />
  </Spring></Camera>; }},
  // 080 ҚАРАБАЙ қызарып, сақалын сипайды
  {s: '080', r: () => <Camera z={[2.0, 2.05]} focus={[900, 540]}><Spring id="c78" n={1}>
    <Qarabai x={900} y={Y} s={SC} yaw={25} lookAt={1400} pitch={[[0, 0.1], [wf('080', 'Жә'), 0]]} emo={[[0, {bi: 0.5, sm: 0.2, lid: 0.3, blush: 0.8}], [wf('080', 'Жә'), 'laugh']]} A={{sh: 40, el: 140, hand: 'pinch'}} />
  </Spring></Camera>},
  // 081 7-САБАҚ: жаңа көш ауылға кіреді
  {s: '081', r: () => <Camera z={[1.0, 1.05]} focus={[960, 640]}><Aul t="day" id="c81" n={4} far={7}>
    <NewKosh x0={-1100} v={2.2} s={0.26} y={740} />
    {[0, 1].map((i) => <Folk key={i} i={810 + i} kind={i ? 'woman' : 'oldman'} x={1650 + i * 140} y={Y - 60} s={SC * 0.75} yaw={-30} lookAt={600} emo="warm" A={{sh: 120, el: 20, hand: 'open'}} />)}
  </Aul></Camera>},
  // 082 КАРТА: батыстан Шуға жебелер; ДЕРЕК
  {s: '082', r: () => { const k = Math.min(1, F() / 120); return <><HMap hi={['dk', 'chu']} pins={['chu']} arrows={[[420, 360, 420 + 760 * k, 360 + 240 * k, '#2E6AB0'], [460, 520, 460 + 720 * k, 520 + 110 * k, '#2E6AB0'], [380, 640, 380 + 780 * k, 640 - 20 * k, '#2E6AB0']]} zoom={[960, 560, 1.0]} />
    <KeyWord text="«ҚАЗАҚ»" at={wf('082', 'қазақ')} dur={90} y={170} stagger={0} /><Stamp kind="дерек" src="«Тарих-и Рашиди»" /></>; }},
  // 083 ТӨЛЕУ жаңа келген балаларды көрсетеді
  {s: '083', r: () => <Camera z={[1.6, 1.65]} focus={[960, 620]}><Aul t="day" id="c83" n={3} far={6}>
    <Toleu x={700} y={Y} s={SC} yaw={30} lookAt={1400} pitch={-0.1} emo="surprised" A={{sh: 90, el: 10, hand: 'point'}} />
    <Zholbasshy x={420} y={Y} s={SC} yaw={30} lookAt={700} emo="warm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} />
    {(['boy', 'girl'] as const).map((kd, i) => <Folk key={i} i={830 + i} kind={kd} x={1350 + i * 170} y={Y} s={SC} yaw={-30} lookAt={700} emo="smile" />)}
  </Aul></Camera>},
  // 084 ЖОЛБАСШЫ Төлеудің басынан сипайды
  {s: '084', r: () => <Camera z={[1.9, 1.95]} focus={[620, 560]}><Aul t="day" id="c83" n={3} far={6}>
    <Toleu x={760} y={Y} s={SC} yaw={-30} lookAt={500} pitch={-0.15} emo="smile" />
    <Zholbasshy x={500} y={Y} s={SC} yaw={30} lookAt={760} pitch={0.1} emo="warm" A={{sh: 25, el: 25, hand: 'hold'}} item={<Staff />} B={{sh: [[0, 30], [15, 75], [30, 70], [45, 75]], el: 35, hand: 'open'}} />
  </Aul></Camera>},
  // 085 Құтлық арбамен пішен әкеледі; жаңа келгендер алғыс айтады
  {s: '085', r: () => { const x = Math.max(1050, run(1700, -4)); return <Camera z={[1.4, 1.45]} focus={[960, 620]}><Aul t="day" id="c85" n={3} far={6}>
    <Horse x={x - 380} y={990} s={0.55} facing={-1} walk={x > 1050 ? 1 : 0} coat="#9A7A52" saddle="none" bridle name="qh85" />
    <Cart x={x} y={1000} s={0.75} facing={-1} roll={-F() * 3} load={false} /><HayStack x={x} y={870} s={0.55} />
    <Qutlyq x={x - 60} y={Y} s={SC} yaw={-30} lookAt={500} emo="warm" A={{sh: 60, el: 20, hand: 'open'}} />
    <Folk i={851} kind="woman" x={500} y={Y} s={SC} yaw={30} lookAt={x} emo="moved" A={{sh: 35, el: 110, hand: 'chest'}} /><Folk i={852} kind="man" x={300} y={Y} s={SC} yaw={30} lookAt={x} emo="warm" A={{sh: 35, el: 110, hand: 'chest'}} />
  </Aul></Camera>; }},
  // 086 күн батуы; Шу жағасы; бір шоқ жасыл шөп
  {s: '086', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Bank t="sunset" id="c86" n={1}>
    <g transform="translate(1450,930)">{Array.from({length: 24}).map((_, i) => <path key={i} d={`M ${(i - 12) * 8} 0 Q ${(i - 12) * 10} -40 ${(i - 12) * 14 + Math.sin(F() * 0.05 + i) * 6} ${-70 - (i % 4) * 14}`} stroke="#4E8E2E" strokeWidth={4} fill="none" />)}</g>
    <Akzhol x={run(400, 2)} y={Y} s={SC * 0.9} pose={F() < 150 ? 'walk' : 'stand'} walkSp={0.1} yaw={30} lookAt={1450} emo="calm" />
    <Ana x={run(230, 2)} y={Y} s={SC * 0.9} pose={F() < 150 ? 'walk' : 'stand'} walkSp={0.1} yaw={30} lookAt={1450} emo="sad" />
  </Bank></Camera>},
  // 087 АНАСЫ ұлының басынан сипайды
  {s: '087', r: () => <Camera z={[1.9, 1.95]} focus={[900, 560]}><Bank t="sunset" id="c86" n={1}>
    <Akzhol x={1020} y={Y} s={SC} yaw={-30} lookAt={780} pitch={0.08} emo="moved" />
    <Ana x={780} y={Y} s={SC} yaw={30} lookAt={1020} emo={[[0, 'warm'], [wf('087', 'ер'), 'moved']]} A={{sh: [[0, 30], [15, 95], [35, 90], [50, 95]], el: 40, hand: 'open'}} />
  </Bank></Camera>},
  // 088 АҚЖОЛ өзенге қарап тұр
  {s: '088', r: () => <Camera z={[2.0, 2.05]} focus={[960, 540]}><Bank t="sunset" id="c86" n={1}>
    <Akzhol x={960} y={Y} s={SC} yaw={-140} lookAt={960} pitch={0.05} emo={[[0, 'think'], [wf('088', 'ел'), 'warm']]} />
  </Bank></Camera>},
  // 089 АНАСЫ жымияды; көзінде жас
  {s: '089', r: () => <Camera z={[2.1, 2.15]} focus={[860, 520]}><Bank t="sunset" id="c86" n={1}>
    <Ana x={860} y={Y} s={SC} yaw={30} lookAt={1300} emo={{bi: 0.5, sm: 0.6, lid: 0.3, tear: 0.8}} A={{sh: 30, el: 115, hand: 'chest'}} />
  </Bank></Camera>},
  // 090 8-САБАҚ: Ақжол мен анасы жағада (арттан)
  {s: '090', r: () => <Camera z={[1.15, 1.25]} focus={[960, 620]}><Bank t="sunset" id="c86" n={1}>
    <Ana x={880} y={Y} s={SC * 0.9} yaw={-160} lookAt={960} emo="warm" A={{sh: 60, el: 20, hand: 'open'}} /><Akzhol x={1060} y={Y} s={SC * 0.9} yaw={-160} lookAt={960} emo="warm" />
  </Bank></Camera>},
  // 091 панорама: Шу алқабы, жүздеген үй, түтін, жылқылар
  {s: '091', r: () => { const f = F(); return <Camera z={[1.0, 1.0]} focus={[960 - 80 + f * 0.4, 600]}><Aul t="dawn" id="c91" n={6} far={14}>
    {[0, 1, 2, 3, 4, 5].map((i) => <Horse key={i} x={300 + i * 230 + Math.sin(f * 0.02 + i) * 10} y={880 + (i % 2) * 30} s={0.22} facing={i % 2 ? 1 : -1} head={70} coat={['#6A4428', '#2A1E18', '#9A7A52'][i % 3]} saddle="none" bridle={false} reins="none" name={'ph' + i} />)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${400 + i * 380} 640 q ${Math.sin(f * 0.03 + i) * 20} -80 ${10} -180`} stroke="#E8E4DC" strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />)}
  </Aul></Camera>; }},
  // 092 9-САБАҚ: ауыл түні, от айналасы
  {s: '092', r: () => <Camera z={[1.1, 1.15]} focus={[960, 640]}><Aul t="night" id="c92" n={4} far={8}>
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={300 + i * 330} cy={700 + (i % 2) * 20} r={10} fill="#F2B040" opacity={0.6 + 0.3 * Math.sin(F() * 0.2 + i)} />)}
  </Aul></Camera>},
  // 093 10-САБАҚ: таң; ауыл оянады
  {s: '093', r: () => <Camera z={[1.05, 1.12]} focus={[960, 620]}><Aul t="dawn" id="c93" n={4} far={8}>
    {(['man', 'woman', 'boy', 'oldwoman'] as const).map((kd, i) => <Folk key={i} i={930 + i} kind={kd} x={run(300 + i * 360, i % 2 ? -1 : 1)} y={Y - 40} s={SC * 0.8} pose="walk" walkSp={0.1} yaw={i % 2 ? -30 : 30} emo="calm" />)}
  </Aul></Camera>},
  // 094 Ақжол мен Бекболат жағада; ПІКІРГЕ ЖАЗ
  {s: '094', r: () => <Camera z={[1.4, 1.45]} focus={[960, 600]}><Bank t="day" id="c94" n={2}>
    <Akzhol x={780} y={Y} s={SC} pose="sitX" yaw={30} lookAt={1140} emo="smile" />
    <Bekbolat x={1140} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={780} emo="warm" A={{sh: [[0, 20], [40, 50]], el: 50, hand: 'palmUp'}} />
  </Bank></Camera>},
  // 095 ЖАЗЫЛ: Шу алқабы
  {s: '095', r: () => <Camera z={[1.0, 1.05]} focus={[960, 600]}><Aul t="sunset" id="c95" n={5} far={12} /></Camera>},
  // 096 Төлеу қармақты тартып жатыр; қармақ иіліп кеткен
  {s: '096', r: () => { const f = F(); const b = Math.min(1, f / 60); return <Camera z={[1.6, 1.65]} focus={[960, 620]}><Bank id="c96" n={1}>
    <Toleu x={760} y={Y} s={SC} yaw={30} lookAt={1300} lean={-8} emo={[[0, 'surprised'], [wf('096', 'үлкен'), 'scared']]} A={{sh: 70, el: 20, hand: 'hold'}} B={{sh: 60, el: 30, hand: 'grip'}} item={<Rod s={1.2} r={70} bend={b} line={200} />} />
    {Math.sin(f * 0.4) > 0.3 && <g transform={`translate(1380,${708 + Math.sin(f * 0.3) * 6})`}><Fish big r={-20} s={0.8} /></g>}
  </Bank></Camera>; }},
  // 097 ТӨЛЕУ суға қарай сүйретіледі; Ақжол жүгіріп келеді
  {s: '097', r: () => { const f = F(); const tx = Math.min(1150, run(760, 2.2)); return <Camera z={[1.3, 1.35]} focus={[1000, 620]} shake={[0, 9999]} shakeAmp={2}><Bank id="c96" n={1}>
    <Toleu x={tx} y={Y} s={SC} pose="walk" walkSp={0.35} yaw={30} lookAt={1500} lean={22} emo="scared" A={{sh: 80, el: 10, hand: 'hold'}} B={{sh: 75, el: 15, hand: 'grip'}} item={<Rod s={1.2} r={75} bend={1} line={180} />} />
    <g transform={`translate(1560,${712 + Math.sin(f * 0.6) * 8})`}><Fish big r={Math.sin(f * 0.5) * 30} s={0.9} /></g>
    <Akzhol x={Math.min(tx - 220, run(-100, 9))} y={Y} s={SC} pose="run" yaw={30} lookAt={tx} emo="laugh" A={{sh: 80, el: 10, hand: 'open'}} />
  </Bank></Camera>; }},
];
