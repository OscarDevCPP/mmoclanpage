import type { GuideBlock, GuideSection } from './guide-content';

// Contenido en preparación: no está conectado al catálogo ni a rutas públicas.
const plain = (text: string) => [{ text, marks: [] }];
const marked = (text: string) => text.split('**').map((part, index) => ({
  text: part, marks: index % 2 ? [{ kind: 'strong' as const }] : [],
}));
const steps = (id: string, values: readonly string[]): GuideBlock => ({
  kind: 'list', id, ordered: true,
  items: values.map((value, index) => ({ id: `${id}-${index + 1}`, runs: marked(value) })),
});
const section = (id: string, title: string, blocks: readonly GuideBlock[]): GuideSection => ({
  id,
  blocks: [{ kind: 'heading', id: `${id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: plain(title) }, ...blocks],
});

/** Primer tramo, contrastado con las guías comunitarias citadas abajo. */
export const kantoFirstSections: readonly GuideSection[] = [
  section('paleta-verde', 'De Pueblo Paleta a Ciudad Verde', [
    steps('pasos-paleta', [
      'Baja de tu habitación, sal de casa y camina hacia la hierba al norte. El profesor Oak te llevará al laboratorio.',
      'Elige tu Pokémon inicial y combate contra tu rival. Después sal del laboratorio y sigue al norte por la Ruta 1 hasta Ciudad Verde.',
      'Entra en la tienda de Ciudad Verde y recoge el paquete para Oak. Vuelve por la Ruta 1 a Pueblo Paleta y entrégaselo en el laboratorio para recibir la Pokédex.',
      'Regresa a Ciudad Verde y continúa al norte por la Ruta 2 hasta el Bosque Verde.',
    ]),
  ]),
  section('bosque-plateada', 'Bosque Verde y Ciudad Plateada', [
    steps('pasos-plateada', [
      'Atraviesa el Bosque Verde y sal por el norte. Sigue la Ruta 2 hasta Ciudad Plateada.',
      'Entra en el gimnasio y derrota a Brock para conseguir la primera medalla.',
      'Sal hacia el este y habla con el ayudante del profesor en la salida hacia la Ruta 3 para recibir las zapatillas. Continúa por la ruta hasta el Centro Pokémon junto al Monte Moon.',
    ]),
  ]),
  section('monte-moon', 'Monte Moon', [
    steps('pasos-moon', [
      'Entra en el **Monte Moon** junto al Centro Pokémon de la Ruta 4. Recorre la planta de entrada hasta la escalera situada al noroeste y baja.',
      'Continúa al este en el pasaje y baja de nuevo. Sigue la galería hasta el científico que custodia los fósiles; derrótalo y elige uno.',
      'Sube las dos escaleras que hay después de los fósiles para salir a la Ruta 4.',
    ]),
  ]),
  section('celeste', 'Ciudad Celeste y la casa de Bill', [
    steps('pasos-celeste', [
      'Desde la salida oriental del Monte Moon, sigue la Ruta 4 hacia Ciudad Celeste.',
      'Ve al norte, combate contra tu rival y cruza el Puente Pepita. Sigue hacia el este por la Ruta 25 hasta la casa de Bill.',
      'Habla con el Pokémon de la casa y utiliza el ordenador para ayudar a Bill. Habla con él de nuevo y recibe el ticket del barco.',
      'Regresa a Ciudad Celeste, entra en el gimnasio y derrota a Misty para conseguir la segunda medalla.',
      'Pasa por la casa del noreste y sal por el agujero de la pared. Tras enfrentarte al miembro del Team Rocket, sigue al sur hasta la Ruta 5.',
    ]),
  ]),
  section('carmin', 'De Ciudad Celeste a Ciudad Carmín', [
    steps('pasos-carmin', [
      'En la Ruta 5 utiliza el paso subterráneo y continúa al sur por la Ruta 6 hasta Ciudad Carmín.',
      'Si necesitas la MO Corte, entra en el puerto, presenta el ticket para subir al S. S. Anne y busca la escalera que conduce al capitán: antes combatirás contra tu rival. Habla con el capitán para recibir Corte y sal del barco.',
      'Si un Pokémon transferido ya conoce Corte, no necesitas recoger la MO. Usa Corte para retirar el árbol que bloquea el acceso al gimnasio.',
      'Examina las papeleras hasta encontrar el primer interruptor. El segundo está en una papelera inmediatamente contigua: comprueba las cuatro direcciones.',
      'Cuando se abra el paso, derrota a Lt. Surge para conseguir la tercera medalla.',
    ]),
  ]),
];

// Los tramos siguientes también permanecen fuera del catálogo hasta completar sus apoyos visuales.
export const kantoLaterSections: readonly GuideSection[] = [
  section('tunel-roca', 'De Ciudad Carmín a Pueblo Lavanda', [
    steps('pasos-tunel', [
      'Vuelve a Ciudad Celeste y sal por la casa del noreste. Usa Corte en la Ruta 9 y avanza hacia el este; en la Ruta 10 sigue hacia el sur y entra al Túnel Roca.',
      'Usa Destello para iluminar la cueva. Si necesitas la MO, desde Ciudad Carmín cruza la Cueva Diglett y ve al sur por la Ruta 2 hasta el ayudante del profesor; pide diez Pokémon registrados y necesitas Corte para llegar. Desde la entrada del Túnel Roca avanza hacia el este y después al sur; sigue el camino hacia el sureste hasta bajar por la escalera.',
      'En el sótano continúa al suroeste, luego al norte y al noreste. Sigue el camino hacia el oeste y sube por la escalera del noroeste.',
      'En la planta superior avanza hacia el sur y después al este; busca la escalera del noreste y baja de nuevo.',
      'En el sótano avanza hacia el oeste, después hacia el norte y el oeste, y sube la escalera al norte. En la planta superior sigue hacia el sur y el oeste hasta la salida sur.',
      'Sigue la Ruta 10 al sur hasta Pueblo Lavanda y continúa al oeste por la Ruta 8. Usa el paso subterráneo para llegar a la Ruta 7 y entra en Ciudad Azulona.',
    ]),
    { kind: 'image', id: 'tunel-escaleras', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tunel-escaleras.svg', width: 720, height: 340, layout: 'wide', alt: 'Secuencia de cuatro escaleras entre la planta de entrada y el sótano del Túnel Roca.', caption: 'Desde la entrada: baja, sube, baja y vuelve a subir antes de alcanzar la salida sur. Esquema propio de las conexiones descritas en la guía comunitaria de PokeMMO; los mapas de Rojo Fuego también figuran en las fuentes. Consulta del 14 de diciembre de 2026.' },
  ]),
  section('azulona-rocket', 'Ciudad Azulona y el escondite Rocket', [
    steps('pasos-azulona', [
      'Habla con la anciana de la residencia, al oeste del Centro Pokémon, y recibe el té para los guardias de Ciudad Azafrán.',
      'Ve al sur de la ciudad, corta el árbol y entra en el gimnasio. Derrota a Erika para conseguir la cuarta medalla.',
      'Entra en el casino y derrota al Rocket que vigila el cartel. Examina el cartel y baja por la escalera descubierta.',
      'Baja por las escaleras del noreste y después por las del oeste hasta el sótano 3. Avanza al sur, luego al noroeste y al sur hasta el panel que apunta hacia abajo.',
      'En la zona de paneles, toma sucesivamente los que apuntan **norte, oeste y este**. Camina dos pasos al oeste, tres al sur, tres al oeste, dos al sur y dos al este. Sigue al este y baja la escalera.',
      'En la zona del sótano 4 alcanzada por la escalera, avanza al norte, derrota al Rocket y recoge del suelo la **llave del ascensor**. Regresa por la escalera del sureste. Usa los dos paneles que apuntan al norte y sube por la escalera del noreste.',
      'Toma el primer panel y después el que apunta al norte; continúa hasta el noroeste. Usa el primer panel hacia el este, el panel hacia el sur situado más al este y el panel hacia el oeste.',
      'Usa el panel hacia el oeste situado más al sur; después toma los paneles este, sur —el situado más al este— y oeste. Camina tres pasos al este, dos al sur y uno al oeste; pisa el panel hacia el este y sube la escalera.',
      'Ve al noroeste y después al sureste para bajar la escalera. Entra al ascensor, baja al **sótano 4** y derrota a Giovanni. Recoge el Scope Silph y sal del escondite.',
    ]),
    { kind: 'image', id: 'rocket-paneles', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/rocket-paneles.webp', width: 788, height: 345, layout: 'wide', alt: 'Paneles de desplazamiento con las marcas 1 y 2, respectivamente hacia el oeste y hacia el este.', caption: 'En el laberinto, los números identifican dos paneles consecutivos: primero el 1 y después el 2. Recorte de Rojo Fuego de Guide Strats, capturado el 14 de diciembre de 2026.' },
  ]),
  section('torre-flauta', 'Torre Pokémon y Poké Flauta', [
    steps('pasos-torre', [
      'Regresa a Pueblo Lavanda y entra en la Torre Pokémon, al este del Centro Pokémon.',
      'Sube por las escaleras y vence a tu rival. Continúa hasta el fantasma junto a la escalera: con el Scope Silph podrás identificarlo y combatirlo.',
      'Sube, derrota a los miembros del Team Rocket y habla con el señor Fuji. En su casa, habla de nuevo con él para recibir la Poké Flauta.',
      'Desde Pueblo Lavanda dirígete al sur a la Ruta 12. Usa la Poké Flauta ante el Snorlax de esa ruta para despejar el paso; sigue al sur por la Ruta 12 y después al oeste por las rutas 13, 14 y 15 hasta Ciudad Fucsia.',
    ]),
  ]),
  section('fucsia-safari', 'Ciudad Fucsia y las MO de campo', [
    steps('pasos-fucsia', [
      'Entra en el gimnasio de Ciudad Fucsia. Avanza al sureste y después al norte hasta el extremo noreste; desde la esquina camina cinco pasos al oeste, ocho al sur y siete al oeste. Continúa dos pasos al sur y cinco al este hasta Koga. Derrótalo para habilitar Surf fuera de combate.',
      'Si necesitas recoger Surf o Fuerza, entra en la Zona Safari al norte. Desde la zona central ve al noreste; cruza la primera zona hacia el norte y el oeste, y continúa hacia el sur hasta la zona de la casa secreta.',
      'Si te falta Fuerza, recoge los dientes de oro y entrégalos al guardián en la casa al este del Centro Pokémon de Fucsia. Si te falta Surf, entra en la casa secreta y habla con el hombre para recibirlo.',
      'Si tus Pokémon transferidos ya conocen Surf o Fuerza, no necesitas recoger la MO correspondiente: usa el movimiento de campo una vez obtenida la medalla necesaria. La MO aprendida no sustituye otros bloqueos de historia.',
    ]),
  ]),
  section('azafran-silph', 'Ciudad Azafrán y Silph S. A.', [
    steps('pasos-silph', [
      'Con el té, pasa por una de las casetas que llevan a Ciudad Azafrán. Entra en el edificio de Silph S. A., al noreste del Centro Pokémon.',
      'Toma el ascensor al quinto piso. Desde el ascensor ve al oeste y después al sur; pisa el teletransportador y vuelve a pisarlo. Camina al este para recoger la tarjeta magnética.',
      'Regresa al ascensor y sube al **tercer piso**. Abre la puerta con la tarjeta y pisa el teletransportador junto a la mesa, a la izquierda. Después de combatir contra tu rival, toma el teletransportador del sureste.',
      'Avanza hasta Giovanni, derrótalo y habla con el presidente de Silph. Sal del edificio y entra en el gimnasio de Sabrina.',
      'Desde el primer teletransportador, usa sucesivamente los de las esquinas noroeste, suroeste, sureste, suroeste y suroeste. Derrota a Sabrina para conseguir su medalla.',
    ]),
    { kind: 'image', id: 'silph-quinto-piso', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 },
      src: 'compendio/speedrun-kanto/silph-quinto-piso.svg', width: 720, height: 400, layout: 'wide',
      alt: 'Esquema del quinto piso de Silph: corredor occidental, portal y tarjeta al este.',
      caption: 'Quinto piso de Silph: 1. Baja por el corredor occidental. 2. Pisa el portal y vuelve a pisarlo. 3. Ve al este a por la tarjeta. Esquema propio sin escala basado en el mapa de Rojo Fuego y la guía comunitaria de PokeMMO citados en las fuentes; consultados el 14 de diciembre de 2026.' },
    { kind: 'image', id: 'silph-tercer-piso', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 },
      src: 'compendio/speedrun-kanto/silph-tercer-piso.svg', width: 720, height: 440, layout: 'wide',
      alt: 'Esquema del tercer piso: desde el ascensor, cruza las salas occidentales hasta el portal junto a una mesa.',
      caption: 'Tercer piso de Silph: el portal junto a la mesa conduce al rival. Esquema propio sin escala basado en el mapa de Rojo Fuego y la indicación comunitaria de PokeMMO citados en las fuentes; consultados el 14 de diciembre de 2026.' },
  ]),
  section('canela-mansion', 'Isla Canela y la llave secreta', [
    steps('pasos-canela', [
      'Vuelve a Pueblo Paleta y usa Surf al sur por la Ruta 21 hasta Isla Canela.',
      'Entra en la Mansión Pokémon, al oeste del gimnasio. Ve al noroeste y acciona la estatua. Sube por la escalera del oeste y vuelve a subir; después baja la escalera y acciona la estatua.',
      'Avanza al sur, sigue al noreste y luego al noroeste hasta subir una escalera. Acciona la estatua de esa planta y encuentra al científico junto al borde. Déjate caer por el lado occidental del hueco y baja por la escalera hasta el sótano.',
      'En el sótano avanza al oeste y acciona la estatua. Ve al noreste y acciona la siguiente estatua; continúa al oeste hasta recoger la llave secreta.',
      'Para salir, vuelve al noreste y acciona la estatua. Baja unos pasos y ve al suroeste para accionar la otra; continúa al sureste, sube la escalera y sal por el sureste.',
      'Abre el gimnasio con la llave y derrota a Blaine para conseguir su medalla. Puedes rechazar por el momento la invitación de Bill al salir.',
    ]),
    { kind: 'image', id: 'mansion-borde', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/mansion-borde.webp', width: 672, height: 672, layout: 'wide', alt: 'Dos bordes en el suelo de la Mansión Pokémon, el de la izquierda más ancho que el de la derecha.', caption: 'Al llegar al borde de la planta superior, déjate caer por el hueco occidental: el de la izquierda en este recorte. Mapa de Rojo Fuego de Poké Trainer Vault, capturado el 14 de diciembre de 2026.' },
  ]),
  section('verde-victoria', 'Ciudad Verde y Calle Victoria', [
    steps('pasos-victoria', [
      'Vuelve a Ciudad Verde y entra en el gimnasio. Sigue los paneles hasta Giovanni y derrótalo para conseguir la octava medalla.',
      'Sal por el oeste a la Ruta 22, combate contra tu rival y continúa hacia el control de medallas. Avanza por la Ruta 23 y usa Surf donde el camino cruza el agua.',
      'Entra en Calle Victoria y usa Fuerza para llevar la primera roca al pulsador blanco: desplázala hacia el este, el norte y de nuevo al este. Regresa al oeste y sube a la pasarela cuyo paso se ha abierto; en la bifurcación toma el oeste y sube la escalera.',
      'En la planta siguiente lleva la roca al pulsador blanco del suroeste. Sube a la plataforma cercana y atraviesa el paso abierto; continúa hacia el norte y el este hasta la escalera que sube.',
      'En la planta superior, desplaza otra roca hacia el norte, oeste, sur, oeste, sur y este, hasta el pulsador blanco. Regresa hacia donde estaba esa roca, ve al sur y al oeste y sube a la plataforma; atraviesa el paso y baja las escaleras.',
      'Ve hasta el extremo este y empuja la roca situada junto al agujero dentro de él. Déjate caer detrás y empújala al oeste hasta el pulsador. Sube a la plataforma cercana, ve al este por el paso abierto y sube la escalera; después continúa al norte, baja la siguiente y sal al este.',
      'Continúa al norte hasta la Meseta Añil y entra en la Liga Pokémon.',
    ]),
    { kind: 'image', id: 'victoria-agujero', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/victoria-agujero.webp', width: 750, height: 660, layout: 'wide', alt: 'Una roca junto a un agujero en Calle Victoria; se ven escaleras y dos personajes del mapa de Rojo Fuego.', caption: 'Empuja la roca del extremo inferior izquierdo al agujero y cae detrás. Recorte del mapa de Rojo Fuego de Poké Trainer Vault, capturado el 14 de diciembre de 2026; los personajes son del mapa original.' },
  ]),
  section('liga', 'La Liga Pokémon', [
    steps('pasos-liga', [
      'Entra en la Liga y vence sucesivamente a Lorelei, Bruno, Agatha y Lance.',
      'Enfréntate a tu rival y derrótalo como campeón para completar el recorrido.',
    ]),
  ]),
];

// Índice de trabajo: no registra rutas ni expone secciones pendientes.
export const kantoChapterDrafts = [
  { slug: 'paleta-carmin', title: 'Capítulo 1: De Paleta a Carmín', sections: kantoFirstSections },
  { slug: 'lavanda-azulona', title: 'Capítulo 2: Lavanda y Azulona', sections: kantoLaterSections.slice(0, 2) },
  { slug: 'fucsia-azafran', title: 'Capítulo 3: Fucsia y Azafrán', sections: kantoLaterSections.slice(2, 5) },
  { slug: 'canela-liga', title: 'Capítulo 4: De Canela a la Liga', sections: kantoLaterSections.slice(5) },
] as const;

export const kantoFirstSources: Extract<GuideBlock, { kind: 'sources' }>['sources'] = [
  { title: 'Le Guide de Kanto', href: 'https://forums.pokemmo.com/index.php?/topic/168301-le-guide-de-kanto-fran%C3%A7ais/', contribution: 'Recorrido comunitario de PokeMMO desde Pueblo Paleta hasta Ciudad Carmín.', consulted: '2026-12-14' },
  { title: 'Túnel Roca: planta de entrada', href: 'https://poketrainervault.com/images/frlg/maps/Rock_Tunnel_1F.webp', contribution: 'Mapa de Rojo Fuego para situar las escaleras y salidas de la planta superior.', consulted: '2026-12-14' },
  { title: 'Túnel Roca: sótano', href: 'https://poketrainervault.com/images/frlg/maps/Rock_Tunnel_B1F.webp', contribution: 'Mapa de Rojo Fuego para situar las escaleras del sótano.', consulted: '2026-12-14' },
  { title: 'Escondite Rocket: paneles', href: 'https://static.guidestrats.com/images/04/16989/02-take-these-two-arrow-pads-first-pokemon-frlg-screenshot.jpg', contribution: 'Captura de Rojo Fuego de Guide Strats usada para reconocer los paneles numerados.', consulted: '2026-12-14' },
  { title: 'Mansión Pokémon: tercera planta', href: 'https://poketrainervault.com/images/frlg/maps/Pok_mon_Mansion_3F.webp', contribution: 'Mapa de Rojo Fuego para reconocer el borde occidental.', consulted: '2026-12-14' },
  { title: 'Calle Victoria: tercera planta', href: 'https://poketrainervault.com/images/frlg/maps/Victory_Road_3F.webp', contribution: 'Mapa de Rojo Fuego para reconocer la roca y el agujero.', consulted: '2026-12-14' },
  { title: 'Victory Road: Inside Victory Road', href: 'https://game8.co/games/Pokemon-FireRed-LeafGreen/archives/582573#hm_102', contribution: 'Referencia de Rojo Fuego para los pulsadores y plataformas de Calle Victoria.', consulted: '2026-12-14' },
  { title: 'Silph Co. 5F', href: 'https://poketrainervault.com/images/frlg/maps/Silph_Co__5F.webp', contribution: 'Mapa de Rojo Fuego usado como referencia geométrica para el esquema original del quinto piso.', consulted: '2026-12-14' },
  { title: 'Silph Co. 3F', href: 'https://poketrainervault.com/images/frlg/maps/Silph_Co__3F.webp', contribution: 'Mapa de Rojo Fuego usado como referencia geométrica para el esquema original del tercer piso.', consulted: '2026-12-14' },
  { title: 'Saffron, team rockett, how to get to 11f', href: 'https://www.reddit.com/r/pokemmo/comments/144nqz2/saffron_team_rockett_how_to_get_to_11f/', contribution: 'Indicación comunitaria del portal del tercer piso de Silph.', consulted: '2026-12-14' },
  { title: 'How to get to Giovanni in Silph Co.?', href: 'https://www.supercheats.com/gameboyadvance/questions/pokemonfirered/381281/how-to-get-to-giovanni-in-silp.htm', contribution: 'Referencia de Rojo Fuego para localizar la puerta y el portal junto a la mesa.', consulted: '2026-12-14' },
  { title: 'Kanto Complete Walkthrough', href: 'https://seviichamp.blogspot.com/2022/12/pokemmo-farm-guide-walkthrough-kanto.html', contribution: 'Copia de la guía comunitaria de MightyBoxer: secuencia de la historia y ubicaciones.', consulted: '2026-12-14' },
];
