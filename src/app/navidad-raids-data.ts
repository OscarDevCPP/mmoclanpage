import type { RegionalRaid } from './regional-raid-selector';

export const NAVIDAD_RAIDS: readonly RegionalRaid[] = [
  {
    name: 'Glaceon', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Isla 6', hm: 'Surf' },
      { region: 'Johto', place: 'Ruta 45' },
      { region: 'Hoenn', place: 'Ruta 116', hm: 'Corte' },
      { region: 'Sinnoh', place: 'Ruta 210', hm: 'Treparrocas' },
      { region: 'Teselia', place: 'Ruta 1', hm: 'Surf' },
    ],
    mechanics: [
      { id: 'proteccion-inicial', trigger: 'Desde el inicio', description: 'se activa Señuelo automáticamente. Los ataques de un solo objetivo dirigidos a Glaceon se desvían a sus aliados.' },
      { id: 'nieve', trigger: 'Al 80 % de PS', description: 'Glaceon activa la nieve y recupera PS cada turno gracias a Gélido. En esta raid, ningún otro clima puede sustituir la nieve: Sequía no la elimina.' },
      { id: 'reflejo', trigger: 'Al 65 % de PS', description: 'Glaceon usa Reflejo.' },
      { id: 'paz-mental', trigger: 'Al 50 % de PS', description: 'Glaceon usa Paz Mental.' },
    ],
    advice: 'Prioriza ataques especiales de Fuego que alcancen a varios objetivos, como Onda Ígnea y Estallido. '
      + 'Repartan entre todo el grupo uno o dos Pokémon con Anticura. '
      + 'Al menos una persona debe llevar Niebla para borrar las subidas de Paz Mental; Murkrow con Bromista es una opción. '
      + 'Si entras con jugadores al azar, prepara uno de estos equipos de seis: 5 con ataques de Fuego de área + 1 con Niebla; o 4 con ataques de Fuego de área + 1 con Niebla + 1 con Anticura.',
  },
  {
    name: 'Raichu', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Ruta 10' },
      { region: 'Johto', place: 'Ruta 32' },
      { region: 'Hoenn', place: 'Bosque Petalia' },
      { region: 'Sinnoh', place: 'Forja Fuego', hm: 'Surf' },
      { region: 'Teselia', place: 'Ruta 2', hm: 'Corte' },
    ],
    mechanics: [
      { id: 'barrera-inicial', trigger: 'Al inicio (100 % de PS)', description: 'dos Clefairy inmunes al daño reducen el daño que recibe Raichu con Compiescolta.' },
      { id: 'leviton', trigger: 'Entre el 75 % y el 85 % de PS', description: 'Raichu usa Levitón y se vuelve inmune a los ataques de Tierra.' },
      { id: 'reflejo', trigger: 'Alrededor del 60 % de PS', description: 'Raichu usa Reflejo.' },
      { id: 'maquinacion', trigger: 'Alrededor del 30 % de PS', description: 'Raichu usa Maquinación.' },
    ],
    advice: 'Tierra + Gravedad: lleva de 4 a 5 atacantes físicos de tipo Tierra con Terremoto por jugador, como Krookodile, Garchomp, Golurk o Mamoswine. '
      + 'Usa Gravedad con Sableye o Alakazam en cuanto Raichu active Levitón, normalmente en el turno 2, antes de volver a usar Terremoto. Un segundo usuario de Gravedad puede servir de respaldo. '
      + 'Abre con Viento Afín de Murkrow y renuévalo si el combate se alarga. Si tu equipo hace suficiente daño, sigue atacando sin quitar Reflejo. '
      + 'Sol + Fuego: activa el sol y reparte dos Murkrow entre jugadores para turnarse con Viento Afín. Empieza con atacantes físicos de Fuego y pasa a especiales cuando Raichu use Reflejo. Así no dependes de Gravedad.',
  },
];
