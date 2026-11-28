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
    links[1].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe(destinations[1]);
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
      'encontrar-pokemon', 'consultar-precios', 'preparar-proyecto', 'preparar-proyecto',
    ]);
    expect(figures.map(figure => figure.querySelector('img')?.getAttribute('src'))).toEqual([
      'compendio/pokemmo-hub/ditto-ubicaciones.png',
      'compendio/pokemmo-hub/zanama-precio-oferta.png',
      'compendio/pokemmo-hub/simulador-crianza.png',
      'compendio/pokemmo-hub/calculadora-gimnasios.png',
    ]);
    for (const figure of figures) {
      expect(figure.querySelector('img')?.alt).toBeTruthy();
      expect(figure.querySelector('figcaption')?.textContent).toContain('Captura propia de PokeMMO Hub.');
    }
    expect(page.querySelector('footer a[href="https://pokemmohub.com/"]')).toBeTruthy();
  });

  it('muestra los dos ejemplos completos sin desplegar contenido y conserva sus referencias', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`${pokemmoHub.path}#encontrar-pokemon`, PokemmoHub);
    const page = harness.routeNativeElement!;
    const capture = page.querySelector('#encontrar-pokemon')!;
    const market = page.querySelector('#consultar-precios')!;
    expect(capture.querySelectorAll(':scope > ol > li')).toHaveLength(3);
    expect(capture.querySelector('strong[lang="en"]')?.textContent).toBe('Locations');
    expect(capture.querySelector('a[href="https://pokemmohub.com/tools/pokedex/"]')).toBeTruthy();
    expect(market.querySelectorAll(':scope > ol > li')).toHaveLength(4);
    expect(market.querySelector('a[href="https://pokemmohub.com/items/leppa-berry/"]')).toBeTruthy();
    expect(market.querySelector('[data-term="GTL"]')).toBeTruthy();
    for (const { path } of [breeding, gymIntro]) {
      expect(page.querySelector(`#preparar-proyecto a[href="${path}"]`)).toBeTruthy();
    }
    expect(page.querySelector('footer time')?.getAttribute('datetime')).toBe('2026-11-28');
    expect(page.querySelectorAll('footer a[href^="https://www.youtube.com/watch"]')).toHaveLength(3);
  });
});
