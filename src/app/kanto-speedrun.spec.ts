import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { KantoChapterOne, KantoChapterTwo, KantoChapterThree, KantoChapterFour, KantoChapterFive, KantoChapterSix } from './kanto-speedrun';

describe('Guía Speedrun de Kanto', () => {
  it('tiene una sola entrada y seis destinos ordenados', () => {
    const entry = GUIDE_CATALOG.speedrunKanto;
    expect(GUIDES.filter(item => item.topicsId === entry.topicsId)).toHaveLength(1);
    const paths = entry.contents.map(item => item.path);
    expect(paths).toEqual(['/compendio/pve/speedrun-kanto', ...['lavanda-azulona', 'fucsia-azafran', 'canela-liga', 'siete-islas', 'zafiro-team-rocket'].map(slug => `/compendio/pve/speedrun-kanto/${slug}`)]);
    const routes = guideRoutes([entry]);
    expect(routes.map(route => `/${route.path}`)).toEqual(paths);
    routes.forEach((route, index) => {
      expect(route.data?.['chapterNavigation'].previous?.path).toBe(paths[index - 1]);
      expect(route.data?.['chapterNavigation'].next?.path).toBe(paths[index + 1]);
    });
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
    expect(image.closest('figure')?.querySelector('figcaption')?.textContent).toBe('Giros 2 y 3.');
    const moon = (fixture.nativeElement as HTMLElement).querySelector('img[src$="moon1-plano.webp"]')!;
    expect(moon.closest('figure')?.querySelector('figcaption')).toBeNull();
    expect(lists[0].compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(image.compareDocumentPosition(lists[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(lists[1].getAttribute('start')).toBe('2');
    expect(lists[1].querySelectorAll('li')).toHaveLength(2);
    expect(lists[1].textContent).toContain('derrota a Brock');
    expect((fixture.nativeElement as HTMLElement).querySelector('#paleta-verde ol')?.hasAttribute('start')).toBe(false);
  });
  it('intercala los planos del capítulo 2 y mantiene la continuidad de cada lista', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterTwo().guide);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const expected: Record<string, string[]> = {
      'tunel-roca': ['ol', 'tunel-mapa-1f.webp', 'ol', 'tunel-mapa-b1f.webp', 'ol'],
      'azulona-rocket': ['ol', 'rocket-b1-plano.webp', 'ol', 'rocket-b2-plano.webp', 'ol', 'rocket-b3-plano.webp', 'ol', 'rocket-b4-plano.webp', 'ol'],
    };
    for (const [id, sequence] of Object.entries(expected)) {
      const section = root.querySelector(`#${id}`)!;
      const elements = Array.from(section.querySelectorAll('ol, img'));
      expect(elements.map(el => el.tagName === 'OL' ? 'ol' : el.getAttribute('src')!.split('/').at(-1))).toEqual(sequence);
      let next = 1;
      for (const list of Array.from(section.querySelectorAll('ol'))) {
        expect(list.hasAttribute('start') ? Number(list.getAttribute('start')) : 1).toBe(next);
        next += list.querySelectorAll(':scope > li').length;
      }
      expect(Array.from(section.querySelectorAll('img')).every(img => img.getAttribute('alt'))).toBe(true);
    }
  });
  it('intercala los planos de Torre y Fucsia con numeración continua', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterThree().guide);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const expected: Record<string, string[]> = {
      'torre-flauta': ['tower1-plano.webp', 'tower2-plano.webp', 'tower3-plano.webp', 'tower4-plano.webp', 'tower5-plano.webp', 'tower6-plano.webp', 'tower7-plano.webp'],
      'fucsia-safari': ['gimnasio-fuchsia-plano.webp'],
    };
    for (const [id, images] of Object.entries(expected)) {
      const section = root.querySelector(`#${id}`)!;
      const sequence = Array.from(section.querySelectorAll('ol, img'));
      expect(sequence.map(el => el.tagName === 'OL' ? 'ol' : el.getAttribute('src')!.split('/').at(-1))).toEqual([...images.flatMap(image => ['ol', image]), ...(id === 'torre-flauta' ? ['ol'] : [])]);
      let next = 1;
      for (const list of Array.from(section.querySelectorAll('ol'))) {
        expect(list.hasAttribute('start') ? Number(list.getAttribute('start')) : 1).toBe(next);
        next += list.querySelectorAll(':scope > li').length;
      }
      expect(Array.from(section.querySelectorAll('img')).every(img => img.getAttribute('alt'))).toBe(true);
    }
  });
  it('sitúa Silph y el gimnasio de Azafrán junto a sus acciones', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterThree().guide);
    await fixture.whenStable();
    const section = (fixture.nativeElement as HTMLElement).querySelector('#azafran-silph')!;
    const images = ['silph5-plano.webp', 'silph9-plano.webp', 'silph3-plano.webp', 'silph7-plano.webp', 'silph11-plano.webp', 'gimnasio-saffron-plano.webp'];
    const sequence = Array.from(section.querySelectorAll('ol, img'));
    expect(sequence.map(el => el.tagName === 'OL' ? 'ol' : el.getAttribute('src')!.split('/').at(-1))).toEqual(images.flatMap(image => ['ol', image]));
    let next = 1;
    for (const list of Array.from(section.querySelectorAll('ol'))) {
      expect(list.hasAttribute('start') ? Number(list.getAttribute('start')) : 1).toBe(next);
      next += list.querySelectorAll(':scope > li').length;
    }
    expect(section.textContent).toContain('sal de esa baldosa y vuelve a pisarla');
    expect(Array.from(section.querySelectorAll('img')).every(img => img.getAttribute('alt'))).toBe(true);
  });
  it('intercala los mapas de Mansión y Calle Victoria con pasos consecutivos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterFour().guide);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const expected: Record<string, string[]> = {
      'canela-mansion': ['mansion1-plano.webp', 'mansion2-plano.webp', 'mansion3-plano.webp', 'mansionb-plano.webp'],
      'verde-victoria': ['gimnasio-viridian-plano.webp', 'victoria1-plano.webp', 'victoria2-plano.webp', 'victoria3-plano.webp'],
    };
    for (const [id, images] of Object.entries(expected)) {
      const section = root.querySelector(`#${id}`)!;
      const sequence = Array.from(section.querySelectorAll('ol, img')).filter(el => !el.closest('details'));
      expect(sequence.map(el => el.tagName === 'OL' ? 'ol' : el.getAttribute('src')!.split('/').at(-1))).toEqual([...images.flatMap(image => ['ol', image]), 'ol']);
      let next = 1;
      for (const list of Array.from(section.querySelectorAll('ol')).filter(el => !el.closest('details'))) {
        expect(list.hasAttribute('start') ? Number(list.getAttribute('start')) : 1).toBe(next);
        next += list.querySelectorAll(':scope > li').length;
      }
    }
    expect(root.querySelector('#verde-victoria details')?.hasAttribute('open')).toBe(false);
  });
  it('conserva fuentes en el destino final y la orientación de la excursión', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', new KantoChapterFour().guide);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('#canela-mansion')?.textContent).toContain('acepta la invitación de Bill');
    expect(root.querySelector('#canela-mansion')?.textContent).toContain('regresa a Isla Canela antes de continuar');
    expect(root.querySelector('#fuentes a')?.getAttribute('href')).toContain('zafiro-team-rocket#fuentes');
    expect(root.querySelector('#fuentes ul')).toBeNull();
    fixture.componentRef.setInput('guide', new KantoChapterSix().guide);
    await fixture.whenStable();
    expect(root.querySelectorAll('#fuentes')).toHaveLength(1);
    expect(root.querySelector('#fuentes ul')).not.toBeNull();
    const footer = root.querySelector('#fuentes')!;
    const group = Array.from(footer.querySelectorAll('ul > li')).find(el => el.textContent?.includes('Guide Strats — ReOcelot'));
    expect(group).toBeDefined();
    expect(footer.querySelector('h3')).toBeNull();
    const links = Array.from(group?.querySelectorAll('a') ?? []);
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      'https://guidestrats.com/pokemon-frlg-ruby/',
      'https://guidestrats.com/pokemon-frlg-sapphire/',
      'https://guidestrats.com/pokemon-frlg-walkthrough-part-7/',
      'https://guidestrats.com/pokemon-frlg-walkthrough-part-10/',
    ]);
    expect(footer.querySelectorAll('a[href^="https://guidestrats.com/"]')).toHaveLength(4);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('(se abre en una nueva pestaña)');
    }
    expect(footer.textContent?.match(/ReOcelot/g)).toHaveLength(1);
    expect(footer.querySelectorAll('a')).toHaveLength(17);
    expect(group?.textContent).toContain('no acredita eventos ni permisos actuales de PokeMMO');
    expect(group?.textContent).toContain('14 de diciembre de 2026');
    expect(group?.textContent).toContain('18 de diciembre de 2026');
    expect(root.textContent).toContain('arriba, izquierda, derecha y abajo');
    expect(root.textContent).toContain('no se ha comprobado en el cliente');
  });
  it('mantiene secciones y anclas coherentes en cada capítulo', () => {
    const chapters = [new KantoChapterOne(), new KantoChapterTwo(), new KantoChapterThree(), new KantoChapterFour(), new KantoChapterFive(), new KantoChapterSix()];
    chapters.forEach((chapter, index) => {
      expect(chapter.guide.path).toBe(GUIDE_CATALOG.speedrunKanto.contents[index].path);
      expect(chapter.guide.contents.map(section => section.id)).toEqual(chapter.guide.sections.map(section => section.id));
    });
  });
});
