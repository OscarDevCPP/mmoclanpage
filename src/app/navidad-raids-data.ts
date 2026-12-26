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
    mechanics: [{ id: 'proteccion-inicial', trigger: 'Al inicio', description: 'sus aliados protegen a Glaceon.' }],
    advice: 'lleva ataques de Fuego que alcancen a varios objetivos y usa Sequía para quitar la nieve. Ten a mano Demolición para retirar Reflejo y ataques de Lucha para seguir haciendo daño si Glaceon se adapta a Fuego. Velo Sagrado protege al grupo de Canto.',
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
