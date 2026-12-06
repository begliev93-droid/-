import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {TitleCard} from '../lib/Cards';
import {C, OUT} from '../lib/theme';
import {tr} from '../lib/i18n';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shots1';
import {shotsB} from './shots2';
import {shotsC} from './shots3';
import {SoundtrackCR7} from './Soundtrack';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS_CR7: Record<string, string> = {'005': 'АРАЛ БАЛАСЫ', '012': 'ЖЫЛАУЫҚ', '018': 'ЖАЛҒЫЗ ЛИССАБОНДА', '025': 'ЖҮРЕК', '031': 'ТАҒДЫР ШЕШІЛГЕН МАТЧ', '038': 'АНГЛИЯ', '048': 'МАДРИД', '058': 'ҰЛТТЫҚ ҚҰРАМА', '070': 'ИТАЛИЯ, АНГЛИЯ, АРАБ ЕЛІ', '077': 'ҚҰПИЯ', '083': 'АЛТЫНШЫ ӘЛЕМ ЧЕМПИОНАТЫ', '088': 'МЫҢҒА ДЕЙІН', '091': 'ФИНАЛ'};
// плашки-факты ≥ 8.6 с
const FACTS: [string, string][] = [
  ['007', 'Роналду есімі — Рональд Рейганның құрметіне'], ['016', 'Бала кезіндегі лақап аты — «жылауық»'], ['029', '15 жасында жүрегіне ота жасалды'],
  ['035', '2003 жыл: 18 жасында Англияға ауысты'], ['045', 'Айналмай ұшатын доп — қақпашыға ең қиын соққы'], ['047', '2008 жыл: алғашқы «Алтын доп»'],
  ['051', 'Мадридте: 438 ойын — 450 гол'], ['056', 'Чемпиондар лигасы: 5 рет жеңімпаз'], ['068', '2016: Португалия — Еуропа чемпионы'],
  ['073', 'Құрама үшін ең көп гол — әлемдік рекорд'], ['075', '2024: тарихта бірінші болып 900 гол'], ['081', 'Дарын — бастама. Нәтижені еңбек береді'],
  ['084', 'Алты әлем чемпионатында гол соққан алғашқы ойыншы'], ['088', '2026 жылғы желтоқсан: 988 гол'],
];
const LDUR = Math.round(8.6 * FPS);
const Fact: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10); const o = Math.min(1, (LDUR - f) / 10); const fs = Math.min(56, (1250 / Math.max(10, text.length)) * 1.7);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={Math.min(k, o)} transform={`translate(960,${930 + (1 - k) * 200})`}>
    <rect x={-820} y={-70} width={1640} height={140} rx={34} fill="#141432" stroke={OUT} strokeWidth={10} opacity={0.95} />
    <rect x={-800} y={-52} width={230} height={104} rx={22} fill="#FFD23F" stroke={OUT} strokeWidth={5} />
    <text x={-685} y={18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={44} fill={C.ink}>ДЕРЕК</text>
    <text x={120} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#FFFFFF">{tr(text)}</text></g></svg></AbsoluteFill>; };
const s4 = sentences.find((x) => x.id === '004')!;
const titleFrom = Math.round((s4.end + 0.15) * FPS);
export const CR7: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="cr7/voice.mp3" chapters={CHAPTERS_CR7} lang={lang} env={env as number[]} />
    {FACTS.map(([id, text]) => { const se = sentences.find((x) => x.id === id)!; return <Sequence key={id} from={Math.round((se.start + 0.3) * FPS)} durationInFrames={LDUR} name={`дерек ${id}`}><Fact text={text} /></Sequence>; })}
    <SoundtrackCR7 />
    <Sequence from={titleFrom} durationInFrames={Math.round(3 * FPS)} name="Заставка"><TitleCard title={tr('КРИШТИАНУ РОНАЛДУ')} sub={tr('Мадейрадан әлем шыңына')} /></Sequence>
  </>
);
