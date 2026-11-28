import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GUIDE_CATALOG } from './guide-catalog';
import { routes } from './app.routes';
import { PvePilares } from './pve-pilares';
import { BreedingGuide } from './breeding-guide';
import { PvpFundamentos } from './pvp-fundamentos';
import { PvpTeambuilding } from './pvp-teambuilding';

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
  it('muestra los seis puestos del equipo OU y enlaza al diccionario por fragmento', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`${GUIDE_CATALOG.teambuilding.path}#calcular-el-cambio`, PvpTeambuilding);
    const page = harness.routeNativeElement!;
    const roles = [...page.querySelectorAll('#equipo-de-ejemplo li strong')].map(role => role.textContent?.split(' — ')[0]);
    expect(roles).toEqual(['Garchomp', 'Rotom-Wash', 'Dragonite', 'Heatran', 'Virizion', 'Jirachi']);
    expect(page.querySelector('a[href="https://pokepast.es/c05d7eccc50c64e2"]')).toBeTruthy();
    expect(page.querySelector(`a[href="${GUIDE_CATALOG.pvpDictionary.path}#win-condition"]`)?.textContent).toBe('win condition');
    expect(page.querySelector('#calcular-el-cambio')?.textContent).toContain('84–100 PS (53,5–63,6 %)');
    expect(page.querySelector('#importar-limite')?.textContent).toContain('no confirma las restricciones vigentes');
    const details = page.querySelector<HTMLDetailsElement>('#calcular-el-cambio details')!;
    expect(details.open).toBe(false);
    expect(details.textContent).toContain('Hydreigon (Choice Specs)');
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
