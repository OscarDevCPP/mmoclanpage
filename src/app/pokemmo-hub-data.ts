import type { WinterImageDecoration } from './winter-image';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideBlock, GuideSection, InlineRun, GuideHeadingRole, HeadingAdornment } from './guide-content';

export const HUB_GLOSSARY = {
  Oferta: 'Cantidad de unidades del ítem anunciadas en el GTL en la fecha del dato que muestra la gráfica.',
  multiplicador: 'Factor que aplica el Hub al pago de cada combate marcado para estimar los ingresos. Una bonificación del 50 % equivale a multiplicar por 1,5.',
};

const hub = 'https://pokemmohub.com';
const visit = (text: string, path = '/') => link(text, `${hub}${path}`);
const link = (text: string, href: string): InlineRun => ({ text, marks: [{ kind: 'link', href }] });
const strong = (text: string, english = false): InlineRun => ({
  text, marks: english ? [{ kind: 'strong' }, { kind: 'language', value: 'en' }] : [{ kind: 'strong' }],
});
const term = (text: keyof typeof HUB_GLOSSARY): InlineRun => ({ text, marks: [{ kind: 'glossary', term: text }] });
type Part = string | InlineRun;
const runs = (parts: readonly Part[]): InlineRun[] => parts.map(part => typeof part === 'string' ? { text: part, marks: [] } : part);
const heading = (id: string, title: string, level: 2 | 3, role: GuideHeadingRole, adornment?: HeadingAdornment): GuideBlock => ({ kind: 'heading', id, level, role, adornment, runs: runs([title]) });
const paragraph = (id: string, ...parts: Part[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(parts) });
const screenshot = (id: string, winter: WinterImageDecoration, width: number, height: number, alt: string, caption: string): GuideBlock => ({
  kind: 'image', id, winter, src: `compendio/pokemmo-hub/${id}.png`, layout: 'wide', width, height, alt,
  caption,
});
const list = (id: string, ordered: boolean, ...items: readonly Part[][]): GuideBlock => ({
  kind: 'list', id, ordered, items: items.map((item, index) => ({ id: `${id}-${index + 1}`, runs: runs(item) })),
});

type Topic = typeof GUIDE_CATALOG.pokemmoHub.contents[number];
const section = ({ id, title }: Topic, ...blocks: GuideBlock[]): GuideSection => ({
  id, blocks: [heading(`${id}-titulo`, title, 2, 'section', 'pennant'), ...blocks],
});
const [intro, find, market, projects, extras] = GUIDE_CATALOG.pokemmoHub.contents;

export const HUB_SECTIONS: readonly GuideSection[] = [
  section(intro,
    paragraph('encontrar-introduccion', visit('PokeMMO Hub'), ' es una web creada por jugadores de PokeMMO. Reúne una Pokédex, un historial de precios del mercado y herramientas para preparar crianzas, capturas y sesiones de farmeo. En esta guía verás cuándo usar cada herramienta y qué conviene confirmar en el juego.'),
    paragraph('encontrar-idioma', 'Puedes hacer estas consultas sin iniciar sesión. Para cambiar el idioma, baja al pie de la página, pulsa el botón que muestra el idioma actual (por ejemplo, ', strong('English', true), ') y elige ', strong('Spanish Español'), '. Algunos botones seguirán en inglés.'),
    screenshot('cambiar-idioma', { kind: 'vertical-log', placement: 'right', thickness: 3 }, 307, 340,
      'Menú de idiomas abierto sobre el botón English del pie de página. Spanish Español es la cuarta opción.',
      'Busca el botón con la bandera y el nombre del idioma en el pie de página.'),
  ),
  section(find,
    heading('buscar-combinacion', 'Busca por habilidad y movimiento', 3, 'subsection'),
    paragraph('buscar-requisitos', 'Abre ', visit('Pokemon Search', '/tools/pokemon-search/'), ' cuando sepas qué quieres que haga un Pokémon, pero no qué especie elegir. Por ejemplo, para buscar candidatos para el farmeo con Día de Pago, selecciona ', strong('Pickup', true), ' (Recogida) en ', strong('Ability', true), ' y ', strong('Pay Day', true), ' (Día de Pago) en ', strong('Select Move 1', true), '. Entre los resultados aparece Meowth. Luego abre su ficha en la Pokédex y comprueba cómo aprende el movimiento.'),
    heading('buscar-ubicacion', 'Consulta ubicaciones en la Pokédex', 3, 'subsection'),
    paragraph('buscar-especie', 'Si ya sabes qué Pokémon buscas, usa la Pokédex para saber dónde encontrarlo. Veamos el caso de Ditto.'),
    list('ditto-pasos', true,
      ['Abre la ', visit('Pokédex', '/tools/pokedex/'), ' y escribe ', strong('Ditto'), ' en el campo ', strong('Nombre'), '.'],
      ['En la ficha de Ditto, pulsa ', strong('Ubicación'), ' (', strong('Locations', true), ' en inglés). Fíjate en la región, el lugar y, si el nombre incluye una planta, en cuál debes buscar.'],
      ['Compara el tipo de encuentro, el rango de niveles y las columnas de mañana, día y noche. Por ejemplo, en Hoenn, la tabla del Hub muestra dos filas para ', strong('Desert Underpass', true), ': ', strong('Cueva'), ' y ', strong('CuevaX5'), '. La primera corresponde al encuentro normal; la segunda, a una horda de cinco. Si quieres capturar un Ditto, usa la fila de encuentro normal para planear la búsqueda.'],
    ),
    screenshot('ditto-ubicaciones', { kind: 'vertical-log', placement: 'right', thickness: 3 }, 1098, 239,
      'Tabla de ubicaciones de Ditto en Hoenn. Desert Underpass aparece como Cave para el encuentro normal y Cave ×5 para la horda.',
      'Las dos primeras filas son del mismo lugar: fíjate en el indicador ×5 para reconocer la horda.'),
    paragraph('ditto-captura', 'Para ver cómo influye el estado en la captura, abre ', visit('Catch Calculator', '/tools/catch-calculator/'), '. Selecciona Ditto y prueba con la misma Poké Ball y los mismos PS, primero sin estado alterado y luego dormido. El resultado es una estimación, no una garantía de captura. Si vas a hacer un viaje solo para buscarlo, confirma la ubicación en la Pokédex del juego.'),
  ),
  section(market,
    paragraph('mercado-introduccion', 'Si tienes un cosmético en mente, el historial te ayuda a poner en contexto el precio que ves hoy en el mercado del juego (GTL). Antes de decidir si compras o sigues ahorrando, compara cómo cambió el precio durante varios meses.'),
    list('cosmetico-pasos', true,
      ['Entra en ', visit('Todos los ítems', '/items'), ', elige ', strong('Cosmetics', true), ' y busca ', strong('Cráneo de Demonio Llameante'), ' (', strong('Flaming Demon Skull', true), ' en inglés). Abre su ', visit('ficha de mercado', '/items/flaming-demon-skull/'), '.'],
      ['En la gráfica, elige ', strong('1y'), ' para revisar un año. Compara varios meses y luego acércate a las últimas semanas con ', strong('1m'), ' para ver si el precio reciente se parece al de otros días.'],
      ['Lee ', strong('Precio'), ' junto con ', term('Oferta'), '. Si ves un pico de precio con pocos anuncios, no lo tomes como el precio habitual. La oferta tampoco te dice cuántas unidades se vendieron.'],
      ['Antes de comprar, comprueba los anuncios disponibles en el GTL del juego. El historial sirve para comparar, no para predecir si el cosmético subirá o bajará. Si vas a vender, ten en cuenta la comisión.'],
    ),
    screenshot('cosmetico-precio-oferta', { kind: 'vertical-log', placement: 'right', thickness: 2 }, 1082, 401,
      'Historial de un año del Cráneo de Demonio Llameante, con el precio arriba y las unidades anunciadas abajo.',
      'Compara las curvas en la misma fecha: precio arriba, oferta abajo. La captura muestra un período pasado, no el precio de hoy.'),
    { kind: 'tip', id: 'mercado-aviso', tone: 'info', title: 'Si no aparece un ítem',
      runs: runs(['El listado del Hub avisa que no muestra ítems que no estén anunciados en el GTL. Prueba con el nombre en el idioma de la web y confirma la disponibilidad en el juego.']) },
  ),
  section(projects,
    heading('proyecto-crianza', 'Crianza y preparación de equipos', 3, 'subsection'),
    paragraph('proyecto-cruces', 'Abre el ', visit('Simulador de crianza', '/tools/breeding/'), ', indica cuántos IV perfectos quieres y si necesitas una naturaleza concreta. Usa el árbol para ordenar los cruces y la estimación para hacerte un presupuesto. Antes de comprar padres, revisa nuestra ', link('guía de crianza', GUIDE_CATALOG.breeding.path), ' y comprueba el cruce en la vista previa del criador.'),
    screenshot('simulador-crianza', { kind: 'vertical-log', placement: 'right', thickness: 7 }, 1120, 570,
      'Simulación de dos padres, uno con 31 IV en PS y otro con 31 IV en Velocidad; el árbol une ambos rasgos en la cría.',
      'En este ejemplo, cada rama aporta un IV perfecto: PS (HP) o Velocidad (Speed). La cifra de arriba estima gastos del cruce, no la compra de los padres.'),
    paragraph('proyecto-movimientos-huevo', 'Para heredar un ataque, elige el Pokémon y el movimiento en la ', visit('Calculadora de movimientos huevo', '/tools/egg-moves-calculator/'), ' para ver las cadenas de cría posibles.'),
    heading('proyecto-gimnasios', 'Ingresos de las revanchas', 3, 'subsection'),
    paragraph('proyecto-ganancias', 'En la ', visit('portada del Hub'), ', abre ', strong('Información rápida'), ' → ', strong('Gym Earnings Calculator', true), '. Marca solo los gimnasios o entrenadores que piensas vencer y selecciona el ', term('multiplicador'), ' que usarás. El total estima ingresos. Puedes introducir el coste de la bonificación para que el Hub lo descuente; resta aparte lo que gastes en otros consumibles. Si aún no tienes equipo o ruta, empieza por nuestra ', link('introducción al farmeo de gimnasios', GUIDE_CATALOG.gymIntro.path), '.'),
    screenshot('calculadora-gimnasios', { kind: 'horizontal-log', placement: 'top', thickness: 7 }, 675, 365,
      'Calculadora con un gimnasio seleccionado, una bonificación del 50 % y un coste manual de 3.000. El resultado pasa de 12.948 de ingresos a 9.948 tras el descuento.',
      'Distingue los ingresos totales de lo que queda al descontar la bonificación. El coste de 3.000 se introdujo como ejemplo.'),
  ),
  section(extras,
    list('otras-consultas', false,
      [visit('Herramienta de bayas', '/tools/berries/'), ': consulta las semillas, el tiempo de crecimiento y la cosecha estimada. Si registras una plantación, puedes llevar el seguimiento del riego y la cosecha; la página no riega por ti.'],
      [strong('Información rápida'), ': consulta los límites de nivel y los próximos eventos. En ', strong('Herramienta de EVs y Baya'), ' puedes buscar hordas que den los EV que quieres entrenar y bayas para reducirlos. La tabla de hordas no incluye todas las regiones.'],
      [strong('Herramientas de mercado'), ': usa ', visit('Wishlist', '/market/wishlist'), ' para guardar ítems de interés, ', visit('Multi Graph', '/market/multigraph'), ' para superponer sus gráficas e ', visit('Inversiones del GTL', '/market/investments'), ' para registrar compras.'],
      [visit('Ayudante de cosméticos', '/tools/cosmetics/'), ': prueba combinaciones antes de comprar.'],
    ),
  ),
];

export const HUB_FOOTER: readonly GuideBlock[] = [
  paragraph('hub-fuentes-fecha', 'Capturas de ', visit('PokeMMO Hub'), ', del ', { text: '28 de noviembre de 2026', marks: [{ kind: 'time', datetime: '2026-11-28' }] }, '. Los videos pueden mostrar una versión anterior del sitio.'),
  { kind: 'sources', id: 'hub-fuentes-lista', sources: [
    { title: 'Presentación de PokeMMO Hub en el foro de PokeMMO', href: 'https://forums.pokemmo.com/index.php?/topic/157107-website-open-source-pokemmo-hub-tools-calculators-economy-investments-cosmetics-guides/', contribution: 'Presenta las herramientas comunitarias de economía, calculadoras y guías del sitio.' },
    { title: 'PaludaGameplays: PokeMMO Hub', href: 'https://www.youtube.com/watch?v=BSnAshKmAL0', contribution: 'Video en español sobre datos del GTL, crianza, bayas y otras herramientas.' },
    { title: 'patrouski: presentación de PokeMMO Hub', href: 'https://www.youtube.com/watch?v=q1ouRbYtfUQ&t=356s', contribution: 'Presentación de las herramientas de PokeMMO Hub en inglés, desde 5:56.' },
    { title: 'YoungCabbage: PokeMMO Hub', href: 'https://www.youtube.com/watch?v=Di5o3EekbVg&t=319s', contribution: 'Video en inglés sobre consulta de precios y planificación de cosméticos, desde 5:19.' },
  ] },
];
