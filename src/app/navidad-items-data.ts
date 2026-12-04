import type { GuideBlock } from './guide-content';

const items = [
  ['Vidasfera', 'Potencia ataques físicos y especiales a costa de PS.'],
  ['Cinta Elegida', '+50 % Ataque · Te fija en un movimiento.'],
  ['Gafas Elegidas', '+50 % Atq. Esp. · Te fija en un movimiento.'],
  ['Cinta Fuerte', '+10 % potencia de movimientos físicos.'],
  ['Gafas Especiales', '+10 % potencia de movimientos especiales.'],
  ['Cinta Xperto', 'Potencia movimientos supereficaces.'],
  ['Carbón', 'Potencia movimientos de Fuego.'],
  ['Cinturón Negro', 'Potencia movimientos de Lucha.'],
  ['Agua Mística', 'Potencia movimientos de Agua.'],
  ['Antiderretir', 'Potencia movimientos de Hielo.'],
  ['Polvo Plata', 'Potencia movimientos de Bicho.'],
  ['Hechizo', 'Potencia movimientos de Fantasma.'],
  ['Rev. Metálico', 'Potencia movimientos de Acero.'],
  ['Cuchara Tor.', 'Potencia movimientos de Psíquico.'],
  ['Arena Fina', 'Potencia movimientos de Tierra.'],
  ['Gafas Sol', 'Potencia movimientos de Siniestro.'],
  ['Metrónomo', 'Potencia el movimiento cuando lo repites.'],
  ['Gemas', 'Potencian un movimiento de su tipo y se consumen.'],
  ['Tablas', 'Equipadas, potencian movimientos de su tipo.'],
] as const;
export const NAVIDAD_ITEMS: GuideBlock = {
  kind: 'disclosure', id: 'objetos-dano', title: 'Objetos para aumentar el daño', blocks: [
    { kind: 'paragraph', id: 'objetos-intro', runs: [{ text: 'Un objeto que potencie tu ataque te ayuda a aportar más daño en la raid.', marks: [] }] },
    { kind: 'list', id: 'objetos-lista', ordered: false, grid: true, itemCards: true, items: items.map(([name, effect], i) => ({ id: `objeto-${i}`, runs: [{ text: name, marks: [{ kind: 'item-icon' }] }, { text: effect, marks: [] }] })) },
  ],
};
