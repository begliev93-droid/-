import React from 'react';
import {Village, Forest, Campfire, Fireflies, Baobab, SkyBg, Web} from '../lib/scenery6';
import {Villager} from '../lib/cast6';
import {C} from '../lib/theme';
// рамка: сказитель у костра под баобабом, слушатели
export const Griot: React.FC<{talk?: boolean; fire?: number; children?: React.ReactNode}> = ({talk = true, fire = 1, children}) => <>
  <SkyBg sky="night" /><Baobab x={1500} y={1150} s={0.9} night /><Baobab x={250} y={1100} s={0.6} night />
  <rect x={-800} y={930} width={3520} height={900} fill="#3A2A1E" />
  <Campfire x={960} y={990} s={1.1} k={fire} />
  <Villager who="griot" x={700} y={1010} scale={1.05} pose="point" talk={talk} expr="happy" />
  {[[1200, 1040, 'woman', 'adult'], [1380, 1050, 'farmer', 'adult'], [1560, 1030, 'drummer', 'child'], [1100, 1100, 'weaver', 'child'], [380, 1060, 'elder', 'old']].map(([x, y, w, a], i) => <Villager key={i} who={w as 'woman'} age={a as 'adult'} x={x as number} y={y as number} scale={0.9} pose="sit" facing={i === 4 ? 1 : -1} expr="happy" />)}
  <Fireflies n={26} area={[0, 100, 1920, 700]} />{children}</>;
export const Day: React.FC<{children?: React.ReactNode; sky?: 'day' | 'sunset' | 'night' | 'dawn'; fires?: boolean}> = ({children, sky = 'day', fires}) => <Village sky={sky} fires={fires}>{children}</Village>;
export {Forest, Web, C};
