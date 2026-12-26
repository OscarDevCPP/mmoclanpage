import type { PokemonBuild, Stat } from './pokemon-build';

const unknown = { kind: 'unknown' } as const;
const stats = (): Record<Stat, typeof unknown> => ({ PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown });

export const NAVIDAD_SWARM_HUNTER: PokemonBuild = {
  name: 'Smeargle', role: 'Cazador',
  iv: { ...stats(), Ataque: { kind: 'exact', value: 31 }, Velocidad: {
    kind: 'range', min: { value: 27, inclusive: true }, max: { value: 31, inclusive: true },
  } },
  ev: stats(), nature: { kind: 'exact', value: 'Firme' }, ability: { kind: 'exact', value: 'Experto' }, item: unknown,
  moves: [
    { kind: 'exact', value: 'Falsotortazo' },
    { kind: 'exact', value: 'Anegar' },
    { kind: 'exact', value: 'Espora' },
    { kind: 'allowed', values: ['una MO a elección', 'Dulce Aroma'] },
  ],
  fullIvRanges: true,
};

export const NAVIDAD_SWARM_MOBILITY: PokemonBuild = {
  name: 'Dragonite', role: 'Pokémon para MO',
  iv: stats(), ev: stats(), nature: unknown, ability: unknown, item: unknown,
  moves: ['Surf', 'Vuelo', 'Corte', 'Fuerza'].map(value => ({ kind: 'exact', value })),
  note: 'Sin nivel adicional, naturaleza, IV, EV, habilidad ni objeto específicos para este uso.',
  explicitRequirements: true,
};

const build = (name: string, damage: 'Ataque' | 'Ataque Especial', nature: string, note: string | undefined, moves: readonly string[], ability: string): PokemonBuild => ({
  name,
  iv: { ...stats(), [damage]: { kind: 'exact', value: 31, recommended: true }, Velocidad: { kind: 'exact', value: 31, recommended: true } },
  ev: { ...stats(), [damage]: { kind: 'exact', value: 252, recommended: true }, Velocidad: { kind: 'exact', value: 252, recommended: true } },
  nature: { kind: 'exact', value: nature, recommended: true }, ability: { kind: 'exact', value: ability, recommended: true }, item: unknown,
  moves: moves.map(value => ({ kind: 'exact', value, optional: true })), explicitRequirements: true, note,
});
const support = (name: string, moves: readonly string[], note: string): PokemonBuild => ({
  name, iv: stats(), ev: stats(), nature: unknown, ability: { kind: 'exact', value: 'Bromista' }, item: unknown,
  moves: moves.map(value => ({ kind: 'exact', value, optional: true })), note,
});

export const NAVIDAD_ATTACKERS: readonly PokemonBuild[] = [
  build('Volcarona', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Bicho; se usó como referencia para Tangrowth y Gardevoir en 2024. Cuerpo Llama puede quemar por contacto.', ['Lanzallamas (Fuego)', 'Zumbido (Bicho)'], 'Cuerpo Llama'),
  build('Chandelure', 'Ataque Especial', 'Modesta', 'Referencia para Gardevoir en 2024. Absorbe Fuego no activa Infortunio: el movimiento aprovecha un problema de estado del objetivo.', ['Lanzallamas (Fuego)', 'Bola Sombra (Fantasma)', 'Infortunio (Fantasma)'], 'Absorbe Fuego'),
  build('Lucario', 'Ataque', 'Firme', 'A Bocajarro reduce las defensas de quien lo usa. Foco Interno puede evitar retrocesos.', ['A Bocajarro (Lucha)'], 'Foco Interno'),
  build('Blaziken', 'Ataque', 'Firme', 'Envite Ígneo causa daño de retroceso y A Bocajarro reduce las defensas de quien lo usa. Mar Llamas favorece los ataques de Fuego con pocos PS.', ['Envite Ígneo (Fuego)', 'A Bocajarro (Lucha)'], 'Mar Llamas'),
  build('Darmanitan', 'Ataque', 'Alegre', 'El Darmanitan estándar apareció en una estrategia experimental para Articuno en 2025; esta ficha es una variante. Potencia Bruta favorece movimientos compatibles con efectos secundarios. Fuerza Bruta reduce el Ataque y la Defensa de quien lo usa.', ['Envite Ígneo (Fuego)', 'Fuerza Bruta (Lucha)'], 'Potencia Bruta'),
  build('Gallade', 'Ataque', 'Firme', 'Cortante favorece Psicocorte. A Bocajarro reduce las defensas de quien lo usa.', ['Psicocorte (Psíquico)', 'A Bocajarro (Lucha)'], 'Cortante'),
  build('Vanilluxe', 'Ataque Especial', 'Miedosa', 'Rayo Hielo (Hielo), con Ventisca como opción si aseguras el clima. Fue una referencia para una fase de Tangrowth en 2024.', ['Rayo Hielo (Hielo)', 'Ventisca (Hielo)'], 'Nevada'),
  build('Cloyster', 'Ataque', 'Alegre', 'Encadenado garantiza cinco golpes con Carámbano. Fue una opción para Togekiss en 2024.', ['Concha Filo (Agua)', 'Carámbano (Hielo)'], 'Encadenado'),
  build('Krookodile', 'Ataque', 'Alegre', 'Fue una referencia para Gardevoir en 2024. Buena Baza puede ganar potencia si el objetivo actúa primero; antes de usar Terremoto, comprueba a quién afecta.', ['Triturar (Siniestro)', 'Buena Baza (Siniestro)', 'Terremoto (Tierra)'], 'Intimidación'),
  build('Medicham', 'Ataque', 'Firme', 'Si falla Patada Salto Alta, Medicham recibe daño.', ['Psicocorte (Psíquico)', 'Patada Salto Alta (Lucha)'], 'Energía Pura'),
  build('Typhlosion', 'Ataque Especial', 'Modesta', undefined, ['Estallido', 'Lanzallamas', 'Onda Certera'], 'Mar Llamas'),
  build('Charizard', 'Ataque Especial', 'Modesta', undefined, ['Lanzallamas', 'Anillo Ígneo', 'Onda Certera'], 'Mar Llamas'),
  build('Tyranitar', 'Ataque', 'Firme', undefined, ['Buena Baza', 'Triturar', 'Roca Afilada'], 'Chorro Arena'),
  build('Garchomp', 'Ataque', 'Firme', undefined, ['Terremoto', 'Triturar'], 'Velo Arena'),
  build('Rampardos', 'Ataque', 'Firme', undefined, ['Terremoto', 'Testarazo'], 'Rompemoldes'),
  build('Archeops', 'Ataque', 'Firme', undefined, ['Testarazo'], 'Flaqueza'),
];

export const NAVIDAD_SUPPORTS: readonly PokemonBuild[] = [
  support('Whimsicott', ['Viento Afín', 'Pantalla Luz', 'Trapicheo'], 'Trapicheo figura como movimiento huevo de Cottonee.'),
  support('Sableye', ['Reflejo', 'Pantalla Luz', 'Truco'], 'Habilidad oculta Bromista.'),
  support('Murkrow', ['Viento Afín', 'Niebla'], 'Habilidad oculta Bromista.'),
  {
    name: 'Bronzong',
    iv: { ...stats(), PS: { kind: 'exact', value: 31 }, Defensa: { kind: 'exact', value: 31 }, 'Defensa Especial': { kind: 'exact', value: 31 } },
    ev: { ...stats(), PS: { kind: 'exact', value: 252 }, Defensa: { kind: 'exact', value: 126 }, 'Defensa Especial': { kind: 'exact', value: 126 } },
    nature: { kind: 'allowed', values: ['Osada', 'Agitada', 'Floja', 'Plácida', 'Serena', 'Amable', 'Cauta', 'Grosera'] },
    ability: { kind: 'exact', value: 'Levitación' }, item: unknown,
    moves: ['Infortunio', 'Espacio Raro', 'Psiconda', 'Anticura'].map(value => ({ kind: 'exact', value, optional: true })),
  },
  {
    name: 'Smeargle', iv: { ...stats(), Velocidad: { kind: 'exact', value: 31 } },
    ev: { ...stats(), Velocidad: { kind: 'exact', value: 252 } },
    nature: { kind: 'allowed', values: ['Miedosa', 'Alegre', 'Activa', 'Ingenua'] },
    ability: { kind: 'exact', value: 'Ritmo Propio' }, item: { kind: 'exact', value: 'Pañuelo Elegido' },
    moves: [
      { kind: 'exact', value: 'Anticura', optional: true },
      { kind: 'exact', value: 'Dulce Aroma', optional: true },
    ],
  },
];
