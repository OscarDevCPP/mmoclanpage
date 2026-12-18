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
  ['/compendio/pve/navidad-2026', null],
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
      if (path === '/compendio/pve/navidad-2026') {
        const entries = Array.from(footer.querySelectorAll('app-guide-sources ul > li'));
        expect(entries.every(entry => entry.textContent?.includes(' — '))).toBe(true);
        expect(footer.textContent).toContain('Actividades y novedades de la edición de 2025');
        expect(footer.textContent).toContain('Ubicaciones y MO de las raids de 2025');
        expect(footer.textContent).toContain('Movimientos y habilidades para las fichas');
        expect(footer.textContent).toContain('no confirma las reglas de Navidad 2026');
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

  it('presenta una única sección de fuentes al final de cada guía Speedrun', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const paths of [
      ['/compendio/pve/speedrun/preparacion', '/compendio/pve/speedrun/equipo', '/compendio/pve/speedrun/regiones'],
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
