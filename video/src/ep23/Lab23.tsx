// Сынақ: камера кейіпкерлерді айналып түсіргенде — арқадан көрініс, қимыл тоқтамайды
import React from 'react';
import {Stage3, Back3, scatter, cam, P3d} from '../ep21/sets21';
import {Tauekel, Erbol27, Zhomart59, Saule, Esim33} from './cast23';
export const Lab23: React.FC<{v?: number}> = ({v = 0}) => { const c = cam(0, {ang: v * 45, dist: 700, h: 260});
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Back3 cam={c} id="lb" />
    <Stage3 cam={c} objs={[...scatter(40, 900, 3), P3d(Tauekel, -300, 0, 180, {emo: 'stern'}), P3d(Erbol27, -100, 0, 180, {emo: 'worried', pose: 'walk', head: [[0, -30], [90, -20]]}), P3d(Zhomart59, 100, 0, 180, {emo: 'calm', pose: 'walk', voice: 'ЖОМАРТ', head: [[0, 30], [90, 15]]}), P3d(Saule, 300, 0, 180, {}), P3d(Esim33, 0, -200, 180, {})]} />
    <text x={40} y={60} fontSize={40} fill="#fff">ang {v * 45}</text></svg>; };
