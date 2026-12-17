import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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
  template: '<ng-template #blocks let-items><p>Bloques: {{ items.length }}</p></ng-template><app-guide-reader [guide]="guide" [blockTemplate]="blocks" (finished)="finished = $event" />',
})
class ReaderFixture {
  readonly guide = definition;
  readonly reader = viewChild.required(GuideReader);
  finished = '';
}

describe('Lector de guía', () => {
  beforeEach(() => localStorage.removeItem(readerStorageKey(definition)));
  afterEach(() => localStorage.removeItem(readerStorageKey(definition)));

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
