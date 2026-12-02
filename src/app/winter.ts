import { afterNextRender, Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PresentationState } from './presentation-state';

const SNOW_DURATION_MS = 7000;

/** A manually enabled, purely decorative layer. No page needs to opt in. */
@Component({
  selector: 'app-winter',
  host: {
    '(window:pageshow)': 'resume($event)',
    '[style.--snow-duration]': 'snowDuration',
  },
  templateUrl: './winter.html',
  styleUrl: './winter.css',
})
export class Winter {
  private readonly router = inject(Router);
  readonly presentation = inject(PresentationState);
  private readonly destroyRef = inject(DestroyRef);
  readonly ready = signal(false);
  private entryPath = '';
  private started = false;
  protected readonly cycle = signal(0);
  private timer: ReturnType<typeof setTimeout> | undefined;
  readonly snow = signal(false);
  protected readonly snowDuration = `${SNOW_DURATION_MS}ms`;
  // Permute evenly spaced lanes, with varied starting heights and sizes.
  protected readonly flakes = Array.from({ length: 24 }, (_, index) => ({
    x: ((index * 7) % 24 + .5) * 100 / 24,
    size: [20, 28, 36][index % 3],
    start: -16 + (index * 17) % 96,
    distance: 30 + (index * 11) % 31,
    drift: index % 2 ? 12 : -12,
  }));

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      this.updatePath(event.urlAfterRedirects);
    });
    effect(() => {
      this.cycle();
      if (!this.ready() || this.presentation.active() || this.started) return;
      this.started = true;
      this.snow.set(true);
      this.timer = setTimeout(() => this.snow.set(false), SNOW_DURATION_MS);
    });
    afterNextRender(() => { this.updatePath(this.router.url); this.ready.set(true); });
    this.destroyRef.onDestroy(() => clearTimeout(this.timer));
  }

  protected resume(event: PageTransitionEvent): void {
    if (event.persisted) this.resetSnow();
  }

  private updatePath(url: string): void {
    const path = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    if (path === this.entryPath) return;
    this.entryPath = path;
    this.resetSnow();
  }

  private resetSnow(): void {
    this.started = false;
    clearTimeout(this.timer);
    this.snow.set(false);
    this.cycle.update(value => value + 1);
  }
}
