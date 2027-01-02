import type { InlineRun } from './guide-content';
import type { NumericRequirement, PokemonBuild, Stat } from './pokemon-build';
import type { RaidAction, RaidTurn } from './raid-turns';
import type { RegionalRaid } from './regional-raid-selector';

const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const runs = (...parts: (string | InlineRun)[]): readonly InlineRun[] =>
  parts.map(part => typeof part === 'string' ? { text: part, marks: [] } : part);

const unknown = { kind: 'unknown' } as const;
const exact = <T>(value: T) => ({ kind: 'exact', value } as const);
const recommended = (value: number): NumericRequirement => ({ ...exact(value), recommended: true });
const bulkIv: NumericRequirement = {
  kind: 'range', min: { value: 20, inclusive: true }, max: { value: 31, inclusive: true }, recommended: true,
};
const unspecifiedStats: Record<Stat, NumericRequirement> = {
  PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown,
};

type TrainingStats = Partial<Record<Stat, NumericRequirement>>;
const offensiveTraining = (stat: 'Ataque' | 'Ataque Especial', speedEv = 252) => ({
  iv: { [stat]: recommended(31), Velocidad: recommended(31) },
  ev: { [stat]: recommended(252), Velocidad: recommended(speedEv) },
});
const physicalTraining = offensiveTraining('Ataque');
const specialTraining = offensiveTraining('Ataque Especial');

function plannedPokemon(
  name: string, move: string, item: string, options?: { ability?: string; iv?: TrainingStats; ev?: TrainingStats; fullIvRanges?: boolean },
): { build: PokemonBuild; action: RaidAction } {
  return {
    build: {
      name, moves: [exact(move)], item: exact(item), ability: options?.ability ? exact(options.ability) : unknown,
      nature: unknown, iv: { ...unspecifiedStats, ...options?.iv }, ev: { ...unspecifiedStats, ...options?.ev },
      fullIvRanges: options?.fullIvRanges,
    },
    action: { pokemon: name, move },
  };
}

const typhlosion = plannedPokemon('Typhlosion', 'Estallido', 'Gafas Elegidas', specialTraining);
const defog = plannedPokemon('Whimsicott', 'Despejar', 'Baya Zidra', {
  ev: { PS: exact(252), 'Defensa Especial': exact(252) },
});
const ninetales = plannedPokemon('Ninetales', 'Sofoco', 'Gafas Elegidas', { ...offensiveTraining('Ataque Especial', 248), ability: 'Sequía' });
const switcheroo = plannedPokemon('Whimsicott', 'Trapicheo', 'Llamasfera');
const charizard = plannedPokemon('Charizard', 'Sofoco', 'Vidasfera', { ...specialTraining, ability: 'Poder Solar' });
const volcarona = plannedPokemon('Volcarona', 'Sofoco', 'Chaleco Asalto', {
  iv: { ...specialTraining.iv, PS: bulkIv, 'Defensa Especial': bulkIv }, fullIvRanges: true,
  ev: { 'Ataque Especial': exact(252), 'Defensa Especial': exact(62), Velocidad: exact(196) },
});
const archeops = plannedPokemon('Archeops', 'Testarazo', 'Cinta Elegida', physicalTraining);
const murkrow = plannedPokemon('Murkrow', 'Chirrido', 'Sin objeto', { ability: 'Bromista' });
const darmanitan = plannedPokemon('Darmanitan', 'Envite Ígneo', 'Carbón', physicalTraining);
const espeon = plannedPokemon('Espeon', 'Psíquico', 'Banda Focus', specialTraining);

const targetBoss = (action: RaidAction): RaidAction => ({ ...action, target: 'Jirachi' });
const idle: RaidAction = { pokemon: '', move: '—' };
const turn = (number: number, note: string, ...actions: [RaidAction, RaidAction, RaidAction, RaidAction]): RaidTurn =>
  ({ number, note, actions });

// Secuencia y alineación de la tabla de wsir, sin mezclar las sustituciones de su grabación.
const turns = [
  turn(1, 'Tumben a Clefairy con Estallido. P4 le pasa la Llamasfera a Jirachi. PS de referencia: ~92 %.',
    typhlosion.action, defog.action, ninetales.action, targetBoss(switcheroo.action)),
  turn(2, 'Completen el segundo Despejar y activen el primer Deseo Oculto★. Whimsicott debe caer después de actuar. PS de referencia: ~77 %.',
    charizard.action, defog.action, charizard.action, charizard.action),
  turn(3, 'Los cuatro Volcarona deben aguantar Deseo Oculto★ y atacar para activar la primera inversión. PS de referencia: ~57 %.',
    volcarona.action, volcarona.action, volcarona.action, volcarona.action),
  turn(4, 'Usen Chirrido antes de los tres Testarazos. Aparece el escudo y los tipos vuelven a la normalidad al cerrar el turno. PS de referencia: ~42 %.',
    archeops.action, archeops.action, archeops.action, targetBoss(murkrow.action)),
  turn(5, 'Vuelvan a Fuego para activar el segundo Deseo Oculto★. PS de referencia: ~22 %.',
    darmanitan.action, darmanitan.action, darmanitan.action, darmanitan.action),
  turn(6, 'Entren con todos los PS para que Banda Focus aguante Deseo Oculto★. Ataquen con Psíquico bajo la segunda inversión. PS de referencia: ~2 %.',
    espeon.action, espeon.action, espeon.action, espeon.action),
  turn(7, 'Si Jirachi sigue en pie, P2 remata con Estallido.',
    idle, typhlosion.action, idle, idle),
];

const parties = [
  { lead: 'Typhlosion', team: [typhlosion, charizard, volcarona, archeops, darmanitan, espeon] },
  { lead: 'Whimsicott (Despejar)', team: [defog, volcarona, archeops, darmanitan, espeon, typhlosion] },
  { lead: 'Ninetales', team: [ninetales, charizard, volcarona, archeops, darmanitan, espeon] },
  { lead: 'Whimsicott (Trapicheo)', team: [switcheroo, charizard, volcarona, murkrow, darmanitan, espeon] },
];

export const NAVIDAD_JIRACHI_HARD: RegionalRaid = {
  name: 'Jirachi', stars: 5,
  openingLine: '«Quiten las rocas en los dos primeros turnos y alternen Fuego, Roca y Psíquico según se inviertan los tipos.»',
  requirements: { kind: 'list', id: 'jirachi-5-requisitos', ordered: false, items: [
    { id: 'nivel-eo', runs: runs('El combate tiene un límite de nivel 100. Cada jugador debe llevar al menos ', strong('dos Pokémon con su EO'), '.') },
    { id: 'modo-normal', runs: runs('Completen primero ', strong('Jirachi de 4 estrellas'), '.') },
  ] },
  locationInstruction: { kind: 'paragraph', id: 'jirachi-5-ubicacion', runs: runs('Usen la ', strong('Estrella de deseos'), ', que se forma al derrotar a las 12 raids, para ir a ', strong('Birth Island'), ' y elegir el combate de 5 estrellas.') },
  mechanics: [
    { id: 'rocas', trigger: 'Al inicio', description: 'Jirachi coloca Trampa Rocas★. Hacen falta dos Despejar para retirarlas por completo.' },
    { id: 'primer-deseo', trigger: 'Alrededor del 85 % de PS', description: 'prepara el primer Deseo Oculto★. El golpe llega con retraso.' },
    { id: 'inversion', trigger: 'Cerca del 60 % de PS', description: 'se invierten las efectividades. Roca y Psíquico pasan a golpear supereficaz a Jirachi.' },
    { id: 'escudo', trigger: 'Alrededor del 50 % de PS', description: 'levanta un escudo protector.' },
    { id: 'segundo-deseo', trigger: 'Cerca de un tercio de PS', description: 'prepara el segundo Deseo Oculto★. En el tramo final, fíjense en el aviso de inversión antes de elegir el tipo de ataque.' },
  ],
  advice: [
    { kind: 'paragraph', id: 'jirachi-5-plan', runs: runs('Coordinen los puestos antes de entrar. ', strong('Typhlosion va a la izquierda y actúa antes que Ninetales.'), ' Reinicien si Clefairy reaparece, si el Whimsicott de P2 no cae después de usar Despejar en el turno 2 o si algún Volcarona cae antes de atacar en el turno 3.') },
    { kind: 'heading', id: 'jirachi-5-equipos', level: 5, role: 'subsection', runs: runs('Equipo por jugador') },
    { kind: 'paragraph', id: 'jirachi-5-entrenamiento', runs: runs('Los IV y EV marcados como recomendados son un punto de partida, no mínimos comprobados. Los EV de Volcarona y del Whimsicott con Despejar se mantienen tal como aparecen en la estrategia original.') },
    { kind: 'paragraph', id: 'jirachi-5-velocidad', runs: runs(strong('Orden de la apertura:'), ' al nivel 100, Ninetales puede llevar 248 EV en Velocidad frente a los 252 de Typhlosion si ambos tienen 31 IV en Velocidad y la naturaleza modifica esa estadística por igual. Si no, comparen su Velocidad final: ', strong('Ninetales debe ser más lento'), '.') },
    ...parties.map(({ lead, team }, index) => ({
      kind: 'disclosure' as const, id: `jirachi-5-p${index + 1}`, title: `P${index + 1} — Abre con ${lead}`, blocks: [
        { kind: 'builds' as const, id: `jirachi-5-fichas-p${index + 1}`, builds: team.map(({ build }) => build), hideUnspecified: true, stackWhenNarrow: true },
      ],
    })),
    { kind: 'heading', id: 'jirachi-5-turnos', level: 5, role: 'subsection', runs: runs('Turno por turno') },
    { kind: 'raid-turns', id: 'jirachi-5-secuencia', turns },
  ],
};
