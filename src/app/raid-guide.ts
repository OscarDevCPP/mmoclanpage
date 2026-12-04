import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import type { GuideBlock, GuideDefinition, GuideNoteTone, GuideSection, InlineRun } from './guide-content';
import { GuidePage } from './guide-page';
import { STATS, type NumericRequirement, type PokemonBuild, type Requirement } from './pokemon-build';
import { RAID_IDS, RAID_INTRO, RAID_NAMES, raidCatalogEntry, type RaidId } from './raid-catalog';
import { RAID_BUILD_NOTES } from './raid-build-checks';
import { RAID_SETS, type RaidBuildValue, type RaidSet, type RaidStatValue } from './raid-sets';
import { RAID_GLOSSARY, raidTerm } from './raid-glossary';
import { RAID_DETAILS } from './raid-details';
import { RAID_ROUTES } from './raid-routes';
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
const note = (id: string, { title, body, tone }: { title: string; body: string; tone: GuideNoteTone }): GuideBlock =>
  ({ kind: 'tip', id, title, tone, runs: [text(body)] });
const list = (id: string, values: readonly (string | readonly InlineRun[])[], ordered = false): GuideBlock => ({
  kind: 'list', id, ordered, items: values.map((value, index) => ({ id: `${id}-${index}`, runs: typeof value === 'string' ? [text(value)] : value })),
});
const section = (topic: GuideDefinition['contents'][number], ...blocks: GuideBlock[]): GuideSection => ({
  id: topic.id, blocks: [{ kind: 'heading', id: `${topic.id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: [text(topic.title)] }, ...blocks],
});
const sources = (entries: Extract<GuideBlock, { kind: 'sources' }>['sources']): readonly GuideBlock[] => [
  { kind: 'sources', id: 'referencias', sources: entries },
  paragraph('fecha-fuentes', 'Fuentes consultadas el ', { text: '29 de noviembre de 2026', marks: [{ kind: 'time', datetime: TEXT_DATE }] }, '.'),
];

function introduction(): GuideDefinition {
  const [overview, requirements, group, preparation] = RAID_INTRO.contents;
  return { ...RAID_INTRO, glossary: RAID_GLOSSARY, sections: [
    section(overview,
      paragraph('que-son', 'Una ', raidTerm('raid', 'raid'), ' legendaria es un combate cooperativo de cuatro jugadores contra un Pokémon legendario. Los cuatro luchan del mismo lado: el rival principal, o ', raidTerm('boss', 'boss'), ', es el legendario, y los Pokémon que lo acompañan son sus refuerzos o ', raidTerm('adds', 'adds'), '.'),
      paragraph('como-se-juega', 'Cada jugador lleva su propio equipo y coordina sus turnos con los demás. Por ejemplo, mientras uno pone Pantalla de Luz para proteger al grupo, los otros pueden atacar. El objetivo es derrotar al legendario: al ganar, cada jugador tiene la oportunidad de capturarlo.'),
      paragraph('que-significa-permanente', 'Las raids de esta lista son permanentes: cuando cumplas los requisitos de acceso, puedes hacerlas sin esperar a un evento. Elige un Pokémon de la lista para ver dónde está su raid y cómo prepararla.'),
      list('seleccion-incursion', RAID_IDS.map(id => [link(RAID_NAMES[id], raidCatalogEntry(id).path), text(` — ${RAID_DETAILS[id].summary}`)]))),
    section(requirements,
      list('comprobar-acceso', [
        [text('Desbloquea el Monte Plateado. Completa las especies requeridas de la Pokédex Nacional como capturadas con tu '), raidTerm('eo', 'EO'), text('. No basta con haberlas visto ni es necesario capturar a los legendarios para abrir el acceso. Consulta '), link('el requisito explicado en el foro', SILVER), text('.')],
        [text('Revisa tu equipo para la raid. Cada jugador debe llevar al menos cuatro Pokémon con su propio EO. No lo confundas con el registro de la Pokédex ni con el tamaño del Link. Comprueba las marcas de EO en el juego antes de gastar en el equipo.')],
      ])),
    section(group,
      paragraph('donde-buscar', 'Empieza por el chat de tu equipo. Si eres de Black Talon [URSS], pregunta quién quiere hacer la misma raid y acuerden horario. Si faltan personas, puedes consultar el chat del juego o una comunidad dedicada como Raid Den.'),
      paragraph('ejemplo-link', 'Ejemplo de chat: «+3 HEATRAN - STRAT DIG 4.0 - SOY P1».'),
      paragraph('leer-el-chat', 'En el chat, +3 indica que faltan tres personas. Fíjate en la ', raidTerm('strat', 'strat'), ' y en qué puesto ya tiene cubierto quien escribe: en este caso, ', raidTerm('puesto', 'P1'), '.'),
      paragraph('invitar', 'En PC, haz clic derecho en un amigo y elige «Invite to Link». Forma un ', raidTerm('link', 'Link'), ' de cuatro, incluyéndote, antes de abrir el combate: no cuentes con un emparejamiento automático.')),
    section(preparation,
      list('checklist', [
        [text('Elijan una estrategia y repartan P1–P4 antes de comprar o criar. No mezclen los '), raidTerm('set', 'sets'), text(' de una variante con los turnos de otra.')],
        [text('Si te toca hacer de '), raidTerm('support', 'support'), text(', respeta tu turno aunque no hagas daño: una pantalla a tiempo puede ser lo que permita atacar al resto.')],
        'Cada jugador compara su equipo con el set de su puesto. Revisen EO, habilidad, objeto, movimientos y las estadísticas que exige cada puesto; no siempre se quiere el máximo de Velocidad o de resistencia.',
        'Acuerden quién avisa del turno, qué objetivo debe marcar cada jugador y cuándo reiniciar.',
      ], true),
      note('revisar-intento', { tone: 'trick', title: 'Busquen el turno en que cambió el plan', body: 'Si el combate sale distinto, revisen dónde se desvió antes de cambiar un Pokémon del equipo.' }),
      paragraph('crianza-enlace', 'Si ya sabes qué puesto te toca y necesitas preparar un Pokémon con tu EO, consulta la ', link('guía de crianza', '/compendio/pve/crianza', 'antes-de-criar'), '.')),
  ], footer: sources([
    { title: 'Catálogo comunitario de legendarios permanentes', href: LEGENDS, contribution: 'Referencia para localizar los legendarios de la lista.' },
    { title: 'Pokédex y acceso a las raids', href: DEX, contribution: 'Referencia para los registros de la Pokédex requeridos para el acceso.' },
    { title: 'Cómo formar un Link (notas oficiales)', href: LINK, contribution: 'Documenta la formación de grupos Link entre jugadores.' },
    { title: 'Heatran: anuncio oficial', href: 'https://forums.pokemmo.com/index.php?/topic/185480-changelog-xmas-2024/', contribution: 'Anuncio histórico de la incorporación de Heatran.' },
    { title: 'Tres raids permanentes de Teselia: anuncio oficial', href: 'https://forums.pokemmo.com/index.php?/topic/196308-changelog-lunar-new-year-2026/', contribution: 'Anuncio histórico de las incursiones de Cobalion, Terrakion y Virizion.' },
  ]) };
}

const SET_PASTES: Partial<Record<RaidId, readonly (string | null)[]>> = {
  virizion: ['af8a0388587ea3c5', null, 'a354a9f597c57c35', 'e47f22044139c662'],
};
function requirement(value?: RaidBuildValue): Requirement<string> {
  if (!value) return { kind: 'unknown' };
  if (value === '*') return { kind: 'any' };
  if (typeof value === 'string') return { kind: 'exact', value };
  return value.length === 1 ? { kind: 'exact', value: value[0] } : { kind: 'allowed', values: value };
}
function statRequirement(value?: RaidStatValue): NumericRequirement {
  if (!value) return { kind: 'unknown' };
  if (value === '*') return { kind: 'any' };
  const inclusive = (n: string) => ({ value: Number(n), inclusive: true });
  if (value.startsWith('<=')) return { kind: 'range', max: inclusive(value.slice(2)) };
  if (value.endsWith('+')) return { kind: 'range', min: inclusive(value.slice(0, -1)) };
  if (value.endsWith('r')) return { kind: 'exact', value: Number(value.slice(0, -1)), recommended: true };
  if (value.includes('-')) {
    const [min, max] = value.split('-');
    return { kind: 'range', min: inclusive(min), max: inclusive(max) };
  }
  return { kind: 'exact', value: Number(value) };
}
function stats(values: RaidSet['iv']): PokemonBuild['iv'] {
  return Object.fromEntries(STATS.map(stat => [stat, statRequirement(values?.[stat])])) as PokemonBuild['iv'];
}
function build(id: RaidId, seat: number, pokemon: RaidPokemon): PokemonBuild {
  const key = `${seat}:${pokemon.name}`;
  const set = RAID_SETS[id][key];
  const notes = [set?.note, RAID_BUILD_NOTES[id][key]].filter(Boolean).join(' ');
  return { name: pokemon.name === 'Rotom' ? 'Rotom Lavado' : pokemon.name,
    iv: stats(set?.iv), ev: stats(set?.ev), explicitRequirements: true,
    nature: requirement(set?.nature), ability: requirement(set?.ability), item: requirement(set?.item),
    moves: pokemon.moves.map(requirement), note: notes };
}

function bossGuide(id: RaidId): GuideDefinition {
  const meta = raidCatalogEntry(id);
  const [plan, location, mechanics, parties, turns, alternatives] = meta.contents;
  const raid = RAID_DETAILS[id];
  const lineup = RAID_LINEUPS[id];
  const route = RAID_ROUTES[id];
  const routeFigures = route.figures.map(({ file, alt, caption, width, height, winter }): GuideBlock => ({
    kind: 'image', winter, id: `ruta-${file}`, src: `compendio/raids/rutas/${file}.webp`, alt, caption, width, height, layout: 'wide',
  }));
  return { ...meta, glossary: RAID_GLOSSARY, sections: [
    section(plan,
      paragraph('estrategia-elegida', 'En esta guía usamos la strat ', { text: raid.strategy, marks: [{ kind: 'strong' }] }, '.'),
      paragraph('resumen', raid.opening[0]),
      paragraph('plan-del-link', raid.opening[1])),
    section(location, paragraph('ruta', raid.location),
      list('ruta-pasos', route.steps, true),
      ...routeFigures,
      paragraph('ruta-en-video', link(route.video.title, route.video.url)),
      paragraph('antes-de-entrar', 'Si es tu primera raid, consulta ', link('los requisitos de la Pokédex y del EO', RAID_INTRO.path, 'requisitos'), ' y ', link('cómo formar un Link de cuatro', RAID_INTRO.path, 'formar-un-link'), '.')),
    section(mechanics, list('mecanicas-raid', raid.mechanics),
      ...(raid.mechanicsNote ? [note('nota-mecanica', raid.mechanicsNote)] : [])),
    section(parties,
      paragraph('variante', `Los cuatro equipos de abajo corresponden a ${raid.strategy}. Estrategia de ${raid.credit}`),
      paragraph('sets-originales', 'Abre tu puesto y luego la ficha del Pokémon que quieras consultar. Los ', raidTerm('iv', 'IV'), ' y ', raidTerm('ev', 'EV'), ' pueden ser valores exactos, rangos o recomendaciones. Un guion no equivale a 0: la ficha no da un valor concreto. Si la nota marca una Velocidad u otra estadística final, comprueba ese valor en tu Pokémon con el set preparado.'),
      paragraph('comparar-set', 'Antes de comprar o criar, revisa el ', raidTerm('set', 'set'), ' de tu puesto en ', link('la guía original', raid.written), '.'),
      ...(raid.preparation ? [paragraph('preparacion-especifica', raid.preparation)] : []),
      ...(raid.preparationNote ? [note('nota-preparacion', raid.preparationNote)] : []),
      ...lineup.parties.map((party, i): GuideBlock => {
        const paste = SET_PASTES[id]?.[i];
        return { kind: 'disclosure', id: `jugador-${i + 1}`, title: `P${i + 1} — ${party[0].name} abre`, blocks: [
          paragraph(`fuente-p${i + 1}`, link(`Fuente del set de P${i + 1}`, paste ? `https://pokepast.es/${paste}` : raid.written)),
          { kind: 'builds', id: `equipo-j${i + 1}`, builds: party.map(pokemon => build(id, i + 1, pokemon)) },
        ] };
      })),
    section(turns,
      paragraph('leer-turnos', 'Usa las flechas para seguir el combate y elige tu puesto (', raidTerm('puesto', 'P1–P4'), ') si solo quieres ver tu acción. Los puestos no indican quién actúa primero. Lee la nota del turno y fíjate en el objetivo antes de confirmar el movimiento.'),
      { kind: 'raid-turns', id: 'secuencia-incursion', turns: lineup.turns.map((actions, i) => ({
        number: i + 1, note: raid.notes[i + 1], actions: actions.map(([pokemon, move], j) => ({
          pokemon: pokemon === 'Rotom' ? 'Rotom Lavado' : pokemon, move: move === '—' ? 'Sin acción' : move,
          target: raid.targets[i + 1]?.[j + 1],
        })),
      })) }),
    section(alternatives,
      paragraph('elegir-estrategia', `Aquí explicamos una sola strat: ${raid.strategy}. También pueden probar las de abajo. Elijan con su Link la que mejor les encaje según los Pokémon que tengan y los puestos que pueda cubrir cada quien.`),
      list('referencias-alternativas', raid.alternatives.map(option => [link(option.title, option.url), text(`. ${option.context}`)])),
      note('una-version', { tone: 'warning', title: 'No mezclen equipos y turnos', body: 'Cuando el Link elija una versión, sigan sus sets, sus turnos y sus objetivos. Un cambio de equipo puede alterar el orden de las acciones.' })),
  ], footer: sources([
    { title: `Guía escrita y sets de ${raid.strategy}`, href: raid.written, contribution: 'Referencia original para comparar los sets de cada puesto.' },
    { title: raid.crosscheckLabel ?? `Ficha de ${RAID_NAMES[id]} en MMOBreeder`, href: raid.crosscheck, contribution: id === 'cresselia' ? 'PDF de referencia para los sets, velocidades y turnos de Combo Latino V2.' : id === 'meloetta' ? 'Desglosa los turnos, condiciones de reinicio y velocidades de Starfall.' : 'Reúne ubicación, requisitos, datos del jefe y estrategias comunitarias.' },
    { title: raid.videoLabel, href: raid.video, contribution: `Vídeo de referencia para la raid de ${RAID_NAMES[id]}; revisa la variante indicada en el título.` },
    ...(raid.references ?? []).map(ref => ({ title: ref.title, href: ref.url, contribution: ref.contribution })),
    { title: 'Dónde encontrar las raids legendarias', href: LEGENDS, contribution: 'Catálogo comunitario para localizar legendarios permanentes.' },
    { title: 'Nombres de movimientos de quinta generación', href: 'https://www.pkmnstats.com/dex/quinta/movimientos/', contribution: 'Referencia de nomenclatura para los movimientos usados en los sets.' },
    { title: 'nombres de objetos de PokeMMO en español', href: 'https://github.com/PokeMMO-Tools/pokemmo-data/blob/HEAD/locales/es-ES/item_names.json', contribution: 'Archivo de nombres en español para los objetos de los sets.' },
  ]) };
}

@Component({ selector: 'app-raid-guide', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class RaidGuide {
  private readonly path = `/${inject(ActivatedRoute).snapshot.routeConfig?.path ?? ''}`;
  private readonly id = RAID_IDS.find(id => raidCatalogEntry(id).path === this.path);
  readonly guide = this.id ? bossGuide(this.id) : introduction();
}
