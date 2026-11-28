import { GUIDE_CATALOG } from './guide-catalog';
import type { FARMING_BASICS_GLOSSARY } from './farming-basics-glossary';
import type { GuideBlock, GuideSection, InlineRun } from './guide-content';

const plain = (text: string): InlineRun => ({ text, marks: [] });
const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const term = (key: keyof typeof FARMING_BASICS_GLOSSARY, label: string = key): InlineRun => ({ text: label, marks: [{ kind: 'glossary', term: key }] });
const link = (text: string, href: string): InlineRun => ({ text, marks: [{ kind: 'link', href }] });
const runs = (parts: readonly (string | InlineRun)[]) => parts.map(part => typeof part === 'string' ? plain(part) : part);
const heading = (id: string, label: string, level: 2 | 3 = 3): GuideBlock => ({ kind: 'heading', id, level, runs: [plain(label)] });
const paragraph = (id: string, ...parts: (string | InlineRun)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(parts) });
const list = (id: string, items: readonly (readonly (string | InlineRun)[])[]): GuideBlock => ({
  kind: 'list', id, ordered: false, items: items.map((parts, index) => ({ id: `${id}-${index + 1}`, runs: runs(parts) })),
});

type Topic = typeof GUIDE_CATALOG.farmingBasics.contents[number];
const section = ({ id, title }: Topic, ...blocks: GuideBlock[]): GuideSection => ({
  id, blocks: [{ kind: 'heading', id: `${id}-titulo`, level: 2, runs: [plain(title)] }, ...blocks],
});
const [start, trainers, gyms, upgrades, events, gymTeam, other] = GUIDE_CATALOG.farmingBasics.contents;

export const FARMING_BASICS_SECTIONS: readonly GuideSection[] = [
  section(start,
    paragraph('inicio-objetivo', 'No necesitas comprar otro equipo para empezar a ', term('farmear'), '. Puedes ganar ', term('pokéyen'), ' volviendo a combatir con tu ', term('equipo de historia'), '. El objetivo del ahorro es ', strong('completar las cinco regiones'), ', no montar un equipo perfecto antes de avanzar.'),
    paragraph('inicio-prioridades', 'Al terminar tu primera región, haz unas cuantas revanchas con los Pokémon que ya entrenaste y vuelve a la historia. Tardarás más que con un equipo especializado, pero no tienes que comprar otro equipo ni activar una ', term('Moneda Amuleto'), '. Guarda parte del premio para las siguientes regiones. Deja los cosméticos para después y, si gastas, que sea en una mejora que te sirva en varios combates.')
  ),
  section(trainers,
    paragraph('entrenadores-elegir', 'Vuelve a hablar con los entrenadores que ya derrotaste y que admiten ', term('revancha'), '. Un icono te indica cuándo están listos. Empieza por los que tu equipo pueda vencer con seguridad; si un combate te obliga a gastar en curas o tarda demasiado, sáltalo y elige otro.'),
    paragraph('entrenadores-espera', 'Para repetir a un entrenador normal deben cumplirse dos condiciones: que hayan pasado ', strong('6 horas desde que le ganaste'), ' y que hayas derrotado a ', 'otros cinco ', term('entrenadores elegibles'), ' desde esa victoria. Pueden ser de cualquier región.'),
    paragraph('entrenadores-ronda', 'Si repites una tanda de al menos seis rivales elegibles en el mismo orden, la tanda cubre el requisito de las otras cinco victorias. Entre combates puedes curar gratis en un Centro Pokémon. Cuando termines, sigue con la historia en vez de esperar a que vuelvan a estar disponibles.')
  ),
  section(gyms,
    paragraph('lideres-desbloqueo', 'Cuando venzas al ', term('Alto Mando'), ' de una región, podrás volver a retar a los líderes de sus gimnasios. No hay icono: habla con el líder para saber si está disponible. Tras ganarle, para volver a retarlo deben pasar ', strong('18 horas'), ' y debes derrotar a ', strong('otros cinco entrenadores elegibles'), '. Las revanchas de entrenadores normales te pueden ayudar a cumplir ese requisito.'),
    paragraph('lideres-equipo', 'Las revanchas de gimnasio se juegan en ', term('dobles'), '. Prueba con tu equipo de historia y empieza por los líderes que puedas vencer sin depender de ', term('consumibles'), '. Tu equipo quizá tarde más y no pueda con todos al principio: si uno se te complica, vuelve a los entrenadores normales y sigue avanzando. Un equipo especializado sirve para repetir más combates en menos tiempo, no para desbloquearlos.')
  ),
  section(upgrades,
    paragraph('equipo-criterio', 'Si ya acabaste una región, elige uno o dos atacantes que te ayuden a superar la siguiente y su primera Liga. También podrás usarlos en revanchas donde tengan ventaja. Antes de comprar o gastar en ', term('crianza'), ', consulta el ', term('límite de nivel'), ' en tu tarjeta de entrenador. Un Pokémon de nivel alto que ya usabas en otra región no sirve para empezar si supera ese límite. No des por hecho que los movimientos de la configuración final estarán disponibles desde la primera medalla.'),
    paragraph('equipo-presupuesto', 'Para ahorrar, compara primero un ejemplar con la ', term('naturaleza'), ' adecuada y buenos ', term('IV'), ' en las dos estadísticas que más va a usar. Por ejemplo, un Gyarados Firme con 27 o más en Ataque y Velocidad puede servir sin pagar por dos 31. Es una referencia para comparar precios, no un mínimo obligatorio ni una garantía de derrotar a un rival de un golpe. Si ya tienes uno que gana con regularidad, sigue usándolo.'),
    paragraph('equipo-entrenamiento', 'Al entrenar los ', term('EV'), ', puedes usar 252 en cada una de esas dos estadísticas como objetivo a largo plazo. Prioriza Ataque y Velocidad en un ', term('atacante físico'), '; Ataque Especial y Velocidad en uno ', term('atacante especial', 'especial'), '. No necesitas completar ese entrenamiento ni comprar vitaminas antes de seguir la historia.'),
    heading('equipo-asequibles', 'Por dónde empezar'),
    list('equipo-ejemplos', [
      [strong('Gyarados.'), ' Firme para pegar más fuerte o Alegre para priorizar Velocidad. Aprovecha un Magikarp que ya tengas y considera Intimidación antes de pagar por la habilidad oculta Autoestima. Danza Dragón, Cascada y Colmillo Hielo son una combinación útil cuando estén disponibles; Triturar es otra opción para cubrir rivales distintos.'],
      [strong('Krookodile.'), ' Firme o Alegre, con Autoestima. Si consigue la primera baja, el aumento de Ataque le ayuda a encadenar las siguientes. Triturar, Terremoto y Avalancha son opciones; puedes usar a Sandile o Krokorok mientras lo entrenas y ajustar sus movimientos al progreso en Teselia.'],
      [strong('Starmie.'), ' Modesta si priorizas el daño o Miedosa si priorizas Velocidad. Surf y Psíquico son dos opciones para atacar por tipos distintos; elige esta opción si te falta daño especial, no por tener un tercer atacante de Agua.'],
    ]),
    heading('equipo-alternativas', 'Alternativas si ya tienes recursos'),
    list('equipo-alternativas-pokemon', [
      [strong('Gallade.'), ' Atacante físico Firme o Alegre. Si tiene Cortante, Psicocorte y Hoja Aguda aprovechan la habilidad. Revisa en la Pokédex qué necesitas para evolucionarlo y no compres uno basándote en cifras de daño de guías antiguas.'],
      [strong('Cloyster.'), ' Con Encadenado, Carámbano da cinco golpes. Rompecoraza puede servir si consigues un turno seguro para prepararte. Es una alternativa cuando te conviene el tipo Hielo, no una compra necesaria para cada región.'],
      [strong('Excadrill.'), ' Alternativa física de Teselia si te falta un atacante de Tierra y Acero. Terremoto y Avalancha son opciones para cuando los tengas disponibles. Si Krookodile ya cubre lo que necesitas, no hace falta invertir en ambos.'],
      [strong('Porygon-Z.'), ' Atacante especial que algunos jugadores preparan con Adaptable, Triataque y movimientos como Rayo o Bola Sombra. Puede servir para varias historias, pero compara el coste de evolucionarlo o comprarlo ya hecho; no lo necesitas para avanzar.'],
    ]),
    paragraph('equipo-probar', 'Antes de criar el siguiente, prueba el que ya tienes contra entrenadores y en la historia. Si pierde siempre ante el mismo tipo, suele ser mejor añadir un compañero que cubra esa debilidad que pagar por unos puntos más de IV.'),
  ),
  section(events,
    paragraph('eventos-motivo', 'Completar las cinco regiones mientras ahorras te deja más lugares disponibles para revanchas y para actividades de temporada. Aprovecha la historia para capturar especies distintas que te falten en la Pokédex. Algunas actividades de posjuego cuentan las capturas registradas con tu ', term('EO'), '; comprar un Pokémon no equivale a capturarlo tú.'),
    paragraph('eventos-fechas', 'PokeMMO suele concentrar varios eventos entre finales de octubre y los primeros meses del año: Halloween alrededor del 31 de octubre, Navidad a finales de diciembre y Año Nuevo Lunar, cuya fecha cambia cada año. Consulta el anuncio oficial de cada edición; no des por hecho que el evento empezará el mismo día cada temporada.'),
    paragraph('eventos-ahorro', 'No necesitas completar las cinco regiones para todo evento. Hacerlo con tiempo amplía tus opciones si una actividad te pide visitar determinadas zonas o llevar un equipo preparado. Guarda una parte de lo que ganes para las Poké Balls, curas u otros recursos que realmente te pida el evento.'),
  ),
  section(gymTeam,
    paragraph('equipo-transicion', 'Si vas a criar o comprar tus primeras piezas, empieza por la ', link('introducción a las revanchas de gimnasio', GUIDE_CATALOG.gymIntro.path), '. Ahí encontrarás cómo se preparan y por qué se usan juntos. Puedes empezar con una sola pieza y seguir haciendo revanchas con el resto de tu equipo de historia.'),
    list('equipo-gimnasios-piezas', [
      [strong('Typhlosion con Estallido.'), ' Es el primer atacante que puedes preparar si te interesa ese equipo. Estallido hace más daño con los PS llenos; la estrategia básica usa dos Typhlosion. Cuando el tuyo llegue al nivel 100, te seguirá sirviendo si encaja con la configuración de la guía.'],
      [strong('Blastoise con Salpicar.'), ' Es el respaldo de Agua para los combates en los que el ataque de Fuego no basta. Salpicar también es más fuerte con los PS llenos.'],
      [strong('Murkrow con Bromista y Viento Afín.'), ' Ayuda a que tus atacantes se adelanten en dobles. Torkoal con Sequía aporta el sol para potenciar Estallido. Son piezas de apoyo: no las entrenes al nivel 100 por defecto; consulta la guía antes de prepararlas.'],
    ]),
    paragraph('equipo-siguiente', 'Practica primero con ese equipo básico. Cuando tengas las cinco regiones completadas, conozcas el orden de los turnos en dobles y puedas resolver combates que no salen como esperabas, pasa a ', link('Los seis pilares', GUIDE_CATALOG.pve.path), ': es una estrategia avanzada, no un requisito para empezar a ahorrar.')
  ),
  section(other,
    paragraph('metodos-cuando', 'Si aún te quedan regiones, prioriza las revanchas con tu equipo de historia. Los siguientes métodos se ordenan por preparación e inversión, no por una ganancia garantizada.'),
    heading('metodos-basicos', 'Básicos: poco gasto para empezar'),
    list('metodos-basicos-lista', [
      [strong('Revanchas de entrenadores y de líderes que ya puedas vencer.'), ' Cobras directamente y puedes curar en un Centro Pokémon. Si un líder todavía te cuesta mucho, vuelve a los entrenadores normales.'],
      [term('Día de Pago'), ' y ', term('Recogida'), '. Puedes probarlos con un Meowth que ya tenga la habilidad y el movimiento. Te sirve para alternar entre revanchas; para hacer sesiones más rápidas necesitarás entrenar al Pokémon y elegir bien los encuentros.'],
    ]),
    heading('metodos-intermedios', 'Intermedios: equipo o insumos específicos'),
    list('metodos-intermedios-lista', [
      [strong('Día de Pago, Recogida y pesca en Teselia.'), ' La variante de Bahía Arenisca suma objetos de pesca, pero necesita Supercaña y un Pokémon entrenado. Completar Teselia abre esta variante; no necesitas hacerla para pasar la región. ', link('Referencia de Bahía Arenisca', 'https://mmobreeder.com/es/guides/money-making#pay-day'), '.'],
      [strong('Moneda Amuleto y Piedraeterna.'), ' Prepara un Pokémon con ', term('Cacheo'), ' y otro con ', term('Ladrón'), ', o uno que reúna ambos. Las monedas las pueden llevar Meowth salvajes y la Piedraeterna, por ejemplo, Geodude y Graveler. Comprueba los encuentros actuales de tu zona antes de preparar el equipo. ', link('Referencia para Moneda Amuleto', 'https://pikammo.fr/Pokemmo/en/money/farming'), '.'],
      [strong('Fósiles.'), ' En algunas zonas, los Pokémon que aparecen al usar Golpe Roca pueden llevar fósiles. Necesitas desbloquear el acceso y llevar Ladrón; no hace falta empezar comprando repelentes ni amuletos. ', link('Guía comunitaria de fósiles de 2026', 'https://forums.pokemmo.com/index.php?/topic/199277-guide-every-region-fossil-guide-kanto-johto-hoenn-sinnoh-unova/'), '.'],
      [strong('Ditto para crianza.'), ' Necesitas un Pokémon de captura, Poké Balls y compradores; no todos los Ditto se venden al mismo precio. ', link('Referencia para capturar Ditto', 'https://mmobreeder.com/es/guides/money-making#ditto'), '.'],
      [strong('Bayas y Gracídeas en Teselia.'), ' El cultivo requiere insumos y atención a los horarios de riego y cosecha. La Gracídea es una flor, no una baya. Completar Teselia te permite acceder a más parcelas; comprueba los costes y los precios antes de plantar. ', link('Referencia comunitaria de Gracídeas', 'https://crescentschaos.github.io/pokemmo-resources/tools/farming/gracidea/'), '.'],
    ]),
    heading('metodos-avanzados', 'Avanzados: especialización o más capital'),
    list('metodos-avanzados-lista', [
      [strong('Gimnasios optimizados y revanchas del Alto Mando.'), ' Los gimnasios rápidos requieren un equipo preparado para dobles. Las ligas usan estrategias distintas y pueden gastar más en curas. ', link('Estrategia comunitaria del Alto Mando', 'https://forums.pokemmo.com/index.php?/topic/196709-tsinna-e4-rerun-20-an-in-depth-guide-to-elite-4-reruns-post-nerf/'), '.'],
      [strong('Rojo (Red).'), ' Es una revancha de posjuego en el Monte Plateado. Déjala para cuando hayas superado las ligas y completado la Pokédex Nacional de capturas propias que exige el acceso.'],
      [term('PvP'), '. Las victorias en el emparejamiento pueden dar ', term('Puntos de Batalla'), ' y otras recompensas. No es una ganancia fija y tendrás que aprender a competir.'],
      [term('flipping', 'Flipping'), ' y ', term('sniping'), ' en el ', term('GTL'), '. Puedes observar precios desde temprano; para comprar y revender necesitas capital y puedes perderlo si calculas mal la comisión, el precio o la demanda.'],
    ]),
    paragraph('metodos-cierre', 'Si vas a vender objetos o Pokémon, cuenta lo que de verdad cobraste después de descontar consumibles y comisiones. Antes de cambiar de método, compáralo con lo que ya consigues en una tanda de revanchas.')
  ),
];

export const FARMING_BASICS_FOOTER: readonly GuideBlock[] = [
  { kind: 'heading', id: 'fuentes-titulo', level: 2, runs: [plain('Fuentes')] },
  paragraph('fuentes-fecha', 'Consulta: ', { text: '28 de noviembre de 2026', marks: [{ kind: 'time', datetime: '2026-11-28' }] }, '.'),
  list('fuentes-lista', [
    [link('PokeMMO Support: revanchas de entrenadores y líderes', 'https://support.pokemmo.com/knowledgebase/article/trainer-and-gym-leader-rematches')],
    [link('PokeMMO Support: requisitos y comisiones del GTL', 'https://support.pokemmo.com/knowledgebase/article/the-gtl-system')],
    ['MMOBreeder: ', link('Gyarados', 'https://mmobreeder.com/es/pokemon/gyarados'), ', ', link('Starmie', 'https://mmobreeder.com/es/pokemon/starmie'), ', ', link('Krookodile', 'https://mmobreeder.com/es/pokemon/krookodile'), ' y ', link('métodos para ganar dinero', 'https://mmobreeder.com/es/guides/money-making'), '.'],
    ['Foro de PokeMMO: ', link('ejemplo comunitario sobre límites de nivel y equipos de historia', 'https://forums.pokemmo.com/index.php?/topic/187806-complete-all-regions-with-a-single-team-simultaneously-guide/'), '. No es una recomendación de seguir ese recorrido.'],
    ['MMOBreeder: ', link('Gallade', 'https://mmobreeder.com/es/pokemon/gallade'), ', ', link('Cloyster', 'https://mmobreeder.com/es/pokemon/cloyster'), ', ', link('Excadrill', 'https://mmobreeder.com/es/pokemon/excadrill'), ' y ', link('Porygon-Z', 'https://mmobreeder.com/es/pokemon/porygon-z'), '.'],
    ['Notas oficiales: ', link('Halloween 2026', 'https://forums.pokemmo.com/index.php?/topic/201445-changelog-halloween-2026/'), ', ', link('Navidad 2025', 'https://forums.pokemmo.com/index.php?/topic/194932-changelog-xmas-2025/'), ', ', link('Año Nuevo Lunar 2026', 'https://forums.pokemmo.com/index.php?/topic/196308-changelog-lunar-new-year-2026/'), ' y ', link('cambios en encuentros y Recogida', 'https://forums.pokemmo.com/index.php?/topic/199536-changelog-shiny-wars-2026/'), '.'],
    [link('MMOBreeder: Pokémon salvajes que pueden llevar Piedraeterna', 'https://mmobreeder.com/es/items/everstone')],
    [link('PokeMMO: recompensas del emparejamiento PvP', 'https://forums.pokemmo.com/index.php?/topic/120437-pokemmo-dev-blog-9000-upcoming-content-changes-for-pvp/')],
  ]),
];
