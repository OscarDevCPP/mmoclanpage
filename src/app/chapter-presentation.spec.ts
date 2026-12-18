import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GUIDE_CATALOG } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { SpeedrunPreparation, SpeedrunTeam, SpeedrunRegions } from './speedrun-guide';
import { KantoChapterOne, KantoChapterTwo, KantoChapterThree, KantoChapterFour, KantoChapterFive, KantoChapterSix } from './kanto-speedrun';

describe('Presentación de guías por capítulos', () => {
  it('deriva el índice completo de los contenidos originales y conserva las rutas y fragmentos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(guideRoutes([GUIDE_CATALOG.speedrun, GUIDE_CATALOG.speedrunKanto, GUIDE_CATALOG.breeding]))] });
    const harness = await RouterTestingHarness.create();
    const cases = [
      { title: 'Guía de Speedrun', chapters: [new SpeedrunPreparation().guide, new SpeedrunTeam().guide, new SpeedrunRegions().guide] },
      { title: 'Guía de Speedrun - Kanto', chapters: [new KantoChapterOne().guide, new KantoChapterTwo().guide, new KantoChapterThree().guide, new KantoChapterFour().guide, new KantoChapterFive().guide, new KantoChapterSix().guide] },
    ];
    for (const item of cases) {
      await harness.navigateByUrl(item.chapters[0].path);
      let page = harness.routeNativeElement!;
      expect(page.querySelectorAll('h1')).toHaveLength(1);
      expect(page.querySelector('h1')?.textContent).toBe(item.title);
      expect(page.querySelectorAll('nav.contents')).toHaveLength(1);
      expect(page.querySelector('.chapter-heading')?.textContent).toBe(item.chapters[0].subtitle);
      const groups = [...page.querySelectorAll('.contents > ol > li')];
      expect(groups).toHaveLength(item.chapters.length);
      for (const [index, chapter] of item.chapters.entries()) {
        const group = groups[index];
        expect(group.querySelector('a')?.getAttribute('href')).toBe(chapter.path);
        const links = [...group.querySelectorAll(':scope > ol > li > a')];
        expect(links.map(link => link.getAttribute('href'))).toEqual(chapter.contents.map(section => `${chapter.path}#${section.id}`));
        expect(links.map(link => link.textContent)).toEqual(chapter.contents.map(section => section.title));
        expect(chapter.contents.map(section => section.id)).toEqual(chapter.sections.map(section => section.id));
      }
      expect(page.querySelector('section h3')).toBeTruthy();
      for (const chapter of item.chapters.slice(1)) {
        await harness.navigateByUrl(`${chapter.path}#${chapter.contents[0].id}`);
        page = harness.routeNativeElement!;
        expect(page.querySelectorAll('h1')).toHaveLength(1);
        expect(page.querySelector('h1')?.textContent).toBe(chapter.subtitle);
        expect(page.querySelector('.contents')).toBeNull();
        expect(page.querySelector('section h2')).toBeTruthy();
        expect(page.querySelector(`#${chapter.contents[0].id}`)).toBeTruthy();
      }
    }
    await harness.navigateByUrl(GUIDE_CATALOG.breeding.path);
    const single = harness.routeNativeElement!;
    expect(single.querySelector('h1')?.textContent).toBe(GUIDE_CATALOG.breeding.title);
    expect(single.querySelectorAll('.contents')).toHaveLength(1);
    expect(single.querySelectorAll('.contents a')).toHaveLength(GUIDE_CATALOG.breeding.contents.length);
  });
});
