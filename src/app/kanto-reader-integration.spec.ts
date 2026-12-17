import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it } from 'vitest';
import { GUIDE_CATALOG } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { readerStorageKey } from './guide-reader-state';
import { kantoReader } from './kanto-reader-content';

const url = '/compendio/pve/speedrun-kanto';
const key = readerStorageKey(kantoReader);

describe('Entrada al lector de Kanto', () => {
  beforeEach(() => { localStorage.removeItem(key); TestBed.configureTestingModule({ providers: [provideRouter(guideRoutes([GUIDE_CATALOG.speedrunKanto]))] }); });
  afterEach(() => localStorage.removeItem(key));
  it('mantiene la lectura normal sin progreso y Play abre el primer punto', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('app-guide-page article')).toBeTruthy();
    page.querySelector<HTMLButtonElement>('[aria-label="Iniciar lectura guiada"]')!.click();
    harness.detectChanges();
    expect(page.querySelector('app-guide-page article')).toBeNull();
    expect(page.querySelector('[data-reader-active="true"]')).toBeTruthy();
    expect(localStorage.getItem(key)).toBe(kantoReader.chapters[0].points[0].id);
  });
  it('vuelve a la guía cuando cambia el fragmento en la misma instancia', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    const page = harness.routeNativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('[aria-label="Iniciar lectura guiada"]')!.click();
    harness.detectChanges();
    const saved = localStorage.getItem(key);
    await TestBed.inject(Router).navigateByUrl(`${url}#bosque-plateada`);
    harness.detectChanges();
    expect(page.querySelector('app-guide-page article')).toBeTruthy();
    expect(page.querySelector('#bosque-plateada')).toBeTruthy();
    expect(localStorage.getItem(key)).toBe(saved);
  });
  it('respeta un fragmento explícito aunque exista progreso guardado', async () => {
    localStorage.setItem(key, kantoReader.chapters[2].points[0].id);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`${url}#bosque-plateada`);
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('app-guide-page article')).toBeTruthy();
    expect(page.querySelector('#bosque-plateada')).toBeTruthy();
    expect(localStorage.getItem(key)).toBe(kantoReader.chapters[2].points[0].id);
  });
});
