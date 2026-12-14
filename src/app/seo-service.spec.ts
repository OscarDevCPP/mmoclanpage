import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Component } from '@angular/core';
import { DEFAULT_SOCIAL_IMAGE, SeoService, SocialImage } from './seo-service';

@Component({ template: '' })
class Page {}

const override: SocialImage = { url: 'https://example.org/test.png', type: 'image/png', width: 800, height: 400, alt: 'Otro escudo' };

describe('SeoService', () => {
  let document: Document;
  let service: SeoService;
  let router: Router;
  const content = (property: string) => document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)?.content;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([
      { path: 'one', component: Page, title: 'Uno', data: { description: 'Primera', socialImage: override } },
      { path: 'two', component: Page, title: 'Dos', data: { description: 'Segunda' } },
    ])] });
    document = TestBed.inject(DOCUMENT);
    document.head.querySelectorAll('meta[property^="og:"], link[rel="canonical"]').forEach(node => node.remove());
    service = TestBed.inject(SeoService);
    router = TestBed.inject(Router);
  });

  it('replaces overrides with the default on navigation without duplicate or stale tags', async () => {
    await router.navigateByUrl('/one');
    expect(content('og:image')).toBe(override.url);
    expect(content('og:image:width')).toBe('800');
    await router.navigateByUrl('/two?test=1#fragment');
    expect(document.title).toBe('Dos');
    expect(document.head.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toBe('Segunda');
    expect(content('og:title')).toBe('Dos');
    expect(content('og:description')).toBe('Segunda');
    expect(content('og:url')).toBe('https://blacktalon.socamaru.site/two/');
    expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(content('og:url'));
    expect(content('og:type')).toBe('website');
    expect(content('og:image')).toBe(DEFAULT_SOCIAL_IMAGE.url);
    expect(content('og:image:type')).toBe(DEFAULT_SOCIAL_IMAGE.type);
    expect(content('og:image:width')).toBe('1200');
    expect(content('og:image:height')).toBe('630');
    expect(content('og:image:alt')).toBe(DEFAULT_SOCIAL_IMAGE.alt);
    for (const property of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:type', 'og:image:width', 'og:image:height', 'og:image:alt']) {
      expect(document.head.querySelectorAll(`meta[property="${property}"]`).length).toBe(1);
    }
    expect(service).toBeTruthy();
  });
});
