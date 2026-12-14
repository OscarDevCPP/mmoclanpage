import type { GuideBlock, GuideSection } from './guide-content';

// Contenido en preparación: no está conectado al catálogo ni a rutas públicas.
const plain = (text: string) => [{ text, marks: [] }];
const steps = (id: string, values: readonly string[]): GuideBlock => ({
  kind: 'list', id, ordered: true,
  items: values.map((value, index) => ({ id: `${id}-${index + 1}`, runs: plain(value) })),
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
      'Entra en el puerto y presenta el ticket para subir al S. S. Anne. Busca la escalera que conduce al capitán: antes combatirás contra tu rival.',
      'Habla con el capitán y recibe Corte. Sal del barco y corta el árbol que bloquea el acceso al gimnasio.',
      'Examina las papeleras hasta encontrar el primer interruptor. El segundo está en una papelera inmediatamente contigua: comprueba las cuatro direcciones.',
      'Cuando se abra el paso, derrota a Lt. Surge para conseguir la tercera medalla.',
    ]),
  ]),
];

export const kantoFirstSources: Extract<GuideBlock, { kind: 'sources' }>['sources'] = [
  { title: 'Le Guide de Kanto', href: 'https://forums.pokemmo.com/index.php?/topic/168301-le-guide-de-kanto-fran%C3%A7ais/', contribution: 'Recorrido comunitario de PokeMMO desde Pueblo Paleta hasta Ciudad Carmín.', consulted: '2026-12-14' },
  { title: 'Kanto Complete Walkthrough', href: 'https://seviichamp.blogspot.com/2022/12/pokemmo-farm-guide-walkthrough-kanto.html', contribution: 'Copia de la guía comunitaria de MightyBoxer: secuencia de la historia y ubicaciones.', consulted: '2026-12-14' },
];
