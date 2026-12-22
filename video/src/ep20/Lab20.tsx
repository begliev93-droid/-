// ep20 тест: v=1 батырлар, v=2 ат жүрістері, v=3 салт атты
import React from 'react';
import {Horse20} from '../lib/s2/horse';
import {Ride20} from '../lib/s2/ride';
import {Person} from '../lib/p2/person';
import {L19} from '../ep19/cast19';
import {Map20} from '../lib/s2/map';
import {Sky20, Range, Ground20, Fore20, Light20, Yurt20, Tu20} from '../lib/s2/world';
const hero = {...L19.syrym38, build: 'hero' as const, gear: {sabre: '#3A2418', quiver: true, plates: '#6A7480', pauldron: true}};
const Syr = (p: any) => <Person name="syr" {...p} look={hero} />;
export const Lab20: React.FC<{v: number}> = ({v}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <rect width={1920} height={1080} fill="#D8C8A0" /><rect y={760} width={1920} height={320} fill="#B8A070" />
  {v === 1 && <><Person name="a" x={500} y={1000} s={1.3} yaw={30} look={L19.syrym38} emo="calm" /><Syr x={900} y={1000} s={1.3} yaw={30} emo="determined" /><Syr x={1300} y={1000} s={1.3} yaw={-60} emo="calm" A={{sh: 70, el: 20, hand: 'fist'}} />
    <Horse20 x={1700} y={1000} s={1.1} facing={-1} name="h0" /></>}
  {v === 2 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Horse20 key={i} x={260 + (i % 4) * 460} y={i < 4 ? 500 : 1020} s={0.62} gait="gallop" name="g" phase={i / 8} coat={['#7A4A2A', '#2A1E18', '#B8B0A4', '#9A6A3A'][i % 4]} tack={i % 2 ? false : undefined} />)}
  {v === 3 && <><Ride20 who={Syr} x={700} y={1000} s={0.95} gait="gallop" name="r1" horse={{coat: '#3A2A20', dust: true}} p={{emo: 'determined'}} />
    <Ride20 who={Syr} x={1500} y={1000} s={0.95} gait="stand" name="r2" facing={-1} horse={{coat: '#B8B0A4', dapple: true, blaze: 'blaze', socks: 2}} p={{emo: 'calm'}} /></>}
  {v === 4 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Horse20 key={i} x={260 + (i % 4) * 460} y={i < 4 ? 500 : 1020} s={0.62} gait={i < 4 ? 'walk' : 'trot'} name="g" phase={(i % 4) / 4} />)}
  {v === 5 && <Map20 pins={['sairam', 'tashkent', 'samar', 'bukhara', 'turk', 'sauran', 'sygnak', 'otyrar', 'taraz', 'saray', 'ulytau', 'chu', 'kashgar']} hi={['sairam']} tag="шекара — шамамен" />}
  {v === 6 && <><Sky20 t="gold" id="s6" sun={[1500, 300]} rays={1} /><Range id="r1" y={600} h={300} c="#9AA8C0" seed={2} snow={0.5} light="#FFFFFF" blur={2} /><Range id="r2" y={640} h={150} c="#8A8A78" seed={5} light="#E8D8A8" />
    <Ground20 id="g6" y={630} g="gold" flowers={30} /><Yurt20 x={700} y={720} s={0.7} orda smoke /><Yurt20 x={1200} y={700} s={0.45} smoke /><Yurt20 x={1450} y={690} s={0.35} band="#2A6A8A" /><Tu20 x={980} y={760} h={420} s={0.7} />
    <Syr x={1300} y={1010} s={1.15} yaw={-30} emo="calm" /><Fore20 id="f6" /><Light20 id="l6" t="gold" sun={[1500, 300]} haze={0.4} /></>}
</svg>;
