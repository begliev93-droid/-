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
import {Soundtrack5} from './Soundtrack5';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS5: Record<string, string> = {'006': 'ЗЫНДАН', '018': 'ҚЫРЫҚ ҚҰЛАШ БЕЛБЕУ', '031': 'ҚАУЫРСЫН', '045': 'КҮҢКЕНІҢ КӨЗ ЖАСЫ', '063': 'БЕСІКТЕГІ ҚҰПИЯ', '082': 'БОРЫҚТЫ БҰЛАҚ', '100': 'ТОҒЫЗ САНДЫҚ', '113': 'СОҢҒЫ АЙҚАС', '131': 'БЕСІКТЕГІ БАЛА', '140': 'КЕНЖЕКЕЙДІҢ КҮТУІ', '161': 'ФИНАЛ'};
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep05: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep05/voice.mp3" chapters={CHAPTERS5} lang={lang} env={env as number[]} />
    <Soundtrack5 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ЕР ТӨСТІК')} sub={tr('5-бөлім: Шойынқұлақ')} /></Sequence>
  </>
);
