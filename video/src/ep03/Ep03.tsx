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
import {Soundtrack3} from './Soundtrack3';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS3: Record<string, string> = {'006': 'ЖЕР АСТЫ', '016': 'ЖЫЛАН ОРДА', '033': 'ТАПСЫРМА', '041': 'ЖЕТІ ЖОЛДАС', '079': 'ТЕМІР ХАН', '094': 'ТОЙ ЖӘНЕ У', '111': 'БӘЙГЕ МЕН КҮРЕС', '127': 'ҮШ ҚАБАТ АРҚАН', '142': 'ЖАЯУ ЖАРЫС', '162': 'КӨЛДЕГІ ҚАЗАН'};
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep03: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep03/voice.mp3" chapters={CHAPTERS3} lang={lang} env={env as number[]} />
    <Soundtrack3 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ЕР ТӨСТІК')} sub={tr('3-бөлім: Жеті жолдас')} /></Sequence>
  </>
);
