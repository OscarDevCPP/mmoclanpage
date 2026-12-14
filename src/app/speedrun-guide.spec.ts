import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { SpeedrunPreparation, SpeedrunRegions, SpeedrunTeam } from './speedrun-guide';

describe('Guía general de speedrun', () => {
  it('registra una sola guía con rutas estáticas y capítulos en orden', () => {
    const entry = GUIDE_CATALOG.speedrun;
    expect(GUIDES.filter(guide => guide.topicsId === entry.topicsId)).toHaveLength(1);
    expect(entry.contents.map(chapter => chapter.path)).toEqual([
      '/compendio/pve/speedrun/preparacion', '/compendio/pve/speedrun/equipo', '/compendio/pve/speedrun/regiones',
    ]);
    expect(guideRoutes([entry]).map(route => route.path)).toEqual(entry.contents.map(chapter => chapter.path!.slice(1)));
  });
  it('mantiene índices locales y rutas de capítulo coherentes', () => {
    const guides = [new SpeedrunPreparation().guide, new SpeedrunTeam().guide, new SpeedrunRegions().guide];
    guides.forEach((guide, index) => {
      expect(guide.path).toBe(GUIDE_CATALOG.speedrun.contents[index].path);
      expect(guide.contents.map(item => item.id)).toEqual(guide.sections.map(section => section.id));
    });
  });
});
