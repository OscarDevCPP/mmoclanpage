import type { RaidId } from './raid-catalog';

type RouteFigure = { readonly file: string; readonly alt: string; readonly caption: string };
interface RaidRoute {
  readonly figures: readonly RouteFigure[];
  readonly steps: readonly string[];
  readonly video: { readonly title: string; readonly url: string };
}

// Esquemas propios, no a escala. Los vídeos enlazados muestran los puntos de referencia en PokeMMO.
export const RAID_ROUTES: Readonly<Record<RaidId, RaidRoute>> = {
  heatran: {
    figures: [
      { file: 'heatran-acceso', alt: 'Zona Sobrevivir → Rutas 226 y 227 → entrada de Montaña Dura.', caption: 'Tramo exterior: de Zona Sobrevivir a la entrada de la cueva.' },
      { file: 'heatran-interior', alt: 'En Montaña Dura, cruza la sala grande, cambia de nivel por las escaleras y sigue hasta el altar.', caption: 'Tramo interior: el vídeo de abajo muestra los giros entre terrazas.' },
    ],
    steps: [
      'Desde Zona Sobrevivir, sal por la Ruta 226 y sigue por la Ruta 227 hasta Montaña Dura. Continúa por el sendero exterior hasta entrar en la cueva.',
      'Dentro, cruza la sala grande y cambia de nivel por las escaleras hasta llegar a la sala del altar. Para seguir los cruces del interior, abre el vídeo desde el recorrido de la montaña.',
    ],
    video: { title: 'Ver el recorrido de Montaña Dura (15:32, en inglés)', url: 'https://www.youtube.com/watch?v=rhlmIZxO08o&t=932s' },
  },
  cresselia: {
    figures: [{ file: 'cresselia', alt: 'Del barco en Ciudad Canal a Isla Plenilunio: sube las escaleras al este y sigue al norte.', caption: 'En la isla, las escaleras al este del embarcadero son tu punto de referencia.' }],
    steps: [
      'En Ciudad Canal, habla con el personaje cerca de la casa del marinero y toma el barco a Isla Plenilunio desde el puerto.',
      'Al bajar del barco, camina hacia el este. Sube las escaleras y sigue hacia el norte, hacia el claro donde está la entrada.',
    ],
    video: { title: 'Ver el puerto y el camino en la isla — Laion Games (6:18, en portugués)', url: 'https://www.youtube.com/watch?v=UDyypmlCrAw&t=378s' },
  },
  meloetta: {
    figures: [{ file: 'meloetta', alt: 'Desde Ciudad Mayólica, entra en la estación y toma la línea marrón a Pueblo Biscuit, donde está el altar.', caption: 'Busca la línea marrón en la estación; te lleva a Pueblo Biscuit.' }],
    steps: [
      'En Ciudad Mayólica, entra en la Estación Engranaje y toma la línea marrón hacia Pueblo Biscuit. No necesitas combatir en el metro para llegar.',
      'En Pueblo Biscuit, busca el altar luminoso sobre una plataforma con escaleras. El vídeo muestra cómo se ve al llegar.',
    ],
    video: { title: 'Ver la estación, el tren y el altar — Laion Games (5:24, en portugués)', url: 'https://www.youtube.com/watch?v=GEOxACdjk-I&t=324s' },
  },
  cobalion: {
    figures: [{ file: 'cobalion', alt: 'Usa Surf desde la Ruta 6. En Cueva Loza, rodea la roca central y sube por la escalera del centro de la segunda sala.', caption: 'Las dos escaleras interiores están marcadas en los mapas del vídeo.' }],
    steps: [
      'En Teselia, usa Surf desde la Ruta 6 para llegar a la entrada de Cueva Loza.',
      'En la primera sala, avanza hacia el este. Rodea la roca del centro por arriba y baja hacia la escalera junto a la roca.',
      'En la segunda sala, avanza desde el lado oeste hacia la escalera central. Sube para llegar a la Estancia Orientación (Guidance Chamber).',
    ],
    video: { title: 'Ver los mapas de Cueva Loza — Laion Games (5:50, en portugués)', url: 'https://www.youtube.com/watch?v=IotP2p-VR6c&t=350s' },
  },
  terrakion: {
    figures: [{ file: 'terrakion', alt: 'Desde la Liga de Teselia, entra por la cueva de la derecha. Dentro, elige la escalera de la izquierda y luego la abertura a la izquierda.', caption: 'Desde la Liga: entrada derecha por fuera; escalera y abertura izquierdas por dentro.' }],
    steps: [
      'Desde la Liga Pokémon de Teselia, baja a la entrada superior de Calle Victoria. Entra por la abertura a la derecha del arco de piedra.',
      'En la sala con dos escaleras, baja por la de la izquierda. En la sala siguiente, toma la abertura a la izquierda para llegar a la Cámara de Pruebas (Trial Chamber).',
    ],
    video: { title: 'Ver las tres entradas señaladas — Laion Games (5:22, en portugués)', url: 'https://www.youtube.com/watch?v=y9z2MaeDtNw&t=322s' },
  },
  virizion: {
    figures: [{ file: 'virizion', alt: 'En el Bosque Azulejo, deja el camino principal por el este y sigue hacia el norte hasta el Claro Reflexión.', caption: 'El claro está al este del camino principal del Bosque Azulejo.' }],
    steps: [
      'Entra en el Bosque Azulejo, en Teselia. Desde el camino principal, busca el paso hacia el este, a la derecha en el mapa.',
      'Sigue por el lado este y luego toma el paso al norte, hacia el Claro Reflexión (Rumination Field), donde está el altar.',
    ],
    video: { title: 'Ver el desvío en el mapa del bosque — Laion Games (4:24, en portugués)', url: 'https://www.youtube.com/watch?v=wLeXnTjLYEY&t=264s' },
  },
};
