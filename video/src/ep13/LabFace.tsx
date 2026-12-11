import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Face, emoOf, FaceLook} from '../lib/p2/face';
const V0 = {open: 0, wide: 0, round: 0, closed: 0, speaking: false, emph: 0};
const L: FaceLook = {skin: '#D9A27A', shade: '#A86E4E', lip: '#B5645A', hair: '#1E140E', iris: '#4A2E1A', beard: 'thinMust', eye: 'almond', nose: 'straight'};
const L2: FaceLook = {skin: '#C88A5E', shade: '#94603E', lip: '#A0584C', hair: '#2A1E16', beard: 'full', eye: 'narrow', nose: 'aquiline', jaw: 1.15, age: 0.6, cheekFat: 0.5, doubleChin: true};
export const LabFace: React.FC = () => { const f = useCurrentFrame();
  const yaws = [-90, -60, -30, 0, 30, 60, 90]; const emos = ['neutral', 'laugh', 'angry', 'ashamed', 'shock', 'sad', 'sly'];
  return <AbsoluteFill style={{background: '#7FA9B8'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
    {yaws.map((y, i) => <g key={i} transform={`translate(${160 + i * 260},200)`}><Face L={L} e={emoOf('neutral')} v={V0} yaw={y} hu={90} id={'a' + i} hat={i % 2 ? {kind: 'kalpak', c: '#F2EEE2', trim: '#1A1A1A'} : undefined} t={f} /></g>)}
    {emos.map((em, i) => <g key={i} transform={`translate(${160 + i * 260},540)`}><Face L={L2} e={emoOf(em)} v={V0} yaw={25} hu={90} id={'b' + i} hat={{kind: i % 3 === 0 ? 'borik' : i % 3 === 1 ? 'tymaq' : 'salde', c: '#7A1E2A', fur: '#5A3A26', jewel: '#2E8A6A'}} t={f} /></g>)}
    {emos.map((em, i) => <g key={i} transform={`translate(${160 + i * 260},880)`}><Face L={{...L, beard: 'none', hairStyle: 'short'}} e={emoOf(em)} v={{...V0, open: (i % 3) * 0.4, round: i === 4 ? 1 : 0}} yaw={-20} hu={90} id={'c' + i} t={f} /></g>)}
  </svg></AbsoluteFill>; };
