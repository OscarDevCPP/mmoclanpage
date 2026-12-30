import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { GuideDefinition } from './guide-content';
import { GuidePage } from './guide-page';

it('asocia las celdas de una tabla de consulta a sus encabezados y conserva el marcado', async () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const guide: GuideDefinition = {
    title: 'Guía de prueba', category: 'PvE', path: '/prueba', subtitle: '', contents: [],
    sections: [{ id: 'consulta', blocks: [
      { kind: 'heading', id: 'clima', role: 'section', level: 2, runs: [{ text: 'Clima', marks: [] }], focusOnNavigate: true },
      { kind: 'table', id: 'tabla-clima', labelledBy: 'clima', columns: ['Condición', 'Efecto'], rows: [
        { id: 'sol', label: 'Sol', runs: [{ text: 'Rayo Solar', marks: [{ kind: 'strong' }] }, { text: ' no necesita cargarse.', marks: [] }] },
      ] },
    ] }],
  };
  const fixture = TestBed.createComponent(GuidePage);
  fixture.componentRef.setInput('guide', guide);
  await fixture.whenStable();

  const page: HTMLElement = fixture.nativeElement;
  const table = page.querySelector('table')!;
  expect(table.getAttribute('aria-labelledby')).toBe(page.querySelector('h2#clima')?.id);
  expect([...table.querySelectorAll('thead th[scope="col"]')].map(cell => cell.textContent)).toEqual(['Condición', 'Efecto']);
  expect(table.querySelector('tbody th[scope="row"]')?.textContent).toBe('Sol');
  expect(table.querySelector('tbody td strong')?.textContent).toBe('Rayo Solar');
  expect(table.querySelector('tbody td')?.textContent).toBe('Rayo Solar no necesita cargarse.');
});
