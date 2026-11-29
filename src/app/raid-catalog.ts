export const RAID_ROOT = '/compendio/pve/incursiones-legendarias';
export const RAID_NAMES = { heatran: 'Heatran', cresselia: 'Cresselia', meloetta: 'Meloetta', cobalion: 'Cobalion', terrakion: 'Terrakion', virizion: 'Virizion' } as const;
export type RaidId = keyof typeof RAID_NAMES;
export const RAID_IDS = Object.keys(RAID_NAMES) as RaidId[];

const loadComponent = () => import('./raid-guide').then(m => m.RaidGuide);
export const RAID_INTRO = {
  title: 'RAIDS LEGENDARIAS PERMANENTES', category: 'PvE', path: RAID_ROOT,
  subtitle: 'Desbloquea las raids, reúne un Link de cuatro y prepara tu primer combate.',
  topicsId: 'raid-intro-topics', loadComponent,
  contents: [
    { id: 'incursiones', title: 'Qué es una raid legendaria' },
    { id: 'requisitos', title: 'Cómo desbloquearlas' },
    { id: 'formar-un-link', title: 'Cómo encontrar a tu grupo' },
    { id: 'preparacion', title: 'Cómo preparar los cuatro equipos' },
  ],
} as const;

export function raidCatalogEntry(id: RaidId) {
  return {
    title: `RAID DE ${RAID_NAMES[id].toUpperCase()}`, category: 'PvE', path: `${RAID_ROOT}/${id}`,
    subtitle: `Ubicación, equipos y turnos para vencer a ${RAID_NAMES[id]} en PokeMMO.`,
    topicsId: `raid-${id}-topics`, loadComponent,
    contents: [
      { id: 'plan', title: 'Cómo se juega esta raid' },
      { id: 'ubicacion', title: 'Dónde está y cómo llegar' },
      { id: 'mecanicas', title: `Qué hace ${RAID_NAMES[id]}` },
      { id: 'equipos', title: 'Qué lleva cada jugador' },
      { id: 'turnos', title: 'Turno a turno' },
      { id: 'otras-estrategias', title: 'Otras estrategias' },
    ],
  } as const;
}
