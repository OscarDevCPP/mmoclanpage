import { GUIDE_CATALOG } from './guide-catalog';
import { NAVIDAD_ATTACKERS, NAVIDAD_SUPPORTS, NAVIDAD_SWARM_HUNTER, NAVIDAD_SWARM_MOBILITY } from './navidad-builds';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import { SUICUNE_PARTIES, SUICUNE_TURNS } from './navidad-suicune-data';
import type { FarmingCardBlock, GuideBlock, GuideSection, InlineRun } from './guide-content';

export const NAVIDAD_GLOSSARY = {
  gtl: 'Mercado del juego donde compras y vendes objetos y Pokémon.',
  mo: 'Máquina Oculta; enseña movimientos que ayudan a atravesar ciertas zonas.',
  link: 'Grupo que forman los jugadores para jugar juntos.',
  eo: 'Entrenador Original del Pokémon.',
  'suicune-eo': 'Entrenador original (OT, Original Trainer, en inglés). Para este requisito, tu personaje debe figurar como entrenador original del Pokémon; no basta con que seas su dueño actual.',
} as const;

export const NAVIDAD_ALIASES = {
  'primer-paso': 'primer-paso-titulo',
  bonus: 'bonus-titulo',
  'recomendacion-eo': 'recomendacion-eo-titulo',
} as const;

const text = (text: string): InlineRun => ({ text, marks: [] });
const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const term = (key: keyof typeof NAVIDAD_GLOSSARY, label: string): InlineRun => ({ text: label, marks: [{ kind: 'glossary', term: key }] });
const runs = (...parts: (string | InlineRun)[]): readonly InlineRun[] => parts.map(part => typeof part === 'string' ? text(part) : part);
const p = (id: string, ...parts: (string | InlineRun)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(...parts) });
const step = (id: string, ...parts: (string | InlineRun)[]) => ({ id, runs: runs(...parts) });
const heading = (id: string, title: string): GuideBlock => ({ kind: 'heading', id, level: 3, role: 'subsection', runs: runs(title) });
const section = (topic: typeof GUIDE_CATALOG.navidad.contents[number], ...blocks: GuideBlock[]): GuideSection => ({
  id: topic.id,
  blocks: [{ kind: 'heading', id: `${topic.id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: runs(topic.title) }, ...blocks],
});

const randoms: FarmingCardBlock = {
  kind: 'farming-card', id: 'randoms', title: 'Cajas misteriosas de Navidad · Xmas Randoms', accent: 'carmine', focusOnNavigate: true,
  investment: runs('nula.'),
  requirements: runs('no necesitas preparar un equipo propio; el modo te asigna uno.'),
  reward: runs('1 Xmas Mystery Box por victoria, 2 en Veterano y 3 en Élite (top 100 de la clasificación).'),
  recommendedFor: runs('jugadores con experiencia en PvP y jugadores nuevos que quieran practicar sin gastar en un equipo.'),
  objective: runs('ganar combates clasificatorios de Xmas Randoms.'),
  steps: [
    step('randoms-menu', 'Abre el menú de PvP del cliente de PokeMMO (icono de la Master Ball) y entra en la pantalla de emparejamiento.'),
    step('randoms-cola', 'Elige ', strong('Xmas Randoms'), ' y pulsa ', strong('Clasificatorio'), '. No elijas Randoms normal.'),
    step('randoms-cajas', 'Gana combates para conseguir cajas. Sube de rango para recibir más por victoria.'),
  ],
  downside: runs('no ganas cajas al perder y el precio de venta cambia con la oferta. A 30k por caja, una victoria vale 30k, 60k o 90k brutos según tu rango. Para calcular cuánto haces en una sesión, cuenta también las derrotas y el tiempo en cola.'),
  tip: {
    title: runs('Revisa el ', term('gtl', 'GTL'), ' antes de vender.'),
    runs: runs('Si las cajas rondan los 50k–70k, es un rango de venta interesante; desde 40k puedes vender si prefieres cobrar ahora. Si el precio cae mucho y no necesitas el dinero, guarda las cajas cerradas. Las de 2026 traen cosméticos propios de esta edición y solo se ganan durante este evento. El año siguiente trae sus propias cajas: a medida que se abren las de 2026 quedan menos en circulación. Guarda solo las que no necesites vender a corto plazo.'),
  },
  verdict: runs('es un buen farmeo si ya ganas con cierta regularidad en PvP. Si todavía estás aprendiendo, puedes practicar sin perder dinero, pero recoger regalos es una mejor primera opción si buscas avanzar sin depender de victorias.'),
};

const regalos: FarmingCardBlock = {
  kind: 'farming-card', id: 'regalos', title: 'Regalos de Navidad y regalos de Santa', accent: 'gold', focusOnNavigate: true,
  investment: runs('baja; lleva uno o dos Pokémon con las ', term('mo', 'MO'), ' que uses para moverte por la región.'),
  requirements: runs('acceso a las zonas donde recojas los regalos y a la ciudad donde los entregues.'),
  reward: runs('Regalos de Navidad (Xmas Presents) y Regalos de Santa (Santa’s Presents).'),
  recommendedFor: runs('jugadores que prefieren recorrer el mapa y quieren un farmeo con poca inversión.'),
  objective: runs('recoger regalos perdidos y devolvérselos a Santa.'),
  steps: [
    step('primer-paso', 'Sigue en el chat normal los avisos de otros jugadores y ve al lugar que indiquen. Hay regalos en las cinco regiones, pero la mayoría de los avisos se concentra en Kanto. Para seguirlos sin dejar fuera las rutas de las islas, usa Kanto completo, incluidas las Islas Sevii.'),
    step('regalos-limite', 'Recoge hasta ', strong('dos regalos por personaje en cada ciclo de diez minutos'), '. Cambiar de región no aumenta el límite. Cuidado: algunos regalos son Pokémon disfrazados de objeto.'),
    step('regalos-entrega', 'Entrega los regalos perdidos a Santa ', strong('de cinco en cinco'), '. En Kanto, búscalo en ', strong('Ciudad Carmín'), '.'),
    step('regalos-desbloqueo', 'Cuando hayas entregado ', strong('100 regalos perdidos'), ', desbloqueas los regalos perdidos grandes y un encuentro con Delibird alfa. Entrega ', strong('cinco regalos perdidos grandes'), ' para recibir ', strong('cinco Regalos de Santa'), '. Los 100 regalos también desbloquean la búsqueda de Starmie, una actividad aparte.'),
  ],
  downside: runs('el límite por ciclo te obliga a esperar después de recoger tus dos regalos. Para empezar a recoger regalos perdidos grandes, primero tienes que devolver cien regalos.'),
  tip: {
    title: 'Alterna actividades entre ciclos.',
    runs: runs('Cuando llegues al límite del ciclo, aprovecha la espera para capturar un enjambre o ',
      { text: 'buscar shinies', marks: [{ kind: 'link', href: GUIDE_CATALOG.navidad.path, fragment: 'shiny' }] },
      ' en vez de cambiar de región.'),
  },
  verdict: runs('es la opción más sencilla si tienes movilidad en Kanto y prefieres no invertir en capturas ni depender de ganar en PvP.'),
};

const swarms: FarmingCardBlock = {
  kind: 'farming-card', id: 'swarms', title: 'Enjambres navideños · Holiday Swarms', accent: 'pine', focusOnNavigate: true,
  investment: runs('media; prepara una reserva de Veloz Balls y Poké Balls de respaldo.'),
  requirements: runs('procura tener las cinco regiones completadas para seguir los avisos de enjambres. Si aún no las has completado, empieza por las zonas a las que ya puedes llegar. Lleva un Pokémon cazador y uno o dos Pokémon con MO para desplazarte, o usa ocarinas para cubrir esas MO.'),
  reward: runs('Mysterious Balls y recompensas de temporada por las entregas.'),
  recommendedFor: runs('jugadores que quieren capturar rápido y alternar con regalos u otra actividad del evento.'),
  objective: runs('capturar Pokémon de los enjambres navideños y entregarlos a un Elfbot.'),
  steps: [
    step('swarms-encuentro', 'Ve al lugar del enjambre y entra en combate con el Pokémon que quieras capturar.'),
    step('swarms-captura', 'Lanza una ', strong('Veloz Ball en el primer turno'), '. En la mayoría de los encuentros basta para capturar al Pokémon. Para los que no caigan así, usa tu cazador para bajarles los PS y lleva Ultra Balls u otras Poké Balls de respaldo.'),
    step('swarms-entrega', 'Lleva los Pokémon al Elfbot de ', strong('Ciudad Carmín'), ' (Kanto), ', strong('Ciudad Olivo'), ' (Johto), ', strong('Ciudad Portual'), ' (Hoenn), ', strong('Ciudad Corazón'), ' (Sinnoh) o ', strong('Ciudad Porcelana'), ' (Teselia). Los Pokémon que aparecen con un disfraz navideño no se pueden entregar.'),
  ],
  downside: runs('gastas Poké Balls durante todo el farmeo. Los encuentros que no se resuelven en el primer turno toman más tiempo y consumen más recursos.'),
  tip: {
    title: 'Lleva Veloz Balls para varias tandas.',
    runs: runs('Si alternas enjambres con regalos o con la búsqueda de shinies, repón tus Veloz Balls antes de salir. Reserva las Poké Balls de respaldo y los movimientos del cazador para los Pokémon que no caigan rápido.'),
  },
  verdict: runs('conviene si ya tienes Poké Balls y quieres aprovechar el tiempo entre ciclos de regalos. Si vas justo de dinero, empieza con los regalos.'),
};

const suicuneHeading = (id: string, title: string): GuideBlock => ({ kind: 'heading', id, level: 4, role: 'subsection', runs: runs(title) });
const SUICUNE: GuideBlock = { kind: 'subsection', id: 'raid-suicune', blocks: [
  { kind: 'heading', id: 'suicune', level: 3, role: 'subsection', runs: runs('Raid de Suicune Alfa ★★★★★'), focusOnNavigate: true },
  p('suicune-ubicacion', strong('Ubicación:'), ' Ruta 37, Johto, al sur de Ciudad Iris.'),
  suicuneHeading('suicune-requisitos', 'Requisitos'),
  { kind: 'list', id: 'suicune-entrada', ordered: false, items: [
    step('suicune-link', 'Un Link de cuatro personas.'),
    step('suicune-eo', 'Al menos cuatro Pokémon con tu ', term('suicune-eo', 'EO'), ' por persona.'),
  ] },
  { kind: 'heading', id: 'suicune-fases', level: 4, role: 'subsection', runs: runs('Fases'), focusOnNavigate: true },
  { kind: 'table', id: 'suicune-tabla-fases', labelledBy: 'suicune-fases', columns: ['PS de Suicune', 'Qué hace Suicune'], rows: [
    { label: '100 % · Inicio', ...step('viento-afin', 'Usa ', strong('Viento Afín'), '.') },
    { label: 'Alrededor del 80 %', ...step('lluvia', 'Empieza a llover y los ataques de Agua ganan potencia.') },
    { label: 'Entre el 75 % y el 70 %', ...step('aura', 'Activa un ', strong('aura protectora'), '. Si dos ataques consecutivos son del mismo tipo, bloquea el segundo aunque lo lance otro jugador.') },
    { label: 'Alrededor del 50 %', ...step('paz-mental', 'Usa ', strong('Paz Mental'), ': sube su Ataque Especial y su Defensa Especial.') },
    { label: 'Cerca del 30 %', ...step('aceleracion', 'Se desespera y acelera sus acciones. No está confirmado que sea otro Viento Afín.') },
  ] },
  p('suicune-aviso-fases', 'Los porcentajes son aproximados. Guíate por los avisos del combate.'),
  { kind: 'disclosure', id: 'suicune-estrategia', title: 'Estrategia china de Dream chaser: Lluevehojas y Trueno', blocks: [
    { kind: 'list', id: 'suicune-plan', ordered: false, items: [
      step('suicune-apertura', strong('Apertura:'), ' busquen a Golduck a la izquierda y eviten a Kingdra a la derecha. La partida de referencia se ganó con Vaporeon a la derecha. En el primer turno, Murkrow contrarresta el Viento Afín de Suicune y la apertura cuenta con dos activaciones del Casco Dentado de Ninetales.'),
      step('suicune-dano', strong('Daño:'), ' usen Fogonazo para intentar bajar la Defensa Especial y aprovechen la lluvia para acertar Trueno. Desde el ', strong('75 %'), ', alternen los tipos en el orden real de los golpes: ', strong('Eléctrico → Planta → Eléctrico'), '.'),
      step('suicune-preparacion', strong('Preparación:'), ' al nivel 100, el Shaymin del P4 debe quedar en ', strong('288 de Velocidad'), ' para actuar después del Jynx del P1 (', strong('289'), '). No añadan EVs de aguante al Sableye ni al Zapdos del P2: el guion cuenta con sus relevos. El Zapdos del P3 lleva ', strong('80 EVs en Velocidad'), '.'),
      step('suicune-ajustes', strong('Ajustes:'), ' P1–P4 son puestos, no el orden de acción. Si un crítico, una congelación o una parálisis cambia quién sigue en campo, ajusten el turno.'),
    ] },
    suicuneHeading('suicune-equipos', 'Equipo'),
    ...SUICUNE_PARTIES.map((builds, index): GuideBlock => ({
      kind: 'disclosure', id: `suicune-p${index + 1}`, title: `P${index + 1} — Abre con ${builds[0].name}`, blocks: [
        ...(index === 0 ? [p('suicune-respaldo-p1', 'Lleva también un sexto Pokémon que pueda pegarle supereficaz a Suicune y supere ', strong('254 de Velocidad'), ' para ayudar en el remate.')] : []),
        { kind: 'builds', id: `suicune-fichas-p${index + 1}`, builds, stackWhenNarrow: true },
      ],
    })),
    suicuneHeading('suicune-turnos', 'Turno por turno'),
    { kind: 'raid-turns', id: 'suicune-secuencia', turns: SUICUNE_TURNS },
  ] },
] };

const [intro, play, raids, shiny] = GUIDE_CATALOG.navidad.contents;
export const NAVIDAD_SECTIONS: readonly GuideSection[] = [
  { ...section(intro,
    p('marco', 'Puedes ganar cajas en Xmas Randoms, devolver regalos a Santa o entregar Pokémon de los enjambres a los Elfbots. No tienes que completar raids ni buscar shinies para conseguir esas recompensas.'),
    p('vigencia', 'El evento termina el ', strong('8 de enero de 2027'), ', cuando se agote el temporizador del Holiday Charm. Después tienes ', strong('tres días extra para entregar los regalos perdidos y los Pokémon de enjambres que ya hayas conseguido'), '.'),
  ), focusOnNavigate: true },
  { ...section(play, randoms, regalos, swarms,
    { kind: 'heading', id: 'equipo-enjambres', level: 4, role: 'subsection', runs: runs('Equipo de ejemplo para enjambres') },
    p('enjambres-cazador', 'Smeargle es un ejemplo de cazador. ', strong('Experto'), ' potencia Falsotortazo. Usa Anegar antes de Falsotortazo contra un Fantasma, o antes de Espora contra un Planta.'),
    { kind: 'builds', id: 'enjambres-ficha-cazador', builds: [NAVIDAD_SWARM_HUNTER], hideUnspecified: true, stackWhenNarrow: true },
    p('enjambres-movilidad', 'Dragonite puede llevar cuatro MO útiles a la vez. Para usarlo solo para desplazarte, no necesitas entrenarlo: te sirve cualquier Dragonite que conozca esos movimientos. Si necesitas más MO, repártelas con un segundo Dragonite o cúbrelas con ocarinas.'),
    { kind: 'builds', id: 'enjambres-ficha-movilidad', builds: [NAVIDAD_SWARM_MOBILITY], hideUnspecified: true, stackWhenNarrow: true },
  ), focusOnNavigate: true },
  section(raids,
    { kind: 'list', id: 'raids-resumen', ordered: false, items: [
      step('raids-dificultad', strong('Dificultad:'), ' media a alta, según el jefe.'),
      step('raids-inversion', strong('Inversión:'), ' alta si tienes que entrenar o equipar un grupo de Pokémon desde cero; baja si ya conservas Pokémon de otras raids que encajen en el combate.'),
      step('raids-recompensa', strong('Recompensa:'), ' un Pokémon alfa y una Wish Tag al vencer al jefe. Reúne las ', strong('12 Wish Tags'), ' y usa la ', strong('Wishing Star'), ' para acceder a Birth Island y enfrentarte a Jirachi.'),
    ] },
    { kind: 'subsection', id: 'recomendacion-eo', blocks: [
      heading('reglas-entrada', 'Reglas de entrada'),
      p('entrada', 'Reúne un ', term('link', 'Link'), ' de cuatro jugadores. Antes de organizar el equipo, revisa en la entrada el nivel exigido, cuántos Pokémon debes llevar y cuántos deben tener tu ', term('eo', 'EO'), '. Respeta las restricciones de especies y objetos que indique esa raid. Después, reparte entre el grupo los ataques y los movimientos de apoyo que respondan a lo que hace el jefe.'),
    ] },
    heading('fichas-raids', 'Pokémon de referencia para raids'),
    p('fichas-intro', 'Las fichas de atacantes y apoyos son opciones de preparación, no equipos obligatorios ni estrategias confirmadas para todos los jefes de 2026. Elige según las mecánicas del jefe y el papel que te toque en el grupo.'),
    { kind: 'disclosure', id: 'crianza', title: 'Atacantes', blocks: [
      p('atacantes-intro', 'Como punto de partida, las fichas de atacantes recomiendan ', strong('31 IV y 252 EV en Velocidad y en la estadística ofensiva indicada'), '. La naturaleza, la habilidad y los movimientos son sugerencias.'),
      { kind: 'builds', id: 'ejemplos', builds: NAVIDAD_ATTACKERS, stackWhenNarrow: true },
    ] },
    { kind: 'disclosure', id: 'apoyos', title: 'Apoyos', blocks: [
      p('apoyos-intro', 'Whimsicott, Sableye y Murkrow no tienen naturaleza, IV ni EV fijos en estas fichas. Si necesitas que aguanten, puedes buscar más de 25 IV en PS, Defensa y Defensa Especial e invertir 252 EV en Defensa, siempre que tu estrategia no pida otros valores. Los movimientos son opciones.'),
      { kind: 'builds', id: 'fichas-apoyos', builds: NAVIDAD_SUPPORTS, stackWhenNarrow: true },
    ] },
    { kind: 'heading', id: 'jefes', level: 3, role: 'subsection', runs: runs('Jefes disponibles'), focusOnNavigate: true },
    { kind: 'regional-raids', id: 'selector-jefes', intro: 'Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.', raids: NAVIDAD_RAIDS },
    SUICUNE,
  ),
  { ...section(shiny,
    p('shiny-intro', 'Si coleccionas shinies o quieres buscar tu favorito, aprovecha la temporada para hacerlo. Es una actividad recreativa, no uno de los farmeos recomendados.'),
    { kind: 'subsection', id: 'bonus', blocks: [
      p('bonus-salvaje', strong('Holiday Magic aumenta un 15 % la probabilidad base de encontrar un shiny salvaje.'), ' No necesitas comprar nada para recibir este bono.'),
      { kind: 'tip', id: 'bonus-exclusiones', tone: 'info', title: 'El bono salvaje no se aplica a huevos.', runs: runs('Tampoco a Pokémon comprados en tiendas del juego, revividos de fósiles ni a Shedinja obtenido por evolución.') },
    ] },
    heading('hordas', 'Cómo buscar por hordas'),
    { kind: 'list', id: 'hordas-pasos', ordered: true, items: [
      step('hordas-preparacion', 'Elige un Pokémon que aparezca en hordas y ve a una zona donde salga. Lleva un Pokémon con ', strong('Dulce Aroma'), ' y Poké Balls para capturar al shiny.'),
      step('hordas-encuentros', 'Usa Dulce Aroma fuera de combate. Prioriza las hordas de cinco: ves más Pokémon en cada encuentro, sin cambiar la probabilidad individual.'),
      step('hordas-pp', 'Busca cerca de un Centro Pokémon si quieres recuperar los PP de Dulce Aroma sin gastar en bayas.'),
    ] },
    heading('amuleto-donador', 'Amuleto Variocolor y Estado de Donador'),
    p('shiny-opcionales', 'Si quieres mejorar tus probabilidades, en la Tienda de Regalos puedes comprar un ', strong('Amuleto Variocolor (Shiny Charm, +10 %)'), ' y un ticket de ', strong('Estado de Donador (Donator Status, +10 %)'), '. Ambos bonos se acumulan entre sí y con Holiday Magic en los encuentros salvajes. El amuleto dura una hora: actívalo cuando ya estés en la zona de búsqueda.'),
    { kind: 'tip', id: 'bonus-bolas', tone: 'info', title: 'Bono de las Mysterious Balls.', runs: runs('Si vas a abrir las Xmas Mysterious Balls de 2026 para buscar shinies, hazlo antes de que termine el evento: hasta ese momento tienen un ', strong('15 % adicional sobre su propia tasa base'), '.') },
  ), focusOnNavigate: true },
];

export const NAVIDAD_FOOTER: readonly GuideBlock[] = [
  { kind: 'sources', id: 'fuentes-lista', sources: [
    { title: 'Foro de PokeMMO', format: 'annotated', resources: [
      { title: 'Changelog: Xmas 2026, parte 1', href: 'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/', author: 'Kyu', contribution: 'vigencia, actividades, recompensas y bonus' },
      { title: '[Xmas 2026] The Ultimate Christmas Event Guide', href: 'https://forums.pokemmo.com/index.php?/topic/202257-xmas-2026-the-ultimate-christmas-event-guide/', author: 'CALLMESENSEIX', contribution: 'entregas, desbloqueos y ubicaciones, incluidas las de Vanilluxe, Togekiss, Gardevoir y Salamence; dificultad, ubicación y recompensa de Suicune' },
      { title: 'Corrección de la IA de raids', href: 'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/#comment-2255795', author: 'Desu', contribution: 'corrección de las decisiones de los jefes' },
      { title: 'The Complete Lost Present Hunt Guide', href: 'https://forums.pokemmo.com/index.php?/topic/185673-the-complete-lost-present-hunt-guide/', author: 'Xanarchy', contribution: 'punto de entrega en Kanto' },
      { title: 'Christmas Raid Strategy Guide', href: 'https://forums.pokemmo.com/index.php?/topic/202337-christmas-raid-strategy-guide/', author: 'karlozOB', contribution: 'propuestas comunitarias de combate' },
      { title: 'PokeMMO Shiny Hunting Guide (2026)', href: 'https://forums.pokemmo.com/index.php?/topic/120706-pokemmo-shiny-hunting-guide-2026-encnespt-released-in-2020/', author: 'Sethsen', contribution: 'búsqueda por hordas con Dulce Aroma' },
      { title: 'Swift Swimming Through the Competition', href: 'https://forums.pokemmo.com/index.php?/topic/191883-uu-swift-swimming-through-the-competition-friday-26th-september/', contribution: 'icono de PvP y acceso a Matchmaking Signup en el cliente' },
      { title: 'Guía general de alfas', href: 'https://forums.pokemmo.com/index.php?/topic/188257-es-%E2%98%85guia-general-de-alfas%E2%98%85-en-proceso-sujeta-a-cambios/', contribution: 'uso de Anegar y Espora y nombre de la habilidad Experto en español' },
      { title: 'Pouf’s Smeargles Services', href: 'https://forums.pokemmo.com/index.php?/topic/111185-poufs-smeargles-services/', contribution: 'movimientos de Smeargle para capturar' },
      { title: '[Xmas 2025] Articuno Raid Guide', href: 'https://forums.pokemmo.com/index.php?/topic/194980-xmas-2025-articuno-raid-guide/', author: 'CALLMESENSEIX', contribution: 'ejemplo histórico de Darmanitan' },
    ] },
    { title: 'Soporte de PokeMMO', format: 'annotated', contribution: 'compatibilidad del Amuleto Variocolor y el Estado de Donador', resources: [
      { title: 'Shiny Rate', href: 'https://support.pokemmo.com/knowledgebase/article/shiny-rate' },
    ] },
    { title: 'PikaMMO', format: 'annotated', resources: [
      { title: 'Shiny Charm (+10 %)', href: 'https://www.pikammo.fr/Pokemmo/en/items/shiny-charm-10' },
      { title: 'Donator Status Ticket', href: 'https://www.pikammo.fr/Pokemmo/en/items/donator-status-ticket---7-days', joinWith: 'y', contribution: 'bonos individuales, duración del amuleto y compra en la Tienda de Regalos' },
      { title: 'Dragonite', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/dragonite', contribution: 'compatibilidad con las cuatro MO del ejemplo' },
      { title: 'Dive Ocarina', href: 'https://www.pikammo.fr/Pokemmo/en/items/dive-ocarina', contribution: 'ejemplo de ocarina para usar una MO fuera de combate sin enseñársela a un Pokémon' },
    ] },
    { title: 'MMOBreeder', format: 'annotated', resources: [
      { title: 'Smeargle', href: 'https://mmobreeder.com/pokemon/smeargle', contribution: 'habilidad Experto' },
      { title: 'Pokédex de PokeMMO', href: 'https://mmobreeder.com/pokedex', contribution: 'movimientos y habilidades para consultar las fichas de referencia' },
    ] },
    { title: 'Google Docs', format: 'annotated', resources: [
      { title: '2024 XMas Raid Info', href: 'https://docs.google.com/document/d/e/2PACX-1vRCh5UmtV90xoUisssxcNVyNkE_OfKE-MJHhYYVQRb_bAA8AeyXV0mcTBws4i6Rb4S7wyiBBT5yXZcy/pub', author: 'caav', contribution: 'ejemplos de Pokémon en raids de 2024, no configuraciones confirmadas para 2026' },
      { title: 'Jirachi modo fácil', href: 'https://docs.google.com/document/d/1F5kWdIco9wauatZ11p61hWabvbPYAwxnhrcpyYicP0Y/edit', author: 'iPhobos', contribution: 'referencia de Velocidad y entrenamiento de Volcarona' },
    ] },
    { title: 'YouTube', format: 'annotated', resources: [
      { title: 'Glaceon, incursión 1/12', href: 'https://www.youtube.com/watch?v=3YH3pFkk0mY', author: 'PaludaGameplays' },
      { title: 'Raichu, incursión 2/12', href: 'https://www.youtube.com/watch?v=H4XRNAbXJ5Q', author: 'PaludaGameplays', joinWith: 'y', contribution: 'combates de la edición 2026, publicados el 25 de diciembre' },
      { title: 'PokeMMO Christmas Event 2026: Vanilluxe Raid Guide', href: 'https://youtu.be/OAUbG3citwA?t=285', author: 'wsir', contribution: 'aparición, regeneración y ruptura de la burbuja protectora de Vanilluxe' },
      { title: 'PokeMMO Christmas Event 2026: Togekiss Raid Guide', href: 'https://youtu.be/DYnwdSRacKM?t=48', author: 'wsir', contribution: 'fases por PS, Baya Arabol y uso de Anticura' },
      { title: 'Combate contra Togekiss', href: 'https://youtu.be/0LcfkA2c0Mg?t=40', author: 'PaludaGameplays', contribution: 'arcoíris, Paz Mental y Viento Afín en la raid de 2026' },
      { title: 'PokeMMO Christmas Event 2026: Gardevoir Raid Guide', href: 'https://youtu.be/WIc9AvsOauk?t=63', author: 'wsir', contribution: 'alternancia de la efectividad y fases por PS' },
      { title: 'Gardevoir, incursión 11/12', href: 'https://youtu.be/RgYKOX2a-4g?t=215', author: 'PaludaGameplays', contribution: 'Zona Extraña y Espacio Raro en combate' },
      { title: 'PokeMMO Christmas Event 2026: Salamence Raid Guide', href: 'https://youtu.be/JEpoEOW1bZM?t=61', author: 'wsir', contribution: 'Rugido, fases por PS y apoyos' },
      { title: 'Salamence, incursión 12/12', href: 'https://youtu.be/0Fu6RWHLUzM?t=50', author: 'PaludaGameplays', contribution: 'Rugido y Deseo en el combate de 2026' },
      { title: 'Jirachi 4★ en seis turnos', href: 'https://www.youtube.com/watch?v=QUI7P2Gcp9Y', author: 'iPhobos', contribution: 'mecánicas y referencia de los relevos después del segundo turno' },
      { title: 'PokeMMO Christmas Event 2026: Jirachi 4 Star Raid Guide', href: 'https://youtu.be/fUGNjla7VjU?t=5', author: 'wsir', contribution: 'límite de nivel y requisito de EO' },
      { title: 'PokeMMO Christmas Event 2026: Jirachi 5 Star Raid Guide', href: 'https://youtu.be/e9xBIftGLiY', author: 'wsir', contribution: 'requisitos, reinicios y combate de nivel 100' },
    ] },
    { title: 'Notion', format: 'annotated', resources: [
      { title: 'Jirachi 5★', href: 'https://app.notion.com/p/Jirachi-5-448f878d8d46801cb54bc2b66a2cfc48', author: 'wsir', contribution: 'fases, equipos por puesto y secuencia de siete turnos' },
    ] },
    { title: 'Bilibili', format: 'annotated', resources: [
      { title: 'Tabla actualizada de Dream chaser', href: 'https://i0.hdslb.com/bfs/new_dyn/9ce6dfdb08b016c5c03e3899d704e35f263205397.jpg', author: 'DiTiao', contribution: 'fichas y secuencia' },
      { title: 'Grabación de la victoria', href: 'https://www.bilibili.com/video/BV1fd2Bz3Eg2/?t=1061', contribution: 'fases y ajustes durante el combate' },
    ] },
  ] },
  p('fuentes-consulta', 'Consultadas el 25 de diciembre de 2026; las referencias de Suicune se consultaron el 29 y el 30 de diciembre de 2026; las de Vanilluxe, Togekiss y Gardevoir, el 31 de diciembre de 2026; las de Salamence y Jirachi 4★, el 1 de enero de 2027; y las de Jirachi 5★, el 2 de enero de 2027.'),
];
