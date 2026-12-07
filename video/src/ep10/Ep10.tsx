import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {TitleCard} from '../lib/Cards';
import {Lesson} from '../lib/scenery2';
import {tr} from '../lib/i18n';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {Soundtrack10} from './Soundtrack10';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS10: Record<string, string> = {'006': 'БОС БҰРЫШ', '016': 'АТАНЫҢ ЕРЕЖЕСІ', '027': 'БІРІНШІ КҮДІКТІ', '041': 'ЕКІНШІ КҮДІКТІ', '059': 'ІЗБЕН ТАУҒА', '071': 'ОРМАНШЫ', '084': 'КӘРІ ШЫРША', '096': 'ШАРТ', '105': 'ЖАҢА ЖЫЛ ТҮНІ'};
// сабақ тақталары: ≥ 8.6 с
const LESSONS: [string, string][] = [
  ['020', 'Кінәлауға асықпа — алдымен дәлел жина'], ['039', 'Біреудің қиындығынан пайда іздеме'], ['061', 'Тянь-Шань шыршасы — біздің таулардың байлығы'],
  ['081', 'Адамды сыртқы түріне қарап бағалама'], ['099', 'Бір алсаң, бір отырғыз'], ['104', 'Уәде — сөз емес, іс'], ['118', 'Мереке — заттан емес, жақыннан'],
];
const LDUR = Math.round(8.6 * FPS);
const Plate: React.FC<{n: number; text: string}> = ({n, text}) => { const f = useCurrentFrame(); const o = Math.min(1, (LDUR - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={o}><Lesson n={n} text={tr(text)} /></g></svg></AbsoluteFill>; };
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep10: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep10/voice.mp3" chapters={CHAPTERS10} lang={lang} env={env as number[]} />
    {LESSONS.map(([id, text], i) => { const se = sentences.find((x) => x.id === id)!; return <Sequence key={id} from={Math.round((se.start + 0.3) * FPS)} durationInFrames={LDUR} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} /></Sequence>; })}
    <Soundtrack10 />
    <Sequence from={titleFrom} durationInFrames={Math.round(3 * FPS)} name="Заставка"><TitleCard title={tr('КІШКЕНТАЙ ДЕТЕКТИВ')} sub={tr('1-іс: Жаңа жылдың жоғалған шыршасы')} /></Sequence>
  </>
);
