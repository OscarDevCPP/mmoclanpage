import type { NumericRequirement, Stat } from './pokemon-build';
import type { RaidId } from './raid-catalog';

type Stats = Partial<Record<Stat, NumericRequirement>>;
interface BuildCheck { readonly iv?: Stats; readonly ev?: Stats; readonly note: string; }
const exact = (value: number): NumericRequirement => ({ kind: 'exact', value });
const atLeast = (value: number): NumericRequirement => ({ kind: 'range', min: { value, inclusive: true } });

// Only independently useful checks from the written variant; these are not complete sets.
export const RAID_BUILD_CHECKS: Readonly<Record<RaidId, Readonly<Partial<Record<string, BuildCheck>>>>> = {
  heatran: {
    '1:Krookodile': { note: 'Comprueba las estadísticas finales: al menos 310 PS y 181 de Defensa Especial.' },
    '1:Infernape': { note: 'Necesita al menos 275 de Velocidad sin contar el Pañuelo Elección.' },
    '3:Arcanine': { note: 'Debe ser más lento que el Staraptor de P2.' },
    '4:Arcanine': { note: 'Debe ser más lento que el Staraptor de P2.' },
  },
  cresselia: {
    '1:Darmanitan': { note: 'Su Velocidad final debe quedar por debajo de 269.' },
    '3:Bisharp': { ev: { 'Defensa Especial': exact(20) }, note: 'La revisión v2.1 indica Cinta Elección y 20 EV de Defensa Especial para P3.' },
    '4:Gengar': { note: 'Debe actuar después de Sharpedo y antes de Cresselia: consulta el rango de Velocidad en la fuente.' },
  },
  meloetta: {
    '1:Suicune': { iv: { 'Defensa Especial': exact(20) }, note: 'No redondees la Defensa Especial a 31 IV: el reparto afecta al objetivo de la IA.' },
    '2:Slowbro': { iv: { 'Defensa Especial': atLeast(29) }, note: 'Es el más lento de los cuatro Slowbro; comprueba el mínimo y los demás IV con los sets.' },
    '4:Slowbro': { iv: { 'Defensa Especial': exact(31), Velocidad: exact(20) }, note: 'Está preparado para atraer los ataques de Meloetta. Debe ser más rápido que el Slowbro de P3.' },
  },
  cobalion: {
    '1:Reuniclus': { note: 'La fuente indica 361 PS y 218 de Defensa Especial. Debe ser más lento que los Ampharos de P3 y P4.' },
    '3:Ninetales': { note: 'Sequía es necesaria. Revisa su Velocidad: debe actuar tras el segundo ataque de Cobalion.' },
    '4:Murkrow': { ev: { PS: exact(0), 'Defensa Especial': exact(0) }, note: 'Bromista y poca resistencia: está previsto que caiga ante el Samurott rival.' },
  },
  terrakion: {
    '1:Poliwrath': { ev: { PS: exact(0), Defensa: exact(0), Velocidad: exact(252) }, note: 'Debe superar al Claydol de P2 en Velocidad y actuar primero en el turno 4.' },
    '2:Claydol': { note: 'Por encima de los otros Claydol en Velocidad; también debe superar a Terrakion bajo Viento Afín.' },
    '4:Claydol': { note: 'Es el más lento de los Claydol: se necesita para que Gravedad salga primero bajo Espacio Raro.' },
  },
  virizion: {
    '1:Jynx': { iv: { Velocidad: atLeast(30) }, ev: { Velocidad: exact(252) }, note: 'Despiste y 284 o más de Velocidad final para el comienzo.' },
    '2:Jynx': { iv: { Velocidad: atLeast(30) }, ev: { Velocidad: exact(252) }, note: 'Despiste y 284 o más de Velocidad final para el comienzo.' },
    '3:Jynx': { iv: { Velocidad: atLeast(30) }, ev: { Velocidad: exact(252) }, note: 'Despiste y 284 o más de Velocidad final para el comienzo.' },
    '4:Staraptor': { note: 'Audaz para P4, como para P3. Comprueba que los cuatro Staraptor tengan la misma Defensa final.' },
  },
};
