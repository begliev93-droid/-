// ep10: кейіпкерлер (cr7 Footballer қуыршағы негізінде, қысқы киіммен)
import React from 'react';
import {Footballer, FProps, Outfit, FAge} from '../cr7/cast';
type CP = Omit<FProps, 'outfit' | 'age'> & {outfit?: Outfit};
// Әйгерім, 11 — қызыл пуховик, сары шарф, ұзын шаш
export const Aigerim: React.FC<CP> = (p) => <Footballer name="aig" age="kid" hair="long" hairColor="#2A1A14" skin="#E2AE88" scarf="#FFD23F" outfit={{top: '#D7262E', coat: '#D7262E', bottom: '#2A3358', shoes: '#F7F3E8', sleeves: 'long'}} {...p} />;
// Ерасыл, 7 — көк шапка, печенье
export const Erasyl: React.FC<CP> = (p) => <Footballer name="era" age="kid" s={0.85} hair="buzz" hairColor="#2A1A14" skin="#E2AE88" hat="beanie" hatColor="#2E6FD8" outfit={{top: '#2EAF8A', coat: '#2EAF8A', bottom: '#3A4A6A', shoes: '#F78C2B', sleeves: 'long'}} {...p} />;
// Бақыт ата — ақ мұрт, қалпақ, таяқ
export const Ata: React.FC<CP> = (p) => <Footballer name="ata" age="adult" hair="white" hairColor="#ECECEC" beard="mustache" skin="#D9A27C" hat="fedora" hatColor="#4A4A5A" outfit={{top: '#5A4A3A', coat: '#5A4A3A', bottom: '#3A3A4A', shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
export const Ana: React.FC<CP> = (p) => <Footballer name="ana" age="adult" s={0.95} hair="bun" hairColor="#3A2214" skin="#E2AE88" outfit={{top: '#B57FE0', bottom: '#5A4A8A', skirt: true, apron: '#FFFFFF', shoes: '#5A3A2A', sleeves: 'long'}} {...p} />;
// Жанат — жылтыр қызғылт куртка, үлкен күлкі
export const Zhanat: React.FC<CP> = (p) => <Footballer name="zhan" age="adult" hair="gel" hairColor="#1E1E1E" beard="stubble" skin="#D9A27C" outfit={{top: '#FF6FB5', coat: '#FF6FB5', bottom: '#2A2A3A', shoes: '#FFFFFF', sleeves: 'long'}} {...p} />;
// Орманшы Сағат — ұзын сақал, тон, құлақшын
export const Ormanshy: React.FC<CP> = (p) => <Footballer name="orm" age="adult" s={1.12} hair="side" hairColor="#3A2A1A" beard="long" skin="#C98E64" hat="ushanka" hatColor="#6A4A2A" outfit={{top: '#8A6A3A', coat: '#8A6A3A', bottom: '#4A3A2A', shoes: '#2A1A14', sleeves: 'long'}} {...p} />;
// Аяз ата — қызыл тон, ақ сақал
export const AyazAta: React.FC<CP> = (p) => <Footballer name="ayaz" age="adult" hair="white" hairColor="#FFFFFF" beard="long" skin="#E9B48A" hat="santa" hatColor="#C8102E" outfit={{top: '#C8102E', coat: '#C8102E', bottom: '#C8102E', shoes: '#1E1B3A', sleeves: 'long', skirt: true}} {...p} />;
// көпшілік
export const Person: React.FC<CP & {n: number; age?: FAge}> = ({n, age = 'adult', ...p}) => { const C = ['#3A8AD8', '#F78C2B', '#7A5AA8', '#2E9459', '#EF476F', '#5A6EA8']; const H = ['side', 'bun', 'buzz', 'long', 'curly', 'gel'] as const;
  return <Footballer name={'pp' + n} age={age} s={0.95} hair={H[n % 6]} hairColor={['#2A1A14', '#3A2214', '#1E1E1E'][n % 3]} skin={['#E2AE88', '#C98E64', '#8A5A3A'][n % 3]} hat={n % 3 === 0 ? 'beanie' : undefined} hatColor={C[(n + 2) % 6]} outfit={{top: C[n % 6], coat: C[n % 6], bottom: '#3A3A4A', sleeves: 'long', skirt: H[n % 6] === 'long' || H[n % 6] === 'bun'}} {...p} />; };
