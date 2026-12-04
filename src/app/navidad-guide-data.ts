import { GUIDE_CATALOG } from './guide-catalog';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import type { GuideBlock, GuideSection, InlineRun } from './guide-content';
import type { PokemonBuild, Stat } from './pokemon-build';

const text = (text: string): InlineRun => ({ text, marks: [] });
const link = (text: string, href: string): InlineRun => ({ text, marks: [{ kind: 'link', href }] });
const p = (id: string, ...runs: (string | InlineRun)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs.map(r => typeof r === 'string' ? text(r) : r) });
const section = (topic: typeof GUIDE_CATALOG.navidad.contents[number], ...blocks: GuideBlock[]): GuideSection => ({ id: topic.id, blocks: [{ kind: 'heading', id: `${topic.id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: [text(topic.title)] }, ...blocks] });
const unknown = { kind: 'unknown' } as const;
const stats = (): Record<Stat, typeof unknown> => ({ PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown });
const build = (name: string, damage: 'Ataque' | 'Ataque Especial', nature: string, note: string): PokemonBuild => ({
  name,
  iv: { ...stats(), [damage]: { kind: 'exact', value: 31, recommended: true }, Velocidad: { kind: 'exact', value: 31, recommended: true } },
  ev: stats(), nature: { kind: 'exact', value: nature, recommended: true }, ability: unknown, item: unknown,
  moves: [], explicitRequirements: true, note,
});
const [intro, play, raids] = GUIDE_CATALOG.navidad.contents;
export const NAVIDAD_SECTIONS: readonly GuideSection[] = [
  section(intro,
    p('marco', 'Esta preparación se basa en los eventos de 2023 a 2025, no en un anuncio de Navidad 2026. Por sus precedentes, podría comenzar alrededor de Navidad o en la última semana de diciembre: es una estimación, no una fecha confirmada.'),
    p('temporadas', 'PokeMMO celebra eventos de temporada como Halloween, Navidad y Año Nuevo Chino. Navidad ha ofrecido regalos, enjambres y recompensas; puedes participar en estas actividades sin hacer raids. Las actividades y reglas pueden cambiar cada año.'),
  ),
  section(play,
    p('primer-paso', 'Como preparación, terminar Kanto y avanzar en otras regiones facilita desplazarte, aunque no es un requisito general del evento. Cuando empiece, revisa el anuncio y habilita Global tanto en español como en inglés para ver más avisos; pregunta allí o a tu clan dónde recoger y entregar los regalos.'),
    p('regalos', 'En ediciones anteriores se recogían Lost Presents por el mapa y se entregaban a Santa a cambio de recompensas. Los regalos normales, grandes y las recompensas de canje no son equivalentes: sus cantidades y condiciones han variado entre ediciones. No presupongas una conversión universal.'),
    p('swarms', 'Los swarms son otra actividad: localiza los enjambres, captura los Pokémon solicitados y entrégalos a los Elfbots del evento. En 2025 daban Mysterious Balls y recompensas estacionales; consulta las reglas del año antes de empezar. Si ambos circuitos regresan, puedes buscar y devolver regalos, atender un swarm mientras esperas y volver después a los regalos, según los avisos y reglas de esa edición.'),
    p('starmie', 'En 2025, devolver 100 regalos desbloqueaba la búsqueda de Starmie. Comenzaba en el árbol de Ciudad Carmín: sigue las pistas por regiones. Como preparación, conviene avanzar por las cinco regiones y abrir zonas de acceso avanzado, incluidas las Islas Sevii, para poder seguir las pistas. No está demostrado que completar las cinco Ligas sea un requisito formal ni que tener acceso a las zonas garantice completar la búsqueda.'),
    p('sudowoodo', 'La guía de 2025 pide Sudowoodo en el equipo para el último Starmie; jugadores de la discusión indicaron ponerlo primero y como seguidor. La búsqueda ofrecía Star Bodysuit, Star Backpiece y Star Cone Hat, sin hitos separados confirmados aquí.'),
    p('bonus', 'Como precedentes, hubo bonus de encuentros shiny y en 2025 se introdujo el modo PvP Xmas Randoms. Ninguno está prometido para 2026.'),
  ),
  section(raids,
    p('link', 'Las raids son combates cooperativos contra un jefe. Durante las ediciones recientes se organizaban Links de cuatro: busca compañeros en el clan o en Global y acuerden qué llevará cada uno. Comprueba las reglas y la disponibilidad de emparejamiento del encuentro concreto; no trasladamos aquí reglas de raids permanentes.'),
    p('eo', 'Antes de invertir, considera preparar atacantes con tu propio entrenador original (EO) y acordar los apoyos con el grupo. Fuego y Lucha aparecieron en varias propuestas históricas. Una naturaleza favorable y dos IV de 31 en estadísticas pertinentes son una base orientativa cuando encaje, no un requisito. Dos atacantes no garantizan la entrada, y aquí no atribuimos una cifra de EO a Jirachi.'),
    p('fichas-intro', 'Estos ejemplos son orientaciones editoriales, no requisitos oficiales, sets exactos ni equipos para un jefe. Los 2×31 propuestos son para daño y Velocidad cuando esta sea útil; la naturaleza favorece el daño. Caav citó Volcarona y Chandelure en estrategias de 2024; Lucario es solo un ejemplo editorial de atacante físico de Lucha, no un uso histórico atribuido a esa fuente. No necesitas criar todas estas especies: elige perfiles que complementen a tu Link. Decide movimientos, EV, objeto y velocidad con tu Link cuando exista una estrategia comprobada.'),
    { kind: 'disclosure', id: 'crianza', title: 'Pokémon recomendados para criar', blocks: [
      { kind: 'builds', id: 'ejemplos', grid: true, builds: [
        build('Volcarona', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Bicho; citada para Tangrowth y Gardevoir en 2024.'),
        build('Chandelure', 'Ataque Especial', 'Modesta', 'Atacante especial de Fuego/Fantasma; citada para Gardevoir en 2024.'),
        build('Lucario', 'Ataque', 'Firme', 'Ejemplo editorial de atacante físico de Lucha; no se atribuye esta especie a las estrategias históricas citadas.'),
        build('Emboar', 'Ataque', 'Firme', 'Atacante físico de Fuego/Lucha, citado en una secuencia coordinada de Jirachi 2024; ajusta su velocidad al plan.'),
        build('Darmanitan', 'Ataque', 'Alegre', 'Atacante físico de Fuego: ejemplo editorial del perfil para jefes ordinarios; citado en Articuno 2025 experimental.'),
        build('Jynx', 'Ataque Especial', 'Miedosa', 'Atacante especial de Hielo, citada para una fase de Tangrowth 2024.'),
        build('Vanilluxe', 'Ataque Especial', 'Miedosa', 'Atacante especial de Hielo, citado para una fase de Tangrowth 2024; no confundir con el jefe.'),
        build('Cloyster', 'Ataque', 'Alegre', 'Atacante físico de Hielo, citado en una composición para Togekiss 2024.'),
        build('Krookodile', 'Ataque', 'Alegre', 'Atacante físico de Siniestro/Tierra, citado para Gardevoir 2024; ejemplo editorial del perfil Siniestro para Chimecho.'),
        build('Hydreigon', 'Ataque Especial', 'Miedosa', 'Atacante especial de Siniestro/Dragón, citado para Gardevoir y Salamence 2024; no implica un mismo set.'),
      ] },
    ] },
    p('tabla-intro', 'Selecciona un jefe para consultar las ubicaciones de la tabla comunitaria de 2025. Una MO no indicada no significa que el trayecto no la necesite. Las bicicletas se conservan cuando la fuente las menciona.'),
    { kind: 'regional-raids', id: 'selector-historico', raids: NAVIDAD_RAIDS },
  ),
];
export const NAVIDAD_FOOTER: readonly GuideBlock[] = [
  { kind: 'heading', id: 'fuentes-titulo', level: 2, role: 'sources', runs: [text('Fuentes y alcance')] },
  p('fuentes-2025', 'Consulta documental, 3 de diciembre de 2026: ', link('guía comunitaria y tabla de 2025', 'https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/'), ' y ', link('discusión sobre Sudowoodo', 'https://forums.pokemmo.com/index.php?/topic/194733-xmas-2025-the-ultimate-christmas-event-guide/page/2/'), '.'),
  p('fuente-articuno', link('Estrategia experimental de Articuno 2025', 'https://forums.pokemmo.com/index.php?/topic/194980-xmas-2025-articuno-raid-guide/'), '.'),
  p('fuentes-caav', link('Fichas comunitarias de caav para 2024', 'https://docs.google.com/document/d/e/2PACX-1vRCh5UmtV90xoUisssxcNVyNkE_OfKE-MJHhYYVQRb_bAA8AeyXV0mcTBws4i6Rb4S7wyiBBT5yXZcy/pub'), '; ', link('anuncio oficial 2023', 'https://forums.pokemmo.com/index.php?/topic/173051-changelog-pokemmo-holiday-special-2023/'), ' y ', link('anuncio oficial 2025', 'https://forums.pokemmo.com/index.php?/topic/194932-changelog-xmas-2025/'), '. Las guías son editables y no sustituyen una comprobación en el cliente.'),
];
