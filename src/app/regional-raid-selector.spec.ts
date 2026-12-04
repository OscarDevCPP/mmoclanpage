import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATALOG, GUIDE_CATEGORIES } from './guide-catalog';
import { NavidadGuide } from './navidad-guide';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import { RegionalRaidSelector } from './regional-raid-selector';
import { pokemonSprite } from './pokemon-icons';

describe('Selector de raids históricas', () => {
  it('presenta doce jefes, cinco regiones y permite seleccionar o cerrar sin depender de imágenes', async () => {
    expect(NAVIDAD_RAIDS).toHaveLength(12);
    expect(NAVIDAD_RAIDS.every(r => r.locations.length === 5 && !!pokemonSprite(r.name))).toBe(true);
    for (const name of ['Sawsbuck', 'Togekiss']) {
      const hoenn = NAVIDAD_RAIDS.find(r => r.name === name)!.locations.find(l => l.region === 'Hoenn')!;
      expect(hoenn.hm).toContain('MO por confirmar');
      expect(hoenn.hm).toContain('bici');
    }
    const fixture = TestBed.createComponent(RegionalRaidSelector);
    fixture.componentRef.setInput('raids', NAVIDAD_RAIDS);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    document.body.appendChild(root);
    const buttons = root.querySelectorAll<HTMLButtonElement>('button');
    expect(buttons).toHaveLength(12);
    expect(root.textContent).toContain('Referencia histórica: Navidad 2025');
    expect(buttons[0].textContent).toContain('Glaceon');
    buttons[0].querySelector('img')?.dispatchEvent(new Event('error'));
    buttons[0].focus();
    buttons[0].click(); await fixture.whenStable();
    expect(root.querySelector('.bosses')).toBeNull();
    expect(root.querySelector('.details')?.querySelectorAll('li')).toHaveLength(5);
    expect(root.querySelector('.details')?.textContent).toContain('MO por confirmar');
    const rail = root.querySelectorAll<HTMLButtonElement>('.boss-rail button');
    expect(rail).toHaveLength(12);
    expect(root.querySelector('.boss-rail')?.nextElementSibling?.classList.contains('details')).toBe(true);
    expect(rail[0].getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(rail[0]);
    rail[1].focus();
    rail[1].click(); await fixture.whenStable();
    expect(root.querySelector('.details')?.textContent).toContain('Raichu');
    expect(rail[1].getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(rail[1]);
    expect(root.querySelector('.boss-rail button')).toBe(rail[0]);
    root.querySelector<HTMLButtonElement>('.close')!.click(); await fixture.whenStable();
    expect(root.querySelector('.details')).toBeNull();
    expect(document.activeElement?.getAttribute('data-boss')).toBe('Raichu');
    (document.activeElement as HTMLButtonElement).click(); await fixture.whenStable();
    expect(root.querySelector('.details')?.textContent).toContain('Raichu');
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Raichu');
  });
  it('integra ruta, índice de tres secciones y catálogo PvE', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.navidad.path, NavidadGuide);
    const page = harness.routeNativeElement!;
    expect(page.textContent).not.toContain('Selecciona un Pokémon de la raid para consultar dónde apareció');
    expect(page.querySelector('h1')?.textContent).toContain(GUIDE_CATALOG.navidad.title);
    expect([...page.querySelectorAll('.contents a')].map(a => a.textContent)).toEqual(GUIDE_CATALOG.navidad.contents.map(x => x.title));
    for (const item of GUIDE_CATALOG.navidad.contents) expect(page.querySelector(`#${item.id}`)).toBeTruthy();
    expect(GUIDE_CATEGORIES.find(c => c.name === 'PvE')?.guides).toContain(GUIDE_CATALOG.navidad);
  });
});
