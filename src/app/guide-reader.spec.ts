import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GuidePage } from './guide-page';
import type { GuideDefinition } from './guide-content';
import { GuideReader } from './guide-reader';
import { readerStorageKey, type GuideReaderDefinition } from './guide-reader-state';

const definition: GuideReaderDefinition = {
  guideId: 'fixture-reader', modeId: 'fixture', progressLabel: 'Avance', chapters: [
    { id: 'a', title: 'Capítulo A', points: [{ id: 'one', blocks: [] }, { id: 'two', blocks: [] }] },
    { id: 'b', title: 'Capítulo B', points: [{ id: 'three', blocks: [] }] },
  ],
};

@Component({
  imports: [GuideReader],
  template: '<ng-template #blocks let-items><p>Bloques: {{ items.length }}</p></ng-template><app-guide-reader [guide]="guide" [blockTemplate]="blocks" [destinationId]="destination" (ready)="ready = $event" (finished)="finished = $event" />',
})
class ReaderFixture {
  readonly guide = definition;
  readonly reader = viewChild.required(GuideReader);
  finished = '';
  destination: string | null = null;
  ready: string | null | undefined = undefined;
}

@Component({
  imports: [GuideReader, GuidePage],
  template: '<app-guide-page #page="guidePage" [guide]="guide" hidden /> @if (page.blockRenderer(); as renderer) { <app-guide-reader [guide]="readerGuide" [blockTemplate]="renderer" /> }',
})
class SharedRendererFixture {
  readonly reader = viewChild(GuideReader);
  readonly guide: GuideDefinition = { title: 'Ejemplo', category: 'PvE', path: '/ejemplo', subtitle: '', contents: [], sections: [] };
  readonly readerGuide: GuideReaderDefinition = { guideId: 'renderer-test', modeId: 'test', progressLabel: 'Avance', chapters: [{ id: 'capitulo', title: 'Capítulo', points: [{ id: 'punto', blocks: [
    { kind: 'paragraph', id: 'p', runs: [{ text: 'Enlace', marks: [{ kind: 'link', href: '/ejemplo', fragment: 'destino' }] }] },
    { kind: 'disclosure', id: 'detalle', title: 'Detalle', blocks: [{ kind: 'paragraph', id: 'd', runs: [{ text: 'Texto conservado', marks: [] }] }] },
    { kind: 'image', id: 'mapa', src: 'mapa.webp', alt: 'Mapa de ejemplo', caption: 'Leyenda', width: 100, height: 100, layout: 'wide', winter: { kind: 'pine', placement: 'top-left' } },
  ] }] }] };
}

describe('Lector de guía', () => {
  beforeEach(() => localStorage.removeItem(readerStorageKey(definition)));
  afterEach(() => localStorage.removeItem(readerStorageKey(definition)));

  it('reutiliza la plantilla real con enlaces, detalles e imágenes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    localStorage.removeItem(readerStorageKey({ guideId: 'renderer-test', modeId: 'test' }));
    const fixture = TestBed.createComponent(SharedRendererFixture);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    fixture.componentInstance.reader()!.start();
    fixture.detectChanges();
    const reader = fixture.nativeElement.querySelector('app-guide-reader') as HTMLElement;
    expect(reader.querySelector('a')?.getAttribute('href')).toBe('/ejemplo#destino');
    expect(reader.querySelector('details summary')?.textContent).toContain('Detalle');
    expect(reader.querySelector('details')?.textContent).toContain('Texto conservado');
    expect(reader.querySelector('img')?.getAttribute('alt')).toBe('Mapa de ejemplo');
    fixture.destroy();
    localStorage.removeItem(readerStorageKey({ guideId: 'renderer-test', modeId: 'test' }));
  });

  it('prioriza destino explícito frente al guardado sin escribir al restaurar', async () => {
    localStorage.setItem(readerStorageKey(definition), 'three');
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.componentInstance.destination = 'two';
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.componentInstance.ready).toBe('two');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('three');
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('67');
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('one');
    fixture.destroy();
  });

  it('avanza y retrocede entre capítulos, guarda ID y finaliza sin borrarlo', async () => {
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.componentInstance.reader().start();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const next = () => [...root.querySelectorAll('button')].find(button => /^(Siguiente|Finalizar)$/.test(button.textContent!.trim()))!;
    expect(root.querySelector('[aria-label="Punto anterior"]')).toBeNull();
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('33');
    next().click(); next().click(); fixture.detectChanges();
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('100');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('three');
    root.querySelector<HTMLButtonElement>('[aria-label="Punto anterior"]')!.click(); fixture.detectChanges();
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('67');
    next().click(); fixture.detectChanges(); next().click();
    expect(fixture.componentInstance.finished).toBe('three');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('three');
    fixture.destroy();
  });
});
