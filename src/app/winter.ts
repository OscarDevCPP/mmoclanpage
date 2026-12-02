import { afterNextRender, Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GUIDES } from './guide-catalog';
import { PresentationState } from './presentation-state';

/** A manually enabled, purely decorative layer. No page needs to opt in. */
@Component({
  selector: 'app-winter',
  templateUrl: './winter.html',
  styleUrl: './winter.css',
})
export class Winter {
  private readonly router = inject(Router);
  readonly presentation = inject(PresentationState);
  private readonly destroyRef = inject(DestroyRef);
  readonly ready = signal(false);
  private readonly path = signal('');
  private started = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  readonly snow = signal(false);
  readonly guide = signal(false);
  readonly flakes = [0, 1, 2, 3, 4, 5];

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      this.updatePath(event.urlAfterRedirects);
    });
    effect(() => {
      this.path();
      if (!this.ready() || this.presentation.active() || this.started) return;
      this.started = true;
      this.snow.set(true);
      this.timer = setTimeout(() => this.snow.set(false), 5000);
    });
    afterNextRender(() => { this.updatePath(this.router.url); this.ready.set(true); });
    this.destroyRef.onDestroy(() => clearTimeout(this.timer));
  }

  private updatePath(url: string): void {
    const path = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    if (path === this.path()) return;
    this.path.set(path);
    this.guide.set(GUIDES.some(guide => guide.path === path));
    this.started = false;
    clearTimeout(this.timer);
    this.snow.set(false);
  }
}
