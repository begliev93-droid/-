// ep13 ортақ: кейіпкер нұсқалары, сахна көмекшілері
import React from 'react';
import {Person, PersonP} from '../lib/p2/person';
import {L13} from '../lib/p2/cast13';
import {Purse} from './props';
export {Ayaz2, Khan2, Tokbai2, Daulet, Kulmyrza, Sarsen, Zharshy, Qyzmetshi, Wife, Kid, Guard2} from '../lib/p2/cast13';

type CP = Omit<PersonP, 'look'>;
// нұсқалар: әмиянсыз Құлмырза, бөрігін қолына алған Дәулет, тонды Аяз (сандық)
const KN = {...L13.kulmyrza, purse: undefined};
export const KulmyrzaNP = (p: CP) => <Person name="kulmyrza" voice="ҚҰЛМЫРЗА" {...p} look={KN} />;
const DB = {...L13.daulet, hat: undefined, face: {...L13.daulet.face, hairStyle: 'short' as const}};
export const DauletBare = (p: CP) => <Person name="daulet" voice="ДӘУЛЕТ" {...p} look={DB} />;
// қолдағы бөрік
export const BorikInHand: React.FC = () => <g transform="translate(6,6) rotate(-20)"><path d="M -30 0 Q -32 -40 0 -44 Q 32 -40 30 0 Z" fill="#3C3A40" stroke="#141216" strokeWidth={2.5} /><rect x={-34} y={-6} width={68} height={16} rx={8} fill="#4A3A2E" stroke="#1E160E" strokeWidth={2} /></g>;
// қолдағы әмиян (білезік бағытында)
export const PurseIn: React.FC<{open?: number; r?: number; s?: number}> = ({open = 0, r = 180, s = 0.55}) => <g transform={`rotate(${r}) translate(0,${-10})`}><Purse s={s} open={open} /></g>;
// жер деңгейі мен масштаб
export const Y = 1010, SC = 1.15;
