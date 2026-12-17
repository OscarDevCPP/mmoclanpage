import { Component, ɵgetDocument as getAngularDocument, ɵsetDocument as setAngularDocument } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering, renderApplication } from '@angular/platform-server';
import { vi } from 'vitest';
import { GuideReader } from './guide-reader';
import type { GuideReaderDefinition } from './guide-reader-state';

@Component({
  selector: 'reader-ssr-fixture',
  imports: [GuideReader],
  template: '<ng-template #blocks let-items><p>Primer punto del lector</p></ng-template><app-guide-reader [guide]="guide" [blockTemplate]="blocks" />',
})
class ReaderSsrFixture {
  readonly guide: GuideReaderDefinition = { guideId: 'ssr', modeId: 'test', progressLabel: 'Progreso', chapters: [
    { id: 'chapter', title: 'Capítulo de prueba', points: [{ id: 'first', blocks: [] }] },
  ] };
}

describe('Lector en servidor', () => {
  it('renderiza sin leer ni escribir localStorage y sin presentar el primer punto', async () => {
    // Server rendering replaces Angular's module-level document; restore it for browser tests.
    const originalDocument = getAngularDocument();
    const get = vi.spyOn(Storage.prototype, 'getItem');
    const set = vi.spyOn(Storage.prototype, 'setItem');
    try {
      const html = await renderApplication(context => bootstrapApplication(ReaderSsrFixture, { providers: [provideServerRendering()] }, context), {
        document: '<!doctype html><html><head></head><body><reader-ssr-fixture></reader-ssr-fixture></body></html>',
        url: 'http://localhost/', allowedHosts: ['localhost'],
      });
      expect(html).not.toContain('Primer punto del lector');
      expect(html).not.toContain('data-reader-active=');
      expect(get).not.toHaveBeenCalled();
      expect(set).not.toHaveBeenCalled();
    } finally { setAngularDocument(originalDocument); get.mockRestore(); set.mockRestore(); }
    expect(getAngularDocument()).toBe(originalDocument);
  });
});
