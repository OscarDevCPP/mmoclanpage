import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { KantoChapterOne, KantoChapterTwo, KantoChapterThree, KantoChapterFour } from './kanto-speedrun';

describe('Guía Speedrun de Kanto', () => {
  it('tiene una sola entrada y cuatro destinos ordenados', () => {
    const entry = GUIDE_CATALOG.speedrunKanto;
    expect(GUIDES.filter(item => item.topicsId === entry.topicsId)).toHaveLength(1);
    const paths = entry.contents.map(item => item.path);
    expect(paths).toEqual(['/compendio/pve/speedrun-kanto', ...['lavanda-azulona', 'fucsia-azafran', 'canela-liga'].map(slug => `/compendio/pve/speedrun-kanto/${slug}`)]);
    expect(guideRoutes([entry]).map(route => `/${route.path}`)).toEqual(paths);
  });
  it('intercala el plano del bosque y continúa la numeración sin alterar el inicio predeterminado', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterOne().guide);
    await fixture.whenStable();
    const section = (fixture.nativeElement as HTMLElement).querySelector('#bosque-plateada')!;
    const lists = section.querySelectorAll('ol');
    const image = section.querySelector('img')!;
    expect(lists).toHaveLength(2);
    expect(lists[0].hasAttribute('start')).toBe(false);
    expect(lists[0].textContent).toContain('Atraviesa el Bosque Verde');
    expect(lists[0].querySelectorAll('li')).toHaveLength(1);
    expect(image.getAttribute('src')).toContain('bosque-verde-plano.webp');
    expect(image.getAttribute('alt')).toContain('giros 2 y 3');
    expect(lists[0].compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(image.compareDocumentPosition(lists[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(lists[1].getAttribute('start')).toBe('2');
    expect(lists[1].querySelectorAll('li')).toHaveLength(2);
    expect(lists[1].textContent).toContain('derrota a Brock');
    expect((fixture.nativeElement as HTMLElement).querySelector('#paleta-verde ol')?.hasAttribute('start')).toBe(false);
  });
  it('mantiene secciones y anclas coherentes en cada capítulo', () => {
    const chapters = [new KantoChapterOne(), new KantoChapterTwo(), new KantoChapterThree(), new KantoChapterFour()];
    chapters.forEach((chapter, index) => {
      expect(chapter.guide.path).toBe(GUIDE_CATALOG.speedrunKanto.contents[index].path);
      expect(chapter.guide.contents.map(section => section.id)).toEqual(chapter.guide.sections.map(section => section.id));
    });
  });
});
