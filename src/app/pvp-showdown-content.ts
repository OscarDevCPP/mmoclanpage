import type { WinterImageDecoration } from './winter-image';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideBlock, GuideSection, InlineRun, GuideHeadingRole, HeadingAdornment } from './guide-content';

const guide = GUIDE_CATALOG.showdown;
const urls = {
  play: 'https://mmoshowdown.cc/',
  original: 'https://play.pokemonshowdown.com/',
  announcement: 'https://forums.pokemmo.com/index.php?/topic/198014-introducing-pokemmo-showdown-a-pokemon-showdown-server-tailored-for-pokemmo/',
  builder: 'https://mmoshowdown.cc/teambuilder',
  paste: 'https://pokepast.es/c05d7eccc50c64e2',
  resources: 'https://mmoshowdown.com/resources/',
  samples: 'https://mmoshowdown.com/resources/sample-teams',
  dex: 'https://mmoshowdown.com/dex',
  calc: 'https://calc.mmoshowdown.cc/',
  stats: 'https://stats.mmoshowdown.cc/',
  replays: 'https://replay.mmoshowdown.cc/',
  privacy: 'https://mmoshowdown.com/team-privacy/',
  news: 'https://mmoshowdown.com/',
} as const;

const text = (text: string): InlineRun => ({ text, marks: [] });
const label = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }, { kind: 'language', value: 'en' }] });
const term = (text: string, term: string): InlineRun => ({ text, marks: [{ kind: 'glossary', term }] });
const link = (text: string, href: string, fragment?: string): InlineRun => ({ text, marks: [{ kind: 'link', href, fragment }] });
type Run = InlineRun | string;
const runs = (items: readonly Run[]) => items.map(item => typeof item === 'string' ? text(item) : item);
const p = (id: string, ...items: Run[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(items) });
const h = (id: string, title: string, level: 2 | 3 | 4, role: GuideHeadingRole, adornment?: HeadingAdornment): GuideBlock => ({ kind: 'heading', id, level, role, adornment, runs: [text(title)] });
const list = (id: string, ordered: boolean, items: Run[][]): GuideBlock => ({
  kind: 'list', id, ordered, items: items.map((item, i) => ({ id: `${id}-${i + 1}`, runs: runs(item) })),
});
const image = (id: string, winter: WinterImageDecoration, file: string, width: number, height: number, alt: string, caption: string): GuideBlock => ({
  kind: 'image', id, winter, src: `compendio/pvp/showdown/${file}.webp`, width, height, alt, caption, layout: 'wide',
});

const body: Record<typeof guide.contents[number]['id'], readonly GuideBlock[]> = {
  'cuenta-y-acceso': [
    p('para-que-sirve', link('PokeMMO Showdown', urls.play), ' es un simulador de combates creado por ', link('suhleam', urls.announcement), ' para la comunidad de PvP de PokeMMO. Usa el motor de ', link('Pokémon Showdown', urls.original), ' y adapta formatos y mecánicas a PokeMMO. Puedes probar un equipo con un amigo antes de criarlo, comprarlo o entrenarlo. No es el cliente de PokeMMO y sus resultados no sustituyen una comprobación dentro del juego.'),
    p('acceso-sin-cuenta', 'Puedes abrir el Teambuilder sin iniciar sesión. Cuando quieras combatir, pulsa ', label('Choose name'), ' en la parte superior y elige una de estas vías:'),
    list('opciones-de-acceso', false, [
      [label('Choose name'), ': escribe el nombre que quieras usar y confírmalo. Elegir un nombre no lo registra. Si quieres conservarlo y el cliente te ofrece ', label('Register'), ', abre ese formulario, elige una contraseña propia para el simulador, repítela, resuelve el CAPTCHA y espera la confirmación. Si el nombre ya está registrado en Pokémon Showdown, usa el acceso de abajo con tu cuenta o elige otro nombre.'],
      [label('Login with Showdown'), ': si ya tienes una cuenta de Pokémon Showdown, no hace falta crear otra para usar esta vía. Inicia sesión en el sitio original, vuelve a PokeMMO Showdown y pulsa ese botón. Sigue la autorización si aparece. Si prefieres crear una cuenta del servicio original, hazlo en ', link('Pokémon Showdown', urls.original), ' antes de volver al simulador. No introduzcas tu contraseña del juego PokeMMO.'],
    ]),
    image('captura-acceso', { kind: 'vertical-log', placement: 'right', thickness: 3 }, 'login', 339, 185, 'Cuadro Choose a name, con un campo de nombre y el botón Login with Showdown.', 'El cuadro separa elegir un nombre de iniciar sesión con una cuenta de Pokémon Showdown.'),
  ],
  'preparar-equipo': [
    p('builder-empezar', 'Abre el ', link('Teambuilder', urls.builder), ' y pulsa ', label('New Team'), '. En ', label('Format'), ', elige la tier que vas a jugar. Para el ejemplo de ', link('Construcción de equipos', GUIDE_CATALOG.teambuilding.path, 'equipo-de-ejemplo'), ', selecciona ', label('[Gen 5] PokeMMO OU'), ', no un OU del simulador original.'),
    h('importar-un-equipo', 'Importar y exportar un equipo', 3, 'subsection'),
    list('pasos-importacion', true, [
      ['Abre el ', link('PokéPaste del ejemplo', urls.paste), ' y copia el texto de los seis Pokémon. En el equipo nuevo, pulsa ', label('Import/Export'), ', pega el texto completo y pulsa ', label('Save'), '.'],
      ['Comprueba que estén los seis con sus objetos. Pulsa ', label('Validate'), ' para comprobar el borrador en el formato seleccionado. Si hay un aviso, lee qué Pokémon, objeto o regla señala antes de cambiar nada. Que el simulador lo acepte no confirma la disponibilidad ni la legalidad en el juego.'],
      ['Para exportar, vuelve a ', label('Import/Export'), ' y copia el texto. Puedes guardarlo como respaldo o enviarlo a un amigo. No hace falta subir el equipo para tener una copia. Si decides subirlo al servidor, consulta las ', link('opciones de privacidad', urls.privacy), ' antes de compartirlo.'],
    ]),
    image('captura-importar', { kind: 'horizontal-log', placement: 'top', thickness: 7 }, 'import', 635, 274, 'Editor Import/Export con texto de sets pegado y el botón Save encima.', 'Pega el texto entero del equipo en Import/Export y usa Save para volver a la lista de los seis.'),
    h('armar-desde-cero', 'Armar o modificar un set', 3, 'subsection'),
    p('editar-set', 'Pulsa ', label('Add Pokémon'), ' y busca el integrante. En su ficha puedes elegir el objeto (', label('Item'), '), la habilidad (', label('Ability'), ') y hasta cuatro movimientos (', label('Moves'), '). En ', label('Stats'), ' ajusta naturaleza, IV y el ', term('spread', 'spread'), '. Si vas a experimentar, conserva una copia del ', term('set', 'set'), ' original para poder comparar.'),
    { kind: 'subsection', id: 'tabla-de-tipos', blocks: [
      h('tabla-de-tipos-titulo', 'Revisar la defensa del equipo', 4, 'subsection'),
      p('leer-tabla', 'Con el equipo listo, pulsa ', label('Type Chart'), ' para abrir ', label('Defensive Coverage'), '. Cada fila representa un tipo de ataque. ', label('Weak'), ' cuenta los miembros débiles y ', label('Resist'), ' agrupa resistencias e inmunidades. Mira las casillas individuales: en la fila Hielo, Garchomp y Dragonite reciben ×4 y Virizion ×2.'),
      image('captura-tipos', { kind: 'vertical-log', placement: 'right', thickness: 8 }, 'types', 642, 505, 'Matriz defensiva de seis Pokémon. En la fila Hielo hay dos casillas ×4 y una ×2; Weak muestra 3.', 'En la fila ICE, compara las casillas de cada Pokémon, no solo el total de Weak. La tabla no comprueba si un Pokémon puede entrar ante todos los movimientos de un rival.'),
    ] },
  ],
  'retar-a-un-amigo': [
    list('pasos-reto', true, [
      ['Pídele el nombre que usa en PokeMMO Showdown. En ', label('Home'), ', pulsa ', label('Find a user'), ', escríbelo y elige ', label('Challenge'), ' en su ficha.'],
      ['En el formulario, comprueba ', label('Format'), ' y elige tu equipo en ', label('Team'), '. Cuando esté todo listo, usa ', label('Challenge'), ' para enviar el reto. Tu amigo podrá elegir su equipo y pulsar ', label('Accept'), ' o ', label('Reject'), '.'],
      ['Si solo quieren practicar entre ustedes, marca ', label("Don't allow spectators"), ' y deja ', label('League match'), ' desmarcado. Según el operador, ocultar los espectadores quita el combate del listado, pero quien tenga el enlace secreto puede verlo.'],
    ]),
    { kind: 'tip', tone: 'warning', id: 'replay-publico', title: 'League match publica el replay', runs: runs(['Aunque no permitan espectadores, ', label('League match'), ' guarda automáticamente un replay público al terminar. En un reto normal, cualquiera de los dos puede guardar la repetición: acuerden antes si quieren compartirla. Si solo quieres conservar una copia local, utiliza ', label('Download Replay'), ' en vez de subirla.']) },
    p('practicar-un-cambio', 'Para que el reto te enseñe algo, prueba un solo cambio. Por ejemplo, conserva cinco sets y cambia únicamente el spread de Rotom-Wash. Después de varias partidas, pregúntate si sigue entrando ante las amenazas que debía cubrir. Puedes usar el ', link('ejercicio de la guía de construcción', GUIDE_CATALOG.teambuilding.path, 'calcular-el-cambio'), ' para decidir qué observar.'),
  ],
  'recursos-del-simulador': [
    list('recursos-showdown', false, [
      [link('Guías de PvP', urls.resources), ': lecturas en inglés sobre los primeros pasos, construcción, estrategia y EV. Si quieres empezar en español, visita la ', link('Introducción al competitivo', GUIDE_CATALOG.pvp.path), ' o el ', link('Diccionario de PvP', GUIDE_CATALOG.pvpDictionary.path), '.'],
      [link('StratDex', urls.dex), ' y ', link('equipos de ejemplo', urls.samples), ': busca sets y plantillas de la tier que quieras practicar. Úsalos como punto de partida, no como receta fija.'],
      [link('Calculadora de daño', urls.calc), ': compara cuánto daño hace un ataque y comprueba un ajuste antes de probarlo en combate.'],
      [link('Estadísticas de uso', urls.stats), ': consulta qué se juega en la ladder del simulador. No son cifras oficiales del cliente ni incluyen los retos privados.'],
      [link('Replays', urls.replays), ': revisa combates guardados y fíjate en los turnos donde cambia el plan, no solo en quién ganó.'],
    ]),
  ],
};

export const SHOWDOWN_SECTIONS: readonly GuideSection[] = guide.contents.map(({ id, title }) => ({
  id, blocks: [h(`${id}-titulo`, title, 2, 'section', 'pennant'), ...body[id]],
}));

export const SHOWDOWN_SOURCES: readonly GuideBlock[] = [
  { kind: 'sources', id: 'showdown-fuentes', sources: [
    { title: 'Anuncio original de suhleam en el foro de PokeMMO', href: urls.announcement, contribution: 'Origen del simulador y adaptación del motor.' },
    { title: 'Pantalla de acceso', href: urls.play, contribution: 'El anuncio del proyecto la identifica como entrada al cliente del simulador.' },
    { title: 'Teambuilder', href: urls.builder, contribution: 'El anuncio del proyecto describe esta herramienta para crear y guardar equipos.' },
    { title: 'Código público del cliente: acceso', href: `${urls.play}js/client-topbar.js`, contribution: 'Muestra el código de los controles de nombre, registro y acceso con Showdown.' },
    { title: 'registro', href: `${urls.play}js/client.js`, contribution: 'Muestra el código del cliente relacionado con nombres y autenticación.' },
    { title: 'retos', href: `${urls.play}js/client-mainmenu.js`, contribution: 'Muestra el código del menú y de los controles asociados a retos.' },
    { title: 'Privacidad de equipos y partidas', href: urls.privacy, contribution: 'Expone la descripción del operador sobre almacenamiento de equipos, partidas y repeticiones.' },
    { title: 'anuncio de League match', href: urls.news, contribution: 'Incluye el anuncio de League Match y de cómo se identifican sus repeticiones.' },
  ] },
  p('showdown-capturas-contexto', 'Las capturas de la pantalla de acceso y el Teambuilder se realizaron el 28 de noviembre de 2026. El código público documenta botones y opciones: se verificaron las pantallas públicas; no se creó una cuenta ni se envió un reto. La documentación del operador sobre privacidad y League match se consultó el 28 de noviembre de 2026.'),
];
