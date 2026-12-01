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
import {Soundtrack4} from './Soundtrack4';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS4: Record<string, string> = {'006': 'АҚ КӨБІК, ҚЫЗЫЛ КӨБІК', '015': 'ТЕМІР САРАЙ', '030': 'УӘДЕ', '044': 'ҚОШТАСУ', '057': 'БАПЫ ХАННЫҢ СЫЙЫ', '069': 'ҚИЫН ЖОЛ', '080': 'БӘЙТЕРЕК ПЕН АЙДАҺАР', '094': 'САМҰРЫҚ', '119': 'ЖЕР ҮСТІНЕ', '139': 'БЕКТОРЫ МЕН ШОЙЫНҚҰЛАҚ', '157': 'ФИНАЛ'};
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep04: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep04/voice.mp3" chapters={CHAPTERS4} lang={lang} env={env as number[]} />
    <Soundtrack4 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ЕР ТӨСТІК')} sub={tr('4-бөлім: Самұрық')} /></Sequence>
  </>
);
