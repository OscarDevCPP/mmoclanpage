import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GuidePage } from './guide-page';
import type { GuideDefinition } from './guide-content';
import { chapteredGuide, guideRoutes } from './guide-routing';
import { Resources } from './resources';

const first: GuideDefinition = { title: 'Inicio', category: 'PvE', path: '/prueba/uno', subtitle: 'Primero', contents: [{ id: 'seccion', title: 'Sección' }], sections: [{ id: 'seccion', blocks: [] }] };
const second: GuideDefinition = { ...first, title: 'Continuación', path: '/prueba/dos' };
const third: GuideDefinition = { ...first, title: 'Final', path: '/prueba/tres' };
@Component({ selector: 'test-chapter-one', imports: [GuidePage], template: '<app-guide-page [guide]="guide" [chapterContents]="chapters" />' }) class One { guide = first; chapters = [first, second, third]; }
@Component({ selector: 'test-chapter-two', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' }) class Two { guide = second; }
@Component({ selector: 'test-chapter-three', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' }) class Three { guide = third; }
const entry = chapteredGuide({ topicsId: 'test-topics', title: 'Guía de prueba', category: 'PvE', path: '/prueba', subtitle: 'Prueba', chapters: [
  { slug: 'uno', title: 'Inicio', loadComponent: async () => One },
  { slug: 'dos', title: 'Continuación', description: 'Descripción del segundo capítulo.', loadComponent: async () => Two },
  { slug: 'tres', title: 'Final', loadComponent: async () => Three },
] });

describe('Guías con capítulos optativos', () => {
  it('crea una sola entrada y rutas estáticas descriptivas sin fragmentos', () => {
    expect(entry.path).toBe('/prueba/uno');
    expect(entry.contents.map(item => item.path)).toEqual(['/prueba/uno', '/prueba/dos', '/prueba/tres']);
    expect(guideRoutes([entry]).map(route => route.path)).toEqual(['prueba/uno', 'prueba/dos', 'prueba/tres']);
    expect(guideRoutes([entry])[1].title).toBe('Continuación · Guía de prueba · El Compendio · Black Talon');
    expect(guideRoutes([entry]).map(route => route.data?.['description'])).toEqual(['Prueba', 'Descripción del segundo capítulo.', 'Prueba']);
    expect(() => chapteredGuide({ topicsId: 'x', title: 'x', category: 'x', path: '/x', subtitle: '', chapters: [
      { slug: 'duplicado', title: 'a', loadComponent: async () => One }, { slug: 'duplicado', title: 'b', loadComponent: async () => Two },
    ] })).toThrow();
  });
  it('publica una descripción distinta para cada capítulo de Kanto', () => {
    const descriptions = routes.filter(route => route.path?.startsWith('compendio/pve/speedrun-kanto'))
      .map(route => route.data?.['description']);
    const chapterTopics = ['Ciudad Carmín', 'Túnel Roca', 'Silph S. A.', 'Calle Victoria', 'Monte Ascuas', 'Almacén Rocket'];
    expect(descriptions).toEqual(chapterTopics.map(topic => expect.stringContaining(topic)));
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('presenta una sola entrada de Kanto con sus seis capítulos en el índice PvE', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/compendio', Resources);
    component.guide.set(true);
    await harness.fixture.whenStable();

    const page = harness.routeNativeElement!;
    const toggles = page.querySelectorAll<HTMLButtonElement>('#pve .chapter-toggle[aria-controls="speedrun-kanto-topics"]');
    expect(toggles).toHaveLength(1);
    const toggle = toggles[0];
    const topics = toggle.closest('.chapter')!.querySelector<HTMLUListElement>('#speedrun-kanto-topics')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(topics.hidden).toBe(true);

    toggle.click();
    await harness.fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(topics.hidden).toBe(false);
    expect([...topics.querySelectorAll('a')].map(link => link.getAttribute('href'))).toEqual([
      '/compendio/pve/speedrun-kanto',
      '/compendio/pve/speedrun-kanto/lavanda-azulona',
      '/compendio/pve/speedrun-kanto/fucsia-azafran',
      '/compendio/pve/speedrun-kanto/canela-liga',
      '/compendio/pve/speedrun-kanto/siete-islas',
      '/compendio/pve/speedrun-kanto/zafiro-team-rocket',
    ]);

    toggle.click();
    await harness.fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(topics.hidden).toBe(true);
  });
  it('navega por capítulos y conserva anclas con controles solo donde corresponden', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(guideRoutes([entry])), provideLocationMocks()] });
    const harness = await RouterTestingHarness.create('/prueba/uno');
    const router = TestBed.inject(Router);
    router.setUpLocationChangeListener();
    let page = harness.routeNativeElement!;
    expect(page.querySelector('#seccion')).toBeTruthy();
    expect(page.querySelector('h1')?.textContent).toBe('Guía de prueba');
    expect(page.querySelectorAll('.contents > ol > li')).toHaveLength(3);
    expect(page.querySelector('.contents ol ol a')?.getAttribute('href')).toBe('/prueba/uno#seccion');
    expect(page.querySelectorAll('.contents ol ol a')[1].getAttribute('href')).toBe('/prueba/dos#seccion');
    expect(page.querySelector('.chapter-heading')?.textContent).toBe('Inicio');
    expect([...page.querySelectorAll('.chapter-navigation a')].map(a => a.textContent)).toEqual(['SiguienteContinuación']);
    (page.querySelector('.chapter-navigation a') as HTMLAnchorElement).click();
    await harness.fixture.whenStable(); harness.detectChanges();
    expect(router.url).toBe('/prueba/dos');
    page = harness.routeNativeElement!;
    expect([...page.querySelectorAll('.chapter-navigation a')].map(a => a.textContent)).toEqual(['AnteriorInicio', 'SiguienteFinal']);
    expect(page.querySelector('.contents')).toBeNull();
    expect(page.querySelector('h1')?.textContent).toBe('Continuación');
    TestBed.inject(Location).back();
    await new Promise(resolve => setTimeout(resolve, 20));
    await harness.fixture.whenStable(); harness.detectChanges();
    expect(router.url).toBe('/prueba/uno');
    await harness.navigateByUrl('/prueba/tres', Three);
    page = harness.routeNativeElement!;
    expect([...page.querySelectorAll('.chapter-navigation a')].map(a => a.textContent)).toEqual(['AnteriorContinuación']);
    await harness.navigateByUrl('/prueba/dos', Two);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Continuación');
  });
});
