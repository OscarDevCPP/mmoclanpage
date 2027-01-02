import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import { RegionalRaidSelector, type RegionalRaid } from './regional-raid-selector';
import { pokemonSprite } from './pokemon-icons';

@Component({
  imports: [RegionalRaidSelector],
  template: `
    <app-regional-raid-selector [raids]="raids()" groupId="test" [intro]="intro()" [renderBlocks]="blocks" />
    <ng-template #blocks let-items>
      @for (item of items; track item.id) { <p [attr.data-block]="item.id"></p> }
    </ng-template>
  `,
})
class SelectorHost {
  readonly raids = input.required<readonly RegionalRaid[]>();
  readonly intro = input<string>();
}

async function setup(raids: readonly RegionalRaid[], intro?: string) {
  const fixture = TestBed.createComponent(SelectorHost);
  fixture.componentRef.setInput('raids', raids);
  fixture.componentRef.setInput('intro', intro);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement as HTMLElement };
}

const locationTexts = (root: Element) => [...root.querySelectorAll('.locations li')].map(li => li.textContent);

describe('Selector regional de raids', () => {
  it('renderiza cada ficha completa una sola vez y plegada, sin seleccionar un jefe', async () => {
    const intro = 'Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.';
    const { root } = await setup(NAVIDAD_RAIDS, intro);
    const cards = [...root.querySelectorAll<HTMLDetailsElement>('details.raid')];
    expect(cards.map(card => card.dataset['boss'])).toEqual(NAVIDAD_RAIDS.map(raid => raid.name));
    expect(root.querySelector('p > strong')?.textContent).toBe(intro);
    expect(root.querySelector<HTMLElement>('.bosses')?.style.getPropertyValue('--raid-count')).toBe(String(NAVIDAD_RAIDS.length));
    expect(root.querySelectorAll('.raid-card')).toHaveLength(NAVIDAD_RAIDS.length);
    expect(root.querySelectorAll('.opening-line > em')).toHaveLength(NAVIDAD_RAIDS.length);
    for (const [index, card] of cards.entries()) {
      expect(card.open).toBe(false);
      expect(card.getAttribute('name')).toBe('regional-raids-test');
      const summary = card.querySelector('summary')!;
      const { stars } = NAVIDAD_RAIDS[index];
      expect(summary.querySelector('strong')?.textContent).toBe(card.dataset['boss']);
      expect(summary.querySelector('img')?.getAttribute('src')).toBe(pokemonSprite(card.dataset['boss']!));
      expect(summary.querySelectorAll(`[role="img"][aria-label="${stars} estrellas"] svg`)).toHaveLength(stars);
      expect(card.querySelector('.opening-line')?.nextElementSibling?.textContent).toBe(NAVIDAD_RAIDS[index].requirements ? 'Requisitos de entrada' : 'Ubicaciones');
      expect(card.querySelector('.mechanics')).toBeTruthy();
      expect(card.querySelector('.strategy > h4')?.textContent).toBe('Estrategia');
    }
    const [glaceon, raichu, stantler] = cards;
    const image = glaceon.querySelector('img')!;
    image.dispatchEvent(new Event('error'));
    expect(image.hidden).toBe(true);
    expect(image.nextElementSibling?.getAttribute('aria-hidden')).toBe('true');
    expect(glaceon.querySelector('summary')?.textContent).toContain('Glaceon');
    expect(locationTexts(glaceon)).toEqual(['Kanto: Isla 6 — Surf.', 'Johto: Ruta 45.', 'Hoenn: Ruta 116 — Corte.', 'Sinnoh: Ruta 210 — Treparrocas.', 'Teselia: Ruta 1 — Surf.']);
    expect([...glaceon.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Desde el inicio: se activa Señuelo automáticamente. Los ataques de un solo objetivo dirigidos a Glaceon se desvían a sus aliados.',
      'Al 80 % de PS: Glaceon activa la nieve y recupera PS cada turno gracias a Gélido. En esta raid, ningún otro clima puede sustituir la nieve: Sequía no la elimina.',
      'Al 65 % de PS: Glaceon usa Reflejo.',
      'Al 50 % de PS: Glaceon usa Paz Mental.',
    ]);
    expect(locationTexts(raichu)).toEqual(['Kanto: Ruta 10.', 'Johto: Ruta 32.', 'Hoenn: Bosque Petalia.', 'Sinnoh: Forja Fuego — Surf.', 'Teselia: Ruta 2 — Corte.']);
    expect([...raichu.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio (100 % de PS): dos Clefairy inmunes al daño reducen el daño que recibe Raichu con Compiescolta.',
      'Entre el 75 % y el 85 % de PS: Raichu usa Levitón y se vuelve inmune a los ataques de Tierra si el movimiento tiene éxito.',
      'Alrededor del 60 % de PS: Raichu usa Reflejo.',
      'Alrededor del 30 % de PS: Raichu usa Maquinación.',
    ]);
    expect(stantler.querySelector('.strategy [data-block="stantler-estrategia"]')).toBeTruthy();
  });

  it('mantiene visible la ficha al abrirla sin reconstruir el contenido ni mover el foco', async () => {
    const { fixture, root } = await setup(NAVIDAD_RAIDS);
    const raid = root.querySelector<HTMLDetailsElement>('details.raid')!;
    const card = raid.querySelector('.raid-card');
    const summary = raid.querySelector('summary')!;
    const scroll = vi.fn();
    Object.defineProperty(summary, 'scrollIntoView', { value: scroll });
    const nextToggle = () => new Promise<void>(resolve => raid.addEventListener('toggle', () => resolve(), { once: true }));
    summary.focus();
    const opened = nextToggle();
    summary.click();
    await opened;
    await fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(document.activeElement).toBe(summary);
    expect(scroll).toHaveBeenCalledWith({ block: 'nearest', behavior: 'instant' });
    const closed = nextToggle();
    summary.click();
    await closed;
    await fixture.whenStable();
    expect(raid.open).toBe(false);
    expect(document.activeElement).toBe(summary);
    expect(raid.querySelector('.raid-card')).toBe(card);
    expect(scroll).toHaveBeenCalledTimes(1);
  });

  it('renderiza una instrucción de acceso en lugar de una lista regional', async () => {
    const { root } = await setup([{
      name: 'Jefe de prueba', stars: 4, advice: 'coordina con el grupo.',
      locationInstruction: { kind: 'paragraph', id: 'acceso-prueba', runs: [] },
    }]);
    const instruction = root.querySelector('[data-block="acceso-prueba"]');
    expect(instruction?.previousElementSibling?.textContent).toBe('Ubicaciones');
    expect(root.querySelector('.locations')).toBeNull();
  });

  it('muestra una introducción de mecánicas sin inventar disparadores si no hay lista', async () => {
    const { root } = await setup([{
      name: 'Jefe de prueba', stars: 4, advice: 'coordina con el grupo.',
      locations: [{ region: 'Región de prueba', place: 'Ruta de prueba' }],
      mechanicsIntro: { kind: 'paragraph', id: 'mecanicas-prueba', runs: [] },
    }]);
    expect(root.querySelector('[data-block="mecanicas-prueba"]')?.previousElementSibling?.textContent).toBe('Mecánicas del jefe');
    expect(root.querySelector('ul.mechanics')).toBeNull();
  });

  it.each([undefined, []])('conserva el nombre y los requisitos aunque falten sprite, MO o mecánicas (%p)', async mechanics => {
    const { root } = await setup([{
      name: 'Jefe de prueba', stars: 4, advice: 'coordina con el grupo.',
      locations: [{ region: 'Región de prueba', place: 'Ruta de prueba' }], mechanics,
      requirements: { kind: 'list', id: 'req-raid', ordered: false, items: [] },
    }]);
    expect(root.querySelector('.selector > p')).toBeNull();
    expect(root.querySelector<HTMLElement>('.bosses')?.style.getPropertyValue('--raid-count')).toBe('1');
    const card = root.querySelector('details.raid')!;
    const summary = card.querySelector('summary')!;
    expect(summary.querySelector('img')).toBeNull();
    expect(summary.querySelector('.portrait svg')).toBeTruthy();
    expect(summary.querySelector('strong')?.textContent).toBe('Jefe de prueba');
    expect(summary.querySelectorAll('[role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    expect(card.querySelector('[data-block="req-raid"]')).toBeTruthy();
    expect(locationTexts(card)).toEqual(['Región de prueba: Ruta de prueba.']);
    expect(card.querySelector('.mechanics')).toBeNull();
    expect([...card.querySelectorAll('h4')].map(h => h.textContent)).toEqual(['Requisitos de entrada', 'Ubicaciones']);
    expect(card.querySelector('.advice')?.textContent).toBe('Consejo de combate: coordina con el grupo.');
  });
});
