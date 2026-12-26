import { afterNextRender, Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PresentationState } from './presentation-state';

const SNOW_DURATION_MS = 7000;
const FLAKE_COUNT = 30;
const FLAKE_SHAPES = [
  'M0-10V10M-8.66-5l17.32 10M8.66-5l-17.32 10M0-10l-3 3m3-3 3 3M0 10l-3-3m3 3 3-3M-8.66-5l4 0m-4 0 2 3.4m15.32 6.6-4 0m4 0-2-3.4M8.66-5l-4 0m4 0-2 3.4m-15.32 6.6 4 0m-4 0 2-3.4',
  'M0-10V10M-8.66-5l17.32 10M8.66-5l-17.32 10M0-5l4.33 2.5v5L0 5l-4.33-2.5v-5Z',
  'M0-8V8M-6.93-4l13.86 8M6.93-4l-13.86 8',
] as const;

function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function createFlakes() {
  return Array.from({ length: FLAKE_COUNT }, (_, lane) => ({
    // Sample within each lane so a new pattern still spans the viewport.
    x: (lane + Math.random()) * 100 / FLAKE_COUNT,
    size: randomInt(20, 36),
    start: randomInt(-16, 79),
    distance: randomInt(30, 60),
    drift: randomInt(-18, 18),
    shape: FLAKE_SHAPES[randomInt(0, FLAKE_SHAPES.length - 1)],
  }));
}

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
  protected readonly flakes = signal<ReturnType<typeof createFlakes>>([]);

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      this.updatePath(event.urlAfterRedirects);
    });
    effect(() => {
      this.cycle();
      if (!this.ready() || this.presentation.active() || this.started) return;
      this.started = true;
      this.flakes.set(createFlakes());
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
