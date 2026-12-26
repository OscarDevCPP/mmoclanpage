import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GuideSources } from './guide-sources';
import { GuidePage } from '../guide-page';
import type { GuideDefinition } from '../guide-content';

describe('Fuentes', () => {
  it('muestra fuentes ordenadas con metadatos presentes y sin duplicar autor y sitio', () => {
    const fixture = TestBed.createComponent(GuideSources);
    fixture.componentRef.setInput('sources', [
      { title: 'Primera', href: 'https://example.org/1', author: 'Equipo', site: 'Equipo', type: 'Guía', published: '2024', consulted: '2025', contribution: 'Explica el primer paso.' },
      { title: 'Segunda', href: 'https://example.org/2', site: 'Otro sitio', contribution: 'Segundo aporte.' },
    ]);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
    const items = el.querySelectorAll('ul > li');
    expect(items.length).toBe(2);
    expect(items[0].querySelector('a i')?.textContent).toBe('Primera');
    const link = items[0].querySelector('a')!;
    expect(link.getAttribute('href')).toBe('https://example.org/1');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')?.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    expect(link.getAttribute('aria-label')).toBe('Primera (se abre en una nueva pestaña)');
    expect(link.textContent).toBe('Primera');
    expect(items[0].querySelector('.source-contribution')?.textContent).toBe('Explica el primer paso.');
    expect(link.querySelector('.source-contribution')).toBeNull();
    expect(items[0].textContent?.match(/Equipo/g)?.length).toBe(1);
    for (const text of ['Guía', '2024', '2025', 'Explica el primer paso.']) expect(items[0].textContent).toContain(text);
    expect(items[1].textContent).toContain('Segundo sitio'.replace('Segundo', 'Otro'));
    expect(items[1].textContent).not.toContain('consultado');
  });
  it('agrupa solo destinos iguales, conserva la primera entrada y reúne aportes distintos sin mutar', () => {
    const fixture = TestBed.createComponent(GuideSources);
    const sources = [
      { title: 'Primera', href: ' https://example.org/page?q=1#uno ', author: 'Original', contribution: 'Primer aporte.' },
      { title: 'Otra', href: 'https://example.org/otra', contribution: 'Otro aporte.' },
      { title: 'Duplicada', href: 'https://example.org/page?q=1#uno', author: 'Ignorado', site: 'Sitio', published: '2024', contribution: 'Segundo aporte.' },
      { title: 'Repetida', href: 'https://example.org/page?q=1#uno', type: 'Guía', consulted: '2025', contribution: 'Primer aporte.' },
      { title: 'Fragmento', href: 'https://example.org/page?q=1#dos', contribution: 'Otro fragmento.' },
      { title: 'Consulta', href: 'https://example.org/page?q=2#uno', contribution: 'Otra consulta.' },
    ];
    const original = structuredClone(sources);
    fixture.componentRef.setInput('sources', sources);
    fixture.detectChanges();
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('ul > li');
    expect(items).toHaveLength(4);
    expect(Array.from(items, item => item.querySelector('i')?.textContent)).toEqual(['Primera', 'Otra', 'Fragmento', 'Consulta']);
    expect(items[0].querySelector('a')?.getAttribute('href')).toBe('https://example.org/page?q=1#uno');
    for (const value of ['Original', 'Sitio', 'Guía', '2024', '2025', 'Primer aporte.', 'Segundo aporte.']) expect(items[0].textContent).toContain(value);
    expect(items[0].textContent).not.toContain('Ignorado');
    expect(items[0].textContent?.match(/Primer aporte\./g)).toHaveLength(1);
    expect(sources).toEqual(original);
    fixture.componentRef.setInput('sources', [{ title: 'Nueva', href: 'https://example.org/nueva', contribution: 'Nuevo aporte.' }]);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('ul > li')).toHaveLength(1);
  });
  it('presenta recursos agrupados en una sola entrada accesible', () => {
    const fixture = TestBed.createComponent(GuideSources);
    fixture.componentRef.setInput('sources', [{ title: 'Sitio', contribution: 'Aporte.', resources: [{ title: 'Uno', href: 'https://example.org/1' }, { title: 'Dos', href: 'https://example.org/2' }] }]);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('ul > li')).toHaveLength(1);
    expect(el.querySelector('h3')).toBeNull();
    const links = el.querySelectorAll('li a');
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('se abre en una nueva pestaña');
    }
  });
  it('no muestra contenido para una colección vacía', () => {
    const fixture = TestBed.createComponent(GuideSources);
    fixture.componentRef.setInput('sources', []); fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h2, ul')).toBeNull();
  });
  it('integra el bloque en el pie sin alterar bloques ni duplicar el ancla', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const guide: GuideDefinition = { title: 'Prueba', category: 'PvE', path: '/prueba', subtitle: '', contents: [], sections: [], footer: [
      { kind: 'paragraph', id: 'credito', runs: [{ text: 'Crédito conservado', marks: [] }] },
      { kind: 'sources', id: 'lista', sources: [{ title: 'Recurso', href: 'https://example.org', contribution: 'Aporte.' }] },
    ] };
    const fixture = TestBed.createComponent(GuidePage);
    fixture.componentRef.setInput('guide', guide); fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('#fuentes').length).toBe(1);
    expect(el.querySelector('#fuentes')?.textContent).toContain('Crédito conservado');
    expect(el.querySelector('#fuentes ul li a i')?.textContent).toBe('Recurso');
  });
});
