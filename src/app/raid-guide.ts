import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import type { GuideBlock, GuideDefinition, GuideSection, InlineRun } from './guide-content';
import { GuidePage } from './guide-page';
import { STATS, type PokemonBuild, type Requirement } from './pokemon-build';
import { RAID_IDS, RAID_INTRO, RAID_NAMES, raidCatalogEntry, type RaidId } from './raid-catalog';
import { RAID_BUILD_CHECKS } from './raid-build-checks';
import { RAID_GLOSSARY, raidTerm } from './raid-glossary';
import { RAID_DETAILS } from './raid-details';
import { RAID_LINEUPS, type RaidPokemon } from './raid-lineups';

const DEX = 'https://forums.pokemmo.com/index.php?/topic/185042-perfect-your-pok%C3%A9dex-everything-you-can-register/&do=findComment&comment=2249770';
const SILVER = 'https://forums.pokemmo.com/index.php?/topic/159975-what-is-needed-to-enter-mt-silver/&do=findComment&comment=2041736';
const LINK = 'https://forums.pokemmo.com/index.php?/topic/74850-changelog-24122017/';
const LEGENDS = 'https://forums.pokemmo.com/index.php?/topic/187603-the-ultimate-legendary-guide/';
const TEXT_DATE = '2026-11-29';
const text = (value: string): InlineRun => ({ text: value, marks: [] });
const link = (value: string, href: string, fragment?: string): InlineRun => ({ text: value, marks: [{ kind: 'link', href, fragment }] });
const paragraph = (id: string, ...runs: (string | InlineRun)[]): GuideBlock => ({
  kind: 'paragraph', id, runs: runs.map(run => typeof run === 'string' ? text(run) : run),
});
const note = (id: string, title: string, body: string): GuideBlock => ({ kind: 'tip', id, title, tone: 'warning', runs: [text(body)] });
const list = (id: string, values: readonly (string | readonly InlineRun[])[], ordered = false): GuideBlock => ({
  kind: 'list', id, ordered, items: values.map((value, index) => ({ id: `${id}-${index}`, runs: typeof value === 'string' ? [text(value)] : value })),
});
const section = (topic: GuideDefinition['contents'][number], ...blocks: GuideBlock[]): GuideSection => ({
  id: topic.id, blocks: [{ kind: 'heading', id: `${topic.id}-titulo`, level: 2, runs: [text(topic.title)] }, ...blocks],
});
const sources = (...blocks: GuideBlock[]): readonly GuideBlock[] => [
  { kind: 'heading', id: 'referencias', level: 2, runs: [text('Fuentes y vigencia')] }, ...blocks,
  paragraph('fecha-fuentes', 'Fuentes consultadas el ', { text: '29 de noviembre de 2026', marks: [{ kind: 'time', datetime: TEXT_DATE }] }, '. Consulta la versión enlazada antes de preparar el equipo. Una actualización del juego puede cambiar los sets, los objetivos de la IA o el orden del combate.'),
];

function introduction(): GuideDefinition {
  const [overview, requirements, group, preparation] = RAID_INTRO.contents;
  return { ...RAID_INTRO, glossary: RAID_GLOSSARY, sections: [
    section(overview,
      paragraph('que-son', 'En una ', raidTerm('raid', 'raid'), ' legendaria, cuatro jugadores se enfrentan al ', raidTerm('boss', 'boss'), ' y a sus ', raidTerm('adds', 'adds'), '. Estas seis raids están disponibles fuera de temporada; no tienes que esperar al evento en el que salieron.'),
      list('seleccion-incursion', RAID_IDS.map(id => [link(RAID_NAMES[id], raidCatalogEntry(id).path), text(` — ${RAID_DETAILS[id].summary}`)]))),
    section(requirements,
      list('comprobar-acceso', [
        [text('Desbloquea el Monte Plateado. Completa las especies requeridas de la Pokédex Nacional como capturadas con tu '), raidTerm('eo', 'EO'), text('. No basta con haberlas visto ni es necesario capturar a los legendarios para abrir el acceso. Consulta '), link('el requisito explicado en el foro', SILVER), text('.')],
        [text('Revisa tu equipo para la raid. Cada jugador debe llevar al menos cuatro Pokémon con su propio EO. No lo confundas con el registro de la Pokédex ni con el tamaño del Link. Comprueba las marcas de EO en el juego antes de gastar en el equipo.')],
      ])),
    section(group,
      paragraph('donde-buscar', 'Empieza por el chat de tu equipo. Si eres de Black Talon [URSS], pregunta quién quiere hacer la misma raid y acuerden horario. Si faltan personas, puedes consultar el chat del juego o una comunidad dedicada como Raid Den.'),
      paragraph('ejemplo-link', 'Ejemplo de chat: «+3 HEATRAN - STRAT DIG 4.0 - SOY P1».'),
      paragraph('leer-el-chat', 'En el chat, +3 indica que faltan tres personas. Fíjate en la ', raidTerm('strat', 'strat'), ' y en qué puesto ofrece quien escribe: en este caso, ', raidTerm('puesto', 'P1'), '.'),
      paragraph('invitar', 'En PC, haz clic derecho en un amigo y elige «Invite to Link». Forma un ', raidTerm('link', 'Link'), ' de cuatro, incluyéndote, antes de abrir el combate: no cuentes con un emparejamiento automático.')),
    section(preparation,
      list('checklist', [
        [text('Elijan una estrategia y repartan P1–P4 antes de comprar o criar. No mezclen los '), raidTerm('set', 'sets'), text(' de una variante con los turnos de otra.')],
        [text('Si te toca hacer de '), raidTerm('support', 'support'), text(', respeta tu turno aunque no hagas daño: una pantalla a tiempo puede ser lo que permita atacar al resto.')],
        'Comparen sus Pokémon con los sets originales. Revisen EO, habilidad, objeto, movimientos y las estadísticas que exige cada puesto; no siempre se quiere el máximo de Velocidad o de resistencia.',
        'Acuerden quién avisa del turno, qué objetivo debe marcar cada jugador y cuándo reiniciar. Si el combate se desvía, identifiquen el primer turno que cambió antes de tocar un equipo.',
      ], true),
      paragraph('crianza-enlace', 'Si ya sabes qué puesto te toca y necesitas preparar un Pokémon con tu EO, consulta la ', link('guía de crianza', '/compendio/pve/crianza', 'antes-de-criar'), '.')),
  ], footer: sources(list('fuentes-generales', [
    [link('Catálogo comunitario de legendarios permanentes', LEGENDS)], [link('Pokédex y acceso a las raids', DEX)],
    [link('Cómo formar un Link (notas oficiales)', LINK)],
    [link('Heatran: anuncio oficial', 'https://forums.pokemmo.com/index.php?/topic/185480-changelog-xmas-2024/')],
    [link('Tres raids permanentes de Teselia: anuncio oficial', 'https://forums.pokemmo.com/index.php?/topic/196308-changelog-lunar-new-year-2026/')],
  ])) };
}

function requirement(value?: string): Requirement<string> { return value ? { kind: 'exact', value } : { kind: 'unknown' }; }
const localSprites: Readonly<Partial<Record<string, string>>> = { Garchomp: 'pokemon/garchomp.png', Weezing: 'pokemon/weezing.png', Blastoise: 'pokemon/blastoise.png', Togekiss: 'pokemon/togekiss.png', Typhlosion: 'pokemon/typhlosion.png', Vanilluxe: 'pokemon/vanilluxe.png' };
const unknownStats = Object.fromEntries(STATS.map(stat => [stat, { kind: 'unknown' }])) as PokemonBuild['iv'];
function build(id: RaidId, seat: number, pokemon: RaidPokemon): PokemonBuild {
  const check = RAID_BUILD_CHECKS[id][`${seat}:${pokemon.name}`];
  const src = localSprites[pokemon.name];
  return { name: pokemon.name === 'Rotom' ? 'Rotom Lavado' : pokemon.name, image: src ? { src, alt: '' } : undefined,
    iv: { ...unknownStats, ...check?.iv }, ev: { ...unknownStats, ...check?.ev },
    nature: requirement(pokemon.nature), ability: requirement(pokemon.ability),
    item: requirement(pokemon.item), moves: pokemon.moves.map(requirement), note: check?.note };
}

function bossGuide(id: RaidId): GuideDefinition {
  const meta = raidCatalogEntry(id);
  const [location, mechanics, parties, turns] = meta.contents;
  const raid = RAID_DETAILS[id];
  const lineup = RAID_LINEUPS[id];
  return { ...meta, glossary: RAID_GLOSSARY, sections: [
    section(location, paragraph('resumen', raid.summary), paragraph('ruta', raid.location),
      paragraph('antes-de-entrar', 'Antes de viajar, revisa ', link('los requisitos de la Pokédex y del EO', RAID_INTRO.path, 'requisitos'), ' y ', link('forma un Link de cuatro', RAID_INTRO.path, 'formar-un-link'), '.')),
    section(mechanics, list('mecanicas-raid', raid.mechanics)),
    section(parties,
      paragraph('variante', `${raid.strategy}. ${raid.credit}`),
      paragraph('sets-originales', 'Las fichas muestran el equipo por puesto, los movimientos previstos y algunos valores clave. Los guiones indican datos no reproducidos, no libertad para elegir. Abre ', link('la estrategia escrita', raid.written), ' para comprobar cada ', raidTerm('set', 'set'), ': ', raidTerm('iv', 'IV'), ', ', raidTerm('ev', 'EV'), ', Velocidad final, objeto y sustituciones. Revísalo antes de criar o comprar.'),
      ...lineup.parties.map((party, i): GuideBlock => ({ kind: 'disclosure', id: `jugador-${i + 1}`, title: `P${i + 1} — ${party[0].name} abre`, blocks: [
        { kind: 'builds', id: `equipo-j${i + 1}`, builds: party.map(pokemon => build(id, i + 1, pokemon)) },
      ] }))),
    section(turns,
      paragraph('leer-turnos', 'Los puestos ', raidTerm('puesto', 'P1–P4'), ' no son el orden de ataque. Si una acción requiere un objetivo concreto, lee las notas del turno y compruébalo en la estrategia antes de pulsar.'),
      note('revision-estrategia', 'Contraste documental, no prueba en cliente', 'La secuencia es una referencia de la variante indicada. Si el parche, un refuerzo o el orden de acciones no coinciden, detén el intento y revisa la fuente; no improvises un cruce de variantes.'),
      { kind: 'raid-turns', id: 'secuencia-incursion', turns: lineup.turns.map((actions, i) => ({
        number: i + 1, note: raid.notes[i + 1], actions: actions.map(([pokemon, move], j) => ({
          pokemon: pokemon === 'Rotom' ? 'Rotom Lavado' : pokemon, move: move === '—' ? 'Sin acción' : move,
          target: raid.targets[i + 1]?.[j + 1],
        })),
      })) }),
  ], footer: sources(list('fuentes-de-estrategia', [
    [link(`${raid.strategy} — estrategia escrita y sets`, raid.written)], [link('Contraste escrito', raid.crosscheck)],
    [link(raid.videoLabel, raid.video)], [link('Localización y disponibilidad', LEGENDS)],
  ]), paragraph('limite-video', 'Los vídeos se ofrecen como referencia visual; no se cotejaron fotograma a fotograma. Si el vídeo corresponde a otra revisión, sigue la fuente escrita de esta guía.')) };
}

@Component({ selector: 'app-raid-guide', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class RaidGuide {
  private readonly path = `/${inject(ActivatedRoute).snapshot.routeConfig?.path ?? ''}`;
  private readonly id = RAID_IDS.find(id => raidCatalogEntry(id).path === this.path);
  readonly guide = this.id ? bossGuide(this.id) : introduction();
}
