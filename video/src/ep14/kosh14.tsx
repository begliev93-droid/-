// Көш: түрлі жастағы халық (балалар, қарттар, әйелдер), түйе, жылқы, сиыр, қой — бәрі қозғалыста
import React from 'react';
import {Person, PersonP, Look2} from '../lib/p2/person';
import {Sheep, Horse} from '../lib/ayaz/animals';
import {rnd} from '../lib/util';
import {F} from './h';
import {Camel2} from './props14';

type CP = Omit<PersonP, 'look'>;
const pick = <T,>(a: T[], r: number) => a[Math.floor(r * a.length) % a.length];
const SKIN = [['#C98E62', '#985E40'], ['#D2A07A', '#A06C4A'], ['#BE8458', '#8C5636'], ['#C48A5E', '#92583A'], ['#D8A884', '#A6744E']];
const COAT = ['#6A7A4A', '#8A4A2A', '#3A5A7A', '#7A5A3A', '#5A3A2A', '#4A5A3A', '#8A6A44', '#2A4A6A', '#6A2A2A', '#A8824E'];
export type FolkKind = 'man' | 'woman' | 'oldman' | 'oldwoman' | 'boy' | 'girl';
export const folkLook = (i: number, kind: FolkKind): Look2 => {
  const r = (k: number) => rnd(i * 7 + k); const [skin, shade] = pick(SKIN, r(1)); const c = pick(COAT, r(2)); const old = kind === 'oldman' || kind === 'oldwoman';
  const fem = kind === 'woman' || kind === 'oldwoman' || kind === 'girl'; const kid = kind === 'boy' || kind === 'girl';
  const hair = old ? '#D8D2C8' : '#1A120C';
  return {h: kid ? 0.8 + r(3) * 0.12 : fem ? 0.92 + r(3) * 0.04 : 0.97 + r(3) * 0.07, build: kid ? 'slim' : pick(['slim', 'normal', 'normal', 'broad'] as const, r(4)), child: kid, female: fem,
    face: {skin, shade, lip: fem ? '#AE5E58' : '#A0584C', hair, brow: old ? '#CFCAC0' : undefined, beardC: old ? '#E2DED6' : '#1E1814', iris: '#3A2414',
      eye: pick(['almond', 'narrow', 'round', 'hooded'] as const, r(5)), nose: pick(['straight', 'button', 'broad', 'aquiline'] as const, r(6)), jaw: 0.9 + r(7) * 0.25, cheek: 0.95 + r(8) * 0.2,
      beard: kind === 'man' ? pick(['stubble', 'mustache', 'short', 'goatee', 'none'] as const, r(9)) : kind === 'oldman' ? pick(['long', 'full'] as const, r(9)) : 'none',
      browShape: pick(['straight', 'arched', 'bushy', 'thin'] as const, r(10)), age: old ? 0.85 + r(11) * 0.15 : kid ? 0 : 0.15 + r(11) * 0.35,
      hairStyle: fem ? (kind === 'girl' ? 'braids' : 'bun') : 'short'},
    hat: kind === 'woman' ? {kind: r(12) > 0.5 ? 'kimeshek' : 'jaulyq', c: '#F4F0E6', c2: '#F0EAE0', trim: pick(['#A82A2A', '#2A5A8A', '#3A6A3A'], r(13))}
      : kind === 'oldwoman' ? {kind: 'kimeshek', c: '#F0EADC', c2: '#F4EEE2', trim: '#8A2A2A'}
      : kind === 'girl' ? {kind: 'takiya', c: pick(['#B82A3A', '#2A6A8A', '#6A2A7A'], r(13)), trim: '#E2C070'}
      : kind === 'boy' ? {kind: pick(['takiya', 'borik'] as const, r(13)), c: pick(['#2E5A4A', '#5A3A22', '#3A3A5A'], r(14)), fur: '#B88A50', trim: '#E2C070', tall: 0.85}
      : {kind: pick(['tymaq', 'borik', 'kalpak', 'takiya'] as const, r(13)), c: pick(['#5A3A22', '#3A3A5A', '#E8E0CC', '#2E5A4A'], r(14)), fur: '#B88A50', trim: '#2A2A2A', flaps: 'up'},
    coat: fem ? {kind: kind === 'girl' ? 'dress' : 'kamzol', c: pick(['#2A4A6A', '#5A3A2A', '#6A2A3A', '#3A5A4A'], r(15)), trim: '#D4B050', len: kind === 'girl' ? 40 : 18}
      : {kind: kind === 'oldman' && r(15) > 0.5 ? 'ton' : 'shekpen', c, trim: '#3A2A1E', len: kid ? 120 : 125, patch: r(16) > 0.6},
    shirt: fem ? pick(['#6A2A3A', '#3A4A3A', '#8A6A2A', '#4A3A6A'], r(17)) : '#E0D6C0', pants: '#3A3028', boots: '#2A1C12', belt: fem ? undefined : '#3A2A1E'};
};
export const Folk: React.FC<CP & {i: number; kind: FolkKind}> = ({i, kind, ...p}) => <Person name={'folk' + kind + i} {...p} look={folkLook(i, kind)} />;

// ── сиыр (бүйірінен)
export const Cow: React.FC<{x: number; y: number; s?: number; facing?: 1 | -1; walk?: number; c?: string; spot?: string; ph?: number}> = ({x, y, s = 1, facing = 1, walk = 0, c = '#7A4A2A', spot = '#F0E8DA', ph = 0}) => {
  const f = F(); const a = f * 0.13 * walk + ph; const ink = '#2A1A10'; const sw = (k: number) => Math.sin(a + k) * 16 * walk; const nod = Math.sin(a * 2) * 3 * walk;
  const leg = (lx: number, k: number, back: boolean) => { const r = sw(k); return <g transform={`rotate(${r},${lx},-150)`}>
    <path d={`M ${lx - 13} -160 L ${lx + 13} -160 L ${lx + 8} -70 Q ${lx + 10} -40 ${lx + 7} -12 L ${lx - 7} -12 Q ${lx - 8} -40 ${lx - 9} -70 Z`} fill={back ? '#4A2E1A' : c} stroke={ink} strokeWidth={3} />
    <path d={`M ${lx - 9} -14 L ${lx + 9} -14 L ${lx + 10} 0 L ${lx - 10} 0 Z`} fill="#1A120C" /></g>; };
  return <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.15} />
    {leg(-95, Math.PI, true)}{leg(85, 0, true)}
    {/* құйрық */}
    <path d={`M -150 -230 Q ${-175 + Math.sin(f * 0.15) * 8} -170 ${-162 + Math.sin(f * 0.15) * 12} -110`} stroke={c} strokeWidth={6} fill="none" /><ellipse cx={-162 + Math.sin(f * 0.15) * 12} cy={-104} rx={7} ry={12} fill="#2A1A10" />
    {/* дене */}
    <path d="M -150 -250 Q -160 -170 -120 -150 L 110 -150 Q 150 -170 145 -240 Q 120 -275 40 -272 L -100 -272 Q -145 -270 -150 -250 Z" fill={c} stroke={ink} strokeWidth={3.5} />
    <path d="M -60 -272 Q -30 -230 -70 -190 Q -100 -200 -95 -250 Z" fill={spot} opacity={0.9} /><path d="M 40 -262 Q 70 -220 40 -190 Q 20 -220 30 -260 Z" fill={spot} opacity={0.9} />
    <path d="M -30 -150 Q -20 -132 0 -132 Q 20 -132 26 -150" fill="#E8B8A8" stroke={ink} strokeWidth={2} />
    {leg(-120, 0, false)}{leg(110, Math.PI, false)}
    {/* мойын, бас */}
    <g transform={`translate(${135},${-235 + nod}) rotate(${12 + nod})`}>
      <path d="M -15 -20 Q 30 -40 55 -20 L 95 40 Q 100 62 80 66 L 52 66 Q 40 40 -10 30 Z" fill={c} stroke={ink} strokeWidth={3.5} />
      <path d="M 70 30 Q 96 34 98 52 Q 96 66 80 66 L 64 64 Q 58 44 70 30 Z" fill="#D8A898" stroke={ink} strokeWidth={2.5} /><circle cx={86} cy={52} r={2.5} fill={ink} />
      <ellipse cx={58} cy={4} rx={5} ry={5.5} fill="#1A120C" /><circle cx={59.5} cy={2.5} r={1.5} fill="#fff" />
      <path d="M 35 -18 Q 30 -42 16 -50" stroke="#E8DCC0" strokeWidth={7} strokeLinecap="round" fill="none" /><path d="M 35 -18 Q 30 -42 16 -50" stroke={ink} strokeWidth={1.5} fill="none" opacity={0.6} />
      <path d="M 22 -12 Q 0 -22 -8 -6 Q 8 2 22 -4 Z" fill={c} stroke={ink} strokeWidth={2.5} />
    </g>
  </g>;
};

// ── көш қатарлары. dir: 1 — оңға. sp — жылдамдық. rows: қай қатарлар. near — алдыңғы ірі қатар
type Ent = {k: 'p' | 'cow' | 'horse' | 'camel' | 'sheep' | 'rider'; x: number; y: number; s: number; i: number; kind?: FolkKind; v: number};
const W = 2700;
export const Kosh: React.FC<{sp?: number; near?: boolean; mid?: boolean; far?: boolean; seed?: number; x0?: number; only?: (e: Ent) => boolean}> = ({sp = 1, near = false, mid = true, far = true, seed = 0, x0 = 0}) => {
  const f = F(); const E: Ent[] = [];
  const kinds: FolkKind[] = ['man', 'woman', 'boy', 'oldman', 'girl', 'woman', 'man', 'oldwoman', 'boy', 'man', 'girl', 'woman'];
  if (far) {
    for (let i = 0; i < 26; i++) E.push({k: 'sheep', x: rnd(i + seed + 300) * W, y: 650 + rnd(i + 330) * 50, s: 0.2 + rnd(i + 31) * 0.04, i, v: 0.35});
    for (let i = 0; i < 5; i++) E.push({k: 'horse', x: 200 + i * 520 + rnd(i + 40) * 200, y: 690 + rnd(i + 44) * 30, s: 0.22, i, v: 0.45});
  }
  if (mid) {
    for (let i = 0; i < 12; i++) { const kind = kinds[(i + seed) % kinds.length]; E.push({k: 'p', x: i * 215 + rnd(i + 50) * 90, y: 790 + rnd(i + 51) * 50, s: kind === 'boy' || kind === 'girl' ? 0.55 : 0.55, i: i + 20, kind, v: kind.startsWith('old') ? 0.75 : 0.95}); }
    for (let i = 0; i < 3; i++) E.push({k: 'cow', x: 300 + i * 880 + rnd(i + 60) * 200, y: 780 + rnd(i + 61) * 30, s: 0.38, i, v: 0.8});
    for (let i = 0; i < 3; i++) E.push({k: 'camel', x: 650 + i * 860, y: 770, s: 0.34, i, v: 0.85});
    for (let i = 0; i < 2; i++) E.push({k: 'rider', x: 120 + i * 1300, y: 800, s: 0.42, i: i + 40, kind: 'man', v: 0.9});
    for (let i = 0; i < 14; i++) E.push({k: 'sheep', x: rnd(i + 70) * W, y: 760 + rnd(i + 71) * 40, s: 0.3, i: i + 100, v: 0.85});
  }
  if (near) {
    const nk: FolkKind[] = ['oldwoman', 'girl', 'man', 'boy', 'woman', 'oldman', 'woman', 'boy'];
    for (let i = 0; i < 8; i++) { const kind = nk[(i + seed) % nk.length]; E.push({k: 'p', x: i * 330 + rnd(i + 80) * 80, y: 960 + rnd(i + 81) * 40, s: 0.85, i: i + 60, kind, v: kind.startsWith('old') ? 0.65 : 0.85}); }
    E.push({k: 'cow', x: 1500, y: 950, s: 0.62, i: 9, v: 0.8});
  }
  E.sort((a, b) => a.y - b.y);
  return <>{E.map((e, n) => { const v = e.v * sp * 2.4 * e.s; const x = (((e.x + x0 + v * f) % W) + W) % W - 300; const key = e.k + n;
    const w = sp > 0 ? 1 : 0;
    switch (e.k) {
      case 'sheep': return <Sheep key={key} x={x} y={e.y} s={e.s} walk={w} c={e.i % 5 ? '#EDE6D6' : '#5A4A3A'} name={'ks' + e.i} />;
      case 'horse': return <Horse key={key} x={x} y={e.y} s={e.s} walk={w} coat={['#7A4A2A', '#2A1E18', '#C8B8A0', '#5A3A26', '#9A6A3A'][e.i % 5]} name={'kh' + e.i} />;
      case 'cow': return <Cow key={key} x={x} y={e.y} s={e.s} walk={w} c={['#7A4A2A', '#3A2A20', '#A0704A'][e.i % 3]} ph={e.i} />;
      case 'camel': return <Camel2 key={key} x={x} y={e.y} s={e.s} walk={w} ph={e.i * 0.7} load={(['yurt', 'felt', 'chest'] as const)[e.i % 3]} c={e.i % 2 ? '#A87A4E' : '#C0905E'} rope={false} facing={1} />;
      case 'rider': { const ps = e.s * 1.12; return <g key={key}><Horse x={x} y={e.y} s={e.s} walk={w} saddle="kz" bridle reins="up" coat="#5A3A26" name={'kr' + e.i} />
        <Folk i={e.i} kind="man" x={x - 18 * e.s} y={e.y - 300 * e.s + 150 * ps} s={ps} pose="ride" yaw={70} shadow={false} A={{sh: 40, el: 50, hand: 'grip'}} B={{sh: 40, el: 50, hand: 'grip'}} emo="calm" /></g>; }
      default: { const kid = e.kind === 'boy' || e.kind === 'girl'; const old = e.kind?.startsWith('old');
        return <Folk key={key} i={e.i} kind={e.kind!} x={x} y={e.y} s={e.s * (kid ? 1 : 1)} pose={sp > 0 ? 'walk' : 'stand'} yaw={50 + rnd(e.i) * 15} walkSp={(old ? 0.09 : kid ? 0.16 : 0.12) * Math.min(1, sp + 0.2)} phase={e.i * 13}
          emo={pick(['calm', 'determined', 'tired', 'warm', 'calm'], rnd(e.i + 3))} head={Math.sin(f * 0.02 + e.i) * 12} pitch={old ? 0.1 : 0}
          A={old ? {sh: 25, el: 15, hand: 'grip'} : undefined} item={old ? <path d="M 0 -20 L 0 150" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" /> : undefined} />; }
    }
  })}</>;
};
