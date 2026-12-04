import { GUIDE_CATALOG } from './guide-catalog';
import { NAVIDAD_ITEMS } from './navidad-items-data';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import type { GuideBlock, GuideSection, InlineRun } from './guide-content';
import type { PokemonBuild, Stat } from './pokemon-build';
import { RAID_GLOSSARY } from './raid-glossary';

export const NAVIDAD_GLOSSARY = {
  eo: RAID_GLOSSARY.eo,
  'lost-present': 'Regalo perdido que encuentras por el mapa y entregas a Santa.',
  link: 'Grupo que forman los jugadores en PokeMMO para jugar juntos.',
  swarm: 'Enjambre: aparición temporal de Pokémon en una zona del juego.',
  mo: 'Máquina Oculta: permite enseñar movimientos que pueden ayudar a recorrer ciertas zonas.',
} as const;
const text = (text: string): InlineRun => ({ text, marks: [] });
const term = (key: keyof typeof NAVIDAD_GLOSSARY, label: string): InlineRun => ({ text: label, marks: [{ kind: 'glossary', term: key }] });
const link = (text: string, href: string): InlineRun => ({ text, marks: [{ kind: 'link', href }] });
const p = (id: string, ...runs: (string | InlineRun)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs.map(r => typeof r === 'string' ? text(r) : r) });
const section = (topic: typeof GUIDE_CATALOG.navidad.contents[number], ...blocks: GuideBlock[]): GuideSection => ({ id: topic.id, blocks: [{ kind: 'heading', id: `${topic.id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: [text(topic.title)] }, ...blocks] });
const unknown = { kind: 'unknown' } as const;
const stats = (): Record<Stat, typeof unknown> => ({ PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown });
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
const [intro, play, raids] = GUIDE_CATALOG.navidad.contents;
export const NAVIDAD_SECTIONS: readonly GuideSection[] = [
  section(intro,
    p('marco', 'El evento de Navidad reúne actividades y recompensas especiales durante un tiempo limitado. Aún no hay una fecha confirmada para 2026: por lo ocurrido entre 2023 y 2025, podría comenzar alrededor de Navidad o en la última semana de diciembre.'),
    p('temporadas', 'PokeMMO celebra eventos de temporada como Halloween, Navidad y Año Nuevo Chino. Navidad ha ofrecido regalos, enjambres y recompensas; puedes participar en estas actividades sin hacer raids. Las actividades y reglas pueden cambiar cada año.'),
  ),
  section(play,
    { kind: 'tip', id: 'primer-paso', title: 'Prepárate para desplazarte', runs: [text('Terminar Kanto y avanzar en otras regiones facilita desplazarte, aunque no es un requisito general del evento. Cuando empiece, revisa el anuncio y habilita Global tanto en español como en inglés para ver más avisos; pregunta allí o a tu clan dónde recoger y entregar los regalos.')] },
    { kind: 'heading', id: 'regalos', level: 3, role: 'subsection', runs: [text('Regalos perdidos')] },
    { kind: 'list', id: 'regalos-detalle', ordered: false, items: [
      { id: 'regalos-consiste', runs: [text('En qué consiste: en ediciones anteriores, se recogían '), term('lost-present', 'Lost Presents'), text(' por el mapa y se entregaban a Santa.')] },
      { id: 'regalos-necesitas', runs: [text('Qué necesitas: buscar los regalos y llegar hasta Santa.')] },
      { id: 'regalos-consigues', runs: [text('Qué puedes conseguir: recompensas por las entregas. Los regalos normales y grandes tenían condiciones y premios distintos según la edición.')] },
    ] },
    { kind: 'heading', id: 'swarms', level: 3, role: 'subsection', runs: [term('swarm', 'Swarms'), text(' o enjambres')] },
    { kind: 'list', id: 'swarms-detalle', ordered: false, items: [
      { id: 'swarms-consiste', runs: [text('En qué consiste: localizar el enjambre solicitado por los Elfbots, capturar sus Pokémon y entregárselos.')] },
      { id: 'swarms-necesitas', runs: [text('Qué necesitas: Poké Balls y acceso al lugar del enjambre que piden los Elfbots.')] },
      { id: 'swarms-consigues', runs: [text('Qué puedes conseguir: en 2025 se ofrecían Mysterious Balls y recompensas estacionales.')] },
    ] },
    p('circuitos', 'Puedes buscar regalos, atender un swarm mientras esperas y volver después a los regalos.'),
    { kind: 'heading', id: 'starmie', level: 3, role: 'subsection', runs: [text('Búsqueda de Starmie')] },
    { kind: 'list', id: 'starmie-detalle', ordered: false, items: [
      { id: 'starmie-consiste', runs: [text('En qué consiste: en 2025, tras devolver 100 regalos a Santa, la búsqueda comenzaba en el árbol de Ciudad Carmín y continuaba siguiendo pistas por las regiones.')] },
      { id: 'starmie-necesitas', runs: [text('Qué necesitas: para completar la búsqueda tendrás que recorrer las cinco regiones. Avanza lo suficiente para llegar a zonas como las Islas Sevii y lleva a Sudowoodo como seguidor para el último Starmie.')] },
      { id: 'starmie-consigues', runs: [text('Qué puedes conseguir: en 2025 la búsqueda ofrecía Star Bodysuit, Star Backpiece y Star Cone Hat; no está confirmado en qué paso se obtenía cada pieza.')] },
    ] },
    { kind: 'heading', id: 'randoms', level: 3, role: 'subsection', runs: [text('Xmas Randoms: antecedente de PvP')] },
    { kind: 'list', id: 'randoms-detalle', ordered: false, items: [
      { id: 'randoms-consiste', runs: [text('En qué consiste: en 2025 se introdujo Xmas Randoms, un modo especial de PvP.')] },
      { id: 'randoms-necesitas', runs: [text('Qué necesitas: participar en el modo especial de PvP.')] },
      { id: 'randoms-consigues', runs: [text('Qué puedes conseguir: en 2025 las victorias daban Xmas Mystery Boxes.')] },
    ] },
    { kind: 'tip', id: 'bonus', tone: 'info', title: 'Bonus shiny histórico', runs: [text('En ediciones anteriores hubo bonus de encuentros shiny que no se limitaban a una sola actividad.')] },
  ),
  section(raids,
    p('link', 'Las raids son combates cooperativos contra un Pokémon de la raid. Durante las ediciones recientes se organizaban ', term('link', 'Links'), ' de cuatro: busca compañeros en el clan o en Global y acuerden qué llevará cada uno. Antes de entrar, comprueba las reglas y si hay emparejamiento disponible para ese encuentro: pueden ser diferentes de las raids permanentes.'),
    { kind: 'heading', id: 'reglas-entrada', level: 3, role: 'subsection', runs: [text('Reglas de entrada')] },
    { kind: 'list', id: 'reglas-entrada-detalle', ordered: false, items: [
      { id: 'entrada-requisitos', runs: [text('Requisitos: la entrada indica el nivel, cuántos Pokémon debes llevar y cuántos necesitan tener tu entrenador original ('), term('eo', 'EO'), text('). La cantidad de EO se aplica a cada jugador y depende del encuentro.')] },
      { id: 'entrada-clausulas', runs: [text('Cláusulas: cuando se apliquen, no repitas una línea evolutiva ni un objeto equipado dentro de tu equipo: por ejemplo, Vaporeon y Jolteon o dos Vidasferas. Esto no es lo mismo que dos compañeros lleven la misma especie.')] },
      { id: 'entrada-plazas', runs: [text('Plazas: reserva las que exijan tu EO para tus Pokémon y completa el equipo con uno comprado o prestado cuando la entrada permita Pokémon con otro EO.')] },
    ] },
    p('eo', 'Fuego y Lucha aparecieron en varias propuestas históricas. Una naturaleza favorable y dos IV de 31 en estadísticas pertinentes son una base orientativa para atacantes cuando encaje, no un requisito.'),
    { kind: 'tip', id: 'recomendacion-eo', title: 'Empieza por un atacante con tu EO', runs: [text('Considera criar primero un atacante físico o especial con tu entrenador original (EO). En muchas estrategias hay menos puestos de apoyo: si otro compañero ya cubre ese papel, puedes cambiar tu apoyo por daño sin perder el Pokémon con tu EO. Si tu único Pokémon con tu EO era el apoyo, al retirarlo podrías dejar de cumplir el requisito. Cuando haya una cláusula de EO, comprueba cuántos Pokémon con tu EO pide cada raid: contar con al menos uno es una base, pero la cantidad puede ser mayor. Es un consejo para adaptarte, no una obligación de usar atacantes ni una garantía de encajar en cualquier estrategia.')] },
    p('fichas-intro', 'Estas fichas reúnen atacantes de tipos que han sido útiles en raids navideñas anteriores. Si quieres preparar alguno antes del evento, cada ficha te orienta sobre su naturaleza, IV, EV, habilidad sugerida y movimientos principales o de cobertura. La habilidad es una sugerencia para el set, no un requisito de entrada; puede haber alternativas. Son opciones, no requisitos ni las mejores para todos los encuentros. No hace falta criarlos todos.'),
    { kind: 'disclosure', id: 'crianza', title: 'Atacantes', blocks: [
      { kind: 'builds', id: 'ejemplos', builds: [
        build('Volcarona', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Bicho; citada para Tangrowth y Gardevoir en 2024. Cuerpo Llama puede quemar por contacto, sin garantía.', ['Lanzallamas (Fuego)', 'Zumbido (Bicho)'], 'Cuerpo Llama'),
        build('Chandelure', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Fantasma; citada para Gardevoir en 2024. Absorbe Fuego es situacional ante ataques de Fuego y no activa Infortunio por sí sola; Infortunio aprovecha un problema de estado del objetivo, si es posible aplicarlo.', ['Lanzallamas (Fuego)', 'Bola Sombra (Fantasma)', 'Infortunio (Fantasma)'], 'Absorbe Fuego'),
        build('Lucario', 'Ataque', 'Firme', 'Atacante físico de Lucha: una opción para complementar al grupo. A Bocajarro reduce las defensas de quien lo usa. Foco Interno puede evitar retrocesos cuando corresponda.', ['A Bocajarro (Lucha)'], 'Foco Interno'),
        build('Blaziken', 'Ataque', 'Firme', 'Atacante físico de Fuego/Lucha: una opción para complementar al grupo. Envite Ígneo causa retroceso y A Bocajarro reduce las defensas de quien lo usa. Mar Llamas favorece sus ataques de Fuego con poca salud.', ['Envite Ígneo (Fuego)', 'A Bocajarro (Lucha)'], 'Mar Llamas'),
        build('Darmanitan', 'Ataque', 'Alegre', 'Atacante físico de Fuego, incluido en una estrategia experimental para Articuno en 2025. Envite Ígneo causa retroceso; esta opción corresponde a la forma estándar. Potencia Bruta favorece ataques compatibles con efectos secundarios; Fuerza Bruta es cobertura de Lucha y reduce el Ataque y la Defensa del usuario.', ['Envite Ígneo (Fuego)', 'Fuerza Bruta (Lucha)'], 'Potencia Bruta'),
        build('Gallade', 'Ataque', 'Firme', 'Atacante físico de Psíquico/Lucha: una opción para complementar al grupo. A Bocajarro reduce las defensas de quien lo usa. Cortante es la habilidad sugerida para este set y favorece Psicocorte.', ['Psicocorte (Psíquico)', 'A Bocajarro (Lucha)'], 'Cortante'),
        build('Vanilluxe', 'Ataque Especial', 'Miedosa', 'Atacante especial de Hielo, citado para una fase de Tangrowth 2024; no confundir con el Pokémon de la raid. Nevada cambia el clima al entrar y se propone junto a Ventisca. Si la estrategia no asegura el clima, Rayo Hielo es una opción más fiable.', ['Rayo Hielo (Hielo)', 'Ventisca (Hielo)'], 'Nevada'),
        build('Cloyster', 'Ataque', 'Alegre', 'Atacante físico de Hielo, citado en una composición para Togekiss 2024. Encadenado aprovecha Carámbano al garantizar cinco golpes.', ['Concha Filo (Agua)', 'Carámbano (Hielo)'], 'Encadenado'),
        build('Krookodile', 'Ataque', 'Alegre', 'Atacante físico de Siniestro/Tierra, citado para Gardevoir en 2024; su perfil Siniestro puede ser una opción para Chimecho. Antes de usar Terremoto, comprueba a quién afecta en el encuentro. Intimidación es situacional. Buena Baza gana potencia si actúa después del objetivo, pero no siempre ocurrirá.', ['Triturar (Siniestro)', 'Buena Baza (Siniestro)', 'Terremoto (Tierra)'], 'Intimidación'),
        build('Medicham', 'Ataque', 'Firme', 'Atacante físico de Psíquico/Lucha: una opción para complementar al grupo. Si falla Patada Salto Alta, quien la usa recibe daño. Energía Pura favorece su perfil físico.', ['Psicocorte (Psíquico)', 'Patada Salto Alta (Lucha)'], 'Energía Pura'),
        build('Typhlosion', 'Ataque Especial', 'Modesta', undefined, ['Estallido', 'Lanzallamas', 'Onda Certera'], 'Mar Llamas'),
        build('Charizard', 'Ataque Especial', 'Modesta', undefined, ['Lanzallamas', 'Anillo Ígneo', 'Onda Certera'], 'Mar Llamas'),
        build('Tyranitar', 'Ataque', 'Firme', undefined, ['Buena Baza', 'Triturar', 'Roca Afilada'], 'Chorro Arena'),
        build('Garchomp', 'Ataque', 'Firme', undefined, ['Terremoto', 'Triturar'], 'Velo Arena'),
        build('Rampardos', 'Ataque', 'Firme', undefined, ['Terremoto', 'Testarazo'], 'Rompemoldes'),
        build('Archeops', 'Ataque', 'Firme', undefined, ['Testarazo'], 'Flaqueza'),
      ] },
    ] },
    { kind: 'disclosure', id: 'apoyos', title: 'Apoyos', blocks: [
      p('apoyos-intro', 'Estos apoyos ofrecen opciones de movimientos según la estrategia; no son listas exhaustivas ni sets fijos. En las fichas de Whimsicott, Sableye y Murkrow, naturaleza, IV y EV no son obligatorios por defecto. Como orientación opcional para aguantar, puedes buscar IV superiores a 25 en PS, Defensa y Defensa Especial e invertir 252 EV en Defensa, siempre que la estrategia no pida otros valores concretos.'),
      { kind: 'builds', id: 'fichas-apoyos', builds: [
        support('Whimsicott', ['Viento Afín', 'Pantalla Luz', 'Trapicheo'], 'Trapicheo figura como movimiento huevo de Cottonee.'),
        support('Sableye', ['Reflejo', 'Pantalla Luz', 'Truco'], 'Bromista es su habilidad oculta.'),
        support('Murkrow', ['Viento Afín', 'Niebla'], 'Bromista es su habilidad oculta.'),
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
      ] },
    ] },
    NAVIDAD_ITEMS,
    { kind: 'regional-raids', id: 'selector-historico', raids: NAVIDAD_RAIDS },
  ),
];
export const NAVIDAD_FOOTER: readonly GuideBlock[] = [
  { kind: 'sources', id: 'fuentes-lista', sources: [
    { title: "Item Dex comunitario", href: "https://forums.pokemmo.com/index.php?/topic/111967-pokemmo-item-dex-2nd-edition/", contribution: "Referencia para objetos." },
    { title: "objetos para raids", href: "https://zekwiki.wixsite.com/pokemmo-raids-wikifr/en/objets", contribution: "Referencia para objetos." },
    { title: "tablas por tipo", href: "https://forums.pokemmo.com/index.php?/topic/188874-all-pokemmo-plates-and-where-to-find-them/", contribution: "Referencia para objetos." },
    { title: "guía bilingüe de preparación", href: "https://forums.pokemmo.com/index.php?/topic/150294-eng-es-halloween-preparation-guide-to-make-profits/", contribution: "Referencia para objetos." },
    { title: "guía comunitaria y tabla de 2025", href: "https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/", contribution: "Referencia histórica de Navidad 2025." },
    { title: "discusión sobre Sudowoodo", href: "https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/page/2/", contribution: "Referencia histórica de Navidad 2025." },
    { title: "PokeMMO Companion", href: "https://pokemmo.wiki/guides/pokemmo-raids", contribution: "Referencia sobre cláusulas y preparación para raids." },
    { title: "discusión sobre Pokémon con otro EO", href: "https://forums.pokemmo.com/index.php?/topic/186053-no-ot-pok%C3%A9mon-in-raids/", contribution: "Referencia sobre cláusulas y preparación para raids." },
    { title: "Volcarona", href: "https://pikammo.fr/Pokemmo/en/pokedex/volcarona", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Chandelure", href: "https://pikammo.fr/Pokemmo/en/pokedex/chandelure", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Lucario", href: "https://pikammo.fr/Pokemmo/en/pokedex/lucario", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Blaziken", href: "https://pikammo.fr/Pokemmo/pokedex/blaziken", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "ejemplo de Blaziken", href: "https://pikammo.fr/Pokemmo/en/money/trainer-runs", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Darmanitan", href: "https://pikammo.fr/Pokemmo/pokedex/darmanitan", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Krookodile", href: "https://pikammo.fr/Pokemmo/en/pokedex/krookodile", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "PikaMMO" },
    { title: "Gallade", href: "https://mmobreeder.com/pt/pokemon/gallade", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "MMOBreeder" },
    { title: "Vanilluxe", href: "https://mmobreeder.com/pokemon/vanilluxe", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "MMOBreeder" },
    { title: "Cloyster", href: "https://mmobreeder.com/pt/pokemon/cloyster", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "MMOBreeder" },
    { title: "Medicham", href: "https://mmobreeder.com/pokemon/medicham", contribution: "Referencia comunitaria para movimientos de atacantes.", site: "MMOBreeder" },
    { title: "Chandelure", href: "https://pokemmo.shoutwiki.com/wiki/Chandelure", contribution: "Referencia para movimientos y habilidades." },
    { title: "Darmanitan", href: "https://mmobreeder.com/pokemon/darmanitan", contribution: "Referencia para movimientos y habilidades." },
    { title: "Vanilluxe", href: "https://pokemmo.shoutwiki.com/wiki/Vanilluxe", contribution: "Referencia para movimientos y habilidades." },
    { title: "Krookodile", href: "https://pokemmo.shoutwiki.com/wiki/Krookodile", contribution: "Referencia para movimientos y habilidades." },
    { title: "Medicham", href: "https://pokemmo.shoutwiki.com/wiki/Medicham", contribution: "Referencia para movimientos y habilidades." },
    { title: "confirmación oficial de Cortante", href: "https://forums.pokemmo.com/index.php?/topic/158309-blaziken-speed-boost-banned-also-devs-serperior-contrary-gallade-sharpness/", contribution: "Referencia para movimientos y habilidades." },
    { title: "Whimsicott", href: "https://pokemmo.shoutwiki.com/wiki/Whimsicott", contribution: "Referencia comunitaria para apoyos." },
    { title: "Sableye", href: "https://pokemmo.shoutwiki.com/wiki/Sableye", contribution: "Referencia comunitaria para apoyos." },
    { title: "Murkrow", href: "https://mmobreeder.com/pokemon/murkrow", contribution: "Referencia comunitaria para apoyos." },
    { title: "Trapicheo", href: "https://mmobreeder.com/moves/switcheroo", contribution: "Referencia comunitaria para apoyos." },
    { title: "Bronzong", href: "https://pikammo.fr/Pokemmo/en/pokedex/bronzong", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Smeargle", href: "https://mmobreeder.com/pokemon/smeargle", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Typhlosion", href: "https://pikammo.fr/Pokemmo/en/pokedex/typhlosion", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Charizard", href: "https://pikammo.fr/Pokemmo/en/pokedex/charizard", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Tyranitar", href: "https://mmobreeder.com/pokemon/tyranitar", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Garchomp", href: "https://pikammo.fr/Pokemmo/en/pokedex/garchomp", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Rampardos", href: "https://pikammo.fr/Pokemmo/en/pokedex/rampardos", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Archeops", href: "https://mmobreeder.com/pokemon/archeops", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Testarazo", href: "https://mmobreeder.com/moves/head-smash", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "tutores", href: "https://forums.pokemmo.com/index.php?/topic/157054-pokemmo-tutor-moves-listing-and-requirements-2nd-edition/", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Dulce Aroma", href: "https://forums.pokemmo.com/index.php?/topic/120706-pokemmo-shiny-hunting-guide-2026-encnespt-released-in-2020/", contribution: "Referencia comunitaria para fichas y preparación." },
    { title: "Estrategia experimental de Articuno 2025", href: "https://forums.pokemmo.com/index.php?/topic/194980-xmas-2025-articuno-raid-guide/", contribution: "Estrategia experimental de 2025." },
    { title: "Fichas comunitarias de caav para 2024", href: "https://docs.google.com/document/d/e/2PACX-1vRCh5UmtV90xoUisssxcNVyNkE_OfKE-MJHhYYVQRb_bAA8AeyXV0mcTBws4i6Rb4S7wyiBBT5yXZcy/pub" },
    { title: "anuncio oficial 2023", href: "https://forums.pokemmo.com/index.php?/topic/173051-changelog-pokemmo-holiday-special-2023/" },
    { title: "anuncio oficial 2025", href: "https://forums.pokemmo.com/index.php?/topic/194932-changelog-xmas-2025/" },
  ] },
];
