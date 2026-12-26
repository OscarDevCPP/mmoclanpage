import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

const expected: readonly [string, number | null][] = [
  ['/compendio/pve/crianza', 5],
  ['/compendio/pve/farmeo-para-principiantes', 13],
  ['/compendio/pve/pokemmo-hub', 4],
  ['/compendio/pve/introduccion-farmeo-gimnasios', 5],
  ['/compendio/pve/seis-pilares', 1],
  ['/compendio/pvp/pokemmo-showdown', 8],
  ['/compendio/pvp/construccion-de-equipos', 11],
  ['/compendio/pve/incursiones-legendarias', 5],
  ['/compendio/pve/incursiones-legendarias/heatran', 8],
  ['/compendio/pve/incursiones-legendarias/cresselia', 10],
  ['/compendio/pve/incursiones-legendarias/meloetta', 6],
  ['/compendio/pve/incursiones-legendarias/cobalion', 7],
  ['/compendio/pve/incursiones-legendarias/terrakion', 7],
  ['/compendio/pve/incursiones-legendarias/virizion', 7],
];

describe('Migración de fuentes del Compendio', () => {
  it('muestra una lista semántica con títulos enlazados en cada guía migrada', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const [path, count] of expected) {
      await harness.navigateByUrl(path);
      const page = harness.routeNativeElement!;
      expect(page.querySelectorAll('#fuentes')).toHaveLength(1);
      const footer = page.querySelector('#fuentes')!;
      expect(footer.querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
      expect(footer.querySelectorAll('app-guide-sources')).toHaveLength(1);
      const links = Array.from(footer.querySelectorAll('app-guide-sources ul > li > a'));
      expect(new Set(links.map(link => link.getAttribute('href')?.trim())).size).toBe(links.length);
      if (count !== null) expect(links).toHaveLength(count);
      if (path === '/compendio/pve/farmeo-para-principiantes') {
        const entries = Array.from(footer.querySelectorAll('app-guide-sources ul > li'));
        const pokedex = entries[4];
        expect(pokedex.querySelector('a')?.getAttribute('href')).toBe('https://mmobreeder.com/pokedex');
        expect(pokedex.querySelector('a')?.textContent).toContain('Pokédex de PokeMMO');
        expect(pokedex.querySelector('.source-contribution')?.textContent).toContain('movimientos y habilidades');
        expect(links.map(link => link.getAttribute('href'))).toEqual(expect.arrayContaining([
          'https://mmobreeder.com/es/guides/money-making',
          'https://mmobreeder.com/es/items/everstone',
        ]));
      }
      expect(footer.querySelectorAll('app-guide-sources ul > li > a > i')).toHaveLength(links.length);
      {
        const entries = Array.from(footer.querySelectorAll('app-guide-sources ul > li'));
        for (const entry of entries) {
          const link = entry.querySelector('a')!;
          const contribution = entry.querySelector('.source-contribution');
          expect(link.getAttribute('href')?.trim()).toBeTruthy();
          expect(link.textContent?.trim()).toBeTruthy();
          expect(contribution?.textContent?.trim()).toBeTruthy();
          expect(link.contains(contribution)).toBe(false);
          expect(link.getAttribute('target')).toBe('_blank');
          expect(link.getAttribute('rel')?.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
        }
      }
    }
  }, 20000);

  it('agrupa las fuentes de Navidad 2026 por sitio sin perder enlaces, créditos ni aportes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/compendio/pve/navidad-2026');
    const page = harness.routeNativeElement!;
    expect(page.querySelectorAll('#fuentes')).toHaveLength(1);
    const footer = page.querySelector('footer#fuentes')!;
    expect(footer.querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
    expect(footer.querySelectorAll('app-guide-sources')).toHaveLength(1);
    const entries = [...footer.querySelectorAll('app-guide-sources ul > li')];
    expect(entries.map(entry => entry.querySelector('strong')?.textContent)).toEqual([
      'Foro de PokeMMO.', 'Soporte de PokeMMO.', 'PikaMMO.', 'PaludaGameplays · YouTube.',
    ]);
    expect(entries.map(entry => entry.querySelectorAll('a').length)).toEqual([6, 1, 2, 2]);
    expect(entries[0].textContent).toContain('Changelog: Xmas 2026, parte 1 (Kyu): vigencia, actividades, recompensas y bonus; [Xmas 2026] The Ultimate Christmas Event Guide (CALLMESENSEIX): entregas, desbloqueos y ubicaciones;');
    expect(entries[0].textContent).toContain('PokeMMO Shiny Hunting Guide (2026) (Sethsen): búsqueda por hordas con Dulce Aroma');
    expect(entries[1].textContent?.trim()).toBe('Soporte de PokeMMO. Shiny Rate: compatibilidad del Amuleto Variocolor y el Estado de Donador.');
    expect(entries[2].textContent?.trim()).toBe('PikaMMO. Shiny Charm (+10 %) y Donator Status Ticket: bonus individuales, duración del amuleto y compra en la Tienda de Regalos.');
    expect(entries[3].textContent?.trim()).toBe('PaludaGameplays · YouTube. Glaceon, incursión 1/12 y Raichu, incursión 2/12: combates de la edición 2026, publicados el 25 de diciembre.');
    expect(footer.querySelector('p')?.textContent).toBe('Consultadas el 25 de diciembre de 2026.');
    const links = entries.flatMap(entry => [...entry.querySelectorAll('a')]);
    expect(links.map(a => a.getAttribute('href'))).toEqual([
      'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/',
      'https://forums.pokemmo.com/index.php?/topic/202257-xmas-2026-the-ultimate-christmas-event-guide/',
      'https://forums.pokemmo.com/index.php?/topic/185673-the-complete-lost-present-hunt-guide/',
      'https://forums.pokemmo.com/index.php?/topic/202337-christmas-raid-strategy-guide/',
      'https://forums.pokemmo.com/index.php?/topic/120706-pokemmo-shiny-hunting-guide-2026-encnespt-released-in-2020/',
      'https://forums.pokemmo.com/index.php?/topic/191883-uu-swift-swimming-through-the-competition-friday-26th-september/',
      'https://support.pokemmo.com/knowledgebase/article/shiny-rate',
      'https://www.pikammo.fr/Pokemmo/en/items/shiny-charm-10',
      'https://www.pikammo.fr/Pokemmo/en/items/donator-status-ticket---7-days',
      'https://www.youtube.com/watch?v=3YH3pFkk0mY',
      'https://www.youtube.com/watch?v=H4XRNAbXJ5Q',
    ]);
    for (const link of links) {
      expect(link.textContent?.trim()).toBeTruthy();
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('se abre en una nueva pestaña');
      expect(link.querySelector('.source-contribution')).toBeNull();
    }
  });

  it('presenta una única sección de fuentes al final de cada guía Speedrun', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const paths of [
      ['/compendio/pve/speedrun/preparacion'],
      ['/compendio/pve/speedrun-kanto', '/compendio/pve/speedrun-kanto/lavanda-azulona', '/compendio/pve/speedrun-kanto/fucsia-azafran', '/compendio/pve/speedrun-kanto/canela-liga', '/compendio/pve/speedrun-kanto/siete-islas', '/compendio/pve/speedrun-kanto/zafiro-team-rocket'],
    ]) {
      for (const [index, path] of paths.entries()) {
        await harness.navigateByUrl(path + (index === paths.length - 1 ? '#fuentes' : ''));
        const page = harness.routeNativeElement!;
        const footers = page.querySelectorAll('footer#fuentes');
        expect(footers).toHaveLength(index === paths.length - 1 ? 1 : 0);
        if (footers.length) {
          expect(footers[0].querySelectorAll('h2')).toHaveLength(1);
          expect(footers[0].querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
          const links = Array.from(footers[0].querySelectorAll('li > a')).map(a => a.getAttribute('href'));
          expect(links.length).toBeGreaterThan(0);
          expect(new Set(links).size).toBe(links.length);
          expect(TestBed.inject(Router).url).toBe(path + '#fuentes');
        }
      }
    }
  }, 20000);

  it('agrupa las 17 referencias de Kanto en 12 sitios sin perder destinos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pve/speedrun-kanto/zafiro-team-rocket#fuentes');
    const footer = harness.routeNativeElement!.querySelector('footer#fuentes')!;
    expect(footer.querySelectorAll('h2')).toHaveLength(1);
    expect(footer.querySelectorAll('h3, ul ul')).toHaveLength(0);
    const entries = Array.from(footer.querySelectorAll('ul > li'));
    expect(entries).toHaveLength(12);
    const links = Array.from(footer.querySelectorAll('li a'));
    expect(links).toHaveLength(17);
    expect(new Set(links.map(a => a.getAttribute('href'))).size).toBe(17);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('se abre en una nueva pestaña');
    }
    expect(entries.find(e => e.textContent?.includes('Foro oficial'))?.querySelectorAll('a')).toHaveLength(3);
    expect(entries.find(e => e.textContent?.includes('Guide Strats'))?.querySelectorAll('a')).toHaveLength(4);
    for (const credit of ['Biel', 'DoctorPBC', 'ReOcelot', 'Jaromaru', 'Lord RM', 'MightyBoxer']) expect(footer.textContent).toContain(credit);
  });

  it('conserva las excepciones de Fundamentos y Diccionario', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pvp/fundamentos');
    expect(harness.routeNativeElement!.querySelector('#fuentes')).toBeNull();
    await harness.navigateByUrl('/compendio/pvp/diccionario');
    expect(harness.routeNativeElement!.querySelector('app-guide-sources')).toBeNull();
    expect(harness.routeNativeElement!.textContent).toContain('Fuentes y criterio editorial');
  });
});
