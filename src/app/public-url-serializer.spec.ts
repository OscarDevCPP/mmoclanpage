import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlSerializer } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PublicUrlSerializer } from './public-url-serializer';

@Component({ template: '' })
class Page {}

describe('public URL serialization', () => {
  it('preserves root, query and fragment and parses old and preferred URLs identically', () => {
    const serializer = new PublicUrlSerializer();
    expect(serializer.serialize(serializer.parse('/'))).toBe('/');
    expect(serializer.serialize(serializer.parse('/?q=a#top'))).toBe('/?q=a#top');
    expect(serializer.serialize(serializer.parse('/compendio?q=a#top'))).toBe('/compendio/?q=a#top');
    expect(serializer.serialize(serializer.parse('/compendio/?q=a#top'))).toBe('/compendio/?q=a#top');
  });

  it('navigates direct old and preferred paths and preserves same-page query and fragment', async () => {
    TestBed.configureTestingModule({ providers: [
      provideRouter([{ path: 'compendio', component: Page }]),
      { provide: UrlSerializer, useClass: PublicUrlSerializer },
    ] });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    await harness.navigateByUrl('/compendio?old=1#top', Page);
    expect(router.parseUrl(router.url).queryParams['old']).toBe('1');
    expect(router.parseUrl(router.url).fragment).toBe('top');
    await harness.navigateByUrl('/compendio/?new=2#next', Page);
    expect(router.url).toBe('/compendio/?new=2#next');
    expect(router.serializeUrl(router.createUrlTree([], { queryParams: { q: 'x' }, fragment: 'here' }))).toBe('/compendio/?q=x#here');
  });
});
