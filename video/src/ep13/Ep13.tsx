// «Аяз би. 2-іс: Жоғалған әмиян»
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {lerp} from '../lib/util';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {Soundtrack13} from './Soundtrack13';
import {AyazOut} from './sets';
import {Purse} from './props';
import {Ayaz2} from './common';
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC];
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
// бөлім атаулары: сол жақ төменгі бұрышта
const CH: [string, string][] = [['009', 'Қайнаған жұмыртқа'], ['027', 'Жоғалған әмиян'], ['042', 'Түнгі сыйлық'], ['051', 'Әмиянның сыры']];
const ChapterTag: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 12, (75 - f) / 12);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${70 - (1 - k) * 40},960)`}>
    <rect x={0} y={-50} width={text.length * 30 + 80} height={84} rx={14} fill="#16100C" opacity={0.85} /><rect x={0} y={-50} width={10} height={84} rx={4} fill="#E8A13A" />
    <text x={40} y={8} fontFamily="Rubik" fontWeight={800} fontSize={46} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// сабақтар: кадрдың жоғарғы бос жерінде, ≥ 8.6 с
const LESSONS: [string, string][] = [
  ['023', 'Ақыл ұзақ сөзден емес, дәл мысалдан көрінеді'], ['026', 'Болмаған пайданың ақысын сұрама'], ['037', 'Адалдық — ешкім көрмегенде де дұрыс істеу'],
  ['050', 'Пара алған би — сынған таразы'], ['066', 'Көзге көрінген дәлел ұзақ анттан күшті'], ['070', 'Уәде — қарыз. Берген сөзіңнен тайма'],
];
const LAT: Record<string, string> = {'023': 'Бірінші сабақ', '026': 'Екінші сабақ', '037': 'Үшінші', '050': 'Төртінші', '066': 'Бесінші', '070': 'Алтыншы'};
const LDUR = Math.round(8.8 * FPS);
const Plate: React.FC<{n: number; text: string; dur: number}> = ({n, text, dur}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10); const fs = Math.min(52, (1180 / Math.max(10, text.length)) * 1.8);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g transform={`translate(960,${110 - (1 - k) * 160})`} opacity={k}>
    <rect x={-840} y={-60} width={1680} height={120} rx={60} fill="#16100C" opacity={0.86} />
    <rect x={-826} y={-46} width={250} height={92} rx={46} fill="#E8A13A" /><text x={-701} y={15} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#16100C">{n}-САБАҚ</text>
    <text x={130} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// заставка: кешкі ақ орда, ортада әмиян
const Title: React.FC = () => { const f = useCurrentFrame(); const a = lerp(f, 0, 12, 0, 1); const b = lerp(f, 14, 28, 0, 1); const out = lerp(f, 82, 96, 1, 0);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={Math.min(a, out)}>
    <AyazOut t="sunset" id="tt"><Ayaz2 x={1320} y={1010} s={1.05} yaw={-25} emo="calm" A={{sh: 10, el: 30}} /></AyazOut>
    <rect width={1920} height={1080} fill="#10080A" opacity={0.4} />
    <g transform={`translate(960,320) scale(${0.9 + a * 0.1})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={170} fill="#FFF6E4" stroke="#16100C" strokeWidth={10} paintOrder="stroke" letterSpacing={12}>АЯЗ БИ</text></g>
    <path d={`M ${960 - 330 * b} 372 L ${960 + 330 * b} 372`} stroke="#E8A13A" strokeWidth={6} />
    <text x={960} y={446} opacity={b} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={56} fill="#F2C860" stroke="#16100C" strokeWidth={6} paintOrder="stroke">2-іс: Жоғалған әмиян</text>
    <g opacity={b} transform={`translate(960,${600 + Math.sin(f * 0.1) * 6}) rotate(${Math.sin(f * 0.07) * 6})`}><Purse s={2.2} open={0.6} /></g></g></svg></AbsoluteFill>; };
// пікірге шақыру / жазылу
const CallOut: React.FC<{text: string; sub?: string; dur: number; bell?: boolean}> = ({text, sub, dur, bell}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(960,${880 + (1 - k) * 60})`}>
    <rect x={-360} y={-62} width={720} height={124} rx={62} fill={bell ? '#D8302A' : '#16100C'} opacity={0.92} />
    <text x={bell ? -40 : 0} y={sub ? -2 : 18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill="#FFF6E4">{text}</text>
    {sub && <text x={bell ? -40 : 0} y={40} textAnchor="middle" fontFamily="Rubik" fontWeight={500} fontSize={28} fill="#F2C860">{sub}</text>}
    {bell && <g transform={`translate(270,0) rotate(${Math.sin(f * 0.5) * 14 * Math.max(0, 1 - f / 60)})`}><path d="M -26 18 Q -26 -30 0 -32 Q 26 -30 26 18 L 32 24 L -32 24 Z" fill="#FFF6E4" /><circle cx={0} cy={30} r={7} fill="#FFF6E4" /></g>}</g></svg></AbsoluteFill>; };
export const TITLE_FROM = Math.round((S['008'].end + 0.05) * FPS);
export const TITLE_DUR = Math.round(S['009'].start * FPS) - TITLE_FROM;
const at = (id: string, t = 0) => Math.round((S[id].start + t) * FPS);
export const Ep13: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep13/voice.mp3" chapters={{}} lang={lang} env={env as number[]} />
    {CH.map(([id, t]) => <Sequence key={id} from={at(id, 0.2)} durationInFrames={75} name={'бөлім ' + t}><ChapterTag text={t} /></Sequence>)}
    {LESSONS.map(([id, text], i) => { const se = S[id]; const k = se.text.indexOf(LAT[id]); const from = Math.round((se.start + Math.max(0, k / se.text.length) * (se.end - se.start)) * FPS); const nx = LESSONS[i + 1] ? at(LESSONS[i + 1][0]) : 1e9; const dur = Math.min(LDUR, nx - from - 6);
      return <Sequence key={id} from={from} durationInFrames={dur} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} dur={dur} /></Sequence>; })}
    <Sequence from={TITLE_FROM} durationInFrames={TITLE_DUR} name="Заставка"><Title /></Sequence>
    <Sequence from={at('034', 1.2)} durationInFrames={Math.round((S['034'].end - S['034'].start) * FPS)} name="пікір 1"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Сен не істер едің?" dur={Math.round((S['034'].end - S['034'].start) * FPS)} /></Sequence>
    <Sequence from={at('075', 4)} durationInFrames={Math.round((S['075'].end - S['075'].start - 4) * FPS)} name="пікір 2"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Ең адал жауапты оқимыз" dur={Math.round((S['075'].end - S['075'].start - 4) * FPS)} /></Sequence>
    <Sequence from={at('076')} durationInFrames={Math.round((S['076'].end - S['076'].start + 0.3) * FPS)} name="жазылу"><CallOut text="ЖАЗЫЛ" sub="қоңырауды бас" bell dur={Math.round((S['076'].end - S['076'].start + 0.3) * FPS)} /></Sequence>
    <Soundtrack13 />
  </>
);
