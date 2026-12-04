import type { GuideBlock, InlineRun } from './guide-content';

type ItemGroup = { readonly description: string; readonly items: readonly string[] };
const groups: readonly ItemGroup[] = [
  { description: 'Vidasfera potencia ataques físicos y especiales, pero tiene un coste de PS.', items: ['Vidasfera'] },
  { description: 'Las opciones Elegidas aumentan el Ataque o el Ataque Especial, respectivamente, pero te fijan en un movimiento.', items: ['Cinta Elegida', 'Gafas Elegidas'] },
  { description: 'Cinta Fuerte y Gafas Especiales ofrecen un aumento menor para movimientos físicos y especiales, respectivamente, sin fijarte en un movimiento.', items: ['Cinta Fuerte', 'Gafas Especiales'] },
  { description: 'Cinta Xperto potencia solo los golpes supereficaces.', items: ['Cinta Xperto'] },
  { description: 'Estos potenciadores se eligen según el tipo del ataque: Carbón para Fuego, Cinturón Negro para Lucha, Agua Mística y Tabla Linfa para Agua, y Antiderretir para Hielo.', items: ['Carbón', 'Cinturón Negro', 'Agua Mística', 'Tabla Linfa', 'Antiderretir'] },
  { description: 'Las gemas potencian un ataque de su mismo tipo y se consumen. Estas son algunas opciones para planificar un golpe:', items: ['Gema Fantasma', 'Gema Lucha', 'Gema Tierra', 'Gema Siniestro'] },
];
type Profile = { readonly names: string; readonly category: 'físico' | 'especial'; readonly types: string };
const profiles: readonly Profile[] = [
  { names: 'Volcarona', category: 'especial', types: 'Fuego o Bicho' },
  { names: 'Chandelure', category: 'especial', types: 'Fuego o Fantasma' },
  { names: 'Lucario', category: 'físico', types: 'Lucha o Acero' },
  { names: 'Blaziken', category: 'físico', types: 'Fuego o Lucha' },
  { names: 'Darmanitan', category: 'físico', types: 'Fuego' },
  { names: 'Gallade y Medicham', category: 'físico', types: 'Lucha o Psíquico' },
  { names: 'Vanilluxe', category: 'especial', types: 'Hielo' },
  { names: 'Cloyster', category: 'físico', types: 'Hielo o Agua' },
  { names: 'Krookodile', category: 'físico', types: 'Tierra o Siniestro' },
];
const text = (value: string): InlineRun => ({ text: value, marks: [] });
export const NAVIDAD_ITEMS: GuideBlock = {
  kind: 'disclosure', id: 'objetos-dano', title: 'Objetos para aumentar el daño', blocks: [
    { kind: 'paragraph', id: 'objetos-intro', runs: [text('Son alternativas, no requisitos. Elige según los movimientos, el jefe y el plan de tu grupo; comprueba las reglas del encuentro, pues no está confirmado que todas funcionen o estén permitidas igual en Navidad 2026.')] },
    ...groups.flatMap((group, i): GuideBlock[] => [
      { kind: 'paragraph', id: `objetos-grupo-${i}`, runs: [text(group.description)] },
      { kind: 'list', id: `objetos-lista-${i}`, ordered: false, items: group.items.map((name, j) => ({ id: `objeto-${i}-${j}`, runs: [{ text: name, marks: [{ kind: 'item-icon' }] }] })) },
    ]),
    { kind: 'paragraph', id: 'objetos-perfiles-intro', runs: [text('Para cada ficha, considera Vidasfera o Cinta Xperto y las opciones de su categoría: Cinta Elegida o Cinta Fuerte para un atacante físico; Gafas Elegidas o Gafas Especiales para uno especial. También puedes elegir un potenciador o gema del tipo de un movimiento que lleve, si dispones de uno:')] },
    { kind: 'list', id: 'objetos-perfiles', ordered: false, items: profiles.map((profile, i) => ({ id: `perfil-${i}`, runs: [text(`${profile.names} (${profile.category}): ${profile.types}.`)] })) },
  ],
};
