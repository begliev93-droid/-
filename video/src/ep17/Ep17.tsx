// «Қазақ хандығы. 4-бөлім: Ақ киіз»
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
import {Soundtrack17} from './Soundtrack17';
import {Camel2, AqKiiz} from '../ep14/props14';
import {Aul} from '../ep16/sets16';
const ORD = Object.fromEntries(sentences.map((x, i) => [x.id, i]));
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC, ...shotsE].filter((x) => x.s in ORD).sort((a, b) => ORD[a.s] - ORD[b.s]).map((sh) => ({...sh, r: () => <ShotFrame r={sh.r} />}));
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
// бөлім атаулары: сол жақ төменгі бұрышта
const CH: [string, string][] = [['007', 'Бос тақ'], ['014', 'Хан кім?'], ['023', 'Ақ киіз'], ['032', 'Ыдыраған ұлыс'], ['051', 'Есік пен заң'], ['062', 'Батыстағы көлеңке'], ['070', '1465 жылдың құпиясы'], ['076', 'Кешкі ауыл']];
// жыл плашкасы: оқиға айтылған кадрда, сол жақ жоғарғы бұрышта
const YEARS: [string, string][] = [['007', '1462'], ['008', '1462'], ['014', '1465'], ['032', '1468'], ['034', '1468'], ['042', '1468'], ['062', '1468']];
const YearPlate: React.FC<{text: string; dur: number; fade?: [boolean, boolean]}> = ({text, dur, fade = [true, true]}) => { const f = useCurrentFrame(); const k = Math.min(1, fade[0] ? f / 10 : 1, fade[1] ? (dur - f) / 10 : 1); const w = text.length * 46 + 200;
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${50 - (1 - k) * 40},110)`}>
    <rect x={0} y={0} width={w} height={104} rx={18} fill="#16100C" opacity={0.86} /><rect x={0} y={0} width={12} height={104} rx={5} fill="#E8A13A" />
    <text x={36} y={74} fontFamily="Rubik" fontWeight={900} fontSize={72} fill="#F2C860">{text}</text>
    <text x={w - 26} y={74} textAnchor="end" fontFamily="Rubik" fontWeight={700} fontSize={36} fill="#FFF6E4">ЖЫЛ</text></g></svg></AbsoluteFill>; };
const ChapterTag: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 12, (75 - f) / 12);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${70 - (1 - k) * 40},960)`}>
    <rect x={0} y={-50} width={text.length * 30 + 80} height={84} rx={14} fill="#16100C" opacity={0.85} /><rect x={0} y={-50} width={10} height={84} rx={4} fill="#E8A13A" />
    <text x={40} y={8} fontFamily="Rubik" fontWeight={800} fontSize={46} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// сабақтар: кадрдың жоғарғы бос жерінде, ≥ 8.6 с
const LESSONS: [string, string, string, number][] = [
  ['013', 'Бірінші сабақ', 'Сөздің бағасы — орындау қиын болғанда білінеді', 110], ['022', 'Екінші сабақ', 'Кім бірінші емес — не бірінші, сол маңызды', 110],
  ['028', 'Үшінші сабақ', 'Билік күшпен алынбайды — сеніммен беріледі', 110], ['040', 'Төртінші сабақ', 'Ашу — уақытша, шешім — ұзаққа', 110],
  ['050', 'Бесінші сабақ', 'Кек — екінші рет жеңілу', 110], ['057', 'Алтыншы сабақ', 'Ашық есік пен анық ереже — қос қанат', 110],
  ['061', 'Жетінші сабақ', 'Адамды тегіне емес, ісіне қарап таны', 110], ['069', 'Сегізінші сабақ', 'Әуелі ішті бекіт, сосын сыртқа шық', 110],
  ['074', 'Тоғызыншы сабақ', 'Ұлы нәрсе бір күнде тумайды', 110], ['075', 'Оныншы сабақ', 'Тарихты қателікті қайталамау үшін оқы', 110],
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
    <Aul t="sunset" id="tt" n={3} far={14}><g transform={`translate(0,${-Math.min(1, f / 60) * 60})`}><AqKiiz x={960} y={860} w={560} d={80} /></g></Aul>
    <rect width={1920} height={1080} fill="#10080A" opacity={0.35} />
    <g transform={`translate(960,330) scale(${0.9 + a * 0.1})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill="#FFF6E4" stroke="#16100C" strokeWidth={10} paintOrder="stroke" letterSpacing={10}>ҚАЗАҚ ХАНДЫҒЫ</text></g>
    <path d={`M ${960 - 420 * b} 382 L ${960 + 420 * b} 382`} stroke="#E8A13A" strokeWidth={6} />
    <text x={960} y={460} opacity={b} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={60} fill="#F2C860" stroke="#16100C" strokeWidth={6} paintOrder="stroke">4-бөлім: Ақ киіз</text></g></svg></AbsoluteFill>; };
// пікірге шақыру / жазылу
const CallOut: React.FC<{text: string; sub?: string; dur: number; bell?: boolean}> = ({text, sub, dur, bell}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(960,${880 + (1 - k) * 60})`}>
    <rect x={-360} y={-62} width={720} height={124} rx={62} fill={bell ? '#D8302A' : '#16100C'} opacity={0.92} />
    <text x={bell ? -40 : 0} y={sub ? -2 : 18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill="#FFF6E4">{text}</text>
    {sub && <text x={bell ? -40 : 0} y={40} textAnchor="middle" fontFamily="Rubik" fontWeight={500} fontSize={28} fill="#F2C860">{sub}</text>}
    {bell && <g transform={`translate(270,0) rotate(${Math.sin(f * 0.5) * 14 * Math.max(0, 1 - f / 60)})`}><path d="M -26 18 Q -26 -30 0 -32 Q 26 -30 26 18 L 32 24 L -32 24 Z" fill="#FFF6E4" /><circle cx={0} cy={30} r={7} fill="#FFF6E4" /></g>}</g></svg></AbsoluteFill>; };
export const TITLE_FROM = Math.round((S['006'].end + 0.05) * FPS);
export const TITLE_DUR = Math.round(S['007'].start * FPS) - TITLE_FROM;
const at = (id: string, t = 0) => Math.round((S[id].start + t) * FPS);
const len = (id: string, t = 0) => Math.round((S[id].end - S[id].start - t) * FPS);
const wordAt = (id: string, w: string) => { const se = S[id]; const k = se.text.indexOf(w); return Math.round((se.start + Math.max(0, k / se.text.length) * (se.end - se.start)) * FPS); };
export const Ep17: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep17/voice.mp3" chapters={{}} lang={lang} env={env as number[]} />
    {CH.map(([id, t]) => <Sequence key={id} from={at(id, 0.2)} durationInFrames={75} name={'бөлім ' + t}><ChapterTag text={t} /></Sequence>)}
    {LESSONS.map(([id, w, text, y], i) => <Sequence key={i} from={i > 0 && LESSONS[i - 1][0] === id ? Math.max(wordAt(id, w), wordAt(id, LESSONS[i - 1][1]) + LDUR) : wordAt(id, w)} durationInFrames={LDUR} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} dur={LDUR} y={y} /></Sequence>)}
    <Sequence from={TITLE_FROM} durationInFrames={TITLE_DUR} name="Заставка"><Title /></Sequence>
    {YEARS.map(([id, y], i) => { const prev = i > 0 && YEARS[i - 1][1] === y && ORD[YEARS[i - 1][0]] === ORD[id] - 1; const next = i < YEARS.length - 1 && YEARS[i + 1][1] === y && ORD[YEARS[i + 1][0]] === ORD[id] + 1;
      const from = at(id); const d = next ? at(YEARS[i + 1][0]) - from : len(id) + 6; return <Sequence key={'y' + i} from={from} durationInFrames={d} name={'жыл ' + y}><YearPlate text={y} dur={d} fade={[!prev, !next]} /></Sequence>; })}
    <Sequence from={at('002', 1)} durationInFrames={len('002', 1)} name="пікір 0"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Хан болу — сый ма, жүк пе?" dur={len('002', 1)} /></Sequence>
    <Sequence from={at('079', 2)} durationInFrames={len('079', 2)} name="пікір 2"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Хан болсаң, қай мәселені шешер едің?" dur={len('079', 2)} /></Sequence>
    <Sequence from={at('080')} durationInFrames={len('080') + 9} name="жазылу"><CallOut text="ЖАЗЫЛ" sub="қоңырауды бас" bell dur={len('080') + 9} /></Sequence>
    <Soundtrack17 />
  </>
);
