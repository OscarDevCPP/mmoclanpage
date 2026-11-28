import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GUIDE_CATALOG } from './guide-catalog';
import { routes } from './app.routes';
import { PvePilares } from './pve-pilares';
import { BreedingGuide } from './breeding-guide';
import { PvpFundamentos } from './pvp-fundamentos';
import { PvpTeambuilding } from './pvp-teambuilding';
import { PvpDictionary } from './pvp-dictionary';
import { PVP_DICTIONARY } from './pvp-dictionary-data';

describe('Catálogo compartido de guías', () => {
  it('resuelve las rutas e índices a los mismos destinos en las guías', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const [guide, component] of [[GUIDE_CATALOG.pvp, PvpFundamentos], [GUIDE_CATALOG.teambuilding, PvpTeambuilding], [GUIDE_CATALOG.pve, PvePilares], [GUIDE_CATALOG.breeding, BreedingGuide]] as const) {
      await harness.navigateByUrl(guide.path, component);
      const page = harness.routeNativeElement as HTMLElement;
      expect(page.querySelector('h1')?.textContent).toBe(guide.title);
      const links = [...page.querySelectorAll<HTMLAnchorElement>('.contents a')];
      expect(links.map(link => link.textContent)).toEqual(guide.contents.map(item => item.title));
      expect(links.map(link => link.getAttribute('href'))).toEqual(guide.contents.map(item => `${guide.path}#${item.id}`));
      for (const item of guide.contents) expect(page.querySelector(`[id="${item.id}"]`)).toBeTruthy();
    }
  });
  it('ordena la guía desde la introducción y conserva los destinos de la versión anterior', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`${GUIDE_CATALOG.teambuilding.path}#calcular-el-cambio`, PvpTeambuilding);
    const page = harness.routeNativeElement!;
    const roles = [...page.querySelectorAll('#equipo-de-ejemplo > ul li strong')].map(role => role.textContent?.split(' — ')[0]);
    expect(roles).toEqual(['Garchomp', 'Rotom-Wash', 'Dragonite', 'Heatran', 'Virizion', 'Jirachi']);
    expect(page.querySelector('a[href="https://pokepast.es/c05d7eccc50c64e2"]')).toBeTruthy();
    expect([...page.querySelectorAll('.guide > section > h2')].map(h => h.textContent)).toEqual([
      'Introducción', 'Del plan al equipo de seis', 'Prueba y ajusta el equipo',
    ]);
    expect(page.querySelector(`#introduccion a[href="${GUIDE_CATALOG.pvp.path}"]`)).toBeTruthy();
    expect(page.querySelector(`#introduccion a[href="${GUIDE_CATALOG.breeding.path}#antes-de-criar"]`)).toBeTruthy();
    for (const id of ['elegir-un-plan', 'importar-y-validar', 'calcular-el-cambio']) {
      expect(page.querySelector(`section section#${id}`)).toBeTruthy();
    }
    expect(page.querySelector('#calcular-el-cambio')?.textContent).toContain('84–100 PS (53,5–63,6 %)');
    expect(page.querySelector('#importar-limite')?.textContent).toContain('no confirma las restricciones vigentes');
    const details = page.querySelector<HTMLDetailsElement>('#calcular-el-cambio details')!;
    expect(details.open).toBe(false);
    expect(details.textContent).toContain('Hydreigon (Choice Specs)');
    const steps = page.querySelectorAll('#elegir-un-plan ol li');
    expect(steps).toHaveLength(4);
    expect(steps[0].textContent).toContain('Virizion pueda cerrar con Danza Espada');
    expect(steps[3].textContent).toContain('deja margen para ajustar');
    const tools = page.querySelector('#importar-y-validar')!;
    expect(tools.textContent).toContain('Add Pokémon');
    expect(tools.textContent).toContain('Defensive Coverage');
    expect(tools.textContent).toContain('Garchomp y Dragonite reciben ×4 y Virizion ×2');
    expect(tools.querySelector('a[href="https://pokemmo.help/type-coverage"]')).toBeTruthy();
  });
  it('abre un popup sin navegar y muestra exactamente la definición del diccionario de PvP', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.teambuilding.path, PvpTeambuilding);
    const page = harness.routeNativeElement!;
    const id = 'win-condition';
    const triggers = [...page.querySelectorAll<HTMLButtonElement>('.glossary-trigger')];
    expect(triggers.map(button => button.dataset['term'])).toEqual([
      'singles', 'ou', 'set', 'win-condition', 'bulky-offense', 'core', 'check', 'hazards', 'scarf', 'coverage',
      'hazard-setter', 'pivot', 'defogger', 'wallbreaker', 'revenge-killer', 'setup-sweeper', 'sweepear', 'speed-control',
      'stallbreaker', 'chip', 'spread', 'counter', '2hko',
    ]);
    expect(page.querySelector('[data-term="speed-control"]')?.textContent).toBe('speed control');
    expect(page.querySelector('[data-term="setup-sweeper"]')?.textContent).toBe('setup sweeper');
    expect(page.querySelector('[data-term="sweepear"]')?.textContent).toBe('sweepear');
    for (const trigger of triggers) {
      const term = PVP_DICTIONARY.find(term => term.id === trigger.dataset['term']);
      expect(term).toBeDefined();
      trigger.click();
      harness.detectChanges();
      const popup = page.ownerDocument.getElementById(trigger.getAttribute('aria-controls')!);
      expect(popup?.textContent).toBe(term?.definition);
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      page.ownerDocument.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      harness.detectChanges();
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
    }
    expect(page.querySelector(`a[href^="${GUIDE_CATALOG.pvpDictionary.path}"]`)).toBeNull();
    await harness.navigateByUrl(`${GUIDE_CATALOG.pvpDictionary.path}#${id}`, PvpDictionary);
    expect(harness.routeNativeElement?.querySelector(`#${id} h3 + a + p`)?.textContent).toBe(
      PVP_DICTIONARY.find(term => term.id === id)?.definition,
    );
  });
  it('vincula la ayuda emergente de términos con espacios a su definición', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.breeding.path, BreedingGuide);
    const page = harness.routeNativeElement as HTMLElement;
    const trigger = page.querySelector<HTMLButtonElement>('[data-term="grupo huevo"]')!;
    trigger.click();
    harness.detectChanges();
    const id = trigger.getAttribute('aria-describedby')!;
    expect(id).not.toMatch(/\s/);
    expect(page.ownerDocument.getElementById(id)?.textContent).toContain('determinar con qué Pokémon puede criar');
  });
  it('conserva recomendación, idioma y fecha de la guía PvE', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.pve.path, PvePilares);
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('#preparacion > .guide-note:last-child')?.textContent).toContain('Juega desde un ordenador');
    expect(page.querySelector('.guide-note a')?.getAttribute('href')).toBe('https://pokemmohub.com/');
    expect(page.querySelector('.guide-note strong[lang="en"]')?.textContent).toBe('Gym Earnings Calculator');
    expect(page.querySelector('footer time')?.getAttribute('datetime')).toBe('2026-11-26');
    expect(page.querySelectorAll('#equipo app-pokemon-build')).toHaveLength(6);
  });
});
