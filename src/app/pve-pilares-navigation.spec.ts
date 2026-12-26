import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router, provideRouter } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { PvePilares } from './pve-pilares';

describe('Índice de Los seis pilares', () => {
  it('navega a cada fragmento sin salir de la guía', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pve/seis-pilares', PvePilares);
    const router = TestBed.inject(Router);
    const fragments = ['preparacion', 'equipo', 'estrategia', 'basica'];
    const root: HTMLElement = harness.fixture.nativeElement;
    expect(root).toBeInstanceOf(HTMLElement);
    const host = root.querySelector('app-pve-pilares');
    expect(host).toBeInstanceOf(HTMLElement);
    if (!(host instanceof HTMLElement)) throw new Error('No se encontró el host de Los seis pilares');
    const links = [...host.querySelectorAll<HTMLAnchorElement>('.contents a')];
    expect(links).toHaveLength(fragments.length);
    for (const [index, fragment] of fragments.entries()) {
      const destination = `/compendio/pve/seis-pilares#${fragment}`;
      expect(links[index].getAttribute('href')).toBe(destination);
      const navigation = firstValueFrom(router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd && event.urlAfterRedirects === destination)));
      links[index].click();
      await navigation;
      await harness.fixture.whenStable();
      expect(router.url).toBe(destination);
      expect(root.querySelector('app-pve-pilares')).toBe(host);
      expect(host.querySelector(`#${fragment}`)).toBeTruthy();
    }
  });
});
