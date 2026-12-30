import type { NumericRequirement, PokemonBuild, Requirement, Stat } from './pokemon-build';
import type { RaidAction, RaidTurn } from './raid-turns';

// PS / Ataque / Defensa / Ataque Especial / Defensa Especial / Velocidad.
// «—» transcribe un IV indiferente de la tabla; un 0 se conserva como valor exacto.
type StatValue = number | '—';
type Spread = readonly [StatValue, StatValue, StatValue, StatValue, StatValue, StatValue];
const stat = (value: StatValue): NumericRequirement => value === '—' ? { kind: 'any' } : { kind: 'exact', value };
const spread = ([hp, atk, def, spa, spd, spe]: Spread): Record<Stat, NumericRequirement> => ({
  PS: stat(hp), Ataque: stat(atk), Defensa: stat(def),
  'Ataque Especial': stat(spa), 'Defensa Especial': stat(spd), Velocidad: stat(spe),
});
const exact = (value: string): Requirement<string> => ({ kind: 'exact', value });
const build = (
  name: string, ev: Spread, iv: Spread, nature: string, ability: string, item: string,
  ...moves: (string | readonly string[])[]
): PokemonBuild => ({
  name, ev: spread(ev), iv: spread(iv), nature: exact(nature), ability: exact(ability), item: exact(item),
  moves: moves.map(move => typeof move === 'string' ? exact(move) : { kind: 'allowed', values: move }),
});

const zero = [0, 0, 0, 0, 0, 0] as const;
const specialFast = [0, 0, 0, 252, 0, 252] as const;
const special = [0, 0, 0, 252, 0, 0] as const;
const fullExceptAttack = [31, '—', 31, 31, 31, 31] as const;
const grass = ['Energibola', 'Hierba Lazo'] as const;

export const SUICUNE_PARTIES = [
  [
    build('Jynx', [0, 0, 0, 0, 252, 252], [31, 0, 0, 0, 31, 31], 'Rara', 'Piel Seca', 'Llamasfera', 'Truco', 'Llanto Falso', 'Seducción', 'Espacio Raro'),
    build('Vileplume', [0, 0, 0, 252, 252, 0], [31, 0, 0, 31, 31, 0], 'Modesta', 'Clorofila', 'Gema Planta', 'Lluevehojas'),
    build('Cradily', [252, 0, 0, 0, 252, 0], [31, 0, 0, 0, 31, 0], 'Serena', 'Colector', 'Chaleco Asalto', grass, 'Poder Pasado'),
    build('Murkrow', zero, zero, 'Dócil', 'Bromista', 'Baya Magua', 'Viento Afín'),
    build('Zapdos', specialFast, fullExceptAttack, 'Miedosa', 'Presión', 'Gafas Elegidas', 'Trueno'),
  ], [
    build('Sableye', zero, [31, 0, 31, 0, 31, 0], 'Agitada', 'Bromista', 'Refleluz', 'Pantalla Luz', 'Gravedad', 'Último Lugar'),
    build('Shaymin Forma Cielo', special, fullExceptAttack, 'Alocada', 'Dicha', 'Gema Planta', 'Fogonazo'),
    build('Zapdos', specialFast, fullExceptAttack, 'Modesta', 'Presión', 'Gema Eléctrica', 'Trueno'),
    build('Cradily', [210, 0, 0, 0, 200, 100], [31, 0, 0, 31, 31, 31], 'Serena', 'Colector', 'Chaleco Asalto', 'Constricción (Wrap)', grass),
    build('Exeggutor', zero, [31, 0, 31, 31, 31, 31], 'Rara', 'Clorofila', 'Baya Magua', 'Gravedad', 'Pantalla Luz', 'Lluevehojas'),
    build('Roserade', specialFast, [0, 0, 0, 31, 0, 31], 'Modesta', 'Cura Natural', 'Gafas Elegidas', 'Lluevehojas'),
  ], [
    build('Murkrow', zero, zero, 'Rara', 'Bromista', 'Banda Focus', 'Viento Afín'),
    build('Virizion', [0, 0, 0, 252, 246, 12], [31, 0, 31, 31, 31, 31], 'Modesta', 'Justiciero', 'Vidasfera', 'Rayo Solar', 'Lluevehojas', 'Velo Sagrado'),
    build('Roserade', [0, 0, 100, 252, 0, 158], [31, 0, 31, 31, 31, 31], 'Modesta', 'Cura Natural', 'Gema Planta', 'Lluevehojas', 'Seducción'),
    build('Ampharos', [0, 0, 0, 252, 252, 0], [31, 0, 0, 31, 31, 31], 'Modesta', 'Más', 'Flecha Venenosa', 'Trueno', 'Movimiento Sísmico', 'Seducción', 'Lanzamiento'),
    build('Shaymin Forma Cielo', specialFast, fullExceptAttack, 'Modesta', 'Dicha', 'Gafas Elegidas', 'Fogonazo'),
    build('Zapdos', [0, 0, 0, 252, 0, 80], fullExceptAttack, 'Modesta', 'Presión', 'Gema Eléctrica', 'Trueno'),
  ], [
    build('Ninetales', [50, 0, 50, 0, 90, 100], [31, '—', 31, '—', 31, 31], 'Rara', 'Sequía', 'Casco Dentado', 'Seducción'),
    build('Shaymin Forma Cielo', special, [31, '—', 31, 31, 31, 29], 'Alocada', 'Dicha', 'Gema Planta', 'Fogonazo'),
    build('Virizion', [80, 0, 0, 252, 0, 12], fullExceptAttack, 'Afable', 'Justiciero', 'Vidasfera', 'Lluevehojas', 'Velo Sagrado', 'A Bocajarro'),
    build('Ampharos', [0, 0, 0, 252, 242, 12], [31, 31, 31, 31, 31, 31], 'Modesta', 'Más', 'Gafas Elegidas', 'Trueno'),
    build('Zapdos', specialFast, fullExceptAttack, 'Modesta', 'Presión', 'Gema Eléctrica', 'Trueno'),
    build('Roserade', specialFast, [0, 0, 0, 31, 0, 31], 'Que no baje Velocidad', 'Cura Natural', 'Semilla Milagro', 'Lluevehojas'),
  ],
] as const;

const action = (pokemon: string, move: string, target?: string): RaidAction => ({ pokemon, move, target });
const turn = (number: number, note: string, ...actions: [RaidAction, RaidAction, RaidAction, RaidAction]): RaidTurn => ({ number, note, actions });

export const SUICUNE_TURNS: readonly RaidTurn[] = [
  turn(1, 'La apertura cuenta con dos activaciones del Casco Dentado.',
    action('Jynx', 'Truco', 'Suicune'), action('Sableye', 'Pantalla Luz'), action('Murkrow', 'Viento Afín'), action('Ninetales', 'Seducción')),
  turn(2, 'No reinicies solo porque el primer Fogonazo no baje la Defensa Especial.',
    action('Jynx', 'Llanto Falso'), action('Sableye', 'Gravedad'), action('Virizion', 'Rayo Solar'), action('Shaymin Forma Cielo', 'Fogonazo')),
  turn(3, 'La tabla sitúa el cambio de resistencia cerca del 75 % de PS.',
    action('Jynx', 'Seducción'), action('Shaymin Forma Cielo', 'Fogonazo'), action('Virizion', 'Lluevehojas'), action('Virizion', 'Lluevehojas')),
  turn(4, 'Si el Zapdos del P2 se congela, el turno puede desviarse del plan.',
    action('Jynx', 'Espacio Raro'), action('Zapdos', 'Trueno'), action('Roserade', 'Lluevehojas'), action('Virizion', 'Velo Sagrado')),
  turn(5, 'Elige la alternativa según qué Pokémon siga en campo.',
    action('Jynx', 'Llanto Falso'), action('Cradily', 'Constricción'), action('Roserade o Ampharos', 'Seducción'), action('Ampharos o Virizion', 'Trueno con Ampharos, o A Bocajarro con Virizion')),
  turn(6, 'Si Suicune ya está paralizado, P3 usa Movimiento Sísmico. Si no, usa Lanzamiento con Flecha Venenosa.',
    action('Vileplume', 'Lluevehojas'), action('Cradily', 'Energibola o Hierba Lazo'), action('Ampharos', 'Movimiento Sísmico o Lanzamiento'), action('Ampharos', 'Trueno')),
  turn(7, 'Si Suicune quedó paralizado en vez de envenenado, no cuentes con el daño de veneno para el remate.',
    action('Cradily', 'Energibola o Hierba Lazo'), action('Cradily', 'Energibola o Hierba Lazo'), action('Ampharos', 'Trueno'), action('Ampharos', 'Trueno')),
  turn(8, 'Prepara los relevos para el cierre.',
    action('Cradily', 'Energibola o Hierba Lazo'), action('Exeggutor', 'Gravedad'), action('Ampharos', 'Movimiento Sísmico'), action('Ampharos', 'Trueno')),
  turn(9, 'Entre los ataques, el orden es Shaymin del P3 → Zapdos del P4 → Roserade del P2.',
    action('Murkrow', 'Viento Afín'), action('Roserade', 'Lluevehojas'), action('Shaymin Forma Cielo', 'Fogonazo'), action('Zapdos', 'Trueno')),
  turn(10, 'El orden de daño buscado es Eléctrico → Planta → Eléctrico.',
    action('Zapdos', 'Trueno'), action('', 'Apoya con daño si hace falta'), action('Zapdos', 'Trueno'), action('Roserade', 'Lluevehojas')),
  turn(11, 'No necesitas este turno si Suicune ya cayó.',
    action('', 'Remata con un ataque de Planta si hace falta'), action('', '—'), action('', '—'), action('', '—')),
];
