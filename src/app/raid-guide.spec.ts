import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATEGORIES } from './guide-catalog';
import { RAID_IDS, RAID_INTRO, raidCatalogEntry } from './raid-catalog';
import { RaidGuide } from './raid-guide';

async function openHarness() {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  return RouterTestingHarness.create();
}

describe('Incursiones legendarias permanentes', () => {
  it('introduce el EO y cómo formar un Link, y enlaza solamente las seis incursiones', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(RAID_INTRO.path, RaidGuide);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('h1')?.textContent).toBe(RAID_INTRO.title);
    expect(page.querySelector('#requisitos')?.textContent).toContain('al menos cuatro Pokémon con su propio EO');
    expect(page.querySelector('#formar-un-link')?.textContent).toContain('Black Talon [URSS]');
    expect([...page.querySelectorAll('#incursiones a')].map(a => a.getAttribute('href'))).toEqual(RAID_IDS.map(id => raidCatalogEntry(id).path));
  });

  it('registra y renderiza seis guías con cuatro equipos, turnos, fuentes y enlaces de vuelta', async () => {
    const harness = await openHarness();
    const pve = GUIDE_CATEGORIES.find(group => group.id === 'pve')!;
    const counts = [9, 11, 11, 9, 14, 15];
    for (const [index, id] of RAID_IDS.entries()) {
      const meta = raidCatalogEntry(id);
      expect(pve.guides.some(guide => guide.path === meta.path)).toBe(true);
      await harness.navigateByUrl(`${meta.path}#turnos`, RaidGuide);
      const page = harness.routeNativeElement!;
      expect(page.querySelector('h1')?.textContent).toBe(meta.title);
      for (const item of meta.contents) {
        expect(page.querySelector(`.contents a[href="${meta.path}#${item.id}"]`)).toBeTruthy();
        expect(page.querySelector(`section[id="${item.id}"]`)).toBeTruthy();
      }
      expect(page.querySelector(`a[href="${RAID_INTRO.path}#requisitos"]`)).toBeTruthy();
      expect(page.querySelectorAll('#equipos > details')).toHaveLength(4);
      for (const details of page.querySelectorAll('#equipos > details')) expect(details.querySelectorAll('app-pokemon-build')).toHaveLength(6);
      expect(page.querySelectorAll('.turns > li')).toHaveLength(counts[index]);
      for (const turn of page.querySelectorAll('.actions')) expect(turn.children).toHaveLength(4);
      expect(page.querySelector('footer a[href^="https://www.youtube.com/"]')).toBeTruthy();
      expect(page.querySelector('#turnos')?.textContent).toContain('no prueba en cliente');
    }
  });

  it('distingue reinicios, objetivos aliados y movimientos automáticos', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(raidCatalogEntry('heatran').path, RaidGuide);
    expect(harness.routeNativeElement?.querySelector('.turn-note')?.textContent).toMatch(/Reinicien.*Charizard.*Magmar/);
    await harness.navigateByUrl(raidCatalogEntry('terrakion').path, RaidGuide);
    const turn4 = harness.routeNativeElement?.querySelector('.turn:nth-child(4)');
    expect(turn4?.textContent).toContain('Objetivo: Stoutland');
    expect(turn4?.textContent).toContain('Objetivo: Poliwrath de J1');
    await harness.navigateByUrl(raidCatalogEntry('virizion').path, RaidGuide);
    const turn12 = harness.routeNativeElement?.querySelector('.turn:nth-child(12)');
    expect(turn12?.textContent).toContain('Excavar (impacto automático)');
  });
});
