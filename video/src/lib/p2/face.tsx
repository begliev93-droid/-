// p2 бас: 3D-проекция (бас жан-жаққа бұрылады), нақты бет: көз (қарашық, қабақ), қас, мұрын, құлақ, ерін, әжім, қызару
// Бас бірлігі: иектен төбеге дейін 2 (y: −1 төбе, +1 иек). yaw: градус (+ → экранның оң жағына қарайды). pitch: + → төмен.
import React from 'react';
import {clamp, mix} from './motion';
import type {Viseme} from './motion';

export type FaceLook = {
  skin: string; shade: string; lip: string; iris?: string; hair: string; brow?: string; beardC?: string;
  jaw?: number; cheek?: number; chin?: number; long?: number; crown?: number;
  nose?: 'straight' | 'aquiline' | 'button' | 'broad' | 'long' | 'hooked'; noseSize?: number;
  eye?: 'almond' | 'narrow' | 'round' | 'hooded'; eyeSize?: number; eyeGap?: number; eyeTilt?: number;
  browW?: number; browShape?: 'straight' | 'arched' | 'bushy' | 'thin';
  lips?: number; mouthW?: number; ears?: number;
  age?: number; // 0 жас … 1 қарт (әжім)
  beard?: 'none' | 'stubble' | 'mustache' | 'thinMust' | 'goatee' | 'short' | 'full' | 'long' | 'wisp' | 'chin';
  hairStyle?: 'short' | 'bald' | 'long' | 'braids' | 'bun' | 'shaved';
  cheekFat?: number; doubleChin?: boolean; mole?: boolean; scar?: boolean; freckles?: boolean;
};
export type Emo = {bi: number; bo: number; knit: number; lid: number; low: number; sm: number; jaw: number; wide: number; press: number; sneer: number;
  blush: number; pale: number; tear: number; sweat: number; gx: number; gy: number; asym: number; squint: number};
export const E0: Emo = {bi: 0, bo: 0, knit: 0, lid: 1, low: 0, sm: 0, jaw: 0, wide: 0, press: 0, sneer: 0, blush: 0, pale: 0, tear: 0, sweat: 0, gx: 0, gy: 0, asym: 0, squint: 0};
export const EMO: Record<string, Partial<Emo>> = {
  neutral: {}, calm: {sm: 0.15, lid: 0.9}, smile: {sm: 0.6, low: 0.3}, warm: {sm: 0.42, low: 0.25, lid: 0.88, bi: 0.15},
  joy: {sm: 0.85, jaw: 0.22, low: 0.5, bi: 0.2}, laugh: {sm: 1, jaw: 0.55, low: 0.8, lid: 0.45, bi: 0.15, blush: 0.25},
  sad: {bi: 0.8, bo: -0.4, sm: -0.5, lid: 0.78, gy: 0.35}, cry: {bi: 1, bo: -0.5, sm: -0.75, lid: 0.55, tear: 1, jaw: 0.18, blush: 0.35, gy: 0.3},
  angry: {knit: 1, bi: -0.8, bo: 0.25, lid: 1.08, sm: -0.4, press: 0.6, blush: 0.35}, rage: {knit: 1, bi: -1, bo: 0.3, jaw: 0.5, wide: 0.6, sm: -0.3, blush: 0.65, lid: 1.18},
  shock: {bi: 0.9, bo: 0.9, lid: 1.3, jaw: 0.6, wide: -0.35}, scared: {bi: 1, bo: 0.2, knit: 0.5, lid: 1.25, jaw: 0.25, wide: 0.6, sm: -0.3, pale: 0.55},
  ashamed: {bi: 0.55, bo: -0.25, lid: 0.55, gy: 0.95, gx: -0.25, sm: -0.25, press: 0.5, blush: 0.95},
  embarrassed: {blush: 0.75, sm: 0.3, lid: 0.7, gy: 0.5, bi: 0.4, bo: -0.1},
  sly: {sm: 0.35, sneer: 0.55, lid: 0.68, bo: 0.3, knit: 0.15, gx: 0.35, asym: 0.6}, stern: {knit: 0.55, bi: -0.35, press: 0.4, sm: -0.15, lid: 0.9},
  greedy: {sm: 0.55, lid: 0.78, sneer: 0.3, bo: 0.15, low: 0.3, squint: 0.3}, think: {bi: 0.2, asym: 0.5, gx: 0.45, gy: -0.55, press: 0.3, lid: 0.9},
  suspicious: {knit: 0.45, lid: 0.62, sneer: 0.2, squint: 0.4, asym: 0.3}, pleading: {bi: 0.95, bo: -0.3, lid: 1.06, sm: -0.2, jaw: 0.14},
  proud: {lid: 0.74, sm: 0.25, bo: 0.1, gy: 0.1}, disgust: {sneer: 0.85, knit: 0.5, sm: -0.4, lid: 0.7, squint: 0.4},
  flustered: {bi: 0.75, knit: 0.3, lid: 1.15, sm: -0.3, jaw: 0.16, sweat: 1, blush: 0.55}, caught: {pale: 0.75, sweat: 1, bi: 0.65, lid: 1.12, jaw: 0.2, sm: -0.35},
  surprised: {bi: 0.7, bo: 0.7, lid: 1.2, jaw: 0.3}, determined: {knit: 0.35, bi: -0.2, press: 0.45, lid: 0.95, sm: 0.05},
  worried: {bi: 0.85, knit: 0.45, lid: 1.05, sm: -0.3, press: 0.3, gy: 0.1},
  tired: {lid: 0.6, bi: 0.3, sm: -0.2, gy: 0.2}, moved: {bi: 0.7, bo: -0.2, sm: 0.35, lid: 0.8, tear: 0.7, blush: 0.3},
};
export const emoOf = (name: string | Partial<Emo>): Emo => ({...E0, ...(typeof name === 'string' ? EMO[name] ?? {} : name)});
export const blendEmo = (a: Emo, b: Emo, t: number): Emo => { const o = {...a}; (Object.keys(a) as (keyof Emo)[]).forEach((k) => { o[k] = mix(a[k], b[k], t); }); return o; };

export type HatKind = 'none' | 'borik' | 'tymaq' | 'kalpak' | 'takiya' | 'salde' | 'kimeshek' | 'jaulyq' | 'saukele' | 'dulga' | 'oirat' | 'bandage';
export type HatL = {kind: HatKind; c: string; c2?: string; fur?: string; trim?: string; tall?: number; uki?: boolean; jewel?: string; flaps?: 'up' | 'down'};

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
// көлденең қималар: [y, жартылай ен, алдыңғы тереңдік (+), артқы тереңдік (+/−)]
const baseSlices = (L: FaceLook): [number, number, number, number][] => { const j = L.jaw ?? 1, c = L.cheek ?? 1, ch = L.chin ?? 1, cr = L.crown ?? 1, cf = L.cheekFat ?? 0;
  return [[-1.0, 0.04, 0, 0], [-0.95, 0.34 * cr, 0, 0.3], [-0.84, 0.53 * cr, 0, 0.3], [-0.64, 0.67, 0, 0.26], [-0.4, 0.735, 0, 0.2], [-0.15, 0.755, 0.02, 0.14],
    [0.1, 0.745 * mix(1, c, 0.5), 0.04, 0.02], [0.34, 0.705 * c + cf * 0.05, 0.06, -0.25], [0.55, 0.66 * j + cf * 0.07, 0.08, -0.5], [0.74, 0.57 * j + cf * 0.05, 0.1, -0.75], [0.89, 0.42 * ch * mix(1, j, 0.6), 0.13, -0.9], [1.0, 0.2 * ch * j, 0.12, -1]]; };
const lerpSl = (S: [number, number, number, number][], y: number) => { if (y <= S[0][0]) return S[0]; for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const a = S[i - 1], b = S[i], t = (y - a[0]) / (b[0] - a[0]); return [y, mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)] as [number, number, number, number]; } return S[S.length - 1]; };

// жұмсақ жол: Catmull-Rom → кубтық Безье
export const spline = (pts: [number, number][], close = false) => { const n = pts.length; if (n < 2) return ''; let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  const g = (i: number) => close ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  for (let i = 0; i < (close ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (close ? ' Z' : ''); };
export const darken = (hex: string, k = 0.45) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; const t = [r, g, b].map((v) => Math.round(v * (1 - k) + 26 * k)); return `rgb(${t[0]},${t[1]},${t[2]})`; };
export const lighten = (hex: string, k = 0.3) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; const t = [r, g, b].map((v) => Math.round(v + (255 - v) * k)); return `rgb(${t[0]},${t[1]},${t[2]})`; };

export type FaceP = {L: FaceLook; e: Emo; v: Viseme; yaw: number; pitch?: number; blink?: number; hu: number; id: string; hat?: HatL; t?: number; hatOff?: number; back?: boolean};

export const Face: React.FC<FaceP> = ({L, e, v, yaw, pitch = 0, blink = 0, hu, id, hat, t = 0, hatOff = 0, back = false}) => {
  const S = baseSlices(L); const long = L.long ?? 1; const th = clamp(yaw, -95, 95); const sT = Math.sin(rad(th)), cT = Math.cos(rad(th));
  const R = (y: number, ang: number) => { const s = lerpSl(S, y); const fr = Math.max(0, Math.cos(rad(ang))); return s[1] * (1 + s[2] * fr * fr); };
  // беттегі нүкте (биіктік y, азимут ang°, шығыңқы prot) → экран px
  const P = (y: number, ang: number, prot = 0): [number, number] => { const a = clamp(ang + th, -90, 90); const vis = Math.cos(rad(ang + th)); return [(R(y, ang) + prot) * Math.sin(rad(a)) * hu, (y * long + pitch * 0.2 * Math.max(0, vis)) * hu]; };
  const Q = (x: number, y: number, prot = 0) => P(y, deg(Math.asin(clamp(x / Math.max(0.05, R(y, 0)), -1, 1))), prot);
  const visA = (ang: number) => Math.cos(rad(ang + th));
  // силуэт
  const edges = (y: number) => { const s = lerpSl(S, y); const fw = s[1] * Math.hypot(cT, (1 + s[2]) * sT), bw = s[1] * Math.hypot(cT, Math.max(0.05, 1 + s[3]) * sT);
    return th >= 0 ? [-bw, fw] : [-fw, bw]; };
  const ys = [-1, -0.97, -0.9, -0.8, -0.65, -0.45, -0.25, -0.05, 0.15, 0.35, 0.52, 0.68, 0.8, 0.9, 0.96, 1.0];
  const right = ys.map((y) => [edges(y)[1] * hu, y * long * hu] as [number, number]); const left = ys.slice().reverse().map((y) => [edges(y)[0] * hu, y * long * hu] as [number, number]);
  const sil = spline([...right.slice(1, -1), [ (edges(1)[0] + edges(1)[1]) / 2 * hu + sT * 0.05 * hu, 1.0 * long * hu], ...left.slice(1, -1), [(edges(-1)[0] + edges(-1)[1]) / 2 * hu, -1 * long * hu]], true);
  const INK = darken(L.skin, 0.72); const lw = 0.055 * hu; const st = {stroke: INK, strokeWidth: lw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const hairC = L.hair, browC = L.brow ?? L.hair, beardC = L.beardC ?? L.hair; const age = L.age ?? 0;
  const ids = (k: string) => `${id}${k}`;

  // ── құлақ
  const ear = (s: 1 | -1) => { const ang = s * 96; const a = ang + th; const c = Math.cos(rad(a)); if (c < -0.35) return {front: false, el: null};
    const sz = 0.2 * (L.ears ?? 1); const [x, y] = P(0.12, ang, 0.02); const wv = (0.1 + 0.16 * Math.max(0, c)) * hu * (L.ears ?? 1); const out = Math.sign(Math.sin(rad(a))) || s;
    const cx = x + out * (c < 0.25 ? wv * 0.35 : -wv * 0.2);
    const d = spline([[cx - out * wv * 0.5, y - sz * 1.15 * hu], [cx + out * wv * 0.45, y - sz * 1.05 * hu], [cx + out * wv * 0.7, y - sz * 0.3 * hu], [cx + out * wv * 0.35, y + sz * 0.6 * hu], [cx - out * wv * 0.05, y + sz * 1.05 * hu], [cx - out * wv * 0.5, y + sz * 0.6 * hu]], true);
    const inner = spline([[cx - out * wv * 0.15, y - sz * 0.75 * hu], [cx + out * wv * 0.35, y - sz * 0.6 * hu], [cx + out * wv * 0.35, y + sz * 0.1 * hu], [cx + out * wv * 0.05, y + sz * 0.45 * hu]]);
    return {front: c >= 0.25, el: <g key={'ear' + s}><path d={d} fill={L.skin} {...st} /><path d={inner} stroke={L.shade} strokeWidth={lw * 1.1} fill="none" opacity={0.9} />
      {e.blush > 0.3 && <path d={d} fill="#D9453E" opacity={(e.blush - 0.3) * 0.6} />}</g>}; };
  const earL = ear(-1), earR = ear(1);

  // ── көз
  const eyeAng = 31 * (L.eyeGap ?? 1); const eS = L.eyeSize ?? 1; const shp = L.eye ?? 'almond';
  const ehK = {almond: 0.95, narrow: 0.72, round: 1.15, hooded: 0.82}[shp]; const tilt = (L.eyeTilt ?? (shp === 'narrow' ? 0.5 : 0.25));
  const eye = (s: 1 | -1) => { const ang = s * eyeAng; const vis = visA(ang); if (vis < 0.1) return null;
    const k = Math.pow(clamp(vis, 0, 1), 0.8); const [cx, cy] = P(0.02, ang, 0); const ew = 0.185 * eS * hu, eh = 0.125 * eS * ehK * hu;
    const open = clamp(e.lid * (1 - blink) * (1 - e.squint * 0.35), 0, 1.35); const low = clamp(e.low + e.squint * 0.5, 0, 1);
    const xi = cx - s * ew * k, xo = cx + s * ew * k; const yi = cy + eh * 0.1, yo = cy - eh * tilt * 0.6;
    const pk = mix(xi, xo, 0.42); const upY = cy - eh * open * 1.3 - (open > 1 ? (open - 1) * eh : 0); const loY = cy + eh * (0.8 - low * 0.6) * (open < 0.15 ? 0.3 : 1);
    const lowLine = `M ${xi} ${yi} Q ${mix(xi, xo, 0.5)} ${loY + eh * 0.2} ${xo} ${yo}`;
    if (open < 0.12) { const curve = low > 0.5 ? -eh * 0.55 : eh * 0.25;
      return <g key={'eye' + s}><path d={`M ${xi} ${yi} Q ${mix(xi, xo, 0.5)} ${cy + curve} ${xo} ${yo}`} stroke={INK} strokeWidth={lw * 1.5} fill="none" strokeLinecap="round" />
        {age > 0.3 && <path d={`M ${xo + s * 2} ${yo + eh * 0.2} l ${s * eh * 0.6} ${eh * 0.3} M ${xo + s * 2} ${yo + eh * 0.6} l ${s * eh * 0.55} ${eh * 0.05}`} stroke={L.shade} strokeWidth={lw * 0.7} opacity={0.7} />}</g>; }
    const upper = `M ${xi} ${yi} C ${mix(xi, pk, 0.4)} ${mix(yi, upY, 0.9)} ${mix(pk, xo, 0.3)} ${upY} ${xo} ${yo}`;
    const shape = `${upper} Q ${mix(xi, xo, 0.5)} ${loY} ${xi} ${yi} Z`;
    const ir = 0.5 * ew * 0.82; const gx = (e.gx * 0.5 + (Math.abs(th) > 40 ? 0 : 0)) * ew * k, gy = e.gy * eh * 0.45;
    const icx = mix(xi, xo, 0.5) + gx, icy = cy + gy + eh * 0.05;
    const crease = `M ${xi + s * ew * 0.1 * k} ${yi - eh * 0.55} C ${mix(xi, pk, 0.4)} ${upY - eh * 0.75} ${mix(pk, xo, 0.3)} ${upY - eh * 0.7} ${xo + s * ew * 0.05} ${yo - eh * 0.45}`;
    return <g key={'eye' + s}>
      <clipPath id={ids('ec' + s)}><path d={shape} /></clipPath>
      <path d={shape} fill={e.tear > 0.3 ? '#F6F2EE' : '#F3EDE6'} />
      <g clipPath={`url(#${ids('ec' + s)})`}>
        <ellipse cx={icx} cy={icy} rx={ir * k * 0.95 + ir * 0.05} ry={ir} fill={`url(#${ids('ir')})`} />
        <ellipse cx={icx} cy={icy} rx={ir * 0.46 * (k * 0.9 + 0.1)} ry={ir * 0.46 * (e.lid > 1.15 ? 0.8 : 1)} fill="#0C0806" />
        <circle cx={icx - ir * 0.32} cy={icy - ir * 0.38} r={ir * 0.24} fill="#FFFFFF" opacity={0.95} />
        <circle cx={icx + ir * 0.3} cy={icy + ir * 0.3} r={ir * 0.1} fill="#FFFFFF" opacity={0.7} />
        <path d={`${upper} L ${xo} ${yo - eh} L ${xi} ${yi - eh} Z`} fill="rgba(60,30,20,0.18)" transform={`translate(0,${eh * 0.12})`} opacity={0.6} />
        {e.tear > 0.2 && <path d={`M ${xi} ${loY - 2} Q ${mix(xi, xo, 0.5)} ${loY + eh * 0.3} ${xo} ${loY - 2}`} stroke="#BFE4F2" strokeWidth={lw * 1.6} fill="none" opacity={e.tear * 0.8} />}
      </g>
      {shp !== 'narrow' && shp !== 'hooded' && <path d={crease} stroke={L.shade} strokeWidth={lw * 0.9} fill="none" opacity={0.85} />}
      {(shp === 'narrow' || shp === 'hooded') && <path d={crease} stroke={L.shade} strokeWidth={lw * 0.7} fill="none" opacity={0.4} transform={`translate(0,${eh * 0.25})`} />}
      <path d={lowLine} stroke={L.shade} strokeWidth={lw * 0.8} fill="none" opacity={0.75} transform={`translate(0,${-eh * 0.18})`} />
      <path d={upper} stroke={INK} strokeWidth={lw * 1.55} fill="none" strokeLinecap="round" />
      <path d={`M ${xo} ${yo} l ${s * ew * 0.16 * k} ${-eh * 0.22}`} stroke={INK} strokeWidth={lw * 1.2} strokeLinecap="round" />
      {(age > 0.25 || low > 0.5) && <path d={`M ${xi + s * ew * 0.2 * k} ${loY + eh * 0.55} Q ${mix(xi, xo, 0.5)} ${loY + eh * 0.95} ${xo - s * ew * 0.1 * k} ${loY + eh * 0.45}`} stroke={L.shade} strokeWidth={lw * 0.8} fill="none" opacity={0.55 + age * 0.3} />}
      {age > 0.35 && <path d={`M ${xo + s * ew * 0.2 * k} ${yo} l ${s * ew * 0.35 * k} ${-eh * 0.35} M ${xo + s * ew * 0.22 * k} ${yo + eh * 0.25} l ${s * ew * 0.38 * k} ${eh * 0.08} M ${xo + s * ew * 0.18 * k} ${yo + eh * 0.55} l ${s * ew * 0.3 * k} ${eh * 0.4}`} stroke={L.shade} strokeWidth={lw * 0.7} opacity={0.6} />}
    </g>; };

  // ── қас
  const bw = L.browW ?? 1; const bs = L.browShape ?? 'straight';
  const brow = (s: 1 | -1) => { const vis = visA(s * 33); if (vis < 0.05) return null; const extra = s === 1 ? e.asym : 0; const knit = e.knit;
    const base = -0.27 - eS * 0.02; const yi = base - e.bi * 0.1 + knit * 0.06, ym = base - (bs === 'arched' ? 0.07 : bs === 'straight' ? 0.035 : 0.045) - (e.bi + e.bo) * 0.05 - extra * 0.08 + knit * 0.02, yo = base - e.bo * 0.08 + 0.04 - extra * 0.1;
    const ai = s * (11 - knit * 3), am = s * 32, ao = s * (54 + (bs === 'bushy' ? 4 : 0));
    const ti = 0.075 * bw * (bs === 'thin' ? 0.55 : bs === 'bushy' ? 1.35 : 1), tm = ti * 0.8, to = ti * 0.38;
    const p1 = P(yi, ai), p2 = P(ym, am), p3 = P(yo, ao);
    const up = [[p1[0], p1[1] - ti * hu / 2], [p2[0], p2[1] - tm * hu / 2], [p3[0], p3[1] - to * hu / 2]] as [number, number][];
    const dn = [[p3[0], p3[1] + to * hu / 2], [p2[0], p2[1] + tm * hu / 2], [p1[0], p1[1] + ti * hu / 2]] as [number, number][];
    return <g key={'br' + s}><path d={spline([...up, ...dn], true)} fill={browC} stroke={darken(browC.startsWith('#') ? browC : '#222222', 0.3)} strokeWidth={lw * 0.4} />
      {knit > 0.4 && s === 1 && <path d={`M ${P(base + 0.02, 3)[0]} ${P(base + 0.02, 3)[1]} l ${0} ${0.12 * hu} M ${P(base + 0.02, -4)[0]} ${P(base + 0.02, -4)[1]} l 0 ${0.1 * hu}`} stroke={L.shade} strokeWidth={lw * 0.9} opacity={(knit - 0.4) * 1.4} />}</g>; };

  // ── мұрын
  const nt = L.nose ?? 'straight'; const nS = L.noseSize ?? 1;
  const nCfg = {straight: {len: 0.2, ty: 0.34, bump: 0, wing: 15, up: 0}, aquiline: {len: 0.25, ty: 0.36, bump: 0.06, wing: 15, up: -0.02}, hooked: {len: 0.28, ty: 0.38, bump: 0.08, wing: 15, up: -0.05},
    button: {len: 0.13, ty: 0.32, bump: -0.02, wing: 15, up: 0.04}, broad: {len: 0.17, ty: 0.34, bump: 0, wing: 21, up: 0.01}, long: {len: 0.24, ty: 0.4, bump: 0.02, wing: 15, up: -0.01}}[nt];
  const nose = (() => { const len = nCfg.len * nS; const root = P(-0.12, 0, 0.0), mid = P(0.1, 0, len * 0.45 + nCfg.bump * nS), tip = P(nCfg.ty, 0, len), under = P(nCfg.ty + 0.06 - nCfg.up, 0, len * 0.55), base = P(nCfg.ty + 0.09, 0, 0.04);
    const sv = Math.abs(sT); const nearS: 1 | -1 = th > 0 ? -1 : 1; const wingN = P(nCfg.ty + 0.05, nearS * nCfg.wing * nS, 0.03), wingF = P(nCfg.ty + 0.05, -nearS * nCfg.wing * nS, 0.03);
    const fill = spline([root, mid, tip, under, base, wingN], true);
    const ridge = spline([P(-0.02, 0, len * 0.25), mid, tip, under, base]);
    const nos = (s: 1 | -1) => { const vis = visA(s * 10); if (vis < 0.2) return null; const [x, y] = P(nCfg.ty + 0.075, s * 8 * nS, len * 0.25); return <ellipse key={'n' + s} cx={x} cy={y} rx={0.028 * hu * vis * nS} ry={0.016 * hu * nS} fill={darken(L.skin, 0.6)} transform={`rotate(${s * 18},${x},${y})`} />; };
    const wingC = (s: 1 | -1, w: [number, number]) => { const vis = visA(s * nCfg.wing); if (vis < 0.15) return null; return <path key={'w' + s} d={`M ${w[0]} ${w[1] - 0.06 * hu} q ${s * 0.07 * hu * vis} ${0.03 * hu} ${0} ${0.08 * hu}`} stroke={INK} strokeWidth={lw * 0.85} fill="none" />; };
    return <g>
      <path d={fill} fill={L.skin} />
      <path d={spline([mid, tip, under, base])} fill="none" stroke={L.shade} strokeWidth={lw * 4} opacity={0.14 * (1 - sv)} transform={`translate(${0.07 * hu},0)`} />
      {sv > 0.2 && <path d={ridge} stroke={INK} strokeWidth={lw * 0.9} fill="none" opacity={clamp((sv - 0.2) * 2.5, 0, 0.9)} />}
      {sv <= 0.3 && <path d={`M ${tip[0] - 0.06 * hu} ${tip[1] + 0.04 * hu} Q ${tip[0]} ${tip[1] + 0.09 * hu} ${tip[0] + 0.06 * hu} ${tip[1] + 0.04 * hu}`} stroke={INK} strokeWidth={lw * 0.8} fill="none" opacity={1 - sv * 2} />}
      <circle cx={tip[0] - 0.02 * hu} cy={tip[1] - 0.02 * hu} r={0.03 * hu} fill="#FFFFFF" opacity={0.25} />
      {nos(-1)}{nos(1)}{wingC(nearS, wingN)}
      {e.blush > 0.4 && <circle cx={tip[0]} cy={tip[1]} r={0.08 * hu} fill="#D9453E" opacity={(e.blush - 0.4) * 0.35} />}
      {e.sneer > 0.4 && <path d={`M ${wingN[0]} ${wingN[1] - 0.12 * hu} l ${-nearS * 0.04 * hu} ${-0.05 * hu}`} stroke={L.shade} strokeWidth={lw} opacity={e.sneer} />}
    </g>; })();

  // ── ауыз (эмоция + сөйлеу пішіні)
  const my = 0.61 + (nCfg.ty - 0.34) * 0.5; const lipsK = L.lips ?? 1; const mwB = 0.25 * (L.mouthW ?? 1);
  const vOpen = v.open * 0.5 * (1 - v.closed); const jaw = clamp(Math.max(e.jaw, vOpen) + (e.jaw > 0 ? vOpen * 0.4 : 0), 0, 0.85);
  const wide = 1 + e.wide * 0.25 + v.wide * 0.12 - v.round * 0.33 + Math.max(0, e.sm) * 0.12; const mw = mwB * wide * (1 - e.press * 0.08);
  const smL = e.sm, smR = e.sm + e.sneer * 0.5; const cY = (sm: number) => my - sm * 0.075 + (sm < 0 ? -sm * 0.0 : 0);
  const cL = Q(-mw, cY(smL), 0.01), cR = Q(mw, cY(smR), 0.01);
  const upIn = Q(0 + e.sneer * 0.03, my - jaw * 0.04 - e.sneer * 0.025 - Math.max(0, e.sm) * 0.015, 0.03 + v.round * 0.03);
  const loIn = Q(0, my + jaw * 0.32 + (e.sm > 0.5 && jaw > 0.2 ? -0.02 : 0), 0.025 + v.round * 0.03);
  const tU = 0.045 * lipsK * (1 - e.press * 0.6), tL = 0.065 * lipsK * (1 - e.press * 0.5);
  const roundK = v.round * (1 - jaw);
  const mouth = (() => {
    const lipC = L.lip; const open = jaw > 0.035 || v.round > 0.5;
    const upOut = [cL, Q(-mw * 0.45, my - tU - 0.01, 0.035), Q(-mw * 0.12, my - tU * 1.1, 0.04), Q(0, my - tU * 0.75, 0.04), Q(mw * 0.12, my - tU * 1.1, 0.04), Q(mw * 0.45, my - tU - 0.01, 0.035), cR] as [number, number][];
    const inUp = `M ${cL[0]} ${cL[1]} Q ${upIn[0]} ${upIn[1] - (e.sm > 0 ? e.sm * 0.06 * hu : 0) + roundK * 0.03 * hu} ${cR[0]} ${cR[1]}`;
    const inLo = `M ${cR[0]} ${cR[1]} Q ${loIn[0]} ${loIn[1] + (e.sm > 0 ? e.sm * 0.05 * hu : 0) - roundK * 0.02 * hu + (e.sm < 0 ? e.sm * 0.06 * hu : 0)} ${cL[0]} ${cL[1]}`;
    const loOut = [cR, Q(mw * 0.5, my + jaw * 0.3 + tL * 0.9, 0.03), Q(0, my + jaw * 0.33 + tL * 1.15, 0.03), Q(-mw * 0.5, my + jaw * 0.3 + tL * 0.9, 0.03), cL] as [number, number][];
    const hole = `${inUp} ${inLo.replace('M', 'L')} Z`;
    const upperLip = `${spline(upOut)} ${`L ${cR[0]} ${cR[1]} Q ${upIn[0]} ${upIn[1] - (e.sm > 0 ? e.sm * 0.06 * hu : 0) + roundK * 0.03 * hu} ${cL[0]} ${cL[1]}`} Z`;
    const loCtl: [number, number] = [loIn[0], loIn[1] + (e.sm > 0 ? e.sm * 0.05 * hu : 0) - roundK * 0.02 * hu + (e.sm < 0 ? e.sm * 0.06 * hu : 0)];
    const lowerLip = `${spline(loOut)} Q ${loCtl[0]} ${loCtl[1]} ${cR[0]} ${cR[1]} Z`;
    const mvis = visA(0);
    return <g>
      {open && <g><path d={hole} fill="#3B1316" />
        <clipPath id={ids('m')}><path d={hole} /></clipPath>
        <g clipPath={`url(#${ids('m')})`}>
          <path d={`M ${cL[0]} ${upIn[1] - 0.1 * hu} L ${cR[0]} ${upIn[1] - 0.1 * hu} L ${cR[0]} ${upIn[1] + (0.05 + jaw * 0.04) * hu} Q ${upIn[0]} ${upIn[1] + (0.075 + jaw * 0.04) * hu} ${cL[0]} ${upIn[1] + (0.05 + jaw * 0.04) * hu} Z`} fill="#F2EEE6" />
          {jaw > 0.3 && <path d={`M ${cL[0]} ${loIn[1] + 0.1 * hu} L ${cR[0]} ${loIn[1] + 0.1 * hu} L ${cR[0]} ${loIn[1] - 0.035 * hu} Q ${loIn[0]} ${loIn[1] - 0.05 * hu} ${cL[0]} ${loIn[1] - 0.035 * hu} Z`} fill="#E6E0D6" />}
          {jaw > 0.25 && <ellipse cx={loIn[0]} cy={loIn[1] - 0.02 * hu} rx={mw * hu * 0.6 * mvis} ry={0.07 * hu} fill="#B8505A" />}
        </g></g>}
      <path d={upperLip} fill={darken(lipC, 0.12)} />
      <path d={lowerLip} fill={lipC} />
      <path d={`M ${mix(cL[0], cR[0], 0.35)} ${loIn[1] + tL * 0.45 * hu} Q ${loIn[0]} ${loIn[1] + tL * 0.6 * hu} ${mix(cL[0], cR[0], 0.6)} ${loIn[1] + tL * 0.45 * hu}`} stroke="#FFFFFF" strokeWidth={lw * 0.9} opacity={0.3} fill="none" />
      <path d={`M ${mix(cL[0], cR[0], 0.25)} ${loIn[1] + tL * 1.6 * hu} Q ${loIn[0]} ${loIn[1] + tL * 2.0 * hu} ${mix(cL[0], cR[0], 0.75)} ${loIn[1] + tL * 1.6 * hu}`} stroke={L.shade} strokeWidth={lw * 1.6} opacity={0.45} fill="none" />
      {open ? <path d={hole} fill="none" stroke={darken(lipC, 0.6)} strokeWidth={lw * 0.9} /> : <path d={inUp} fill="none" stroke={darken(lipC, 0.6)} strokeWidth={lw * 1.05} />}
      {[cL, cR].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={lw * 0.7} fill={darken(lipC, 0.6)} />)}
    </g>; })();
  // мұрын-ерін қатпары (күлгенде / жаста)
  const folds = (() => { const k = Math.max(0, e.sm) * 0.9 + age * 0.6 + e.sneer * 0.5 + e.knit * 0.2; if (k < 0.15) return null;
    return [-1, 1].map((s) => { const vis = visA(s * 30); if (vis < 0.25) return null; const a = P(nCfg.ty + 0.02, s * (nCfg.wing + 10)), b = Q(s * (mw + 0.06), my + 0.02 - (s > 0 ? smR : smL) * 0.04), c = Q(s * (mw + 0.04), my + 0.14);
      return <path key={s} d={spline([a, b, c])} stroke={L.shade} strokeWidth={lw * 1.1} fill="none" opacity={clamp(k, 0, 1) * 0.85} />; }); })();

  // ── сақал-мұрт
  const bt = L.beard ?? 'none';
  const beard = (() => { if (bt === 'none' || bt === 'mustache' || bt === 'thinMust') return null;
    if (bt === 'goatee' || bt === 'chin' || bt === 'wisp') { const ln = bt === 'goatee' ? 0.38 : bt === 'wisp' ? 0.5 : 0.18; const w = bt === 'wisp' ? 0.1 : 0.15;
      const c0 = P(1.0, 0); const pts: [number, number][] = [Q(-w, my + tL + 0.05), Q(-w * 1.1, 0.86), [c0[0] - w * 0.6 * hu, c0[1] + ln * 0.6 * hu], [c0[0] + 0.02 * hu, c0[1] + ln * hu], [c0[0] + w * 0.6 * hu, c0[1] + ln * 0.6 * hu], Q(w * 1.1, 0.86), Q(w, my + tL + 0.05)];
      return <path d={spline(pts, true)} fill={beardC} {...st} strokeWidth={lw * 0.7} />; }
    const ln = bt === 'long' ? 0.75 : bt === 'full' ? 0.42 : 0.12; const op = bt === 'stubble' ? 0.28 : 1;
    const sideL = [0.15, 0.4, 0.62, 0.8].map((y) => P(y, -98)); const sideR = [0.8, 0.62, 0.4, 0.15].map((y) => P(y, 98));
    const ch0 = P(1.0, 0); const cxw = (edges(0.9)[1] - edges(0.9)[0]) * hu / 2; const cxm = (edges(0.9)[1] + edges(0.9)[0]) * hu / 2 * 0.5 + ch0[0] * 0.5;
    const bottom: [number, number][] = [[cxm - cxw * 1.05, ch0[1] + ln * 0.35 * hu], [cxm - cxw * 0.45, ch0[1] + (0.06 + ln * 0.95) * hu], [cxm + cxw * 0.45, ch0[1] + (0.06 + ln * 0.95) * hu], [cxm + cxw * 1.05, ch0[1] + ln * 0.35 * hu]];
    const top: [number, number][] = [P(0.18, 92), P(0.42, 60), Q(mw + 0.05, my + 0.02), Q(0, my + tL + 0.06), Q(-mw - 0.05, my + 0.02), P(0.42, -60), P(0.18, -92)];
    const d = spline([...sideL, ...bottom, ...sideR, ...top], true);
    return <g opacity={op}><path d={d} fill={beardC} {...(bt === 'stubble' ? {} : st)} strokeWidth={lw * 0.7} />
      {bt !== 'stubble' && [-0.5, -0.17, 0.17, 0.5].map((x, i) => <path key={i} d={`M ${ch0[0] + x * cxw} ${ch0[1] - 0.1 * hu} q ${(x * 0.1) * hu} ${(0.12 + ln * 0.4) * hu} ${x * 0.15 * hu} ${(0.12 + ln * 0.6) * hu}`} stroke={lighten(beardC.startsWith('#') ? beardC : '#333333', 0.25)} strokeWidth={lw * 0.8} fill="none" opacity={0.5} />)}</g>; })();
  const must = (() => { if (!['mustache', 'thinMust', 'short', 'full', 'long', 'goatee', 'wisp', 'stubble'].includes(bt)) return null; const thin = bt === 'thinMust' || bt === 'wisp';
    const droop = bt === 'wisp' || bt === 'long' ? 0.12 : 0.04; const th2 = thin ? 0.045 : bt === 'stubble' ? 0.0 : 0.07; if (th2 === 0) return null;
    const up: [number, number][] = [Q(-mw - 0.05, my + droop), Q(-mw * 0.5, my - tU - 0.025), Q(0, my - tU - 0.035), Q(mw * 0.5, my - tU - 0.025), Q(mw + 0.05, my + droop)];
    const dn: [number, number][] = [Q(mw + 0.02, my + droop - 0.01), Q(mw * 0.5, my - tU - 0.025 + th2), Q(0, my - tU - 0.03 + th2 * 0.8), Q(-mw * 0.5, my - tU - 0.025 + th2), Q(-mw - 0.02, my + droop - 0.01)];
    return <path d={spline([...up, ...dn], true)} fill={beardC} stroke={darken(L.skin, 0.75)} strokeWidth={lw * 0.4} />; })();

  // ── шаш (бас киімсіз) / самай
  const hs = L.hairStyle ?? 'short';
  const hairFront = (() => { if (hat && hat.kind !== 'none') { // самайдағы шаш
      return [-1, 1].map((s) => { const vis = visA(s * 80); if (vis < 0.15) return null; const a = P(-0.45, s * 76), b = P(-0.45, s * 92), c = P(0.08, s * 84);
        return <path key={s} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} Z`} fill={hairC} opacity={0.9} />; }); }
    if (hs === 'bald' || hs === 'shaved') return <path d={spline([P(-0.6, -110), P(-0.82, -60), P(-0.88, 0), P(-0.82, 60), P(-0.6, 110)])} stroke={hairC} strokeWidth={0.06 * hu} fill="none" opacity={hs === 'shaved' ? 0.25 : 0} />;
    const line: [number, number][] = [P(0.15, -98), P(-0.2, -88), P(-0.42, -60), P(-0.52, -25), P(-0.5, 0), P(-0.52, 25), P(-0.42, 60), P(-0.2, 88), P(0.15, 98)];
    const topR = [-0.2, -0.5, -0.8, -0.97].map((y) => [edges(y)[1] * hu + 0.03 * hu, y * long * hu - 0.03 * hu] as [number, number]);
    const topL = [-0.97, -0.8, -0.5, -0.2].map((y) => [edges(y)[0] * hu - 0.03 * hu, y * long * hu - 0.03 * hu] as [number, number]);
    return <g><path d={spline([...line, ...topR, [0, -1.06 * long * hu], ...topL], true)} fill={hairC} {...st} strokeWidth={lw * 0.8} />
      {[-30, 0, 30].map((a, i) => { const p = P(-0.55, a), q = P(-0.85, a * 0.7); return <path key={i} d={`M ${p[0]} ${p[1]} Q ${mix(p[0], q[0], 0.5) + 0.05 * hu} ${mix(p[1], q[1], 0.5)} ${q[0]} ${q[1]}`} stroke={lighten(hairC, 0.18)} strokeWidth={lw} fill="none" opacity={0.5} />; })}</g>; })();
  // желке шашы (бас киім астынан): бастың артқы жағы
  const nape = (() => { if (hs === 'bald' || hs === 'shaved' || (hat && (hat.kind === 'kimeshek' || hat.kind === 'jaulyq'))) return null; if (Math.abs(th) < 12) return null;
    const sb: 1 | -1 = th > 0 ? -1 : 1; const ys2 = [-0.5, -0.25, 0.0, 0.25, 0.42];
    const edge = ys2.map((y) => [(sb < 0 ? edges(y)[0] : edges(y)[1]) * hu, y * long * hu] as [number, number]);
    const inner: [number, number][] = [P(0.42, sb * 128), P(0.2, sb * 112), P(-0.05, sb * 106), P(-0.3, sb * 98), P(-0.5, sb * 92)];
    return <path d={spline([...edge, ...inner], true)} fill={hairC} opacity={0.95} />; })();
  const hairBack = (() => { if (hs !== 'long' && hs !== 'braids') return null; if (hat && (hat.kind === 'kimeshek' || hat.kind === 'jaulyq')) return null;
    const bx = -sT * 0.4 * hu; return hs === 'braids' ? <g>{[-1, 1].map((s) => <path key={s} d={spline([[bx + s * 0.55 * hu, 0], [bx + s * 0.6 * hu, 0.8 * hu], [bx + s * 0.5 * hu, 1.8 * hu], [bx + s * 0.45 * hu, 2.8 * hu]])} stroke={hairC} strokeWidth={0.22 * hu} fill="none" strokeLinecap="round" />)}</g>
      : <path d={spline([[edges(-0.3)[0] * hu - 4, -0.3 * hu], [edges(0.4)[0] * hu - 8, 0.6 * hu], [bx, 1.5 * hu], [edges(0.4)[1] * hu + 8, 0.6 * hu], [edges(-0.3)[1] * hu + 4, -0.3 * hu]], true)} fill={hairC} {...st} />; })();

  // ── бас киім
  const hatEl = (() => { if (!hat || hat.kind === 'none') return {back: null, front: null};
    const k = hat.kind; const c = hat.c, c2 = hat.c2 ?? darken(c, 0.25), fur = hat.fur ?? '#6B4A30'; const tall = hat.tall ?? 1; const hst = {stroke: darken(c, 0.65), strokeWidth: lw, strokeLinejoin: 'round' as const};
    const bandY = -0.5; const [bl, br] = edges(bandY).map((x) => x * hu); const ex = 0.08 * hu; const by = bandY * long * hu; const top = -1.0 * long * hu;
    const fx = sT * (R(bandY, 0) + 0.06) * hu; // алдыңғы ортасы
    const up = hatOff * hu;
    if (k === 'borik') { const fh = 0.28 * hu; const dome = spline([[bl - ex * 0.6, by - fh * 0.7], [bl - ex * 0.2, top - 0.25 * hu * tall], [fx * 0.5, top - 0.52 * hu * tall], [br + ex * 0.2, top - 0.25 * hu * tall], [br + ex * 0.6, by - fh * 0.7]]);
      return {back: null, front: <g transform={`translate(0,${-up})`}><path d={`${dome} Z`} fill={c} {...hst} />
        {!back && hat.trim && <path d={`M ${fx * 0.5} ${top - 0.5 * hu * tall} Q ${fx * 0.8} ${(top + by) / 2} ${fx} ${by - fh * 0.6}`} stroke={hat.trim} strokeWidth={lw * 1.6} fill="none" />}
        <path d={spline([[bl - ex, by + 0.05 * hu], [bl - ex * 1.1, by - fh], [fx, by - fh * 1.25], [br + ex * 1.1, by - fh], [br + ex, by + 0.05 * hu], [fx, by + 0.12 * hu]], true)} fill={fur} {...hst} stroke={darken(fur, 0.6)} />
        {Array.from({length: 9}).map((_, i) => { const x = mix(bl - ex, br + ex, (i + 0.5) / 9); return <path key={i} d={`M ${x} ${by - fh * 0.9} q 2 ${fh * 0.5} -1 ${fh * 0.95}`} stroke={lighten(fur, 0.25)} strokeWidth={lw * 0.8} fill="none" opacity={0.6} />; })}
        {hat.uki && <g transform={`translate(${fx * 0.5},${top - 0.5 * hu * tall})`}>{[-30, -12, 6, 22, 38].map((r, i) => <g key={i} transform={`rotate(${r})`}><path d={`M 0 0 Q ${-0.12 * hu} ${-0.4 * hu} 0 ${-0.75 * hu} Q ${0.12 * hu} ${-0.4 * hu} 0 0 Z`} fill={i % 2 ? '#F2EEE6' : '#DCD4C4'} stroke="#3A3028" strokeWidth={lw * 0.6} /><path d={`M 0 ${-0.75 * hu} l ${-0.05 * hu} ${0.12 * hu} l ${0.1 * hu} 0 Z`} fill="#2A2420" /></g>)}</g>}
        {!back && hat.jewel && <circle cx={fx} cy={by - fh * 0.55} r={0.07 * hu} fill={hat.jewel} stroke="#E8C860" strokeWidth={lw * 0.8} />}</g>}; }
    if (k === 'takiya') { const d = spline([[bl - 2, by + 0.1 * hu], [bl * 0.9, top - 0.05 * hu], [fx * 0.4, top - 0.14 * hu], [br * 0.9, top - 0.05 * hu], [br + 2, by + 0.1 * hu]]);
      return {back: null, front: <g transform={`translate(0,${-up})`}><path d={`${d} Q ${fx} ${by + 0.2 * hu} ${bl - 2} ${by + 0.1 * hu} Z`} fill={c} {...hst} />
        {[0.3, 0.55].map((t, i) => <path key={i} d={`M ${mix(bl, br, 0.08)} ${mix(by, top, t)} Q ${fx} ${mix(by, top, t) - 0.08 * hu} ${mix(bl, br, 0.92)} ${mix(by, top, t)}`} stroke={hat.trim ?? '#E8C860'} strokeWidth={lw * 1.2} fill="none" strokeDasharray={`${lw * 2} ${lw * 1.5}`} />)}</g>}; }
    if (k === 'kalpak') { const tipX = fx * 0.3 - 0.05 * hu; const d = spline([[bl - ex * 0.3, by], [bl, by - 0.5 * hu * tall], [tipX - 0.15 * hu, top - 0.65 * hu * tall], [tipX + 0.1 * hu, top - 0.7 * hu * tall], [br, by - 0.45 * hu * tall], [br + ex * 0.3, by]]);
      const brim = (s: number) => { const x0 = s < 0 ? bl - ex : fx + 0.03 * hu, x1 = s < 0 ? fx - 0.03 * hu : br + ex; return <path key={s} d={`M ${x0} ${by + 0.08 * hu} L ${x1} ${by + 0.08 * hu} L ${x1 + s * 0.02 * hu} ${by - 0.2 * hu} Q ${(x0 + x1) / 2} ${by - 0.26 * hu} ${x0 - s * 0.02 * hu} ${by - 0.2 * hu} Z`} fill={hat.trim ?? '#1A1A1A'} stroke="#000" strokeWidth={lw * 0.6} />; };
      return {back: null, front: <g transform={`translate(0,${-up})`}><path d={`${d} Z`} fill={c} {...hst} /><path d={`M ${tipX - 0.05 * hu} ${top - 0.6 * hu * tall} Q ${fx * 0.6} ${(top + by) / 2} ${fx} ${by - 0.1 * hu}`} stroke="rgba(0,0,0,0.12)" strokeWidth={lw * 3} fill="none" />{brim(-1)}{brim(1)}</g>}; }
    if (k === 'tymaq') { const crown = spline([[bl - ex * 0.2, by - 0.1 * hu], [bl * 0.95, top - 0.3 * hu * tall], [fx * 0.4, top - 0.45 * hu * tall], [br * 0.95, top - 0.3 * hu * tall], [br + ex * 0.2, by - 0.1 * hu]]);
      const flap = (s: 1 | -1) => { const a = s * 95 + th; const vis = Math.cos(rad(a)); const x = P(-0.2, s * 97)[0] + s * 0.04 * hu; const dirOut = Math.sign(Math.sin(rad(clamp(a, -90, 90)))) || s;
        return {vis, el: hat.flaps === 'up' ? <path key={'f' + s} d={spline([[x, by], [x + dirOut * 0.25 * hu, by - 0.3 * hu], [x + dirOut * 0.12 * hu, by - 0.55 * hu], [x - dirOut * 0.05 * hu, by - 0.3 * hu]], true)} fill={fur} stroke={darken(fur, 0.6)} strokeWidth={lw} />
          : <path key={'f' + s} d={spline([[x - dirOut * 0.05 * hu, by - 0.05 * hu], [x + dirOut * 0.12 * hu, by + 0.4 * hu], [x + dirOut * 0.06 * hu, by + 0.95 * hu], [x - dirOut * 0.2 * hu, by + 0.85 * hu], [x - dirOut * 0.18 * hu, by + 0.3 * hu]], true)} fill={fur} stroke={darken(fur, 0.6)} strokeWidth={lw} />}; };
      const fl = flap(-1), fr = flap(1); const back = <g transform={`translate(0,${-up})`}>{fl.vis < 0.2 && fl.el}{fr.vis < 0.2 && fr.el}{hat.flaps !== 'up' && <path d={spline([[bl, by], [-sT * 0.5 * hu, by + 0.9 * hu], [br, by]], true)} fill={fur} stroke={darken(fur, 0.6)} strokeWidth={lw} />}</g>;
      return {back, front: <g transform={`translate(0,${-up})`}><path d={`${crown} Z`} fill={c} {...hst} />
        <path d={spline([[bl - ex, by + 0.12 * hu], [bl - ex * 1.15, by - 0.22 * hu], [fx, by - 0.36 * hu], [br + ex * 1.15, by - 0.22 * hu], [br + ex, by + 0.12 * hu], [fx, by + 0.02 * hu]], true)} fill={fur} stroke={darken(fur, 0.6)} strokeWidth={lw} />
        {Array.from({length: 10}).map((_, i) => { const x = mix(bl - ex, br + ex, (i + 0.5) / 10); return <path key={i} d={`M ${x} ${by - 0.3 * hu} q 2 ${0.15 * hu} -1 ${0.32 * hu}`} stroke={lighten(fur, 0.3)} strokeWidth={lw * 0.8} fill="none" opacity={0.6} />; })}
        {fl.vis >= 0.2 && fl.el}{fr.vis >= 0.2 && fr.el}</g>}; }
    if (k === 'salde') { const H = 0.62 * tall; const w = (t: number) => mix(1.12, 0.95, t); const rows = 4;
      const body = spline([[bl * 1.12, by + 0.08 * hu], [bl * 1.22, by - H * 0.5 * hu], [bl * 0.95, top - 0.12 * hu], [fx * 0.3, top - 0.25 * hu], [br * 0.95, top - 0.12 * hu], [br * 1.22, by - H * 0.5 * hu], [br * 1.12, by + 0.08 * hu], [fx, by + 0.16 * hu]], true);
      return {back: null, front: <g transform={`translate(0,${-up})`}><path d={body} fill={c} {...hst} />
        <clipPath id={ids('sl')}><path d={body} /></clipPath><g clipPath={`url(#${ids('sl')})`}>
          {Array.from({length: rows}).map((_, i) => { const y = mix(by + 0.05 * hu, top - 0.05 * hu, (i + 0.5) / rows); return <path key={i} d={`M ${bl * 1.3} ${y + 0.08 * hu} Q ${fx} ${y - 0.12 * hu + (i % 2) * 0.1 * hu} ${br * 1.3} ${y - 0.02 * hu}`} stroke={c2} strokeWidth={lw * 2.2} fill="none" opacity={0.7} />; })}
          <path d={`M ${bl * 1.3} ${by} L ${br * 1.3} ${by} L ${br * 1.3} ${top - 0.5 * hu} L ${mix(bl, br, 0.62)} ${top - 0.5 * hu} Z`} fill="#000" opacity={0.08} /></g>
        {!back && hat.jewel && <g transform={`translate(${fx},${by - H * 0.42 * hu * w(0.5)})`}><path d={`M 0 ${-0.35 * hu} Q ${0.1 * hu} ${-0.6 * hu} ${0.02 * hu} ${-0.85 * hu}`} stroke="#F2EEE6" strokeWidth={lw * 2} fill="none" /><circle r={0.1 * hu} fill={hat.jewel} stroke="#E8C860" strokeWidth={lw * 1.4} /><circle r={0.035 * hu} cx={-0.03 * hu} cy={-0.03 * hu} fill="#FFFFFF" opacity={0.7} /></g>}</g>}; }
    if (k === 'dulga') { // темір дулыға: сүйір төбе, жез жиек, желкеде шынжыр торы
      const steel = c ?? '#9AA2AC'; const tip = fx * 0.35; const d = spline([[bl - ex * 0.5, by + 0.02 * hu], [bl * 0.95, top - 0.2 * hu * tall], [tip, top - 0.62 * hu * tall], [br * 0.95, top - 0.2 * hu * tall], [br + ex * 0.5, by + 0.02 * hu]]);
      const mail = spline([[bl - ex * 0.6, by], [bl - ex * 0.9, by + 0.75 * hu], [-sT * 0.4 * hu, by + 1.05 * hu], [br + ex * 0.9, by + 0.75 * hu], [br + ex * 0.6, by]], true);
      return {back: <g><path d={mail} fill="#7A828C" stroke="#3A4048" strokeWidth={lw} />{Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${bl - ex * 0.8} ${by + (0.15 + i * 0.16) * hu} L ${br + ex * 0.8} ${by + (0.15 + i * 0.16) * hu}`} stroke="#A8B0BA" strokeWidth={lw * 0.9} strokeDasharray={`${lw * 1.2} ${lw * 1.2}`} />)}</g>,
        front: <g transform={`translate(0,${-up})`}><path d={`${d} Z`} fill={steel} {...hst} stroke="#2E343C" />
          <path d={`M ${tip} ${top - 0.6 * hu * tall} Q ${mix(bl, br, 0.3)} ${(top + by) / 2} ${bl + ex} ${by - 0.05 * hu}`} stroke="#E8EEF4" strokeWidth={lw * 2.5} fill="none" opacity={0.55} />
          <path d={`M ${tip} ${top - 0.6 * hu * tall} l ${-0.03 * hu} ${-0.25 * hu} l ${0.06 * hu} 0 Z`} fill="#C8A040" stroke="#5A4010" strokeWidth={lw * 0.6} />
          <path d={spline([[bl - ex * 0.6, by + 0.06 * hu], [bl - ex * 0.6, by - 0.1 * hu], [fx, by - 0.16 * hu], [br + ex * 0.6, by - 0.1 * hu], [br + ex * 0.6, by + 0.06 * hu], [fx, by]], true)} fill={hat.trim ?? '#B88A3A'} stroke="#4A3010" strokeWidth={lw * 0.8} />
          {Math.abs(th) < 70 && <path d={`M ${fx - 0.03 * hu} ${by} L ${fx + 0.03 * hu} ${by} L ${fx + 0.02 * hu} ${by + 0.42 * hu} L ${fx - 0.02 * hu} ${by + 0.42 * hu} Z`} fill={steel} stroke="#2E343C" strokeWidth={lw * 0.7} />}</g>}; }
    if (k === 'oirat') { // ойрат бөркі: дөңгелек төбе, қайырма жиек, қызыл шашақ
      const crown = spline([[bl * 0.95, by - 0.1 * hu], [bl * 0.85, top - 0.15 * hu * tall], [fx * 0.4, top - 0.3 * hu * tall], [br * 0.85, top - 0.15 * hu * tall], [br * 0.95, by - 0.1 * hu]]);
      const tx = fx * 0.4, ty = top - 0.3 * hu * tall;
      return {back: null, front: <g transform={`translate(0,${-up})`}><path d={`${crown} Z`} fill={c} {...hst} />
        {Array.from({length: 11}).map((_, i) => { const a = -60 + i * 12; return <path key={i} d={`M ${tx} ${ty} Q ${tx + Math.sin(rad(a)) * 0.25 * hu} ${ty + 0.05 * hu} ${tx + Math.sin(rad(a)) * 0.5 * hu} ${ty + 0.35 * hu}`} stroke="#C8201E" strokeWidth={lw * 1.6} fill="none" />; })}
        <circle cx={tx} cy={ty - 0.04 * hu} r={0.07 * hu} fill="#C8A040" stroke="#5A4010" strokeWidth={lw * 0.6} />
        <path d={spline([[bl - ex * 1.6, by - 0.32 * hu], [bl - ex, by + 0.06 * hu], [fx, by + 0.1 * hu], [br + ex, by + 0.06 * hu], [br + ex * 1.6, by - 0.32 * hu], [fx, by - 0.12 * hu]], true)} fill={hat.c2 ?? fur} stroke={darken(hat.c2 ?? fur, 0.6)} strokeWidth={lw} /></g>}; }
    if (k === 'bandage') { // басы таңулы (ақ мата, қан дағы жоқ)
      return {back: null, front: <g><path d={spline([[bl - ex * 0.3, by + 0.05 * hu], [bl * 0.9, top + 0.05 * hu], [fx * 0.3, top - 0.05 * hu], [br * 0.9, top + 0.05 * hu], [br + ex * 0.3, by + 0.05 * hu], [fx, by - 0.08 * hu]], true)} fill={c} stroke={darken(c, 0.5)} strokeWidth={lw} />
        {[0.2, 0.45, 0.7].map((t, i) => <path key={i} d={`M ${bl} ${mix(by, top, t)} Q ${fx} ${mix(by, top, t) - 0.1 * hu} ${br} ${mix(by, top, t) + 0.04 * hu}`} stroke={darken(c, 0.25)} strokeWidth={lw * 0.8} fill="none" />)}</g>}; }
    if (k === 'kimeshek' || k === 'jaulyq') { const outer = spline([[bl - 0.2 * hu, 0.6 * hu], [bl - 0.25 * hu, by], [bl * 0.8, top - 0.15 * hu], [fx * 0.3, top - 0.25 * hu], [br * 0.8, top - 0.15 * hu], [br + 0.25 * hu, by], [br + 0.2 * hu, 0.6 * hu], [-sT * 0.3 * hu, (k === 'kimeshek' ? 1.9 : 1.5) * hu]], true);
      const faceHole = spline([P(-0.45, -80), P(-0.62, -40), P(-0.66, 0), P(-0.62, 40), P(-0.45, 80), P(0.3, 96), P(0.95, 60), P(1.08, 0), P(0.95, -60), P(0.3, -96)], true);
      return {back: <path d={outer} fill={c} stroke={darken(c, 0.6)} strokeWidth={lw} />, front: back ? <path d={outer} fill={c} stroke={darken(c, 0.6)} strokeWidth={lw} /> : <g><path d={`${outer} ${faceHole}`} fill={c} fillRule="evenodd" stroke={darken(c, 0.6)} strokeWidth={lw} />
        {hat.trim && <path d={faceHole} fill="none" stroke={hat.trim} strokeWidth={lw * 2} strokeDasharray={`${lw * 3} ${lw * 1.5}`} />}
        {k === 'kimeshek' && <path d={spline([[bl - 0.28 * hu, by + 0.05 * hu], [bl * 0.85, top - 0.35 * hu], [fx * 0.3, top - 0.45 * hu], [br * 0.85, top - 0.35 * hu], [br + 0.28 * hu, by + 0.05 * hu], [fx, by - 0.2 * hu]], true)} fill={hat.c2 ?? '#F6F2EA'} stroke={darken(c, 0.6)} strokeWidth={lw} />}</g>}; }
    return {back: null, front: null}; })();

  // ── арқадан көрініс (камера кейіпкердің артында): бет белгілері жоқ, желке шашы, сақал шеті
  const backHair = (() => { if (!back) return null; const bald = hs === 'bald' || hs === 'shaved'; const veil = hat && (hat.kind === 'kimeshek' || hat.kind === 'jaulyq');
    if (veil) return null; const longH = hs === 'braids' || hs === 'long'; const yb = longH ? 0.15 : -0.32;
    // желке: бас сүйегі тері түсті (қара «бет перде» болмасын), шаш — тек төбе/желке жоғарғы жағында, қысқа
    const pts: [number, number][] = []; for (const y of [-1, -0.9, -0.7, -0.45, -0.2, 0.05, 0.3]) if (y <= yb + 0.001 || y === -1) pts.push([edges(y)[1] * hu + 0.01 * hu, y * long * hu]);
    const wR = edges(yb)[1] * hu, wL = edges(yb)[0] * hu; pts.push([wR * 0.9, yb * long * hu], [0, (yb + 0.1) * long * hu], [wL * 0.9, yb * long * hu]);
    for (const y of [0.3, 0.05, -0.2, -0.45, -0.7, -0.9]) if (y <= yb + 0.001) pts.push([edges(y)[0] * hu - 0.01 * hu, y * long * hu]);
    const d = spline(pts, true); const bd2 = bt === 'long' || bt === 'full';
    return <g>{bd2 && [-1, 1].map((s) => <path key={s} d={spline([[(s < 0 ? edges(0.55)[0] : edges(0.55)[1]) * hu, 0.45 * long * hu], [(s < 0 ? edges(0.75)[0] : edges(0.75)[1]) * hu + s * 0.05 * hu, 0.8 * long * hu], [(s < 0 ? edges(0.75)[0] : edges(0.75)[1]) * hu * 0.7, 0.85 * long * hu]], true)} fill={beardC} opacity={0.85} />)}
      <path d={spline([[edges(0.45)[0] * hu * 0.45, 0.62 * long * hu], [0, 0.72 * long * hu], [edges(0.45)[1] * hu * 0.45, 0.62 * long * hu]])} stroke={L.shade} strokeWidth={lw * 1.2} fill="none" opacity={0.45} />
      <path d={`M 0 ${(yb + 0.12) * long * hu} L 0 ${0.55 * long * hu}`} stroke={L.shade} strokeWidth={lw * 1.6} opacity={0.25} />
      {!bald && <path d={d} fill={hairC} opacity={longH ? 1 : 0.55} {...st} strokeWidth={lw * 0.6} />}
      {!bald && longH && [-0.4, 0, 0.4].map((x, i) => <path key={i} d={`M ${x * hu * 0.7} ${-0.9 * long * hu} Q ${x * hu * 0.9 + 0.05 * hu} ${-0.3 * long * hu} ${x * hu * 0.8} ${0.1 * long * hu}`} stroke={lighten(hairC.startsWith('#') ? hairC : '#333333', 0.18)} strokeWidth={lw} fill="none" opacity={0.45} />)}</g>; })();
  // ── кадр
  const nearEars = [earL, earR].filter((x) => x.front).map((x) => x.el), farEars = [earL, earR].filter((x) => !x.front).map((x) => x.el);
  const swt = e.sweat > 0.1 ? [0, 1, 2].map((i) => { const ph = ((t * 0.6 + i * 23) % 40) / 40; const p = P(-0.55 + i * 0.12 + ph * 0.4, (i - 1) * 40 + 20); return <path key={i} d={`M ${p[0]} ${p[1] - 0.06 * hu} q ${0.05 * hu} ${0.08 * hu} 0 ${0.12 * hu} q ${-0.05 * hu} ${-0.04 * hu} 0 ${-0.12 * hu} Z`} fill="#CFEAF6" stroke="#7AB0C8" strokeWidth={lw * 0.5} opacity={e.sweat * (1 - ph * 0.6)} />; }) : null;
  const tears = e.tear > 0.5 ? [-1, 1].map((s) => { const vis = visA(s * eyeAng); if (vis < 0.3) return null; const ph = ((t * 0.5 + s * 17) % 50) / 50; const p = P(0.12 + ph * 0.5, s * (eyeAng - 4)); return <ellipse key={s} cx={p[0]} cy={p[1]} rx={0.03 * hu} ry={0.045 * hu} fill="#CFEAF6" stroke="#8ABCD4" strokeWidth={lw * 0.4} opacity={(e.tear - 0.5) * 2 * (1 - ph * 0.5)} />; }) : null;
  return <g>
    <defs>
      <linearGradient id={ids('sk')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lighten(L.skin, 0.12)} /><stop offset="0.55" stopColor={L.skin} /><stop offset="1" stopColor={L.shade} /></linearGradient>
      <radialGradient id={ids('bl')}><stop offset="0" stopColor="#DC4A48" stopOpacity={0.55} /><stop offset="0.45" stopColor="#DC4A48" stopOpacity={0.32} /><stop offset="0.8" stopColor="#DC4A48" stopOpacity={0.08} /><stop offset="1" stopColor="#DC4A48" stopOpacity={0} /></radialGradient>
      <radialGradient id={ids('ir')} cx="0.45" cy="0.4" r="0.6"><stop offset="0" stopColor={lighten(L.iris ?? '#5A3A22', 0.25)} /><stop offset="0.7" stopColor={L.iris ?? '#5A3A22'} /><stop offset="1" stopColor={darken(L.iris ?? '#5A3A22', 0.5)} /></radialGradient>
    </defs>
    {hairBack}{hatEl.back}{!back && farEars}
    <path d={sil} fill={`url(#${ids('sk')})`} {...st} strokeWidth={lw * 1.25} />
    <clipPath id={ids('fc')}><path d={sil} /></clipPath>
    <g clipPath={`url(#${ids('fc')})`}>
      {/* жарық сол жақтан жоғарыдан → оң жақ көлеңке */}
      <path d={spline([[edges(-0.8)[1] * hu - 0.25 * hu, -1.1 * hu], [edges(0)[1] * hu - 0.18 * hu - sT * 0.1 * hu, 0], [edges(0.8)[1] * hu - 0.15 * hu, 1.1 * hu], [3 * hu, 1.1 * hu], [3 * hu, -1.1 * hu]], true)} fill={L.shade} opacity={0.35} />
      <ellipse cx={P(-0.12, 0)[0]} cy={P(-0.2, 0)[1]} rx={0.5 * hu} ry={0.25 * hu} fill="#FFFFFF" opacity={0.07} />
      {/* бет сүйек, иек көлеңкесі */}
      <path d={spline([P(0.45, -70), Q(0, 0.98), P(0.45, 70)])} stroke={L.shade} strokeWidth={0.05 * hu} fill="none" opacity={0.0} />
      {L.freckles && Array.from({length: 10}).map((_, i) => { const p = Q(((i * 37) % 10 - 5) / 12, 0.18 + ((i * 13) % 5) / 30); return <circle key={i} cx={p[0]} cy={p[1]} r={0.012 * hu} fill={L.shade} opacity={0.6} />; })}
      {/* қызару — шынайы: бет, мұрын, маңдай жұмсақ */}
      {e.blush > 0.02 && <path d={sil} fill="#D9584E" opacity={e.blush * 0.13} />}
      {[-1, 1].map((s) => { const vis = visA(s * 40); if (vis < 0.0) return null; const [x, y] = P(0.26, s * 40); const k = 0.1 + e.blush * 0.9;
        return <ellipse key={s} cx={x} cy={y} rx={0.5 * hu * (0.45 + 0.55 * vis)} ry={0.36 * hu} fill={`url(#${ids('bl')})`} opacity={k * 0.75} />; })}
      {e.blush > 0.3 && <ellipse cx={P(0.15, 0)[0]} cy={P(0.15, 0)[1]} rx={0.35 * hu} ry={0.22 * hu} fill={`url(#${ids('bl')})`} opacity={(e.blush - 0.3) * 0.7} />}
      {e.blush > 0.55 && <ellipse cx={P(-0.5, 0)[0]} cy={P(-0.5, 0)[1]} rx={0.7 * hu} ry={0.3 * hu} fill={`url(#${ids('bl')})`} opacity={(e.blush - 0.55) * 0.6} />}
      {e.pale > 0 && <path d={sil} fill="#DDE6D8" opacity={e.pale * 0.35} />}
      {age > 0.2 && [-0.62, -0.52].map((y, i) => <path key={i} d={spline([P(y + e.bi * -0.03, -42), P(y - 0.02 - e.bi * 0.05, 0), P(y + e.bi * -0.03, 42)])} stroke={L.shade} strokeWidth={lw * 0.8} fill="none" opacity={(age - 0.2) * 0.9 + Math.max(0, e.bi) * 0.4} />)}
      {e.bi > 0.5 && age <= 0.2 && <path d={spline([P(-0.56, -30), P(-0.6, 0), P(-0.56, 30)])} stroke={L.shade} strokeWidth={lw * 0.7} fill="none" opacity={(e.bi - 0.5) * 1.2} />}
      {L.doubleChin && <path d={spline([Q(-0.3, 0.95), Q(0, 1.06), Q(0.3, 0.95)])} stroke={L.shade} strokeWidth={lw * 1.2} fill="none" opacity={0.6} />}
      {L.scar && <path d={`M ${P(-0.3, 40)[0]} ${P(-0.3, 40)[1]} l ${0.12 * hu} ${0.35 * hu}`} stroke={darken(L.skin, 0.35)} strokeWidth={lw * 1.4} opacity={0.6} />}
    </g>
    {back ? <>{backHair}{nearEars}{farEars}</> : <>
    {nape}
    {nearEars}
    {beard}
    {folds}
    {eye(-1)}{eye(1)}
    {brow(-1)}{brow(1)}
    {nose}
    {mouth}
    {must}
    {L.mole && (() => { const p = P(0.48, 38); return <circle cx={p[0]} cy={p[1]} r={0.025 * hu} fill={darken(L.skin, 0.55)} />; })()}
    {hairFront}</>}
    {hatEl.front}
    {!back && swt}{!back && tears}
  </g>;
};
