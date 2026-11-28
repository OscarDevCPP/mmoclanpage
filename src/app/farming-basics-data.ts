import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideBlock, GuideSection, InlineRun } from './guide-content';

const plain = (text: string): InlineRun => ({ text, marks: [] });
const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const link = (text: string, href: string): InlineRun => ({ text, marks: [{ kind: 'link', href }] });
const runs = (parts: readonly (string | InlineRun)[]) => parts.map(part => typeof part === 'string' ? plain(part) : part);
const paragraph = (id: string, ...parts: (string | InlineRun)[]): GuideBlock => ({ kind: 'paragraph', id, runs: runs(parts) });
const list = (id: string, items: readonly (readonly (string | InlineRun)[])[]): GuideBlock => ({
  kind: 'list', id, ordered: false, items: items.map((parts, index) => ({ id: `${id}-${index + 1}`, runs: runs(parts) })),
});

type Topic = typeof GUIDE_CATALOG.farmingBasics.contents[number];
const section = ({ id, title }: Topic, ...blocks: GuideBlock[]): GuideSection => ({
  id, blocks: [{ kind: 'heading', id: `${id}-titulo`, level: 2, runs: [plain(title)] }, ...blocks],
});
const [start, trainers, gyms, upgrades, other] = GUIDE_CATALOG.farmingBasics.contents;

export const FARMING_BASICS_SECTIONS: readonly GuideSection[] = [
  section(start,
    paragraph('inicio-objetivo', 'En PokeMMO, farmear es repetir una actividad para conseguir recursos. Aquí vas a ganar pokéyen volviendo a combatir con el equipo que ya usaste para la historia. El objetivo del ahorro es ', strong('completar las cinco regiones'), ', no montar un equipo perfecto antes de avanzar.'),
    paragraph('inicio-prioridades', 'Cuando termines tu primera región, prueba unas cuantas revanchas y vuelve a la historia. No hace falta que ganes todos los combates disponibles ni que compres un equipo o uses amuletos para empezar. Si ya ganas con lo que tienes, guarda los pokéyen: puedes dejar los cosméticos para más adelante y usar parte del ahorro en una mejora que te sirva en varios combates.')
  ),
  section(trainers,
    paragraph('entrenadores-elegir', 'Vuelve a hablar con los entrenadores que ya derrotaste y que admiten revancha. Un icono te indica cuándo están listos. Empieza por los que tu equipo pueda vencer con seguridad; si un combate te obliga a gastar en curas o tarda demasiado, sáltalo y elige otro.'),
    paragraph('entrenadores-espera', 'Para repetir a un entrenador normal deben cumplirse dos condiciones: que hayan pasado ', strong('6 horas desde que le ganaste'), ' y que hayas derrotado a ', strong('otros cinco entrenadores elegibles'), ' desde esa victoria. Pueden ser de cualquier región, pero solo cuentan los combates contra rivales sujetos a este sistema de revancha. El Alto Mando y el Frente Batalla no cuentan.'),
    paragraph('entrenadores-ronda', 'Si repites una tanda de al menos seis rivales elegibles en el mismo orden, la tanda cubre el requisito de las otras cinco victorias. Entre combates puedes curar gratis en un Centro Pokémon. Cuando termines, sigue con la historia en vez de esperar a que vuelvan a estar disponibles.')
  ),
  section(gyms,
    paragraph('lideres-desbloqueo', 'Cuando venzas al Alto Mando de una región, podrás volver a retar a los líderes de sus gimnasios. No hay icono: habla con el líder para saber si está disponible. Tras ganarle, para volver a retarlo deben pasar ', strong('18 horas'), ' y debes derrotar a ', strong('otros cinco entrenadores elegibles'), '. Las revanchas de entrenadores normales te pueden ayudar a cumplir ese requisito.'),
    paragraph('lideres-equipo', 'Las revanchas de gimnasio se juegan en dobles. Prueba con tu equipo de historia y empieza por los líderes que puedas vencer sin depender de consumibles. Tu equipo quizá tarde más y no pueda con todos al principio: si uno se te complica, vuelve a los entrenadores normales y sigue avanzando. Un equipo especializado sirve para repetir más combates en menos tiempo, no para desbloquearlos.')
  ),
  section(upgrades,
    paragraph('equipo-criterio', 'Antes de criar o comprar, mira qué le falta a tu equipo. Para los entrenadores normales suele ser más útil un atacante que se adelante y tenga movimientos para distintos rivales que un Pokémon con estadísticas perfectas. Si ya tienes uno que cumple, no hace falta reemplazarlo.'),
    list('equipo-ejemplos', [
      [strong('Gyarados.'), ' Si ya entrenaste a un Magikarp, puedes aprovechar su evolución como atacante físico. Cascada es una opción cuando la tengas disponible; no necesitas buscar su habilidad oculta.'],
      [strong('Starmie.'), ' Es un atacante especial rápido. Surf y Psíquico le dan dos tipos de ataque para elegir según el rival.'],
      [strong('Krookodile con Autoestima.'), ' Es una opción de Teselia: si debilita a un rival, sube su Ataque y puede encadenar bajas con movimientos como Triturar o Terremoto. Si no consigue la primera baja pronto, no obtiene esa ventaja.'],
    ]),
    paragraph('equipo-transicion', 'Si ya sabes que quieres dedicarte a las revanchas de gimnasio, puedes preparar una pieza a la vez: ', strong('Typhlosion con Estallido'), ' para atacar con los PS llenos, Blastoise como respaldo de Agua o un Pokémon con Viento Afín para que tus atacantes se adelanten. No necesitas subirlos de inmediato al nivel 100 para empezar a ahorrar. Si vas a invertir en crianza, decide primero para qué equipo será: un Typhlosion que entrenes ahora puede servirte después si encaja con la configuración de la ', link('introducción a las revanchas de gimnasio', GUIDE_CATALOG.gymIntro.path), '.')
  ),
  section(other,
    paragraph('metodos-cuando', 'Una vez completadas las cinco regiones, usa parte de lo ahorrado para preparar un equipo de gimnasio si quieres agilizar tus rondas. No tienes que probar todos los métodos siguientes: elige según lo que te guste y los recursos que ya tengas.'),
    list('metodos-lista', [
      [link('Gimnasios avanzados: Los seis pilares', GUIDE_CATALOG.pve.path), '. Una estrategia para cuando ya tengas experiencia en dobles y puedas preparar un equipo especializado.'],
      [strong('Alto Mando (ligas).'), ' También tiene revanchas. Existen equipos y estrategias comunitarias para ellas, pero son combates más exigentes y el gasto en consumibles puede reducir las ganancias.'],
      [strong('Rojo (Red).'), ' Es una revancha de posjuego en el Monte Plateado. Déjala para cuando hayas completado las ligas y la Pokédex Nacional con Pokémon registrados como capturas propias (EO).'],
      [strong('Ditto, Moneda Amuleto y Piedraeterna.'), ' Para vender Ditto necesitas un equipo de captura y Poké Balls. Para buscar Monedas Amuleto y Piedraeternas, puedes usar Pokémon con Cacheo y Ladrón para localizar y conseguir objetos equipados por salvajes. Los precios y las comisiones del GTL afectan lo que te queda.'],
      [strong('PvP.'), ' Las victorias en el emparejamiento pueden dar Puntos de Batalla y otras recompensas. Requiere aprender a competir y no ofrece una ganancia fija.'],
      [strong('Flipping y sniping en el GTL.'), ' Puedes empezar pronto a observar precios. El flipping consiste en comprar para revender más caro; el sniping busca anuncios especialmente baratos antes de que otro jugador los compre. Operar requiere capital y no garantiza vender con beneficio después de comisiones.'],
    ]),
    paragraph('metodos-cierre', 'Si aún te quedan regiones, quédate con lo simple: gana algunas revanchas, guarda parte del premio y sigue avanzando. No tienes que gastar para empezar a ahorrar.')
  ),
];

export const FARMING_BASICS_FOOTER: readonly GuideBlock[] = [
  { kind: 'heading', id: 'fuentes-titulo', level: 2, runs: [plain('Fuentes')] },
  paragraph('fuentes-fecha', 'Consulta: ', { text: '28 de noviembre de 2026', marks: [{ kind: 'time', datetime: '2026-11-28' }] }, '.'),
  list('fuentes-lista', [
    [link('PokeMMO Support: revanchas de entrenadores y líderes', 'https://support.pokemmo.com/knowledgebase/article/trainer-and-gym-leader-rematches')],
    [link('PokeMMO Support: requisitos y comisiones del GTL', 'https://support.pokemmo.com/knowledgebase/article/the-gtl-system')],
    ['MMOBreeder: ', link('Gyarados', 'https://mmobreeder.com/es/pokemon/gyarados'), ', ', link('Starmie', 'https://mmobreeder.com/es/pokemon/starmie'), ', ', link('Krookodile', 'https://mmobreeder.com/es/pokemon/krookodile'), ' y ', link('métodos para ganar dinero', 'https://mmobreeder.com/es/guides/money-making'), '.'],
    [link('MMOBreeder: Pokémon salvajes que pueden llevar Piedraeterna', 'https://mmobreeder.com/es/items/everstone')],
    [link('PokeMMO: recompensas del emparejamiento PvP', 'https://forums.pokemmo.com/index.php?/topic/120437-pokemmo-dev-blog-9000-upcoming-content-changes-for-pvp/')],
    [link('Tsinna: estrategia comunitaria de revanchas del Alto Mando', 'https://forums.pokemmo.com/index.php?/topic/196709-tsinna-e4-rerun-20-an-in-depth-guide-to-elite-4-reruns-post-nerf/')],
  ]),
];
