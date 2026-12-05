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
import {Soundtrack8} from './Soundtrack8';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS8: Record<string, string> = {'006': 'АЛЫП БАОБАБ', '017': 'ӨРМЕЛЕУ', '032': 'ТӨМЕНДЕ — ОСЕБО', '043': 'ЖОҒАРЫДА — ОНИНИ', '057': 'НТИКУМАНЫҢ АМАЛЫ', '069': 'НАЙЗАҒАЙ', '084': 'ЕКІ ЖАУ АЖЫРАСТЫ', '094': 'АУЫР ЖҮК', '105': 'АСПАНДАҒЫ КӨЗ', '113': 'ТӨМЕННЕН ШЫҚҚАН ДАУЫС', '126': 'СОҢҒЫ ЖІП'};
// плашки уроков поверх кадров: ≥ 8.5 с, независимо от длины реплики
const LESSONS: [string, string][] = [
  ['011', 'Баобаб діңінде су сақтайды'], ['024', 'Өрмекші қауіпсіздік жібін тастап жүреді'], ['038', 'Баобабты «төңкерілген ағаш» дейді'],
  ['048', 'Питон сығылып-созылып өрмелейді'], ['056', 'Тәтті сөзге емес, іске сен'], ['070', 'Найзағайға дейінгі қашықтықты секундпен өлше'],
  ['075', 'Найзағай ең биік жерге түседі'], ['090', 'Сенімсіз одақ бірінші соққыда бұзылады'], ['099', 'Өрмелегенде денеңді ағашқа жақын ұста'],
  ['112', 'Ең ауыр жүк — менмендік'], ['120', 'Бала айтқаныңды емес, істегеніңді қайталайды'], ['134', 'Көмек күтпеген жерден келеді'],
];
const LDUR = Math.round(8.6 * FPS);
const Plate: React.FC<{n: number; text: string}> = ({n, text}) => { const f = useCurrentFrame(); const o = Math.min(1, (LDUR - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={o}><Lesson n={n} text={tr(text)} /></g></svg></AbsoluteFill>; };
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep08: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep08/voice.mp3" chapters={CHAPTERS8} lang={lang} env={env as number[]} />
    {LESSONS.map(([id, text], i) => { const se = sentences.find((x) => x.id === id)!; return <Sequence key={id} from={Math.round((se.start + 0.3) * FPS)} durationInFrames={LDUR} name={`урок ${i + 1}`}><Plate n={i + 1} text={text} /></Sequence>; })}
    <Soundtrack8 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ӨРМЕКШІ АНАНСИ')} sub={tr('3-бөлім: Күтпеген кедергі')} /></Sequence>
  </>
);
