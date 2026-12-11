// 2. Жоғалған әмиян + 3. Түнгі сыйлық (027–050)
import React from 'react';
import {ShotDef} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {NameTag, KeyWord} from '../lib/p2/overlay';
import {Bazaar13, Well13} from '../lib/p2/scenery13';
import {F, wf} from './h';
import {AyazOut, AyazIn, SarsenHut} from './sets';
import {Purse, Coin, CoinPile, Thought, Bundle, Chest, Stand, Lamp, Bucket} from './props';
import {Ayaz2, Kulmyrza, KulmyrzaNP, Sarsen, Zharshy, Qyzmetshi, Kid, Wife, PurseIn, Y, SC} from './common';

const WellSide: React.FC<{children?: React.ReactNode; purse?: boolean; bucket?: number}> = ({children, purse, bucket = 0}) => <Bazaar13><Well13 x={1240} y={960} s={1.25} purse={purse} bucket={bucket} />{children}</Bazaar13>;
// түнгі есік алды
const Night: React.FC<{children?: React.ReactNode; door?: number}> = ({children, door = 0}) => <AyazOut t="night" doorOpen={door} id="nt">{children}</AyazOut>;
const NightIn: React.FC<{children?: React.ReactNode}> = ({children}) => <AyazIn night id="ni"><Lamp x={1600} y={1040} s={0.9} />{children}</AyazIn>;

export const shotsB: ShotDef[] = [
  // 027 базар: Құлмырза келеді — 5 жүзік, белінде әмиян
  {s: '027', r: () => { const f = F(); const x = Math.max(1000, 1900 - f * 4); return <><Camera z={[1.0, 1.12]} focus={[960, 600]} focus2={[1040, 640]}><Bazaar13>
    <Kulmyrza x={x} y={Y} s={SC} pose={x > 1000 ? 'walk' : 'stand'} walkSp={0.13} yaw={-40} lookAt={400} emo="proud" A={x > 1000 ? undefined : {sh: 34, el: 100, ab: 18, hand: 'open'}} B={{sh: 20, el: 90}} />
  </Bazaar13></Camera>
    <KeyWord text="БЕС ЖҮЗІК" at={wf('027', 'бес жүзік')} dur={60} x={560} y={180} accent="#F2C440" /><KeyWord text="АЛТЫНҒА ТОЛЫ ӘМИЯН" at={wf('027', 'белінде')} dur={70} x={600} y={180} size={76} accent="#C08A4A" /></>; }},
  // 028 Құлмырза белін сипайды — әмиян жоқ; айғайлайды
  {s: '028', r: () => { const j = wf('028', 'Әмиян жоқ'); return <><Camera z={[1.15, 1.25]} focus={[1000, 640]} shake={[j]} shakeAmp={10}><Bazaar13>
    <KulmyrzaNP x={1000} y={Y} s={SC} yaw={-20} lookAt={600} pitch={[[0, 0], [10, 0.35], [j, 0]]} emo={[[0, 'neutral'], [12, 'surprised'], [j, 'shock']]} head={[[0, 0], [20, -20], [40, 20], [60, 0]]}
      A={{sh: [[0, 10], [10, -10], [j, 30]], el: [[0, 20], [10, 70], [j, 120]], ab: [[0, 10], [j, 30]], hand: 'open'}} B={{sh: [[0, 10], [10, -12], [j, 30]], el: [[0, 20], [10, 70], [j, 120]], hand: 'open'}} />
  </Bazaar13></Camera><KeyWord text="ӘМИЯН ЖОҚ!" at={j} dur={60} x={1420} y={200} size={100} accent="#F26B3A" /></>; }},
  // E08 «Ойбай-ау! Әмияным қайда?!»
  {s: 'E08', r: () => <Camera z={[1.45, 1.5]} focus={[1000, 600]}><Bazaar13>
    <KulmyrzaNP x={1000} y={Y} s={SC} yaw={-10} emo="scared" head={[[0, 0], [10, -25], [26, 25], [44, 0]]} A={{sh: 20, el: 130, ab: 40, hand: 'open'}} B={{sh: 20, el: 130, ab: 40, hand: 'open'}} />
  </Bazaar13></Camera>},
  // 029 ҚҰЛМЫРЗА жаршыға қолын сермейді
  {s: '029', r: () => <><Camera z={[1.12, 1.18]} focus={[960, 640]}><Bazaar13>
    <Stand x={1420} y={Y + 5} w={240} h={130} />
    <Zharshy x={1420} y={Y - 125} s={SC} yaw={-30} lookAt={800} emo="think" />
    <KulmyrzaNP x={800} y={Y} s={SC} yaw={35} lookAt={1420} emo="angry" A={{sh: [[0, 30], [8, 100], [20, 70], [32, 100], [44, 70]], el: [[0, 60], [8, 10]], ab: 20, hand: 'point'}} />
  </Bazaar13></Camera><KeyWord text="ОН АЛТЫН СЫЙЛЫҚ" at={wf('029', 'он алтын')} dur={60} x={760} y={170} size={80} accent="#F2C440" /></>},
  // 030 ЖАРШЫ сөреге шығып, қолын аузына қойып жар салады
  {s: '030', r: () => <><Camera z={[1.2, 1.26]} focus={[1300, 560]}><Bazaar13>
    <Stand x={1420} y={Y + 5} w={240} h={130} />
    <Zharshy x={1420} y={Y - 125} s={SC} yaw={-15} pitch={-0.15} emo={{jaw: 0.5, bi: 0.4, lid: 1.1}} A={{sh: 70, el: 150, ab: 10, hand: 'open'}} B={{sh: [[0, 20], [20, 120]], el: 30, ab: 30, hand: 'open'}} />
  </Bazaar13></Camera><NameTag name="ЖАРШЫ" role="хабаршы" at={8} dur={100} c="#D84A2E" /></>},
  // 031 базардың шеті, құдық: Сәрсен арқанмен шелек тартады
  {s: '031', r: () => { const f = F(); return <><Camera z={[1.1, 1.18]} focus={[1150, 640]}><WellSide purse bucket={0.4 + Math.min(0.55, f / 300)}>
    <Sarsen x={1000} y={Y} s={SC} yaw={50} lookAt={1240} emo="tired" A={{sh: 80 + Math.sin(f * 0.15) * 18, el: 40 + Math.cos(f * 0.15) * 20, hand: 'grip'}} B={{sh: 70 - Math.sin(f * 0.15) * 18, el: 40, hand: 'grip'}} lean={6} />
    <Bucket x={880} y={Y} s={1.2} />
  </WellSide></Camera><NameTag name="СӘРСЕН" role="сушы" at={wf('031', 'Сәрсен')} dur={80} c="#6AB0D0" /></>; }},
  // 032 шелек көтеріледі — ернеуде әмиян; ашады, алтын жарқырайды
  {s: '032', r: () => { const f = F(); const op = wf('032', 'Ашып'); const take = op - 10;
    return <Camera z={[1.25, 1.4]} focus={[1150, 620]}><WellSide purse={f < take} bucket={1}>
      <Sarsen x={1020} y={Y} s={SC} yaw={45} lookAt={1330} pitch={[[0, 0.1], [op, 0.3]]} emo={[[0, 'tired'], [20, 'surprised'], [op + 10, 'shock']]}
        A={f < take ? {sh: [[0, 30], [take - 20, 70]], el: [[0, 30], [take - 20, 15]], hand: 'open'} : {sh: 34, el: 46, ab: 12, hand: 'grip'}} B={f > take ? {sh: 32, el: 50, hand: 'pinch'} : undefined}
        item={f > take ? <PurseIn open={Math.min(1, (f - op) / 10)} r={170} /> : undefined} />
      {f > op + 10 && <g opacity={0.6 + Math.sin(f * 0.4) * 0.4}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1130 + i * 8} 690 l ${Math.cos(i * 1.6) * 40} ${Math.sin(i * 1.6) * 40}`} stroke="#FFF0A0" strokeWidth={3} />)}</g>}
    </WellSide></Camera>; }},
  // E09 «Ой! Алтын...»
  {s: 'E09', r: () => <Camera z={[1.5, 1.55]} focus={[1060, 580]}><WellSide bucket={1}>
    <Sarsen x={1020} y={Y} s={SC} yaw={30} pitch={0.25} emo={{bi: 0.9, bo: 0.8, lid: 1.3, jaw: 0.5}} A={{sh: 34, el: 46, hand: 'grip'}} item={<PurseIn open={1} r={170} />} />
  </WellSide></Camera>},
  // 033 ой-сурет: жамаулы үй, үш бала бос табақ алдында
  {s: '033', r: () => { const f = F(); return <><Camera z={[1.45, 1.52]} focus={[1050, 780]}><SarsenHut>
    <Wife x={1380} y={1000} s={1.05} yaw={-30} lookAt={900} emo="sad" A={{sh: 30, el: 100, hand: 'chest'}} />
    <Kid n={1} x={760} y={1000} s={1.5} pose="sitX" yaw={10} emo="sad" />
    <Kid n={2} x={980} y={1000} s={1.5} pose="sitX" yaw={-5} emo="sad" pitch={0.2} />
    <Kid n={3} x={1180} y={1000} s={1.5} pose="sitX" yaw={-20} lookAt={1380} emo="pleading" />
    <g transform="translate(950,1010)"><ellipse cx={0} cy={0} rx={110} ry={26} fill="#8A6A44" stroke="#3A2810" strokeWidth={3} /><ellipse cx={0} cy={-4} rx={86} ry={16} fill="#6A5034" /></g>
    <rect width={1920} height={1080} fill="#F8E8C8" opacity={0.25} />
  </SarsenHut></Camera>
    <rect width={1920} height={1080} fill="none" stroke="#FFFDF6" strokeWidth={40} opacity={Math.min(0.9, f / 15)} />
    <KeyWord text="ҮШ БАЛА АШ" at={wf('033', 'үш баласы')} dur={60} x={960} y={160} /></>; }},
  // E10 Сәрсен ауыр күрсінеді
  {s: 'E10', r: () => <Camera z={[1.5, 1.55]} focus={[1060, 580]}><WellSide bucket={1}>
    <Sarsen x={1020} y={Y} s={SC} yaw={30} pitch={[[0, 0], [20, 0.35]]} lean={[[0, 0], [20, 6]]} emo="sad" A={{sh: 40, el: 70, hand: 'grip'}} item={<PurseIn open={0.4} r={170} />} />
  </WellSide></Camera>},
  // 034 Сәрсен әмиянды ұстап тұр, кадр тоқтайды — «Пікірге жаз»
  {s: '034', r: () => { const f = F(); const st = wf('034', 'Сен'); const ff = Math.min(f, st); return <g>
    <Camera z={[1.3, 1.3]} focus={[1060, 620]}><WellSide bucket={1}>
      <Sarsen x={1020} y={Y} s={SC} yaw={30} pitch={0.2} emo="think" A={{sh: 46, el: 70, hand: 'grip'}} item={<PurseIn open={0.4} r={170} />} phase={ff - f} />
    </WellSide></Camera>
    {f > st && <rect width={1920} height={1080} fill="#10141E" opacity={Math.min(0.35, (f - st) / 30)} />}
    <KeyWord text="ТОҚТА." at={1} dur={st - 2} x={960} y={200} size={110} /></g>; }},
  // 035 Сәрсен әмиянды қойнына салып, базар арқылы жүгіреді
  {s: '035', r: () => { const f = F(); const run = wf('035', 'тура'); return <Camera z={[1.05, 1.1]} focus={[960, 620]}><Bazaar13>
    {f < run ? <Sarsen x={500} y={Y} s={SC} yaw={40} emo="determined" A={{sh: [[0, 46], [20, 40]], el: [[0, 70], [20, 125]], ab: 20, hand: 'chest'}} item={f < 20 ? <PurseIn r={170} /> : undefined} />
      : <Sarsen x={500 + (f - run) * 12} y={Y} s={SC} pose="run" yaw={65} emo="determined" />}
  </Bazaar13></Camera>; }},
  // 036 СӘРСЕН ұсынады
  {s: '036', r: () => <Camera z={[1.15, 1.2]} focus={[960, 640]}><Bazaar13>
    <Sarsen x={760} y={Y} s={SC} yaw={45} lookAt={1200} emo="warm" lean={4} A={{sh: [[0, 20], [12, 74]], el: [[0, 70], [12, 18]], hand: 'palmUp'}} B={{sh: [[0, 10], [14, 66]], el: 20, hand: 'palmUp'}} item={<PurseIn r={160} />} />
    <KulmyrzaNP x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo={[[0, 'angry'], [20, 'surprised'], [70, 'greedy']]} />
  </Bazaar13></Camera>},
  // 037 3-сабақ (Сәрсен бос қолымен, адал)
  {s: '037', r: () => <Camera z={[1.25, 1.3]} focus={[880, 600]}><Bazaar13>
    <Sarsen x={760} y={Y} s={SC} yaw={40} lookAt={1200} emo="smile" A={{sh: 6, el: 14}} />
    <KulmyrzaNP x={1200} y={Y} s={SC} yaw={-40} lookAt={760} emo="greedy" A={{sh: 40, el: 80, hand: 'grip'}} item={<PurseIn r={190} />} />
  </Bazaar13></Camera>},
  // 038 Құлмырза алтынды алақанына санайды; көзі қысылады
  {s: '038', r: () => { const f = F(); const sq = wf('038', 'Бірақ'); return <><Camera z={[1.3, 1.38]} focus={[1100, 600]}><Bazaar13>
    <Sarsen x={700} y={Y} s={SC} yaw={40} lookAt={1150} emo="warm" />
    <KulmyrzaNP x={1150} y={Y} s={SC} yaw={-20} lookAt={1000} pitch={[[0, 0.3], [sq, 0.05]]} emo={[[0, 'greedy'], [sq, 'sly']]} A={{sh: 46, el: 70, hand: 'palmUp'}} B={{sh: 40, el: 80, hand: 'pinch'}}
      item={<g><CoinPile x={0} y={14} n={Math.min(12, Math.floor(f / 8))} s={0.5} spread={0.4} /></g>} itemB={<PurseIn r={190} s={0.5} open={0.7} />} />
  </Bazaar13></Camera><KeyWord text="ЖҮЗ АЛТЫН — ОРНЫНДА" at={wf('038', 'Жүз алтын')} dur={60} x={600} y={180} size={76} /><KeyWord text="ҚОЛЫ ҚИМАДЫ" at={wf('038', 'қолы қимады')} dur={50} x={600} y={180} size={84} accent="#F26B3A" /></>; }},
  // E11 сараң күлкі
  {s: 'E11', r: () => <Camera z={[1.5, 1.55]} focus={[1150, 560]}><Bazaar13>
    <KulmyrzaNP x={1150} y={Y} s={SC} yaw={-15} emo={{sm: 0.7, sneer: 0.5, lid: 0.6, squint: 0.5, asym: 0.5, gx: -0.4}} pitch={[[0, 0], [10, -0.1], [20, 0.05], [30, -0.1]]} A={{sh: 46, el: 90, hand: 'grip'}} item={<PurseIn r={190} />} />
  </Bazaar13></Camera>},
  // E26 «Һм-м-м...» — ойланады (сыйлықты қимай)
  {s: 'E26', r: () => <Camera z={[1.5, 1.52]} focus={[1150, 560]}><Bazaar13>
    <KulmyrzaNP x={1150} y={Y} s={SC} yaw={-25} emo="think" A={{sh: 50, el: 140, hand: 'pinch'}} />
  </Bazaar13></Camera>},
  // 039 Құлмырза Сәрсенді жағасынан ұстайды
  {s: '039', r: () => { const g = wf('039', 'Жүзі қайда'); return <Camera z={[1.2, 1.26]} focus={[960, 620]} shake={[2]} shakeAmp={8}><Bazaar13>
    <Sarsen x={820} y={Y} s={SC} yaw={40} lookAt={1100} emo={[[0, 'surprised'], [g, 'scared']]} lean={[[0, 0], [g, -6]]} A={{sh: 30, el: 60, hand: 'open'}} />
    <KulmyrzaNP x={1100} y={Y} s={SC} yaw={-40} lookAt={820} emo="rage" lean={[[0, 0], [g, 8]]} A={{sh: [[0, 30], [g, 86]], el: [[0, 50], [g, 20]], hand: 'grip'}} B={{sh: 40, el: 90, hand: 'grip'}} itemB={<PurseIn r={190} s={0.45} />} />
  </Bazaar13></Camera>; }},
  // 040 СӘРСЕН қолын жаяды
  {s: '040', r: () => <Camera z={[1.25, 1.3]} focus={[880, 620]}><Bazaar13>
    <Sarsen x={820} y={Y} s={SC} yaw={40} lookAt={1100} emo="pleading" A={{sh: [[0, 30], [10, 55]], el: 30, ab: [[0, 10], [10, 50]], hand: 'palmUp'}} B={{sh: [[0, 30], [10, 52]], el: 30, ab: [[0, 10], [10, 50]], hand: 'palmUp'}} head={[[0, 0], [30, -8], [60, 8], [90, 0]]} />
    <KulmyrzaNP x={1100} y={Y} s={SC} yaw={-40} lookAt={820} emo="angry" A={{sh: 40, el: 80, hand: 'fist'}} />
  </Bazaar13></Camera>},
  // 041 «Жүр, бас биге барамыз!» — сүйреп кетеді
  {s: '041', r: () => { const f = F(); const x = 1100 + Math.max(0, f - 40) * 6; return <Camera z={[1.1, 1.15]} focus={[1100, 620]}><Bazaar13>
    <KulmyrzaNP x={x} y={Y} s={SC} pose={f > 40 ? 'walk' : 'stand'} yaw={f > 40 ? 60 : -40} lookAt={820} emo="rage" A={f > 40 ? {sh: -40, el: 10, ab: 10, hand: 'grip'} : {sh: 86, el: 4, hand: 'point'}} />
    <Sarsen x={x - 260} y={Y} s={SC} pose={f > 44 ? 'walk' : 'stand'} yaw={55} lean={-8} emo="scared" A={{sh: 80, el: 10, hand: 'relax'}} />
  </Bazaar13></Camera>; }},
  // 042 түн: есік ақырын қағылады
  {s: '042', r: () => { const f = F(); const k = wf('042', 'есігін'); return <><Camera z={[1.0, 1.15]} focus={[880, 600]}><Night>
    <Qyzmetshi x={1180} y={Y - 10} s={SC} yaw={-60} lean={3} pitch={0.3} emo="scared" A={{sh: [[0, 20], [k, 80], [k + 6, 70], [k + 12, 80], [k + 18, 70], [k + 30, 30]], el: [[0, 40], [k, 60]], hand: 'fist'}} B={{sh: 28, el: 62, hand: 'grip'}} itemB={<Bundle s={0.6} />} />
  </Night></Camera><KeyWord text="ТЫҚ-ТЫҚ" at={k + 2} dur={40} x={1450} y={300} size={70} accent="#F2C860" /></>; }},
  // 043 есік ашылады: қызметші, қолында түйіншек
  {s: '043', r: () => { const f = F(); return <><Camera z={[1.25, 1.3]} focus={[960, 640]}><Night door={Math.min(1, f / 20)}>
    {f > 14 && <Ayaz2 x={880} y={Y - 30} s={SC * 0.98} yaw={20} lookAt={1180} emo="suspicious" A={{sh: 10, el: 40}} />}
    <Qyzmetshi x={1180} y={Y - 10} s={SC} yaw={-50} lookAt={880} lean={4} pitch={0.3} emo="flustered" A={{sh: 28, el: 62, hand: 'grip'}} B={{sh: 28, el: 62, hand: 'grip'}} item={<Bundle s={0.7} />} />
  </Night></Camera><NameTag name="ҚЫЗМЕТШІ" role="Құлмырзаның адамы" at={wf('043', 'қызметшісі')} dur={90} c="#9A9AB0" align="right" /><KeyWord text="ЖІБЕК ТҮЙІНШЕК" at={wf('043', 'жібекке')} dur={50} x={600} y={180} size={76} accent="#3AAA7A" /></>; }},
  // 044 ҚЫЗМЕТШІ иіліп, түйіншекті ұсынады
  {s: '044', r: () => <Camera z={[1.2, 1.25]} focus={[1000, 640]}><NightIn>
    <Ayaz2 x={760} y={Y} s={SC} yaw={35} lookAt={1200} emo="stern" A={{sh: -20, el: 30, ab: 6, hand: 'relax'}} B={{sh: -20, el: 30}} />
    <Qyzmetshi x={1200} y={Y} s={SC} yaw={-45} lookAt={760} lean={5} pitch={0.3} emo="sly" A={{sh: [[0, 40], [wf('044', 'Мынау'), 80]], el: [[0, 70], [wf('044', 'Мынау'), 20]], hand: 'palmUp'}} B={{sh: 70, el: 30, hand: 'palmUp'}} item={<Bundle s={0.7} />} />
  </NightIn></Camera>},
  // 045 түйіншек ашылады: күміс тостаған, қытай жібегі; Аяз қолын артына ұстайды
  {s: '045', r: () => { const f = F(); const op = Math.min(1, f / 14); const tg = wf('045', 'Аяз'); return <><Camera z={[1.15, 1.2]} focus={[960, 640]}><NightIn>
    <g transform="translate(960,980)"><rect x={-180} y={0} width={360} height={30} rx={8} fill="#5A2A14" stroke="#2A140A" strokeWidth={3} /><Bundle y={-30} s={1.4} open={op} /></g>
    <Ayaz2 x={600} y={Y} s={SC} yaw={35} lookAt={960} pitch={0.2} emo={[[0, 'stern'], [tg, 'disgust']]} A={{sh: -30, el: 50, ab: 4, hand: 'grip'}} B={{sh: -30, el: 50, hand: 'grip'}} />
    <Qyzmetshi x={1350} y={Y} s={SC} yaw={-45} lookAt={600} lean={3} pitch={0.3} emo="sly" A={{sh: 50, el: 50, hand: 'open'}} />
  </NightIn></Camera><KeyWord text="ҚОЛЫН ДА ТИГІЗБЕДІ" at={tg} dur={60} x={960} y={180} size={78} /></>; }},
  // E13 «Һм.»
  {s: 'E13', r: () => <Camera z={[1.45, 1.5]} focus={[700, 580]}><NightIn>
    <Ayaz2 x={640} y={Y} s={SC} yaw={30} lookAt={1300} emo="stern" pitch={[[0, 0], [8, 0.12], [16, 0]]} A={{sh: -30, el: 50, hand: 'grip'}} B={{sh: -30, el: 50, hand: 'grip'}} />
  </NightIn></Camera>},
  // 046 АЯЗ сандыққа нұсқайды
  {s: '046', r: () => <Camera z={[1.1, 1.15]} focus={[900, 640]}><NightIn>
    <Chest x={360} y={960} s={1.4} />
    <Ayaz2 x={760} y={Y} s={SC} yaw={-30} lookAt={360} emo="calm" A={{sh: [[0, 10], [10, 70]], el: [[0, 30], [10, 10]], ab: 10, hand: 'point'}} />
    <Qyzmetshi x={1250} y={Y} s={SC} yaw={-45} lookAt={760} emo="surprised" A={{sh: 28, el: 62, hand: 'grip'}} item={<Bundle s={0.7} />} />
  </NightIn></Camera>},
  // 047 сандық ашылады: ескі тон, тымақ, қайың таяқ
  {s: '047', r: () => { const f = F(); return <><Camera z={[1.4, 1.55]} focus={[520, 760]}><NightIn>
    <Chest x={500} y={960} s={1.6} lid={Math.min(1, f / 16)} />
    <Ayaz2 x={820} y={Y} s={SC} pose="kneel" yaw={-40} lookAt={500} emo="moved" A={{sh: 70, el: 20, hand: 'open'}} />
  </NightIn></Camera><KeyWord text="ЕСКІ ТОН · ҚАЙЫҢ ТАЯҚ" at={wf('047', 'Ішінде')} dur={70} x={1250} y={220} size={68} /></>; }},
  // 048 АЯЗ: «Би сатылмайды» — соңында түйіншекті қайтарады
  {s: '048', r: () => { const f = F(); const ret = wf('048', 'Сыйлығыңды'); const fin = wf('048', 'би сатылмайды'); return <><Camera z={[1.15, 1.25]} focus={[960, 640]}><NightIn>
    <Chest x={300} y={960} s={1.4} lid={1} />
    <Ayaz2 x={760} y={Y} s={SC} yaw={35} lookAt={1180} emo={[[0, 'calm'], [ret, 'stern']]} A={{sh: [[0, 20], [ret, 30], [ret + 12, 70], [fin + 20, 70], [fin + 30, 20]], el: [[0, 50], [ret + 12, 20]], hand: 'open'}} />
    <Qyzmetshi x={1180} y={Y} s={SC} yaw={-45} lookAt={760} pitch={f > ret ? 0.1 : 0.3} emo={[[0, 'sly'], [ret, 'caught'], [fin, 'ashamed']]} A={{sh: 28, el: 62, hand: 'grip'}} item={<Bundle s={0.7} />} />
  </NightIn></Camera><KeyWord text="БИ САТЫЛМАЙДЫ" at={fin} dur={80} x={1250} y={200} size={96} accent="#F26B3A" /></>; }},
  // E12 «Ә... құп, би аға.»
  {s: 'E12', r: () => <Camera z={[1.45, 1.5]} focus={[1180, 600]}><NightIn>
    <Qyzmetshi x={1180} y={Y} s={SC} yaw={-40} lookAt={760} lean={4} pitch={0.3} emo={{blush: 0.7, bi: 0.6, lid: 0.8, gy: 0.6, sm: -0.2, sweat: 0.6}} A={{sh: 28, el: 62, hand: 'grip'}} item={<Bundle s={0.7} />} />
  </NightIn></Camera>},
  // 049 қызметші қараңғыға кетеді
  {s: '049', r: () => { const f = F(); return <Camera z={[1.05, 1.08]} focus={[960, 620]}><Night door={1}>
    <Ayaz2 x={880} y={Y - 30} s={SC * 0.98} yaw={30} lookAt={1600} emo="calm" A={{sh: 10, el: 40}} />
    <Qyzmetshi x={1200 + f * 5} y={Y - 10} s={SC} pose="walk" walkSp={0.18} yaw={60} emo="ashamed" A={{sh: 28, el: 62, hand: 'grip'}} item={<Bundle s={0.7} />} />
    <rect x={1400} y={0} width={520} height={1080} fill="#05081A" opacity={0.55} />
  </Night></Camera>; }},
  // 050 4-сабақ: Аяз сандықты жабады
  {s: '050', r: () => { const f = F(); return <Camera z={[1.2, 1.25]} focus={[600, 640]}><NightIn>
    <Chest x={500} y={960} s={1.6} lid={Math.max(0, 1 - f / 20)} />
    <Ayaz2 x={820} y={Y} s={SC} pose="kneel" yaw={-40} lookAt={500} emo="calm" A={{sh: [[0, 80], [20, 40]], el: 20, hand: 'open'}} />
  </NightIn></Camera>; }},
];
void Coin; void Thought; void Purse; void Kulmyrza;
