import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideBlock, GuideSection, InlineRun, GuideHeadingRole, HeadingAdornment } from './guide-content';

const guide = GUIDE_CATALOG.teambuilding;
const sources = {
  samples: 'https://www.mmoshowdown.com/resources/sample-teams',
  paste: 'https://pokepast.es/c05d7eccc50c64e2',
  builder: 'https://mmoshowdown.cc/teambuilder',
  calc: 'https://calc.mmoshowdown.cc/',
  calcRepo: 'https://github.com/PokeMMO-Showdown/mmoshowdown-damage-calc',
  stats: 'https://stats.mmoshowdown.cc/',
  stratdex: 'https://www.mmoshowdown.com/dex/',
  typeChart: 'https://pokemmo.help/type-coverage',
  smogonCores: 'https://www.smogon.com/smog/issue39/synergy-cores-teambuilding',
  smogonApproaches: 'https://www.smogon.com/articles/uu-teambuilding',
  communityGuide: 'https://www.mmoshowdown.com/resources/teambuilding',
  forumTeams: 'https://forums.pokemmo.com/index.php?/topic/191536-pokemmo-ou-samples-teams/',
} as const;

const text = (value: string): InlineRun => ({ text: value, marks: [] });
const strong = (value: string): InlineRun => ({ text: value, marks: [{ kind: 'strong' }] });
const english = (value: string): InlineRun => ({ text: value, marks: [{ kind: 'italic' }, { kind: 'language', value: 'en' }] });
const link = (value: string, href: string, fragment?: string): InlineRun => ({ text: value, marks: [{ kind: 'link', href, fragment }] });
const term = (value: string, id: string): InlineRun => ({ text: value, marks: [{ kind: 'glossary', term: id }] });
const runs = (values: (InlineRun | string)[]): InlineRun[] => values.map(value => typeof value === 'string' ? text(value) : value);
const p = (id: string, ...values: (InlineRun | string)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(values) });
const heading = (id: string, value: string, level: 2 | 3 | 4, role: GuideHeadingRole, adornment?: HeadingAdornment): GuideBlock => ({ kind: 'heading', id, level, role, adornment, runs: [text(value)] });
const list = (id: string, ordered: boolean, items: (InlineRun | string)[][]): GuideBlock => ({
  kind: 'list', id, ordered, items: items.map((item, index) => ({ id: `${id}-${index + 1}`, runs: runs(item) })),
});

const subsection = (id: string, title: string, blocks: readonly GuideBlock[]): GuideBlock => ({
  kind: 'subsection', id, blocks: [heading(`${id}-titulo`, title, 3, 'subsection'), ...blocks],
});

const introduction: readonly GuideBlock[] = [
  p('introduccion-objetivo', 'Construir un equipo es decidir cómo quieres ganar y elegir seis Pokémon que se ayuden a conseguirlo. En esta guía partiremos de un equipo real de ejemplo: primero entenderás por qué está cada integrante y luego probarás un ajuste sin tener que criar ni comprar nada.'),
  p('introduccion-bases', 'Si todavía no tienes claras las modalidades, las tiers o la diferencia entre IV y EV, empieza por la ', link('Introducción al competitivo', GUIDE_CATALOG.pvp.path), '. Aquí nos centraremos en ', term('Singles', 'singles'), ' ', term('OU', 'ou'), ' de PokeMMO. Lo que aprendas sobre cómo evaluar un equipo te servirá en otros formatos, aunque cambien sus reglas y amenazas.'),
  p('introduccion-preparacion', 'La ', link('guía de crianza', GUIDE_CATALOG.breeding.path, 'antes-de-criar'), ' te servirá si decides criar algún integrante: explica cómo planear la naturaleza, los IV y otros rasgos antes del cruce. No hace falta completarla para practicar en el simulador, y no todos los Pokémon se consiguen criando.'),
  p('introduccion-presupuesto', 'Si luego quieres montar el equipo en el juego, separa el presupuesto de combate —conseguir, preparar y equipar a los Pokémon— del que quieras dedicar a su apariencia. Las partículas son opcionales: no mejoran el rendimiento en combate. Define primero el ', term('set', 'set'), ' que necesitas y comprueba su disponibilidad antes de gastar.'),
];

const plan: readonly GuideBlock[] = [
  p('plan-virizion', 'Nuestro ejemplo es el equipo ', link('Bulky Offense – Ground + Water Core', sources.samples), ' de PokeMMO Showdown. Una ', term('win condition', 'win-condition'), ' del equipo es cerrar con Virizion: primero hay que desgastar a quienes lo frenan y, después, encontrarle un turno para usar Danza Espada. Si Virizion no tiene esa oportunidad, el equipo aún puede ganar presionando con sus atacantes o rematando con prioridad.'),
  p('plan-arquetipo', 'Se llama ', term('bulky offense', 'bulky-offense'), ' porque no se limita a atacar sin parar. Tiene un ', term('core', 'core'), ' que puede recibir ciertos golpes y permitir que los atacantes vuelvan a entrar. La pregunta no es «¿quién pega más?», sino «¿qué oportunidad crea cada compañero?».'),
  p('plan-reconstruccion', 'No conocemos el orden en que el autor eligió los seis Pokémon ni sus movimientos. Lo que sigue es una forma de reconstruir ese equipo para aprender el método. No tienes que acertar a la primera: empieza con una idea que puedas poner a prueba.'),
  list('construir-borrador', true, [
    [strong('Fija el formato y el objetivo.'), ' Empieza por Singles OU, no por una lista de seis nombres. Para este borrador, escribe una frase: «Quiero abrir huecos con mis atacantes para que Virizion pueda cerrar con Danza Espada». También puedes partir de un Pokémon que disfrutes, pero pregúntate cómo ayudará a ganar.'],
    [strong('Anota qué le impide cumplirlo.'), ' Virizion necesita un turno para usar Danza Espada. Si el rival aún tiene un ', term('check', 'check'), ' en buen estado o un atacante más rápido que lo fuerza a salir, no es el momento. Mira las ', link('estadísticas de PokeMMO Showdown', sources.stats), ' para elegir rivales que merezca la pena estudiar. Revisa formato, período y número de combates: son datos comunitarios, no cifras oficiales del cliente.'],
    [strong('Dale apoyo antes de llenar los seis huecos.'), ' Prueba a Garchomp para colocar Trampa Rocas y a Rotom-Wash para retirar ', term('hazards', 'hazards'), ' y facilitar entradas. Luego añade a Dragonite y Heatran para presionar por lados distintos. Jirachi ', term('scarf', 'scarf'), ' responde a una pregunta que todavía quedaba abierta: «¿Qué hago si enfrente hay algo más rápido?». No todos los equipos necesitan estos mismos roles.'],
    [strong('Fija los movimientos que definen el plan y deja margen para ajustar.'), ' Danza Espada en Virizion y Trampa Rocas en Garchomp tienen sentido desde el principio: sin esos movimientos, cambiarían sus tareas. Para el resto, parte de un set razonable del ', link('StratDex de PokeMMO Showdown', sources.stratdex), '. Antes de cambiar un movimiento de ', term('coverage', 'coverage'), ', escribe a qué rival quieres golpear y qué opción perderías. Haz lo mismo con el objeto y los EV: afínalos cuando tengas un problema concreto, no para llenar casillas.'],
  ]),
];

const team: readonly GuideBlock[] = [
  p('equipo-import', 'Estos son los seis del equipo publicado. Consulta el ', link('PokéPaste original con los sets completos', sources.paste), ' para ver los cuatro movimientos, habilidades, naturalezas, IV y EV sin tener que copiarlos de esta guía.'),
  list('equipo-roles', false, [
    [strong('Garchomp — Casco Dentado.'), ' Es el ', term('hazard setter', 'hazard-setter'), ': coloca Trampa Rocas para que cambiar tenga un coste. También castiga movimientos de contacto. Cumple una tarea defensiva; no es el Garchomp scarf que enfrentaremos luego.'],
    [strong('Rotom-Wash — Restos.'), ' Es un ', term('pivot', 'pivot'), ': entra ante ciertas amenazas y usa Voltiocambio para colocar a un compañero. También es el ', term('defogger', 'defogger'), ' del equipo, porque retira hazards con Despejar. Su reparto original prioriza la Defensa Especial.'],
    [strong('Dragonite — Cinta Elegida.'), ' Es el ', term('wallbreaker', 'wallbreaker'), ' físico. Además, puede actuar como ', term('revenge killer', 'revenge-killer'), ' si, tras caer un compañero, Velocidad Extrema le permite rematar a un rival más rápido.'],
    [strong('Heatran — Gafas Elegidas.'), ' Es el wallbreaker especial. Obliga al rival a buscar respuestas distintas de las que usa contra Dragonite. Para aprovechar Estallido, interesa que Heatran entre con muchos PS.'],
    [strong('Virizion — Vidasfera.'), ' Es el ', term('setup sweeper', 'setup-sweeper'), ' del equipo. Busca un turno de Danza Espada para ', term('sweepear', 'sweepear'), ' cuando sus checks ya estén debilitados. Si el rival todavía puede frenarlo, no hace falta forzar el intento.'],
    [strong('Jirachi — Pañuelo Elegido.'), ' Aporta ', term('speed control', 'speed-control'), ' con el Pañuelo. También puede actuar como ', term('stallbreaker', 'stallbreaker'), ': si entrega el objeto con Truco a un defensor, limita sus opciones, pero pierde su propia ventaja de Velocidad.'],
  ]),
  p('equipo-secuencia', 'Imagina que el rival cambia para frenar a Dragonite. Si ya hay Trampa Rocas, el ', term('chip damage', 'chip'), ' de la entrada puede dejarlo al alcance de otro ataque. Rotom-Wash o Jirachi pueden ayudarte a volver a colocar al atacante adecuado. De ahí sale la sinergia: cada turno de presión puede dejar una defensa menos preparada para frenar a Virizion después.'),
];

const importing: readonly GuideBlock[] = [
  p('importar-distincion', 'Importa el PokéPaste en un equipo de ', english('[Gen 5] PokeMMO OU'), ' y conserva esa copia sin cambios para tener con qué comparar tu borrador. Si es tu primera vez, sigue ', link('los pasos para importar, editar y validar en PokeMMO Showdown', GUIDE_CATALOG.showdown.path, 'preparar-equipo'), '. El simulador aceptó el equipo original en ese formato el 28 de noviembre de 2026.'),
  { kind: 'tip', tone: 'warning', id: 'importar-limite', title: 'Antes de criar, comprar o entrenar', runs: runs(['Que el simulador acepte el equipo no confirma las restricciones vigentes ni la disponibilidad de esos sets en el cliente de PokeMMO. Comprueba allí la tier, los movimientos, habilidades y objetos antes de invertir recursos.']) },
  heading('borrador-en-showdown', 'Cómo montar tu propio borrador', 4, 'subsection'),
  p('importar-manual', 'Si partes de cero, añade compañeros uno a uno y escribe qué tarea aporta cada uno. Antes de comparar con el equipo publicado, comprueba que los movimientos que sostienen tu plan estén en el borrador.'),
  heading('cobertura-de-tipos', 'Cómo detectar debilidades con la tabla de tipos', 4, 'subsection'),
  p('importar-tabla', 'Abre la ', link('tabla defensiva del Teambuilder', GUIDE_CATALOG.showdown.path, 'tabla-de-tipos'), ' y busca debilidades que se repitan. Lo importante no es eliminar todas las casillas rojas: es saber quién puede responder cuando un rival las aprovecha.'),
  p('importar-tabla-ejemplo', 'Mira la fila Hielo del ejemplo: Garchomp y Dragonite reciben ×4 y Virizion ×2. Heatran resiste Hielo, pero eso no lo convierte en una entrada segura ante ese mismo rival si también puede usar un ataque de Tierra. En la fila Tierra, el Teambuilder marca inmunidad para Rotom-Wash con Levitación y para Dragonite por su tipo Volador. Dos inmunidades son útiles; aún necesitas saber a cuál puedes permitirte cambiar con los PS y el campo de esa partida.'),
  p('importar-tabla-limite', 'Si quieres consultar un Pokémon o una combinación de tipos sin cargar un equipo, abre ', link('la tabla de tipos de PokeMMO Help', sources.typeChart), ' y mira ', english('Defending'), ' o ', english('Attacking'), ' según tu pregunta. Es una referencia de tipos, no de sets. En ambos casos, pasa de la casilla a una situación real: ¿qué rival usa ese ataque y qué otras opciones tiene? La calculadora del siguiente apartado sirve para comprobar cuánto daño harían.'),
];

const calculations: readonly GuideBlock[] = [
  p('calcular-pregunta', 'Supón que tu problema es tener que entrar repetidamente con Rotom-Wash ante un Garchomp scarf del rival. Frente a Terremoto, Levitación le da inmunidad en este escenario. Pero si todavía no sabes qué movimiento va a elegir el rival, también tienes que contemplar Garra Dragón. ¿Serviría cambiar el ', term('spread', 'spread'), ' y pasar parte de los EV de Defensa Especial a Defensa?'),
  p('calcular-derecha', 'En la ', link('calculadora de PokeMMO Showdown', sources.calc), ', elige ', english('PokeMMO Officials'), ', Singles, nivel 50 y sin clima. Coloca a Rotom-Wash a la derecha, sano, a PS completos, sin peligros, pantallas ni aumentos, y no actives el crítico. Usa Levitación, Restos, naturaleza Serena (Calm), 0 IV de Ataque y 31 en las demás estadísticas.'),
  p('calcular-evs', strong('Reparto del equipo:'), ' 252 EV en PS, 252 en Defensa Especial y 4 en Velocidad. ', strong('Reparto de prueba:'), ' 252 en PS, 164 en Defensa, 88 en Defensa Especial y 4 en Velocidad. Deja iguales el objeto, la naturaleza y el estado del campo para medir solo el efecto de ese cambio.'),
  list('calcular-resultado', false, [
    [strong('Garra Dragón de Garchomp: '), 'con el reparto original hace 66–78 PS (42–49,6 %); con el de prueba, 57–67 PS (36,3–42,6 %). Rotom recibe menos daño físico, pero no se convierte en un ', term('counter', 'counter'), ' de cualquier Garchomp.'],
    [strong('Pulso Dragón de Hydreigon: '), 'con el reparto original hace 73–87 PS (46,4–55,4 %); con el de prueba, 84–100 PS (53,5–63,6 %). En el escenario de la calculadora, con Restos entre los golpes, pasa de un 15,6 % de probabilidad de ', term('2HKO', '2hko'), ' a un 2HKO seguro.'],
  ]),
  { kind: 'image', id: 'captura-garra-dragon', winter: { kind: 'vertical-log', placement: 'left', thickness: 1.5 }, src: 'compendio/pvp/teambuilding/calculadora-garra-dragon.webp', width: 955, height: 48, alt: 'La calculadora indica que Garra Dragón de Garchomp hace entre 57 y 67 PS al Rotom-Wash con 164 EV en Defensa.', caption: 'Con el spread de prueba, lee el rango de daño antes de la probabilidad de KO: 57–67 PS (36,3–42,6 %). Captura de la calculadora de PokeMMO Showdown, 28 de noviembre de 2026.', layout: 'wide' },
  { kind: 'disclosure', id: 'calcular-atacantes', title: 'Datos de los atacantes para repetir el cálculo', blocks: [
    p('calcular-garchomp', 'A la izquierda, elige Garchomp (Choice Scarf), 50, Alegre (Jolly), Piel Tosca y Pañuelo Elegido. Pon 31 IV en todas las estadísticas, 252 EV en Ataque, 4 en Defensa Especial y 252 en Velocidad. Selecciona Garra Dragón (Dragon Claw) o Terremoto (Earthquake).'),
    p('calcular-hydreigon', 'Para la segunda comparación, reemplázalo por Hydreigon (Choice Specs), 50, Miedosa (Timid), Levitación y Gafas Elegidas. Pon 31 IV en todas las estadísticas, 252 EV en Ataque Especial, 4 en Defensa Especial y 252 en Velocidad. Selecciona Pulso Dragón (Dragon Pulse). Deja a cero los EV no indicados.'),
  ] },
  p('calcular-decision', 'El reparto de prueba no es «mejor» en general: intercambia aguante especial por físico. Si quieres que Rotom-Wash conserve el trabajo que tiene en este equipo, mantén el original como punto de partida. Si tus partidas apuntan a un problema físico repetido, prueba el ajuste y comprueba quién puede cubrir el hueco especial. El cálculo orienta esa decisión; no reemplaza una partida.'),
];

const practice: readonly GuideBlock[] = [
  p('probar-partidas', 'Prueba primero el equipo tal como está. Después de varias partidas, anota una situación que se repita: qué amenaza viste, qué integrante debía responder, cuántos PS tenía y qué turno habría cambiado el resultado. Una derrota aislada no dice si el equipo necesita otro Pokémon o si necesitabas conservarlo para más tarde.'),
  p('probar-ajuste', 'Cambia una sola cosa a la vez y escribe qué esperas ver. Por ejemplo: «Con más Defensa, Rotom-Wash debería quedar con margen después de Garra Dragón; si ahora no puedo sostener la presión especial, vuelvo al reparto inicial». Usa partidas de práctica o repeticiones para comprobarlo. Si vas a probarlo con otra persona, sigue ', link('cómo retar a un amigo en PokeMMO Showdown', GUIDE_CATALOG.showdown.path, 'retar-a-un-amigo'), '. No se jugaron partidas para este caso: el ajuste es una hipótesis respaldada por cálculos, no un resultado de combate.'),
  p('probar-propio', 'Cuando armes tu propio equipo, repite el recorrido: plantea cómo puedes ganar, justifica los seis puestos, comprueba formato y sets, y usa un cálculo para contestar una pregunta concreta. Si prefieres otro arquetipo, los ', link('equipos de ejemplo de PokeMMO Showdown', sources.samples), ' y el ', link('hilo comunitario de equipos OU', sources.forumTeams), ' ofrecen otros puntos de partida; verifica su fecha y no des por hecho que siguen siendo válidos.'),
];

const body: Record<typeof guide.contents[number]['id'], readonly GuideBlock[]> = {
  introduccion: introduction,
  'equipo-de-ejemplo': [
    subsection('elegir-un-plan', 'Construye el borrador paso a paso', plan),
    heading('los-seis-puestos', 'Qué hace cada Pokémon', 3, 'subsection'),
    ...team,
    subsection('importar-y-validar', 'Monta y revisa el equipo en el Teambuilder', importing),
  ],
  'probar-y-ajustar': [
    subsection('calcular-el-cambio', 'Qué cambia al repartir los EV de otra manera', calculations),
    heading('pruebas-de-combate', 'Qué observar en las partidas', 3, 'subsection'),
    ...practice,
  ],
};

export const TEAMBUILDING_SECTIONS: readonly GuideSection[] = guide.contents.map(({ id, title }) => ({
  id, blocks: [heading(`${id}-titulo`, title, 2, 'section', 'pennant'), ...body[id]],
}));

export const TEAMBUILDING_SOURCES: readonly GuideBlock[] = [
  { kind: 'sources', id: 'teambuilding-fuentes', sources: [
    { title: 'Equipos de ejemplo', href: sources.samples, contribution: 'Plantilla comunitaria y sets originales.' },
    { title: 'PokéPaste del equipo', href: sources.paste, contribution: 'Plantilla comunitaria y sets originales.' },
    { title: 'Guía de construcción de PokeMMO Showdown', href: sources.communityGuide, contribution: 'Ofrece una referencia comunitaria sobre roles y construcción de equipos.' },
    { title: 'StratDex', href: sources.stratdex, contribution: 'Ofrece sets de referencia para estudiar las opciones de cada Pokémon.' },
    { title: 'estadísticas de uso', href: sources.stats, contribution: 'Aporta datos comunitarios de uso para elegir amenazas que estudiar.' },
    { title: 'Sinergia y núcleos', href: sources.smogonCores, site: 'Smogon', contribution: 'Aporta método y ejemplos de razonamiento sobre sinergia y núcleos, no sets vigentes de PokeMMO.' },
    { title: 'Enfoques de construcción en UU', href: sources.smogonApproaches, site: 'Smogon', contribution: 'Aporta ejemplos de enfoques de construcción en UU, no reglas vigentes de PokeMMO.' },
    { title: 'Tabla de tipos de PokeMMO Help', href: sources.typeChart, contribution: 'Consulta de tipos ofensivos y defensivos para un Pokémon o combinación.' },
    { title: 'Teambuilder', href: sources.builder, contribution: 'Se utilizó para importar y revisar el equipo del ejercicio en el simulador.' },
    { title: 'calculadora de daño', href: sources.calc, contribution: 'Se utilizó para comparar los rangos de daño de los escenarios del ejercicio.' },
    { title: 'repositorio de la calculadora', href: sources.calcRepo, contribution: 'Reúne el código público de la calculadora de daño.' },
  ] },
  p('teambuilding-contexto-fuentes', 'Las funciones de cada puesto se explican en esta guía. La guía comunitaria, StratDex y las estadísticas ofrecen referencias sobre roles, sets y amenazas. Los recursos de Smogon aportan método y ejemplos de razonamiento, no reglas ni sets vigentes de PokeMMO. Las herramientas permiten importar, validar en el simulador y hacer los cálculos del ejercicio.'),
  p('teambuilding-fecha', 'Consulta de fuentes, Teambuilder y cálculos en las herramientas comunitarias: ', { text: '28 de noviembre de 2026', marks: [{ kind: 'time', datetime: '2026-11-28' }] }, '.'),
];
