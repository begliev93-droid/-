// ep19 сеттерін тексеру: v=1..10
import React from 'react';
import {SnowSteppe, SnowBattle, ArbaUi, Samarkand, Palace, SauranBazaar, Map19, GateNear, HoofFelt, Manuscript, Grade, Banner} from './sets19';
import {Akzhol43, Akzhol74, Toleu30, Toleu60, Syrym35, Syrym7, Ana68, Aisha65, Qasym35, QasymW, QasymKhan, Buryndyq40, Shaybani50, Kopes, Ruzbihan, Warrior, Son10, Bekbolat65, Y, SC} from './common19';
export const Lab19: React.FC<{v: number}> = ({v}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080">
  {v === 1 && <><SnowSteppe ravine river snow={0.5}><QasymW x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo="determined" /><Syrym35 x={1000} y={Y} s={SC} yaw={0} emo="calm" /><Toleu60 x={1300} y={Y} s={SC} yaw={-30} lookAt={700} emo="joy" /></SnowSteppe><Grade cold tint="#2A4A7A" k={0.25} /></>}
  {v === 2 && <><SnowSteppe t="storm" snow={0.6}><SnowBattle meet={0.6} /></SnowSteppe><Grade bars={90} tint="#203050" k={0.2} cold /></>}
  {v === 3 && <SnowSteppe t="dusk" drift={0.3}>{[0, 1, 2].map((i) => <ArbaUi key={i} x={300 + i * 600} y={900 - i * 40} s={0.7 - i * 0.12} i={i} smoke={i === 1} />)}</SnowSteppe>}
  {v === 4 && <Samarkand><Shaybani50 x={960} y={Y} s={SC} yaw={0} emo="proud" /></Samarkand>}
  {v === 5 && <Palace><Shaybani50 x={960} y={772} s={0.85} pose="sitThrone" yaw={0} emo="sly" /></Palace>}
  {v === 6 && <SauranBazaar empty={0} forge={1}><Kopes x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo="sad" /><Aisha65 x={1250} y={Y} s={SC} yaw={-30} lookAt={700} emo="worried" /></SauranBazaar>}
  {v === 7 && <SauranBazaar empty={1} forge={0} snow><Toleu30 x={960} y={Y} s={SC} yaw={0} emo="sad" /></SauranBazaar>}
  {v === 8 && <Map19 pins={['sygnak', 'sauran', 'turk', 'otyrar', 'samar', 'bukhara', 'merv']} hi={['mav', 'dk']} ban={1} />}
  {v === 9 && <GateNear><Akzhol43 x={600} y={Y} s={SC} yaw={30} lookAt={1300} emo="calm" /><Syrym7 x={900} y={Y} s={SC} yaw={20} emo="joy" /><Ana68 x={1250} y={Y} s={SC} yaw={-20} emo="warm" /><Qasym35 x={1550} y={Y} s={SC} yaw={-30} emo="determined" /></GateNear>}
  {v === 10 && <><SnowSteppe t="night" snow={0.3}><HoofFelt x={600} y={1000} s={1.2} wrap={1} /><Manuscript x={1300} y={700} s={1.4} /><Ruzbihan x={1600} y={Y} s={SC} yaw={-30} emo="think" /><Banner x={300} y={1000} /></SnowSteppe></>}
  {v === 11 && <SnowSteppe t="day" grass><QasymKhan x={800} y={Y} s={SC} yaw={20} emo="calm" /><Buryndyq40 x={1100} y={Y} s={SC} yaw={-20} emo="proud" /><Akzhol74 x={1400} y={Y} s={SC} yaw={-20} emo="warm" /><Son10 x={500} y={Y} s={SC} emo="joy" /><Bekbolat65 x={250} y={Y} s={SC} emo="joy" /><Warrior i={3} winter x={1700} y={Y} s={SC} emo="stern" /></SnowSteppe>}
</svg>;
