import { GUIDE_CATALOG } from './guide-catalog';
import { NAVIDAD_ITEMS } from './navidad-items-data';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import type { GuideBlock, GuideSection, InlineRun } from './guide-content';
import type { PokemonBuild, Stat } from './pokemon-build';
import { RAID_GLOSSARY } from './raid-glossary';

export const NAVIDAD_GLOSSARY = {
  eo: RAID_GLOSSARY.eo,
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
const build = (name: string, damage: 'Ataque' | 'Ataque Especial', nature: string, note: string): PokemonBuild => ({
  name,
  iv: { ...stats(), [damage]: { kind: 'exact', value: 31, recommended: true }, Velocidad: { kind: 'exact', value: 31, recommended: true } },
  ev: { ...stats(), [damage]: { kind: 'exact', value: 252, recommended: true }, Velocidad: { kind: 'exact', value: 252, recommended: true } },
  nature: { kind: 'exact', value: nature, recommended: true }, ability: unknown, item: unknown,
  moves: [], explicitRequirements: true, note,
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
      { id: 'regalos-consiste', runs: [text('En qué consiste: en ediciones anteriores, se recogían Lost Presents por el mapa y se entregaban a Santa.')] },
      { id: 'regalos-necesitas', runs: [text('Qué necesitas: buscar los regalos y llegar hasta Santa. Comprueba las condiciones de recogida y canje de 2026 cuando se anuncien.')] },
      { id: 'regalos-consigues', runs: [text('Qué puedes conseguir: recompensas por las entregas. Los regalos normales y grandes tenían condiciones y premios distintos según la edición.')] },
    ] },
    { kind: 'heading', id: 'swarms', level: 3, role: 'subsection', runs: [term('swarm', 'Swarms'), text(' o enjambres')] },
    { kind: 'list', id: 'swarms-detalle', ordered: false, items: [
      { id: 'swarms-consiste', runs: [text('En qué consiste: localizar enjambres, capturar los Pokémon solicitados y entregar esas capturas a los Elfbots del evento.')] },
      { id: 'swarms-necesitas', runs: [text('Qué necesitas: Poké Balls, acceso al lugar del enjambre y conocer lo que piden los Elfbots. Comprueba qué capturas aceptan en 2026.')] },
      { id: 'swarms-consigues', runs: [text('Qué puedes conseguir: en 2025 se ofrecían Mysterious Balls y recompensas estacionales; los premios de 2026 están por confirmar.')] },
    ] },
    p('circuitos', 'Si ambos circuitos regresan, puedes buscar regalos, atender un swarm mientras esperas y volver después a los regalos, según los avisos y reglas de esa edición.'),
    { kind: 'heading', id: 'starmie', level: 3, role: 'subsection', runs: [text('Búsqueda de Starmie')] },
    { kind: 'list', id: 'starmie-detalle', ordered: false, items: [
      { id: 'starmie-consiste', runs: [text('En qué consiste: en 2025, tras devolver 100 regalos a Santa, la búsqueda comenzaba en el árbol de Ciudad Carmín y continuaba siguiendo pistas por las regiones.')] },
      { id: 'starmie-necesitas', runs: [text('Qué necesitas: en 2025, para el último Starmie se pedía llevar a Sudowoodo; jugadores indicaron ponerlo primero y como seguidor. Conviene avanzar por las cinco regiones y abrir zonas de acceso avanzado, incluidas las Islas Sevii. No está demostrado que completar las cinco Ligas sea un requisito formal ni que tener acceso a las zonas garantice completar la búsqueda. Las condiciones de 2026 están por confirmar.')] },
      { id: 'starmie-consigues', runs: [text('Qué puedes conseguir: en 2025 la búsqueda ofrecía Star Bodysuit, Star Backpiece y Star Cone Hat; no está confirmado en qué paso se obtenía cada pieza.')] },
    ] },
    { kind: 'heading', id: 'randoms', level: 3, role: 'subsection', runs: [text('Xmas Randoms: antecedente de PvP')] },
    { kind: 'list', id: 'randoms-detalle', ordered: false, items: [
      { id: 'randoms-consiste', runs: [text('En qué consiste: en 2025 se introdujo Xmas Randoms, un modo especial de PvP. Su regreso en 2026 no está confirmado.')] },
      { id: 'randoms-necesitas', runs: [text('Qué necesitas: si regresa, consulta las reglas y condiciones de participación anunciadas para esa edición.')] },
      { id: 'randoms-consigues', runs: [text('Qué puedes conseguir: en 2025 las victorias daban Xmas Mystery Boxes. Los premios de 2026 están por confirmar.')] },
    ] },
    { kind: 'tip', id: 'bonus', tone: 'info', title: 'Bonus shiny histórico', runs: [text('En ediciones anteriores hubo bonus de encuentros shiny que no se limitaban a una sola actividad. No está confirmado para 2026.')] },
  ),
  section(raids,
    p('link', 'Las raids son combates cooperativos contra un jefe. Durante las ediciones recientes se organizaban ', term('link', 'Links'), ' de cuatro: busca compañeros en el clan o en Global y acuerden qué llevará cada uno. Antes de entrar, comprueba las reglas y si hay emparejamiento disponible para ese encuentro: pueden ser diferentes de las raids permanentes.'),
    p('eo', 'Antes del evento, considera criar y entrenar atacantes con tu propio entrenador original (', term('eo', 'EO'), '). Fuego y Lucha aparecieron en varias propuestas históricas. Una naturaleza favorable y dos IV de 31 en estadísticas pertinentes son una base orientativa cuando encaje, no un requisito. Tener dos atacantes no garantiza que puedas entrar; comprueba los requisitos de cada encuentro, incluido Jirachi.'),
    p('fichas-intro', 'Estas fichas no son requisitos oficiales ni equipos completos para un jefe. Cría y entrena tus atacantes antes del evento, aunque todavía no tengas un Link. No necesitas los diez: empieza con dos opciones que cubran tipos distintos, como Fuego y Lucha, y procura que tengan tu EO. Las fichas te orientan sobre qué IV, EV y naturaleza preparar; los 2×31 propuestos son para daño y Velocidad. Cuando encuentres grupo, elige cuál de tus atacantes llevar y ajusta sus movimientos o su objeto a la raid.'),
    { kind: 'disclosure', id: 'crianza', title: 'Pokémon recomendados para criar', blocks: [
      { kind: 'builds', id: 'ejemplos', grid: true, builds: [
        build('Volcarona', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Bicho; citada para Tangrowth y Gardevoir en 2024.'),
        build('Chandelure', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Fantasma; citada para Gardevoir en 2024.'),
        build('Lucario', 'Ataque', 'Firme', 'Atacante físico de Lucha: una opción para complementar al grupo.'),
        build('Blaziken', 'Ataque', 'Firme', 'Atacante físico de Fuego/Lucha: una opción para complementar al grupo.'),
        build('Darmanitan', 'Ataque', 'Alegre', 'Atacante físico de Fuego, incluido en una estrategia experimental para Articuno en 2025.'),
        build('Gallade', 'Ataque', 'Firme', 'Atacante físico de Psíquico/Lucha: una opción para complementar al grupo.'),
        build('Vanilluxe', 'Ataque Especial', 'Miedosa', 'Atacante especial de Hielo, citado para una fase de Tangrowth 2024; no confundir con el jefe.'),
        build('Cloyster', 'Ataque', 'Alegre', 'Atacante físico de Hielo, citado en una composición para Togekiss 2024.'),
        build('Krookodile', 'Ataque', 'Alegre', 'Atacante físico de Siniestro/Tierra, citado para Gardevoir en 2024; su perfil Siniestro puede ser una opción para Chimecho.'),
        build('Medicham', 'Ataque', 'Firme', 'Atacante físico de Psíquico/Lucha: una opción para complementar al grupo.'),
      ] },
    ] },
    NAVIDAD_ITEMS,
    p('tabla-intro', 'Selecciona un jefe para consultar dónde apareció en 2025 y qué necesitas para llegar. Las ubicaciones pueden cambiar; donde las ', term('mo', 'MO'), ' estén por confirmar, comprueba el trayecto antes de salir.'),
    { kind: 'regional-raids', id: 'selector-historico', raids: NAVIDAD_RAIDS },
  ),
];
export const NAVIDAD_FOOTER: readonly GuideBlock[] = [
  { kind: 'heading', id: 'fuentes-titulo', level: 2, role: 'sources', runs: [text('Fuentes y alcance')] },
  p('fuentes-objetos', 'Para los objetos: ', link('Item Dex comunitario', 'https://forums.pokemmo.com/index.php?/topic/111967-pokemmo-item-dex-2nd-edition/'), ', ', link('objetos para raids', 'https://zekwiki.wixsite.com/pokemmo-raids-wikifr/en/objets'), ' y ', link('guía bilingüe de preparación', 'https://forums.pokemmo.com/index.php?/topic/150294-eng-es-halloween-preparation-guide-to-make-profits/'), '.'),
  p('fuentes-2025', 'Consultadas el 3 de diciembre de 2026: ', link('guía comunitaria y tabla de 2025', 'https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/'), ' y ', link('discusión sobre Sudowoodo', 'https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/page/2/'), '.'),
  p('fuente-articuno', link('Estrategia experimental de Articuno 2025', 'https://forums.pokemmo.com/index.php?/topic/194980-xmas-2025-articuno-raid-guide/'), '.'),
  p('fuentes-caav', link('Fichas comunitarias de caav para 2024', 'https://docs.google.com/document/d/e/2PACX-1vRCh5UmtV90xoUisssxcNVyNkE_OfKE-MJHhYYVQRb_bAA8AeyXV0mcTBws4i6Rb4S7wyiBBT5yXZcy/pub'), '; ', link('anuncio oficial 2023', 'https://forums.pokemmo.com/index.php?/topic/173051-changelog-pokemmo-holiday-special-2023/'), ' y ', link('anuncio oficial 2025', 'https://forums.pokemmo.com/index.php?/topic/194932-changelog-xmas-2025/'), '. Las guías comunitarias pueden cambiar; comprueba los detalles en el juego.'),
];
