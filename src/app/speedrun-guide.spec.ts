import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { SpeedrunPreparation } from './speedrun-guide';

describe('Guía general de speedrun', () => {
  it('registra una sola ruta y conserva las siete secciones y fragmentos', () => {
    const entry = GUIDE_CATALOG.speedrun;
    const guide = new SpeedrunPreparation().guide;
    const ids = ['punto-de-partida', 'desbloqueos', 'nivel', 'atacante', 'apoyo', 'kanto', 'otras-regiones'];
    expect(GUIDES.filter(item => item.topicsId === entry.topicsId)).toHaveLength(1);
    expect(entry.path).toBe('/compendio/pve/speedrun/preparacion');
    expect(guideRoutes([entry]).map(route => route.path)).toEqual([entry.path.slice(1)]);
    expect(entry.contents.map(item => item.id)).toEqual(ids);
    expect(guide.sections.map(section => section.id)).toEqual(ids);
    expect(guide.contents).toEqual(entry.contents);
  });
  it('presenta índice de fragmentos, fuentes finales y ningún capítulo', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(guideRoutes([GUIDE_CATALOG.speedrun]))] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.speedrun.path);
    const page = harness.routeNativeElement!;
    const links = [...page.querySelectorAll('nav.contents a')];
    expect(links).toHaveLength(7);
    for (const [index, item] of GUIDE_CATALOG.speedrun.contents.entries()) {
      expect(links[index].getAttribute('href')).toContain(`#${item.id}`);
      expect(page.querySelector(`#${item.id}`)).toBeTruthy();
    }
    expect(page.querySelectorAll('footer#fuentes')).toHaveLength(1);
    expect(page.querySelector('.chapter-heading')).toBeNull();
    expect(page.textContent).not.toContain('Capítulo');
  });
});
