// ep12 «Аяз би»: кадрлар (дауыс келгенге дейін — статикалық эскиз; кейін shots-қа көшеді)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ayaz, Khan, Berdibek, Tokbai, Zhaqyp, Erbol, Zhaken, Guard, Villager} from '../lib/ayaz/cast';
import {Horse, HorseFace, Sheep} from '../lib/ayaz/animals';
import {Steppe, Yurt, Cauldron, Pen, OrdaIn, Throne, Chest, Coin} from '../lib/ayaz/scenery';
import {HandShape, INK} from '../lib/ayaz/human';
import {loadFonts} from '../lib/fonts';

// ірі қол (сырты, саусақтар ашық) — аттың көзін басқан алақан. Білезік (0,0), саусақтар -y жаққа
export const BigHand: React.FC<{x: number; y: number; s?: number; rot?: number; flip?: boolean; skin?: string; shade?: string; cuff?: string; fur?: string}> = ({x, y, s = 1, rot = 0, flip, skin = '#C98E62', shade = '#9A6440', cuff = '#A87A48', fur = '#E6D6B4'}) => {
  const fingers: [number, number, number, number][] = [[-46, -120, -64, -262], [-14, -128, -20, -296], [18, -124, 26, -288], [48, -112, 64, -246]];
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <path d="M -70 120 L -80 260 L 90 260 L 80 120 Z" fill={cuff} stroke={INK} strokeWidth={4} />
    <path d="M -86 90 Q 0 70 86 90 L 92 140 Q 0 120 -92 140 Z" fill={fur} stroke={INK} strokeWidth={4} />
    <path d="M 66 -40 Q 120 -60 150 -110 Q 166 -130 150 -146 Q 132 -152 118 -128 Q 100 -96 64 -86 Z" fill={skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {fingers.map(([x1, y1, x2, y2], i) => { const w = i === 3 ? 30 : 34; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2;
      return <g key={i}><path d={`M ${x1 + nx} ${y1 + ny} L ${x2 + nx} ${y2 + ny} A ${w / 2} ${w / 2} 0 0 0 ${x2 - nx} ${y2 - ny} L ${x1 - nx} ${y1 - ny} Z`} fill={skin} stroke={INK} strokeWidth={4} />
        <path d={`M ${x1 + dx * 0.55 - nx * 0.6} ${y1 + dy * 0.55 - ny * 0.6} q ${nx * 0.6} ${ny * 0.6 - 4} ${nx * 1.2} ${ny * 1.2}`} stroke={shade} strokeWidth={2.5} fill="none" />
        <path d={`M ${x2 - dx * 0.08 - nx * 0.5} ${y2 - dy * 0.08 - ny * 0.5} l ${nx} ${ny}`} stroke={shade} strokeWidth={2} /></g>; })}
    <path d="M -80 100 Q -96 -40 -66 -128 Q 0 -150 76 -120 Q 96 -40 84 100 Q 0 116 -80 100 Z" fill={skin} stroke={INK} strokeWidth={4} />
    {[-46, -14, 18, 48].map((a, i) => <ellipse key={i} cx={a} cy={-118} rx={11} ry={6} fill={shade} opacity={0.35} />)}
    <path d="M -30 80 Q -26 10 -40 -90 M 10 84 Q 14 0 4 -96 M 40 80 Q 46 10 40 -90" stroke={shade} strokeWidth={3} fill="none" opacity={0.45} />
  </g>; };
// ірі алақан (жоғары қараған), ортасында тиындар
export const BigPalm: React.FC<{x: number; y: number; s?: number; skin?: string; shade?: string; children?: React.ReactNode}> = ({x, y, s = 1, skin = '#BE8A64', shade = '#8E5E40', children}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -260 280 L -150 110 L 80 150 L 10 320 Z" fill="#7A6A52" stroke={INK} strokeWidth={5} />
  <path d="M -180 130 Q -150 100 -110 110 L 60 150 Q 90 160 80 190 L 40 260 Q -60 240 -150 230 Z" fill="#CFC6B0" stroke={INK} strokeWidth={4} />
  {[[-70, -160, -110, -330], [-10, -176, -20, -360], [50, -170, 76, -340], [100, -140, 150, -280]].map(([x1, y1, x2, y2], i) => { const w = i === 3 ? 44 : 50; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2;
    return <g key={i}><path d={`M ${x1 + nx} ${y1 + ny} L ${x2 + nx} ${y2 + ny} A ${w / 2} ${w / 2} 0 0 0 ${x2 - nx} ${y2 - ny} L ${x1 - nx} ${y1 - ny} Z`} fill={skin} stroke={INK} strokeWidth={5} />
      {[0.35, 0.68].map((t, j) => <path key={j} d={`M ${x1 + dx * t - nx * 0.7} ${y1 + dy * t - ny * 0.7} l ${nx * 1.4} ${ny * 1.4}`} stroke={shade} strokeWidth={3} />)}</g>; })}
  <path d="M -150 40 Q -260 -40 -250 -130 Q -240 -170 -205 -150 Q -180 -110 -150 -60 Z" fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M -150 150 Q -200 20 -130 -150 Q 0 -200 150 -150 Q 200 0 120 150 Q 0 190 -150 150 Z" fill={skin} stroke={INK} strokeWidth={5} />
  <path d="M -110 -60 Q -10 -10 120 -90 M -100 20 Q 0 50 90 0 M -60 -150 Q -100 0 -60 120" stroke={shade} strokeWidth={4} fill="none" opacity={0.7} />
  <path d="M -120 60 Q 0 120 110 40" stroke={shade} strokeWidth={10} fill="none" opacity={0.2} />
  {children}</g>;


export const TOR = '#4A2E1E', TOR_D = '#2A1A10'; // торы ат
export const JIREN = '#A8582A', JIREN_D = '#6A3418';
// кадр масштабы: z, фокус (x,y)
export const Cam: React.FC<{z?: number; fx?: number; fy?: number; children: React.ReactNode}> = ({z = 1, fx = 960, fy = 540, children}) => <g transform={`translate(960,540) scale(${z}) translate(${-fx},${-fy})`}>{children}</g>;
export const Vig: React.FC = () => <g><defs><radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs><rect width={1920} height={1080} fill="url(#vig)" /></g>;
export const Plate: React.FC<{n: number; text: string}> = ({n, text}) => { const fs = Math.min(54, (1180 / Math.max(10, text.length)) * 1.75);
  return <g transform="translate(960,120)"><rect x={-820} y={-62} width={1640} height={124} rx={34} fill="#2A1E14" stroke="#C9A24A" strokeWidth={5} opacity={0.94} />
    <rect x={-800} y={-46} width={240} height={92} rx={22} fill="#C9A24A" /><text x={-680} y={16} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#2A1E14">{n}-САБАҚ</text>
    <text x={120} y={fs * 0.35} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={fs} fill="#F6ECD6">{text}</text></g>; };

// аул (кеш): киіз үйлер, ортада қазан
export const Aul: React.FC<{children?: React.ReactNode; steam?: number}> = ({children, steam = 1}) => <Steppe t="evening" sun={[1650, 470]} horizon={600}>
  {/* киіз үй адамнан ≈1.8 есе биік (кереге ≈ адам бойы): масштаб = 2.4 × сол тереңдіктегі адам */}
  <Yurt x={180} y={680} s={0.62} /><Yurt x={1780} y={672} s={0.55} band="#3A5A7A" /><Yurt x={560} y={735} s={0.95} smoke />
  <Yurt x={1430} y={790} s={1.38} band="#8A1E1E" door="#B5562A" smoke />
  <Cauldron x={1050} y={905} s={0.55} steam={steam} />
  {children}</Steppe>;
export const Crowd: React.FC<{y?: number; s?: number; xs?: number[]}> = ({y = 930, s = 0.85, xs = [160, 300, 440]}) => <g>{xs.map((x, i) => <Villager key={i} kind={i % 2 ? 'man' : 'woman'} tint={i} x={x} y={y + (i % 2) * 14} s={s} expr={i === 1 ? 'smile' : 'neutral'} />)}</g>;

export const BOARD: {id: string; note: string; r: () => React.ReactNode}[] = [
  {id: '001', note: 'Сен — кедей қойшысың: ескі тон, қайың таяқ', r: () => <Cam z={1.9} fx={760} fy={560}><Steppe t="evening" sun={[1500, 520]}><Pen x={1100} y={760} w={700} s={0.8} />{[1150, 1300, 1450, 1580].map((x, i) => <Sheep key={i} x={x} y={790 + (i % 2) * 20} s={0.6} name={'s' + i} graze={i % 2} />)}<Ayaz x={760} y={1000} s={1.25} item="staff" hand="grip" ua={18} el={16} expr="calm" eyes="side" /></Steppe><Vig /></Cam>},
  {id: '002', note: 'Хан ордасы: екі адам бір атқа таласып тұр', r: () => <OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="stern" /><Berdibek x={700} y={850} s={0.95} item="rosary" ua={30} el={70} hand="grip" expr="sly" />
    <Guard x={160} y={1000} s={1.1} item="spear" ua={12} el={-6} hand="grip" /><Guard x={1780} y={1000} s={1.1} facing={-1} item="spear" ua={12} el={-6} hand="grip" />
    <Horse x={960} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="up" head={-6} />
    <Erbol x={560} y={1050} s={1.2} ua={78} el={10} hand="grip" expr="angry" talk={0.5} /><Zhaken x={1490} y={1050} s={1.2} facing={-1} ua={82} el={4} hand="grip" uaB={60} elB={30} expr="angry" /></OrdaIn>},
  {id: '004', note: '«Жоқ, менікі!» — Жәкен', r: () => <Cam z={2.1} fx={1250} fy={560}><OrdaIn><Horse x={960} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="up" head={-6} /><Zhaken x={1490} y={1050} s={1.2} facing={-1} ua={82} el={4} hand="grip" uaB={110} elB={20} handB="open" expr="angry" talk={0.8} /></OrdaIn><Vig /></Cam>},
  {id: '006', note: 'Хан: «Әділ шешсең — бас биім боласың»', r: () => <Cam z={2.0} fx={940} fy={420}><OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="stern" ua={88} el={4} hand="point" talk={0.5} /><Berdibek x={700} y={850} s={0.95} item="rosary" ua={30} el={70} hand="grip" expr="sly" /></OrdaIn><Vig /></Cam>},
  {id: '008', note: 'Заставка: АЯЗ БИ — 1-іс: Екі иесі бар ат', r: () => <g><Steppe t="dawn" sun={[960, 560]} horizon={640}><Ayaz x={960} y={1000} s={0.9} item="staff" hand="grip" ua={18} el={16} /></Steppe><rect width={1920} height={1080} fill="#1A1008" opacity={0.35} />
    <text x={960} y={330} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={170} fill="#F6ECD6" stroke="#2A1E14" strokeWidth={10} paintOrder="stroke" letterSpacing={12}>АЯЗ БИ</text>
    <path d="M 640 380 L 1280 380" stroke="#C9A24A" strokeWidth={5} /><text x={960} y={450} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={54} fill="#E8C870" stroke="#2A1E14" strokeWidth={6} paintOrder="stroke">1-іс: Екі иесі бар ат</text></g>},
  {id: '009', note: 'Кешкі дала: Аяз қойларды қораға айдап келеді', r: () => <Steppe t="evening" sun={[1600, 500]}><Yurt x={1560} y={760} s={0.85} felt="#B8AC92" patched small /><Pen x={1180} y={800} w={300} s={0.8} />
    {[620, 760, 900, 1030, 700, 860].map((x, i) => <Sheep key={i} x={x} y={900 + (i > 3 ? 50 : 0)} s={0.75} name={'a' + i} walk={1} c={i % 3 ? '#E2D6BE' : '#B89A72'} />)}<Ayaz x={420} y={960} s={1.05} pose="walk" item="staff" hand="grip" ua={20} el={10} /></Steppe>},
  {id: '012', note: 'Тоқбай Жақыптың жағасынан алды: «Төле!»', r: () => <Cam z={1.45} fx={760} fy={640}><Aul><Crowd xs={[220, 360, 500]} /><Zhaqyp x={760} y={980} s={1.05} expr="scared" uaB={60} elB={60} handB="open" ua={50} el={70} hand="open" tilt={-6} /><Tokbai x={1000} y={990} s={1.15} facing={-1} ua={72} el={22} hand="fist" expr="angry" talk={0.7} /></Aul><Vig /></Cam>},
  {id: '014', note: 'Жақып: «Мен тек есігіңнің алдынан өттім…»', r: () => <Cam z={2.3} fx={800} fy={520}><Aul><Zhaqyp x={760} y={980} s={1.05} expr="sad" talk={0.5} uaB={60} elB={60} handB="open" ua={40} el={80} hand="open" tilt={-6} /><Tokbai x={1000} y={990} s={1.15} facing={-1} ua={72} el={22} hand="fist" expr="angry" /></Aul><Vig /></Cam>},
  {id: '017', note: 'Топтың шетінде жирен атты жолаушы (киімін ауыстырған хан)', r: () => <Aul><Crowd xs={[480, 620, 760]} s={0.75} y={900} /><Horse x={260} y={960} s={0.85} coat={JIREN} dark={JIREN_D} mane="#5A2A12" saddle="kz" reins="up" /><Khan v="khanDis" name="kd" x={252} y={960 - 152 * 0.85} s={0.85 * 0.98} pose="ride" expr="calm" eyes="side" ua={40} el={50} hand="grip" /></Aul>},
  {id: '018', note: 'Аяз алға шығады: «Иістің де ақысы болуы керек»', r: () => <Aul><Crowd xs={[140, 260]} /><Zhaqyp x={980} y={990} s={1.0} facing={-1} expr="scared" /><Ayaz x={640} y={1000} s={1.18} item="staff" hand="grip" ua={20} el={14} uaB={30} elB={40} expr="calm" talk={0.4} /><Tokbai x={1240} y={1000} s={1.15} facing={-1} expr="shock" /></Aul>},
  {id: '020', note: 'Ірі план: шалдың алақанында үш мыс тиын', r: () => <g><rect width={1920} height={1080} fill="#6A4A30" /><rect width={1920} height={1080} fill="#F2A050" opacity={0.15} /><BigPalm x={1000} y={640} s={1.25}><Coin x={-40} y={-30} s={1.3} rot={-10} /><Coin x={60} y={10} s={1.3} rot={14} /><Coin x={-10} y={60} s={1.25} rot={4} /></BigPalm><Vig /></g>},
  {id: '021', note: 'Аяз тиынды Тоқбайдың құлағының түбінде сылдыратады', r: () => <Cam z={2.3} fx={1030} fy={520}><Aul><Ayaz x={930} y={1000} s={1.18} ua={74} el={94} hand="fist" expr="sly" uaB={10} elB={10} /><Tokbai x={1120} y={1000} s={1.15} facing={1} expr="shock" eyes="back" /></Aul><g>{[0, 1, 2].map((i) => <path key={i} d={`M ${1062 - i * 14} ${470 - i * 10} q -12 12 0 24`} stroke="#FFF0C0" strokeWidth={4} fill="none" />)}</g><Vig /></Cam>},
  {id: '025', note: 'Тоқбай есікті тарс жауып кірді', r: () => <Cam z={2.2} fx={1420} fy={700}><Aul><Yurt x={1380} y={800} s={1.05} band="#8A1E1E" door="#B5562A" /></Aul>{[[-1, -0.5], [-1, 0.3], [1, -0.4], [1, 0.4]].map(([sd, t], i) => <path key={i} d={`M ${1422 + sd * 70} ${730 + t * 80} l ${sd * 40} ${t * 20}`} stroke="#FFF4D8" strokeWidth={6} strokeLinecap="round" />)}<Vig /></Cam>},
  {id: '027', note: 'Жолаушы тымағын көтереді — бұл хан', r: () => <Cam z={2.6} fx={290} fy={460}><Aul><Horse x={260} y={960} s={0.85} coat={JIREN} dark={JIREN_D} mane="#5A2A12" saddle="kz" reins="up" /><Khan v="khanDis" name="kd" x={252} y={960 - 152 * 0.85} s={0.85 * 0.98} pose="ride" expr="warm" ua={130} el={103} hand="grip" hatUp={1} /></Aul><Vig /></Cam>},
  {id: '028', note: '1-сабақ плашкасы (8.6 с, кадрдың жоғарғы бос жерінде)', r: () => <g><Aul steam={0.6}><Zhaqyp x={760} y={980} s={1.05} expr="warm" item="coins" ua={50} el={50} hand="palmUp" /><Ayaz x={1000} y={990} s={1.18} facing={-1} expr="smile" item="staff" hand="grip" ua={18} el={14} /></Aul><Plate n={1} text="Әділдік — екі жаққа бір өлшем" /></g>},
  {id: '029', note: 'Таң: Аяздың лашығына екі жасауыл келді', r: () => <Steppe t="dawn" sun={[300, 560]}><Yurt x={1480} y={770} s={1.0} felt="#B8AC92" patched small smoke /><Pen x={800} y={820} w={420} s={0.9} />{[880, 1000, 1110].map((x, i) => <Sheep key={i} x={x} y={830} s={0.6} name={'d' + i} graze={1} />)}
    <Ayaz x={1250} y={900} s={0.95} facing={-1} expr="calm" item="staff" hand="grip" ua={18} el={12} />
    <Horse x={300} y={960} s={0.8} coat="#2A2420" dark="#141010" saddle="kz" walk={1} /><Guard x={292} y={960 - 152 * 0.8} s={0.8 * 0.98} pose="ride" ua={40} el={50} hand="grip" />
    <Horse x={540} y={1010} s={0.85} coat="#8A6A4A" dark="#4A3424" saddle="kz" walk={1} phase={20} /><Guard name="g2" x={532} y={1010 - 152 * 0.85} s={0.85 * 0.98} pose="ride" ua={40} el={50} hand="grip" /></Steppe>},
  {id: '032', note: 'Бердібек: «Тонынан қой иісі шығып тұр»', r: () => <Cam z={1.5} fx={900} fy={560}><OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="stern" /><Berdibek x={700} y={850} s={0.95} item="rosary" ua={30} el={70} hand="grip" expr="sly" talk={0.5} uaB={-10} /><Ayaz x={1300} y={1040} s={1.2} facing={-1} item="staff" hand="grip" ua={18} el={12} expr="calm" /></OrdaIn><Vig /></Cam>},
  {id: '037', note: 'Ербол аттың мойнынан сипайды', r: () => <Cam z={1.7} fx={1150} fy={600}><OrdaIn><Horse x={1000} y={1040} s={1.05} coat={TOR} dark={TOR_D} blaze reins="down" head={4} /><Erbol x={1420} y={1050} s={1.2} facing={-1} ua={96} el={22} hand="open" expr="sad" talk={0.5} /></OrdaIn><Vig /></Cam>},
  {id: '044', note: 'Ірі план: Аяз аттың екі көзін алақанымен басты', r: () => <g><OrdaIn /><rect width={1920} height={1080} fill="#2A1A10" opacity={0.3} /><HorseFace x={960} y={560} s={1.45} coat={TOR} /><BigHand x={730} y={470} s={0.92} rot={-14} /><BigHand x={1190} y={470} s={0.92} rot={14} flip /><Vig /></g>},
  {id: '047', note: 'Жәкен: «Сол көзі! Сол көзі соқыр!»', r: () => <Cam z={2.2} fx={1380} fy={500}><OrdaIn><Zhaken x={1400} y={1050} s={1.2} facing={-1} ua={95} el={0} hand="point" expr="scared" talk={0.9} uaB={20} elB={60} /></OrdaIn><Vig /></Cam>},
  {id: '052', note: 'Аяз алақанын алды: екі көзі де сау, жалтырайды', r: () => <g><OrdaIn /><rect width={1920} height={1080} fill="#2A1A10" opacity={0.3} /><HorseFace x={960} y={560} s={1.45} coat={TOR} eyesShine={1} /><Vig /></g>},
  {id: '054', note: 'Жәкен тізерлеп кешірім сұрайды', r: () => <OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="stern" /><Berdibek x={700} y={850} s={0.95} item="rosary" ua={30} el={70} hand="grip" expr="neutral" />
    <Zhaken x={1300} y={1040} s={1.2} facing={-1} pose="kneel2" ua={60} el={70} hand="open" uaB={50} elB={80} handB="open" expr="ashamed" /><Ayaz x={760} y={1050} s={1.2} item="staff" hand="grip" ua={18} el={12} expr="calm" />
    <Horse x={300} y={1060} s={0.9} coat={TOR} dark={TOR_D} blaze reins="down" facing={1} /><Erbol x={420} y={1060} s={1.15} ua={60} el={30} hand="grip" expr="smile" /></OrdaIn>},
  {id: '057', note: 'Аяз — бас би: көк барқыт шапан, ақ қалпақ; жасауылдар бас иеді', r: () => <OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="warm" /><Ayaz v="ayazBi" name="ab" x={960} y={1050} s={1.25} expr="calm" ua={30} el={100} hand="open" />
    <Guard x={420} y={1040} s={1.15} pose="bow" item="spear" uaB={10} elB={-4} itemB="none" /><Guard name="g2" x={1500} y={1040} s={1.15} facing={-1} pose="bow" /></OrdaIn>},
  {id: '061', note: 'Таң: Аяз сандықтың алдында тізерлеп отыр (іші көрінбейді)', r: () => <OrdaIn rich={false} morning light={1.6}><Chest x={1150} y={960} s={1.0} open={1} view="low" inside={false} /><Ayaz v="ayazBi" name="ab" x={900} y={1000} s={1.15} pose="kneel" ua={60} el={30} hand="open" eyes="down" expr="calm" /></OrdaIn>},
  {id: '062', note: 'Бердібек есіктің саңылауынан сығалайды', r: () => <Cam z={1.55} fx={1060} fy={700}><Steppe t="dawn" sun={[1700, 460]}><Yurt x={900} y={940} s={2.5} doorOpen={0.22} /><Berdibek x={1250} y={950} s={1.05} facing={-1} pose="kneel" tilt={22} expr="sly" eyes="side" ua={75} el={25} hand="open" /></Steppe><Vig /></Cam>},
  {id: '063', note: 'Бердібек ханның құлағына сыбырлайды', r: () => <Cam z={2.0} fx={880} fy={430}><OrdaIn><Throne x={960} y={830} s={0.75} /><Khan x={940} y={710} s={0.95} pose="sit" expr="stern" eyes="back" /><Berdibek x={790} y={850} s={0.95} tilt={18} ua={50} el={115} hand="open" expr="sly" talk={0.3} /></OrdaIn><Vig /></Cam>},
  {id: '067', note: 'Ірі план: сандықта тек ескі тон, тымақ, қайың таяқ', r: () => <g><rect width={1920} height={1080} fill="#5A3E28" /><rect y={760} width={1920} height={320} fill="#4A3220" /><Chest x={960} y={1260} s={3.6} open={1} /><Vig /></g>},
  {id: '069', note: 'Аяз: «Аяз, әліңді біл», — деймін', r: () => <Cam z={1.7} fx={950} fy={600}><OrdaIn rich={false} light={1.4}><Chest x={720} y={1000} s={0.9} open={1} /><Ayaz v="ayazBi" name="ab" x={1100} y={1040} s={1.2} facing={-1} expr="warm" talk={0.5} ua={40} el={90} hand="open" /></OrdaIn><Vig /></Cam>},
  {id: '071', note: 'Хан Аязды құшақтады; Бердібек басын төмен салды', r: () => <Cam z={1.5} fx={1050} fy={640}><OrdaIn rich={false} light={1.4}><Chest x={500} y={980} s={0.8} open={1} /><Ayaz v="ayazBi" name="ab" x={935} y={1040} s={1.2} expr="warm" ua={70} el={40} eyes="closed" head={6} /><Khan x={1000} y={1040} s={1.2} facing={-1} expr="warm" ua={80} el={42} hand="open" uaB={20} elB={20} eyes="closed" head={8} />
    <Berdibek x={1430} y={1040} s={1.15} facing={-1} expr="ashamed" eyes="down" item="rosary" ua={20} el={50} hand="grip" /></OrdaIn><Vig /></Cam>},
  {id: '080', note: 'Соңғы әзіл: Тоқбай есікті қағып тұр + ЖАЗЫЛ', r: () => <g><Aul><Yurt x={620} y={1010} s={3.0} door="#9A4A22" /><Tokbai x={1060} y={1010} s={1.3} facing={-1} ua={118} el={-100} hand="fist" expr="sly" talk={0.4} /></Aul>
    <g transform="translate(1560,250)"><rect x={-230} y={-60} width={460} height={120} rx={24} fill="#C4302B" stroke="#2A1E14" strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={64} fill="#FFFFFF">ЖАЗЫЛ</text></g></g>},
];

export const Board12: React.FC<{i: number; label?: boolean}> = ({i, label = true}) => { loadFonts(); const b = BOARD[i];
  return <AbsoluteFill style={{background: '#000'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{overflow: 'hidden'}}>{b.r()}
    {label && <g><rect x={20} y={990} width={Math.min(1880, 120 + b.note.length * 22)} height={70} rx={14} fill="#000" opacity={0.6} /><text x={40} y={1038} fontFamily="Rubik" fontWeight={800} fontSize={36} fill="#FFE9A8">{b.id}</text><text x={130} y={1038} fontFamily="Rubik" fontWeight={800} fontSize={34} fill="#FFFFFF">{b.note}</text></g>}
  </svg></AbsoluteFill>; };
// барлық кадр бір рендерде: кадр нөмірі = эскиз нөмірі
import {useCurrentFrame} from 'remotion';
export const BoardSeq: React.FC<{label?: boolean}> = ({label = true}) => { const f = useCurrentFrame(); return <Board12 i={Math.min(BOARD.length - 1, f)} label={label} />; };
export const BOARD_N = BOARD.length;
