// «Қазақ хандығы. 3-бөлім: Шу бойы»
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {lerp} from '../lib/util';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {shotsE} from './shotsE';
import {ShotFrame} from './h';
import {Soundtrack16} from './Soundtrack16';
import {Camel2} from '../ep14/props14';
import {Aul} from './sets16';
const ORD = Object.fromEntries(sentences.map((x, i) => [x.id, i]));
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC, ...shotsE].filter((x) => x.s in ORD).sort((a, b) => ORD[a.s] - ORD[b.s]).map((sh) => ({...sh, r: () => <ShotFrame r={sh.r} />}));
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
// бөлім атаулары: сол жақ төменгі бұрышта
const CH: [string, string][] = [['013', 'Жаңа қоныс'], ['029', '«Қазақ» деген ат'], ['037', 'Түнгі күзет'], ['050', 'Тұтқын'], ['061', 'Хан қазасы'], ['076', 'Көктемгі көш'], ['086', 'Шу жағасында']];
const ChapterTag: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 12, (75 - f) / 12);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${70 - (1 - k) * 40},960)`}>
    <rect x={0} y={-50} width={text.length * 30 + 80} height={84} rx={14} fill="#16100C" opacity={0.85} /><rect x={0} y={-50} width={10} height={84} rx={4} fill="#E8A13A" />
    <text x={40} y={8} fontFamily="Rubik" fontWeight={800} fontSize={46} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// сабақтар: кадрдың жоғарғы бос жерінде, ≥ 8.6 с
const LESSONS: [string, string, string, number][] = [
  ['026', 'Бірінші сабақ', 'Жаңа жерге келсең — алдымен сол елді сыйла', 110], ['036', 'Екінші сабақ', 'Мазаққа ашумен емес, мейіріммен жауап бер', 110],
  ['046', 'Үшінші сабақ', 'Нағыз батыр — міндетін орындайтын адам', 110], ['056', 'Төртінші сабақ', 'Үкім айтпас бұрын «неге?» деп сұра', 110],
  ['059', 'Бесінші сабақ', 'Жауды жеңудің ең жақсы жолы — досқа айналдыру', 110], ['073', 'Алтыншы сабақ', 'Бір-біріне сүйенген ел — күшті', 110],
  ['081', 'Жетінші сабақ', 'Сөзіңде тұр. Қателессең — ашық мойында', 110], ['090', 'Сегізінші сабақ', 'Нағыз ерлік — өзгені ойлау', 110],
  ['092', 'Тоғызыншы сабақ', 'Ел бір-біріне деген сенімнен басталады', 110], ['093', 'Оныншы сабақ', 'Ел болу — күн сайынғы таңдау', 110],
];
const LDUR = Math.round(8.8 * FPS);
const Plate: React.FC<{n: number; text: string; dur: number; y?: number}> = ({n, text, dur, y = 110}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10); const fs = Math.min(52, (1180 / Math.max(10, text.length)) * 1.8);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g transform={`translate(960,${y - (1 - k) * 160})`} opacity={k}>
    <rect x={-840} y={-60} width={1680} height={120} rx={60} fill="#16100C" opacity={0.86} />
    <rect x={-826} y={-46} width={250} height={92} rx={46} fill="#E8A13A" /><text x={-701} y={15} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#16100C">{n}-САБАҚ</text>
    <text x={130} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// заставка: аптаптағы шөл, көш сұлбасы
const Title: React.FC = () => { const f = useCurrentFrame(); const a = lerp(f, 0, 12, 0, 1); const b = lerp(f, 14, 28, 0, 1); const out = lerp(f, 100, 118, 1, 0);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={Math.min(a, out)}>
    <Aul t="sunset" id="tt" n={0} far={10}>{Array.from({length: 6}).map((_, i) => <Camel2 key={i} x={300 + i * 260 + f * 0.6} y={760} s={0.18} walk={1} ph={i} load={(['felt', 'yurt', 'chest'] as const)[i % 3]} rope={false} />)}</Aul>
    <rect width={1920} height={1080} fill="#10080A" opacity={0.35} />
    <g transform={`translate(960,330) scale(${0.9 + a * 0.1})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill="#FFF6E4" stroke="#16100C" strokeWidth={10} paintOrder="stroke" letterSpacing={10}>ҚАЗАҚ ХАНДЫҒЫ</text></g>
    <path d={`M ${960 - 420 * b} 382 L ${960 + 420 * b} 382`} stroke="#E8A13A" strokeWidth={6} />
    <text x={960} y={460} opacity={b} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={60} fill="#F2C860" stroke="#16100C" strokeWidth={6} paintOrder="stroke">3-бөлім: Шу бойы</text></g></svg></AbsoluteFill>; };
// пікірге шақыру / жазылу
const CallOut: React.FC<{text: string; sub?: string; dur: number; bell?: boolean}> = ({text, sub, dur, bell}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(960,${880 + (1 - k) * 60})`}>
    <rect x={-360} y={-62} width={720} height={124} rx={62} fill={bell ? '#D8302A' : '#16100C'} opacity={0.92} />
    <text x={bell ? -40 : 0} y={sub ? -2 : 18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill="#FFF6E4">{text}</text>
    {sub && <text x={bell ? -40 : 0} y={40} textAnchor="middle" fontFamily="Rubik" fontWeight={500} fontSize={28} fill="#F2C860">{sub}</text>}
    {bell && <g transform={`translate(270,0) rotate(${Math.sin(f * 0.5) * 14 * Math.max(0, 1 - f / 60)})`}><path d="M -26 18 Q -26 -30 0 -32 Q 26 -30 26 18 L 32 24 L -32 24 Z" fill="#FFF6E4" /><circle cx={0} cy={30} r={7} fill="#FFF6E4" /></g>}</g></svg></AbsoluteFill>; };
export const TITLE_FROM = Math.round((S['012'].end + 0.05) * FPS);
export const TITLE_DUR = Math.round(S['013'].start * FPS) - TITLE_FROM;
const at = (id: string, t = 0) => Math.round((S[id].start + t) * FPS);
const len = (id: string, t = 0) => Math.round((S[id].end - S[id].start - t) * FPS);
const wordAt = (id: string, w: string) => { const se = S[id]; const k = se.text.indexOf(w); return Math.round((se.start + Math.max(0, k / se.text.length) * (se.end - se.start)) * FPS); };
export const Ep16: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep16/voice.mp3" chapters={{}} lang={lang} env={env as number[]} />
    {CH.map(([id, t]) => <Sequence key={id} from={at(id, 0.2)} durationInFrames={75} name={'бөлім ' + t}><ChapterTag text={t} /></Sequence>)}
    {LESSONS.map(([id, w, text, y], i) => <Sequence key={i} from={i > 0 && LESSONS[i - 1][0] === id ? Math.max(wordAt(id, w), wordAt(id, LESSONS[i - 1][1]) + LDUR) : wordAt(id, w)} durationInFrames={LDUR} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} dur={LDUR} y={y} /></Sequence>)}
    <Sequence from={TITLE_FROM} durationInFrames={TITLE_DUR} name="Заставка"><Title /></Sequence>
    <Sequence from={at('002', 1)} durationInFrames={len('002', 1)} name="пікір 0"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Сен бұл шартқа келісер ме едің?" dur={len('002', 1)} /></Sequence>
    <Sequence from={at('094', 3)} durationInFrames={len('094', 3)} name="пікір 2"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Ескі досыңды кешірер ме едің?" dur={len('094', 3)} /></Sequence>
    <Sequence from={at('095')} durationInFrames={len('095') + 9} name="жазылу"><CallOut text="ЖАЗЫЛ" sub="қоңырауды бас" bell dur={len('095') + 9} /></Sequence>
    <Soundtrack16 />
  </>
);
