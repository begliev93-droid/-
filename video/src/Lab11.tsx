import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Aigerim, Erasyl, Ata, Ana, Zerger, Mysshy, Alayaq, Sybailas, Policei, Azhe, Kempir} from './lib/ep11/cast';
export const Lab11: React.FC = () => <AbsoluteFill style={{background: '#EDE3CF'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <rect y={900} width={1920} height={180} fill="#B07A4A" />
  <Aigerim x={120} y={980} item="bracelet" ua={70} el={40} />
  <Erasyl x={300} y={980} item="apple" />
  <Ata x={480} y={980} item="cane" />
  <Ana x={660} y={980} item="wallet" />
  <Zerger x={860} y={980} item="magnet" talk />
  <Zerger x={1040} y={980} glasses="up" expr="focus" />
  <Mysshy x={1220} y={980} item="teacup" />
  <Alayaq x={1400} y={980} item="bracelet" expr="sad" />
  <Sybailas x={1560} y={980} item="phone" />
  <Policei x={1720} y={980} item="whistle" />
  <Azhe x={1860} y={980} expr="happy" />
  <Kempir x={240} y={600} s={0.6} item="money" />
</svg></AbsoluteFill>;
