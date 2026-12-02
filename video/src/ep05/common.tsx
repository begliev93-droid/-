import React from 'react';
import {Steppe, Yurt, YurtInside} from '../lib/scenery';
import {PitInside, PitTop, Spring, TallGrass} from '../lib/scenery5';
import {Ropes} from '../lib/scenery4';
import {Tostik} from '../lib/cast';
import {Besik} from '../lib/cast5';
import {C} from '../lib/theme';
// зелёная степь у бұлақ / дома
export const Green: React.FC<{sky?: 'day' | 'sunset' | 'night'; children?: React.ReactNode}> = ({sky = 'day', children}) => <><Steppe sky={sky} /><rect x={-700} y={660} width={3300} height={800} fill="#7FA84A" opacity={sky === 'night' ? 0.15 : 0.45} />{children}</>;
// орда Бекторы — ночь, тёмная юрта
export const Orda: React.FC<{children?: React.ReactNode}> = ({children}) => <><Steppe sky="night" /><Yurt x={1550} y={760} scale={0.9} color="#3E1F4E" /><PitTop x={300} y={980} s={0.8} />{children}</>;
// дом Шойынқұлақа внутри
export const Home: React.FC<{night?: boolean; children?: React.ReactNode; besik?: boolean; cry?: boolean; rock?: boolean; angry?: boolean}> = ({night, children, besik = true, cry, rock, angry}) => <><YurtInside night={night} fire light={!night} />{besik && <Besik x={1450} y={1010} s={0.9} cry={cry} rock={rock} angry={angry} />}{children}</>;
// бұлақ
export const Bulak: React.FC<{children?: React.ReactNode}> = ({children}) => <><Green /><Spring x={1100} y={900} s={0.9} />{children}</>;
// Төстік в яме, связанный
export const Bound: React.FC<{x?: number; y?: number; s?: number; expr?: 'sad' | 'determined' | 'happy' | 'shock' | 'tired'; pose?: 'sit' | 'stand' | 'hold'}> = ({x = 960, y = 1040, s = 1.2, expr = 'sad', pose = 'sit'}) => <><Tostik x={x} y={y} scale={s} armor pose={pose} expr={expr} /><Ropes x={x} y={y - 120 * s} s={s * 0.8} /></>;
export {PitInside, PitTop, TallGrass, C};
