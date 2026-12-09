// ep11: жаңа кейіпкерлер (cr7 Footballer негізінде); тұрақтылар — lib/ep10/cast
import React from 'react';
import {Footballer, FProps, Outfit} from '../cr7/cast';
export {Aigerim, Erasyl, Ata, Ana, Person} from '../ep10/cast';
type CP = Omit<FProps, 'outfit' | 'age'> & {outfit?: Outfit};
// Қуаныш зергер — көзілдірік, қара жилет, ақ көйлек
export const Zerger: React.FC<CP> = (p) => <Footballer name="zer" age="adult" hair="side" hairColor="#5A5A5A" beard="stubble" skin="#D9A27C" glasses="on" outfit={{top: '#F7F3E8', coat: '#F7F3E8', top2: '#2A2F4A', apron: '#2A2F4A', bottom: '#2A2A3A', shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
// Тоқтар ақсақал — ақ сақал, тақия, шапан; саусақтары жасылдау
export const Mysshy: React.FC<CP> = (p) => <Footballer name="mys" age="adult" s={0.96} hair="white" hairColor="#F2F2F2" beard="full" skin="#C98E64" hat="takiya" hatColor="#1E3A6A" handColor="#9AB88A" outfit={{top: '#8A3A2A', coat: '#8A3A2A', bottom: '#3A3A4A', shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
// «Сәуле апай» — жасыл орамал, күлгін пальто
export const Alayaq: React.FC<CP> = (p) => <Footballer name="ala" age="adult" s={0.95} hair="bun" hairColor="#2A1A14" skin="#E2AE88" hat="kerchief" hatColor="#2E9459" outfit={{top: '#7A4A8A', coat: '#7A4A8A', bottom: '#4A3A5A', skirt: true, shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
// сыбайлас — ұзын, қара куртка
export const Sybailas: React.FC<CP> = (p) => <Footballer name="syb" age="adult" s={1.14} hair="buzz" hairColor="#1E1E1E" beard="stubble" skin="#C98E64" outfit={{top: '#1E1E26', coat: '#1E1E26', bottom: '#2A2A3A', shoes: '#111', sleeves: 'long'}} {...p} />;
// Нұрлан — полицей
export const Policei: React.FC<CP> = (p) => <Footballer name="pol" age="adult" s={1.02} hair="buzz" hairColor="#1E1E1E" skin="#D9A27C" hat="police" hatColor="#3A4A6A" outfit={{top: '#4A5A7A', coat: '#4A5A7A', bottom: '#2A3348', shoes: '#111', sleeves: 'long'}} {...p} />;
// әже — ақ орамал, ұзын көйлек
export const Azhe: React.FC<CP> = (p) => <Footballer name="azh" age="adult" s={0.9} hair="bun" hairColor="#D8D8D8" skin="#D9A27C" hat="kerchief" hatColor="#F7F3E8" outfit={{top: '#5A6EA8', coat: '#5A6EA8', bottom: '#3A4A7A', skirt: true, shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
// базардағы әже (қарт кісі, алдануға жақын)
export const Kempir: React.FC<CP> = (p) => <Footballer name="kem" age="adult" s={0.9} hair="bun" hairColor="#CFCFCF" skin="#C98E64" hat="kerchief" hatColor="#C8102E" outfit={{top: '#4A7A5A', coat: '#4A7A5A', bottom: '#3A3A4A', skirt: true, shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
