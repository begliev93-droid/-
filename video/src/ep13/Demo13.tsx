// Жаңа стиль сынағы: 1-серияның дауысы (045–051) жаңа қуыршақтармен — ерін, эмоция, бас бұрылысы, ым-ишара, атау, кілт сөз
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Episode, ShotDef, Sentence} from '../lib/Episode';
import {Camera} from '../lib/Camera';
import {demoSents, demoEnv} from './demoData';
import {Person} from '../lib/p2/person';
import {L13, Ayaz2, Khan2} from '../lib/p2/cast13';
import {Orda13} from '../lib/p2/scenery13';
import {NameTag, KeyWord} from '../lib/p2/overlay';

const Merchant = (p: Omit<React.ComponentProps<typeof Person>, 'look'>) => <Person name="zhaken" voice="ЖӘКЕН" look={L13.kulmyrza} {...p} />;
const Erbol = (p: Omit<React.ComponentProps<typeof Person>, 'look'>) => <Person name="erbol" voice="ЕРБОЛ" look={L13.daulet} {...p} />;
const Y = 1010, SC = 1.15;
type St = {ay?: object; me?: object; er?: object; kh?: object};
const Stage: React.FC<St> = ({ay = {}, me = {}, er = {}, kh = {}}) => <Orda13>
  <Khan2 x={960} y={772} s={0.8} pose="sitThrone" yaw={0} A={{sh: 28, el: 38, hand: 'relax'}} B={{sh: 26, el: 40}} emo="stern" {...kh} />
  <Erbol x={330} y={Y} s={SC} yaw={32} lookAt={760} emo="sad" {...er} />
  <Ayaz2 x={760} y={Y} s={SC} yaw={35} lookAt={1300} emo="calm" {...ay} />
  <Merchant x={1300} y={Y} s={SC} yaw={-30} lookAt={760} {...me} />
</Orda13>;

const shots: ShotDef[] = [
  {s: '045', r: () => <><Camera z={[1.12, 1.2]} focus={[820, 640]}><Stage me={{emo: 'sly'}} /></Camera><NameTag name="АЯЗ БИ" role="ханның бас биі" at={14} c="#4FA3D9" /></>},
  {s: '046', r: () => <><Camera z={[1.55, 1.6]} focus={[1240, 640]}><Stage me={{emo: [[0, 'neutral'], [10, 'flustered'], [66, 'sly']], head: [[0, -6], [12, 28], [20, -22], [30, 14], [44, -4], [66, 0]], A: {sh: [[0, 6], [12, 40], [40, 40], [66, 10]], el: [[0, 12], [12, 95], [40, 95], [66, 20]], hand: 'chest'}}} /></Camera>
    <NameTag name="ЖӘКЕН" role="саудагер" at={4} c="#E8A13A" /><KeyWord text="САСЫП ҚАЛДЫ" at={12} dur={56} x={620} y={190} /><KeyWord text="ӨТІРІКШІ ТОҚТАЙ АЛМАЙДЫ" at={70} dur={58} x={700} y={190} size={70} /></>},
  {s: '047', r: () => <Camera z={[1.25, 1.3]} focus={[1040, 630]}><Stage me={{emo: {lid: 1.15, knit: 0.3, sm: -0.1, blush: 0.3, sweat: 0.7, bi: 0.2}, A: {sh: [[0, 8], [8, 78]], el: [[0, 20], [8, 6]], ab: 8, hand: 'point'}, head: [[0, 0], [6, 8]]}} ay={{emo: 'stern', A: {sh: 8, el: 12}, B: {sh: -6, el: 10}}} /></Camera>},
  {s: '048', r: () => <Camera z={[1.6, 1.62]} focus={[780, 610]}><Stage ay={{emo: 'stern', head: [[0, 0], [6, -9], [12, 7], [18, -4], [24, 0]], A: {sh: 6, el: 14}}} me={{emo: 'scared'}} /></Camera>},
  {s: '049', r: () => <Camera z={[1.5, 1.56]} focus={[1270, 630]}><Stage me={{emo: [[0, 'caught'], [45, 'pleading'], [118, 'ashamed']], head: [[0, 0], [5, -14], [10, 12], [15, -10], [20, 6], [26, 0], [118, -6]], pitch: [[0, 0], [118, 0], [130, 0.35]],
    A: {sh: [[0, 10], [9, 62], [110, 62], [125, 8]], el: [[0, 10], [9, 70], [110, 70], [125, 12]], ab: 22, hand: 'open'}, B: {sh: [[0, 8], [10, 55], [110, 55], [125, 6]], el: [[0, 10], [10, 75], [110, 75], [125, 12]], ab: 18, hand: 'open'}}} /></Camera>},
  {s: '050', r: () => <Camera z={[1.28, 1.3]} focus={[560, 630]}><Stage ay={{yaw: [[0, 35], [14, -35]], lookAt: 330, A: {sh: [[0, 8], [16, 52]], el: [[0, 18], [16, 22]], ab: [[0, 6], [16, 22]], hand: 'palmUp'}}} er={{emo: [[0, 'sad'], [20, 'surprised']]}} me={{emo: 'ashamed'}} /></Camera>},
  {s: '051', r: () => <><Camera z={[1.55, 1.6]} focus={[400, 630]}><Stage ay={{yaw: -35, lookAt: 330}} er={{emo: [[0, 'warm'], [80, 'smile']], A: {sh: [[0, 8], [14, 22]], el: [[0, 15], [14, 88]], ab: 18, hand: 'chest'}}} me={{emo: 'ashamed', pitch: 0.4}} /></Camera>
    <NameTag name="ЕРБОЛ" role="жылқышы" at={6} c="#7AC87A" align="right" /></>},
];
export const DEMO_FRAMES = 855;
export const Demo13: React.FC = () => <AbsoluteFill>
  <Episode shots={shots} sentences={demoSents as Sentence[]} fps={30} total={DEMO_FRAMES} audio="ep13/demo/voice.mp3" chapters={{}} lang="kk" env={demoEnv} />
</AbsoluteFill>;
void Audio; void staticFile;
