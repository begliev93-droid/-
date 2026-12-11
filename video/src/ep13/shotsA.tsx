// 0. Ілмек + 1. Қайнаған жұмыртқа (001–026)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Bazaar13, Well13} from '../lib/p2/scenery13';
import {F, wf} from './h';
import {AyazOut, AyazIn} from './sets';
import {Purse, Coin, FlyCoin, Egg, Chick, Hen, Thought, Hearth, Ladle, Chest, Yoke} from './props';
import {Ayaz2, Tokbai2, Daulet, DauletBare, Kulmyrza, Sarsen, BorikInHand, PurseIn, Y, SC} from './common';

// базар шетіндегі құдық
const WellSide: React.FC<{children?: React.ReactNode; purse?: boolean; bucket?: number}> = ({children, purse, bucket = 0}) => <Bazaar13><Well13 x={1240} y={960} s={1.25} purse={purse} bucket={bucket} />{children}</Bazaar13>;

export const shotsA: ShotDef[] = [
  // 001 кедей сушы: иінағашпен су тасиды
  {s: '001', r: () => { const f = F(); const x = 260 + f * 2.2;
    return <><Camera z={[1.0, 1.12]} focus={[700, 640]} focus2={[900, 600]}><WellSide>
      <Yoke x={x + 6} y={Y - 380 - Math.abs(Math.sin(f * 0.16)) * 3} s={1.35} swing={Math.sin(f * 0.16) * 4} />
      <Sarsen x={x} y={Y} s={SC} pose="walk" walkSp={0.14} yaw={60} emo="tired" A={{sh: 20, el: 75, ab: 30, hand: 'grip'}} B={{sh: 6, el: 20}} />
    </WellSide></Camera>
      <NameTag name="СӘРСЕН" role="сушы, үш баланың әкесі" at={30} dur={120} c="#6AB0D0" />
      <KeyWord text="БІР НАН" at={wf('001', 'бір нанға')} dur={70} x={1300} y={180} size={96} stagger={0} /></>; }},
  // 002 құдықтың басында әмиян; ашады, алтын; жан-жағына қарайды
  {s: '002', r: () => { const f = F(); const pick = wf('002', 'Ішінде'); const has = f > pick - 18;
    return <><Camera z={[1.15, 1.25]} focus={[1150, 660]}><WellSide purse={!has}>
      <Sarsen x={1000} y={Y} s={SC} yaw={40} pose={has ? 'stand' : 'crouch'} lookAt={1400}
        head={[[0, 0], [pick + 30, 0], [pick + 40, -30], [pick + 58, -30], [pick + 70, 30], [pick + 90, 30], [pick + 100, 0]]}
        emo={[[0, 'surprised'], [pick, 'shock'], [pick + 30, 'scared']]}
        A={has ? {sh: 34, el: 46, ab: 12, hand: 'grip'} : {sh: [[0, 20], [pick - 30, 75]], el: [[0, 20], [pick - 30, 20]], hand: 'open'}} B={has ? {sh: 32, el: 50, hand: 'pinch'} : undefined}
        item={has ? <PurseIn open={Math.min(1, (f - pick + 10) / 12)} r={170} /> : undefined} />
    </WellSide></Camera>
      <KeyWord text="ЖҮЗ АЛТЫН" at={pick + 4} dur={70} x={600} y={200} /><KeyWord text="ЕШКІМ КӨРГЕН ЖОҚ" at={wf('002', 'Ешкім')} dur={50} x={620} y={200} size={72} /></>; }},
  // 003 иесіне ұсынады — саудагер жұлып алады
  {s: '003', r: () => { const f = F(); const grab = wf('003', 'Ал иесі') + 6; const g = f > grab;
    return <Camera z={[1.15, 1.22]} focus={[960, 640]}><Bazaar13>
      <Sarsen x={760} y={Y} s={SC} yaw={45} lookAt={1180} emo={[[0, 'warm'], [grab, 'surprised']]} A={{sh: [[0, 10], [14, 72], [grab, 72], [grab + 6, 30]], el: [[0, 20], [14, 18], [grab + 6, 40]], hand: 'palmUp'}} B={{sh: [[0, 8], [14, 66]], el: 20, hand: 'palmUp'}}
        item={!g ? <PurseIn r={160} /> : undefined} />
      <Kulmyrza x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo={[[0, 'suspicious'], [grab, 'greedy'], [grab + 30, 'angry']]} A={{sh: [[0, 10], [grab - 6, 80], [grab + 4, 40]], el: [[0, 20], [grab - 6, 8], [grab + 4, 70]], hand: g ? 'grip' : 'open'}}
        item={g ? <PurseIn r={190} /> : undefined} lean={[[0, 0], [grab - 6, 8], [grab + 6, -4]]} />
    </Bazaar13></Camera>; }},
  // 004 ҚҰЛМЫРЗА: «Ұры!» — саусағын шошайтады, жүзіктер
  {s: '004', r: () => <><Camera z={[1.2, 1.28]} focus={[1050, 650]} shake={[2]} shakeAmp={8}><Bazaar13>
    <Sarsen x={760} y={Y} s={SC} yaw={45} lookAt={1180} emo="shock" A={{sh: 20, el: 40, hand: 'open'}} />
    <Kulmyrza x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo="rage" lean={6} A={{sh: [[0, 30], [4, 86]], el: [[0, 40], [4, 4]], ab: 8, hand: 'point'}} B={{sh: 40, el: 90, hand: 'grip'}} itemB={<PurseIn r={190} s={0.45} />} />
  </Bazaar13></Camera><NameTag name="ҚҰЛМЫРЗА" role="қаладан келген бай саудагер" at={10} dur={110} c="#B070C8" align="right" /></>},
  // E01 Сәрсен шошып қалады
  {s: 'E01', r: () => <Camera z={[1.45, 1.5]} focus={[820, 600]}><Bazaar13>
    <Sarsen x={760} y={Y} s={SC} yaw={45} lookAt={1180} emo={[[0, 'neutral'], [3, 'shock']]} lean={[[0, 0], [5, -6]]} head={[[0, 0], [5, -6]]} A={{sh: [[0, 20], [6, 60]], el: [[0, 40], [6, 100]], hand: 'open'}} />
    <Kulmyrza x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo="angry" A={{sh: 86, el: 4, hand: 'point'}} />
  </Bazaar13></Camera>},
  // 005 СӘРСЕН: қолын кеудесіне басады, басын шайқайды
  {s: '005', r: () => <Camera z={[1.25, 1.3]} focus={[900, 640]}><Bazaar13>
    <Sarsen x={760} y={Y} s={SC} yaw={40} lookAt={1180} emo="pleading" head={[[0, 0], [8, -14], [16, 14], [24, -12], [32, 10], [40, 0]]} A={{sh: 40, el: 120, ab: 20, hand: 'chest'}} B={{sh: 30, el: 60, hand: 'open'}} />
    <Kulmyrza x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo="angry" A={{sh: 20, el: 90, hand: 'fist'}} />
  </Bazaar13></Camera>},
  // 006 екі жақ: бай саудагер ↔ жалаң аяқ сушы
  {s: '006', r: () => { const f = F(); return <><Camera z={[1.0, 1.06]} focus={[960, 560]}><Bazaar13>
    <Kulmyrza x={560} y={Y} s={SC * 1.04} yaw={20} lookAt={1360} emo="proud" A={{sh: 30, el: 100, ab: 20, hand: 'relax'}} B={{sh: 30, el: 100}} />
    <Sarsen x={1360} y={Y} s={SC} yaw={-25} lookAt={560} emo="sad" pitch={0.2} A={{sh: 6, el: 10}} />
  </Bazaar13></Camera>
    <KeyWord text="КУӘ ЖОҚ" at={2} dur={45} x={960} y={160} /><KeyWord text="БАЙ" at={wf('006', 'бай саудагер')} dur={70} x={480} y={170} size={84} accent="#E8C040" /><KeyWord text="ЖАЛАҢ АЯҚ" at={wf('006', 'жалаң')} dur={60} x={1440} y={170} size={84} accent="#8AC8E8" /></>; }},
  // 007 Сәрсеннің ірі планы, көзі жасаурайды
  {s: '007', r: () => <><Camera z={[1.5, 1.6]} focus={[960, 560]}><Bazaar13>
    <Sarsen x={960} y={Y} s={SC} yaw={12} emo={[[0, 'sad'], [40, {bi: 0.9, bo: -0.2, knit: 0.5, lid: 0.75, sm: -0.4, tear: 0.8, gy: 0.3}]]} pitch={0.1} A={{sh: 6, el: 12}} />
  </Bazaar13></Camera><KeyWord text="ЕНДІ НЕ ІСТЕЙСІҢ?" at={wf('007', 'Енді')} dur={45} x={960} y={170} size={80} /></>},
  // 008 Аяз би ақ ордасының алдында; Тоқбай жұмыртқа ұстап Дәулетпен таласып келеді
  {s: '008', r: () => { const f = F(); return <><Camera z={[1.0, 1.08]} focus={[960, 600]}><AyazOut t="day">
    <Ayaz2 x={880} y={Y - 40} s={SC * 0.96} yaw={-10} lookAt={1400} emo="calm" A={{sh: 10, el: 30}} B={{sh: 6, el: 30}} />
    <Tokbai2 x={1660 - f * 2.2} y={Y} s={SC} pose="walk" walkSp={0.15} yaw={-55} lookAt={1900} emo="angry" A={{sh: 50, el: 80, hand: 'pinch'}} item={<Egg x={0} y={14} s={0.55} />} />
    <Daulet x={1880 - f * 2.2} y={Y} s={SC} pose="walk" walkSp={0.15} yaw={-50} emo="worried" head={6} />
  </AyazOut></Camera><NameTag name="АЯЗ БИ" role="ханның бас биі" at={14} dur={110} c="#4FA3D9" /></>; }},
  // 009 таң: Аяз сандықты ашып, ескі тонды сипайды, жабады
  {s: '009', r: () => { const f = F(); const op = wf('009', 'сандығында'); return <Camera z={[1.2, 1.3]} focus={[900, 640]}><AyazIn>
    <Chest x={820} y={900} s={1.5} lid={f < op ? 0 : f < 170 ? Math.min(1, (f - op) / 14) : Math.max(0, 1 - (f - 170) / 14)} />
    <Ayaz2 x={1060} y={Y} s={SC} pose="kneel" yaw={-40} lookAt={820} pitch={0.25} emo={[[0, 'calm'], [op + 20, 'moved']]}
      A={{sh: [[0, 20], [op - 10, 70], [op + 20, 60], [op + 40, 66], [op + 60, 60]], el: [[0, 30], [op - 10, 20], [op + 20, 30]], hand: 'open'}} />
  </AyazIn></Camera>; }},
  // 010 Тоқбай Дәулетті жеңінен сүйреп келеді
  {s: '010', r: () => { const f = F(); const x = 1700 - f * 3.4; return <><Camera z={[1.05, 1.1]} focus={[1000, 600]}><AyazOut t="dawn">
    <Tokbai2 x={x} y={Y} s={SC} pose="walk" walkSp={0.2} yaw={-60} emo="angry" A={{sh: 30, el: 60, hand: 'fist'}} B={{sh: -40, el: 10, ab: 10, hand: 'grip'}} />
    <Daulet x={x + 190} y={Y} s={SC} pose="walk" walkSp={0.2} yaw={-50} lean={-8} emo="worried" A={{sh: 70, el: 10, hand: 'relax'}} />
  </AyazOut></Camera><NameTag name="ТОҚБАЙ БАЙ" role="бір кездегі ашкөз бай" at={wf('010', 'Тоқбай')} dur={100} c="#D0742E" align="right" /></>; }},
  // E02 ашулы пысқыру
  {s: 'E02', r: () => <Camera z={[1.4, 1.42]} focus={[1050, 580]}><AyazOut t="dawn">
    <Tokbai2 x={1050} y={Y} s={SC} yaw={-30} emo="rage" head={[[0, 0], [6, 8], [14, 0]]} A={{sh: 20, el: 110, ab: 30, hand: 'fist'}} B={{sh: 20, el: 110, hand: 'fist'}} />
  </AyazOut></Camera>},
  // 011 ТОҚБАЙ: «Тақсыр би! Мына жігіт маған қарыз!»
  {s: '011', r: () => <Camera z={[1.12, 1.18]} focus={[1000, 600]}><AyazOut t="dawn">
    <Ayaz2 x={640} y={Y} s={SC} yaw={40} lookAt={1100} emo="calm" A={{sh: 10, el: 40}} B={{sh: 8, el: 40}} />
    <Tokbai2 x={1100} y={Y} s={SC} yaw={-35} lookAt={640} emo="angry" A={{sh: [[0, 30], [10, 70], [30, 40], [50, 80], [70, 30]], el: [[0, 50], [10, 20], [50, 30]], ab: 20, hand: 'point'}} />
    <Daulet x={1440} y={Y} s={SC} yaw={-30} lookAt={640} emo="worried" />
  </AyazOut></Camera>},
  // 012 Дәулет: жүдеу, бөрігін қолында ұстап тұр
  {s: '012', r: () => <><Camera z={[1.25, 1.3]} focus={[1250, 640]}><AyazOut t="dawn">
    <Tokbai2 x={1000} y={Y} s={SC} yaw={-30} lookAt={640} emo="stern" />
    <DauletBare x={1340} y={Y} s={SC} yaw={-30} lookAt={640} emo="embarrassed" pitch={0.15} A={{sh: 30, el: 70, ab: 10, hand: 'grip'}} item={<BorikInHand />} />
  </AyazOut></Camera><NameTag name="ДӘУЛЕТ" role="жас жолаушы" at={wf('012', 'Аты')} dur={100} c="#7AC87A" /><KeyWord text="ЖҮДЕУ КИІМДІ" at={wf('012', 'жүдеу')} dur={45} x={700} y={190} size={72} /></>},
  // 013 ДӘУЛЕТ: он жұмыртқа — он саусақ
  {s: '013', r: () => { const ten = wf('013', 'он қайнаған'); return <><Camera z={[1.15, 1.2]} focus={[1000, 640]}><AyazOut t="dawn">
    <Ayaz2 x={640} y={Y} s={SC} yaw={40} lookAt={1300} emo="think" A={{sh: 50, el: 130, hand: 'relax'}} />
    <DauletBare x={1300} y={Y} s={SC} yaw={-35} lookAt={640} emo={[[0, 'embarrassed'], [ten + 40, 'sad']]} A={{sh: [[0, 10], [ten - 5, 10], [ten + 5, 70], [ten + 60, 70], [ten + 70, 12]], el: [[0, 20], [ten + 5, 60], [ten + 70, 30]], ab: 20, hand: 'open'}} B={{sh: [[0, 10], [ten + 5, 68], [ten + 60, 68], [ten + 70, 20]], el: [[0, 50], [ten + 5, 60]], ab: 18, hand: 'open'}} itemB={<BorikInHand />} />
  </AyazOut></Camera><KeyWord text="ОН ЖҰМЫРТҚА" at={ten} dur={70} x={760} y={190} size={84} /></>; }},
  // 014 ТОҚБАЙ: жұмыртқа → балапан → тауықтар (ой-бұлт)
  {s: '014', r: () => { const f = F(); const a = wf('014', 'Он жұмыртқадан'), b = wf('014', 'Он тауық'), c = wf('014', 'Бес жылда'); const n = f < b ? 0 : Math.min(30, Math.floor((f - b) / 5));
    return <><Camera z={[1.1, 1.18]} focus={[1050, 560]}><AyazOut t="dawn">
      <Tokbai2 x={1000} y={Y} s={SC} yaw={-20} lookAt={1500} emo={[[0, 'greedy'], [c, 'joy']]} A={{sh: [[0, 60], [a, 90], [b, 60], [c, 120]], el: [[0, 70], [a, 60], [c, 40]], ab: 20, hand: f < c ? 'point' : 'open'}} B={{sh: 40, el: 90, hand: 'open'}} />
      <DauletBare x={1600} y={Y} s={SC} yaw={-35} lookAt={1000} emo={[[0, 'worried'], [c, 'shock']]} itemB={<BorikInHand />} />
    </AyazOut></Camera>
      <Thought x={560} y={330} w={720} h={420} k={Math.min(1, f / 14)} from={[960, 420]}>
        {f < a ? [0, 1, 2, 3, 4].map((i) => <Egg key={i} x={-160 + i * 80} y={30} s={1.2} />) : f < b ? [0, 1, 2, 3, 4].map((i) => <Chick key={i} x={-170 + i * 85} y={50} s={1.3} ph={i} />)
          : Array.from({length: Math.max(5, n)}).map((_, i) => <Hen key={i} x={-300 + (i % 8) * 85 + (Math.floor(i / 8) % 2) * 40} y={-110 + Math.floor(i / 8) * 70} s={0.75} ph={i} c={['#C8743A', '#E8E0D0', '#8A4A2A'][i % 3]} />)}
      </Thought>
      <KeyWord text="МЫҢ ТАУЫҚ!" at={c + 6} dur={80} x={1440} y={170} size={100} accent="#F26B3A" /></>; }},
  // E25 Тоқбай қарқылдап күледі
  {s: 'E25', r: () => <Camera z={[1.35, 1.4]} focus={[1000, 600]}><AyazOut t="dawn">
    <Tokbai2 x={1000} y={Y} s={SC} yaw={-20} emo="laugh" pitch={[[0, 0], [10, -0.25]]} lean={[[0, 0], [10, -6], [40, 4], [70, -4]]} A={{sh: 20, el: 110, ab: 30, hand: 'open'}} B={{sh: 20, el: 110, hand: 'open'}} />
  </AyazOut></Camera>},
  // 015 Дәулеттің өңі қашады
  {s: '015', r: () => <><Camera z={[1.55, 1.62]} focus={[1000, 560]}><AyazOut t="dawn">
    <DauletBare x={1000} y={Y} s={SC} yaw={-12} emo={[[0, 'worried'], [20, {pale: 1, bi: 0.8, lid: 1.25, jaw: 0.3, gy: 0.1, sweat: 0.4}]]} itemB={<BorikInHand />} />
  </AyazOut></Camera><KeyWord text="БҮКІЛ АУЫЛДЫҢ БАЙЛЫҒЫ" at={wf('015', 'бүкіл')} dur={60} x={960} y={170} size={74} /></>},
  // E03 Дәулет: «Мың... тауық?»
  {s: 'E03', r: () => <Camera z={[1.5, 1.55]} focus={[1000, 560]}><AyazOut t="dawn">
    <DauletBare x={1000} y={Y} s={SC} yaw={-15} emo={{pale: 0.8, bi: 0.8, lid: 1.2, sweat: 0.5, gy: 0.2}} head={[[0, 0], [30, -6]]} A={{sh: 30, el: 120, hand: 'chest'}} itemB={<BorikInHand />} />
  </AyazOut></Camera>},
  // 016 АЯЗ: «Ертең түсте келіңдер» — басын изейді
  {s: '016', r: () => <Camera z={[1.15, 1.2]} focus={[960, 640]}><AyazOut t="dawn">
    <Ayaz2 x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo="calm" pitch={[[0, 0], [8, 0.2], [16, 0], [60, 0], [68, 0.15], [76, 0]]} />
    <Tokbai2 x={1250} y={Y} s={SC} yaw={-35} lookAt={700} emo="suspicious" />
    <DauletBare x={1580} y={Y} s={SC} yaw={-35} lookAt={700} emo="worried" itemB={<BorikInHand />} />
  </AyazOut></Camera>},
  // 017 келесі күні: орда іші, екеуі күтеді; Тоқбай тізесін тықылдатады; уақыт жылжиды
  {s: '017', r: () => { const f = F(); const tap = Math.max(0, Math.sin(f * 0.6)) * 14; return <><Camera z={[1.1, 1.14]} focus={[960, 640]}><AyazIn>
    <Tokbai2 x={760} y={Y - 30} s={SC} pose="sitX" yaw={40} emo={[[0, 'neutral'], [100, 'suspicious'], [200, 'angry']]} A={{sh: 40 + tap * 0.4, el: 80 - tap, hand: 'point'}} B={{sh: 45, el: 50, hand: 'relax'}} head={[[0, 0], [120, -20], [160, 20], [220, 0]]} />
    <DauletBare x={1180} y={Y - 30} s={SC} pose="sitX" yaw={-40} emo="worried" pitch={0.2} A={{sh: 45, el: 50, hand: 'relax'}} B={{sh: 45, el: 55, hand: 'grip'}} itemB={<BorikInHand />} />
    <rect width={1920} height={1080} fill="#FFD080" opacity={0.05 + (f / 280) * 0.12} />
  </AyazIn></Camera>
    <KeyWord text="БІР САҒАТ" at={wf('017', 'Бір сағат')} dur={40} x={480} y={180} size={80} /><KeyWord text="ЕКІ САҒАТ" at={wf('017', 'екі сағат')} dur={50} x={1440} y={180} size={80} accent="#F26B3A" /></>; }},
  // 018 Аяз ордасының алдында қазан асып, бидай қайнатып отыр
  {s: '018', r: () => { const f = F(); return <Camera z={[1.15, 1.25]} focus={[960, 640]}><AyazOut t="noon">
    <Hearth x={1000} y={Y - 20} s={1.1} />
    <Ayaz2 x={760} y={Y} s={SC} pose="crouch" yaw={50} lookAt={1000} emo="calm" pitch={0.15} A={{sh: 70 + Math.sin(f * 0.12) * 12, el: 40 + Math.cos(f * 0.12) * 14, hand: 'grip'}} item={<Ladle len={170} />} />
  </AyazOut></Camera>; }},
  // 019 ТОҚБАЙ ентігіп жетеді
  {s: '019', r: () => { const f = F(); const x = Math.max(1350, 1950 - f * 9); return <Camera z={[1.05, 1.1]} focus={[1050, 620]}><AyazOut t="noon">
    <Hearth x={1000} y={Y - 20} s={1.1} />
    <Ayaz2 x={760} y={Y} s={SC} pose="crouch" yaw={50} lookAt={x} emo="calm" A={{sh: 70, el: 40, hand: 'grip'}} item={<Ladle len={170} />} />
    <Tokbai2 x={x} y={Y} s={SC} pose={x > 1360 ? 'run' : 'stand'} yaw={-40} lookAt={760} emo="angry" lean={x > 1360 ? 0 : 10} A={x > 1360 ? undefined : {sh: [[0, 60], [80, 90]], el: [[0, 40]], ab: 30, hand: 'open'}} />
    <DauletBare x={x + 260} y={Y} s={SC} pose={x > 1360 ? 'walk' : 'stand'} yaw={-40} lookAt={760} emo="worried" itemB={<BorikInHand />} />
  </AyazOut></Camera>; }},
  // 020 АЯЗ сабырлы, ожауды көрсетеді
  {s: '020', r: () => <Camera z={[1.2, 1.25]} focus={[950, 640]}><AyazOut t="noon">
    <Hearth x={1000} y={Y - 20} s={1.1} />
    <Ayaz2 x={760} y={Y} s={SC} yaw={30} lookAt={1360} emo="warm" A={{sh: [[0, 40], [wf('020', 'Бидай'), 80]], el: [[0, 60], [wf('020', 'Бидай'), 30]], hand: 'grip'}} item={<Ladle len={170} />} />
    <Tokbai2 x={1360} y={Y} s={SC} yaw={-40} lookAt={760} emo="suspicious" />
  </AyazOut></Camera>},
  // 021 ТОҚБАЙ қазанға үңіледі, қолын жаяды
  {s: '021', r: () => { const o = wf('021', 'Ойбай'); return <Camera z={[1.15, 1.2]} focus={[1000, 640]}><AyazOut t="noon">
    <Hearth x={1000} y={Y - 20} s={1.1} />
    <Ayaz2 x={700} y={Y} s={SC} yaw={30} lookAt={1250} emo="calm" A={{sh: 20, el: 60, hand: 'grip'}} item={<Ladle len={170} />} />
    <Tokbai2 x={1250} y={Y} s={SC} yaw={-40} lookAt={1000} lean={[[0, 18], [o, 0]]} pitch={[[0, 0.35], [o, 0]]} emo={[[0, 'surprised'], [o, 'shock']]} A={{sh: [[0, 20], [o, 70]], el: [[0, 40], [o, 30]], ab: [[0, 10], [o, 50]], hand: 'open'}} B={{sh: [[0, 20], [o, 66]], el: [[0, 40], [o, 30]], ab: [[0, 10], [o, 50]], hand: 'open'}} />
  </AyazOut></Camera>; }},
  // 022 АЯЗ ірі план, жымиады
  {s: '022', r: () => { const b = wf('022', 'балапан'); return <><Camera z={[1.5, 1.58]} focus={[800, 560]}><AyazOut t="noon">
    <Ayaz2 x={760} y={Y} s={SC} yaw={25} lookAt={1300} emo={[[0, 'calm'], [b, 'sly']]} head={[[0, 0], [b - 10, 6]]} A={{sh: 20, el: 60, hand: 'grip'}} item={<Ladle len={170} />} />
  </AyazOut></Camera><KeyWord text="БАЛАПАН?" at={b} dur={60} x={1380} y={220} size={100} /></>; }},
  // E04 Аяз жымиып күледі
  {s: 'E04', r: () => <Camera z={[1.5, 1.53]} focus={[800, 560]}><AyazOut t="noon">
    <Ayaz2 x={760} y={Y} s={SC} yaw={25} lookAt={1300} emo={{sm: 0.8, lid: 0.65, squint: 0.3}} pitch={[[0, 0], [8, -0.05], [20, 0]]} A={{sh: 20, el: 60, hand: 'grip'}} item={<Ladle len={170} />} />
  </AyazOut></Camera>},
  // E05 Тоқбай абдырайды
  {s: 'E05', r: () => <Camera z={[1.45, 1.5]} focus={[1250, 560]}><AyazOut t="noon">
    <Tokbai2 x={1250} y={Y} s={SC} yaw={-30} emo={{bi: 0.9, bo: 0.6, jaw: 0.7, lid: 1.3, blush: 0.5, sweat: 0.4}} head={[[0, 0], [10, -8], [20, 8], [30, -4]]} A={{sh: [[0, 30], [20, 50], [40, 30]], el: 60, hand: 'open'}} />
  </AyazOut></Camera>},
  // E06 Дәулет аузын басып күледі
  {s: 'E06', r: () => <Camera z={[1.45, 1.5]} focus={[1500, 560]}><AyazOut t="noon">
    <DauletBare x={1560} y={Y} s={SC} yaw={-20} emo={{sm: 1, squint: 0.7, lid: 0.5, blush: 0.4}} pitch={0.15} lean={[[0, 0], [8, 6], [16, 2], [24, 6]]} A={{sh: 52, el: 150, ab: 10, hand: 'open'}} itemB={<BorikInHand />} />
  </AyazOut></Camera>},
  // 023 Тоқбайдың аузы ашылып қалды; Дәулет күлкісін тежейді; 1-сабақ
  {s: '023', r: () => <Camera z={[1.08, 1.12]} focus={[1050, 620]}><AyazOut t="noon">
    <Hearth x={1000} y={Y - 20} s={1.1} />
    <Ayaz2 x={700} y={Y} s={SC} yaw={30} lookAt={1250} emo="warm" A={{sh: 20, el: 60, hand: 'grip'}} item={<Ladle len={170} />} />
    <Tokbai2 x={1250} y={Y} s={SC} yaw={-40} lookAt={700} emo={{bi: 0.8, bo: 0.5, jaw: 0.8, lid: 1.3, blush: 0.6}} A={{sh: 40, el: 40, ab: 40, hand: 'open'}} B={{sh: 40, el: 40, ab: 40, hand: 'open'}} blink={0.3} />
    <DauletBare x={1600} y={Y} s={SC} yaw={-30} emo={{sm: 1, squint: 0.6, blush: 0.3}} A={{sh: 52, el: 150, ab: 10, hand: 'open'}} itemB={<BorikInHand />} />
  </AyazOut></Camera>},
  // 024 АЯЗ үкім: он + бес саусақ
  {s: '024', r: () => { const a = wf('024', 'он жұмыртқаның'), b = wf('024', 'тағы бес'); return <><Camera z={[1.15, 1.2]} focus={[960, 600]}><AyazOut t="noon">
    <Ayaz2 x={900} y={Y - 40} s={SC * 0.98} yaw={0} lookAt={1300} emo="stern" A={{sh: [[0, 10], [a, 70], [b - 20, 70], [b, 76]], el: [[0, 30], [a, 50]], ab: 20, hand: 'open'}} B={{sh: [[0, 10], [a, 68], [b - 5, 20]], el: [[0, 30], [a, 50]], ab: 20, hand: 'open'}} />
    <Tokbai2 x={1420} y={Y} s={SC} yaw={-35} lookAt={900} emo="ashamed" />
    <DauletBare x={420} y={Y} s={SC} yaw={35} lookAt={900} emo={[[0, 'worried'], [b + 30, 'joy']]} itemB={<BorikInHand />} />
  </AyazOut></Camera><KeyWord text="10 + 5" at={b} dur={70} x={960} y={150} size={110} /><KeyWord text="ӘДІЛ ЕСЕП" at={wf('024', 'Әділ')} dur={45} x={960} y={150} size={90} /></>; }},
  // 025 Дәулет мыс тиындарды санап салады; Тоқбай күбірлеп кетеді
  {s: '025', r: () => { const f = F(); const go = wf('025', 'Тоқбай ақшаны'); return <Camera z={[1.4, 1.3]} focus={[1050, 620]}><AyazOut t="noon">
    <DauletBare x={850} y={Y} s={SC} yaw={40} lookAt={1250} emo="warm" pitch={0.2} A={{sh: 62, el: 50, hand: 'pinch'}} B={{sh: 50, el: 80, hand: 'palmUp'}} itemB={<Coin x={0} y={0} c="copper" />} />
    <Tokbai2 x={f < go + 30 ? 1250 : 1250 + (f - go - 30) * 5} y={Y} s={SC} pose={f < go + 30 ? 'stand' : 'walk'} yaw={f < go + 30 ? -40 : 60} emo={[[0, 'greedy'], [go, 'angry']]} A={f < go + 30 ? {sh: 60, el: 40, hand: 'palmUp'} : undefined} />
    {f < go && Array.from({length: 6}).map((_, i) => <FlyCoin key={i} from={[1010, 660]} to={[1130, 690]} t={(f - i * 18) / 14} c="copper" />)}
  </AyazOut></Camera>; }},
  // E07 Тоқбай күбірлеп кетіп барады
  {s: 'E07', r: () => { const f = F(); return <Camera z={[1.2, 1.25]} focus={[1200, 600]}><AyazOut t="noon">
    <Tokbai2 x={1000 + f * 3} y={Y} s={SC} pose="walk" walkSp={0.12} yaw={60} lookAt={600} emo="angry" head={[[0, -40], [40, -20], [80, -50]]} A={{sh: 30, el: 90, hand: 'fist'}} />
  </AyazOut></Camera>; }},
  // 026 Тоқбай алыстап барады; 2-сабақ
  {s: '026', r: () => { const f = F(); return <Camera z={[1.0, 1.03]} focus={[960, 560]}><AyazOut t="noon">
    <Tokbai2 x={1250 + f * 1.4} y={820 - f * 0.25} s={SC * 0.6} pose="walk" walkSp={0.12} yaw={70} emo="angry" />
    <Ayaz2 x={600} y={Y} s={SC} yaw={30} lookAt={1600} emo="calm" A={{sh: 20, el: 60, hand: 'grip'}} item={<Ladle len={170} />} />
    <DauletBare x={360} y={Y} s={SC} yaw={30} lookAt={1600} emo="smile" itemB={<BorikInHand />} />
  </AyazOut></Camera>; }},
];
void Purse; void Chest; void Well13;
