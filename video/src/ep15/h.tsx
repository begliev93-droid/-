// ep15: ShotFrame/F ep14-тен (Kosh сол санауышты оқиды), сөз уақыты — ep15 кестесінен
import {sentences, FPS} from './sentences';
export {ShotFrame, F, D} from '../ep14/h';
const S = Object.fromEntries(sentences.map((x) => [x.id, x]));
export const wf = (id: string, word: string) => { const se = S[id]; const k = se.text.toLowerCase().indexOf(word.toLowerCase()); if (k < 0) throw new Error(`нет слова ${word} в ${id}`); return Math.round((k / se.text.length) * (se.end - se.start) * FPS); };
export const durS = (id: string) => Math.round((S[id].end - S[id].start) * FPS);
