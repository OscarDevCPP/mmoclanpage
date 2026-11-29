import type { RaidId } from './raid-catalog';

/** Order and AI conditions that are not a single IV or EV. */
export const RAID_BUILD_NOTES: Readonly<Record<RaidId, Readonly<Partial<Record<string, string>>>>> = {
  heatran: {
    '1:Krookodile': 'Comprueba las estadísticas finales: al menos 310 PS y 181 de Defensa Especial.',
    '1:Infernape': 'Necesita al menos 275 de Velocidad sin contar el Pañuelo Elección.',
    '3:Arcanine': 'Debe ser más lento que el Staraptor de P2.',
    '4:Arcanine': 'Debe ser más lento que el Staraptor de P2.',
  },
  cresselia: {
    '1:Darmanitan': 'Su Velocidad final debe quedar por debajo de 269.',
    '4:Gengar': 'Debe actuar después de Sharpedo y antes de Cresselia.',
  },
  meloetta: {
    '1:Suicune': 'No redondees la Defensa Especial a 31 IV: el PDF exige exactamente 20.',
    '2:Slowbro': 'Es el más lento de los cuatro Slowbro.',
    '4:Jirachi': 'Respeta exactamente 120 EV de Def. Esp. para no alterar los objetivos.',
    '4:Slowbro': 'Está preparado para atraer los ataques de Meloetta. Debe ser más rápido que el Slowbro de P3.',
  },
  cobalion: {
    '1:Reuniclus': 'Debe ser más lento que los Ampharos de P3 y P4.',
    '3:Ninetales': 'Sequía es necesaria. Debe actuar tras el segundo ataque de Cobalion.',
    '4:Murkrow': 'Está previsto que caiga ante el Samurott rival.',
  },
  terrakion: {
    '1:Poliwrath': 'Debe superar al Claydol de P2 en Velocidad y actuar primero en el turno 4.',
    '2:Claydol': 'Por encima de los otros Claydol en Velocidad; también debe superar a Terrakion bajo Viento Afín.',
    '4:Claydol': 'Es el más lento de los Claydol: se necesita para que Gravedad salga primero bajo Espacio Raro.',
  },
  virizion: {
    '4:Staraptor': 'Audaz para P4, como para P3. Comprueba que los cuatro Staraptor respeten el rango de Defensa de la variante elegida.',
  },
};
