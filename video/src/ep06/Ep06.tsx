import React from 'react';
import {Sequence} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {TitleCard} from '../lib/Cards';
import {tr} from '../lib/i18n';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {Soundtrack6} from './Soundtrack6';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS6: Record<string, string> = {'006': 'АУЫЛ', '017': 'НЬЯМЕ', '032': 'ОНИНИ', '049': 'МОРОБО АРАЛАРЫ', '063': 'ОСЕБО', '079': 'ҚҰМЫРА', '090': 'ЖИНАУ', '106': 'ҰМЫТУ', '121': 'ТҮНГІ КӨЗ'};
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep06: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep06/voice.mp3" chapters={CHAPTERS6} lang={lang} env={env as number[]} />
    <Soundtrack6 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ӨРМЕКШІ АНАНСИ')} sub={tr('1-бөлім: Даналықты жинаған өрмекші')} /></Sequence>
  </>
);
