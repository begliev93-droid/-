// ep18 сеттерін тексеру: v=1..9
import React from 'react';
import {SauranOut, Garden, KarizLine, KarizCut, Turkestan, SheikhRoom, Pass, Clash, WinterAul, Besik} from './sets18';
import {Akzhol, Toleu, Aisha, Sheber, Sheikh, Shaybani, Erenshi, Kerey, Zhanibek, Ana, Qarabai, Baby, Mazid, Y, SC} from './common18';
export const Lab18: React.FC<{v: number}> = ({v}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080">
  {v === 1 && <SauranOut gate={0.6}><Erenshi x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo="determined" /><Toleu x={1000} y={Y} s={SC} yaw={0} emo="joy" /><Akzhol x={1300} y={Y} s={SC} yaw={-30} lookAt={700} emo="calm" /></SauranOut>}
  {v === 2 && <Garden><Aisha x={800} y={Y} s={SC} yaw={30} lookAt={1200} emo="smile" /><Sheber x={1200} y={Y} s={SC} yaw={-30} lookAt={800} emo="warm" /></Garden>}
  {v === 3 && <KarizLine winch={1}><Sheber x={600} y={Y} s={SC} yaw={20} lookAt={1200} emo="warm" /></KarizLine>}
  {v === 4 && <KarizCut />}
  {v === 5 && <Turkestan><Mazid x={700} y={Y} s={SC} yaw={30} lookAt={1300} emo="sly" /><Shaybani x={1250} y={Y} s={SC} yaw={-30} lookAt={700} emo="proud" /></Turkestan>}
  {v === 6 && <SheikhRoom fold={0.3}><Sheikh x={700} y={960} s={1.05} pose="sitX" yaw={30} lookAt={1300} emo="calm" /><Shaybani x={1300} y={960} s={1.05} pose="sitX" yaw={-30} lookAt={700} emo="think" /></SheikhRoom>}
  {v === 7 && <Pass><Clash y={760} meet={0.5} /></Pass>}
  {v === 8 && <WinterAul><Kerey x={700} y={Y} s={SC} yaw={30} emo="sad" /><Zhanibek x={1100} y={Y} s={SC} yaw={-20} emo="cry" /></WinterAul>}
  {v === 9 && <g><rect width={1920} height={1080} fill="#C89A6A" /><Besik x={960} y={900} s={1.2} rock={1}><g transform="translate(0,-120)"><Baby x={0} y={60} s={1} yaw={0} emo="smile" /></g></Besik><Ana x={1400} y={Y} s={SC} pose="sitX" yaw={-30} lookAt={960} emo="warm" /><Qarabai x={400} y={Y} s={SC} yaw={30} emo="laugh" /></g>}
</svg>;
