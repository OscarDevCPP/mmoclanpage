import type { WinterImageDecoration } from './winter-image';
import type { RaidId } from './raid-catalog';

type RouteFigure = { readonly file: string; readonly winter: WinterImageDecoration; readonly alt: string; readonly caption: string; readonly width: number; readonly height: number };
interface RaidRoute {
  readonly figures: readonly RouteFigure[];
  readonly steps: readonly string[];
  readonly video: { readonly title: string; readonly url: string };
}

// Recortes didácticos de PokeMMO: las fuentes se enlazan en cada sección de ubicación.
export const RAID_ROUTES: Readonly<Record<RaidId, RaidRoute>> = {
  heatran: {
    figures: [
      { file: 'heatran-terraza', winter: { kind: 'pine', placement: 'top-left', scale: 0.9, edge: 'outside' }, width: 673, height: 310, alt: 'En la sala de roca volcánica, la flecha señala la escalera de la terraza superior.', caption: 'Escalera de la terraza superior (OfficialDarku, 16:12).' },
      { file: 'heatran-pasillo', winter: { kind: 'vertical-log', placement: 'right', scale: 0.84, edge: 'outside' }, width: 486, height: 343, alt: 'En el cruce de la cueva, la flecha gira hacia el pasillo estrecho entre paredes de roca.', caption: 'Localiza el pasillo estrecho al cruzar las terrazas (OfficialDarku, 16:37).' },
    ],
    steps: [
      'Desde Zona Sobrevivir, sal por la Ruta 226 y sigue por la Ruta 227 hasta Montaña Dura. Continúa por el sendero exterior hasta entrar en la cueva.',
      'Dentro, cruza la sala grande y cambia de nivel por las escaleras hasta llegar a la sala del altar. Para seguir los cruces del interior, abre el vídeo desde el recorrido de la montaña.',
    ],
    video: { title: 'Ver el recorrido de Montaña Dura — OfficialDarku (15:32, en inglés)', url: 'https://www.youtube.com/watch?v=rhlmIZxO08o&t=932s' },
  },
  cresselia: {
    figures: [
      { file: 'cresselia-puerto', winter: { kind: 'horizontal-log', placement: 'top', scale: 0.86, edge: 'outside' }, width: 430, height: 225, alt: 'Flecha hacia la pasarela de madera que une el lado oeste del puerto con el barco.', caption: 'Ciudad Canal: ve al muelle señalado (Laion Games, 6:28).' },
      { file: 'cresselia-isla', winter: { kind: 'vertical-log', placement: 'right', scale: 0.78, edge: 'outside' }, width: 391, height: 270, alt: 'Mapa de Isla Plenilunio: desde el embarcadero, la flecha señala el paso al norte por el lado este.', caption: 'Isla Plenilunio: busca el paso al norte por el lado este (Laion Games, 6:28).' },
    ],
    steps: [
      'En Ciudad Canal, habla con el personaje cerca de la casa del marinero y toma el barco a Isla Plenilunio desde el puerto.',
      'Al bajar del barco, camina hacia el este. Sube las escaleras y sigue hacia el norte, hacia el claro donde está la entrada.',
    ],
    video: { title: 'Ver el puerto y el camino en la isla — Laion Games (6:18, en portugués)', url: 'https://www.youtube.com/watch?v=UDyypmlCrAw&t=378s' },
  },
  meloetta: {
    figures: [
      { file: 'meloetta-estacion', winter: { kind: 'pine', placement: 'top-right', scale: 0.9, edge: 'outside' }, width: 300, height: 209, alt: 'Flecha hacia la puerta de la Estación Engranaje, arriba de las escaleras.', caption: 'Entra por la puerta de la Estación Engranaje (Laion Games, 5:32).' },
      { file: 'meloetta-anden', winter: { kind: 'horizontal-log', placement: 'top', scale: 0.84, edge: 'outside' }, width: 287, height: 191, alt: 'Flecha sobre la franja marrón del suelo de la estación.', caption: 'Sigue la línea marrón hasta el andén a Pueblo Biscuit (Laion Games, 5:32).' },
      { file: 'meloetta-altar', winter: { kind: 'vertical-log', placement: 'right', scale: 0.85, edge: 'outside' }, width: 297, height: 250, alt: 'Flecha hacia los escalones de madera de la plataforma del altar luminoso.', caption: 'En Pueblo Biscuit, sube a la plataforma del altar (Laion Games, 5:32).' },
    ],
    steps: [
      'En Ciudad Mayólica, entra en la Estación Engranaje y toma la línea marrón hacia Pueblo Biscuit. No necesitas combatir en el metro para llegar.',
      'En Pueblo Biscuit, busca el altar luminoso sobre una plataforma con escaleras. El vídeo muestra cómo se ve al llegar.',
    ],
    video: { title: 'Ver la estación, el tren y el altar — Laion Games (5:24, en portugués)', url: 'https://www.youtube.com/watch?v=GEOxACdjk-I&t=324s' },
  },
  cobalion: {
    figures: [
      { file: 'cobalion-primera', winter: { kind: 'vertical-log', placement: 'right', scale: 0.88, edge: 'outside' }, width: 457, height: 352, alt: 'En la primera sala, el trazo rojo cruza hacia el este y gira al sur, hacia la escalera junto al muro central.', caption: 'Primera sala: rodea la roca central hasta la escalera (Laion Games, 6:05).' },
      { file: 'cobalion-segunda', winter: { kind: 'pine', placement: 'top-right', scale: 0.92, edge: 'outside' }, width: 422, height: 267, alt: 'En la segunda sala, el trazo rojo sube desde el acceso oeste, cruza hacia el este y gira al norte hacia la escalera central.', caption: 'Segunda sala: toma la escalera central hacia Estancia Orientación (Laion Games, 6:05).' },
    ],
    steps: [
      'En Teselia, usa Surf desde la Ruta 6 para llegar a la entrada de Cueva Loza.',
      'En la primera sala, avanza hacia el este. Rodea la roca del centro por arriba y baja hacia la escalera junto a la roca.',
      'En la segunda sala, avanza desde el lado oeste hacia la escalera central. Sube para llegar a la Estancia Orientación (Guidance Chamber).',
    ],
    video: { title: 'Ver los mapas de Cueva Loza — Laion Games (5:50, en portugués)', url: 'https://www.youtube.com/watch?v=IotP2p-VR6c&t=350s' },
  },
  terrakion: {
    figures: [
      { file: 'terrakion-entrada', winter: { kind: 'pine', placement: 'top-left', scale: 0.84, edge: 'outside' }, width: 459, height: 231, alt: 'Desde el arco de piedra de la Liga, la flecha apunta a la boca de la cueva a la derecha.', caption: 'Desde la Liga, entra por la cueva de la derecha (Laion Games, 5:33).' },
      { file: 'terrakion-escalera', winter: { kind: 'horizontal-log', placement: 'top', scale: 0.88, edge: 'outside' }, width: 469, height: 231, alt: 'En el piso con dos escaleras, la flecha señala la de la izquierda.', caption: 'Dentro, baja por la escalera de la izquierda (Laion Games, 5:33).' },
      { file: 'terrakion-camara', winter: { kind: 'vertical-log', placement: 'right', scale: 0.8, edge: 'outside' }, width: 459, height: 213, alt: 'En el piso siguiente, el trazo sale desde el pasillo central y gira hacia la abertura de la izquierda.', caption: 'Toma la abertura de la izquierda para entrar en la Cámara de Pruebas (Laion Games, 5:33).' },
    ],
    steps: [
      'Desde la Liga Pokémon de Teselia, baja a la entrada superior de Calle Victoria. Entra por la abertura a la derecha del arco de piedra.',
      'En la sala con dos escaleras, baja por la de la izquierda. En la sala siguiente, toma la abertura a la izquierda para llegar a la Cámara de Pruebas (Trial Chamber).',
    ],
    video: { title: 'Ver las tres entradas señaladas — Laion Games (5:22, en portugués)', url: 'https://www.youtube.com/watch?v=y9z2MaeDtNw&t=322s' },
  },
  virizion: {
    figures: [
      { file: 'virizion-desvio', winter: { kind: 'pine', placement: 'top-right', scale: 0.85, edge: 'outside' }, width: 459, height: 266, alt: 'Mapa del extremo este del Bosque Azulejo: una flecha roja señala el paso al norte entre los árboles.', caption: 'Al este del camino principal, toma el paso al norte hacia Claro Reflexión (Laion Games, 4:35).' },
    ],
    steps: [
      'Entra en el Bosque Azulejo, en Teselia. Desde el camino principal, busca el paso hacia el este, a la derecha en el mapa.',
      'Sigue por el lado este y luego toma el paso al norte, hacia el Claro Reflexión (Rumination Field), donde está el altar.',
    ],
    video: { title: 'Ver el desvío en el mapa del bosque — Laion Games (4:35, en portugués)', url: 'https://www.youtube.com/watch?v=wLeXnTjLYEY&t=275s' },
  },
};
