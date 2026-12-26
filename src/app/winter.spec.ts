import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { PresentationState } from './presentation-state';
import { Winter } from './winter';

describe('Ambientación de invierno', () => {
  const events = new Subject<unknown>();
  const router = { url: '/compendio/pvp/fundamentos', events };
  beforeEach(() => {
    router.url = '/compendio/pvp/fundamentos';
    TestBed.configureTestingModule({ providers: [{ provide: Router, useValue: router }] });
  });
  it('limita los copos a siete segundos por entrada, no reinicia en fragmentos ni consultas', async () => {
    const fixture = TestBed.createComponent(Winter);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.winter .flake')).toHaveLength(30);
    const original = fixture.nativeElement.querySelector('.winter');
    expect(fixture.componentInstance.snow()).toBe(true);
    vi.useFakeTimers();
    // The initial real timer is replaced by a new route's timer below.
    events.next(new NavigationEnd(1, '/', '/'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.winter')).not.toBe(original);
    expect(fixture.componentInstance.snow()).toBe(true);
    expect(fixture.nativeElement.style.getPropertyValue('--snow-duration')).toBe('7000ms');
    vi.advanceTimersByTime(6999);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.winter .flake')).toHaveLength(30);
    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.winter')).toBeNull();
    events.next(new NavigationEnd(2, '/#contenido', '/#contenido'));
    fixture.detectChanges();
    expect(fixture.componentInstance.snow()).toBe(false);
    events.next(new NavigationEnd(3, '/?q=x', '/?q=x'));
    fixture.detectChanges();
    expect(fixture.componentInstance.snow()).toBe(false);
    events.next(new NavigationEnd(4, router.url, router.url));
    fixture.detectChanges();
    expect(fixture.componentInstance.snow()).toBe(true);

    fixture.destroy();
    vi.useRealTimers();
  });
  it('sortea el patrón en cada entrada, pero no al cambiar el fragmento', async () => {
    let sample = 0;
    const random = vi.spyOn(Math, 'random').mockImplementation(() => ((sample++ * 7) % 31) / 31);
    try {
      const fixture = TestBed.createComponent(Winter);
      const root = fixture.nativeElement as HTMLElement;
      const readFlakes = () => [...root.querySelectorAll<SVGSVGElement>('.flake')].map(flake => ({
        shape: flake.querySelector('path')?.getAttribute('d'),
        size: flake.style.getPropertyValue('--size'),
        x: flake.style.getPropertyValue('--x'),
        y: flake.style.getPropertyValue('--start'),
      }));

      await fixture.whenStable();
      const first = readFlakes();
      expect(first).toHaveLength(30);
      expect(new Set(first.map(flake => flake.shape)).size).toBe(3);
      expect(new Set(first.map(flake => flake.size)).size).toBeGreaterThan(3);
      expect(new Set(first.map(flake => flake.y)).size).toBeGreaterThan(1);
      first.forEach(({ x }, index) => {
        expect(parseFloat(x)).toBeGreaterThanOrEqual(index * 100 / 30);
        expect(parseFloat(x)).toBeLessThan((index + 1) * 100 / 30);
      });

      const fragmentUrl = `${router.url}#fundamentos`;
      events.next(new NavigationEnd(1, fragmentUrl, fragmentUrl));
      await fixture.whenStable();
      expect(readFlakes()).toEqual(first);

      events.next(new NavigationEnd(2, '/recuerdos', '/recuerdos'));
      await fixture.whenStable();
      const next = readFlakes();
      expect(next).toHaveLength(30);
      for (const key of ['shape', 'size', 'x', 'y'] as const) {
        expect(next.map(flake => flake[key])).not.toEqual(first.map(flake => flake[key]));
      }
    } finally {
      random.mockRestore();
    }
  });
  it('difiere la primera nevada durante la cinemática y no la repite al reabrirla', async () => {
    const presentation = TestBed.inject(PresentationState);
    presentation.active.set(true);
    const fixture = TestBed.createComponent(Winter);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.componentInstance.snow()).toBe(false);
    expect(fixture.nativeElement.querySelector('.winter')).toBeNull();
    presentation.active.set(false); fixture.detectChanges();
    expect(fixture.componentInstance.snow()).toBe(true);
    const snow = fixture.nativeElement.querySelector('.winter');
    presentation.active.set(true); fixture.detectChanges();
    expect(snow.classList.contains('in-cinema')).toBe(true);
    presentation.active.set(false); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.winter')).toBe(snow);
    expect(snow.classList.contains('in-cinema')).toBe(false);
    fixture.destroy();
  });
});
