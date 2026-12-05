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
import {Soundtrack7} from './Soundtrack7';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS7: Record<string, string> = {'006': 'ТҮНГІ ҚАШУ', '017': 'ӨЗЕН', '039': 'АШТЫҚ', '054': 'АРА ҮҢГІРІ', '070': 'ТЕРМИТ ҚОРҒАНЫ', '085': 'ҚУҒЫН', '105': 'ЕКІ ЖАУ', '114': 'АСОНЫҢ СҰРАҒЫ', '134': 'ДАУЫЛ АЛДЫНДА'};
// плашки уроков поверх кадров: ≥ 8.5 с, независимо от длины реплики
const LESSONS: [string, string][] = [
  ['016', 'Жарықты жасыра алмайсың'], ['023', 'Қолтырауын су астынан көреді'], ['031', 'Қолтырауын шайнамайды, жұтады'],
  ['053', '«Ертең» деп кейінге қалдырма'], ['060', 'Аралар бетті есте сақтайды'], ['072', 'Термит қорғаны өзін өзі салқындатады'],
  ['087', 'Барыс жылдам, бірақ ұзаққа емес'], ['092', 'Өрмекші желмен көпір салады'], ['113', 'Олжа үшін біріккен — олжа үшін ажырасады'],
  ['125', 'Құның құмырада емес — өзіңде'], ['135', 'Африкада жаңбыр маусымы бар'], ['144', 'Қашпа — тоқтап ойлан'],
];
const LDUR = Math.round(8.6 * FPS);
const Plate: React.FC<{n: number; text: string}> = ({n, text}) => { const f = useCurrentFrame(); const o = Math.min(1, (LDUR - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={o}><Lesson n={n} text={tr(text)} /></g></svg></AbsoluteFill>; };
const s5 = sentences.find((x) => x.id === '005')!;
const titleFrom = Math.round((s5.end + 0.15) * FPS);
export const Ep07: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep07/voice.mp3" chapters={CHAPTERS7} lang={lang} env={env as number[]} />
    {LESSONS.map(([id, text], i) => { const se = sentences.find((x) => x.id === id)!; return <Sequence key={id} from={Math.round((se.start + 0.3) * FPS)} durationInFrames={LDUR} name={`урок ${i + 1}`}><Plate n={i + 1} text={text} /></Sequence>; })}
    <Soundtrack7 />
    <Sequence from={titleFrom} durationInFrames={Math.round(4 * FPS)} name="Заставка"><TitleCard title={tr('ӨРМЕКШІ АНАНСИ')} sub={tr('2-бөлім: Құмыраны жасырудың амалы')} /></Sequence>
  </>
);
