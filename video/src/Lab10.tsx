import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Aigerim, Erasyl, Ata, Ana, Zhanat, Ormanshy, AyazAta} from './lib/ep10/cast';
import {City, Square, Spruce, KariShyrsha, TreeCorner, Sofa, TV, Clock, Table, Gifts, Market, Mall, Mountains, Forest, Hut, Car, Dog, Saplings, Trail} from './lib/ep10/scenery';
import {Room} from './lib/cr7/scenery';
const S: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080">{children}</svg></AbsoluteFill>;
const Lbl: React.FC<{x: number; t: string}> = ({x, t}) => <text x={x} y={1060} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={30} fill="#FFFFFF" stroke="#1E1B3A" strokeWidth={5} paintOrder="stroke">{t}</text>;
export const Lab10: React.FC = () => <>
  <Sequence from={0} durationInFrames={30}><S><City k="day" trail={1}>
    <Aigerim x={200} y={1000} item="magnifier" pose="point" expr="determined" /><Lbl x={200} t="Әйгерім" />
    <Erasyl x={420} y={1000} item="cookie" pose="hold" noBall expr="happy" /><Lbl x={420} t="Ерасыл" />
    <Ata x={650} y={1000} item="cane" expr="smile" /><Lbl x={650} t="Ата" />
    <Ana x={880} y={1000} expr="smile" /><Lbl x={880} t="Анасы" />
    <Zhanat x={1110} y={1000} item="megaphone" pose="shout" expr="happy" /><Lbl x={1110} t="Жанат" />
    <Ormanshy x={1360} y={1000} item="bucket" expr="neutral" /><Lbl x={1360} t="Орманшы" />
    <AyazAta x={1640} y={1000} item="bag" expr="sad" /><Lbl x={1640} t="Аяз ата" />
  </City></S></Sequence>
  <Sequence from={30} durationInFrames={30}><S><Square k="night" /></S></Sequence>
  <Sequence from={60} durationInFrames={30}><S><Room wall="#FCE1C8" floor="#B07A4A" window="night" lamp><TreeCorner x={1500} y={960} s={1.3} tree={false} /><Sofa x={600} y={960} /><TV x={1000} y={560} s={0.8} label="ЖАҢАЛЫҚ"><Square k="dawn" tree={false} /></TV><Erasyl x={800} y={1000} item="cookie" talk expr="shock" /><Aigerim x={1250} y={1000} item="notebook" expr="focus" /></Room></S></Sequence>
  <Sequence from={90} durationInFrames={30}><S><Market price="×3"><Zhanat x={1500} y={1000} item="megaphone" pose="shout" expr="happy" /></Market></S></Sequence>
  <Sequence from={120} durationInFrames={30}><S><Mall><AyazAta x={1300} y={1000} item="bag" pose="sit" expr="sad" /><Erasyl x={700} y={1000} pose="point" expr="shock" /></Mall></S></Sequence>
  <Sequence from={150} durationInFrames={30}><S><Mountains k="day" road><Car x={900} y={900} s={0.8} /><Spruce x={1500} y={900} s={0.6} walk deco /></Mountains></S></Sequence>
  <Sequence from={180} durationInFrames={30}><S><Forest k="dusk"><Hut x={1150} y={900} s={0.9} /><Ormanshy x={700} y={1000} item="bucket" /><Dog x={420} y={1000} s={0.8} happy /></Forest></S></Sequence>
  <Sequence from={210} durationInFrames={30}><S><Mountains k="night" forest={0.5} ground={760}>{Array.from({length: 14}).map((_, i) => <Spruce key={i} x={100 + i * 130} y={900 + (i % 3) * 40} s={0.5} deco={i % 2 === 0} lights={i % 3 === 0} star={i === 4} id={i} />)}<KariShyrsha x={960} y={1080} s={0.75} eyes={1} /></Mountains></S></Sequence>
  <Sequence from={240} durationInFrames={30}><S><Room wall="#FCE1C8" floor="#B07A4A" window="night" lamp><Table x={960} y={900} /><Clock x={1600} y={300} h={11} m={59} /><Gifts x={300} y={980} /><Ata x={600} y={1000} pose="sit" expr="happy" /><Erasyl x={1300} y={1000} expr="happy" pose="armsUp" /></Room></S></Sequence>
  <Sequence from={270} durationInFrames={30}><S><Mountains k="day" forest={0.6}><Saplings k={1} /><Erasyl x={960} y={1000} item="sapling" pose="hold" noBall expr="happy" /></Mountains></S></Sequence>
</>;
