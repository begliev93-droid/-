// ep17 орындары мен заттары: күндізгі кеңес, ақ киіз алаңы, шежіре (Орыс хан әулеті), Сырдария картасы, тас, бауырсақ, нан, асық
import React from 'react';
import {rnd} from '../lib/util';
import {darken} from '../lib/p2/face';
import {Vignette, Oyu} from '../lib/p2/scenery13';
import {AyazIn, Land} from '../ep13/sets';
import {Tu, Camel2} from '../ep14/props14';
import {Aul} from '../ep16/sets16';
import {Crowd} from '../ep15/common15';
import {Folk, FolkKind} from '../ep14/kosh14';
import {F} from './h';

const FONT = 'Rubik';
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// ── күндізгі кеңес үйі (хан ордасы): ішкі көрініс
export const Council: React.FC<{children?: React.ReactNode; id?: string}> = ({children, id = 'cd'}) => <AyazIn id={id}>{children}</AyazIn>;

// ── ақ киіз алаңы: Шу алқабы, екі ту, артта бүкіл ел (барлық жастағы адамдар)
export const FeltField: React.FC<{children?: React.ReactNode; id?: string; crowd?: boolean; cheer?: number; t?: 'day' | 'sunset'}> = ({children, id = 'ff', crowd = true, cheer = 9999, t = 'day'}) => <Aul t={t} id={id} n={0} far={12}>
  <Tu x={250} y={800} h={520} c="#2E6AB0" /><Tu x={1670} y={800} h={520} c="#B82A2A" />
  {crowd && <Crowd n={16} x0={120} x1={1800} y0={720} y1={790} s0={0.45} s1={0.55} yaw={0} lookAt={960} seed={17} cheer={cheer} />}
  {children}
</Aul>;

// ── тас (Төлеу отыратын)
export const Rock: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={6} rx={190} ry={22} fill="rgba(0,0,0,0.22)" />
  <path d="M -180 0 Q -190 -90 -110 -140 Q -20 -175 80 -150 Q 175 -120 180 -30 L 170 0 Z" fill="#8A847A" stroke="#4A4640" strokeWidth={4} />
  <path d="M -110 -120 Q -40 -150 40 -138" stroke="#B0AAA0" strokeWidth={6} fill="none" opacity={0.6} />
  <path d="M 60 -60 L 100 -20 M -60 -40 L -20 -10" stroke="#5A5650" strokeWidth={3} />
</g>;

// ── бауырсақ, нан (қолға ұстатуға)
export const Baursaq: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>
  <path d="M -16 4 Q -18 -14 0 -16 Q 18 -14 16 4 Q 0 12 -16 4 Z" fill="#C88A3A" stroke="#7A4A1A" strokeWidth={2.5} /><path d="M -8 -8 Q 0 -12 8 -8" stroke="#E8B86A" strokeWidth={3} fill="none" />
</g>;
export const Nan: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={34} ry={14} fill="#D8A050" stroke="#8A5A24" strokeWidth={3} /><ellipse cx={0} cy={-3} rx={22} ry={7} fill="#E8BC70" />
  {[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={-3} r={2} fill="#8A5A24" />)}
</g>;
// асық (жерде)
export const Asyqs: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${-90 + i * 30 + rnd(i) * 10},${rnd(i + 3) * 14}) rotate(${rnd(i + 5) * 90})`}><rect x={-9} y={-6} width={18} height={12} rx={5} fill="#EDE2C8" stroke="#8A7A5A" strokeWidth={2} /></g>)}
</g>;

// ── шежіре: Орыс хан → Болат → Керей; Орыс хан → Құйыршық → Барақ → Жәнібек; бәрі Жошы әулеті
export const Tree17: React.FC<{k?: number}> = ({k = 1}) => {
  const box = (x: number, y: number, t: string, c: string, sub?: string, show = 1) => <g opacity={show} transform={`translate(${x},${y - (1 - show) * 20})`}>
    <rect x={-175} y={-46} width={350} height={sub ? 104 : 92} rx={18} fill={c} stroke="#16100C" strokeWidth={4} />
    <text y={sub ? 0 : 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#FFF6E4">{t}</text>
    {sub && <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={24} fill="#F2E2B8">{sub}</text>}</g>;
  const ln = (x1: number, y1: number, x2: number, y2: number, show: number) => <path d={`M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke="#6A4A24" strokeWidth={6} fill="none" opacity={show} />;
  const s = (i: number) => ease(k * 7 - i);
  return <g>
    <rect width={1920} height={1080} fill="#EADCB8" />
    {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 30) * 1080} r={20 + rnd(i + 60) * 60} fill="#C8A870" opacity={0.1} />)}
    {ln(960, 170, 560, 330, s(1))}{ln(960, 170, 1360, 330, s(1))}
    {ln(560, 390, 560, 760, s(2.2))}{ln(1360, 390, 1360, 540, s(2))}{ln(1360, 600, 1360, 760, s(3))}
    {box(960, 120, 'ОРЫС ХАН', '#6A4A24', 'Ақ Орда ханы · Жошы әулеті', s(0))}
    {box(560, 360, 'БОЛАТ', '#1E3A7A', 'сұлтан', s(1.2))}
    {box(1360, 360, 'ҚҰЙЫРШЫҚ', '#7A2A2A', undefined, s(1.2))}
    {box(1360, 580, 'БАРАҚ ХАН', '#7A2A2A', undefined, s(2.2))}
    {box(560, 800, 'КЕРЕЙ', '#1E3A7A', 'Болаттың ұлы', s(3.2))}{box(1360, 800, 'ЖӘНІБЕК', '#9A141E', 'Барақтың ұлы', s(3.4))}
    <text x={960} y={1000} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#5A3A14" opacity={s(4.5)}>Екеуі де — Орыс ханның ұрпағы</text>
    <Vignette id="tr17" k={0.9} />
  </g>; };

// ── екі сурет қатар: «ыдыраған ұлыс» / «ақ киіз»
export const TwoPanels: React.FC<{left: React.ReactNode; right: React.ReactNode; la: string; ra: string}> = ({left, right, la, ra}) => <g>
  <rect width={1920} height={1080} fill="#16100C" />
  <defs><clipPath id="tpL"><rect x={40} y={260} width={900} height={506} rx={24} /></clipPath><clipPath id="tpR"><rect x={980} y={260} width={900} height={506} rx={24} /></clipPath></defs>
  <g clipPath="url(#tpL)"><g transform="translate(40,260) scale(0.469)">{left}</g></g>
  <g clipPath="url(#tpR)"><g transform="translate(980,260) scale(0.469)">{right}</g></g>
  <rect x={40} y={260} width={900} height={506} rx={24} fill="none" stroke="#8A6A3A" strokeWidth={6} /><rect x={980} y={260} width={900} height={506} rx={24} fill="none" stroke="#E8A13A" strokeWidth={6} />
  <text x={490} y={850} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#C8B8A0">{la}</text>
  <text x={1430} y={850} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#F2C860">{ra}</text>
</g>;

// ── батыстан келе жатқан аш көш: арық түйелер, сынық арба, жаяу адамдар (оңға қарай)
export const HungryKosh: React.FC<{x0: number; v?: number; s?: number; y?: number; n?: number}> = ({x0, v = 0.5, s = 0.3, y = 760, n = 6}) => { const x = x0 + F() * v; const k = s / 0.3;
  return <g>
    {[0, 1].map((i) => <Camel2 key={i} x={x - 300 * k - i * 260 * k} y={y + i * 8} s={s * 0.6} walk={1} ph={i} c="#A88A62" load={i ? 'felt' : 'chest'} rope={false} head={-10} />)}
    {Array.from({length: n}).map((_, i) => { const kd = (['oldman', 'woman', 'man', 'girl', 'oldwoman', 'boy', 'man', 'woman'] as FolkKind[])[i % 8]; return <Folk key={i} i={900 + i} kind={kd} x={x + i * 150 * k} y={y + 90 + (i % 2) * 20} s={s * 0.78} pose="walk" walkSp={0.07} yaw={45} emo="tired"
      A={kd.startsWith('old') ? {sh: 20, el: 15, hand: 'grip'} : undefined} item={kd.startsWith('old') ? <path d="M 0 -20 L 0 150" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" /> : undefined} phase={i * 13} />; })}
  </g>; };

// ── Сепия ішіндегі шаң
export const DustVeil: React.FC<{k?: number}> = ({k = 1}) => <g opacity={0.35 * k}>{Array.from({length: 18}).map((_, i) => <ellipse key={i} cx={(rnd(i) * 1920 + F() * (0.6 + rnd(i + 3))) % 2100 - 90} cy={700 + rnd(i + 7) * 300} rx={160 + rnd(i + 9) * 200} ry={40 + rnd(i + 11) * 40} fill="#C8B090" />)}</g>;
export {Land, Oyu, darken};
