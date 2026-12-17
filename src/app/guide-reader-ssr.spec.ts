// @vitest-environment node
import { Component } from '@angular/core';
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
    const get = vi.fn(() => { throw new Error('Storage must not be read on server'); });
    const set = vi.fn(() => { throw new Error('Storage must not be written on server'); });
    vi.stubGlobal('localStorage', { getItem: get, setItem: set });
    try {
      const html = await renderApplication(context => bootstrapApplication(ReaderSsrFixture, { providers: [provideServerRendering()] }, context), {
        document: '<!doctype html><html><head></head><body><reader-ssr-fixture></reader-ssr-fixture></body></html>',
        url: 'http://localhost/', allowedHosts: ['localhost'],
      });
      expect(html).not.toContain('Primer punto del lector');
      expect(html).not.toContain('data-reader-active=');
      expect(get).not.toHaveBeenCalled();
      expect(set).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
});
