import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router, Scroll } from '@angular/router';
import type { Subject } from 'rxjs';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { GUIDE_CATALOG, GUIDE_CATEGORIES } from './guide-catalog';
import type { InlineRun } from './guide-content';
import { NavidadGuide } from './navidad-guide';
import { NAVIDAD_GLOSSARY, NAVIDAD_SECTIONS } from './navidad-guide-data';

const path = '/compendio/pve/navidad-2026';
const plain = (runs: readonly InlineRun[]) => runs.map(run => run.text).join('');

async function openGuide() {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create(path);
  return { page: harness.routeNativeElement!, harness };
}

describe('Evento de Navidad 2026', () => {
  it('conserva la ruta, el índice PvE y los fragmentos de la guía y de las notas anteriores', async () => {
    const { page } = await openGuide();
    expect(GUIDE_CATALOG.navidad.path).toBe(path);
    expect(GUIDE_CATEGORIES.find(c => c.name === 'PvE')?.guides).toContain(GUIDE_CATALOG.navidad);
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Evento de Navidad 2026');
    expect(page.querySelector('.guide header p')?.textContent).toBe('Guía de farmeos y actividades del evento de Navidad 2026 en PokeMMO: cajas de PvP, regalos, enjambres, raids y búsqueda de shinies.');
    const contents = [...page.querySelectorAll<HTMLAnchorElement>('.contents a')];
    expect(contents.map(a => [a.hash, a.textContent])).toEqual([
      ['#que-es', 'Qué es el evento de Navidad'],
      ['#como-jugar', 'Farmeos de Navidad'],
      ['#raids', 'Raids de Navidad'],
      ['#shiny', 'Actividad extra · Búsqueda de shinies'],
    ]);
    for (const id of ['que-es', 'como-jugar', 'raids', 'shiny', 'fuentes', 'randoms', 'regalos', 'swarms', 'primer-paso', 'primer-paso-titulo', 'bonus', 'bonus-titulo', 'recomendacion-eo', 'recomendacion-eo-titulo']) {
      expect(page.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
    expect(page.querySelector('#regalos ol > li:first-child')?.id).toBe('primer-paso');
    expect(page.querySelector('#primer-paso > #primer-paso-titulo')).toBeTruthy();
    expect(page.querySelector('#shiny #bonus > p:first-of-type')?.textContent).toContain('Holiday Magic aumenta un 15 %');
    expect(page.querySelector('#bonus > #bonus-titulo')).toBeTruthy();
    expect(page.querySelector('#recomendacion-eo > #recomendacion-eo-titulo')?.textContent).toContain('Revisa tu equipo antes de criar.');
    expect(page.querySelector('#starmie')).toBeNull();
  });

  it('restaura un enlace directo al primer paso sin enfocar contenido estático', async () => {
    const scroll = vi.fn();
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = scroll;
    try {
      TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(`${path}#primer-paso`, NavidadGuide);
      const step = harness.routeNativeElement!.querySelector('#primer-paso');
      expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' });
      expect(scroll.mock.contexts).toContain(step);
      expect(document.activeElement).not.toBe(step);
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });

  it('muestra todo el contenido de las fichas en orden y deja los pasos a la vista', async () => {
    const { page } = await openGuide();
    const play = page.querySelector('#como-jugar')!;
    const cards = [...play.querySelectorAll('app-farming-card > section')];
    expect(cards.map(card => card.id)).toEqual(['randoms', 'regalos', 'swarms']);
    expect(cards.map(card => card.querySelector('h3')?.textContent)).toEqual([
      'Cajas misteriosas de Navidad · Xmas Randoms', 'Regalos de Navidad y regalos de Santa', 'Enjambres navideños · Holiday Swarms',
    ]);
    expect(cards.map(card => card.querySelectorAll('ol > li').length)).toEqual([3, 4, 3]);
    expect(play.querySelector('details, [hidden]')).toBeNull();
    const data = NAVIDAD_SECTIONS.find(section => section.id === 'como-jugar')!.blocks.filter(block => block.kind === 'farming-card');
    for (const [i, card] of cards.entries()) {
      const block = data[i];
      expect(card.getAttribute('aria-labelledby')).toBe(card.querySelector('h3')?.id);
      expect([...card.children].map(child => child.tagName)).toEqual(['H3', 'DL', 'P', 'H4', 'OL', 'P', 'P', 'P']);
      expect([...card.querySelectorAll('dt')].map(label => label.textContent)).toEqual(['Inversión:', 'Requisitos:', 'Recompensa:', 'Recomendado para:']);
      expect([...card.querySelectorAll('dd')].map(value => value.textContent)).toEqual([
        plain(block.investment), plain(block.requirements), plain(block.reward), plain(block.recommendedFor),
      ]);
      expect(card.querySelector('h4')?.textContent).toBe('Cómo hacerlo');
      expect([...card.querySelectorAll('ol > li')].map(item => item.textContent)).toEqual(block.steps.map(step => plain(step.runs)));
      expect([...card.querySelectorAll('p')].map(item => item.textContent)).toEqual([
        `Objetivo: ${plain(block.objective)}`, `Desventaja: ${plain(block.downside)}`, `Consejo: ${plain(block.tip)}`, `Veredicto: ${plain(block.verdict)}`,
      ]);
    }
    expect(cards[0].querySelectorAll('ol strong')).toHaveLength(2);
  });

  it('conserva los popups en las primeras menciones', async () => {
    const { page, harness } = await openGuide();
    for (const [term, selector] of Object.entries({ gtl: '#randoms p', mo: '#regalos dd', link: '#raids p', eo: '#raids p' })) {
      const matches = page.querySelectorAll<HTMLButtonElement>(`button[data-term="${term}"]`);
      expect(matches).toHaveLength(1);
      const button = matches[0];
      expect(button.closest(selector)).toBeTruthy();
      expect(button.getAttribute('aria-expanded')).toBe('false');
      // jsdom no calcula el layout: representa un disparador dentro del viewport.
      vi.spyOn(button, 'getBoundingClientRect').mockReturnValue(new DOMRect(20, 150, 30, 24));
      button.focus();
      button.click();
      await harness.fixture.whenStable();
      const popup = page.querySelector(`#definition-${term}`);
      expect(popup?.textContent).toBe(NAVIDAD_GLOSSARY[term as keyof typeof NAVIDAD_GLOSSARY]);
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(button.getAttribute('aria-controls')).toBe(popup?.id);
      button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await harness.fixture.whenStable();
      expect(button.getAttribute('aria-expanded')).toBe('false');
    }
  });

  it('enlaza a la actividad shiny y mueve el foco sin añadir una parada de tabulación', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const scroller = TestBed.inject(ViewportScroller);
    vi.spyOn(scroller, 'scrollToAnchor').mockImplementation(() => {});
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    await router.navigateByUrl(path);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const link = page.querySelector<HTMLAnchorElement>('#regalos a')!;
    const shiny = page.querySelector('#shiny')!;
    expect(link.textContent).toBe('buscar shinies');
    expect(link.getAttribute('href')).toBe(`${path}#shiny`);
    expect(shiny.getAttribute('tabindex')).toBe('-1');
    expect(page.querySelectorAll('.guide [tabindex]')).toHaveLength(1);
    link.focus();
    expect(document.activeElement).toBe(link);
    link.click();
    await fixture.whenStable();
    expect(router.url).toBe(`${path}#shiny`);
    // Modela el evento de restauración del Router posterior al clic.
    (router.events as Subject<Scroll>).next(new Scroll(new NavigationEnd(1, router.url, router.url), null, 'shiny'));
    await Promise.resolve();
    expect(document.activeElement).toBe(shiny);
  });

  it('deja visibles las reglas de entrada y las exclusiones shiny sin trasladar bloques históricos', async () => {
    const { page } = await openGuide();
    expect(page.querySelector('#que-es')?.textContent).toContain('8 de enero de 2027');
    const raid = page.querySelector('#raids')!;
    expect([...raid.querySelectorAll('h3')].map(h => h.textContent)).toEqual(['Reglas de entrada', 'Jefes disponibles']);
    expect(raid.querySelector('h3')?.nextElementSibling?.textContent).toContain('Reúne un Link de cuatro jugadores.');
    expect(raid.querySelector('li:last-child')?.textContent).toContain('12 Wish Tags');
    expect(raid.querySelector('details, app-pokemon-build')).toBeNull();
    expect(raid.querySelector('app-regional-raid-selector p > strong')?.textContent).toBe('Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.');
    const shiny = page.querySelector('#shiny')!;
    expect(shiny.querySelector('#bonus')?.textContent).toContain('El bonus de encuentros salvajes no se aplica a huevos.');
    expect(shiny.querySelectorAll('ol > li')).toHaveLength(3);
    expect(shiny.querySelector('[data-tone="info"] .guide-note-body')?.textContent).toContain('15 % adicional sobre su propia tasa base');
    expect(page.querySelector('article')?.textContent).not.toMatch(/Navidad 2025|NON-PUBLIC|ea19d3a/);
  });
});
