import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATALOG } from './guide-catalog';
import { PokemmoHub } from './pokemmo-hub';
import { Resources } from './resources';

const { pokemmoHub, breeding, gymIntro } = GUIDE_CATALOG;

describe('Guía de PokeMMO Hub', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('enlaza los mismos apartados desde el índice PvE y desde la guía', async () => {
    const harness = await RouterTestingHarness.create();
    const compendium = await harness.navigateByUrl('/compendio', Resources);
    compendium.finish();
    await harness.fixture.whenStable();
    const category = harness.routeNativeElement!.querySelector<HTMLDetailsElement>('#pve')!;
    category.open = true;
    category.querySelector<HTMLButtonElement>(`[aria-controls="${pokemmoHub.topicsId}"]`)!.click();
    await harness.fixture.whenStable();
    const links = [...category.querySelectorAll<HTMLAnchorElement>(`#${pokemmoHub.topicsId} a`)];
    const destinations = pokemmoHub.contents.map(({ id }) => `${pokemmoHub.path}#${id}`);
    expect(links.map(link => link.getAttribute('href'))).toEqual(destinations);
    links[0].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe(`${pokemmoHub.path}#introduccion`);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('h1')?.textContent).toBe(pokemmoHub.title);
    expect([...page.querySelectorAll('.contents a')].map(link => link.getAttribute('href'))).toEqual(destinations);
    for (const { id, title } of pokemmoHub.contents) {
      expect(page.querySelector(`#${id} h2`)?.textContent).toBe(title);
    }
  });

  it('ilustra cada ejemplo junto a su explicación con una captura atribuida', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(pokemmoHub.path, PokemmoHub);
    const page = harness.routeNativeElement!;
    const figures = [...page.querySelectorAll('figure')];
    expect(figures.map(figure => figure.closest('section')?.id)).toEqual([
      'introduccion', 'encontrar-pokemon', 'consultar-precios', 'preparar-proyecto', 'preparar-proyecto',
    ]);
    expect(figures.map(figure => figure.querySelector('img')?.getAttribute('src'))).toEqual([
      'compendio/pokemmo-hub/cambiar-idioma.png',
      'compendio/pokemmo-hub/ditto-ubicaciones.png',
      'compendio/pokemmo-hub/cosmetico-precio-oferta.png',
      'compendio/pokemmo-hub/simulador-crianza.png',
      'compendio/pokemmo-hub/calculadora-gimnasios.png',
    ]);
    for (const figure of figures) {
      expect(figure.querySelector('img')?.alt).toBeTruthy();
      expect(figure.querySelector('figcaption')?.textContent?.trim()).toBeTruthy();
    }
    expect(figures[0].querySelector('img')?.alt).toContain('Spanish Español');
    expect(figures[0].previousElementSibling?.textContent).toContain('pie de la página');
    const credit = page.querySelector('footer a[href="https://pokemmohub.com/"]');
    expect(credit?.parentElement?.textContent).toContain('Capturas de PokeMMO Hub');
    expect(credit?.parentElement?.textContent).not.toContain('Compendio');
  });

  it('muestra los dos ejemplos completos sin desplegar contenido y conserva sus referencias', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(pokemmoHub.path, PokemmoHub);
    const page = harness.routeNativeElement!;
    const intro = page.querySelector('#introduccion')!;
    const capture = page.querySelector('#encontrar-pokemon')!;
    const market = page.querySelector('#consultar-precios')!;
    expect(intro.nextElementSibling).toBe(capture);
    expect(intro.textContent).toContain('es una web creada por jugadores de PokeMMO');
    expect(capture.textContent).not.toContain('es una web creada por jugadores');
    expect(capture.querySelector('h2')?.textContent).toBe('Buscador de Pokémon');
    expect(capture.querySelector('a[href="https://pokemmohub.com/tools/pokemon-search/"]')).toBeTruthy();
    expect(capture.textContent).toContain('Entre los resultados aparece Meowth');
    expect(capture.querySelectorAll(':scope > ol > li')).toHaveLength(3);
    expect(capture.querySelector('ol strong[lang="en"]')?.textContent).toBe('Locations');
    expect(capture.querySelector('a[href="https://pokemmohub.com/tools/pokedex/"]')).toBeTruthy();
    expect(market.querySelector('h2')?.textContent).toBe('Historial de precios de cosméticos');
    expect(market.querySelectorAll(':scope > ol > li')).toHaveLength(4);
    expect(market.querySelector('a[href="https://pokemmohub.com/items/flaming-demon-skull/"]')).toBeTruthy();
    expect(market.textContent).toContain('Cráneo de Demonio Llameante');
    expect(market.textContent).toContain('mercado del juego (GTL)');
    for (const { path } of [breeding, gymIntro]) {
      expect(page.querySelector(`#preparar-proyecto a[href="${path}"]`)).toBeTruthy();
    }
    expect(page.querySelector('footer time')?.getAttribute('datetime')).toBe('2026-11-28');
    expect(page.querySelectorAll('footer a[href^="https://www.youtube.com/watch"]')).toHaveLength(3);
    expect(page.querySelector('footer a[href="https://www.youtube.com/watch?v=Di5o3EekbVg&t=319s"]')).toBeTruthy();
  });

  it('define los términos del Hub en contexto y cierra la ayuda con Escape', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(pokemmoHub.path, PokemmoHub);
    const page = harness.routeNativeElement!;
    const triggers = [...page.querySelectorAll<HTMLButtonElement>('button[data-term]')];
    expect(triggers.map(trigger => trigger.dataset['term'])).toEqual(['Oferta', 'multiplicador']);
    const [offer, multiplier] = triggers;
    for (const [trigger, explanation] of [[offer, 'unidades del ítem anunciadas'], [multiplier, 'multiplicar por 1,5']] as const) {
      trigger.focus();
      trigger.click();
      harness.detectChanges();
      const id = trigger.getAttribute('aria-describedby')!;
      expect(page.ownerDocument.getElementById(id)?.textContent).toContain(explanation);
      trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      harness.detectChanges();
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(page.ownerDocument.getElementById(id)).toBeNull();
    }
  });
});
