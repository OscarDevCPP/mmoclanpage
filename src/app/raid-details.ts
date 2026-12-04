import type { GuideNoteTone, InlineRun } from './guide-content';
import { raidTerm } from './raid-glossary';
import type { RaidId } from './raid-catalog';

interface RaidGuideNote {
  readonly title: string;
  readonly body: string;
  readonly tone: GuideNoteTone;
}

interface RaidDetails {
  readonly summary: string;
  readonly opening: readonly [string, string];
  readonly location: string;
  readonly mechanics: readonly (string | readonly InlineRun[])[];
  readonly strategy: string;
  readonly alternatives: readonly { title: string; url: string; context: string }[];
  readonly references?: readonly { title: string; url: string; contribution: string }[];
  readonly preparation?: string;
  readonly preparationNote?: RaidGuideNote;
  readonly mechanicsNote?: RaidGuideNote;
  readonly credit: string;
  readonly written: string;
  readonly crosscheck: string;
  readonly crosscheckLabel?: string;
  readonly video: string;
  readonly videoLabel: string;
  readonly videoContribution: string;
  readonly notes: Readonly<Partial<Record<number, string>>>;
  readonly targets: Readonly<Partial<Record<number, Readonly<Partial<Record<number, string>>>>>>;
}

export const RAID_DETAILS: Readonly<Record<RaidId, RaidDetails>> = {
  heatran: {
    summary: 'La estrategia de iPhobos: Tierra al inicio y lluvia para cerrar en nueve turnos.',
    opening: ['El Link abre con Weavile, que roba los Restos de Heatran mientras tres Nidoking abren con Tierra Viva. En el tercer turno, dos Xatu usan Despejar mientras los dos Espeon atacan con Poder Oculto de tipo Tierra.', 'A partir del cuarto turno, Rotom Lavado pone Pantalla de Luz y Pelipper activa la lluvia al entrar. Flygon mantiene la presión con Tierra Viva mientras los atacantes de Agua toman el relevo. Whimsicott usa Llanto Falso en el séptimo turno y tres Kingdra cierran con Salmuera en el noveno.'],
    location: 'La raid está en la Montaña Dura (Stark Mountain), en Sinnoh. Antes de salir, termina la historia secundaria de la montaña y asegúrate de poder usar Fuerza, Golpe Roca y Treparrocas.',
    mechanics: ['El magma quema y causa daño a los Pokémon que pisan el suelo. Sigue el turno de Despejar: la lluvia no reemplaza esa acción.', 'Heatran coloca Trampa Rocas y acaba resistiendo mejor los ataques de Tierra. Pelipper y Politoed ponen lluvia con Llovizna para apoyar el tramo de Agua; no adelantes el cambio de Pokémon.'],
    strategy: 'iPhobos — nueve turnos', credit: 'iPhobos, a partir de una estrategia de JinxedBoon. Objetos y secuencia de P2 aportados por Black Talon [URSS].',
    alternatives: [{ title: 'Ashen Core — Dig 4.0 (inglés)', url: 'https://docs.google.com/document/d/1Z7pI6NgbHrSIhyShxyJS1XIrTfZhwKQCkZz9pioZ4UA/edit', context: 'Si su Link prefiere esquivar Rugido con Excavar, aquí están los equipos, velocidades y reinicios de Dig 4.0.' }, { title: 'Octillery Strat — guía de la comunidad (inglés)', url: 'https://docs.google.com/document/d/1iZ0YhbEQntdbdRrBzSGR3PLiYkZSc0P962_3N_dnc_E/mobilebasic', context: 'Usa Octillery con Ventosas para aguantar Rugido. El documento también incluye una variante de prueba.' }],
    written: 'https://es.scribd.com/document/990522841/GUIA-DE-HEATRAN', crosscheck: 'https://mmobreeder.com/es/raids/heatran',
    references: [{ title: 'Tabla Linfa (MMOBreeder)', url: 'https://mmobreeder.com/es/items/splash-plate', contribution: 'Referencia del objeto Tabla Linfa para los sets de la estrategia.' }, { title: 'Hidrochorro (MMOBreeder)', url: 'https://mmobreeder.com/es/moves/water-sport', contribution: 'Referencia del movimiento de estado que Pelipper usa en el cuarto turno.' }],
    video: 'https://www.youtube.com/watch?v=kIajKkwFiZM', videoLabel: 'Dig 4.0 en vídeo — Th3_Fastest (inglés, estrategia alternativa)',
    videoContribution: 'La descripción del autor indica que esta variante admite dos posibles acompañantes del jefe.',
    preparation: 'Para Nidoking, la guía da dos opciones de naturaleza: Modesta o Miedosa. No fija un mínimo de Velocidad ni distingue entre puestos.',
    preparationNote: { tone: 'warning', title: 'Mantengan el orden de los equipos', body: 'Respeten P1–P4 y el orden de los Pokémon dentro de cada equipo. Cambiarlos puede hacer que Heatran reaccione de otra forma.' },
    notes: { 1: 'Weavile de P1 entra sin objeto para robar los Restos de Heatran.', 4: 'Pelipper activa Llovizna al entrar y usa Hidrochorro, un movimiento de estado que debilita el Fuego. No es Hidrobomba.', 9: 'P2 ya no tiene Pokémon disponibles y no actúa. Los otros tres puestos usan Salmuera.' },
    targets: { 1: { 1: 'Heatran (robar sus Restos)' }, 7: { 2: 'Heatran' } },
  },
  cresselia: {
    summary: 'Combo Latino V2: cuatro Bisharp para abrir y 12 turnos de referencia.',
    opening: ['En esta raid no basta con elegir un ataque eficaz. Cresselia cambia las reglas a medida que pierde PS: primero toca alternar golpes físicos y especiales, y más adelante hay que alternar también el tipo de los ataques.', 'El Link abre con cuatro Bisharp usando Golpe Bajo. Después, el Link reparte el daño entre atacantes físicos y especiales y usa a las Blissey para aguantar mientras Espacio Raro altera el orden de combate. Antes de preparar el equipo, comparen las velocidades y la posición de cada Pokémon.'],
    location: 'La raid está en Isla Plenilunio (Fullmoon Island), en Sinnoh. Se llega en barco desde Ciudad Canal.',
    mechanics: ['La Atadura Espejo vincula Pokémon de la misma especie: si cae uno, pueden caer los demás, incluso si están fuera del campo.', 'Alrededor del 75 % de PS, alternen ataques físicos y especiales. Alrededor del 50 %, eviten también repetir el tipo de daño en golpes consecutivos. Los movimientos de estado no se cuentan en la alternancia de físico y especial.', 'Espacio Raro se activa alrededor del 65 % de PS y permanece hasta el final. A partir de ahí, entre movimientos de la misma prioridad, los Pokémon más lentos actúan primero.'],
    strategy: 'Combo Latino V2', credit: 'Kriptonito, Kalfff, Rockerito y PAXPO, a partir del equipo chino de la primera victoria. Ackoo SweetGamer y Zzudo colaboraron en la actualización del 9 de noviembre de 2025.',
    alternatives: [{ title: 'The Three Musketeers v2.1 — foro de PokeMMO (inglés)', url: 'https://forums.pokemmo.com/index.php?/topic/194414-updated-cresselia-raid-guide-the-three-musketeers/', context: 'Abre con Hippowdon, Weavile, Breloom y Xatu en lugar de los cuatro Bisharp de Combo Latino.' }],
    written: 'https://adefz5ds.github.io/PokeMMO-Guides-Hub/guides/raid-cresselia.html', crosscheck: 'https://adefz5ds.github.io/PokeMMO-Guides-Hub/docs/guia-raid-cresselia.pdf',
    crosscheckLabel: 'Combo Latino V2 en PDF (15 de marzo de 2026)',
    video: 'https://www.youtube.com/watch?v=AvmnNLs-CWw', videoLabel: 'Combo Latino en vídeo — PAXPO (español; para sets y turnos, usa el PDF V2)',
    videoContribution: 'El autor atribuye la estrategia a un trabajo conjunto de cuatro creadores; para los sets y turnos de V2, usa el PDF de esta guía.',
    references: [{ title: 'Vídeo de Ackoo SweetGamer enlazado en el PDF', url: 'https://www.youtube.com/watch?v=38hsfhJgR7Q', contribution: 'Vídeo enlazado por el PDF de Combo Latino V2.' }, { title: 'Pokédex de PokeMMO: habilidades de Gothitelle (inglés)', url: 'https://mmobreeder.com/pokemon/gothitelle', contribution: 'Referencia de las habilidades de Gothitelle, que participa en la estrategia.' }, { title: 'Icono de Póliza de Tipo (MMOBreeder)', url: 'https://mmobreeder.com/es/items/type-policy', contribution: 'Referencia visual del icono de Póliza de Tipo para las fichas.' }, { title: 'Icono de Manto Encubierto (MMOBreeder)', url: 'https://mmobreeder.com/es/items/covert-mantle', contribution: 'Referencia visual del icono de Manto Encubierto para las fichas.' }],
    preparation: 'En el apartado «Velocidades» del PDF V2 puedes ver en qué orden debe actuar cada Pokémon.',
    preparationNote: { tone: 'warning', title: 'Antes de entrenar a Gengar de P4', body: 'El reparto del PDF suma 512 EV, pero el máximo es 510. Revisa la nota de su ficha antes de copiarlo.' },
    notes: { 4: 'P1 y P4 usan Seducción sobre objetivos distintos. No mandes ambas a Cresselia.', 6: 'Si Krookodile de P3 sigue en pie, usa Buena Baza. Si cayó por un crítico, entra Blissey con Movimiento Sísmico; coordinen el orden bajo Espacio Raro.', 8: 'El último ataque del tramo de Blissey debe ser Movimiento Sísmico para preparar el turno de Gothitelle. Si las Blissey duran un turno más, P1 usa Deseo y P3 usa Tóxico.', 12: 'Es el cierre previsto; Bronzong de P3 queda como respaldo si el combate se alarga. La fuente indica llevar Chaleco Asalto en Snorlax.' },
    targets: { 4: { 1: 'Cresselia', 4: 'Lilligant' } },
  },
  meloetta: {
    summary: 'Cuatro especies participan en el Concierto antes del cierre con Slowbro.',
    opening: ['El combate contra Meloetta gira en torno a dos momentos: el Concierto y el cambio a Forma Danza. Para pasar el primero, cada jugador aporta un Pokémon distinto que use un movimiento de sonido.', 'Después de los ataques de sonido, el Link cambia el ritmo con Espacio Raro. Al final, los Slowbro aprovechan los aumentos de características. Cada Slowbro entra con un papel distinto.'],
    location: 'La raid está en Pueblo Biscuit (Anville Town), en Teselia. El tren sale desde Ciudad Mayólica.',
    mechanics: ['En el Concierto deben intervenir cuatro especies diferentes con movimientos de sonido. Dos Pokémon pueden usar el mismo movimiento; lo que no se puede repetir es la especie.', 'El Tempo y Espacio Raro cambian el orden de las acciones. Los Slowbro copian las mejoras con Más Psique.'],
    strategy: 'Starfall optimizada', credit: 'AYYA, MOVE, ASUS, iboki y gsboading; revisión de RogueMaster (Phoebe) y Nhien; guía de Pykerus y PAXPO.',
    alternatives: [{ title: 'Starfall V2 (Horney Moon) — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Ficha fechada el 8 de marzo de 2026. En Raids → Meloetta encontrarás el guion y los PokéPastes de cada puesto para esa versión.' }],
    written: 'https://drive.google.com/file/d/1Z0EYmFpaU-v12VNT249Fe1uW5NG8uin2/view', crosscheck: 'https://tomato-lettuce-37en.squarespace.com/guides/meloetta-starfall-strat',
    crosscheckLabel: 'Guía de Starfall en inglés',
    video: 'https://www.youtube.com/watch?v=16BrZRQ4MRE', videoLabel: 'Starfall V3 en vídeo — PerdoMMo (español, otra variante)',
    videoContribution: 'La descripción enlaza un documento de preparación de los Pokémon y atribuye la estrategia a xPhobos.',
    preparationNote: { tone: 'warning', title: 'Cada Slowbro tiene su propia Velocidad', body: 'Revisa el Slowbro de tu puesto antes de criarlo o comprarlo. Usar el set de otro puesto puede cambiar quién actúa primero.' },
    notes: { 1: 'Mr. Mime pasa su Pañuelo Elegido a Chimecho. Reinicien si Meloetta ataca a Jirachi en vez de a Raichu.', 2: 'Reinicien si Krookodile se golpea a sí mismo por la confusión de Chimecho.', 3: 'Es el turno del Concierto. Reinicien si Jirachi no cae en dos Rayos Carga de Meloetta.', 4: 'Último Lugar contrarresta el Tempo. Reinicien si Escavalier de P2 se debilita.', 5: 'Reinicien si Meloetta no cambia de forma con al menos +4 de Ataque Especial.', 6: 'Reinicien si cae Reuniclus. El objeto que lanza Dusclops es la Llamasfera.', 9: 'Meloetta debería atacar al Slowbro de P4.' },
    targets: { 1: { 2: 'Chimecho' }, 4: { 1: 'Meloetta' }, 6: { 1: 'Meloetta', 2: 'Meloetta' }, 7: { 2: 'Meloetta' }, 9: { 3: 'Slowbro de P2', 4: 'Slowbro de P3' }, 10: { 2: 'Cualquiera' } },
  },
  cobalion: {
    summary: 'Fuego bajo el sol, seguido de Espacio Raro y Gravedad.',
    opening: ['La primera parte de esta raid es una carrera por hacer daño bajo el sol sin que los refuerzos desarmen el equipo. Cuando Cobalion empieza a cambiar el ritmo del combate, atacar fuerte ya no basta: hay que preparar el campo.', 'Reuniclus coloca Espacio Raro y Gravedad para que los Ampharos puedan encadenar Onda Certera. Los Empoleon entran para el cierre. Si tu puesto prepara el campo, tu acción tiene que salir antes que los golpes que dependen de ella.'],
    location: 'La raid está en la Estancia Orientación (Guidance Chamber), dentro de Cueva Loza, en Teselia.',
    mechanics: [[{ text: 'Los ', marks: [] }, raidTerm('adds', 'adds'), { text: ' reciben ', marks: [] }, raidTerm('boost', 'boosts'), { text: ' durante la raid. El sol ayuda a la apertura, pero Cobalion puede invocar lluvia.', marks: [] }], 'Levitón dificulta el daño de Tierra; Gravedad lo contrarresta y ayuda a que Onda Certera no falle. Por eso Gravedad tiene que salir antes de Onda Certera.'],
    strategy: 'GOAT of All Time', credit: 'Jejgunz y The Council; mantenida por TFastest, Chaz, Jejgunz y Alde.',
    alternatives: [{ title: 'Council Cobalion Strat — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Es el plan de Espacio Raro que CALLMESENSEIX añadió al foro el 23 de febrero de 2026. Abre con Typhlosion y usa a Heatran desde el segundo turno; GOAT of All Time abre con Darmanitan. En Raids → Cobalion encontrarás los turnos y los PokéPastes de Council.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/cobalion-goat-of-all-time-strat', crosscheck: 'https://mmobreeder.com/es/raids/cobalion',
    references: [{ title: 'Hilo de Cobalion: Council y la estrategia de Gastrodon — CALLMESENSEIX', url: 'https://forums.pokemmo.com/index.php?/topic/196360-cobalion-raid-guide/', contribution: 'Recoge estrategias alternativas de Council y Gastrodon para Cobalion.' }],
    video: 'https://www.youtube.com/watch?v=QPwoUsN4Z_4', videoLabel: 'La raid de Cobalion en vídeo — PaludaGameplays (español)',
    videoContribution: 'La descripción enumera los primeros turnos con Fuego Fatuo, Pantalla de Luz y Viento Afín.',
    notes: { 1: 'Sequía de Ninetales establece el sol para la apertura.', 3: 'Nidoking debe actuar después del Empoleon rival. Reuniclus pone Espacio Raro al final; Whimsicott pasa la Llamasfera a Cobalion.', 4: 'Reuniclus debe usar Gravedad antes que los Ampharos.', 8: 'Si Cobalion sobrevive, P4 cierra con Ferrothorn en el turno siguiente.', 9: 'Solo si Cobalion sigue en pie. Ferrothorn usa Protección para aguantar mientras Punta Acero y el Casco Dentado desgastan a Cobalion cuando hace contacto.' },
    targets: { 3: { 3: 'Cobalion (entregar Llamasfera)' }, 8: { 4: 'Cobalion' } },
  },
  terrakion: {
    summary: 'Alterna tipos y pasa los aumentos de un Claydol a otro.',
    opening: ['Terrakion se va acostumbrando al tipo de ataque que recibe. Si los cuatro insisten con el mismo tipo, cada golpe rinde menos; por eso esta raid requiere coordinar tanto el daño como los turnos de preparación.', 'Poliwrath usa Tambor para subir su Ataque. Los Claydol copian y reparten ese aumento, y el equipo cambia de atacante para no insistir con un solo tipo. Fíjate en los objetivos: algunas acciones van dirigidas a tus compañeros y otras a un refuerzo, no a Terrakion.'],
    location: 'La raid está en la Cámara de Pruebas (Trial Chamber), dentro de Calle Victoria de Teselia. La ruta de abajo empieza por el lado de la Liga Pokémon.',
    mechanics: ['Cuanto más insistas con un mismo tipo de ataque, menos daño harás con ese tipo. Respeta la variedad de golpes de la secuencia.', [{ text: 'Terrakion usa tormenta de arena y una ráfaga de acciones prioritarias. Si vas de ', marks: [] }, raidTerm('support', 'support'), { text: ', respeta el turno de las pantallas y los movimientos defensivos.', marks: [] }]],
    strategy: 'Lucid Clay', credit: 'Jejgunz, Chaz, Veldmuus y Rainer (The Council).',
    alternatives: [{ title: 'Sword in Stone 1.1 — Dreamchaser (inglés)', url: 'https://docs.google.com/document/d/1GmwttxgJZXnbyrI396KYah1R2wYWtuuHPs9iQhm2c_w/mobilebasic', context: 'El historial incluye cambios del 22 de marzo de 2026. Es la ruta que usaron en la carrera por la primera victoria. Sus autores advierten que no siempre sale igual.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/terrakion-lucid-clay-strat', crosscheck: 'https://mmobreeder.com/es/raids/terrakion',
    references: [{ title: 'Hilo de Terrakion: Sword in Stone — CALLMESENSEIX', url: 'https://forums.pokemmo.com/index.php?/topic/196362-terrakion-raid-guide/', contribution: 'Referencia de Sword in Stone, una estrategia alternativa para Terrakion.' }],
    video: 'https://www.youtube.com/watch?v=hyYp0M570E8', videoLabel: 'Lucid Clay — Th3_Fastest (inglés)',
    videoContribution: 'La descripción remite al documento escrito de la estrategia, como complemento de la referencia audiovisual.',
    notes: { 3: 'Jirachi deja preparado Deseo para el Claydol del mismo puesto en el turno siguiente.', 4: 'Poliwrath debe actuar primero. Cambia Fuerza de P4 va a Stoutland, no a Terrakion.', 5: 'Los Claydol copian los aumentos de sus compañeros. Fíjate a cuál debe apuntar el de tu puesto.', 6: 'Claydol de P4 debe actuar primero bajo Espacio Raro para establecer Gravedad.', 9: 'Último Lugar deja que Gallade coloque Espacio Raro antes de que actúe Terrakion.', 12: 'Aquí suele terminar el combate. Si Terrakion aguanta, pasa al turno siguiente.', 13: 'Solo si Terrakion sigue en pie.', 14: 'Último remate previsto para P1.' },
    targets: { 4: { 2: 'Poliwrath de P1', 4: 'Stoutland' }, 5: { 1: 'Claydol de P2', 3: 'Claydol de P2' }, 9: { 1: 'Terrakion' }, 11: { 3: 'Un compañero atacante' }, 12: { 3: 'Un compañero atacante' }, 13: { 3: 'Un compañero atacante' } },
  },
  virizion: {
    summary: 'Lee las pantallas y la efectividad antes de atacar.',
    opening: ['Virizion cambia las reglas a mitad del combate: un ataque que normalmente le haría mucho daño puede perder eficacia cuando se invierten los tipos. Además, levanta pantallas que el Link tiene que quitar antes de seguir golpeando.', 'El Link reparte el trabajo: unos Pokémon quitan las pantallas, otros aguantan los golpes y otros rematan. Quienes quitan las pantallas deben hacerlo antes de que ataquen los que más daño hacen.'],
    location: 'La raid está en el Claro Reflexión (Rumination Field), dentro del Bosque Azulejo, en Teselia.',
    mechanics: ['Virizion suele actuar antes que tu equipo; la estrategia usa Pokémon con Despiste y la Velocidad prevista para actuar a tiempo.', 'La efectividad pasa de normal a invertida en una fase. Usa Demolición en los turnos del plan para romper sus pantallas.'],
    mechanicsNote: { tone: 'info', title: 'Mira la efectividad antes de atacar', body: 'Si el combate se desvía, fíjate en si la pantalla marca la efectividad como normal o invertida antes de elegir un ataque.' },
    strategy: 'Bird Up 3.0', credit: 'Jejgunz y The Council.',
    alternatives: [{ title: 'Bird Up 2.0 — Jejgunz (inglés)', url: 'https://docs.google.com/document/d/1mSEyNFDYefii9D0Ep3HuqbGqdvt5dGB-JngnOiDyGsw/mobilebasic', context: 'Versión anterior a la de esta guía, recogida en el foro de PokeMMO en marzo de 2026. El documento trae sus propios sets, turnos y alternativas de equipo.' }],
    written: 'https://docs.google.com/document/d/1qhd2Pye53d5CVbBzw4BETMieT84Cc8Pq5cpLsLLjA1Y/edit', crosscheck: 'https://mmobreeder.com/es/raids/virizion',
    references: [{ title: 'Bird Up 3.0 — traducción de HexTusk (publicación en su perfil del foro)', url: 'https://forums.pokemmo.com/index.php?%2Fprofile%2F475734-hextusk%2F=&%2Fprofile%2F475734-hextusk%2Fcontent%2Fpage%2F9%2F=&all_activity=1', contribution: 'Traducción de la estrategia Bird Up 3.0 publicada en el perfil de HexTusk.' }],
    video: 'https://www.youtube.com/watch?v=_rZYqPWNNy0', videoLabel: 'Bird Up 3.0 — Jejgunz (demostración enlazada por el autor)',
    videoContribution: 'En la descripción, el autor comenta que optó por no usar Excavar al final para evitar el tiempo de espera.',
    notes: { 4: 'Los Skarmory se debilitan; no hay movimiento que pulsar.', 8: 'La caída de los Gliscor de P1 y P2 está prevista. Si Virizion se desvía hacia el de P3, revisen su reparto antes de volver a entrar.', 12: 'Excavar golpea automáticamente: no vuelvas a seleccionarlo.', 14: 'Los Garchomp completan el Excavar del turno anterior.', 15: 'Si llegan a este turno, Excavar no es obligatorio: el daño de Casco Dentado y Piel Tosca termina el combate.' },
    targets: { 1: { 3: 'Virizion (entregar Llamasfera)' }, 8: { 3: 'Virizion' }, 9: { 1: 'Virizion' } },
  },
};
