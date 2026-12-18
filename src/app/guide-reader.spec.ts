import { Component, viewChild } from '@angular/core';
import { vi } from 'vitest';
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
  template: '<app-guide-page #page="guidePage" [guide]="guide" [rendererOnly]="true" /> @if (page.blockRenderer(); as renderer) { <app-guide-reader [guide]="readerGuide" [blockTemplate]="renderer" /> }',
})
class SharedRendererFixture {
  readonly reader = viewChild(GuideReader);
  readonly guide: GuideDefinition = { title: 'Ejemplo', category: 'PvE', path: '/ejemplo', subtitle: '', contents: [], sections: [], glossary: { termino: 'Definición de prueba' } };
  readonly readerGuide: GuideReaderDefinition = { guideId: 'renderer-test', modeId: 'test', progressLabel: 'Avance', chapters: [{ id: 'capitulo', title: 'Capítulo', points: [{ id: 'punto', blocks: [
    { kind: 'paragraph', id: 'p', runs: [{ text: 'Enlace', marks: [{ kind: 'link', href: '/ejemplo', fragment: 'destino' }] }, { text: 'Término', marks: [{ kind: 'glossary', term: 'termino' }] }] },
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
    expect(fixture.nativeElement.querySelector('app-guide-page article')).toBeNull();
    expect(reader.querySelector('a')?.getAttribute('href')).toBe('/ejemplo#destino');
    expect(reader.querySelector('details summary')?.textContent).toContain('Detalle');
    expect(reader.querySelector('details')?.textContent).toContain('Texto conservado');
    expect(reader.querySelector('img')?.getAttribute('alt')).toBe('Mapa de ejemplo');
    const trigger = reader.querySelector<HTMLButtonElement>('.glossary-trigger')!;
    trigger.focus(); trigger.click(); fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(reader.querySelector('.glossary-definition')?.textContent).toContain('Definición de prueba');
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    fixture.destroy();
    localStorage.removeItem(readerStorageKey({ guideId: 'renderer-test', modeId: 'test' }));
  });

  it('muestra solo el episodio activo y cruza episodios sin cambiar el progreso global', async () => {
    const fixture = TestBed.createComponent(ReaderFixture);
    const chapter = definition.chapters[0];
    Object.defineProperty(fixture.componentInstance, 'guide', { value: { ...definition, chapters: [
      { ...chapter, episodes: [{ id: 'e1', pointIds: ['one'] }, { id: 'e2', pointIds: ['two'] }] }, definition.chapters[1],
    ] } });
    fixture.detectChanges(); await fixture.whenStable(); fixture.detectChanges();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.reader-points > li')).toHaveLength(1);
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('33');
    root.querySelector<HTMLButtonElement>('[aria-label="Punto siguiente"]')!.click(); fixture.detectChanges();
    expect(root.querySelector('app-guide-reader')?.getAttribute('data-transition')).toBe('episode');
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('67');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('two');
    root.querySelector<HTMLButtonElement>('[aria-label="Punto anterior"]')!.click(); fixture.detectChanges();
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('one');
    fixture.destroy();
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

  it('restaura directamente el punto guardado sin escribir ni mostrar el capítulo inicial', async () => {
    localStorage.setItem(readerStorageKey(definition), 'three');
    const set = vi.spyOn(Storage.prototype, 'setItem');
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges(); await fixture.whenStable(); fixture.detectChanges();
    expect(fixture.componentInstance.ready).toBe('three');
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.reader-content')?.textContent).toContain('Capítulo B');
    expect(root.querySelector('.reader-content')?.textContent).not.toContain('Capítulo A');
    expect(root.querySelectorAll('.reader-points > li')).toHaveLength(1);
    expect(set).not.toHaveBeenCalled();
    fixture.destroy(); set.mockRestore();
  });

  it('cierra el índice con Escape y devuelve el foco al botón', async () => {
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges(); await fixture.whenStable();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('[aria-label="Índice de capítulos"]')!;
    button.click(); fixture.detectChanges();
    const option = root.querySelector<HTMLButtonElement>('.reader-menu button')!;
    option.focus(); option.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); fixture.detectChanges();
    expect(root.querySelector('.reader-menu')).toBeNull();
    expect(document.activeElement).toBe(button);
    fixture.destroy();
  });

  it('selecciona un capítulo y enfoca su región activa', async () => {
    const callbacks: FrameRequestCallback[] = [];
    const frame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callbacks.push(callback); return callbacks.length; });
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges(); await fixture.whenStable();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('[aria-label="Índice de capítulos"]')!.click(); fixture.detectChanges();
    [...root.querySelectorAll<HTMLButtonElement>('.reader-menu button')][1].click(); fixture.detectChanges();
    const target = root.querySelector<HTMLElement>('[data-reader-active="true"]')!;
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 20, bottom: 200 } as DOMRect);
    vi.spyOn(root.querySelector<HTMLElement>('.reader-rail')!, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
    callbacks.pop()!(0);
    expect(root.querySelector('.reader-menu')).toBeNull();
    expect(root.querySelector('.reader-content')?.textContent).toContain('Capítulo B');
    expect(document.activeElement).toBe(target);
    fixture.destroy(); cancel.mockRestore(); frame.mockRestore();
  });

  it('vuelve a medir el velo al cambiar el tamaño de la región activa', async () => {
    const callbacks: FrameRequestCallback[] = [];
    const frame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callbacks.push(callback); return callbacks.length; });
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    let resize!: ResizeObserverCallback;
    const observe = vi.fn(); const disconnect = vi.fn();
    vi.stubGlobal('ResizeObserver', class { constructor(callback: ResizeObserverCallback) { resize = callback; } observe = observe; disconnect = disconnect; });
    try {
      const fixture = TestBed.createComponent(ReaderFixture);
      fixture.detectChanges(); await fixture.whenStable();
      fixture.componentInstance.reader().start(); fixture.detectChanges();
      const root = fixture.nativeElement as HTMLElement;
      const target = root.querySelector<HTMLElement>('[data-reader-active="true"]')!;
      const rect = vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 20, bottom: 200 } as DOMRect);
      vi.spyOn(root.querySelector<HTMLElement>('.reader-rail')!, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
      callbacks.pop()!(0); fixture.detectChanges();
      expect(observe).toHaveBeenCalledWith(target);
      rect.mockReturnValue({ top: 20, bottom: 400 } as DOMRect);
      resize([], {} as ResizeObserver); fixture.detectChanges();
      expect(root.querySelector<HTMLElement>('.reader-veil-bottom')!.style.height).toBe(`${Math.max(0, window.innerHeight - 400)}px`);
      fixture.destroy(); expect(disconnect).toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); cancel.mockRestore(); frame.mockRestore(); }
  });

  it('solo desplaza cuando el punto está fuera y respeta movimiento reducido', async () => {
    const callbacks: FrameRequestCallback[] = [];
    const frame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callbacks.push(callback); return callbacks.length; });
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    const previousMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges(); await fixture.whenStable();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const target = root.querySelector<HTMLElement>('[data-reader-active="true"]')!;
    const scroll = vi.fn(); target.scrollIntoView = scroll;
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 20, bottom: 900 } as DOMRect);
    const rail = root.querySelector<HTMLElement>('.reader-rail')!;
    vi.spyOn(rail, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
    callbacks.pop()!(0);
    expect(scroll).not.toHaveBeenCalled();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 700, bottom: 900 } as DOMRect);
    callbacks.pop()!(0);
    expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' });
    scroll.mockClear();
    fixture.componentInstance.reader().start(); fixture.detectChanges();
    vi.spyOn(rail, 'getBoundingClientRect').mockReturnValue({ top: window.innerHeight + 100 } as DOMRect);
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: window.innerHeight + 10, bottom: window.innerHeight + 200 } as DOMRect);
    callbacks.pop()!(0);
    expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' });
    fixture.destroy(); window.matchMedia = previousMatchMedia; cancel.mockRestore(); frame.mockRestore();
  });

  it('avanza y retrocede entre capítulos, guarda ID y finaliza sin borrarlo', async () => {
    const fixture = TestBed.createComponent(ReaderFixture);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.componentInstance.reader().start();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const next = () => root.querySelector<HTMLButtonElement>('[aria-label="Punto siguiente"], [aria-label="Finalizar"]')!;
    expect(root.querySelector('[aria-label="Punto anterior"]')).toBeNull();
    expect([...root.querySelectorAll('.reader-buttons button')].map(button => button.getAttribute('aria-label'))).toEqual(['Índice de capítulos', 'Punto siguiente']);
    expect(root.querySelectorAll('.reader-points > li')).toHaveLength(2);
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('33');
    next().click(); next().click(); fixture.detectChanges();
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('100');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('three');
    expect(root.querySelectorAll('.reader-points > li')).toHaveLength(1);
    expect(root.querySelector('.reader-content')?.textContent).not.toContain('Capítulo A');
    expect([...root.querySelectorAll('.reader-buttons button')].map(button => button.getAttribute('aria-label'))).toEqual(['Punto anterior', 'Índice de capítulos', 'Finalizar']);
    root.querySelector<HTMLButtonElement>('[aria-label="Punto anterior"]')!.click(); fixture.detectChanges();
    expect(root.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('67');
    next().click(); fixture.detectChanges(); next().click();
    expect(fixture.componentInstance.finished).toBe('three');
    expect(localStorage.getItem(readerStorageKey(definition))).toBe('three');
    fixture.destroy();
  });
});
