import type { RegionalRaid } from './regional-raid-selector';

const regions = ['Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Teselia'] as const;
const missing = 'MO no indicada en la fuente';
const row = (name: string, stars: 3 | 4, advice: string, entries: readonly (readonly [string, string?])[]): RegionalRaid => ({
  name, stars, advice, locations: entries.map(([place, hm], i) => ({ region: regions[i], place, hm: hm ?? missing })),
});
// Transcripción de la tabla de la guía comunitaria de 2025; consejos de caav (2024).
export const NAVIDAD_RAIDS: readonly RegionalRaid[] = [
  row('Glaceon', 3, 'En 2024 caav propuso cambiar el clima y combinar Fuego y Lucha; coordina los tipos con el Link.', [['Isla 6','Surf'],['Ruta 45'],['Ruta 116','Corte'],['Ruta 210','Treparrocas'],['Ruta 1','Surf']]),
  row('Raichu', 3, 'La ficha de 2024 propone Gravedad para facilitar ataques de Tierra y despejar pantallas.', [['Ruta 10'],['Ruta 32'],['Bosque Petalia'],['Ferrería','Surf'],['Ruta 2','Corte']]),
  row('Stantler', 3, 'La ficha de 2024 recomienda presión de Lucha y retirar Reflejo.', [['Ruta 11'],['Ruta 39'],['Ruta 117'],['Ruta 214'],['Ruta 4','Golpe Roca']]),
  row('Chimecho', 3, 'En 2024 caav propuso atacantes Siniestro y apoyo con Niebla o Anticura.', [['Monte Ascuas'],['Ruta 47','Surf y Cascada'],['Ruta 120','Corte'],['Ruta 222'],['Santuario Abundancia']]),
  row('Sawsbuck', 3, 'En 2024 se propuso reservar Niebla para controlar aumentos de estadísticas.', [['Ruta 16','Corte'],['Ruta 35'],['Ruta 111','MO no indicada en la fuente; bici de carrera (Mach)'],['Bosque Vetusto'],['Ruta 18','Surf']]),
  row('Beartic', 3, 'La ficha de 2024 sugiere cambiar la nieve y preparar Niebla para sus aumentos.', [['Calle Victoria','Fuerza'],['Cueva Oscura','Surf y Destello'],['Calle Victoria'],['Isla Hierro'],['Monte Tuerca']]),
  row('Clefable', 3, 'La propuesta de caav en 2024 usa presión ofensiva de Lucha; no la tomes como plan universal.', [['Monte Moon'],['Calle Victoria','Fuerza'],['Cueva Granito'],['Senda Desolada','Surf y Golpe Roca'],['Guidance Chamber','Fuerza, Surf y Golpe Roca']]),
  row('Tangrowth', 4, 'En 2024 se combinaron atacantes Fuego con Anticura y alternativas Bicho o Hielo.', [['Bosque Verde'],['Bosque Encinar'],['Ruta 119'],['Ruta 212','Corte'],['Bosque Perdido']]),
  row('Vanilluxe', 4, 'La ficha de 2024 propone retirar pantallas y coordinar Fuego y opciones Hielo.', [['Ruta 7'],['Ruta 44'],['Ruta 115','Surf'],['Ruta 217'],['Boquete Gigante']]),
  row('Togekiss', 4, 'En 2024 caav propuso coordinar Viento Afín, daño y Anticura.', [['Ruta 21','Surf'],['Ruta 46','Treparrocas'],['Ruta 111','MO no indicada en la fuente; bici acrobática (Acro)'],['Ruta 207'],['Ruta 14','Surf y Cascada']]),
  row('Gardevoir', 4, 'La ficha de 2024 aconseja acordar tipos y velocidades de los atacantes.', [['Berry Forest'],['Ruinas Alfa'],['Ruta 123','Surf'],['Ruta 221'],['Solar de los Sueños']]),
  row('Salamence', 4, 'En 2024 caav sugirió atacantes Hielo o Dragón y apoyo con Anticura.', [['Sevault Canyon'],['Guarida Dragón','Surf y Torbellino'],['Monte Cenizo'],['Ruta 225','Surf'],['Desert Resort']]),
];
