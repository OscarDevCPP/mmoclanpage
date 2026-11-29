import type { InlineRun } from './guide-content';
import { raidTerm } from './raid-glossary';
import type { RaidId } from './raid-catalog';

interface RaidDetails {
  readonly summary: string;
  readonly location: string;
  readonly mechanics: readonly (string | readonly InlineRun[])[];
  readonly strategy: string;
  readonly alternatives: readonly { title: string; url: string; context: string }[];
  readonly credit: string;
  readonly written: string;
  readonly crosscheck: string;
  readonly video: string;
  readonly videoLabel: string;
  readonly notes: Readonly<Partial<Record<number, string>>>;
  readonly targets: Readonly<Partial<Record<number, Readonly<Partial<Record<number, string>>>>>>;
}

export const RAID_DETAILS: Readonly<Record<RaidId, RaidDetails>> = {
  heatran: {
    summary: 'El magma castiga a los Pokémon que tocan el suelo. El equipo abre con Tierra y termina con Agua bajo la lluvia.',
    location: 'Monte Desolación (Stark Mountain), Sinnoh. Termina la historia secundaria del monte y lleva acceso a Fuerza, Golpe Roca y Treparrocas. La guía escrita incluye un recorrido hasta la entrada.',
    mechanics: ['El magma quema y desgasta a los Pokémon en tierra. No lo trates como un simple cambio de clima.', 'Heatran coloca Trampa Rocas y acaba resistiendo mejor los ataques de Tierra. El plan usa Despejar y pasa a ataques de Agua; vigila si se pierde la lluvia.'],
    strategy: 'Ashen Core — Dig 4.0', credit: 'Comunidad china; Le Council (Alde, Hydrophobia, Raph y Maindev).',
    alternatives: [{ title: 'Octillery Strat — guía de la comunidad (inglés)', url: 'https://docs.google.com/document/d/1iZ0YhbEQntdbdRrBzSGR3PLiYkZSc0P962_3N_dnc_E/mobilebasic', context: 'No indica fecha de revisión. Usa Octillery con Ventosas para resistir Rugido y presenta por separado una variante de prueba.' }],
    written: 'https://docs.google.com/document/d/1Z7pI6NgbHrSIhyShxyJS1XIrTfZhwKQCkZz9pioZ4UA/edit', crosscheck: 'https://mmobreeder.com/es/raids/heatran',
    video: 'https://www.youtube.com/watch?v=kIajKkwFiZM', videoLabel: 'Dig 4.0 — Th3_Fastest (inglés)',
    notes: { 1: 'Reinicien si el refuerzo inicial no es Charizard ni Magmar o si cae el Flygon de P2.', 4: 'Los Pokémon que usaron Excavar el turno anterior ya están bajo tierra: el golpe se resuelve sin pulsarlo de nuevo.', 5: 'Preparen el tramo de Agua. Usen Rotom Lavado (la forma de la lavadora) y respeten la velocidad relativa de ambos Rotom.', 8: 'Si Tormenta de Magma quitó la lluvia al final del turno anterior, Pelipper de P3 debe volver a establecerla.' },
    targets: { 1: { 1: 'Heatran (robar sus Restos)' }, 8: { 1: 'Heatran' } },
  },
  cresselia: {
    summary: 'Las especies repetidas pueden caer juntas. El grupo debe coordinar la categoría y el orden de los ataques.',
    location: 'Isla Plenilunio (Fullmoon Island), Sinnoh. Desde Ciudad Canal (Canalave City), habla con el PNJ cerca de la casa del marinero y viaja en barco a la isla.',
    mechanics: ['Con Vínculo Espejo, si un Pokémon cae, pueden caer con él los de la misma especie de su lado. No cambies la resistencia de un Bisharp sin consultar la estrategia.', 'En una fase Cresselia exige alternar ataques físicos y especiales; la regla cambia más adelante. El orden real lo determinan la prioridad, la Velocidad y Espacio Raro.'],
    strategy: 'The Three Musketeers v2.1', credit: 'Cadoiz, RogueMaster (Phoebe), Th3Fastest y OhKaibaBoy.',
    alternatives: [{ title: 'Cresselia V2 en 12 turnos — PokeMMO Guides Hub (español)', url: 'https://adefz5ds.github.io/PokeMMO-Guides-Hub/guides/raid-cresselia.html', context: 'Actualizada el 15 de marzo de 2026. Tiene sus propios sets y abre con cuatro Bisharp; no es una revisión de The Three Musketeers.' }],
    written: 'https://forums.pokemmo.com/index.php?/topic/194414-updated-cresselia-raid-guide-the-three-musketeers/', crosscheck: 'https://mmobreeder.com/es/raids/cresselia',
    video: 'https://www.youtube.com/watch?v=t_CY_8829pU', videoLabel: 'The Three Musketeers — Th3_Fastest (revisión del vídeo no confirmada)',
    notes: { 2: 'La caída de Hippowdon está prevista. Los tres Bisharp usan Golpe Bajo.', 4: 'No confundas el orden P1–P4 con el orden de ataque: usa las velocidades de la fuente v2.1 para respetar la alternancia.', 11: 'Solo si Cresselia sigue en pie.' },
    targets: { 1: { 1: 'Cresselia' }, 7: { 3: 'Cresselia' }, 9: { 3: 'Cresselia' } },
  },
  meloetta: {
    summary: 'El Concierto pide movimientos de sonido y el cambio a Forma Danza prepara el cierre con Slowbro.',
    location: 'Anville Town, Teselia. Toma el tren a Anville desde la estación de Ciudad Mayólica (Nimbasa City) y busca allí el acceso a la raid.',
    mechanics: ['En el Concierto deben intervenir cuatro especies diferentes con movimientos de sonido. Dos especies pueden usar el mismo movimiento: lo importante es que sean Pokémon distintos.', 'El Tempo y Espacio Raro cambian el orden de las acciones. Los Slowbro copian las mejoras con Más Psique; sus velocidades no son intercambiables.'],
    strategy: 'Starfall optimizada', credit: 'AYYA, MOVE, ASUS, iboki y gsboading; revisión de RogueMaster (Phoebe) y Nhien; guía de Pykerus y PAXPO.',
    alternatives: [{ title: 'Starfall V2 (Horney Moon) — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Ficha fechada el 8 de marzo de 2026. En Raids → Meloetta encontrarás el guion y los PokéPastes de cada puesto para esa versión.' }],
    written: 'https://drive.google.com/file/d/1Z0EYmFpaU-v12VNT249Fe1uW5NG8uin2/view', crosscheck: 'https://tomato-lettuce-37en.squarespace.com/guides/meloetta-starfall-strat',
    video: 'https://www.youtube.com/watch?v=16BrZRQ4MRE', videoLabel: 'Starfall V3 — PerdoMMo (español; variante, no sustituye el guion escrito)',
    notes: { 1: 'Mr. Mime pasa su Pañuelo Elección a Chimecho. Reinicien si Meloetta ataca a Jirachi en vez de a Raichu.', 2: 'Reinicien si Krookodile se golpea a sí mismo por la confusión de Chimecho.', 3: 'Es el turno del Concierto. Reinicien si Jirachi no cae en dos Rayos Carga de Meloetta.', 4: 'Último Lugar contrarresta el Tempo. Reinicien si Escavalier de P2 se debilita.', 5: 'Reinicien si Meloetta no cambia de forma con al menos +4 de Ataque Especial.', 6: 'Reinicien si cae Reuniclus. El objeto que lanza Dusclops es la Llamasfera.', 9: 'Meloetta debería atacar al Slowbro de P4.' },
    targets: { 1: { 2: 'Chimecho' }, 4: { 1: 'Meloetta' }, 6: { 1: 'Meloetta', 2: 'Meloetta' }, 7: { 2: 'Meloetta' }, 9: { 3: 'Slowbro de P2', 4: 'Slowbro de P3' } },
  },
  cobalion: {
    summary: 'El equipo abre con sol y combina Espacio Raro y Gravedad para coordinar a los Ampharos.',
    location: 'Guidance Chamber (Estancia Orientación), Teselia. Se accede desde Cueva Loza (Mistralton Cave) por la Ruta 6; la cámara está al fondo.',
    mechanics: [[{ text: 'Los ', marks: [] }, raidTerm('adds', 'adds'), { text: ' reciben ', marks: [] }, raidTerm('boost', 'boosts'), { text: ' durante la raid. El sol ayuda a la apertura, pero Cobalion puede invocar lluvia.', marks: [] }], 'Levitón dificulta el daño de Tierra; Gravedad lo contrarresta y ayuda a que Onda Certera no falle. Cuida el orden de esos movimientos.'],
    strategy: 'GOAT of All Time', credit: 'Jejgunz y The Council; mantenida por TFastest, Chaz, Jejgunz y Alde.',
    alternatives: [{ title: 'Council Cobalion Strat — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Ficha fechada el 23 de febrero de 2026. En Raids → Cobalion encontrarás el guion y los PokéPastes de esta variante, que usa a Typhlosion en el primer turno y a Heatran a partir del segundo.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/cobalion-goat-of-all-time-strat', crosscheck: 'https://mmobreeder.com/es/raids/cobalion',
    video: 'https://www.youtube.com/watch?v=QPwoUsN4Z_4', videoLabel: 'Cobalion — PaludaGameplays (español; variante no equiparada)',
    notes: { 1: 'Sequía de Ninetales establece el sol para la apertura.', 3: 'Nidoking debe actuar después del Empoleon rival. Reuniclus pone Espacio Raro al final; Whimsicott pasa la Llamasfera a Cobalion.', 4: 'Reuniclus debe usar Gravedad antes que los Ampharos.', 8: 'Si Cobalion sobrevive, prepara el cierre con Ferrothorn de P4.', 9: 'Turno de contingencia: la quemadura remata a Cobalion si queda el margen previsto.' },
    targets: { 3: { 3: 'Cobalion (entregar Llamasfera)' }, 8: { 4: 'Cobalion' } },
  },
  terrakion: {
    summary: 'La adaptación progresiva castiga repetir tipos. La ruta cambia de atacantes y encadena mejoras entre Claydol.',
    location: 'Cueva de la Prueba (Trial Chamber), en la Calle Victoria de Teselia. Busca la cámara de Terrakion en ese tramo de la Calle Victoria, no la de otra región.',
    mechanics: ['Cuanto más insistas con un mismo tipo de ataque, menos daño harás con ese tipo. Respeta la variedad de golpes de la secuencia.', [{ text: 'Terrakion usa tormenta de arena y una ráfaga de acciones prioritarias. Si vas de ', marks: [] }, raidTerm('support', 'support'), { text: ', respeta el turno de las pantallas y los movimientos defensivos.', marks: [] }]],
    strategy: 'Lucid Clay', credit: 'Jejgunz, Chaz, Veldmuus y Rainer (The Council).',
    alternatives: [{ title: 'Sword in Stone 1.1 — Dreamchaser (inglés)', url: 'https://docs.google.com/document/d/1GmwttxgJZXnbyrI396KYah1R2wYWtuuHPs9iQhm2c_w/mobilebasic', context: 'El historial incluye cambios del 22 de marzo de 2026. Documenta la ruta de la carrera por la primera victoria; sus autores advierten que no es una opción consistente.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/terrakion-lucid-clay-strat', crosscheck: 'https://mmobreeder.com/es/raids/terrakion',
    video: 'https://www.youtube.com/watch?v=hyYp0M570E8', videoLabel: 'Lucid Clay — Th3_Fastest (inglés)',
    notes: { 3: 'Jirachi deja preparado Deseo para el Claydol del mismo puesto en el turno siguiente.', 4: 'Poliwrath debe actuar primero. Cambiafuerza de P4 va a Stoutland, no a Terrakion.', 5: 'Los Claydol copian mejoras entre compañeros. Respeta sus objetivos y velocidades.', 6: 'Claydol de P4 debe actuar primero bajo Espacio Raro para establecer Gravedad.', 9: 'Último Lugar deja que Gallade coloque Espacio Raro antes de que actúe Terrakion.', 12: 'Cierre habitual. Si Terrakion aguanta, sigue con la contingencia.', 13: 'Solo si Terrakion sigue en pie.', 14: 'Último remate previsto para P1.' },
    targets: { 4: { 2: 'Poliwrath de P1', 4: 'Stoutland' }, 5: { 1: 'Claydol de P2', 3: 'Claydol de P2' }, 9: { 1: 'Terrakion' }, 11: { 3: 'Un compañero atacante' }, 12: { 3: 'Un compañero atacante' }, 13: { 3: 'Un compañero atacante' } },
  },
  virizion: {
    summary: 'La efectividad normal se alterna con la invertida. Las pantallas y el orden de acciones marcan cuándo atacar.',
    location: 'Rumination Field (claro del Bosque Azulejo), Teselia. Busca el claro secundario dentro del bosque, separado del camino principal.',
    mechanics: ['Virizion suele actuar antes que tu equipo; la estrategia usa Pokémon con Despiste y la Velocidad prevista para actuar a tiempo.', 'La efectividad pasa de normal a invertida en una fase. Las fuentes no coinciden en la cadencia: guíate por el estado en pantalla. Usa Demolición en los turnos del plan para romper sus pantallas.'],
    strategy: 'Bird Up 3.0', credit: 'Jejgunz y The Council.',
    alternatives: [{ title: 'Bird Up 2.0 — Jejgunz (inglés)', url: 'https://docs.google.com/document/d/1mSEyNFDYefii9D0Ep3HuqbGqdvt5dGB-JngnOiDyGsw/mobilebasic', context: 'Versión anterior a la de esta guía, recogida en el foro de PokeMMO en marzo de 2026. El documento trae sus propios sets, turnos y alternativas de equipo.' }],
    written: 'https://docs.google.com/document/d/1qhd2Pye53d5CVbBzw4BETMieT84Cc8Pq5cpLsLLjA1Y/edit', crosscheck: 'https://mmobreeder.com/es/raids/virizion',
    video: 'https://www.youtube.com/watch?v=_rZYqPWNNy0', videoLabel: 'Bird Up 3.0 — Jejgunz (demostración enlazada por el autor)',
    notes: { 4: 'Los Skarmory se debilitan; no hay movimiento que pulsar.', 8: 'La caída de los Gliscor de P1 y P2 está prevista. Si Virizion se desvía hacia el de P3, revisen su reparto antes de volver a entrar.', 12: 'Excavar impacta sin volver a pulsar el movimiento.', 14: 'Los Garchomp completan el Excavar del turno anterior.' },
    targets: { 1: { 3: 'Virizion (entregar Llamasfera)' }, 8: { 3: 'Virizion' }, 9: { 1: 'Virizion' } },
  },
};
