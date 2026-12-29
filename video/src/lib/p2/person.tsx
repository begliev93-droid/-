// p2 адам: дене жан-жаққа бұрылады (yaw), екі қол 3D-бағытпен, тыныс, салмақ ауысуы, сөйлегенде ым-ишара, ерін — дауысқа сай
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {Face, FaceLook, HatL, Emo, emoOf, blendEmo, darken, lighten, spline} from './face';
import {kf, kfLag, KF, fbm, noise, clamp, mix, useSpeech} from './motion';
import {hash} from '../util';

export type Hand2 = 'relax' | 'open' | 'fist' | 'point' | 'palmUp' | 'grip' | 'pinch' | 'chest' | 'hold';
export type Coat2 = {kind: 'shapan' | 'shekpen' | 'ton' | 'shirt' | 'dress' | 'kamzol'; c: string; c2?: string; trim?: string; orn?: string; len?: number; stripes?: string[]; patch?: boolean; mail?: boolean; open?: boolean; sleeve?: 'long' | 'rolled'};
export type Look2 = {face: FaceLook; hat?: HatL; h?: number; head?: number; build?: 'slim' | 'normal' | 'stout' | 'fat' | 'broad' | 'hero';
  coat: Coat2; shirt: string; pants: string; boots: string; barefoot?: boolean; belt?: string; buckle?: string; sash?: string; rings?: string; purse?: string; knife?: boolean; child?: boolean; female?: boolean;
  gear?: {sabre?: string; quiver?: boolean; plates?: string; pauldron?: boolean}}; // 2-маусым: қылыш қынымен, қорамсақ, қаптал сауыт
export type Pose2 = 'stand' | 'walk' | 'run' | 'sitX' | 'sitThrone' | 'kneel' | 'crouch' | 'bow' | 'ride';
export type Arm = {sh?: KF | number; el?: KF | number; ab?: KF | number; hand?: Hand2};
export type PersonP = {look: Look2; x: number; y: number; s?: number; name?: string;
  yaw?: KF | number; head?: KF | number; pitch?: KF | number; roll?: KF | number; lookAt?: number;
  pose?: Pose2; allowBack?: boolean; walkSp?: number; phase?: number; lean?: KF | number; hinge?: number;
  A?: Arm; B?: Arm; // A — көрерменге жақын қол, B — арғы қол
  emo?: string | Partial<Emo> | [number, string | Partial<Emo>][]; voice?: string; gest?: boolean; blink?: boolean | number; hatOff?: KF | number;
  item?: React.ReactNode; itemB?: React.ReactNode; shadow?: boolean};

const rad = (d: number) => (d * Math.PI) / 180;
type Pt = [number, number];
const segP = (p1: Pt, p2: Pt, w1: number, w2: number) => { const dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
  const a = [p1[0] + nx * w1 / 2, p1[1] + ny * w1 / 2], b = [p2[0] + nx * w2 / 2, p2[1] + ny * w2 / 2], c = [p2[0] - nx * w2 / 2, p2[1] - ny * w2 / 2], d = [p1[0] - nx * w1 / 2, p1[1] - ny * w1 / 2];
  return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} A ${w2 / 2} ${w2 / 2} 0 0 0 ${c[0]} ${c[1]} L ${d[0]} ${d[1]} A ${w1 / 2} ${w1 / 2} 0 0 0 ${a[0]} ${a[1]} Z`; };

// ── қол басы (білезіктен, бағыт a° экранда: 0 — төмен)
export const Hand: React.FC<{p: Pt; a: number; kind: Hand2; skin: string; shade: string; s?: number; flip?: boolean; ring?: string}> = ({p, a, kind, skin, shade, s = 1, flip, ring}) => {
  const u = 26 * s; const ink = darken(skin, 0.7); const st = {fill: skin, stroke: ink, strokeWidth: 1.8 * s, strokeLinejoin: 'round' as const};
  const fl = flip ? -1 : 1; const X = (x: number) => x * u * fl, Y = (y: number) => y * u;
  const fing = (x0: number, y0: number, x1: number, y1: number, w = 0.2) => <path d={segP([X(x0), Y(y0)], [X(x1), Y(y1)], w * u, w * 0.82 * u)} {...st} />;
  let b: React.ReactNode;
  const palm = <path d={`M ${X(-0.3)} ${Y(0)} C ${X(-0.36)} ${Y(0.35)} ${X(-0.32)} ${Y(0.75)} ${X(-0.1)} ${Y(0.85)} C ${X(0.15)} ${Y(0.88)} ${X(0.33)} ${Y(0.7)} ${X(0.32)} ${Y(0.3)} L ${X(0.28)} ${Y(0)} Z`} {...st} />;
  switch (kind) {
    case 'open': case 'palmUp': b = <g>{fing(-0.24, 0.75, -0.3, 1.25)}{fing(-0.08, 0.82, -0.1, 1.42)}{fing(0.08, 0.82, 0.1, 1.4)}{fing(0.22, 0.75, 0.3, 1.22)}{palm}{fing(0.28, 0.25, 0.62, 0.72, 0.22)}
      <path d={`M ${X(-0.12)} ${Y(0.35)} Q ${X(0.02)} ${Y(0.6)} ${X(0.2)} ${Y(0.42)}`} stroke={shade} strokeWidth={1.3 * s} fill="none" opacity={0.8} /></g>; break;
    case 'hold': b = <path d={`M ${X(-0.32)} ${Y(0)} C ${X(-0.4)} ${Y(0.4)} ${X(-0.36)} ${Y(0.78)} ${X(-0.05)} ${Y(0.8)} C ${X(0.3)} ${Y(0.82)} ${X(0.4)} ${Y(0.55)} ${X(0.34)} ${Y(0.2)} L ${X(0.28)} ${Y(0)} Z`} {...st} />; break;
    case 'fist': case 'grip': b = <g><path d={`M ${X(-0.32)} ${Y(0)} C ${X(-0.4)} ${Y(0.4)} ${X(-0.36)} ${Y(0.78)} ${X(-0.05)} ${Y(0.8)} C ${X(0.3)} ${Y(0.82)} ${X(0.4)} ${Y(0.55)} ${X(0.34)} ${Y(0.2)} L ${X(0.28)} ${Y(0)} Z`} {...st} />
      {[0.38, 0.52, 0.66].map((y, i) => <path key={i} d={`M ${X(0.02)} ${Y(y)} L ${X(0.32)} ${Y(y + 0.02)}`} stroke={shade} strokeWidth={1.3 * s} />)}
      <path d={`M ${X(0.3)} ${Y(0.18)} Q ${X(0.05)} ${Y(0.3)} ${X(0.02)} ${Y(0.5)}`} stroke={ink} strokeWidth={1.6 * s} fill="none" /></g>; break;
    case 'point': b = <g>{fing(0.12, 0.7, 0.2, 1.48, 0.2)}<path d={`M ${X(-0.32)} ${Y(0)} C ${X(-0.4)} ${Y(0.4)} ${X(-0.36)} ${Y(0.8)} ${X(-0.05)} ${Y(0.82)} C ${X(0.25)} ${Y(0.84)} ${X(0.36)} ${Y(0.55)} ${X(0.33)} ${Y(0.2)} L ${X(0.28)} ${Y(0)} Z`} {...st} />
      {[0.5, 0.64].map((y, i) => <path key={i} d={`M ${X(-0.2)} ${Y(y)} L ${X(0.06)} ${Y(y + 0.02)}`} stroke={shade} strokeWidth={1.3 * s} />)}</g>; break;
    case 'pinch': b = <g>{palm}{fing(0.0, 0.8, 0.18, 1.12, 0.17)}{fing(0.28, 0.3, 0.3, 1.0, 0.19)}</g>; break;
    case 'chest': b = <g>{fing(-0.22, 0.75, -0.28, 1.18)}{fing(-0.08, 0.8, -0.1, 1.3)}{fing(0.08, 0.8, 0.1, 1.28)}{fing(0.2, 0.74, 0.26, 1.12)}{palm}</g>; break;
    default: b = <g>{fing(-0.22, 0.7, -0.24, 1.1)}{fing(-0.08, 0.74, -0.06, 1.22)}{fing(0.08, 0.74, 0.1, 1.2)}{palm}{fing(0.28, 0.22, 0.42, 0.62, 0.21)}
      <path d={`M ${X(-0.2)} ${Y(0.6)} Q ${X(0)} ${Y(0.7)} ${X(0.2)} ${Y(0.6)}`} stroke={shade} strokeWidth={1.2 * s} fill="none" opacity={0.7} /></g>;
  }
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${-a})`}>{b}{ring && <rect x={X(-0.15) - 2.5 * s} y={Y(0.82)} width={5 * s} height={4 * s} rx={1.5 * s} fill={ring} stroke={darken(ring.startsWith('#') ? ring : '#C9A24A', 0.5)} strokeWidth={0.8 * s} />}</g>;
};

// ── «hold»: заттың сабын орап тұрған 4 саусақ + бас бармақ (затты салған соң үстінен салынады)
export const HoldFingers: React.FC<{p: Pt; a: number; skin: string; shade: string; s?: number}> = ({p, a, skin, shade, s = 1}) => {
  const u = 26 * s; const ink = darken(skin, 0.7); const st = {fill: skin, stroke: ink, strokeWidth: 1.6 * s, strokeLinejoin: 'round' as const};
  const X = (x: number) => x * u, Y = (y: number) => y * u;
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${-a})`}>
    {[-0.25, -0.085, 0.08, 0.235].map((x, i) => <g key={i}><path d={segP([X(x), Y(0.28 + Math.abs(x) * 0.15)], [X(x * 1.05), Y(0.74 - Math.abs(x) * 0.12)], 0.19 * u, 0.17 * u)} {...st} />
      <path d={`M ${X(x - 0.07)} ${Y(0.6)} Q ${X(x)} ${Y(0.66)} ${X(x + 0.07)} ${Y(0.6)}`} stroke={shade} strokeWidth={1 * s} fill="none" opacity={0.8} /></g>)}
    <path d={segP([X(0.33), Y(0.12)], [X(0.06), Y(0.42)], 0.22 * u, 0.18 * u)} {...st} />
  </g>; };

// ── ою өрнегі бар жиек (заманауи стиль: өрнек ұсақ, түсі ашық)
const OrnBand: React.FC<{id: string; c: string; orn?: string}> = ({id, c, orn}) => <pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse">
  <rect width={16} height={16} fill={c} />{orn && <path d="M 2 12 Q 2 4 8 4 Q 14 4 14 12 M 5 12 Q 5 7 8 7 Q 11 7 11 12" stroke={orn} strokeWidth={1.5} fill="none" />}</pattern>;

export const Person: React.FC<PersonP> = (p) => {
  const f0 = useCurrentFrame(); const f = f0 + (p.phase ?? 0); const uid = 'p' + useId().replace(/:/g, ''); const Lk = p.look; const F = Lk.face; const h = hash(p.name ?? 'x');
  const v = useSpeech(p.voice); const t = f0;
  // эмоция (уақыт бойынша тегіс ауысу)
  let e: Emo;
  if (Array.isArray(p.emo)) { const ks = p.emo; let i = 0; while (i + 1 < ks.length && f0 >= ks[i + 1][0]) i++; const cur = emoOf(ks[i][1]); const prev = i > 0 ? emoOf(ks[i - 1][1]) : cur; const tt = i > 0 ? clamp((f0 - ks[i][0]) / 9, 0, 1) : 1; e = blendEmo(prev, cur, tt * tt * (3 - 2 * tt)); }
  else e = emoOf(p.emo ?? 'neutral');
  // жанды микро-қимыл
  const pose = p.pose ?? 'stand'; const hs = Lk.h ?? 1; const S = (p.s ?? 1) * hs; const kid = !!Lk.child;
  const yawIn = kf(f0, p.yaw, 35); const yA = Math.abs(yawIn); // ❗ иесінің ережесі: камераға арқамен ЕМЕС — бет/жан (көз, қас, мұрын, ауыз көрінсін)
  const yawRaw = yA > 90 && !p.allowBack ? Math.sign(yawIn) * (90 - (Math.min(180, yA) - 90) * 0.5) : yawIn; const BK = !!p.allowBack && yA > 100; // allowBack — тек алыстағы/аттан арқадан (жорық) // арқадан: силуэт сол, тереңдік реті ауысады
  const yawB = BK ? Math.sign(yawRaw) * (180 - Math.abs(yawRaw)) : clamp(yawRaw, -90, 90); const dir = yawB >= 0 ? 1 : -1; const bA = Math.abs(yawB); const cB = Math.cos(rad(bA)), sB = Math.sin(rad(bA));
  const breathe = Math.sin(t * 0.11 + h * 7) * 1.3; const sway = fbm(t / 70, h * 3) * 3.5; const leanN = fbm(t / 90, h * 5 + 1) * 2;
  const speak = v.speaking ? 1 : 0; const em = v.emph;
  // дене өлшемі
  const bd = Lk.build ?? 'normal'; const bw = {slim: 0.9, normal: 1, stout: 1.08, fat: 1.15, broad: 1.12, hero: 1.26}[bd]; const belly = {slim: 0, normal: 0, stout: 10, fat: 22, broad: 2, hero: 0}[bd];
  const armK = {slim: 0.94, normal: 1, stout: 1.05, fat: 1.1, broad: 1.08, hero: 1.24}[bd]; const waK = bd === 'hero' ? 0.8 : 1; const GR = Lk.gear;
  const headH = 94 * (Lk.head ?? 1) * (kid ? 1.1 : 1); const hu = headH / 2;
  const legK = kid ? 0.62 : 1; const torsoK = kid ? 0.7 : 1;
  const thighL = 104 * legK, shinL = 108 * legK, ankleY = -12;
  // аяқ бұрыштары (жергілікті: оңға қарайды; + алға)
  let thN = 2, knN = 0, thF = -2, knF = 0, hipDrop = 0, tilt = kf(f0, p.lean, 0) + leanN * 0.4, bob = 0; let stance = 9;
  const sp = p.walkSp ?? (pose === 'run' ? 0.3 : 0.17); const ph = f * sp + h * 6;
  if (pose === 'walk') { const s1 = Math.sin(ph), c1 = Math.cos(ph); thN = s1 * 22; thF = -s1 * 22; knN = Math.max(0, -c1) * 34 + 4; knF = Math.max(0, c1) * 34 + 4; bob = -Math.abs(Math.sin(ph)) * 3.5 + 2; tilt += 3; stance = 6; }
  if (pose === 'run') { const s1 = Math.sin(ph), c1 = Math.cos(ph); thN = s1 * 42 + 8; thF = -s1 * 42 + 8; knN = 25 + Math.max(0, -c1) * 75; knF = 25 + Math.max(0, c1) * 75; bob = -Math.abs(Math.sin(ph)) * 9 + 4; tilt += 12; }
  if (pose === 'kneel') { thN = 88; knN = 92; thF = -6; knF = 98; hipDrop = 98 * legK; tilt += 3; }
  if (pose === 'crouch') { thN = 95; knN = 130; thF = 70; knF = 125; hipDrop = 120 * legK; tilt += 18; }
  if (pose === 'sitThrone') { thN = 88; knN = 92; thF = 84; knF = 88; hipDrop = 92 * legK; }
  if (pose === 'ride') { thN = 52; knN = 62; thF = 46; knF = 58; hipDrop = 60 * legK; }
  if (pose === 'sitX') { hipDrop = (thighL + shinL - 18) * 1.0; }
  if (pose === 'bow') { tilt += 12; }
  const hg = p.hinge ?? 0; if (hg && pose === 'stand') { thN += hg * 0.5; thF += hg * 0.5; knN += hg; knF += hg; hipDrop += (thighL + shinL) * (1 - Math.cos(rad(hg * 0.5))); }
  const hipY = ankleY - shinL - thighL + hipDrop + bob; const sx = sway * (pose === 'stand' ? 1 : 0.2);
  // кеуде қималары
  const shY = hipY - 118 * torsoK + breathe * 0.4, chY = hipY - 88 * torsoK, waY = hipY - 42 * torsoK;
  const sw = (kid ? 34 : 46) * bw * (Lk.female ? 0.86 : 1);
  const slice = (hw: number, df: number, db: number) => [-Math.hypot(hw * cB, db * sB), Math.hypot(hw * cB, df * sB)];
  const [shL, shR] = slice(sw, 20, 20), [chL, chR] = slice(sw * 0.97, 26 + belly * 0.3, 22), [waL, waR] = slice(sw * 0.8 * waK + belly * 0.5, 22 + belly, 20), [hiL, hiR] = slice(sw * 0.86 * (bd === 'hero' ? 0.86 : 1) + belly * 0.4, 24 + belly * 0.6, 28);
  const cx = (df: number) => df * sB; // алдыңғы орта сызық
  // иық буындары
  const shN: Pt = [-sw * 0.92 * cB + 4 * sB, shY + 10], shFp: Pt = [sw * 0.92 * cB - 4 * sB, shY + 10];
  // қол: 3D бағыт → экран
  const autoG = (p.gest ?? true) && speak > 0 && !p.A?.sh; const gs = hash((p.name ?? '') + Math.floor(t / 45));
  const armV = (side: 'A' | 'B') => { const A = side === 'A' ? p.A : p.B; const idle = side === 'A' ? 6 : -4;
    let sh = kfLag(f0, A?.sh, idle + noise(t / 60, h * 11 + (side === 'A' ? 0 : 5)) * 3, 2), el = kfLag(f0, A?.el, 16 + noise(t / 80, h * 7) * 5, 4), ab = kf(f0, A?.ab, 6);
    if (pose === 'walk' && A?.sh === undefined) sh = (side === 'A' ? -1 : 1) * Math.sin(ph) * 18 + 4;
    if (pose === 'run' && A?.sh === undefined) { sh = (side === 'A' ? -1 : 1) * Math.sin(ph) * 45; el = 80; }
    if (autoG && side === 'A' && pose !== 'walk') { const base = gs > 0.5 ? 34 : 22; sh = base + fbm(t / 22, h * 2) * 12 + em * 14; el = 62 + fbm(t / 18, h * 4) * 18; ab = 14; }
    if (autoG && side === 'B' && pose !== 'walk' && gs > 0.7) { sh = 18 + fbm(t / 25, h * 6) * 8; el = 45; ab = 10; }
    const hand: Hand2 = A?.hand ?? (autoG && side === 'A' ? (gs > 0.75 ? 'palmUp' : gs > 0.5 ? 'open' : 'relax') : 'relax');
    return {sh, el, ab, hand}; };
  const UA = 84 * (kid ? 0.7 : 1), FA = 76 * (kid ? 0.7 : 1);
  const armP = (side: 'A' | 'B', root: Pt) => { const {sh, el, ab, hand} = armV(side); const latX = side === 'A' ? -cB : cB, latZ = side === 'A' ? sB : -sB;
    const dirv = (a: number) => { const fw = Math.sin(rad(a)) * Math.cos(rad(ab)), lat = Math.sin(rad(ab)), dn = Math.cos(rad(a)) * Math.cos(rad(ab)); return {x: fw * sB + lat * latX, y: dn, z: fw * cB + lat * latZ}; };
    const d1 = dirv(sh), d2 = dirv(sh + el); const e: Pt = [root[0] + d1.x * UA, root[1] + d1.y * UA]; const w: Pt = [e[0] + d2.x * FA, e[1] + d2.y * FA];
    const fa = Math.atan2(d2.x, d2.y) * 180 / Math.PI; return {root, e, w, fa, hand, z: d2.z + d1.z}; };
  const AA = armP('A', shN), AB = armP('B', shFp);
  // аяқтар
  const hipN: Pt = [-sw * 0.42 * cB, hipY], hipF: Pt = [sw * 0.42 * cB, hipY];
  const legP = (root: Pt, th: number, kn: number, out: number) => { const k: Pt = [root[0] + (Math.sin(rad(th)) * sB) * thighL + out * cB, root[1] + Math.cos(rad(th)) * thighL];
    const sa = th - kn; const an: Pt = [k[0] + Math.sin(rad(sa)) * sB * shinL + out * 0.4 * cB, k[1] + Math.cos(rad(sa)) * shinL]; return {root, k, an, sa}; };
  const LN = legP(hipN, thN, knN, -stance * 0.5), LF = legP(hipF, thF, knF, stance * 0.5);
  // түстер
  const C = Lk.coat; const ink = (c: string) => darken(c, 0.62); const lw = 2.2;
  const coatC = C.c; const sleeveC = C.kind === 'kamzol' ? Lk.shirt : C.kind === 'shirt' ? Lk.shirt : coatC;
  const fillOf = (c: string) => C.stripes && c === coatC ? `url(#${uid}str)` : c;
  // етек
  const len = C.len ?? {shapan: 120, shekpen: 150, ton: 165, shirt: 250, dress: 20, kamzol: 245}[C.kind];
  let hemY = -len * legK; if (pose === 'sitThrone' || pose === 'kneel' || pose === 'ride') hemY = Math.min(-6, hemY + hipDrop * 0.9); if (pose === 'sitX') hemY = -4; if (pose === 'crouch') hemY = hipY + 60;
  const hemFront = Math.max(hiR + 14, Math.max(LN.k[0], LF.k[0]) + 22, pose === 'sitThrone' ? Math.max(LN.k[0], LF.k[0]) + 10 : -1e9), hemBack = Math.min(hiL - 12, Math.min(LN.k[0], LF.k[0]) - 22);
  const hemSw = Math.sin(ph) * (pose === 'walk' ? 5 : 1) + sx * 0.3;
  const skirt = C.kind === 'shirt' || C.kind === 'kamzol' ? '' : spline([[waL, waY], [hiL - 4, hipY], [hemBack + hemSw, hemY], [(hemBack + hemFront) / 2 + hemSw, hemY + 6], [hemFront + hemSw, hemY], [hiR + 6, hipY], [waR, waY]], true);
  const torso = spline([[-sw * 0.3 * cB, shY - 6], [shL, shY + 6], [chL, chY], [waL, waY], [hiL * 0.98, hipY + (C.kind === 'shirt' || C.kind === 'kamzol' ? 10 : 0)], [hiR * 0.98, hipY + (C.kind === 'shirt' || C.kind === 'kamzol' ? 10 : 0)], [waR, waY], [chR, chY], [shR, shY + 6], [sw * 0.3 * cB, shY - 6]], true);
  // бас
  const lookYaw = p.lookAt !== undefined ? clamp(Math.sign(p.lookAt - p.x) * 48 * dir - bA, -70, 70) : 0;
  const headRel = kf(f0, p.head, p.lookAt !== undefined ? lookYaw : 0) + noise(t / 50, h * 13) * 4 + speak * noise(t / 14, h * 2) * 5;
  const faceYaw = clamp(bA + headRel, -90, 92); const pitchV = kf(f0, p.pitch, 0) + noise(t / 55, h * 17) * 0.05 + speak * (em * 0.18 + noise(t / 11, h) * 0.06) + (e.gy > 0.6 ? 0.25 : 0);
  const rollV = kf(f0, p.roll, 0) + noise(t / 65, h * 19) * 2.5 + speak * noise(t / 16, h * 3) * 3;
  if (speak) { e = {...e, bi: e.bi + em * 0.35, bo: e.bo + em * 0.25}; }
  // қабақ қағу
  const per = 95 + Math.floor(h * 90); const bph = (f0 + Math.floor(h * 500)) % per; const bl = typeof p.blink === 'number' ? p.blink : p.blink === false ? 0 : bph < 2 ? bph / 2 : bph < 5 ? 1 - (bph - 2) / 3 : 0;
  const neckBase: Pt = [cx(16), shY + 2]; const neckTop: Pt = [cx(12) + (sx * 0.2), shY - 20]; const headC: Pt = [neckTop[0] + 4 * sB, neckTop[1] - hu * 0.9];
  // заттар және сақина
  const skin = F.skin, shade = F.shade;
  const drawArm = (A: ReturnType<typeof armP>, back: boolean, key: string, item?: React.ReactNode) => { const cuff: Pt = [mix(A.e[0], A.w[0], 0.9), mix(A.e[1], A.w[1], 0.9)];
    const sl = [segP(A.root, A.e, 30 * bw * (bd === 'hero' ? 1.12 : 1), 25 * armK), segP(A.e, C.sleeve === 'rolled' ? cuff : A.w, 25 * armK, (C.kind === 'shapan' || C.kind === 'ton' ? 30 : 22) * armK)];
    return <g key={key}>
      {GR?.pauldron && !back && <path d={segP(A.root, [mix(A.root[0], A.e[0], 0.42), mix(A.root[1], A.e[1], 0.42)], 44 * bw, 34 * armK)} fill={`url(#${uid}lam)`} stroke="#1E1A16" strokeWidth={lw} />}
      {C.sleeve === 'rolled' && <path d={segP(cuff, A.w, 17 * armK, 15 * armK)} fill={skin} stroke={darken(skin, 0.7)} strokeWidth={lw} />}
      {sl.map((d, i) => <path key={i} d={d} fill={fillOf(sleeveC)} stroke={ink(sleeveC)} strokeWidth={lw} strokeLinejoin="round" />)}
      {back && sl.map((d, i) => <path key={'s' + i} d={d} fill="#0A0604" opacity={0.18} />)}
      {C.trim && C.kind !== 'shirt' && <path d={segP(A.w, [mix(A.w[0], A.e[0], 0.1), mix(A.w[1], A.e[1], 0.1)], 30, 30)} fill={`url(#${uid}orn)`} stroke={ink(C.trim)} strokeWidth={lw * 0.7} />}
      <Hand p={A.w} a={A.fa} kind={A.hand} skin={skin} shade={shade} s={kid ? 0.75 : 1} flip={false} ring={!back && Lk.rings ? Lk.rings : undefined} />
      {item && <g transform={`translate(${A.w[0]},${A.w[1]}) rotate(${-A.fa}) translate(0,26)`}>{item}</g>}
      {item && A.hand === 'hold' && <HoldFingers p={A.w} a={A.fa} skin={skin} shade={shade} s={kid ? 0.75 : 1} />}
    </g>; };
  const legEl = (L: ReturnType<typeof legP>, back: boolean, key: string) => { const bootTop: Pt = [mix(L.k[0], L.an[0], 0.12), mix(L.k[1], L.an[1], 0.12)];
    const footLen = 34 * (kid ? 0.7 : 1); const fx = footLen * (0.3 + 0.7 * sB);
    // табан білезікке бекітілген (жүгіргенде аяқпен бірге көтеріледі), сирақ бағытымен аздап бұрылады
    const shA = Math.atan2(L.an[0] - L.k[0], L.an[1] - L.k[1]) * 180 / Math.PI; const fA = clamp(-shA * 0.85, -60, 45);
    const footD = `M -9 -6 Q -12 10 -6 11 L ${fx} 11 Q ${fx + 6} 6 ${fx - 4} 2 Q ${fx * 0.4} -6 9 -8 Z`;
    const toes = Lk.barefoot ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={fx - 1 - i * 4.6} cy={8.4 - i * 0.6} rx={3.4 - i * 0.35} ry={3} fill={skin} stroke={darken(skin, 0.7)} strokeWidth={1.2} />) : null;
    const ground = pose === 'sitThrone' || pose === 'kneel' || pose === 'crouch' ? 0 : 0;
    const bc = Lk.barefoot ? skin : Lk.boots;
    return <g key={key}>
      <path d={segP(L.root, L.k, 40 * bw, 30)} fill={Lk.pants} stroke={ink(Lk.pants)} strokeWidth={lw} />
      {Lk.barefoot ? <path d={segP(L.k, L.an, 22, 17)} fill={Lk.pants} stroke={ink(Lk.pants)} strokeWidth={lw} /> : <path d={segP(bootTop, L.an, 28, 22)} fill={bc} stroke={ink(bc)} strokeWidth={lw} />}
      {Lk.barefoot && <path d={segP([mix(L.k[0], L.an[0], 0.75), mix(L.k[1], L.an[1], 0.75)], L.an, 15, 14)} fill={skin} stroke={darken(skin, 0.7)} strokeWidth={lw} />}
      <g transform={`translate(${L.an[0]},${L.an[1]}) rotate(${fA + (ground ? 0 : 0)})`}>
        <path d={footD} fill={bc} stroke={ink(bc)} strokeWidth={lw} strokeLinejoin="round" />{toes}
        {!Lk.barefoot && <path d={`M -8 8 L ${fx - 2} 8`} stroke={darken(bc, 0.8)} strokeWidth={3} />}</g>
      {back && <path d={segP(L.root, L.k, 40 * bw, 30) + segP(bootTop, L.an, 28, 22)} fill="#000" opacity={0.15} />}
    </g>; };
  const sitX = pose === 'sitX' ? (() => { const hF: Pt = [hiR - 14, hipY], hB: Pt = [hiL + 14, hipY - 2]; const fw = clamp(sB * 1.6, 0, 1); const kF: Pt = [hiR + 80 * legK, -22], kB: Pt = [mix(hiL - 6, hiR + 24, fw), -30]; const aF: Pt = [mix(hiL + 30, hiR - 6, fw), -8], aB: Pt = [mix(hiR + 30, hiR + 56, fw), -10];
    const ft = (a: Pt, r: number, k: string) => { const bc = Lk.barefoot ? skin : Lk.boots; return <g key={k} transform={`translate(${a[0]},${a[1]}) rotate(${r})`}><path d="M -14 -9 Q -20 4 -10 9 L 18 8 Q 26 2 18 -6 Q 4 -12 -14 -9 Z" fill={bc} stroke={ink(bc)} strokeWidth={lw} />{Lk.barefoot && [0, 1, 2].map((i) => <ellipse key={i} cx={20 - i * 1.5} cy={-4 + i * 4} rx={3} ry={2.6} fill={skin} stroke={darken(skin, 0.7)} strokeWidth={1} />)}</g>; };
    return <g>
      <path d={segP(hB, kB, 40 * bw, 32)} fill={darken(Lk.pants, 0.12)} stroke={ink(Lk.pants)} strokeWidth={lw} />
      <path d={segP(kB, aB, 30, 22)} fill={darken(Lk.pants, 0.12)} stroke={ink(Lk.pants)} strokeWidth={lw} />{ft(aB, -8, 'fb')}
      <path d={segP(hF, kF, 42 * bw, 32)} fill={Lk.pants} stroke={ink(Lk.pants)} strokeWidth={lw} />
      <path d={segP(kF, aF, 30, 22)} fill={Lk.pants} stroke={ink(Lk.pants)} strokeWidth={lw} />{ft(aF, 172, 'ff')}
    </g>; })() : null;
  const purse = Lk.purse ? <g transform={`translate(${mix(waL, waR, 0.25)},${waY + 6})`}><path d="M -10 0 Q -16 22 -4 30 Q 8 34 14 22 Q 16 8 8 0 Z" fill={Lk.purse} stroke={ink(Lk.purse)} strokeWidth={lw} /><path d="M -9 3 Q 0 8 9 3" stroke={darken(Lk.purse, 0.5)} strokeWidth={2} fill="none" /></g> : null;
  const tilted = (n: React.ReactNode) => <g transform={`rotate(${tilt},0,${hipY})`}>{n}</g>;
  const coatOpen = C.kind === 'shapan' || C.kind === 'ton' || C.kind === 'kamzol';
  const fc = cx(22 + belly * 0.6);
  return <g transform={`translate(${p.x + sx * 0.0},${p.y}) scale(${S * dir},${S})`}>
    <defs>
      <OrnBand id={`${uid}orn`} c={C.trim ?? coatC} orn={C.orn} />
      {(GR?.plates || GR?.pauldron) && <pattern id={`${uid}lam`} width={13} height={15} patternUnits="userSpaceOnUse"><rect width={13} height={15} fill={GR?.plates ?? '#7A8088'} /><rect x={1} y={1} width={11} height={12} rx={3} fill={lighten(GR?.plates ?? '#7A8088', 0.18)} stroke={darken(GR?.plates ?? '#7A8088', 0.5)} strokeWidth={1.2} /><circle cx={6.5} cy={4} r={1.3} fill="#D8B860" /><path d="M 0 14.5 L 13 14.5" stroke="#5A2A1A" strokeWidth={1.6} /></pattern>}
      {C.mail && <defs><pattern id={`${uid}ml`} width={9} height={8} patternUnits="userSpaceOnUse"><circle cx={4.5} cy={4} r={3.2} fill="none" stroke="#C8D0D8" strokeWidth={1.3} opacity={0.75} /><circle cx={0} cy={0} r={3.2} fill="none" stroke="#5A626C" strokeWidth={1.1} opacity={0.6} /></pattern></defs>}
      {C.stripes && <pattern id={`${uid}str`} width={C.stripes.length * 7} height={40} patternUnits="userSpaceOnUse">{C.stripes.map((c, i) => <rect key={i} x={i * 7} width={7} height={40} fill={c} />)}</pattern>}
      <linearGradient id={`${uid}sh`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.0} /><stop offset="0.55" stopColor="#000" stopOpacity={0.0} /><stop offset="1" stopColor="#000" stopOpacity={0.22} /></linearGradient>
      <linearGradient id={`${uid}hl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF" stopOpacity={0.14} /><stop offset="0.5" stopColor="#FFF" stopOpacity={0} /></linearGradient>
    </defs>
    {(p.shadow ?? true) && <ellipse cx={0} cy={2} rx={pose === 'sitX' ? 95 : 60 * bw} ry={9} fill="rgba(10,6,2,0.22)" />}
    {tilted(<>
      <g transform={`rotate(${hg},0,${hipY})`}>{BK ? drawArm(AA, true, 'aa', p.item) : drawArm(AB, true, 'ab', p.itemB)}</g>
      {pose === 'sitX' ? sitX : BK ? <>{legEl(LN, true, 'ln')}{legEl(LF, false, 'lf')}</> : <>{legEl(LF, true, 'lf')}{legEl(LN, false, 'ln')}</>}
      {GR?.quiver && <g transform={`translate(${hiL + 6},${waY + 4}) rotate(-28)`}><path d="M -14 0 L 14 0 L 12 120 Q 0 132 -12 120 Z" fill="#6A3A1E" stroke="#2A160A" strokeWidth={lw} /><path d="M -14 18 L 14 18 M -13 84 L 13 84" stroke="#C8A04A" strokeWidth={3} />
        {[-8, -2, 4, 10].map((dx, i) => <g key={i}><path d={`M ${dx} 0 L ${dx - 2} -56`} stroke="#8A6A3A" strokeWidth={2.4} /><path d={`M ${dx - 2} -56 l -5 -16 l 5 6 l 5 -6 Z`} fill={i % 2 ? '#E8E0CC' : '#3A3430'} stroke="#1E1A16" strokeWidth={0.8} /></g>)}</g>}
      {skirt && <g transform={`rotate(${hg * 0.45},0,${hipY})`}><path d={skirt} fill={fillOf(coatC)} stroke={ink(coatC)} strokeWidth={lw} strokeLinejoin="round" />
        <clipPath id={`${uid}sk`}><path d={skirt} /></clipPath>
        <g clipPath={`url(#${uid}sk)`}>
          <rect x={-200} y={waY} width={400} height={-waY} fill={`url(#${uid}sh)`} />
          {!BK && coatOpen && C.c2 && <path d={`M ${fc} ${waY} L ${fc + 14} ${waY} L ${hemFront + hemSw + 4} ${hemY + 10} L ${hemFront + hemSw - 22} ${hemY + 10} Z`} fill={C.c2} />}
          {C.trim && <path d={`M ${hemBack - 20} ${hemY - 8} Q ${(hemBack + hemFront) / 2} ${hemY - 2} ${hemFront + 20} ${hemY - 8} L ${hemFront + 20} ${hemY + 12} L ${hemBack - 20} ${hemY + 12} Z`} fill={`url(#${uid}orn)`} />}
          {!BK && coatOpen && C.trim && <path d={`M ${fc} ${waY} L ${hemFront + hemSw - 18} ${hemY + 8}`} stroke={`url(#${uid}orn)`} strokeWidth={9} />}
          {C.mail && <rect x={-200} y={waY} width={400} height={-waY + 20} fill={`url(#${uid}ml)`} />}
          {C.patch && <g><rect x={hemBack + 20} y={hemY - 60} width={20} height={18} fill={darken(coatC, 0.2)} stroke={lighten(coatC, 0.4)} strokeWidth={1.2} strokeDasharray="3 2" transform={`rotate(-7,${hemBack + 20},${hemY - 60})`} /></g>}
        </g>
        {!BK && coatOpen && <path d={`M ${fc} ${waY} L ${hemFront + hemSw - 20} ${hemY + 4}`} stroke={ink(coatC)} strokeWidth={lw * 0.8} />}
      </g>}
      <g transform={`translate(${sx * 0.5},0) rotate(${leanN * 0.3 + (pose === 'walk' ? 2 : 0) + hg},0,${hipY})`}>
        <path d={torso} fill={fillOf(coatC === Lk.shirt && C.kind === 'shirt' ? Lk.shirt : C.kind === 'kamzol' ? Lk.shirt : coatC)} stroke={ink(coatC)} strokeWidth={lw} strokeLinejoin="round" />
        <clipPath id={`${uid}to`}><path d={torso} /></clipPath>
        <g clipPath={`url(#${uid}to)`}>
          <rect x={-120} y={shY - 20} width={240} height={hipY - shY + 30} fill={`url(#${uid}sh)`} />
          <rect x={-120} y={shY - 20} width={240} height={hipY - shY + 30} fill={`url(#${uid}hl)`} />
          {C.kind === 'kamzol' && <path d={spline([[shL * 0.95, shY + 4], [chL * 0.98, chY], [waL, waY + 30], [waR, waY + 30], [chR * 0.98, chY], [shR * 0.95, shY + 4]], true)} fill={coatC} stroke={ink(coatC)} strokeWidth={lw} />}
          {/* жаға және ашық кеуде */}
          {!BK && <path d={`M ${cx(18) - 13} ${shY - 6} L ${cx(18) + 13} ${shY - 6} L ${cx(22) + 2} ${shY + 34} Z`} fill={Lk.shirt} stroke={ink(Lk.shirt)} strokeWidth={lw * 0.7} />}
          {BK && <path d={`M ${cx(-18)} ${shY + 4} L ${cx(-20)} ${waY - 10}`} stroke={ink(coatC)} strokeWidth={lw * 0.8} opacity={0.5} />}
          {!BK && coatOpen && C.c2 && <path d={`M ${cx(20) + 6} ${shY - 4} L ${cx(22) + 14} ${shY + 40} L ${fc + 14} ${waY} L ${fc + 4} ${waY} L ${cx(22) + 2} ${shY + 34} Z`} fill={C.c2} />}
          {!BK && C.trim && coatOpen && <path d={`M ${cx(18) - 15} ${shY - 6} L ${cx(22) + 1} ${shY + 34} L ${fc} ${waY + 4}`} stroke={`url(#${uid}orn)`} strokeWidth={9} fill="none" />}
          {!BK && C.kind === 'ton' && <path d={`M ${cx(18) - 22} ${shY - 8} Q ${cx(20) - 6} ${shY + 40} ${fc - 2} ${waY + 4} L ${fc + 10} ${waY + 4} Q ${cx(22) + 10} ${shY + 30} ${cx(18) + 14} ${shY - 8} Z`} fill={C.c2 ?? '#E8DCC0'} stroke={ink(C.c2 ?? '#E8DCC0')} strokeWidth={lw * 0.7} />}
          {C.mail && <rect x={-120} y={shY - 10} width={240} height={hipY - shY + 20} fill={`url(#${uid}ml)`} />}
          {GR?.plates && <rect x={-120} y={shY + 8} width={240} height={waY - shY - 4} fill={`url(#${uid}lam)`} />}
          {!BK && bd === 'hero' && <g fill="none" stroke="#000" opacity={0.16} strokeWidth={3}><path d={`M ${cx(26) - 6} ${chY - 8} Q ${cx(10)} ${chY + 14} ${chL * 0.7} ${chY - 2}`} /><path d={`M ${cx(26) + 2} ${chY - 6} Q ${cx(30) + 18} ${chY + 12} ${chR * 0.8} ${chY - 6}`} /></g>}
          {C.patch && <rect x={chL + 14} y={chY} width={16} height={14} fill={darken(coatC, 0.15)} stroke={lighten(coatC, 0.4)} strokeWidth={1.2} strokeDasharray="3 2" />}
          {!BK && C.kind === 'shirt' && <path d={`M ${cx(22)} ${shY + 30} L ${cx(22)} ${waY}`} stroke={darken(Lk.shirt, 0.35)} strokeWidth={1.4} />}
        </g>
        {Lk.belt && <g><path d={`M ${waL - 2} ${waY - 9} L ${waR + 2} ${waY - 9} L ${waR + 2} ${waY + 7} L ${waL - 2} ${waY + 7} Z`} fill={Lk.belt} stroke={ink(Lk.belt)} strokeWidth={lw * 0.8} />
          {!BK && Lk.buckle && <rect x={fc - 9} y={waY - 12} width={18} height={22} rx={4} fill={Lk.buckle} stroke={ink(Lk.buckle)} strokeWidth={1.6} />}
          {Lk.buckle && [0.2, 0.45, 0.8].map((k, i) => <circle key={i} cx={mix(waL, waR, k)} cy={waY - 1} r={3} fill={Lk.buckle} stroke={ink(Lk.buckle!)} strokeWidth={0.8} />)}</g>}
        {Lk.sash && <path d={`M ${waL - 2} ${waY - 12} L ${waR + 2} ${waY - 12} L ${waR + 2} ${waY + 10} L ${waL - 2} ${waY + 10} Z M ${fc} ${waY} l 6 36 l -10 4 Z`} fill={Lk.sash} stroke={ink(Lk.sash)} strokeWidth={lw * 0.8} />}
        {Lk.knife && <path d={`M ${mix(waL, waR, 0.7)} ${waY + 4} l 6 40 l -6 2 Z`} fill="#4A3424" stroke="#1E140C" strokeWidth={1.4} />}
        {purse}
        {GR?.sabre && <g transform={`translate(${mix(waL, waR, 0.55)},${waY + 6}) rotate(${30 - kf(f0, p.lean, 0) * 0.5})`}><path d="M -5 0 Q 0 110 -14 196 L -2 200 Q 14 110 7 0 Z" fill={GR.sabre} stroke="#140C08" strokeWidth={lw} />
          {[18, 92, 186].map((yy, i) => <path key={i} d={`M -7 ${yy} L 9 ${yy - 2}`} stroke="#D8B860" strokeWidth={5} strokeLinecap="round" />)}
          <path d="M -12 -4 L 14 -6" stroke="#C8A04A" strokeWidth={6} strokeLinecap="round" /><path d="M 1 -6 Q -2 -30 6 -46" stroke="#3A2418" strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={7} cy={-48} r={5} fill="#C8A04A" stroke="#140C08" strokeWidth={1.2} /></g>}
        {/* мойын */}
        <path d={segP(neckBase, neckTop, 28 * (kid ? 0.8 : 1) * (bd === 'fat' ? 1.2 : bd === 'hero' ? 1.22 : 1), 23 * (kid ? 0.8 : 1) * (bd === 'hero' ? 1.15 : 1))} fill={skin} stroke={darken(skin, 0.7)} strokeWidth={lw} />
        <path d={`M ${neckTop[0] - 11} ${neckTop[1] + 2} L ${neckTop[0] + 12} ${neckTop[1] + 2} L ${neckTop[0] + 10} ${neckTop[1] + 14} L ${neckTop[0] - 11} ${neckTop[1] + 18} Z`} fill={shade} opacity={0.5} />
        {/* жаға мойынды орап тұрады: мойын түбі киімнің ішіне кіреді */}
        {C.kind !== 'ton' && <path d={`M ${neckBase[0] - 19 * (0.55 + 0.45 * cB)} ${shY - 3} Q ${neckBase[0]} ${shY + 7} ${neckBase[0] + 19 * (0.55 + 0.45 * cB)} ${shY - 3} L ${neckBase[0] + 21 * (0.55 + 0.45 * cB)} ${shY + 3} Q ${neckBase[0]} ${shY + 15} ${neckBase[0] - 21 * (0.55 + 0.45 * cB)} ${shY + 3} Z`} fill={Lk.shirt} stroke={ink(Lk.shirt)} strokeWidth={lw * 0.8} />}
        {C.kind === 'ton' && <path d={spline([[-sw * 0.6 * cB - 6, shY + 4], [cx(18) - 24, shY - 14], [cx(18) + 18, shY - 12], [sw * 0.6 * cB + 6, shY + 4], [cx(18), shY + 14]], true)} fill={C.c2 ?? '#E8DCC0'} stroke={ink(C.c2 ?? '#E8DCC0')} strokeWidth={lw} />}
        <g transform={`translate(${headC[0]},${headC[1]}) rotate(${rollV},0,${hu * 0.9})`}>
          <Face L={F} e={e} v={v} yaw={faceYaw} pitch={pitchV} blink={bl} hu={hu} id={uid + 'f'} hat={Lk.hat} t={t} hatOff={kf(f0, p.hatOff, 0)} back={BK} />
        </g>
      </g>
      <g transform={`rotate(${hg},0,${hipY})`}>{BK ? drawArm(AB, false, 'ab', p.itemB) : drawArm(AA, false, 'aa', p.item)}</g>
    </>)}
  </g>;
};
