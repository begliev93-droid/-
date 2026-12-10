// Shorts-трейлер «Ер Төстік» (1080x1920): нарезка лучших моментов 5 серий, без развязки.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C} from '../lib/theme';
import {loadFonts} from '../lib/fonts';
import CL from './clips.json';

type Sub = {f: number; t: number; l: string[]; v: string};
type Clip = {voice: string; ep: number; frames: number; vstart: number; fg: string; bg: string; subs: Sub[]; sfx: string};
const clips = CL as Clip[];
export const END = 150; // финальная карточка
const starts: number[] = []; {let a = 0; for (const c of clips) {starts.push(a); a += c.frames;}}
const CUT_TOTAL = starts[starts.length - 1] + clips[clips.length - 1].frames;
export const TRAILER_FRAMES = CUT_TOTAL + END;
const MUSIC2 = starts[10]; // с подземного мира — второй трек
const ST = {fontFamily: 'Rubik', fontWeight: 900} as const;

const SubLine: React.FC<{s: Sub; f: number}> = ({s, f}) => {
  const k = interpolate(f - s.f, [0, 4], [0.85, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
  const dlg = s.v !== 'narrator';
  return <div style={{position: 'absolute', top: 1540, left: 40, width: 1000, height: 250, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `scale(${k})`}}>
    {s.l.map((l, i) => <div key={i} style={{...ST, fontSize: 70, lineHeight: 1.12, color: dlg ? C.gold : C.cream, textAlign: 'center', WebkitTextStroke: `14px ${C.ink}`, paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,0.35)'}}>{l}</div>)}
  </div>;
};

const ClipView: React.FC<{c: Clip; idx: number}> = ({c, idx}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, c.frames], [1.0, 1.07]);
  const shake = c.sfx === 'boom' || c.sfx === 'rumble' ? interpolate(f, [0, 10], [14, 0], {extrapolateRight: 'clamp'}) * Math.sin(f * 2.3) : 0;
  return <AbsoluteFill>
    <OffthreadVideo src={staticFile(c.bg)} muted style={{position: 'absolute', width: 1080, height: 1920}} />
    <div style={{position: 'absolute', top: 410, left: 0, width: 1080, height: 1100, overflow: 'hidden', transform: `translateX(${shake}px)`}}>
      <OffthreadVideo src={staticFile(c.fg)} muted style={{width: 1080, height: 1100, transform: `scale(${z})`}} />
    </div>
    <Audio src={staticFile(c.voice)} volume={1} />
    {c.sfx === 'boom' && <Audio src={staticFile('trailer/boom.wav')} volume={0.55} />}
    {c.sfx === 'rumble' && <Audio src={staticFile('trailer/rumble.mp3')} volume={0.5} />}
    {c.sfx === 'hiss' && <Audio src={staticFile('trailer/hiss.mp3')} volume={0.35} />}
  </AbsoluteFill>;
};

const TopLayer: React.FC<{c: Clip; idx: number}> = ({c, idx}) => {
  const f = useCurrentFrame();
  const flash = idx === 0 ? 0 : interpolate(f, [0, 5], [0.5, 0], {extrapolateRight: 'clamp'});
  const sub = c.subs.find((s) => f >= s.f && f < s.t) ?? null;
  return <AbsoluteFill>{sub && <SubLine s={sub} f={f} />}<AbsoluteFill style={{backgroundColor: '#FFFFFF', opacity: flash}} /></AbsoluteFill>;
};

const Header: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 8], [1.25, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
  return <>
    <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: 404, background: 'linear-gradient(180deg, rgba(20,18,46,0.92), rgba(20,18,46,0.55))'}} />
    <div style={{position: 'absolute', top: 40, width: 1080, textAlign: 'center', transform: `scale(${k})`}}>
      <div style={{...ST, fontSize: 150, color: C.gold, letterSpacing: 4, WebkitTextStroke: `22px ${C.ink}`, paintOrder: 'stroke fill', lineHeight: 1.05}}>ЕР ТӨСТІК</div>
      <div style={{...ST, fontWeight: 800, fontSize: 58, color: C.cream, WebkitTextStroke: `12px ${C.ink}`, paintOrder: 'stroke fill', marginTop: 18, lineHeight: 1.15}}>Сен осы жолдан<br />өтер ме едің?</div>
    </div>
    <div style={{position: 'absolute', top: 404, width: 1080, height: 6, background: C.gold}} />
    <div style={{position: 'absolute', top: 1510, width: 1080, height: 6, background: C.gold}} />
    <div style={{position: 'absolute', top: 1516, width: 1080, height: 404, background: 'linear-gradient(0deg, rgba(20,18,46,0.92), rgba(20,18,46,0.45))'}} />
    <div style={{position: 'absolute', top: 1815, width: 1080, textAlign: 'center', ...ST, fontWeight: 800, fontSize: 44, color: C.cream, opacity: 0.9, WebkitTextStroke: `8px ${C.ink}`, paintOrder: 'stroke fill'}}>Толық фильм — арнада ▶</div>
  </>;
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = (d: number) => interpolate(f, [d, d + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pop = (d: number) => interpolate(f, [d, d + 9], [1.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
  const pulse = 1 + 0.05 * Math.sin(f / 5);
  const bgz = interpolate(f, [0, END], [1.15, 1.0]);
  const fade = interpolate(f, [END - 12, END], [1, 0], {extrapolateLeft: 'clamp'});
  return <AbsoluteFill style={{backgroundColor: C.ink, opacity: fade}}>
    <Img src={staticFile('thumb/ert/e1.jpg')} style={{position: 'absolute', height: 1920, left: -900, top: 0, transform: `scale(${bgz})`, filter: 'brightness(0.55)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(20,18,46,0.2), rgba(20,18,46,0.9) 75%)'}} />
    <AbsoluteFill style={{backgroundColor: '#FFFFFF', opacity: interpolate(f, [0, 6], [0.9, 0], {extrapolateRight: 'clamp'})}} />
    <div style={{position: 'absolute', top: 420, width: 1080, textAlign: 'center'}}>
      <div style={{...ST, fontSize: 96, color: C.cream, opacity: a(4), transform: `scale(${pop(4)})`, WebkitTextStroke: `16px ${C.ink}`, paintOrder: 'stroke fill'}}>Ол үйге</div>
      <div style={{...ST, fontSize: 132, color: C.sunset, opacity: a(12), transform: `scale(${pop(12)})`, WebkitTextStroke: `20px ${C.ink}`, paintOrder: 'stroke fill'}}>ОРАЛА МА?</div>
    </div>
    <div style={{position: 'absolute', top: 980, width: 1080, textAlign: 'center', opacity: a(40), transform: `scale(${pop(40)})`}}>
      <div style={{...ST, fontSize: 160, color: C.gold, letterSpacing: 4, WebkitTextStroke: `24px ${C.ink}`, paintOrder: 'stroke fill'}}>ЕР ТӨСТІК</div>
      <div style={{...ST, fontWeight: 800, fontSize: 60, color: C.cream, WebkitTextStroke: `12px ${C.ink}`, paintOrder: 'stroke fill'}}>толық фильм · 5 бөлім · 75 минут</div>
    </div>
    <div style={{position: 'absolute', top: 1440, left: 70, width: 940, height: 150, borderRadius: 40, background: '#D7262E', border: `8px solid ${C.ink}`, opacity: a(62), transform: `scale(${f > 62 ? pulse : pop(62)})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...ST, fontSize: 58, whiteSpace: 'nowrap', color: '#FFFFFF'}}>ТОЛЫҚ ФИЛЬМ — АРНАДА ▶</div>
  </AbsoluteFill>;
};

export const TrailerErt: React.FC = () => {
  loadFonts();
  return <AbsoluteFill style={{backgroundColor: C.ink}}>
    {clips.map((c, i) => <Sequence key={i} from={starts[i]} durationInFrames={c.frames}><ClipView c={c} idx={i} /></Sequence>)}
    <Sequence from={0} durationInFrames={CUT_TOTAL}><Header /></Sequence>
    {clips.map((c, i) => <Sequence key={'t' + i} from={starts[i]} durationInFrames={c.frames}><TopLayer c={c} idx={i} /></Sequence>)}
    {starts.slice(1).map((s, i) => <Sequence key={'w' + i} from={s - 13} durationInFrames={24}><Audio src={staticFile('trailer/whoosh.wav')} volume={0.32} /></Sequence>)}
    <Sequence from={CUT_TOTAL} durationInFrames={END}><EndCard /><Audio src={staticFile('trailer/boom.wav')} volume={0.7} /></Sequence>
    <Sequence from={0} durationInFrames={MUSIC2 + 12}><Audio src={staticFile('ep01/music/tension.mp3')} volume={(fr) => interpolate(fr, [0, 10, MUSIC2 - 20, MUSIC2 + 10], [0, 0.22, 0.22, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></Sequence>
    <Sequence from={MUSIC2 - 20}><Audio src={staticFile('ep01/music/kazakhstan.mp3')} startFrom={30 * 22}
      volume={(fr) => interpolate(fr, [0, 30, CUT_TOTAL - MUSIC2 + 20, CUT_TOTAL - MUSIC2 + 40, TRAILER_FRAMES - MUSIC2 + 5, TRAILER_FRAMES - MUSIC2 + 20], [0, 0.2, 0.2, 0.5, 0.5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></Sequence>
  </AbsoluteFill>;
};
