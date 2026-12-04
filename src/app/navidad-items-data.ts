import type { GuideBlock } from './guide-content';

const items: readonly string[] = [
  'Vidasfera', 'Cinta Elegida', 'Gafas Elegidas', 'Cinta Fuerte', 'Gafas Especiales',
  'Cinta Xperto', 'Carbón', 'Cinturón Negro', 'Agua Mística', 'Tabla Linfa', 'Antiderretir',
  'Gema Fantasma', 'Gema Lucha', 'Gema Tierra', 'Gema Siniestro',
];
export const NAVIDAD_ITEMS: GuideBlock = {
  kind: 'disclosure', id: 'objetos-dano', title: 'Objetos para aumentar el daño', blocks: [
    { kind: 'paragraph', id: 'objetos-intro', runs: [{ text: 'Un objeto que potencie tu ataque te ayuda a aportar más daño en la raid.', marks: [] }] },
    { kind: 'list', id: 'objetos-lista', ordered: false, grid: true, items: items.map((name, i) => ({ id: `objeto-${i}`, runs: [{ text: name, marks: [{ kind: 'item-icon' }] }] })) },
  ],
};
