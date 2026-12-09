import { WINTER_ENABLED } from './winter-campaign';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { PresentationState } from './presentation-state';
import { Winter } from './winter';

import { SiteSearch } from './site-search';
import { OFFICIAL_SITE_URL } from './site-url';
import { DOCUMENT, NgOptimizedImage, ViewportScroller } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';

type Theme = 'system' | 'light' | 'dark';
const THEME_KEY = 'black-talon.theme';

@Component({
  selector: 'app-root',
  host: { '(document:keydown.escape)': 'closeNavigation(true)' },
  imports: [RouterOutlet, RouterLink, NgOptimizedImage, SiteSearch, Winter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);
  readonly presentation = inject(PresentationState);
  readonly winterEnabled = WINTER_ENABLED;
  readonly navigationOpen = signal(false);
  readonly officialSiteUrl = OFFICIAL_SITE_URL;

  closeNavigation(restoreFocus = false): void {
    if (!this.navigationOpen()) return;
    this.navigationOpen.set(false);
    if (restoreFocus) this.document.getElementById('navigation-toggle')?.focus();
  }
  private readonly router = inject(Router);
  get currentPath(): string { return this.router.url.split(/[?#]/)[0]; }
  readonly theme = signal<Theme>('system');
  private media: MediaQueryList | null = null;
  private readonly systemDark = signal(false);
  readonly activeTheme = computed(() => this.theme() === 'system'
    ? (this.systemDark() ? 'dark' : 'light') : this.theme());

  constructor() {
    const router = this.router;
    const meta = inject(Meta);
    router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const route = router.routerState.snapshot.root.firstChild;
      const path = route?.routeConfig?.path;
      const description = route?.data['description'];
      if (path === undefined || typeof description !== 'string') return;
      meta.updateTag({ name: 'description', content: description });
      let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = this.document.createElement('link');
        canonical.rel = 'canonical';
        this.document.head.appendChild(canonical);
      }
      canonical.href = `${OFFICIAL_SITE_URL}${path}`;
      const socialProperties = ['og:title', 'og:description', 'og:url', 'og:image'];
      if (path === '' && typeof route?.title === 'string') {
        const values = [route.title, description, canonical.href, `${OFFICIAL_SITE_URL}social-home.jpg`];
        socialProperties.forEach((property, index) => meta.updateTag({ property, content: values[index] }));
      } else {
        socialProperties.forEach(property => meta.removeTag(`property="${property}"`));
      }
    });
    const scroller = inject(ViewportScroller);
    scroller.setOffset(() => {
      const headerHeight = this.document.querySelector('.site-header')?.getBoundingClientRect().height ?? 60;
      const fragment = router.parseUrl(router.url).fragment;
      const target = fragment ? this.document.getElementById(fragment) : null;
      // Pages with their own sticky bars can reserve extra room for a fragment.
      const extra = target && this.document.defaultView?.getComputedStyle(target).getPropertyValue('--anchor-extra-offset');
      return [0, headerHeight + 16 + (extra ? Number.parseFloat(extra) || 0 : 0)];
    });
    let previousPath = '';
    let navigationSequence = 0;
    const destroyRef = inject(DestroyRef);
    router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationStart) {
        navigationSequence++;
        this.closeNavigation();
      }
      if (!(event instanceof Scroll)) return;
      const tree = router.parseUrl(router.url);
      const path = tree.root.toString();
      const pathChanged = path !== previousPath;
      previousPath = path;
      if (tree.fragment) {
        // Run after all synchronous Scroll subscribers, including router restoration.
        const fragment = tree.fragment;
        const sequence = navigationSequence;
        const url = router.url;
        queueMicrotask(() => {
          if (destroyRef.destroyed || sequence !== navigationSequence || router.url !== url) return;
          scroller.scrollToAnchor(fragment);
          this.document.getElementById(fragment)?.focus({ preventScroll: true });
        });
      } else if (!tree.fragment && pathChanged) {
        this.document.getElementById('contenido')?.focus({ preventScroll: true });
      }
    });
    const onChange = (event: MediaQueryListEvent) => this.systemDark.set(event.matches);
    afterNextRender(() => {
      this.media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      this.systemDark.set(this.media?.matches ?? false);
      this.theme.set(this.readTheme());
      this.applyTheme(this.theme());
      this.media?.addEventListener('change', onChange);
    });
    destroyRef.onDestroy(() => this.media?.removeEventListener('change', onChange));
  }

  focusMain(): void { this.document.getElementById('contenido')?.focus({ preventScroll: true }); }

  setTheme(value: string): void {
    if (value !== 'system' && value !== 'light' && value !== 'dark') return;
    this.theme.set(value);
    this.applyTheme(value);
    try {
      if (value === 'system') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, value);
    } catch {
      // The current session still follows the selected theme when storage is blocked.
    }
  }

  private readTheme(): Theme {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === 'light' || value === 'dark' ? value : 'system';
    } catch {
      return 'system';
    }
  }

  private applyTheme(value: Theme): void {
    if (value === 'system') this.document.documentElement.removeAttribute('data-theme');
    else this.document.documentElement.dataset['theme'] = value;
  }
}
