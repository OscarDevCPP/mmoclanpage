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
const [start, rematches, progress, next] = GUIDE_CATALOG.farmingBasics.contents;

export const FARMING_BASICS_SECTIONS: readonly GuideSection[] = [
  section(start,
    paragraph('inicio-objetivo', 'Imagina que quieres comprar Poké Balls para seguir capturando, pero te queda poco dinero. No tienes que montar un equipo nuevo para conseguirlo. En esta guía vas a ver de dónde salen los ', term('pokéyen'), ' y cómo apartar un poco para la siguiente región.'),
    list('inicio-ingresos', [
      [strong('Ganar combates.'), ' Los entrenadores te pagan al vencerlos. Mientras avanzas en la historia, ese premio ya te ayuda a cubrir gastos. Más adelante puedes volver a enfrentarte a algunos.'],
      [strong('Vender lo que consigues.'), ' Puedes vender ciertos objetos a una tienda o anunciar objetos y Pokémon a otros jugadores en el ', term('GTL'), '. En este mercado pagas una comisión al publicar y cobras cuando alguien compra.'],
    ]),
    paragraph('inicio-farmeo', 'La idea de ', term('farmear'), ' es que no dependas solo de los premios que encuentras al avanzar. Para probarlo, empieza por los combates: te pagan al ganar, no necesitas buscar comprador y puedes usar tu ', term('equipo de historia'), '.'),
  ),
  section(rematches,
    paragraph('revanchas-inicio', 'Al terminar tu primera región, prueba una ', term('revancha'), ' con un entrenador que ya conozcas. Si puedes ganar con los Pokémon que llevas, ya puedes ahorrar. No hace falta comprar otro equipo ni usar una ', term('Moneda Amuleto'), '.'),
    heading('entrenadores-tipos', 'Primero, los entrenadores normales'),
    paragraph('entrenadores-elegir', 'Busca el icono de revancha sobre un entrenador al que ya hayas derrotado. Empieza por los que ganas con seguridad. Si un combate se te complica, elige otro y cura gratis en un Centro Pokémon en vez de gastar en pociones para cada combate.'),
    paragraph('entrenadores-espera', 'Para volver a retar al mismo entrenador deben pasar ', strong('6 horas desde que ganaste'), ' y tienes que vencer a otros cinco ', term('entrenadores elegibles'), '. Si haces una tanda de seis y la repites en el mismo orden cuando termine la espera, ya cubres las otras cinco victorias. Mientras tanto, puedes seguir con la historia.'),
    paragraph('entrenadores-cloyster', strong('Tu primera mejora para las revanchas: Cloyster.'), ' Cuando hayas ahorrado algo, puedes criar un Shellder con Encadenado y entrenarlo poco a poco en tus rondas. Ya como Cloyster, usa Carámbano: con esa habilidad golpea cinco veces, y los golpes siguientes pueden rematar a un rival que haya resistido el primero gracias a ', term('Robustez'), '. Con Encadenado no necesitas Dados Trucados para que Carámbano golpee cinco veces.'),
    paragraph('entrenadores-cloyster-progreso', 'No hace falta esperar al nivel 100 para probarlo: empieza con los rivales que ya puedas vencer. Las configuraciones rápidas de la comunidad suelen usar a Cloyster al nivel 100, con Ataque y Velocidad entrenados y Cinta Elegida para pegar más fuerte. Surf puede servir contra algunos rivales, pero Carámbano es el ataque principal. El nivel rival varía y Cloyster no gana todos los combates por sí solo. Cuando termines otra región, podrás aprovecharlo allí si su límite de nivel ya te permite usarlo.'),
    heading('lideres-tipo', 'Después, los líderes de gimnasio'),
    paragraph('lideres-desbloqueo', 'Cuando venzas al ', term('Alto Mando'), ' de una región, podrás volver a retar a los líderes de sus gimnasios. Habla con el líder para saber si está disponible: aquí no hay icono. Después de ganarle, espera ', strong('18 horas'), ' y derrota a otros cinco entrenadores elegibles. Las revanchas de entrenadores normales también te ayudan a cumplir ese requisito.'),
    paragraph('lideres-equipo', 'Estas revanchas son en ', term('dobles'), '. Prueba un gimnasio con tu equipo de historia. Si tardas más que un jugador con un equipo especializado, no pasa nada: te interesa ganar sin depender de ', term('consumibles'), '. Si aún no puedes con ese líder, sigue ahorrando con entrenadores normales y vuelve más adelante.'),
  ),
  section(progress,
    paragraph('equipo-criterio', 'Cuando termines una tanda, guarda parte del premio y sigue con la siguiente región. No hace falta volver a pelear con todo el mundo. Deja los cosméticos para después y gasta solo si una mejora te ayuda a superar varios combates.'),
    paragraph('equipo-limite', 'Si un rival te frena a menudo, busca un compañero que pueda enfrentarlo. Antes de comprar uno, mira el ', term('límite de nivel'), ' en la tarjeta de entrenador: el Pokémon que te ayudó a ganar una Liga quizá tenga un nivel demasiado alto para acompañarte al inicio de la siguiente región.'),
    heading('equipo-asequibles', 'Por dónde empezar'),
    list('equipo-ejemplos', [
      [strong('Gyarados.'), ' Si ya tienes un Magikarp, puedes entrenarlo y aprovechar su evolución. Cascada le da un ataque de Agua y Colmillo Hielo le permite enfrentarse a rivales distintos.'],
      [strong('Krookodile.'), ' En Teselia puedes empezar con Sandile y entrenarlo conforme avanzas. Si tiene Autoestima, su Ataque sube cada vez que debilita a un rival; Triturar y Terremoto son opciones cuando los tenga disponibles.'],
      [strong('Starmie.'), ' Puedes usar Surf o Psíquico según el rival, cuando ya tengas esos movimientos. Tenlo en cuenta si tu equipo depende demasiado de los ataques físicos.'],
      [strong('Gallade.'), ' Con Cortante, puede aprovechar Psicocorte y Hoja Aguda. Comprueba cuándo puedes enseñarle esos movimientos: no necesitas tenerlos desde el primer gimnasio.'],
    ]),
    { kind: 'disclosure', id: 'equipo-detalles', title: 'Si quieres criar, entrenar o comparar más Pokémon', blocks: [
      paragraph('equipo-presupuesto', 'Para comparar precios, fíjate en la ', term('naturaleza'), ' y los ', term('IV'), ' que más te interesan. Por ejemplo, un Gyarados Firme con 27 o más en Ataque y Velocidad puede servir sin pagar por dos 31; incluso puedes valorar uno con 25 si cuesta menos. Son referencias de presupuesto, no mínimos para completar la historia. Para Gallade también puedes considerar Firme si quieres más daño físico o Alegre si prefieres Velocidad. Si el que tienes ya gana con regularidad, puedes seguir usándolo.'),
      paragraph('equipo-entrenamiento', 'Si quieres entrenar los ', term('EV'), ', puedes tomar 252 en cada una de dos estadísticas como meta a largo plazo: Ataque y Velocidad para un ', term('atacante físico'), ' o Ataque Especial y Velocidad para un ', term('atacante especial'), '. Ni el entrenamiento completo ni las vitaminas son requisitos para seguir la historia.'),
      paragraph('equipo-crianza', 'Si decides invertir en ', term('crianza'), ', elige primero para qué combates quieres usar al Pokémon. Además de comparar el precio, comprueba en la Pokédex cuándo podrás enseñarle los movimientos que necesitas. En la ', link('guía de crianza en PokeMMO', GUIDE_CATALOG.breeding.path), ' puedes ver cómo heredar la naturaleza y los IV y cómo ahorrar al preparar el cruce.'),
      paragraph('equipo-ajustes', 'Como punto de partida, Gyarados y Krookodile pueden ser Firmes para pegar más fuerte o Alegres para ganar Velocidad. Gyarados puede usar Danza Dragón con Intimidación sin tener que buscar Autoestima. Para Starmie, considera Modesta si prefieres más daño o Miedosa si prefieres más Velocidad.'),
      paragraph('equipo-ev-sin-nivel', 'Si quieres preparar un Pokémon para empezar otra región, puedes subir sus EV sin ganar experiencia con vitaminas o con el objeto Training Link. No es obligatorio: entrenar mientras avanzas cuesta menos si no te importa ganar niveles. Si pagas a alguien para conservar el nivel de tu Pokémon, elige a una persona de confianza, por ejemplo alguien del clan con quien ya tengas trato. Acordad por escrito los EV, el nivel que debe conservar, el precio y el plazo antes de intercambiarlo.'),
      paragraph('equipo-ev-soporte', 'Si no te devuelven el Pokémon, guarda el acuerdo y presenta un reporte de jugador siguiendo las ', link('instrucciones de soporte sobre intercambios', 'https://support.pokemmo.com/knowledgebase/article/assets-lost'), '. Soporte puede investigar, pero no garantiza la devolución.'),
      heading('equipo-alternativas', 'Otros Pokémon que puedes considerar'),
      list('equipo-alternativas-pokemon', [
        [strong('Excadrill.'), ' Alternativa física de Teselia si te falta un atacante de Tierra y Acero. Terremoto y Avalancha son opciones para cuando los tengas disponibles. Si Krookodile ya cubre lo que necesitas, no hace falta invertir en ambos.'],
        [strong('Porygon-Z.'), ' Atacante especial que algunos jugadores preparan con Adaptable, Triataque y movimientos como Rayo o Bola Sombra. Puede servir para varias historias, pero compara el coste de evolucionarlo o comprarlo ya hecho; no lo necesitas para avanzar.'],
      ]),
    ] },
    heading('eventos-motivo-titulo', 'Qué ganas al completar las cinco regiones'),
    paragraph('eventos-motivo', 'Cada región que terminas te deja más lugares para hacer revanchas y participar en eventos. De camino, captura especies que aún no tengas en la Pokédex. Algunas actividades que se abren después de la historia piden capturas registradas con tu ', term('EO'), '; comprar el Pokémon no sustituye esa captura.'),
    paragraph('eventos-fechas', 'Halloween, Navidad y Año Nuevo Lunar suelen concentrarse entre finales de octubre y los primeros meses del año. Las fechas y los requisitos dependen de cada edición. No necesitas las cinco regiones para todo, pero haber avanzado te da más opciones. Guarda algo para las Poké Balls, curas u otros recursos que te pida el evento.'),
  ),
  section(next,
    paragraph('metodos-cuando', 'Si las revanchas con tu equipo actual te permiten seguir avanzando, no tienes prisa por cambiar de método. Cuando tengas algo ahorrado, decide qué prefieres: combatir más rápido o probar otra forma de ganar dinero.'),
    heading('metodos-basicos', 'Si quieres alternar con las revanchas'),
    paragraph('metodos-basicos-intro', 'Prueba ', term('Día de Pago'), ' y ', term('Recogida'), ' si ya tienes un Meowth con ese movimiento y esa habilidad. Puedes ganar algo mientras esperas a tus entrenadores habituales. Para sacar más partido al método, tendrás que entrenarlo y elegir bien los encuentros.'),
    heading('equipo-gimnasios-titulo', 'Si quieres hacer más gimnasios en menos tiempo'),
    paragraph('equipo-transicion', 'Si vas a criar o comprar tus primeras piezas, empieza por la ', link('introducción a las revanchas de gimnasio', GUIDE_CATALOG.gymIntro.path), '. Ahí encontrarás cómo se preparan y por qué se usan juntos. Puedes empezar con una sola pieza y seguir haciendo revanchas con el resto de tu equipo de historia.'),
    list('equipo-gimnasios-piezas', [
      [strong('Typhlosion con Estallido.'), ' Es el primer atacante que puedes preparar si te interesa ese equipo. Estallido hace más daño con los PS llenos; la estrategia básica usa dos Typhlosion. Cuando el tuyo llegue al nivel 100, te seguirá sirviendo si encaja con la configuración de la guía.'],
      [strong('Blastoise con Salpicar.'), ' Es el respaldo de Agua para los combates en los que el ataque de Fuego no basta. Salpicar también es más fuerte con los PS llenos.'],
      [strong('Murkrow con Bromista y Viento Afín.'), ' Ayuda a que tus atacantes se adelanten en dobles. Torkoal con Sequía aporta el sol para potenciar Estallido. Son piezas de apoyo: no las entrenes al nivel 100 por defecto; consulta la guía antes de prepararlas.'],
    ]),
    paragraph('equipo-siguiente', 'Practica primero con ese equipo básico. Cuando tengas las cinco regiones completadas, conozcas el orden de los turnos en dobles y puedas resolver combates que no salen como esperabas, pasa a ', link('Los seis pilares', GUIDE_CATALOG.pve.path), ': es una estrategia avanzada, no un requisito para empezar a ahorrar.'),
    { kind: 'disclosure', id: 'metodos-detalles', title: 'Ver otros métodos intermedios y avanzados', blocks: [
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
        [term('PvP'), '. Ganar combates clasificatorios puede darte ', term('Puntos de Batalla', 'Puntos de Batalla (PB)'), '. Si te interesa probar este modo, empieza por la ', link('introducción al competitivo', GUIDE_CATALOG.pvp.path), ' para conocer las modalidades y cómo se prepara un equipo.'],
        [term('flipping', 'Flipping'), ' y ', term('sniping'), ' en el ', term('GTL'), '. Puedes observar precios desde temprano; para comprar y revender necesitas capital y puedes perderlo si calculas mal la comisión, el precio o la demanda.'],
      ]),
    ] },
    paragraph('metodos-cierre', 'Si vas a vender objetos o Pokémon, cuenta lo que de verdad cobraste después de descontar consumibles y comisiones. Antes de cambiar de método, compáralo con lo que ya consigues en una tanda de revanchas.')
  ),
];

export const FARMING_BASICS_FOOTER: readonly GuideBlock[] = [
  { kind: 'heading', id: 'fuentes-titulo', level: 2, runs: [plain('Fuentes')] },
  paragraph('fuentes-fecha', 'Consulta: ', { text: '28 de noviembre de 2026', marks: [{ kind: 'time', datetime: '2026-11-28' }] }, '.'),
  list('fuentes-lista', [
    [link('PokeMMO Support: revanchas de entrenadores y líderes', 'https://support.pokemmo.com/knowledgebase/article/trainer-and-gym-leader-rematches')],
    [link('NEODEX: configuración comunitaria de Cloyster para revanchas de entrenadores', 'https://neodex.tools/en/guides/trainer-rerun/shmeaty-rich-trainer-rerun-v3')],
    [link('PokeMMO Wiki: entrenamiento de EV y Training Link', 'https://pokemmo.shoutwiki.com/wiki/EV_Training')],
    [link('PokeMMO Support: requisitos y comisiones del GTL', 'https://support.pokemmo.com/knowledgebase/article/the-gtl-system')],
    ['MMOBreeder: ', link('Gyarados', 'https://mmobreeder.com/es/pokemon/gyarados'), ', ', link('Starmie', 'https://mmobreeder.com/es/pokemon/starmie'), ', ', link('Krookodile', 'https://mmobreeder.com/es/pokemon/krookodile'), ' y ', link('métodos para ganar dinero', 'https://mmobreeder.com/es/guides/money-making'), '.'],
    ['Foro de PokeMMO: ', link('ejemplo comunitario sobre límites de nivel y equipos de historia', 'https://forums.pokemmo.com/index.php?/topic/187806-complete-all-regions-with-a-single-team-simultaneously-guide/'), '. No es una recomendación de seguir ese recorrido.'],
    ['MMOBreeder: ', link('Gallade', 'https://mmobreeder.com/es/pokemon/gallade'), ', ', link('Cloyster', 'https://mmobreeder.com/es/pokemon/cloyster'), ', ', link('Excadrill', 'https://mmobreeder.com/es/pokemon/excadrill'), ' y ', link('Porygon-Z', 'https://mmobreeder.com/es/pokemon/porygon-z'), '.'],
    ['Notas oficiales: ', link('Halloween 2026', 'https://forums.pokemmo.com/index.php?/topic/201445-changelog-halloween-2026/'), ', ', link('Navidad 2025', 'https://forums.pokemmo.com/index.php?/topic/194932-changelog-xmas-2025/'), ', ', link('Año Nuevo Lunar 2026', 'https://forums.pokemmo.com/index.php?/topic/196308-changelog-lunar-new-year-2026/'), ' y ', link('cambios en encuentros y Recogida', 'https://forums.pokemmo.com/index.php?/topic/199536-changelog-shiny-wars-2026/'), '.'],
    [link('MMOBreeder: Pokémon salvajes que pueden llevar Piedraeterna', 'https://mmobreeder.com/es/items/everstone')],
    [link('PokeMMO: recompensas del emparejamiento PvP', 'https://forums.pokemmo.com/index.php?/topic/120437-pokemmo-dev-blog-9000-upcoming-content-changes-for-pvp/')],
  ]),
];
