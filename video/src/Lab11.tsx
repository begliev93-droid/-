import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Aigerim, Erasyl, Ata, Ana, Zerger, Mysshy, Alayaq, Sybailas, Policei, Azhe, Kempir} from './lib/ep11/cast';
import {Bazaar, Stall, JewelerBooth, CopperStall, Scale, Cylinder, Bracelet, Hallmark, Wrist, PhoneBig, Handbag, Dastarkhan, Bath, BathFront, Crown, Palace} from './lib/ep11/scenery';
import {Kitchen, Notebook} from './ep11/common';
const W: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <svg x={x} y={y} width={630} height={354} viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#fff" />{children}<rect width={1920} height={1080} fill="none" stroke="#000" strokeWidth={8} /></svg>;
export const Lab11: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#333'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <W x={0} y={0}><Bazaar><Stall x={1300} y={1000} kind="melon" /><Alayaq x={700} y={1000} item="bracelet" ua={80} el={30} expr="sad" talk /><Ana x={1000} y={1000} item="bag" /></Bazaar></W>
  <W x={640} y={0}><Bazaar back={false}><JewelerBooth x={960} y={1000}><Zerger x={0} y={-170} glasses="up" expr="focus" /></JewelerBooth></Bazaar></W>
  <W x={1280} y={0}><Bazaar back={false}><CopperStall x={960} y={1000}><Mysshy x={0} y={-160} talk /></CopperStall></Bazaar></W>
  <W x={0} y={360}><Kitchen water><Ana x={1300} y={1000} ua={70} el={40} /><Erasyl x={600} y={1000} item="magnet" ua={80} el={10} /></Kitchen></W>
  <W x={640} y={360}><rect width={1920} height={1080} fill="#E8D2A8" /><Scale x={600} y={800} s={1.6} val="34.0 г"><Bracelet x={0} y={-20} s={0.8} /></Scale><Cylinder x={1350} y={950} s={1.3} ml={8} hl={[4, 8]}><Bracelet x={0} y={-90} s={0.7} tilt={0.3} /></Cylinder></W>
  <W x={1280} y={360}><Hallmark x={960} y={540} /></W>
  <W x={0} y={720}><Wrist /></W>
  <W x={640} y={720}><PhoneBig typed="10" /></W>
  <W x={1280} y={720}><Palace><Bath x={960} y={880} level={1} spill /><BathFront x={960} y={900} /><Crown x={1500} y={600} s={2} /><Handbag x={400} y={1000} open={1} /><Dastarkhan x={960} y={600} s={0.6} /></Palace></W>
</svg></AbsoluteFill>; };
