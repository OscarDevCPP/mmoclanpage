import type { GuideBlock, GuideSection } from './guide-content';

// Contenido en preparación: no está conectado al catálogo ni a rutas públicas.
const plain = (text: string) => [{ text, marks: [] }];
const marked = (text: string) => text.split('**').map((part, index) => ({
  text: part, marks: index % 2 ? [{ kind: 'strong' as const }] : [],
}));
const steps = (id: string, values: readonly string[], start?: number): GuideBlock => ({
  kind: 'list', id, ordered: true, ...(start === undefined ? {} : { start }),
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
      'Atraviesa el Bosque Verde siguiendo la línea del 1 al 4. Al salir, sigue la Ruta 2 hasta Ciudad Plateada.',
    ]),
    { kind: 'image', id: 'bosque-verde', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/bosque-verde-plano.webp', width: 864, height: 1104, layout: 'wide', alt: 'Plano completo del Bosque Verde con la entrada 1, los giros 2 y 3 y la salida 4.', caption: 'Giros 2 y 3.' },
    steps('pasos-plateada-continuacion', [
      'Entra en el gimnasio y derrota a Brock para conseguir la primera medalla.',
      'Sal hacia el este y habla con el ayudante del profesor en la salida hacia la Ruta 3 para recibir las zapatillas. Continúa por la ruta hasta el Centro Pokémon junto al Monte Moon.',
    ], 2),
  ]),
  section('monte-moon', 'Monte Moon', [
    steps('pasos-moon', [
      'Entra en el **Monte Moon** junto al Centro Pokémon. Desde la planta baja, baja por la escalera 1 al primer sótano.',
    ]),
    { kind: 'image', id: 'moon-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/moon1-plano.webp', width: 768, height: 640, layout: 'wide', alt: 'Mapa completo de la planta baja de Monte Moon, con la entrada abajo y la escalera 1 arriba a la izquierda.' },
    steps('pasos-moon-sotano', [
      'En el primer sótano sigue el pasaje hasta la escalera 2 y baja al segundo sótano.',
    ], 2),
    { kind: 'image', id: 'moon-b1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/moonb1-plano.webp', width: 784, height: 640, layout: 'wide', alt: 'Mapa completo del primer sótano de Monte Moon con la llegada 1, la bajada 2, la llegada 4 y la salida 5.' },
    steps('pasos-moon-fosiles', [
      'En el segundo sótano llega a los fósiles 3, derrota al científico y elige uno. Sube por la escalera 4 al primer sótano.',
    ], 3),
    { kind: 'image', id: 'moon-b2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/moonb2-plano.webp', width: 768, height: 640, layout: 'wide', alt: 'Mapa completo del segundo sótano de Monte Moon, con la llegada 2, la zona de fósiles 3 y la subida 4.' },
    steps('pasos-moon-salida', [
      'En el primer sótano sigue el pasaje hasta la salida 5 y sal a la Ruta 4.',
    ], 4),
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
      'Si necesitas la MO Corte, entra en el puerto y presenta el ticket para subir al S. S. Anne. Recorre la planta baja hasta la escalera 1 y sube al primer piso.',
    ]),
    { kind: 'image', id: 'anne-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/anne1-plano.webp', width: 576, height: 576, layout: 'wide', alt: 'Plano completo de la planta baja del S. S. Anne con la escalera 1 en el extremo izquierdo del corredor.' },
    steps('pasos-carmin-capitan', [
      'Si subiste al barco por Corte, atraviesa el corredor del primer piso hasta el acceso 2 al camarote. Antes combatirás contra tu rival. Entra, habla con el capitán para recibir Corte y sal del barco.',
    ], 3),
    { kind: 'image', id: 'anne-2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/anne2-plano.webp', width: 544, height: 256, layout: 'wide', alt: 'Plano completo del primer piso del S. S. Anne con llegada 1 y acceso 2 al camarote del capitán.' },
    steps('pasos-carmin-gimnasio', [
      'Si un Pokémon transferido ya conoce Corte, no necesitas recoger la MO. Usa Corte para retirar el árbol que bloquea el acceso al gimnasio.',
      'Examina las papeleras hasta encontrar el primer interruptor. El segundo está en una papelera inmediatamente contigua: comprueba las papeleras vecinas.',
    ], 4),
    { kind: 'image', id: 'carmin-gimnasio', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/carmin-gimnasio-plano.webp', width: 176, height: 324, layout: 'wide', alt: 'Plano completo del gimnasio de Ciudad Carmín: entrada inferior, filas de papeleras y barrera antes de la plataforma superior.' },
    steps('pasos-carmin-medalla', [
      'Cuando se abra el paso, derrota a Lt. Surge para conseguir la tercera medalla.',
    ], 6),
  ]),
];

// Los tramos siguientes también permanecen fuera del catálogo hasta completar sus apoyos visuales.
export const kantoLaterSections: readonly GuideSection[] = [
  section('tunel-roca', 'De Ciudad Carmín a Pueblo Lavanda', [
    steps('pasos-tunel', [
      'Si necesitas la MO Destello, desde Ciudad Carmín entra en la Cueva Diglett, baja por la escalera, sigue el único túnel y sube por la escalera del otro extremo. Ve al sur por la Ruta 2 hasta el ayudante del profesor; pide diez Pokémon registrados y necesitas Corte para llegar. Si un Pokémon ya conoce Destello, puedes omitir esta recogida.',
      'Vuelve a Ciudad Celeste y sal por la casa del noreste. Usa Corte en la Ruta 9 y avanza hacia el este; en la Ruta 10 sigue hacia el sur y entra al Túnel Roca.',
      'Usa Destello para iluminar la cueva. Desde la entrada norte de la planta baja, baja por la escalera 1 al sótano. El mismo número señala los dos extremos de cada escalera en los planos.',
    ]),
    { kind: 'image', id: 'tunel-mapa-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tunel-mapa-1f.webp', width: 768, height: 640, layout: 'wide', alt: 'Mapa completo de la planta baja del Túnel Roca: entrada al norte, salida al sur y escaleras numeradas del 1 al 4.' },
    steps('pasos-tunel-sotano', [
      'Desde la escalera 1 del sótano sube por la escalera 2 a la planta baja.',
    ], 4),
    { kind: 'image', id: 'tunel-mapa-b1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tunel-mapa-b1f.webp', width: 768, height: 640, layout: 'wide', alt: 'Mapa completo del sótano del Túnel Roca con escaleras numeradas del 1 al 4, conectadas con la planta baja.' },
    steps('pasos-tunel-salida', [
      'Desde la escalera 2 de la planta baja, baja por la escalera 3 al sótano.',
      'Desde la escalera 3 del sótano, sube por la escalera 4 a la planta baja y continúa hasta la salida sur.',
      'Sigue la Ruta 10 al sur hasta Pueblo Lavanda y continúa al oeste por la Ruta 8. Usa el paso subterráneo para llegar a la Ruta 7 y entra en Ciudad Azulona.',
    ], 5),
  ]),
  section('azulona-rocket', 'Ciudad Azulona y el escondite Rocket', [
    steps('pasos-azulona', [
      'Habla con la anciana de la residencia, al oeste del Centro Pokémon, y recibe el té para los guardias de Ciudad Azafrán.',
      'Ve al sur de la ciudad, corta el árbol y entra en el gimnasio. Derrota a Erika para conseguir la cuarta medalla.',
      'Entra en el casino y derrota al Rocket que vigila el cartel. Examina el cartel y baja por la escalera descubierta.',
      'En el sótano 1 entra por A y baja por la escalera B al sótano 2. La misma letra señala los dos extremos de cada escalera en los planos.',
    ]),
    { kind: 'image', id: 'rocket-b1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/rocket-b1-plano.webp', width: 448, height: 556, layout: 'wide', alt: 'Plano completo del sótano 1 del escondite Rocket: entrada A y escaleras B y E.' },
    steps('pasos-rocket-sotano2', [
      'En el sótano 2 baja por la escalera C al sótano 3.',
    ], 5),
    { kind: 'image', id: 'rocket-b2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/rocket-b2-plano.webp', width: 520, height: 376, layout: 'wide', alt: 'Plano completo del sótano 2 del escondite Rocket: paneles elegidos del 1 al 9, rombos de parada, escaleras B, C y E y ascensor F.' },
    steps('pasos-rocket-sotano3', [
      'En el sótano 3 pisa los paneles 1, 2, 3 y 4 en ese orden. La línea corta de cada número señala el panel que eliges pisar; los rombos blancos indican dónde te detienes. Los demás giros de los paneles son automáticos.',
    ], 6),
    { kind: 'image', id: 'rocket-b3f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/rocket-b3-plano.webp', width: 352, height: 448, layout: 'wide', alt: 'Plano completo del sótano 3 del escondite Rocket: escaleras C y D, paneles elegidos 1 a 6 y rombos de parada.' },
    steps('pasos-rocket-llave', [
      'Desde la parada del panel 2, rodea el tabique por el corredor superior para llegar al panel 3. Desde el rombo del panel 4 sigue la línea azul por las esquinas hasta pisar el panel 5.',
      'Desde la parada del panel 5 sigue el rodeo azul hasta la escalera D y baja al sótano 4. En el ala K derrota al Rocket y recoge del suelo la **llave del ascensor**.',
    ], 7),
    { kind: 'image', id: 'rocket-b4f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/rocket-b4-plano.webp', width: 384, height: 432, layout: 'wide', alt: 'Plano completo del sótano 4 del escondite Rocket: escalera D, ala de la llave K, ascensor F y sala final G.' },
    steps('pasos-rocket-regreso', [
      'Vuelve por la misma escalera D al sótano 3. En su plano, rodea el tabique desde D para llegar al panel 6; después vuelve a pisar el panel 2 y regresa por la escalera C al sótano 2.',
      'En el plano del sótano 2 pisa los paneles 1, 2, 3, 4, 5 y 6. El panel 1 es el superior del par junto a la entrada; el 6 es el inferior de su par. Rodea por el pasillo del borde izquierdo para llegar al panel 7.',
      'Pisa el panel 7 y repite los paneles 4 y 5. Después pisa el panel 8 —el superior del par que incluye el 6— y, desde la parada, pisa el panel 9. Sigue el rodeo azul hacia la escalera E y sube al sótano 1.',
      'En el sótano 1 vuelve a bajar al sótano 2 por la misma escalera E. Entra en el ascensor F, elige **sótano 4** y dirígete a la sala G. Derrota a Giovanni, recoge el Scope Silph y sal del escondite.',
    ], 9),
  ]),
  section('torre-flauta', 'Torre Pokémon y Poké Flauta', [
    steps('pasos-torre', [
      'Regresa a Pueblo Lavanda y entra en la Torre Pokémon, al este del Centro Pokémon. Desde la planta baja sube por la escalera 1 al primer piso. El mismo número indica ambos extremos de cada escalera.',
    ]),
    { kind: 'image', id: 'tower-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower1-plano.webp', width: 304, height: 312, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, planta baja: escalera 1.' },
    steps('pasos-torre-piso-1', [
      'En el primer piso, vence a tu rival y sube por la escalera 2 al segundo piso.',
    ], 2),
    { kind: 'image', id: 'tower-2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower2-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, primer piso: escaleras 1 y 2.' },
    steps('pasos-torre-piso-2', [
      'En el segundo piso, sube por la escalera 3 al tercer piso.',
    ], 3),
    { kind: 'image', id: 'tower-3f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower3-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, segundo piso: escaleras 2 y 3.' },
    steps('pasos-torre-piso-3', [
      'En el tercer piso, sube por la escalera 4 al cuarto piso.',
    ], 4),
    { kind: 'image', id: 'tower-4f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower4-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, tercer piso: escaleras 3 y 4.' },
    steps('pasos-torre-piso-4', [
      'En el cuarto piso, sube por la escalera 5 al quinto piso.',
    ], 5),
    { kind: 'image', id: 'tower-5f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower5-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, cuarto piso: escaleras 4 y 5.' },
    steps('pasos-torre-fantasma', [
      'En el quinto piso acércate al fantasma junto a la escalera central 6: con el Scope Silph podrás identificarlo y combatirlo. Sube por la escalera 6 al sexto piso.',
    ], 6),
    { kind: 'image', id: 'tower-6f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower6-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, quinto piso: escalera 5 y escalera central 6.' },
    steps('pasos-torre-fuji', [
      'En el sexto piso avanza por el pasillo, derrota a los miembros del Team Rocket y habla con el señor Fuji. En su casa, habla de nuevo con él para recibir la Poké Flauta.',
    ], 7),
    { kind: 'image', id: 'tower-7f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/tower7-plano.webp', width: 304, height: 288, layout: 'wide', alt: 'Plano completo de la Torre Pokémon, sexto piso: escalera central 6 y pasillo hacia el fondo.' },
    steps('pasos-torre-fucsia', [
      'Desde Pueblo Lavanda dirígete al sur a la Ruta 12. Usa la Poké Flauta ante el Snorlax de esa ruta para despejar el paso; sigue al sur por la Ruta 12 y después al oeste por las rutas 13, 14 y 15 hasta Ciudad Fucsia.',
    ], 8),
  ]),
  section('fucsia-safari', 'Ciudad Fucsia y las MO de campo', [
    steps('pasos-fucsia', [
      'Entra en el gimnasio de Ciudad Fucsia y sigue la línea del 1 al 7. El 7 te deja frente a Koga. Derrótalo para habilitar Surf fuera de combate.',
    ]),
    { kind: 'image', id: 'gimnasio-fucsia', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/gimnasio-fuchsia-plano.webp', width: 240, height: 356, layout: 'wide', alt: 'Plano completo del gimnasio de Fucsia con la línea de entrada y giros numerados del 1 al 7.' },
    steps('pasos-safari-centro', [
      'Si necesitas recoger Surf o Fuerza, entra en la Zona Safari. En Centro bordea el estanque por el lado de la caseta y cruza a Este por 1.',
    ], 2),
    { kind: 'image', id: 'safari-centro', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/safari-center-plano.webp', width: 816, height: 576, layout: 'wide', alt: 'Plano completo del Centro de Safari con salida 1 hacia Este.' },
    steps('pasos-safari-este', [
      'En Este rodea el seto por la franja inferior, cruza los peldaños de los dos terraplenes y rodea el superior por su extremo hasta la salida 2.',
    ], 3),
    { kind: 'image', id: 'safari-este', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/safari-east-plano.webp', width: 864, height: 560, layout: 'wide', alt: 'Plano completo de Safari Este con entrada 1 y salida 2 hacia Norte.', caption: 'La salida 2 lleva a Norte.' },
    steps('pasos-safari-norte', [
      'En Norte, cruza las lomas por los peldaños y sigue la franja de hierba por encima de los estanques; bordéalos por la arena de su lado izquierdo hasta el paso 3.',
    ], 4),
    { kind: 'image', id: 'safari-norte', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/safari-north-plano.webp', width: 912, height: 640, layout: 'wide', alt: 'Plano completo de Safari Norte con entrada 2 y paso izquierdo 3 hacia Oeste.', caption: 'El paso 3 lleva a Oeste.' },
    steps('pasos-safari-oeste', [
      'En Oeste, recoge los dientes de oro en 4 si te falta Fuerza; si te falta Surf, usa la franja abierta sobre el terraplén hasta la casa secreta 5 y habla con el hombre dentro para recibirlo. Si recogiste los dientes, entrégalos al guardián en la casa al este del Centro Pokémon de Fucsia.',
    ], 5),
    { kind: 'image', id: 'safari-oeste', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/safari-west-plano.webp', width: 768, height: 576, layout: 'wide', alt: 'Plano completo de Safari Oeste con entrada 3, dientes de oro 4 y puerta de la casa secreta 5.' },
    steps('pasos-safari-alternativa', [
      'Si tus Pokémon transferidos ya conocen Surf o Fuerza, no necesitas recoger la MO correspondiente: usa el movimiento de campo una vez obtenida la medalla necesaria. La MO aprendida no sustituye otros bloqueos de historia.',
    ], 6),
  ]),
  section('azafran-silph', 'Ciudad Azafrán y Silph S. A.', [
    steps('pasos-silph', [
      'Con el té, pasa por una de las casetas que llevan a Ciudad Azafrán. Entra en el edificio de Silph S. A., al noreste del Centro Pokémon.',
      'Toma el ascensor al quinto piso. Pisa el portal 1 para llegar al noveno piso.',
    ]),
    { kind: 'image', id: 'silph-5f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/silph5-plano.webp', width: 576, height: 352, layout: 'wide', alt: 'Plano completo de Silph 5F: portal 1 y ubicación de la tarjeta 2 en el corredor inferior.' },
    steps('pasos-silph-noveno', [
      'En el noveno piso vuelve a pisar el mismo portal 1 para regresar al quinto piso. Recoge la tarjeta magnética en 2.',
    ], 3),
    { kind: 'image', id: 'silph-9f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/silph9-plano.webp', width: 496, height: 304, layout: 'wide', alt: 'Plano completo de Silph 9F con el portal 1 en el borde inferior, junto a la mesa.', caption: 'Portal 1 junto a la mesa.' },
    steps('pasos-silph-tercero', [
      'Regresa al ascensor y baja al **tercer piso**. Abre la puerta 3 con la tarjeta y pisa el portal 4 para llegar al séptimo piso.',
    ], 4),
    { kind: 'image', id: 'silph-3f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/silph3-plano.webp', width: 576, height: 352, layout: 'wide', alt: 'Plano completo de Silph 3F con puerta 3 a la derecha de la sala central y portal 4 junto a la mesa.' },
    steps('pasos-silph-septimo', [
      'En el séptimo piso, después de combatir contra tu rival, pisa el portal 5 para llegar al piso 11.',
    ], 5),
    { kind: 'image', id: 'silph-7f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/silph7-plano.webp', width: 496, height: 304, layout: 'wide', alt: 'Plano completo de Silph 7F: portal de llegada 4 y portal de salida 5 en la sala superior izquierda.' },
    steps('pasos-silph-presidente', [
      'En el piso 11 avanza hasta Giovanni, derrótalo y habla con el presidente de Silph.',
    ], 6),
    { kind: 'image', id: 'silph-11f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/silph11-plano.webp', width: 272, height: 320, layout: 'wide', alt: 'Plano completo de Silph 11F con portal de llegada 5 a la izquierda del despacho.' },
    steps('pasos-silph-sabrina', [
      'Sal del edificio y entra en el gimnasio de Sabrina.',
      'En el gimnasio de Sabrina, pisa los teletransportadores 1, 2, 3 y 4. Aparecerás sobre el 5: sal de esa baldosa y vuelve a pisarla. Después pisa 6 y derrota a Sabrina para conseguir su medalla.',
    ], 7),
    { kind: 'image', id: 'gimnasio-azafran', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/gimnasio-saffron-plano.webp', width: 464, height: 388, layout: 'wide', alt: 'Plano completo del gimnasio de Azafrán con seis teletransportadores numerados: el 5 es la llegada del 4.' },
  ]),
  section('canela-mansion', 'Isla Canela y la llave secreta', [
    steps('pasos-canela', [
      'Vuelve a Pueblo Paleta y usa Surf al sur por la Ruta 21 hasta Isla Canela. Entra en la Mansión Pokémon, al oeste del gimnasio.',
      'En la planta baja acciona la estatua 1 y sube por la escalera 2 al primer piso. El mismo número señala los dos extremos de cada escalera.',
    ]),
    { kind: 'image', id: 'mansion-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/mansion1-plano.webp', width: 608, height: 560, layout: 'wide', alt: 'Plano completo de la Mansión 1F: estatua 1, escalera 2, llegada de la caída 7, escalera 8 y salida 12.' },
    steps('pasos-canela-primer-piso', [
      'En el primer piso sube por la escalera 3 al segundo piso.',
    ], 3),
    { kind: 'image', id: 'mansion-2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/mansion2-plano.webp', width: 608, height: 608, layout: 'wide', alt: 'Plano completo de la Mansión 2F con escaleras 2, 3 y 4 y estatua 5.' },
    steps('pasos-canela-segundo-piso', [
      'En el segundo piso baja por la escalera 4 al primer piso.',
    ], 4),
    { kind: 'image', id: 'mansion-3f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/mansion3-plano.webp', width: 608, height: 400, layout: 'wide', alt: 'Plano completo de la Mansión 3F con escaleras 3 y 4, estatua 6 y hueco ancho 7.' },
    steps('pasos-canela-caida', [
      'En el primer piso acciona la estatua 5 y regresa al segundo piso por la misma escalera 4.',
      'Acciona la estatua 6 y déjate caer por el hueco ancho de la izquierda, marcado con 7. En la planta baja baja al sótano por la escalera 8.',
      'En el sótano acciona la estatua 9 y después la estatua 10. Recoge la llave secreta en 11.',
    ], 5),
    { kind: 'image', id: 'mansion-b1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/mansionb-plano.webp', width: 608, height: 560, layout: 'wide', alt: 'Plano completo del sótano de la Mansión: escalera 8, estatuas 9 y 10 y ubicación de la llave secreta 11.' },
    steps('pasos-canela-salida', [
      'Para salir, vuelve a accionar la estatua 10 y luego la 9; sube por la escalera 8 y sal de la mansión por la salida 12.',
      'Abre el gimnasio con la llave y derrota a Blaine para conseguir su medalla.',
    ], 8),
    { kind: 'paragraph', id: 'visita-bill', runs: [{ text: 'Al salir, puedes acompañar a Bill en la primera excursión a las islas y regresar antes de la Liga. Si la pospones, busca a Bill en el Centro Pokémon de Isla Canela. La continuación está en ', marks: [] }, { text: 'las siete islas', marks: [{ kind: 'link', href: '/compendio/pve/speedrun-kanto/siete-islas' }] }, { text: '.', marks: [] }] },
  ]),
  section('verde-victoria', 'Ciudad Verde y Calle Victoria', [
    steps('pasos-victoria', [
      'Vuelve a Ciudad Verde y entra en el gimnasio. Pisa los paneles 1 y 2; rodea el tabique para llegar al panel 3 y pisa después el panel 4. Sigue el corredor azul hasta el panel 5 y desde su parada continúa por el corredor hasta Giovanni. Derrótalo para conseguir la octava medalla.',
    ]),
    { kind: 'image', id: 'gimnasio-verde', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/gimnasio-viridian-plano.webp', width: 320, height: 372, layout: 'wide', alt: 'Plano completo del gimnasio de Ciudad Verde con paneles 1–5, paradas en rombos y corredores azules.', caption: 'Rombos: paradas; azul: recorrido a pie.' },
    steps('pasos-victoria-planta-baja', [
      'Sal por el oeste a la Ruta 22, combate contra tu rival y continúa hacia el control de medallas. Avanza por la Ruta 23 y usa Surf donde el camino cruza el agua.',
      'Entra en Calle Victoria y usa Fuerza. En los planos, las flechas amarillas indican solo el recorrido de cada roca hasta el rombo blanco; colócate detrás de ella para empujarla en el sentido de cada tramo.',
      'En la planta baja lleva la roca 1 al pulsador siguiendo las flechas. Sube a la pasarela, cruza el paso abierto 2 y toma la escalera 2 al primer piso. El mismo número señala ambos extremos de cada escalera.',
    ], 2),
    { kind: 'image', id: 'victoria-1f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/victoria1-plano.webp', width: 768, height: 352, layout: 'wide', alt: 'Plano completo de Calle Victoria 1F: recorrido de la roca 1 al pulsador y paso y escalera 2.' },
    steps('pasos-victoria-primer-piso', [
      'En el primer piso lleva la roca 3 al pulsador de la izquierda siguiendo las flechas. Sube a la plataforma, cruza el paso abierto 4 y toma la escalera 4 al segundo piso.',
    ], 5),
    { kind: 'image', id: 'victoria-2f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/victoria2-plano.webp', width: 848, height: 368, layout: 'wide', alt: 'Plano completo de Calle Victoria 2F: escaleras 2, 4, 9 y 10; roca 3, llegada 7, roca 8, pulsadores y salida 11.' },
    steps('pasos-victoria-segundo-piso', [
      'En el segundo piso lleva la roca 5 al pulsador siguiendo las flechas. Vuelve hacia la zona donde estaba la roca, sube a la plataforma y cruza el paso 6. Baja por los peldaños del terreno sin cambiar de planta.',
    ], 6),
    { kind: 'image', id: 'victoria-3f', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/victoria3-plano.webp', width: 736, height: 368, layout: 'wide', alt: 'Plano completo de Calle Victoria 3F: escaleras 4, 9 y 10, roca 5 y su pulsador, paso 6 y roca y agujero 7.' },
    steps('pasos-victoria-salida', [
      'Empuja la roca 7 al agujero y cae detrás. En el primer piso, el 7 indica dónde caes, no la posición de la roca. Lleva esa roca, marcada con 8, al pulsador; sube a la plataforma y cruza el paso abierto hacia la escalera 9.',
      'Sube por la escalera 9 al segundo piso y, en el mismo recinto, baja por la escalera 10 al primer piso. Sigue el corredor hasta la salida 11.',
      'Continúa al norte hasta la Meseta Añil y entra en la Liga Pokémon.',
    ], 7),
    { kind: 'disclosure', id: 'victoria-empujes-texto', title: 'Ver los empujes de las rocas en texto', blocks: [
      steps('victoria-empujes-detalle', [
        'Roca 1: una casilla abajo, cinco a la derecha, dos arriba, siete a la derecha, dos arriba, una a la derecha y una abajo.',
        'Roca 3: una casilla abajo, dos a la izquierda, una abajo y dos a la izquierda.',
        'Roca 5: dos casillas arriba, veintidós a la izquierda, una abajo, cuatro a la izquierda, tres abajo y una a la derecha.',
        'Roca 7: empújala una casilla a la derecha para que caiga por el agujero. Cae detrás y empuja la roca 8 en línea recta hacia la izquierda hasta el pulsador.',
      ]),
    ] },
  ]),
  section('liga', 'La Liga Pokémon', [
    steps('pasos-liga', [
      'Entra en la Liga y vence sucesivamente a Lorelei, Bruno, Agatha y Lance.',
      'Enfréntate a tu rival y derrótalo como campeón. Después continúa la historia en las siete islas.',
    ]),
  ]),
];

export const kantoIslandSections: readonly GuideSection[] = [
  section('rubi-celio', 'El Rubí para Celio', [
    { kind: 'paragraph', id: 'acceso-isla-uno', runs: plain('Después de la Liga, vuelve a Isla 1 y habla con Celio junto a la máquina del Centro Pokémon. Si ya tienes acceso al ferry, toma el barco desde Ciudad Carmín; si no hiciste la primera excursión, busca a Bill en el Centro Pokémon de Isla Canela.') },
    steps('pasos-rubi', [
      'Lleva Surf y Fuerza y ve al Monte Ascuas en Isla 1. A la derecha de la entrada, vence a los Rocket y entra en la cueva.',
      'En el primer grupo de tres rocas, empuja en este orden: 1 a la derecha, 2 a la derecha y 3 hacia arriba.',
    ]),
    { kind: 'image', id: 'ascuas-tres-rocas', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/monte-ascuas-tres-rocas.webp', width: 750, height: 454, layout: 'wide', alt: 'Primer grupo de tres rocas en Monte Ascuas: la marca 1 indica derecha, la 2 derecha y la 3 arriba.' },
    steps('pasos-rubi-continuacion', [
      'Resuelve el segundo puzle de rocas. En la bifurcación sigue el camino izquierdo hasta encontrar el Rubí.',
      'Vuelve al Centro Pokémon de Isla 1 y entrega el Rubí a Celio. Mejorará el pase para viajar a las siete islas ordinarias.',
    ], 3),
  ]),
  section('cueva-lorelei', 'Isla 4: Lorelei y la cascada', [
    steps('pasos-lorelei', [
      'Viaja a Isla 4 con Surf y entra en la Cueva Cascada (1). Resuelve los puzles de las dos zonas de hielo (3 y 4); si necesitas la MO Cascada, recógela allí.',
    ]),
    { kind: 'image', id: 'cascada-entrada', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/cueva-cascada-1.webp', width: 480, height: 528, layout: 'wide', alt: 'Plano de Cueva Cascada: entrada inferior 1 y cascada 2.' },
    { kind: 'image', id: 'cascada-hielo-1', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/cueva-cascada-2.webp', width: 320, height: 320, layout: 'wide', alt: 'Plano de la primera zona de hielo 3, con superficies agrietadas y escaleras.' },
    { kind: 'image', id: 'cascada-hielo-2', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/cueva-cascada-3.webp', width: 288, height: 320, layout: 'wide', alt: 'Plano de la zona inferior de hielo 4, con escaleras.' },
    steps('pasos-lorelei-continuacion', [
      'Regresa a la sala inicial, usa Cascada para subir por la cascada (2) y avanza hasta Lorelei. Ayúdala a derrotar a los Rocket.',
    ], 2),
  ]),
  section('islas-rocket', 'Islas 5 y 6: el Zafiro', [
    steps('pasos-zafiro', [
      'Ve a Isla 5 y derrota a los Rocket del exterior del almacén. Después viaja a Isla 6.',
      'En el Valle Ruina sigue el camino izquierdo hasta la puerta con braille y usa Corte frente a ella.',
      'Desciende por el primer agujero. En los siguientes elige, en este orden: arriba, izquierda, derecha y abajo.',
      'Interactúa con el Zafiro; un científico se lo llevará. Sube por las escaleras y sal.',
      'Regresa al almacén Rocket de Isla 5 e interactúa con la puerta (1). Cuando puedas abrirla, sigue los recorridos de los paneles del suelo, vence al mando Rocket y después al científico para recuperar el Zafiro.',
    ]),
    { kind: 'image', id: 'almacen-rocket', winter: { kind: 'horizontal-log', placement: 'bottom', thickness: 2 }, src: 'compendio/speedrun-kanto/almacen-rocket.webp', width: 464, height: 432, layout: 'wide', alt: 'Plano del Almacén Rocket, con la entrada 1 abajo y corredores atravesados por paneles direccionales.' },
    steps('pasos-zafiro-continuacion', [
      'Vuelve a Isla 1 y entrega el Zafiro a Celio.',
    ], 6),
  ]),
];

// Capítulos en el mismo orden que el catálogo público.
export const kantoChapterDrafts = [
  { slug: 'paleta-carmin', title: 'Capítulo 1: De Paleta a Carmín', sections: kantoFirstSections },
  { slug: 'lavanda-azulona', title: 'Capítulo 2: Lavanda y Azulona', sections: kantoLaterSections.slice(0, 2) },
  { slug: 'fucsia-azafran', title: 'Capítulo 3: Fucsia y Azafrán', sections: kantoLaterSections.slice(2, 5) },
  { slug: 'canela-liga', title: 'Capítulo 4: De Canela a la Liga', sections: kantoLaterSections.slice(5) },
  { slug: 'siete-islas', title: 'Capítulo 5: El Rubí y las siete islas', sections: kantoIslandSections.slice(0, 1) },
  { slug: 'zafiro-team-rocket', title: 'Capítulo 6: El Zafiro y el Team Rocket', sections: kantoIslandSections.slice(1) },
] as const;

export const kantoFirstSources: Extract<GuideBlock, { kind: 'sources' }>['sources'] = [
  { title: 'Guia das Ilhas Sevii', href: 'https://forums.pokemmo.com/index.php?/topic/180094-pt-br-guia-das-ilhas-sevii/', contribution: 'Traducción comunitaria de Biel de la guía de DoctorPBC: recorrido de Rubí, pase y Zafiro; no se ha comprobado en el cliente. Relaciona la entrega del Zafiro con el acceso a Cueva Celeste, sin confirmar otras condiciones actuales.' },
  { title: 'I have problem with go to Sevii Islands', href: 'https://forums.pokemmo.com/index.php?/topic/161513-i-have-problem-with-go-to-sevii-islands/', contribution: 'Respuestas de la comunidad sobre volver a buscar a Bill en Isla Canela tras rechazar su invitación; no establecen su estado después de la Liga.' },
  { title: 'Guía de Kanto', href: 'https://codigocero.wixsite.com/pokemmo/kanto', contribution: 'Recorrido comunitario en español y orientación sobre Bill en el Centro Pokémon de Canela.' },
  { title: 'Icefall Cave', href: 'https://pokemmo.shoutwiki.com/wiki/Icefall_Cave', contribution: 'Referencia comunitaria para Lorelei y la Cueva Cascada; contrastada mediante fragmento indexado.' },
  { title: 'Rocket Warehouse', href: 'https://www.pikammo.fr/Pokemmo/en/locations/rocket-warehouse', contribution: 'Listado comunitario que sitúa el Zafiro después del científico.' },
  { title: 'Le Guide de Kanto', href: 'https://forums.pokemmo.com/index.php?/topic/168301-le-guide-de-kanto-fran%C3%A7ais/', contribution: 'Recorrido comunitario de PokeMMO desde Pueblo Paleta hasta Ciudad Carmín.', consulted: '2026-12-14' },
  { title: 'Zona Safari de Kanto', href: 'https://www.poketools.com/firered/kanto-safari-zone', contribution: 'Planos de Rojo Fuego de las cuatro zonas de Safari de PokeTools; capturas del 14 de diciembre de 2026, con marcas añadidas.', consulted: '2026-12-14' },
  { title: 'Atlas de mapas de Game Boy Advance', href: 'https://www.vgmaps.com/Atlas/GBA/index.htm', contribution: 'Planos de Rojo Fuego para VGMaps: Bosque Verde y escondite Rocket de Jaromaru y gimnasios de Carmín, Fucsia, Azafrán y Ciudad Verde de Lord RM; capturas del 14 de diciembre de 2026, con marcas añadidas salvo en Carmín. Planos de Cueva Cascada y Almacén Rocket de Jaromaru, capturados el 18 de diciembre de 2026: referencia geométrica de Rojo Fuego y Verde Hoja, con marcas numéricas añadidas; personajes y eventos pueden diferir en PokeMMO. El recorrido de PokeMMO se documenta en las fuentes comunitarias.', consulted: '2026-12-18' },
  { title: 'Mapas de ubicaciones de Kanto', href: 'https://poketrainervault.com/fire-red-leaf-green/guides/locations/', contribution: 'Planos de las mazmorras de Rojo Fuego de Poké Trainer Vault; capturas del 14 de diciembre de 2026, con marcas añadidas.', consulted: '2026-12-14' },
  { title: 'Datos de mapas de Rojo Fuego', href: 'https://github.com/pret/pokefirered/tree/ce6406d8c2eaf46d543c8a2606de0c3cb1951982/data/maps', contribution: 'Datos de plantas y conexiones de Rojo Fuego para contrastar las escaleras y los portales.', consulted: '2026-12-14' },
  { title: 'El Rubí en Monte Ascuas', href: 'https://guidestrats.com/pokemon-frlg-ruby/', contribution: 'Guía y captura de ReOcelot en Guide Strats, con sus marcas originales para el primer grupo de rocas; Rojo Fuego y Verde Hoja se usan como referencia geométrica.', consulted: '2026-12-18' },
  { title: 'Túnel Roca: recorrido y escaleras', href: 'https://guidestrats.com/pokemon-frlg-walkthrough-part-7/', contribution: 'Recorrido y capturas de Rojo Fuego de Guide Strats, por ReOcelot, para contrastar las escaleras.', consulted: '2026-12-14' },
  { title: 'Victory Road: Inside Victory Road', href: 'https://game8.co/games/Pokemon-FireRed-LeafGreen/archives/582573#hm_102', contribution: 'Referencia de Rojo Fuego para los pulsadores y plataformas de Calle Victoria.', consulted: '2026-12-14' },
  { title: 'Silph Co.: portal, tarjeta y puerta', href: 'https://guidestrats.com/pokemon-frlg-walkthrough-part-10/', contribution: 'Capturas del recorrido de Rojo Fuego de Guide Strats, por ReOcelot, obtenidas el 14 de diciembre de 2026; incluye marcas de la fuente y añadidas.', consulted: '2026-12-14' },
  { title: 'How to get to Giovanni in Silph Co.?', href: 'https://www.supercheats.com/gameboyadvance/questions/pokemonfirered/381281/how-to-get-to-giovanni-in-silp.htm', contribution: 'Referencia de Rojo Fuego para localizar la puerta y el portal junto a la mesa.', consulted: '2026-12-14' },
  { title: 'Kanto Complete Walkthrough', href: 'https://seviichamp.blogspot.com/2022/12/pokemmo-farm-guide-walkthrough-kanto.html', contribution: 'Copia de la guía comunitaria de MightyBoxer: secuencia de la historia y ubicaciones.', consulted: '2026-12-14' },
];
