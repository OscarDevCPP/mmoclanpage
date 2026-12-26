import { GUIDE_CATALOG } from './guide-catalog';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import type { FarmingCardBlock, GuideBlock, GuideSection, InlineRun } from './guide-content';

export const NAVIDAD_GLOSSARY = {
  gtl: 'Mercado del juego donde compras y vendes objetos y Pokémon.',
  mo: 'Máquina Oculta; enseña movimientos que ayudan a atravesar ciertas zonas.',
  link: 'Grupo que forman los jugadores para jugar juntos.',
  eo: 'Entrenador Original del Pokémon.',
} as const;

export const NAVIDAD_ALIASES = {
  'primer-paso': 'primer-paso-titulo',
  bonus: 'bonus-titulo',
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
  kind: 'farming-card', id: 'randoms', title: 'Cajas misteriosas de Navidad · Xmas Randoms',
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
  tip: runs('revisa el ', term('gtl', 'GTL'), ' antes de vender. Si las cajas rondan los 50k–70k, es un rango de venta interesante; desde 40k puedes vender si prefieres cobrar ahora. Si el precio cae mucho y no necesitas el dinero, guarda las cajas cerradas. Las de 2026 traen cosméticos propios de esta edición y solo se ganan durante este evento. El año siguiente trae sus propias cajas: a medida que se abren las de 2026 quedan menos en circulación. Guarda solo las que no necesites vender a corto plazo.'),
  verdict: runs('es un buen farmeo si ya ganas con cierta regularidad en PvP. Si todavía estás aprendiendo, puedes practicar sin perder dinero, pero recoger regalos es una mejor primera opción si buscas avanzar sin depender de victorias.'),
};

const regalos: FarmingCardBlock = {
  kind: 'farming-card', id: 'regalos', title: 'Regalos de Navidad y regalos de Santa',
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
  tip: runs('cuando llegues al límite del ciclo, aprovecha la espera para capturar un enjambre o ',
    { text: 'buscar shinies', marks: [{ kind: 'link', href: GUIDE_CATALOG.navidad.path, fragment: 'shiny' }] },
    ' en vez de cambiar de región.'),
  verdict: runs('es la opción más sencilla si tienes movilidad en Kanto y prefieres no invertir en capturas ni depender de ganar en PvP.'),
};

const swarms: FarmingCardBlock = {
  kind: 'farming-card', id: 'swarms', title: 'Enjambres navideños · Holiday Swarms',
  investment: runs('media; prepara una reserva de Veloz Balls, otras Poké Balls, un Pokémon cazador y uno o dos Pokémon con MO para desplazarte.'),
  requirements: runs('acceso a la zona del enjambre y a una ciudad con un Elfbot.'),
  reward: runs('Mysterious Balls y recompensas de temporada por las entregas.'),
  recommendedFor: runs('jugadores que quieren capturar rápido y alternar con regalos u otra actividad del evento.'),
  objective: runs('capturar Pokémon de los enjambres navideños y entregarlos a un Elfbot.'),
  steps: [
    step('swarms-encuentro', 'Ve al lugar del enjambre y entra en combate con el Pokémon que quieras capturar.'),
    step('swarms-captura', 'Lanza una ', strong('Veloz Ball en el primer turno'), '. En la mayoría de los encuentros basta para capturar al Pokémon. Para los que no caigan así, usa tu cazador para bajarles los PS y lleva Ultra Balls u otras Poké Balls de respaldo.'),
    step('swarms-entrega', 'Lleva los Pokémon al Elfbot de ', strong('Ciudad Carmín'), ' (Kanto), ', strong('Ciudad Olivo'), ' (Johto), ', strong('Ciudad Portual'), ' (Hoenn), ', strong('Ciudad Corazón'), ' (Sinnoh) o ', strong('Ciudad Porcelana'), ' (Teselia). Los Pokémon que aparecen con un disfraz navideño no se pueden entregar.'),
  ],
  downside: runs('gastas Poké Balls durante todo el farmeo. Los encuentros que no se resuelven en el primer turno toman más tiempo y consumen más recursos.'),
  tip: runs('si vas a alternar enjambres con regalos o con la búsqueda de shinies, lleva suficientes Veloz Balls para varias tandas. Reserva la preparación con tu cazador para los Pokémon que no caigan rápido.'),
  verdict: runs('conviene si ya tienes Poké Balls y quieres aprovechar el tiempo entre ciclos de regalos. Si vas justo de dinero, empieza con los regalos.'),
};

const [intro, play, raids, shiny] = GUIDE_CATALOG.navidad.contents;
export const NAVIDAD_SECTIONS: readonly GuideSection[] = [
  section(intro,
    p('marco', 'Puedes ganar cajas en Xmas Randoms, devolver regalos a Santa o entregar Pokémon de los enjambres a los Elfbots. No tienes que completar raids ni buscar shinies para conseguir esas recompensas.'),
    p('vigencia', 'El evento termina el ', strong('8 de enero de 2027'), ', cuando se agote el temporizador del Holiday Charm. Después tienes ', strong('tres días extra para entregar los regalos perdidos y los Pokémon de enjambres que ya hayas conseguido'), '.'),
  ),
  section(play, randoms, regalos, swarms),
  section(raids,
    { kind: 'list', id: 'raids-resumen', ordered: false, items: [
      step('raids-dificultad', strong('Dificultad:'), ' media a alta, según el jefe.'),
      step('raids-inversion', strong('Inversión:'), ' alta si tienes que entrenar o equipar un grupo de Pokémon desde cero; baja si ya conservas Pokémon de otras raids que encajen en el combate.'),
      step('raids-recompensa', strong('Recompensa:'), ' un Pokémon alfa y una Wish Tag al vencer al jefe. Reúne las ', strong('12 Wish Tags'), ' y usa la ', strong('Wishing Star'), ' para acceder a Birth Island y enfrentarte a Jirachi.'),
    ] },
    heading('reglas-entrada', 'Reglas de entrada'),
    p('entrada', 'Reúne un ', term('link', 'Link'), ' de cuatro jugadores. Antes de organizar el equipo, revisa en la entrada el nivel exigido, cuántos Pokémon debes llevar y cuántos deben tener tu ', term('eo', 'EO'), '. Respeta las restricciones de especies y objetos que indique esa raid. Después, reparte entre el grupo los ataques y los movimientos de apoyo que respondan a lo que hace el jefe.'),
    { kind: 'tip', id: 'recomendacion-eo', title: 'Revisa tu equipo antes de criar.', runs: runs('Empieza con los Pokémon que ya tienes. Si la entrada exige tu EO, conserva los que necesitas para cumplir la regla aunque cambies de atacante o de apoyo.') },
    heading('jefes', 'Jefes disponibles'),
    { kind: 'regional-raids', id: 'selector-jefes', intro: 'Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.', raids: NAVIDAD_RAIDS },
  ),
  { ...section(shiny,
    { kind: 'subsection', id: 'bonus', blocks: [
      p('bonus-salvaje', strong('Holiday Magic aumenta un 15 % la probabilidad base de encontrar un shiny salvaje.'), ' No necesitas comprar nada para recibir este bonus.'),
      p('bonus-exclusiones', strong('El bonus de encuentros salvajes no se aplica a huevos.'), ' Tampoco a Pokémon comprados en tiendas del juego, revividos de fósiles ni a Shedinja obtenido por evolución.'),
    ] },
    heading('hordas', 'Cómo buscar por hordas'),
    { kind: 'list', id: 'hordas-pasos', ordered: true, items: [
      step('hordas-preparacion', 'Elige un Pokémon que aparezca en hordas y ve a una zona donde salga. Lleva un Pokémon con ', strong('Dulce Aroma'), ' y Poké Balls para capturar al shiny.'),
      step('hordas-encuentros', 'Usa Dulce Aroma fuera de combate. Prioriza las hordas de cinco: ves más Pokémon en cada encuentro, sin cambiar la probabilidad individual.'),
      step('hordas-pp', 'Busca cerca de un Centro Pokémon si quieres recuperar los PP de Dulce Aroma sin gastar en bayas.'),
    ] },
    heading('amuleto-donador', 'Amuleto Variocolor y Estado de Donador'),
    p('shiny-opcionales', 'Si quieres mejorar tus probabilidades, en la Tienda de Regalos puedes comprar un ', strong('Amuleto Variocolor (Shiny Charm, +10 %)'), ' y un ticket de ', strong('Estado de Donador (Donator Status, +10 %)'), '. Ambos bonus se acumulan entre sí y con Holiday Magic en los encuentros salvajes. El amuleto dura una hora: actívalo cuando ya estés en la zona de búsqueda.'),
    { kind: 'tip', id: 'bonus-bolas', tone: 'info', title: 'Bonus de las Mysterious Balls.', runs: runs('Si vas a abrir las Xmas Mysterious Balls de 2026 para buscar shinies, hazlo antes de que termine el evento: hasta ese momento tienen un ', strong('15 % adicional sobre su propia tasa base'), '.') },
  ), focusOnNavigate: true },
];

export const NAVIDAD_FOOTER: readonly GuideBlock[] = [
  { kind: 'sources', id: 'fuentes-lista', sources: [
    { title: 'Foro de PokeMMO', format: 'annotated', resources: [
      { title: 'Changelog: Xmas 2026, parte 1', href: 'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/', author: 'Kyu', contribution: 'vigencia, actividades, recompensas y bonus' },
      { title: '[Xmas 2026] The Ultimate Christmas Event Guide', href: 'https://forums.pokemmo.com/index.php?/topic/202257-xmas-2026-the-ultimate-christmas-event-guide/', author: 'CALLMESENSEIX', contribution: 'entregas, desbloqueos y ubicaciones' },
      { title: 'The Complete Lost Present Hunt Guide', href: 'https://forums.pokemmo.com/index.php?/topic/185673-the-complete-lost-present-hunt-guide/', author: 'Xanarchy', contribution: 'punto de entrega en Kanto' },
      { title: 'Christmas Raid Strategy Guide', href: 'https://forums.pokemmo.com/index.php?/topic/202337-christmas-raid-strategy-guide/', author: 'karlozOB', contribution: 'propuestas comunitarias de combate' },
      { title: 'PokeMMO Shiny Hunting Guide (2026)', href: 'https://forums.pokemmo.com/index.php?/topic/120706-pokemmo-shiny-hunting-guide-2026-encnespt-released-in-2020/', author: 'Sethsen', contribution: 'búsqueda por hordas con Dulce Aroma' },
      { title: 'Swift Swimming Through the Competition', href: 'https://forums.pokemmo.com/index.php?/topic/191883-uu-swift-swimming-through-the-competition-friday-26th-september/', contribution: 'icono de PvP y acceso a Matchmaking Signup en el cliente' },
    ] },
    { title: 'Soporte de PokeMMO', format: 'annotated', contribution: 'compatibilidad del Amuleto Variocolor y el Estado de Donador', resources: [
      { title: 'Shiny Rate', href: 'https://support.pokemmo.com/knowledgebase/article/shiny-rate' },
    ] },
    { title: 'PikaMMO', format: 'annotated', contribution: 'bonus individuales, duración del amuleto y compra en la Tienda de Regalos', resources: [
      { title: 'Shiny Charm (+10 %)', href: 'https://www.pikammo.fr/Pokemmo/en/items/shiny-charm-10' },
      { title: 'Donator Status Ticket', href: 'https://www.pikammo.fr/Pokemmo/en/items/donator-status-ticket---7-days', joinWith: 'y' },
    ] },
    { title: 'PaludaGameplays · YouTube', format: 'annotated', contribution: 'combates de la edición 2026, publicados el 25 de diciembre', resources: [
      { title: 'Glaceon, incursión 1/12', href: 'https://www.youtube.com/watch?v=3YH3pFkk0mY' },
      { title: 'Raichu, incursión 2/12', href: 'https://www.youtube.com/watch?v=H4XRNAbXJ5Q', joinWith: 'y' },
    ] },
  ] },
  p('fuentes-consulta', 'Consultadas el 25 de diciembre de 2026.'),
];
