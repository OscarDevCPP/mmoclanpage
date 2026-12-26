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
    mechanics: [{ id: 'barrera-inicial', trigger: 'Al 100 % de PS', description: 'Raichu hace que sus aliados sean inmunes a los ataques. Concentra el daño en el jefe.' }],
    advice: 'lleva atacantes de Tierra y reserva Gravedad para contrarrestar Levitón. Prepara Demolición para quitar Reflejo y Viento Afín si tu grupo necesita recuperar la ventaja de velocidad.',
  },
];
