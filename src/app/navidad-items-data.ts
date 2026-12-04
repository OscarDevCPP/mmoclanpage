import type { GuideBlock } from './guide-content';

const items = [
  ['Vidasfera', '+30 % daño de ataques físicos y especiales a costa de PS.'],
  ['Cinta Elegida', '+50 % Ataque · Te fija en un movimiento.'],
  ['Gafas Elegidas', '+50 % Atq. Esp. · Te fija en un movimiento.'],
  ['Cinta Fuerte', '+10 % potencia de movimientos físicos.'],
  ['Gafas Especiales', '+10 % potencia de movimientos especiales.'],
  ['Cinta Xperto', '+20 % potencia de movimientos supereficaces.'],
  ['Carbón', '+20 % a movimientos de Fuego.'],
  ['Cinturón Negro', '+20 % a movimientos de Lucha.'],
  ['Agua Mística', '+20 % a movimientos de Agua.'],
  ['Antiderretir', '+20 % a movimientos de Hielo.'],
  ['Polvo Plata', '+20 % a movimientos de Bicho.'],
  ['Hechizo', '+20 % a movimientos de Fantasma.'],
  ['Rev. Metálico', '+20 % a movimientos de Acero.'],
  ['Cuchara Tor.', '+20 % a movimientos de Psíquico.'],
  ['Arena Fina', '+20 % a movimientos de Tierra.'],
  ['Gafas Sol', '+20 % a movimientos de Siniestro.'],
  ['Metrónomo', '+20 % potencia al repetir el mismo movimiento.'],
  ['Gemas', '+50 % potencia a un movimiento de su tipo; se consumen.'],
  ['Tablas', '+20 % a movimientos de su tipo mientras están equipadas.'],
] as const;
export const NAVIDAD_ITEMS: GuideBlock = {
  kind: 'disclosure', id: 'objetos-dano', title: 'Objetos para aumentar el daño', blocks: [
    { kind: 'paragraph', id: 'objetos-intro', runs: [{ text: 'Equipa a tus Pokémon con objetos que aumenten el daño para que sus ataques tengan más impacto en la raid. Hay muchas opciones y algunas cuestan más que otras.', marks: [] }] },
    { kind: 'list', id: 'objetos-lista', ordered: false, grid: true, itemCards: true, items: items.map(([name, effect], i) => ({ id: `objeto-${i}`, runs: [{ text: name, marks: [{ kind: 'item-icon' }] }, { text: effect, marks: [] }] })) },
  ],
};
