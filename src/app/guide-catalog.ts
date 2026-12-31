import { RAID_INTRO, raidCatalogEntry } from './raid-catalog';
import { chapteredGuide } from './guide-routing';
import type { GuideCatalogEntry } from './guide-routing';

/** Public guide destinations and the table of contents shared by both indexes. */
export const GUIDE_CATALOG = {
  pvp: {
    topicsId: 'pvp-introduction-topics', loadComponent: () => import('./pvp-fundamentos').then(m => m.PvpFundamentos),
    title: 'Introducción al competitivo', category: 'PvP', path: '/compendio/pvp/fundamentos',
    description: 'Introducción al competitivo de PokeMMO: modalidades, preparación, equipos y práctica PvP para la comunidad de Black Talon.',
    subtitle: 'Una primera mirada al PvP de PokeMMO',
    contents: [
      { id: 'introduccion-modalidades', title: 'Formas de jugar al PvP' },
      { id: 'introduccion-tipos', title: 'Lo esencial antes de crear un equipo' },
      { id: 'introduccion-sinergia', title: 'Construcción de equipos' },
      { id: 'introduccion-combate', title: 'La idea detrás de cada combate' },
    ],
  },
  pvpDictionary: {
    topicsId: 'pvp-dictionary-topics', loadComponent: () => import('./pvp-dictionary').then(m => m.PvpDictionary),
    title: 'Diccionario de PvP', category: 'PvP', path: '/compendio/pvp/diccionario',
    subtitle: 'Consulta la jerga del competitivo de PokeMMO y sus variantes.',
    contents: [{ id: 'buscar-terminos', title: 'Buscar términos' }],
  },
  teambuilding: {
    topicsId: 'pvp-teambuilding-topics', loadComponent: () => import('./pvp-teambuilding').then(m => m.PvpTeambuilding),
    title: 'Construcción de equipos', category: 'PvP', path: '/compendio/pvp/construccion-de-equipos',
    description: 'Guía de construcción de equipos de PokeMMO: analiza un equipo de Singles OU, impórtalo y compara un ajuste con la calculadora de daño.',
    subtitle: 'Aprende a leer, probar y ajustar un equipo de Singles OU de PokeMMO.',
    contents: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'equipo-de-ejemplo', title: 'Del plan al equipo de seis' },
      { id: 'probar-y-ajustar', title: 'Prueba y ajusta el equipo' },
    ],
  },
  showdown: {
    topicsId: 'pvp-showdown-topics', loadComponent: () => import('./pvp-showdown').then(m => m.PvpShowdown),
    title: 'PokeMMO Showdown', category: 'PvP', path: '/compendio/pvp/pokemmo-showdown',
    description: 'Aprende a entrar a PokeMMO Showdown, importar y validar equipos, retar a un amigo y consultar herramientas de PvP.',
    subtitle: 'Prepara un equipo en el simulador y pruébalo con un amigo antes de montarlo en el juego.',
    contents: [
      { id: 'cuenta-y-acceso', title: 'Qué es y cómo entrar' },
      { id: 'preparar-equipo', title: 'Prepara el equipo en el Teambuilder' },
      { id: 'retar-a-un-amigo', title: 'Reta a un amigo' },
      { id: 'recursos-del-simulador', title: 'Recursos para seguir practicando' },
    ],
  },
  breeding: {
    topicsId: 'breeding-topics', loadComponent: () => import('./breeding-guide').then(m => m.BreedingGuide),
    title: 'CRIANZA EN POKEMMO', category: 'PvE', path: '/compendio/pve/crianza',
    subtitle: 'Planea qué heredará el huevo antes de entregar a los padres.',
    contents: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'conceptos', title: 'Conceptos fundamentales' },
      { id: 'ahorro', title: 'Consejos de ahorro' },
      { id: 'antes-de-criar', title: 'Consejos antes de criar' },
      { id: 'simulador', title: 'Simulador de cruce' },
    ],
  },
  farmingBasics: {
    topicsId: 'farming-basics-topics', loadComponent: () => import('./farming-basics').then(m => m.FarmingBasics),
    title: 'GUÍA BÁSICA DE FARMEO PARA PRINCIPIANTES', category: 'PvE', path: '/compendio/pve/farmeo-para-principiantes',
    subtitle: 'Descubre cómo se gana dinero en PokeMMO, prueba tus primeras revanchas y ahorra para seguir la historia.',
    contents: [
      { id: 'primeros-pokeyen', title: 'Cómo se gana dinero en PokeMMO' },
      { id: 'entrenadores', title: 'Tus primeras revanchas' },
      { id: 'mejorar-equipo', title: 'Avanza por las regiones sin gastar de más' },
      { id: 'otros-farmeos', title: 'Qué probar cuando quieras dar el siguiente paso' },
    ],
  },
  pokemmoHub: {
    topicsId: 'pokemmo-hub-topics', loadComponent: () => import('./pokemmo-hub').then(m => m.PokemmoHub),
    title: 'POKEMMO HUB: GUÍA PRÁCTICA', category: 'PvE', path: '/compendio/pve/pokemmo-hub',
    subtitle: 'Encuentra Pokémon, consulta el mercado y prepara tu próximo proyecto sin salir del navegador.',
    contents: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'encontrar-pokemon', title: 'Buscador de Pokémon' },
      { id: 'consultar-precios', title: 'Historial de precios de cosméticos' },
      { id: 'preparar-proyecto', title: 'Prepara tu próximo proyecto' },
      { id: 'otras-herramientas', title: 'Otras herramientas útiles' },
    ],
  },
  gymIntro: {
    topicsId: 'pve-gym-intro-topics', loadComponent: () => import('./gym-intro').then(m => m.GymIntro),
    title: 'INTRODUCCION A RE-RUNS DE GYMS', category: 'PvE', path: '/compendio/pve/introduccion-farmeo-gimnasios',
    subtitle: 'Aprende a preparar tu equipo y completar tus primeras rondas de revanchas.',
    contents: [
      { id: 'introduccion', title: 'Qué es un re-run de gimnasios' },
      { id: 'requisitos', title: 'Antes de empezar' },
      { id: 'equipo-inicial', title: 'El equipo' },
      { id: 'secuencia', title: 'Cómo combatir' },
      { id: 'ruta', title: 'Ruta por regiones' },
    ],
  },
  speedrunKanto: chapteredGuide({
    topicsId: 'speedrun-kanto-topics', title: 'Guía de Speedrun - Kanto', category: 'PvE',
    path: '/compendio/pve/speedrun-kanto', firstChapterAtRoot: true, subtitle: 'Recorre la historia de Kanto y las siete islas hasta entregar el Zafiro a Celio.',
    chapters: [
      { slug: 'paleta-carmin', title: 'Capítulo 1: De Paleta a Carmín', description: 'Empieza la historia de Kanto en PokeMMO: cruza el Bosque Verde y el Monte Moon, pasa por Ciudad Celeste y consigue la medalla de Ciudad Carmín.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterOne) },
      { slug: 'lavanda-azulona', title: 'Capítulo 2: Lavanda y Azulona', description: 'Cruza el Túnel Roca hasta Pueblo Lavanda, consigue la medalla de Ciudad Azulona y recorre el escondite del Team Rocket en PokeMMO.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterTwo) },
      { slug: 'fucsia-azafran', title: 'Capítulo 3: Fucsia y Azafrán', description: 'Consigue la Poké Flauta en la Torre Pokémon, recorre el gimnasio de Ciudad Fucsia y sigue los mapas de Silph S. A. y del gimnasio de Azafrán en PokeMMO.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterThree) },
      { slug: 'canela-liga', title: 'Capítulo 4: De Canela a la Liga', description: 'Encuentra la llave de la Mansión Pokémon, supera el gimnasio de Ciudad Verde y cruza Calle Victoria para llegar a la Liga de Kanto en PokeMMO.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterFour) },
      { slug: 'siete-islas', title: 'Capítulo 5: El Rubí y las siete islas', description: 'Viaja a Isla 1 después de la Liga de Kanto y resuelve el puzle de rocas del Monte Ascuas para entregar el Rubí a Celio en PokeMMO.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterFive) },
      { slug: 'zafiro-team-rocket', title: 'Capítulo 6: El Zafiro y el Team Rocket', description: 'Ayuda a Lorelei en Cueva Cascada, sigue la pista del Zafiro hasta el Almacén Rocket y recupera la gema para entregársela a Celio en PokeMMO.', loadComponent: () => import('./kanto-speedrun').then(m => m.KantoChapterSix) },
    ],
  }),
  speedrun: {
    topicsId: 'speedrun-general-topics', title: 'Guía de Speedrun', category: 'PvE',
    path: '/compendio/pve/speedrun/preparacion', subtitle: 'Prepara tu equipo para pasar la historia.',
    loadComponent: () => import('./speedrun-guide').then(m => m.SpeedrunPreparation),
    contents: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'preparacion', title: 'Preparación' },
    ],
  },
  pve: {
    topicsId: 'pve-pillars-topics', loadComponent: () => import('./pve-pilares').then(m => m.PvePilares),
    title: 'LOS SEIS PILARES, FARMEO DE GYMS (AVANZADO)', category: 'PvE', path: '/compendio/pve/seis-pilares',
    subtitle: 'Una estrategia para revanchas de gimnasio en PokeMMO',
    contents: [
      { id: 'preparacion', title: 'Introducción' },
      { id: 'equipo', title: 'El equipo' },
      { id: 'estrategia', title: 'La idea principal' },
      { id: 'basica', title: 'Ruta básica y avanzadas' },
    ],
  },
  navidad: {
    topicsId: 'navidad-2026-topics', loadComponent: () => import('./navidad-guide').then(m => m.NavidadGuide),
    title: 'Evento de Navidad 2026', category: 'PvE', path: '/compendio/pve/navidad-2026',
    seoTitle: 'Navidad 2026 en PokeMMO: guía de farmeo y raids',
    description: 'Cómo conseguir regalos y cajas, elegir un farmeo y encontrar las raids del evento de Navidad 2026 en PokeMMO.',
    subtitle: 'Guía de farmeos y actividades del evento de Navidad 2026 en PokeMMO: cajas de PvP, regalos, enjambres, raids y búsqueda de shinies.',
    contents: [
      { id: 'que-es', title: 'Qué es el evento de Navidad', inPage: { title: 'El evento y hasta cuándo dura' } },
      { id: 'como-jugar', title: 'Farmeos recomendados', inPage: { children: [
        { id: 'randoms', title: 'Cajas de Navidad en Xmas Randoms' },
        { id: 'regalos', title: 'Regalos de Navidad y de Santa' },
        { id: 'swarms', title: 'Enjambres navideños' },
      ] } },
      { id: 'raids', title: 'Raids de esta temporada', inPage: { groupOnly: true, children: [
        { id: 'jefes', title: 'Jefes disponibles' },
        { id: 'suicune', title: 'Raid de Suicune Alfa' },
      ] } },
      { id: 'shiny', title: 'Actividad Extra - Bono shiny' },
    ],
  },
  raidIntro: RAID_INTRO,
  heatran: raidCatalogEntry('heatran'),
  cresselia: raidCatalogEntry('cresselia'),
  meloetta: raidCatalogEntry('meloetta'),
  cobalion: raidCatalogEntry('cobalion'),
  terrakion: raidCatalogEntry('terrakion'),
  virizion: raidCatalogEntry('virizion'),
} as const;

export const GUIDES: readonly GuideCatalogEntry[] = Object.values(GUIDE_CATALOG);
export const GUIDE_CATEGORIES = [...new Set(GUIDES.map(guide => guide.category))].map(category => ({
  id: category.toLowerCase(), name: category, guides: GUIDES.filter(guide => guide.category === category),
}));
