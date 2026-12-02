import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Academy } from './academy';
import { Home } from './home';
import { Activities } from './activities';
import { routes } from './app.routes';

const key = 'black-talon.academy.presentation.v1';
describe('Red Wings Academy', () => {
  beforeEach(() => { localStorage.clear(); vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
  afterEach(() => { localStorage.clear(); vi.restoreAllMocks(); });
  it('navega desde ambas tarjetas y admite fragmentos y repetición', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const [url, component] of [['/', Home], ['/actividades', Activities]] as const) {
      await harness.navigateByUrl(url, component);
      (harness.routeNativeElement!.querySelector('a[href="/actividades/red-wings-academy"]') as HTMLAnchorElement).click();
      await harness.fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/actividades/red-wings-academy');
      expect(harness.routeNativeElement?.querySelector('app-cinematic-player')).not.toBeNull();
    }
    await harness.navigateByUrl('/actividades/red-wings-academy#grupos', Academy);
    expect(harness.routeNativeElement?.querySelector('#grupos')).not.toBeNull();
    expect(localStorage.getItem(key)).toBeNull();
    (harness.routeNativeElement!.querySelector('.replay') as HTMLButtonElement).click();
    await harness.fixture.whenStable(); harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('app-cinematic-player')).not.toBeNull();
  });
  it('presenta la práctica PvP, referentes, guía y reglas', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Academy); await fixture.whenStable();
    const component = fixture.componentInstance; const page = fixture.nativeElement as HTMLElement;
    expect(component.scenes).toHaveLength(8);
    expect(page.querySelector('app-cinematic-player')).not.toBeNull();
    expect(page.querySelector('.cinema-skip')).not.toBeNull();
    expect(page.querySelector('.cinema-top')).toBeNull();
    const player = fixture.componentInstance.player()!;
    player.visible.set(''); fixture.detectChanges();
    (page.querySelector('.dialogue') as HTMLElement).click(); fixture.detectChanges();
    expect(player.complete()).toBe(true);
    expect(fixture.componentInstance.index()).toBe(0);
    expect(page.querySelector('.controls')?.textContent).toContain('Continuar');

    expect(component.scenes.map(({ speaker, text }) => [speaker, text])).toEqual([
      ['HuronVNLZ', 'Tu turno, camarada. El Garchomp de Maykel va a usar Terremoto. ¿Te quedas o cambias?'],
      ['Maykelsito', 'Quédate. Así acabamos rápido.'],
      ['HuronVNLZ', 'Mira a quién tienes en el equipo. ¿Y si pruebas con Skarmory?'],
      ['Maykelsito', '¿Ni un puntito?'],
      ['HuronVNLZ', 'Ni uno. Skarmory es de tipo Volador. Terremoto no le pega.'],
      ['Maykelsito', 'Bueno, pero el piso me quedó impecable.'],
      ['Socamaru', 'Sí. Lástima que la clase era de PvP.'],
      ['HuronVNLZ', 'Bien visto, camarada. Ahora te toca atacar a ti.'],
    ]);
    expect(component.scenes.map(scene => scene.image)).toEqual([
      ...Array(3).fill('academy/cinema/practica.svg'), ...Array(5).fill('academy/cinema/terremoto.svg'),
    ]);
    expect(component.scenes[2].alt).toContain('opción de cambio');
    expect(component.scenes[3].alt).toContain('salud permanece intacta');
    for (const [index, scene] of component.scenes.entries()) {
      component.index.set(index); fixture.detectChanges();
      expect(page.querySelector('.cinema-art img')?.getAttribute('src')).toBe(scene.image);
      expect(page.querySelector('.scene-stage .dialogue .bubble')).not.toBeNull();
      expect(page.querySelector('.portrait-layer img')?.getAttribute('src')).toBe(`admins/${scene.speaker === 'Maykelsito' ? 'maykelsito' : scene.speaker}.png`);
    }
    component.step(1); fixture.detectChanges();
    expect(localStorage.getItem(key)).toBe('seen');
    expect(localStorage.getItem('black-talon.sorteos.presentation.v1')).toBeNull();
    expect(page.querySelectorAll('.index a')).toHaveLength(6);
    for (const term of ['farmeos', 'crianza', 'PvP', 'PvE', 'economía', 'mecánicas', 'mínimo de 3 alumnos', 'Link de 4', 'chat normal', 'gratuitas', 'exclusivas', 'día y la hora', 'WhatsApp', 'maykelsito', 'HuronVNLZ', 'Socamaru', 'plantilla fija', 'Más adelante podrían']) expect(page.textContent).toContain(term);
    expect(page.querySelectorAll('a[href^="https:"]')).toHaveLength(0);
    for (const section of component.sections) expect(page.querySelector(`#${section.id}`)).not.toBeNull();
    expect(page.querySelector('h1')?.closest('header')?.nextElementSibling?.classList.contains('index')).toBe(true);
    for (const [index, [name, specialty]] of [['maykelsito', 'PvP'], ['HuronVNLZ', 'PvP y PvE'], ['Socamaru', 'PvE']].entries()) {
      const item = page.querySelectorAll<HTMLElement>('#referentes .referente-info')[index];
      expect(item.querySelector('strong')?.textContent).toBe(name);
      expect(item.textContent).toContain(specialty);
      expect(item.querySelector('img')?.getAttribute('src')).toBe(`admins/${name}.png`);
    }
    expect(page.querySelector('#grupos')?.textContent).toContain('chat de equipo y otros canales');
    expect(page.querySelector('.index')?.getAttribute('aria-label')).toBe('Índice de Red Wings Academy');
    component.replay(); fixture.detectChanges(); expect(component.index()).toBe(0);
    component.finish(); expect(component.guide()).toBe(true);
  });
  it('permite saltar y usar flechas aun con almacenamiento bloqueado', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw Error('blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('blocked'); });
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Academy); await fixture.whenStable();
    fixture.componentInstance.player()?.reveal(); fixture.detectChanges();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(fixture.componentInstance.index()).toBe(1);
    fixture.detectChanges(); fixture.componentInstance.player()?.reveal(); fixture.detectChanges();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(fixture.componentInstance.index()).toBe(0);
    expect(() => fixture.componentInstance.finish()).not.toThrow();
    expect(fixture.componentInstance.guide()).toBe(true);
  });
});
