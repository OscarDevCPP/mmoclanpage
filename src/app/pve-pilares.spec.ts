import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { PvePilares } from './pve-pilares';

describe('Los seis pilares', () => {
  it('permite pausar y reanudar la animación solo en guías con Pokémon', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pve/seis-pilares', PvePilares);
    const page = harness.routeNativeElement as HTMLElement;
    const button = page.querySelector<HTMLButtonElement>('.pokemon-motion-control')!;
    const guide = page.querySelector('.guide')!;
    expect(button.textContent).toContain('Pausar animación');
    button.click();
    harness.detectChanges();
    expect(guide.classList.contains('pokemon-motion-paused')).toBe(true);
    expect(button.textContent).toContain('Reanudar animación');
    button.click();
    harness.detectChanges();
    expect(guide.classList.contains('pokemon-motion-paused')).toBe(false);
    await harness.navigateByUrl('/compendio/pve/farmeo-para-principiantes');
    expect(harness.routeNativeElement?.querySelector('.pokemon-motion-control')).toBeNull();
  });

  it('abre la ruta directa con secciones, fuentes y límites de las variantes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pve/seis-pilares', PvePilares);
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toBe('LOS SEIS PILARES, FARMEO DE GYMS (AVANZADO)');
    expect([...page.querySelectorAll('article > section')].map(section => section.id)).toEqual(['preparacion', 'equipo', 'estrategia', 'basica']);
    expect(page.querySelector('#basica h2')?.textContent).toBe('Ruta básica y avanzadas');
    expect([...page.querySelectorAll('article > section > h2')].map(h => h.textContent)).toEqual(['Introducción', 'El equipo', 'La idea principal', 'Ruta básica y avanzadas']);
    expect([...page.querySelectorAll('.contents a')].map(a => a.textContent)).toEqual(['Introducción', 'El equipo', 'La idea principal', 'Ruta básica y avanzadas']);
    expect(page.querySelector('#basica #variantes h3')?.textContent).toBe('Rutas avanzadas');
    expect(page.querySelector('footer#fuentes a')).toBeTruthy();
    expect(page.querySelector('#equipo')?.textContent).not.toMatch(/fichas|leyenda|simbología/i);
    expect(page.querySelector('#basica i[lang="en"]')?.textContent).toBe('swap');
    expect(page.querySelector('#variantes a[href*="spreadsheets"]')?.textContent).toBe('Deadly Assault');
    expect(page.textContent).toContain('referencia histórica');
    expect(page.querySelectorAll('#equipo app-pokemon-build')).toHaveLength(6);
    expect([...page.querySelectorAll('#equipo .pokemon-sprite')].map(img => img.getAttribute('src')?.split('/').at(-1)))
      .toEqual(['157.png', '9.png', '468.png', '445.png', '110.png', '584.png']);
    expect(page.querySelectorAll('#equipo .build-disclosure')).toHaveLength(6);
    expect(page.querySelectorAll('#equipo .build-disclosure[open]')).toHaveLength(0);
    expect(page.querySelectorAll('#equipo summary .item-sprite')).toHaveLength(6);
    page.querySelector<HTMLElement>('#equipo .build-disclosure > summary')!.click();
    expect(page.querySelectorAll('#equipo .build-disclosure[open]')).toHaveLength(1);
    const typhlosion = page.querySelector('#equipo app-pokemon-build');
    expect(typhlosion?.textContent).toContain('Typhlosion');
    expect(typhlosion?.textContent).toContain('Rapidez');
    expect(typhlosion?.textContent).not.toContain('Meteoros');
    expect(page.querySelector('#equipo [data-term]')).toBeNull();
    expect(page.querySelector('#equipo')?.textContent).not.toMatch(/valores individuales|valores de esfuerzo/i);
    expect(page.querySelectorAll('#equipo th[scope=col]')).toHaveLength(18);
    expect(page.querySelectorAll('#variantes a')).toHaveLength(6);
  });
});
