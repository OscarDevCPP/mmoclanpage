import type { InlineRun } from './guide-content';
import { raidTerm } from './raid-glossary';
import type { RaidId } from './raid-catalog';

interface RaidDetails {
  readonly summary: string;
  readonly opening: readonly [string, string];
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
    summary: 'Del magma a la lluvia: una raid de Tierra y Agua.',
    opening: ['La pelea contra Heatran tiene dos partes. Al principio, el magma desgasta a los Pokémon que están en el suelo. Más adelante, Heatran empieza a resistir mejor los golpes de tipo Tierra, así que seguir atacando igual deja de rendir.', 'En Ashen Core — Dig 4.0, el Link abre con ataques de Tierra y aprovecha Excavar para esquivar Rugido. Después limpia el campo y pone lluvia para rematar con ataques de Agua. La clave es coordinar ese cambio: no todos cambian de Pokémon ni atacan a la vez.'],
    location: 'La entrada está en la Montaña Dura (Stark Mountain), en Sinnoh. Antes de salir, termina la historia secundaria de la montaña y asegúrate de poder usar Fuerza, Golpe Roca y Treparrocas. La guía original muestra el camino hasta la entrada.',
    mechanics: ['El magma quema y causa daño a los Pokémon que pisan el suelo. No se quita con Danza Lluvia: sigue los turnos de Despejar.', 'Heatran coloca Trampa Rocas y acaba resistiendo mejor los ataques de Tierra. El plan usa Despejar y pasa a ataques de Agua; vigila si se pierde la lluvia.'],
    strategy: 'Ashen Core — Dig 4.0', credit: 'Comunidad china; Le Council (Alde, Hydrophobia, Raph y Maindev).',
    alternatives: [{ title: 'Octillery Strat — guía de la comunidad (inglés)', url: 'https://docs.google.com/document/d/1iZ0YhbEQntdbdRrBzSGR3PLiYkZSc0P962_3N_dnc_E/mobilebasic', context: 'No indica fecha de revisión. Usa Octillery con Ventosas para resistir Rugido y presenta por separado una variante de prueba.' }],
    written: 'https://docs.google.com/document/d/1Z7pI6NgbHrSIhyShxyJS1XIrTfZhwKQCkZz9pioZ4UA/edit', crosscheck: 'https://mmobreeder.com/es/raids/heatran',
    video: 'https://www.youtube.com/watch?v=kIajKkwFiZM', videoLabel: 'Dig 4.0 — Th3_Fastest (inglés)',
    notes: { 1: 'Reinicien si el refuerzo inicial no es Charizard ni Magmar o si cae el Flygon de P2.', 4: 'Los Pokémon que usaron Excavar el turno anterior ya están bajo tierra: el golpe se resuelve sin pulsarlo de nuevo.', 5: 'Preparen el tramo de Agua. Usen Rotom Lavado (la forma de la lavadora) y respeten la velocidad relativa de ambos Rotom.', 8: 'Si Tormenta de Magma quitó la lluvia al final del turno anterior, Pelipper de P3 debe volver a establecerla.' },
    targets: { 1: { 1: 'Heatran (robar sus Restos)' }, 8: { 1: 'Heatran' } },
  },
  cresselia: {
    summary: 'Una raid donde importa tanto qué atacas como cuándo lo haces.',
    opening: ['Con Cresselia, repetir Pokémon puede costarle varios miembros al Link de golpe. Además, hay una fase en la que no basta con elegir un ataque eficaz: el equipo tiene que alternar golpes físicos y especiales en el orden correcto.', 'The Three Musketeers v2.1 aprovecha a tres Bisharp al principio y luego reparte el daño entre atacantes físicos y especiales. Antes de entrar, comparen la Velocidad de sus Pokémon: el orden en que están escritos los puestos no es el orden en que atacan.'],
    location: 'La raid está en Isla Plenilunio (Fullmoon Island), en Sinnoh. Ve a Ciudad Canal y habla con el personaje cerca de la casa del marinero para tomar el barco.',
    mechanics: ['Con Vínculo Espejo, si un Pokémon cae, pueden caer con él los de la misma especie de su lado. No cambies la resistencia de un Bisharp sin consultar la estrategia.', 'En una fase Cresselia exige alternar ataques físicos y especiales; la regla cambia más adelante. El orden real lo determinan la prioridad, la Velocidad y Espacio Raro.'],
    strategy: 'The Three Musketeers v2.1', credit: 'Cadoiz, RogueMaster (Phoebe), Th3Fastest y OhKaibaBoy.',
    alternatives: [{ title: 'Cresselia V2 en 12 turnos — PokeMMO Guides Hub (español)', url: 'https://adefz5ds.github.io/PokeMMO-Guides-Hub/guides/raid-cresselia.html', context: 'Actualizada el 15 de marzo de 2026. Tiene sus propios sets y abre con cuatro Bisharp; no es una revisión de The Three Musketeers.' }],
    written: 'https://forums.pokemmo.com/index.php?/topic/194414-updated-cresselia-raid-guide-the-three-musketeers/', crosscheck: 'https://mmobreeder.com/es/raids/cresselia',
    video: 'https://www.youtube.com/watch?v=t_CY_8829pU', videoLabel: 'The Three Musketeers — Th3_Fastest (revisión del vídeo no confirmada)',
    notes: { 2: 'La caída de Hippowdon está prevista. Los tres Bisharp usan Golpe Bajo.', 4: 'No confundas el orden P1–P4 con el orden de ataque: usa las velocidades de la fuente v2.1 para respetar la alternancia.', 11: 'Solo si Cresselia sigue en pie.' },
    targets: { 1: { 1: 'Cresselia' }, 7: { 3: 'Cresselia' }, 9: { 3: 'Cresselia' } },
  },
  meloetta: {
    summary: 'Cuatro especies participan en el Concierto antes del cierre con Slowbro.',
    opening: ['El combate contra Meloetta gira en torno a dos momentos: el Concierto y el cambio a Forma Danza. Para pasar el primero, cada jugador aporta un Pokémon distinto que use un movimiento de sonido.', 'La versión optimizada de Starfall prepara ese turno y después cambia el ritmo con Espacio Raro. Al final, los Slowbro aprovechan los aumentos de características. Criar cuatro iguales no sirve: cada uno tiene un papel y una Velocidad concreta.'],
    location: 'La raid está en Pueblo Biscuit (Anville Town), en Teselia. Toma el tren desde la estación de Ciudad Mayólica y busca la entrada al llegar.',
    mechanics: ['En el Concierto deben intervenir cuatro especies diferentes con movimientos de sonido. Dos Pokémon pueden usar el mismo movimiento; lo que no se puede repetir es la especie.', 'El Tempo y Espacio Raro cambian el orden de las acciones. Los Slowbro copian las mejoras con Más Psique; sus velocidades no son intercambiables.'],
    strategy: 'Starfall optimizada', credit: 'AYYA, MOVE, ASUS, iboki y gsboading; revisión de RogueMaster (Phoebe) y Nhien; guía de Pykerus y PAXPO.',
    alternatives: [{ title: 'Starfall V2 (Horney Moon) — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Ficha fechada el 8 de marzo de 2026. En Raids → Meloetta encontrarás el guion y los PokéPastes de cada puesto para esa versión.' }],
    written: 'https://drive.google.com/file/d/1Z0EYmFpaU-v12VNT249Fe1uW5NG8uin2/view', crosscheck: 'https://tomato-lettuce-37en.squarespace.com/guides/meloetta-starfall-strat',
    video: 'https://www.youtube.com/watch?v=16BrZRQ4MRE', videoLabel: 'Starfall V3 — PerdoMMo (español; variante, no sustituye el guion escrito)',
    notes: { 1: 'Mr. Mime pasa su Pañuelo Elegido a Chimecho. Reinicien si Meloetta ataca a Jirachi en vez de a Raichu.', 2: 'Reinicien si Krookodile se golpea a sí mismo por la confusión de Chimecho.', 3: 'Es el turno del Concierto. Reinicien si Jirachi no cae en dos Rayos Carga de Meloetta.', 4: 'Último Lugar contrarresta el Tempo. Reinicien si Escavalier de P2 se debilita.', 5: 'Reinicien si Meloetta no cambia de forma con al menos +4 de Ataque Especial.', 6: 'Reinicien si cae Reuniclus. El objeto que lanza Dusclops es la Llamasfera.', 9: 'Meloetta debería atacar al Slowbro de P4.' },
    targets: { 1: { 2: 'Chimecho' }, 4: { 1: 'Meloetta' }, 6: { 1: 'Meloetta', 2: 'Meloetta' }, 7: { 2: 'Meloetta' }, 9: { 3: 'Slowbro de P2', 4: 'Slowbro de P3' } },
  },
  cobalion: {
    summary: 'Fuego bajo el sol, seguido de Espacio Raro y Gravedad.',
    opening: ['La primera parte de esta raid es una carrera por hacer daño bajo el sol sin que los refuerzos desarmen el equipo. Cuando Cobalion empieza a cambiar el ritmo del combate, atacar fuerte ya no basta: hay que preparar el campo.', 'En GOAT of All Time, Reuniclus coloca Espacio Raro y Gravedad para que los Ampharos puedan encadenar Onda Certera. Los Empoleon entran para el cierre. Si tu puesto prepara el campo, tu acción tiene que salir antes que los golpes que dependen de ella.'],
    location: 'La raid está en la Estancia Orientación (Guidance Chamber), en Teselia. Entra en Cueva Loza por la Ruta 6 y avanza hasta la cámara.',
    mechanics: [[{ text: 'Los ', marks: [] }, raidTerm('adds', 'adds'), { text: ' reciben ', marks: [] }, raidTerm('boost', 'boosts'), { text: ' durante la raid. El sol ayuda a la apertura, pero Cobalion puede invocar lluvia.', marks: [] }], 'Levitón dificulta el daño de Tierra; Gravedad lo contrarresta y ayuda a que Onda Certera no falle. Por eso Gravedad tiene que salir antes de Onda Certera.'],
    strategy: 'GOAT of All Time', credit: 'Jejgunz y The Council; mantenida por TFastest, Chaz, Jejgunz y Alde.',
    alternatives: [{ title: 'Council Cobalion Strat — TreeSpoons (inglés)', url: 'https://treespoons.org/', context: 'Ficha fechada el 23 de febrero de 2026. En Raids → Cobalion encontrarás el guion y los PokéPastes de esta variante, que usa a Typhlosion en el primer turno y a Heatran a partir del segundo.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/cobalion-goat-of-all-time-strat', crosscheck: 'https://mmobreeder.com/es/raids/cobalion',
    video: 'https://www.youtube.com/watch?v=QPwoUsN4Z_4', videoLabel: 'Cobalion — PaludaGameplays (español; variante no equiparada)',
    notes: { 1: 'Sequía de Ninetales establece el sol para la apertura.', 3: 'Nidoking debe actuar después del Empoleon rival. Reuniclus pone Espacio Raro al final; Whimsicott pasa la Llamasfera a Cobalion.', 4: 'Reuniclus debe usar Gravedad antes que los Ampharos.', 8: 'Si Cobalion sobrevive, P4 cierra con Ferrothorn en el turno siguiente.', 9: 'Solo si Cobalion sigue en pie. Ferrothorn usa Protección para aguantar mientras Punta Acero y el Casco Dentado desgastan a Cobalion cuando hace contacto.' },
    targets: { 3: { 3: 'Cobalion (entregar Llamasfera)' }, 8: { 4: 'Cobalion' } },
  },
  terrakion: {
    summary: 'Alterna tipos y pasa los aumentos de un Claydol a otro.',
    opening: ['Terrakion se va acostumbrando al tipo de ataque que recibe. Si los cuatro insisten con el mismo tipo, cada golpe rinde menos; por eso esta raid requiere coordinar tanto el daño como los turnos de preparación.', 'En Lucid Clay, Poliwrath usa Tambor para subir su Ataque. Los Claydol copian y reparten ese aumento, y el equipo cambia de atacante para no insistir con un solo tipo. Fíjate en los objetivos: algunas acciones van dirigidas a tus compañeros y otras a un refuerzo, no a Terrakion.'],
    location: 'Busca la Cámara de Pruebas (Trial Chamber) dentro de Calle Victoria, en Teselia. Es la sala de Terrakion, no una entrada de Calle Victoria de otra región.',
    mechanics: ['Cuanto más insistas con un mismo tipo de ataque, menos daño harás con ese tipo. Respeta la variedad de golpes de la secuencia.', [{ text: 'Terrakion usa tormenta de arena y una ráfaga de acciones prioritarias. Si vas de ', marks: [] }, raidTerm('support', 'support'), { text: ', respeta el turno de las pantallas y los movimientos defensivos.', marks: [] }]],
    strategy: 'Lucid Clay', credit: 'Jejgunz, Chaz, Veldmuus y Rainer (The Council).',
    alternatives: [{ title: 'Sword in Stone 1.1 — Dreamchaser (inglés)', url: 'https://docs.google.com/document/d/1GmwttxgJZXnbyrI396KYah1R2wYWtuuHPs9iQhm2c_w/mobilebasic', context: 'El historial incluye cambios del 22 de marzo de 2026. Documenta la ruta de la carrera por la primera victoria; sus autores advierten que no es una opción consistente.' }],
    written: 'https://www.crimsoncoremmo.co.uk/guides/terrakion-lucid-clay-strat', crosscheck: 'https://mmobreeder.com/es/raids/terrakion',
    video: 'https://www.youtube.com/watch?v=hyYp0M570E8', videoLabel: 'Lucid Clay — Th3_Fastest (inglés)',
    notes: { 3: 'Jirachi deja preparado Deseo para el Claydol del mismo puesto en el turno siguiente.', 4: 'Poliwrath debe actuar primero. Cambia Fuerza de P4 va a Stoutland, no a Terrakion.', 5: 'Los Claydol copian los aumentos de sus compañeros. Fíjate a cuál debe apuntar el de tu puesto.', 6: 'Claydol de P4 debe actuar primero bajo Espacio Raro para establecer Gravedad.', 9: 'Último Lugar deja que Gallade coloque Espacio Raro antes de que actúe Terrakion.', 12: 'Aquí suele terminar el combate. Si Terrakion aguanta, pasa al turno siguiente.', 13: 'Solo si Terrakion sigue en pie.', 14: 'Último remate previsto para P1.' },
    targets: { 4: { 2: 'Poliwrath de P1', 4: 'Stoutland' }, 5: { 1: 'Claydol de P2', 3: 'Claydol de P2' }, 9: { 1: 'Terrakion' }, 11: { 3: 'Un compañero atacante' }, 12: { 3: 'Un compañero atacante' }, 13: { 3: 'Un compañero atacante' } },
  },
  virizion: {
    summary: 'Lee las pantallas y la efectividad antes de atacar.',
    opening: ['Virizion cambia las reglas a mitad del combate: un ataque que normalmente le haría mucho daño puede perder eficacia cuando se invierten los tipos. Además, levanta pantallas que el Link tiene que quitar antes de seguir golpeando.', 'Bird Up 3.0 reparte el trabajo entre quienes quitan las pantallas, quienes absorben los golpes y quienes rematan. Si la pelea se desvía del guion, mira el estado de la efectividad en pantalla antes de elegir el siguiente movimiento.'],
    location: 'La raid está en el Claro Reflexión (Rumination Field), en Teselia. Entra en el Bosque Azulejo y toma el desvío del camino principal que lleva al claro.',
    mechanics: ['Virizion suele actuar antes que tu equipo; la estrategia usa Pokémon con Despiste y la Velocidad prevista para actuar a tiempo.', 'La efectividad pasa de normal a invertida en una fase. Las fuentes no coinciden en la cadencia: guíate por el estado en pantalla. Usa Demolición en los turnos del plan para romper sus pantallas.'],
    strategy: 'Bird Up 3.0', credit: 'Jejgunz y The Council.',
    alternatives: [{ title: 'Bird Up 2.0 — Jejgunz (inglés)', url: 'https://docs.google.com/document/d/1mSEyNFDYefii9D0Ep3HuqbGqdvt5dGB-JngnOiDyGsw/mobilebasic', context: 'Versión anterior a la de esta guía, recogida en el foro de PokeMMO en marzo de 2026. El documento trae sus propios sets, turnos y alternativas de equipo.' }],
    written: 'https://docs.google.com/document/d/1qhd2Pye53d5CVbBzw4BETMieT84Cc8Pq5cpLsLLjA1Y/edit', crosscheck: 'https://mmobreeder.com/es/raids/virizion',
    video: 'https://www.youtube.com/watch?v=_rZYqPWNNy0', videoLabel: 'Bird Up 3.0 — Jejgunz (demostración enlazada por el autor)',
    notes: { 4: 'Los Skarmory se debilitan; no hay movimiento que pulsar.', 8: 'La caída de los Gliscor de P1 y P2 está prevista. Si Virizion se desvía hacia el de P3, revisen su reparto antes de volver a entrar.', 12: 'Excavar golpea automáticamente: no vuelvas a seleccionarlo.', 14: 'Los Garchomp completan el Excavar del turno anterior.' },
    targets: { 1: { 3: 'Virizion (entregar Llamasfera)' }, 8: { 3: 'Virizion' }, 9: { 1: 'Virizion' } },
  },
};
