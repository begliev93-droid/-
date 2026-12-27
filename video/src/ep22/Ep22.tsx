// «Қазақ хандығы. 9-бөлім: Шығай хан» — s2/s3 стилі, камера-микс (3D айналу + 2D жақындау/алыстау)
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, getInputProps} from 'remotion';
import {Episode, ShotDef} from '../lib/Episode';
import {lerp} from '../lib/util';
import {sentences, FPS, TOTAL_FRAMES} from './sentences';
import env from './env.json';
import {Soundtrack22} from './Soundtrack22';
import {shotsA} from './shotsA';
import {shotsB} from './shotsB';
import {shotsC} from './shotsC';
import {shotsD} from './shotsD';
import {shotsE} from './shotsE';
import {ShotFrame} from './h';
import {Jailau} from '../ep20/sets20';
import {Yurt20, Tu20, Light20} from '../lib/s2/world';
const ORD = Object.fromEntries(sentences.map((x, i) => [x.id, i]));
const shots: ShotDef[] = [...shotsA, ...shotsB, ...shotsC, ...shotsD, ...shotsE].filter((x) => x.s in ORD).sort((a, b) => ORD[a.s] - ORD[b.s]).map((sh) => ({...sh, r: () => <ShotFrame r={sh.r} />}));
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
// бөлім атаулары: сол жақ төменгі бұрышта
const CH: [string, string][] = [['008', 'Ақ киіз'], ['016', 'Кек пе, жоспар ма?'], ['022', 'Бұхарамен одақ'], ['033', 'Жас буынға сенім'], ['043', 'Есеннің аманаты'], ['046', 'Сырдария бойы'], ['053', 'Шешуші жорық'], ['064', 'Шығай ханның қазасы'], ['071', 'Одақтың бағасы'], ['075', 'Аманат']];
// жыл плашкасы: оқиға айтылған кадрда, сол жақ жоғарғы бұрышта
const YEARS: [string, string][] = [['008', '1580 жыл, күз'], ['022', '1581 жыл'], ['043', '1581 жыл, қыс'], ['046', '1581–1582 жж.'], ['053', '1582 жыл'], ['064', '1582 жыл'], ['075', '1582 жыл, күз']];
const YearPlate: React.FC<{text: string; dur: number; fade?: [boolean, boolean]}> = ({text, dur, fade = [true, true]}) => { const f = useCurrentFrame(); const k = Math.min(1, fade[0] ? f / 10 : 1, fade[1] ? (dur - f) / 10 : 1); const w = text.length * 44 + 90;
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${50 - (1 - k) * 40},110)`}>
    <rect x={0} y={0} width={w} height={104} rx={18} fill="#16100C" opacity={0.86} /><rect x={0} y={0} width={12} height={104} rx={5} fill="#E8A13A" />
    <text x={36} y={74} fontFamily="Rubik" fontWeight={900} fontSize={72} fill="#F2C860">{text}</text></g></svg></AbsoluteFill>; };
const ChapterTag: React.FC<{text: string}> = ({text}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 12, (75 - f) / 12);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(${70 - (1 - k) * 40},960)`}>
    <rect x={0} y={-50} width={text.length * 30 + 80} height={84} rx={14} fill="#16100C" opacity={0.85} /><rect x={0} y={-50} width={10} height={84} rx={4} fill="#E8A13A" />
    <text x={40} y={8} fontFamily="Rubik" fontWeight={800} fontSize={46} fill="#FFF6E4">{text}</text></g></svg></AbsoluteFill>; };
// сабақтар: кадрдың жоғарғы бос жерінде, ≥ 8.6 с
const LESSONS: [string, string, string][] = [
  ['015', 'Жауапкершіліктен қашпа', 'Көмек керек кезде «бұл менің ісім емес» деме'],
  ['021', 'Ашу емес — жоспар', 'Ашуланғанда шешім қабылдама: алдымен ойлан, сосын әрекет ет'],
  ['032', 'Ортақ мақсатқа бірік', 'Жарыстағы қарсыласыңмен ортақ жоба жасай аласың'],
  ['042', 'Жас буынға сенім арт', 'Кішіге жауапты іс тапсыр, қатесін кешір'],
  ['052', 'Тылды ұмытпа', 'Жұмыс пен жарыста жүріп, денсаулығың мен отбасыңды ұмытпа'],
  ['063', 'Ісіңді соңына жеткіз', 'Жобаны, оқуды, уәдені жарты жолда тастама'],
  ['070', 'Билік — аманат', 'Сыныпта, командада, үйде жауапкершілікті абыроймен атқар'],
  ['074', 'Тәуелді болма', 'Досыңа сүйен, бірақ өз шешіміңді өзің қабылда'],
  ['078', 'Ісіңмен үйрет', 'Балаң сенің сөзіңді емес, ісіңді қайталайды'],
  ['080', 'Кішкентай қадамды елеусіз деме', 'Бүгінгі шағын ісің — ертеңгі үлкен істің іргетасы'],
];
const LDUR = Math.round(8.8 * FPS);
const LFROM: number[] = []; LESSONS.forEach(([id], i) => { LFROM.push(Math.max(Math.round(S[id].start * FPS), i ? LFROM[i - 1] + LDUR + 6 : 0)); });
const Plate: React.FC<{n: number; text: string; sub: string; dur: number}> = ({n, text, sub, dur}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10); const fs = Math.min(54, 1250 / Math.max(10, text.length) * 1.75); const H = sub ? 170 : 120;
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g transform={`translate(960,${100 + (sub ? 10 : 0) - (1 - k) * 180})`} opacity={k}>
    <rect x={-860} y={-60} width={1720} height={H} rx={28} fill="#14100C" opacity={0.88} /><rect x={-860} y={-60} width={1720} height={H} rx={28} fill="none" stroke="#D9AE4A" strokeWidth={3} opacity={0.8} />
    <rect x={-842} y={-44} width={250} height={88} rx={44} fill="#E8A13A" /><text x={-717} y={15} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#16100C">{n}-САБАҚ</text>
    <text x={130} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#FFF6E4">{text}</text>
    {sub && <text x={130} y={84} textAnchor="middle" fontFamily="Rubik" fontWeight={500} fontSize={Math.min(36, 1500 / sub.length * 1.7)} fill="#F2C860">{sub}</text>}</g></svg></AbsoluteFill>; };
// заставка: таңғы дала, хан ордасы, ту
const Title: React.FC = () => { const f = useCurrentFrame(); const a = lerp(f, 0, 12, 0, 1); const b = lerp(f, 14, 28, 0, 1); const out = lerp(f, 100, 118, 1, 0);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={Math.min(a, out)}>
    <Jailau t="dusk" id="tt" camp="orda" mount="alatau" rays={0.6} />
    <rect width={1920} height={1080} fill="#10080A" opacity={0.38} />
    <g transform={`translate(960,330) scale(${0.9 + a * 0.1})`}><text textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={150} fill="#FFF6E4" stroke="#16100C" strokeWidth={10} paintOrder="stroke" letterSpacing={10}>ҚАЗАҚ ХАНДЫҒЫ</text></g>
    <path d={`M ${960 - 420 * b} 382 L ${960 + 420 * b} 382`} stroke="#E8A13A" strokeWidth={6} />
    <text x={960} y={460} opacity={b} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={60} fill="#F2C860" stroke="#16100C" strokeWidth={6} paintOrder="stroke">9-бөлім: Шығай хан</text>
    <Light20 id="ttl" t="dusk" sun={[1450, 530]} grain={false} /></g></svg></AbsoluteFill>; };
// пікірге шақыру / жазылу
const CallOut: React.FC<{text: string; sub?: string; dur: number; bell?: boolean}> = ({text, sub, dur, bell}) => { const f = useCurrentFrame(); const k = Math.min(1, f / 10, (dur - f) / 10);
  return <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><g opacity={k} transform={`translate(960,${880 + (1 - k) * 60})`}>
    <rect x={-360} y={-62} width={720} height={124} rx={62} fill={bell ? '#D8302A' : '#16100C'} opacity={0.92} />
    <text x={bell ? -40 : 0} y={sub ? -2 : 18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill="#FFF6E4">{text}</text>
    {sub && <text x={bell ? -40 : 0} y={40} textAnchor="middle" fontFamily="Rubik" fontWeight={500} fontSize={28} fill="#F2C860">{sub}</text>}
    {bell && <g transform={`translate(270,0) rotate(${Math.sin(f * 0.5) * 14 * Math.max(0, 1 - f / 60)})`}><path d="M -26 18 Q -26 -30 0 -32 Q 26 -30 26 18 L 32 24 L -32 24 Z" fill="#FFF6E4" /><circle cx={0} cy={30} r={7} fill="#FFF6E4" /></g>}</g></svg></AbsoluteFill>; };
export const TITLE_FROM = Math.round((S['005'].end + 0.05) * FPS);
export const TITLE_DUR = Math.round(S['006'].start * FPS) - TITLE_FROM;
const at = (id: string, t = 0) => Math.round((S[id].start + t) * FPS);
const len = (id: string, t = 0) => Math.round((S[id].end - S[id].start - t) * FPS);
const wordAt = (id: string, w: string) => { const se = S[id]; const k = se.text.indexOf(w); return Math.round((se.start + Math.max(0, k / se.text.length) * (se.end - se.start)) * FPS); };
export const Ep22: React.FC<{lang: string}> = ({lang}) => (
  <>
    <Episode shots={shots} sentences={sentences} fps={FPS} total={TOTAL_FRAMES} audio="ep22/voice.mp3" chapters={{}} lang={lang} env={env as number[]} />
    {!(getInputProps() as {noAudio?: boolean}).noAudio && <Soundtrack22 />}
    {CH.map(([id, t]) => <Sequence key={id} from={at(id, 0.2)} durationInFrames={75} name={'бөлім ' + t}><ChapterTag text={t} /></Sequence>)}
    {LESSONS.map(([id, text, sub], i) => <Sequence key={i} from={LFROM[i]} durationInFrames={LDUR} name={`сабақ ${i + 1}`}><Plate n={i + 1} text={text} sub={sub} dur={LDUR} /></Sequence>)}
    <Sequence from={TITLE_FROM} durationInFrames={TITLE_DUR} name="Заставка"><Title /></Sequence>
    {YEARS.map(([id, y], i) => { const prev = i > 0 && YEARS[i - 1][1] === y && ORD[YEARS[i - 1][0]] === ORD[id] - 1; const next = i < YEARS.length - 1 && YEARS[i + 1][1] === y && ORD[YEARS[i + 1][0]] === ORD[id] + 1;
      const from = at(id); const d = next ? at(YEARS[i + 1][0]) - from : len(id) + 6; return <Sequence key={'y' + i} from={from} durationInFrames={d} name={'жыл ' + y}><YearPlate text={y} dur={d} fade={[!prev, !next]} /></Sequence>; })}
    <Sequence from={at('001', 1)} durationInFrames={len('001', 1)} name="пікір 0"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Сексенде ел шақырса — не дер едің?" dur={len('001', 1)} /></Sequence>
    <Sequence from={at('081', 1)} durationInFrames={len('081', 1)} name="пікір 2"><CallOut text="ПІКІРГЕ ЖАЗ" sub="Сексенде ел шақырса — не дер едің?" dur={len('081', 1)} /></Sequence>
    <Sequence from={at('082')} durationInFrames={len('082') + 9} name="жазылу"><CallOut text="ЖАЗЫЛ" sub="қоңырауды бас" bell dur={len('082') + 9} /></Sequence>
  </>
);
