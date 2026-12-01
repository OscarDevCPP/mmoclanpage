import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('Navegación del encabezado', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });
  afterEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

  it('abre el desplegable y lo cierra con Escape o al seleccionar un destino', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable(); fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const toggle = page.querySelector<HTMLButtonElement>('#navigation-toggle')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click(); fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('.section-nav')?.classList.contains('is-open')).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click(); fixture.detectChanges();
    page.querySelector<HTMLAnchorElement>('.section-nav a')!.click();
    await fixture.whenStable(); fixture.detectChanges();
    expect(router.url).toBe('/actividades');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('busca páginas, actividades y guías sin distinguir tildes, mayúsculas ni el orden de palabras', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable(); fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const field = page.querySelector<HTMLInputElement>('#site-search-query')!;
    const search = (query: string) => {
      field.value = query;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      return Array.from(page.querySelectorAll('.search-results a'), link => link.getAttribute('href'));
    };
    expect(search('construccion EQUIPOS')).toEqual(['/compendio/pvp/construccion-de-equipos']);
    expect(search('SEMANÁLES eventos')).toEqual(['/actividades/eventos-semanales']);
    expect(search('recuerdos')).toEqual(['/recuerdos']);
    expect(search('   ')).toEqual([]);
    expect(search('resultados-inexistentes')).toEqual([]);
    expect(page.querySelector('dialog [role="status"]')?.textContent).toContain('No hay resultados');
  });

  it('navega al Compendio inmersivo y restaura la estructura al salir', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/'); await fixture.whenStable(); fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLAnchorElement>('a[href="/compendio"]')!.click();
    await fixture.whenStable(); fixture.detectChanges();
    expect(router.url).toBe('/compendio');
    expect(page.querySelector('.site-header')).toBeNull();
    expect(page.querySelector('footer')).toBeNull();
    expect(page.querySelector('main')?.classList.contains('immersive-main')).toBe(true);
    expect(page.querySelector('.cinema-skip')).toBeNull();
    for (let scene = 0; scene < 9; scene++) {
      page.querySelector<HTMLButtonElement>('.reveal')?.click();
      fixture.detectChanges();
      const next = page.querySelector<HTMLButtonElement>('.controls button:last-child')!;
      expect(next.textContent?.trim()).toBe(scene === 8 ? 'Finalizar' : 'Continuar');
      next.click();
      fixture.detectChanges();
    }
    expect(page.querySelector('.site-header')).toBeTruthy();
    expect(page.querySelector('footer')).toBeTruthy();
    await router.navigateByUrl('/compendio/pvp/fundamentos'); await fixture.whenStable(); fixture.detectChanges();
    expect(page.querySelector('.site-header')).toBeTruthy();
    expect(page.querySelector('.section-nav a[href="/compendio"]')?.getAttribute('aria-current')).toBe('page');
    await router.navigateByUrl('/'); await fixture.whenStable(); fixture.detectChanges();
    expect(page.querySelector('.site-header')).toBeTruthy();
    expect(page.querySelector('footer')).toBeTruthy();
  });

  it('enlaza a Actividades y vuelve al inicio desde Black Talon sin destinos provisionales', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable(); fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).not.toContain('Ver todas las actividades');
    const navigation = page.querySelector('.section-nav')!;
    expect(navigation.querySelectorAll('a')).toHaveLength(3);
    expect(navigation.querySelector('a[href="/compendio"]')?.textContent).toBe('El Compendio');
    expect(navigation.querySelectorAll('[href="#"], button, [tabindex="0"]')).toHaveLength(0);
    (navigation.querySelector('a') as HTMLAnchorElement).click();
    await fixture.whenStable(); fixture.detectChanges();
    expect(router.url).toBe('/actividades');
    expect(navigation.querySelector('a')?.getAttribute('aria-current')).toBe('page');
    const wordmark = page.querySelector<HTMLAnchorElement>('.wordmark')!;
    const emblem = wordmark.querySelector('img');
    expect(emblem?.getAttribute('src')).toBe('clan-logo.jpeg');
    expect(emblem?.getAttribute('alt')).toBe('');
    expect(wordmark.textContent?.trim()).toBe('Black Talon');
    wordmark.click();
    await fixture.whenStable(); fixture.detectChanges();
    expect(router.url).toBe('/');
    expect(page.querySelector('.section-nav a')?.hasAttribute('aria-current')).toBe(false);
    expect(page.querySelectorAll('.activity-list a')).toHaveLength(4);
  });
});
