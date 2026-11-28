import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATALOG } from './guide-catalog';
import { PvpDictionary } from './pvp-dictionary';
import { PVP_DICTIONARY } from './pvp-dictionary-data';

const path = GUIDE_CATALOG.pvpDictionary.path;

async function openDictionary(fragment = '') {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(path + fragment, PvpDictionary);
  const page = harness.routeNativeElement!;
  const input = page.querySelector<HTMLInputElement>('input[type="search"]')!;
  const search = (value: string) => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    harness.detectChanges();
    return [...page.querySelectorAll('.entry')].map(entry => entry.id);
  };
  return { harness, page, input, search };
}

describe('Diccionario de PvP', () => {
  it('muestra una sola ficha para cada variante y distingue acción de rol o estrategia', async () => {
    const { page, search } = await openDictionary();
    expect(page.querySelectorAll('.entry')).toHaveLength(PVP_DICTIONARY.length);
    expect(search(' WIN  CON ')).toEqual(['win-condition']);
    expect(search('wincon')).toEqual(['win-condition']);
    expect(search('estalear')).toEqual(['stallear']);
    expect(search('sweepeando')).toEqual(['sweepear']);
    expect(search('Panuelo elegido')).toEqual(['scarf']);
    expect(search('scarfer')).toEqual(['scarf']);
    expect(search('cinta elegida')).toEqual(['band']);
    expect(search('bander')).toEqual(['band']);
    expect(search('2-hko')).toEqual(['2hko']);
    expect(search('sweeper')).toContain('sweeper');
    expect(search('sweeper')).not.toContain('sweepear');
    expect(search('stall')).toContain('stall');
  });

  it('informa de cero resultados, desactiva el alfabeto y recupera el listado y foco al limpiar', async () => {
    const { harness, page, input, search } = await openDictionary();
    expect(search('xyz123')).toEqual([]);
    expect(page.querySelector('[role="status"]')?.textContent).toContain('0 términos');
    expect(page.querySelector('.empty')?.textContent).toContain('No encontramos');
    expect(page.querySelector('.letter-index a')).toBeNull();
    page.querySelector<HTMLButtonElement>('.search-row button')!.click();
    harness.detectChanges();
    expect(input.value).toBe('');
    expect(page.ownerDocument.activeElement).toBe(input);
    expect(page.querySelector('.letter-index a')?.getAttribute('href')).toBe(`${path}#letra-numeros`);
  });

  it('resuelve enlaces directos y abre términos relacionados aunque el buscador los haya filtrado', async () => {
    const { harness, page, input, search } = await openDictionary('#scarf');
    expect(page.querySelector('#scarf h3')?.textContent).toBe('Scarf');
    expect(search('panuelo elegido')).toEqual(['scarf']);
    page.querySelector<HTMLAnchorElement>('#scarf .related a[href$="#revenge-killer"]')!.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe(`${path}#revenge-killer`);
    expect(input.value).toBe('');
    expect(page.querySelector('#revenge-killer h3')?.textContent).toBe('Revenge killer');
  });

  it('regresa al buscador desde el listado sin borrar la consulta ni cambiar el enlace actual', async () => {
    const { page, input, search } = await openDictionary('#stallear');
    expect(search('estalear')).toEqual(['stallear']);
    const lookup = page.querySelector('#buscar-terminos')!;
    let scrollOptions: ScrollIntoViewOptions | undefined;
    Object.defineProperty(lookup, 'scrollIntoView', { value: (options: ScrollIntoViewOptions) => { scrollOptions = options; } });
    const bar = page.querySelector('#letra-s > .letter-bar')!;
    expect(bar.querySelector('h2')?.textContent).toBe('S');
    const button = bar.querySelector('button')!;
    expect(button.textContent?.trim()).toBe('Volver al buscador');
    button.click();
    expect(scrollOptions).toEqual({ block: 'start' });
    expect(page.ownerDocument.activeElement).toBe(input);
    expect(input.value).toBe('estalear');
    expect(TestBed.inject(Router).url).toBe(`${path}#stallear`);
  });

  it('mantiene los identificadores únicos, las referencias válidas y las entradas ordenadas', async () => {
    const { page } = await openDictionary();
    const ids = new Set(PVP_DICTIONARY.map(entry => entry.id));
    expect(ids.size).toBe(PVP_DICTIONARY.length);
    for (const term of PVP_DICTIONARY) {
      expect(term.id).toMatch(/^[a-z0-9-]+$/);
      expect((term.related ?? []).every(id => id !== term.id && ids.has(id))).toBe(true);
    }
    const rendered = [...page.querySelectorAll('.entry h3')].map(heading => heading.textContent!);
    expect(rendered).toEqual([...rendered].sort(new Intl.Collator('es', { sensitivity: 'base', numeric: true }).compare));
  });
});
