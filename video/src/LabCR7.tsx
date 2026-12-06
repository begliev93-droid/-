import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CrisKid, CrisTeen, Cris, CrisVet, Mom, Dad, Coach, Messi, Eder, Doctor, Player, KIT, Ball, Trophy, GoldBall} from './lib/cr7/cast';
import {Madeira, Stadium, Room, Bed, Monitor, MapEU, Confetti, Goal, Board, Plane, Spot} from './lib/cr7/scenery';
const S: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080">{children}</svg></AbsoluteFill>;
const Lbl: React.FC<{x: number; t: string}> = ({x, t}) => <text x={x} y={1050} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={30} fill="#FFFFFF" stroke="#1E1B3A" strokeWidth={5} paintOrder="stroke">{t}</text>;
export const LabCR7: React.FC = () => <>
  <Sequence from={0} durationInFrames={30}><S><Stadium night={false} horizon={430} colors={['#FFFFFF', '#D7262E', '#1F9D55']}>
    <CrisKid x={170} y={980} s={1.25} expr="happy" /><Lbl x={170} t="Бала (8)" />
    <CrisTeen x={420} y={980} s={1.05} expr="smile" /><Lbl x={420} t="Жасөспірім" />
    <Cris x={680} y={980} expr="determined" /><Lbl x={680} t="Манчестер" />
    <Cris x={930} y={980} outfit={KIT.real} expr="happy" pose="armsUp" /><Lbl x={930} t="Мадрид" />
    <CrisVet x={1180} y={980} expr="focus" /><Lbl x={1180} t="Капитан" />
    <Messi x={1420} y={980} expr="smile" /><Lbl x={1420} t="Месси" />
    <Coach x={1660} y={980} /><Lbl x={1660} t="Фергюсон" />
  </Stadium></S></Sequence>
  <Sequence from={30} durationInFrames={30}><S><Madeira><Mom x={300} y={1000} pose="wave" expr="smile" /><Dad x={520} y={1000} pose="hold" expr="smile" /><CrisKid x={900} y={1010} s={1.2} pose="dribble" expr="happy" /><Ball x={1040} y={990} rag r={24} /><Player n={1} age="kid" x={1300} y={1010} s={1.1} outfit={KIT.street} pose="run" facing={-1} expr="determined" /><Player n={3} age="kid" x={1560} y={1010} s={1.1} outfit={{...KIT.street, top: '#FFD166'}} pose="cry" tears /></Madeira></S></Sequence>
  <Sequence from={60} durationInFrames={30}><S><Stadium><CrisVet x={760} y={940} s={1.5} pose="stance" expr="focus" /><Goal x={1500} y={760} s={0.7} /><Spot x={760} /></Stadium></S></Sequence>
  <Sequence from={90} durationInFrames={30}><S><Stadium><Cris x={960} y={980} s={1.6} pose="siu" k={0.9} outfit={KIT.real} expr="happy" /><Confetti /></Stadium></S></Sequence>
  <Sequence from={120} durationInFrames={30}><S><Room wall="#BFE3F5" floor="#9AB0C0" window="city"><Bed x={600} y={900} /><Monitor x={1100} y={500} fast={2} /><CrisTeen x={600} y={820} pose="sit" expr="shock" /><Doctor x={1350} y={960} pose="point" expr="neutral" /><Mom x={250} y={960} pose="hands" expr="sad" tears /></Room></S></Sequence>
  <Sequence from={150} durationInFrames={30}><S><MapEU hl={['pt', 'ma', 'gb', 'es']} route={[[536, 846], [680, 640], [840, 200], [820, 600]]} /><Plane x={760} y={420} s={0.5} rot={-30} /></S></Sequence>
  <Sequence from={180} durationInFrames={30}><S><Stadium night horizon={500} colors={['#B5121B', '#1F7A3A', '#FFD23F']}><CrisVet x={700} y={1000} s={1.3} pose="lift" expr="happy" /><Eder x={1050} y={1000} s={1.2} pose="armsUp" expr="happy" /><Player n={2} x={1350} y={1000} s={1.2} outfit={KIT.portugal} pose="clap" expr="happy" /><Confetti /></Stadium></S></Sequence>
  <Sequence from={210} durationInFrames={30}><S><Stadium night dim={0.35}><Board x={960} y={360} text="988" sub="гол · 2026" /><GoldBall x={420} y={760} s={1.1} /><Trophy x={1500} y={760} s={1.6} glow /><Cris x={960} y={1000} s={1.2} outfit={KIT.nassr} expr="smile" /></Stadium></S></Sequence>
</>;
