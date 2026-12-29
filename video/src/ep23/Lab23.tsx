// Сынақ: камера кейіпкерлерді айналып түсіргенде — арқадан көрініс, қимыл тоқтамайды
import React from 'react';
import {Stage3, Back3, scatter, cam, P3d} from '../ep21/sets21';
import {Tauekel, Erbol, Abdolla, Zhomart58} from '../ep22/cast22';
export const Lab23: React.FC<{v?: number}> = ({v = 0}) => { const c = cam(0, {ang: v * 45, dist: 1100, h: 260});
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><Back3 cam={c} id="lb" />
    <Stage3 cam={c} objs={[...scatter(40, 900, 3), P3d(Tauekel, -180, 0, 150, {emo: 'stern', voice: 'X'}), P3d(Erbol, 200, 40, 200, {emo: 'calm', pose: 'walk'}), P3d(Abdolla, 20, -260, 180, {emo: 'smile'}), P3d(Zhomart58, 60, 260, 0, {emo: 'calm', A: {sh: 30, el: 60}})]} />
    <text x={40} y={60} fontSize={40} fill="#fff">ang {v * 45}</text></svg>; };
