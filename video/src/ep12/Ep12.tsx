// «Аяз би. 1-іс: Екі иесі бар ат»
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {lerp} from '../lib/util';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {Soundtrack12} from './Soundtrack12';
import {Steppe} from '../lib/ayaz/scenery';
import {Ayaz} from '../lib/ayaz/cast';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
// бөлім атаулары: сол жақ төменгі бұрышта, қысқа
const CH: [string, string][] = [['009', 'Қазанның буы'], ['029', 'Ордаға шақыру'], ['036', 'Екі иесі бар ат'], ['057', 'Аяздың сандығы']];
const ChapterTag: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 12, (75 - f) / 12);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${70 - (1 - k) * 40},960)`}>
    <rect x={0} y={-50} width={text.length * 30 + 80} height={84} rx={14} fill="#2A1E14" opacity={0.88} stroke="#C9A24A" strokeWidth={4} />
    <text x={40} y={8} fontFamily="Rubik" fontWeight={800} fontSize={46} fill="#F6ECD6">{text}</text></g></svg></AbsoluteFill>; };
// сабақтар: сол репликада, кадрдың жоғарғы бос жерінде, ≥ 8.6 с
const LESSONS: [string, string][] = [
  ['028', 'Әділдік — екі жаққа бір өлшем'], ['035', 'Адамды киіміне қарап бағалама'], ['041', 'Әділдік тыңдаудан басталады'],
  ['056', 'Өтіріктің мың жолы бір жерде сүрінеді'], ['074', 'Аяз, әліңді біл'], ['075', 'Тексермей жала жаппа'],
];
const LDUR = Math.round(8.6 * FPS);
const Plate: React.FC<{n: number; text: string; dur: number}> = ({n, text, dur}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10); const fs = Math.min(54, (1180 / Math.max(10, text.length)) * 1.75);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g transform={`translate(960,${120 - (1 - k) * 160})`} opacity={k}>
    <rect x={-820} y={-62} width={1640} height={124} rx={34} fill="#2A1E14" stroke="#C9A24A" strokeWidth={5} opacity={0.94} />
    <rect x={-800} y={-46} width={240} height={92} rx={22} fill="#C9A24A" /><text x={-680} y={16} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#2A1E14">{n}-САБАҚ</text>
    <text x={120} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#F6ECD6">{text}</text></g></svg></AbsoluteFill>; };
// заставка: таң, дала, жалғыз қойшы
const Title: React.FC = () => { const f = useCurrentFrame(); const a = lerp(f, 0, 12, 0, 1); const b = lerp(f, 14, 28, 0, 1); const out = lerp(f, 82, 96, 1, 0);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={Math.min(a, out)}>
    <Steppe t="dawn" sun={[960, 560]} horizon={640}><Ayaz x={760 + f * 1.2} y={1000} s={0.9} pose="walk" walkSp={0.08} item="staff" hand="grip" ua={20} el={10} /></Steppe>
    <rect width={1920} height={1080} fill="#1A1008" opacity={0.35} />
    <g transform={`translate(960,330) scale(${0.9 + a * 0.1})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={170} fill="#F6ECD6" stroke="#2A1E14" strokeWidth={10} paintOrder="stroke" letterSpacing={12}>АЯЗ БИ</text></g>
    <path d={`M ${960 - 320 * b} 380 L ${960 + 320 * b} 380`} stroke="#C9A24A" strokeWidth={5} />
    <text x={960} y={450} opacity={b} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={54} fill="#E8C870" stroke="#2A1E14" strokeWidth={6} paintOrder="stroke">1-іс: Екі иесі бар ат</text></g></svg></AbsoluteFill>; };
export const TITLE_FROM = Math.round((S['008'].end + 0.05) * FPS);
export const TITLE_DUR = Math.round(S['009'].start * FPS) - TITLE_FROM;
export const Ep12: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep12/voice.mp3" chapters={{}} lang={lang} env={env as number[]} />
    {CH.map(([id, t]) => <Sequence key={id} from={Math.round((S[id].start + 0.2) * FPS)} durationInFrames={75} name={'бөлім ' + t}><ChapterTag text={t} /></Sequence>)}
    {LESSONS.map(([id, text], i) => { const from = Math.round((S[id].start + 0.3) * FPS); const nx = LESSONS[i + 1] ? Math.round((S[LESSONS[i + 1][0]].start + 0.3) * FPS) : 1e9; const dur = Math.min(LDUR, nx - from - 6);
      return <Sequence key={id} from={from} durationInFrames={dur} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} dur={dur} /></Sequence>; })}
    <Sequence from={TITLE_FROM} durationInFrames={TITLE_DUR} name="Заставка"><Title /></Sequence>
    <Soundtrack12 />
  </>
);
