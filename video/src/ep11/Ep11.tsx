import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {TitleCard} from '../lib/Cards';
import {C} from '../lib/theme';
import {OUT} from '../lib/theme';
import {tr} from '../lib/i18n';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {Soundtrack11} from './Soundtrack11';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
export const CHAPTERS11: Record<string, string> = {'008': 'ЖАСЫЛ ІЗ', '017': 'МАГНИТ', '027': 'БІРІНШІ КҮДІКТІ', '037': 'АРХИМЕД ӘДІСІ', '053': 'ЕКІНШІ КҮДІКТІ', '066': 'АЛАЯҚТЫҢ ТӘСІЛІ', '077': 'ТЕКСЕРУ', '088': 'ӘШКЕРЕ', '097': 'НАҒЫЗ АЛТЫН'};
// сабақтар: сол репликада, кадрдың ЖОҒАРҒЫ бос жағында (кейіпкерлер төменде), ≥ 8.6 с
const LESSONS: [string, string][] = [
  ['019', 'Жылтырағанның бәрі алтын емес'], ['025', 'Бір тексеру — дәлел емес'], ['046', 'Тығыздық өтірік айтпайды: алтын ауыр, жез жеңіл'],
  ['049', 'Тым арзан болса — тоқта. Алтынды дүкеннен, чекпен ал'], ['074', 'Алаяқ аятады, қызықтырады, асықтырады — тоқта, ойлан'],
  ['081', 'Қылмыскерді өзің ұстама — 102-ге хабарла'], ['095', 'Алданғаннан ұялма — айт, басқаны құтқарасың'],
];
const LDUR = Math.round(8.6 * FPS);
const Plate: React.FC<{n: number; text: string}> = ({n, text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (LDUR - f) / 10); const fs = Math.min(54, (1180 / Math.max(10, text.length)) * 1.75);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g transform={`translate(960,${120 - (1 - k) * 160})`} opacity={k}>
    <rect x={-820} y={-62} width={1640} height={124} rx={34} fill={C.indigo} stroke={OUT} strokeWidth={9} opacity={0.95} />
    <rect x={-800} y={-46} width={240} height={92} rx={22} fill={C.gold} stroke={OUT} strokeWidth={5} />
    <text x={-680} y={16} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill={C.ink}>{n}-САБАҚ</text>
    <text x={120} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill={C.cream}>{text}</text></g></svg></AbsoluteFill>; };
const s7 = sentences.find((x) => x.id === '007')!;
const titleFrom = Math.round((s7.end + 0.15) * FPS);
export const Ep11: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep11/voice.mp3" chapters={CHAPTERS11} lang={lang} env={env as number[]} />
    {LESSONS.map(([id, text], i) => { const se = sentences.find((x) => x.id === id)!; return <Sequence key={id} from={Math.round((se.start + 0.3) * FPS)} durationInFrames={LDUR} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={tr(text)} /></Sequence>; })}
    <Soundtrack11 />
    <Sequence from={titleFrom} durationInFrames={Math.round(3 * FPS)} name="Заставка"><TitleCard title={tr('КІШКЕНТАЙ ДЕТЕКТИВ')} sub={tr('2-іс: Базардағы жалған алтын')} /></Sequence>
  </>
);
