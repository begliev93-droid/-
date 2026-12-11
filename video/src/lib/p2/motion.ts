// p2: тірі қимылға арналған көмекшілер (тегіс шу, кілт-кадр, сөйлеу → ерін пішіні)
import {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {useShot} from '../ctx';

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const easeIO = (t: number) => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
// тегіс 1D шу (value noise, cosine)
const h1 = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const noise = (t: number, seed = 0) => { const i = Math.floor(t), fr = t - i; const a = h1(i + seed * 57.3), b = h1(i + 1 + seed * 57.3); const u = fr * fr * (3 - 2 * fr); return (a + (b - a) * u) * 2 - 1; };
export const fbm = (t: number, seed = 0) => noise(t, seed) * 0.65 + noise(t * 2.3, seed + 9) * 0.35;

// кілт-кадр: [[кадр, мән], ...] → тегіс мән (ease in-out)
export type KF = [number, number][];
export const kf = (f: number, keys: KF | number | undefined, def = 0): number => {
  if (keys === undefined) return def; if (typeof keys === 'number') return keys; if (!keys.length) return def;
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f < keys[i][0]) { const [f0, v0] = keys[i - 1], [f1, v1] = keys[i]; return mix(v0, v1, easeIO((f - f0) / Math.max(1, f1 - f0))); }
  return keys[keys.length - 1][1];
};
// кілт-кадр + кешігу (follow-through): қол ұшы иықтан 3 кадр кейін жетеді
export const kfLag = (f: number, keys: KF | number | undefined, def: number, lag: number) => (kf(f, keys, def) * 0.55 + kf(f - lag, keys, def) * 0.45);

// ── сөйлеу: дауыс атауы бойынша (НАРРАТОР, АЯЗ ...) ағымдағы реплика, ашылу және ерін пішіні
export type Viseme = {open: number; wide: number; round: number; closed: number; speaking: boolean; emph: number};
const VCLASS = (ch: string): [number, number, number, number] => { // open, wide, round, closed
  const c = ch.toLowerCase();
  if ('аә'.includes(c)) return [1, 0.55, 0, 0];
  if ('оөуұү'.includes(c)) return [0.6, 0, 1, 0];
  if ('еэиіыйя'.includes(c)) return [0.5, 1, 0, 0];
  if ('мбп'.includes(c)) return [0, 0.2, 0, 1];
  if ('фв'.includes(c)) return [0.15, 0.4, 0, 0.5];
  if ('шжщч'.includes(c)) return [0.3, 0, 0.6, 0];
  if (/[a-zа-яәіңғүұқөһё]/.test(c)) return [0.28, 0.4, 0, 0];
  return [0, 0, 0, 0];
};
export const useSpeech = (voice?: string): Viseme => {
  const f = useCurrentFrame(); const {from, env, sents, fps = 30} = useShot(); const g = from + f;
  const cur = useMemo(() => voice && sents ? sents.find((x) => x.voice === voice && g >= Math.floor(x.start * fps) - 1 && g <= Math.ceil(x.end * fps)) : undefined, [voice, sents, g, fps]);
  const prof = useMemo(() => { // жинақталған энергия → мәтін бойынша орын (кідірісте ілгерілемейді)
    if (!cur) return null; const a = Math.floor(cur.start * fps), b = Math.ceil(cur.end * fps); const cum: number[] = []; let s = 0;
    for (let i = a; i <= b; i++) { s += Math.max(0, (env[i] ?? 0) - 0.04); cum.push(s); } return {a, cum, tot: s || 1};
  }, [cur, env, fps]);
  if (!cur || !prof) return {open: 0, wide: 0, round: 0, closed: 0, speaking: false, emph: 0};
  const lvl = env[g] ?? 0; const text = cur.text.replace(/[^A-Za-zА-Яа-яӘәІіҢңҒғҮүҰұҚқӨөҺһЁё ]/g, '');
  const at = (gg: number) => { const k = clamp(gg - prof.a, 0, prof.cum.length - 1); const t = prof.cum[k] / prof.tot; const ci = clamp(Math.floor(t * text.length), 0, text.length - 1); return VCLASS(text[ci] ?? ' '); };
  const v0 = at(g - 1), v1 = at(g), v2 = at(g + 1); const av = (i: number) => v0[i] * 0.25 + v1[i] * 0.5 + v2[i] * 0.25;
  const amp = clamp(lvl * 1.6, 0, 1);
  const prev = env[g - 3] ?? 0; const emph = clamp((lvl - prev) * 4, 0, 1); // екпін — дыбыстың өсуі
  return {open: clamp(av(0) * (0.35 + amp * 0.9), 0, 1), wide: av(1), round: av(2), closed: av(3) * (amp > 0.05 ? 1 : 0), speaking: amp > 0.03, emph};
};
// реплика ішіндегі уақыт (кадр) — сөйлеп тұрғанда қимылға
export const useLineT = (voice?: string) => { const f = useCurrentFrame(); const {from, sents, fps = 30} = useShot(); const g = from + f;
  const cur = voice && sents ? sents.find((x) => x.voice === voice && g >= Math.floor(x.start * fps) && g <= Math.ceil(x.end * fps)) : undefined;
  return cur ? {id: cur.id, t: g - Math.floor(cur.start * fps), len: Math.ceil((cur.end - cur.start) * fps)} : null; };
