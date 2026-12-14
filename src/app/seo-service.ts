import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { OFFICIAL_SITE_URL } from './site-url';

export interface SocialImage {
  url: string;
  type: string;
  width: number;
  height: number;
  alt: string;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
}

export const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  url: `${OFFICIAL_SITE_URL}social-home.jpg`,
  type: 'image/jpeg',
  width: 1200,
  height: 630,
  alt: 'Escudo de Black Talon [URSS]',
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const route = this.router.routerState.snapshot.root.firstChild;
      const path = route?.routeConfig?.path;
      const description = route?.data['description'];
      if (path === undefined || typeof description !== 'string' || typeof route?.title !== 'string') return;
      this.apply({ title: route.title, description, path, image: route.data['socialImage'] as SocialImage | undefined });
    });
  }

  apply(page: PageSeo): void {
    const canonicalUrl = `${OFFICIAL_SITE_URL}${page.path}${page.path && !page.path.endsWith('/') ? '/' : ''}`;
    const image = page.image ?? DEFAULT_SOCIAL_IMAGE;
    this.title.setTitle(page.title);
    const anchor = this.document.head.querySelector('base');
    const description = this.meta.updateTag({ name: 'description', content: page.description });
    if (description) this.document.head.insertBefore(description, anchor);
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    this.document.head.insertBefore(canonical, anchor);
    const properties: Record<string, string> = {
      'og:title': page.title,
      'og:description': page.description,
      'og:url': canonicalUrl,
      'og:type': 'website',
      'og:image': image.url,
      'og:image:type': image.type,
      'og:image:width': String(image.width),
      'og:image:height': String(image.height),
      'og:image:alt': image.alt,
    };
    for (const [property, content] of Object.entries(properties)) {
      const tag = this.meta.updateTag({ property, content });
      if (tag) this.document.head.insertBefore(tag, anchor);
    }
  }
}
