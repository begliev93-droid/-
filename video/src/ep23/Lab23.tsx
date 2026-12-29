// Сынақ: камера кейіпкерлерді айналып түсіргенде — арқадан көрініс, қимыл тоқтамайды
import React from 'react';
import {Stage3, Back3, scatter, cam, P3d} from '../ep21/sets21';
import {Tauekel, Erbol27, Zhomart59, Saule, Esim33} from './cast23';
export const Lab23: React.FC<{v?: number}> = ({v = 0}) => { if (v >= 10) return <LabH v={v - 10} />; const c = cam(0, {ang: v * 45, dist: 700, h: 260});
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Back3 cam={c} id="lb" />
    <Stage3 cam={c} objs={[...scatter(40, 900, 3), P3d(Tauekel, -300, 0, 180, {emo: 'stern'}), P3d(Erbol27, -100, 0, 180, {emo: 'worried', pose: 'walk', head: [[0, -30], [90, -20]]}), P3d(Zhomart59, 100, 0, 180, {emo: 'calm', pose: 'walk', voice: 'ЖОМАРТ', head: [[0, 30], [90, 15]]}), P3d(Saule, 300, 0, 180, {}), P3d(Esim33, 0, -200, 180, {})]} />
    <text x={40} y={60} fontSize={40} fill="#fff">ang {v * 45}</text></svg>; };

import {HorseEnd, RideEnd, SilEnd} from '../lib/s2/horseEnd';
import {Horse20} from '../lib/s2/horse';
const LabH: React.FC<{v: number}> = ({v}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#E8D8B0" />
  <RideEnd who={Tauekel} x={300} y={1000} s={1.1} view="front" gait={v ? 'walk' : 'stand'} horse={{coat: '#3A2418', socks: 1, blaze: 'blaze'}} />
  <RideEnd who={Erbol27} x={800} y={1000} s={1.1} view="back" gait={v ? 'walk' : 'stand'} horse={{coat: '#C8A070'}} />
  <HorseEnd x={1200} y={1000} s={1.1} view="front" coat="#8A5A30" blaze="star" />
  <SilEnd x={1550} y={1000} s={0.9} view="front" coat="#6A4A2A" cloth="#2E4A6A" hat="#7A2A1E" spear />
  <SilEnd x={1800} y={1000} s={0.9} view="back" coat="#C8C0B0" cloth="#5A3A2A" hat="#9AA2AC" dulga />
  <Horse20 x={1600} y={500} s={0.5} /></svg>;
