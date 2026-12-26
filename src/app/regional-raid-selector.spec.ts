import { TestBed } from '@angular/core/testing';
import { NAVIDAD_RAIDS } from './navidad-raids-data';
import { RegionalRaidSelector, type RegionalRaid } from './regional-raid-selector';
import { pokemonSprite } from './pokemon-icons';

async function setup(raids: readonly RegionalRaid[], intro?: string) {
  const fixture = TestBed.createComponent(RegionalRaidSelector);
  fixture.componentRef.setInput('raids', raids);
  fixture.componentRef.setInput('intro', intro);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement as HTMLElement };
}

const locationTexts = (root: HTMLElement) => [...root.querySelectorAll('.locations li')].map(li => li.textContent);

function expectRaidTitle(root: HTMLElement, name: string, stars: number) {
  const title = root.querySelector('.raid-card h4')!;
  expect(title.textContent?.trim()).toBe(name);
  const rating = title.querySelector('[role="img"]');
  expect(rating?.getAttribute('aria-label')).toBe(`${stars} estrellas`);
  expect(rating?.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(stars);
}

describe('Selector regional de raids', () => {
  it('renderiza los jefes de Navidad 2026 y restaura el foco al elegir y volver', async () => {
    const intro = 'Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.';
    const { fixture, root } = await setup(NAVIDAD_RAIDS, intro);
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('.bosses button')];
    expect(buttons.map(b => b.dataset['boss'])).toEqual(['Glaceon', 'Raichu', 'Stantler']);
    expect(root.querySelector('p > strong')?.textContent).toBe(intro);
    for (const button of buttons) {
      expect(button.textContent).toContain('Ver ubicaciones');
      expect(button.querySelector('img')?.getAttribute('src')).toBe(pokemonSprite(button.dataset['boss']!));
    }
    const image = buttons[0].querySelector('img')!;
    image.dispatchEvent(new Event('error'));
    expect(image.hidden).toBe(true);
    expect(image.nextElementSibling?.getAttribute('aria-hidden')).toBe('true');
    expect(buttons[0].textContent).toContain('Glaceon');
    expect(root.querySelector('.details')).toBeNull();
    buttons[0].focus();
    expect(document.activeElement).toBe(buttons[0]);
    buttons[0].click();
    await fixture.whenStable();
    expect(root.querySelector('.bosses')).toBeNull();
    const rail = root.querySelectorAll<HTMLButtonElement>('.boss-rail button');
    expect(root.querySelector('.boss-rail')?.nextElementSibling?.classList.contains('details')).toBe(true);
    expect(rail[0].getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(rail[0]);
    expectRaidTitle(root, 'Glaceon', 3);
    expect([...root.querySelector('.raid-card')!.children].map(el => el.tagName)).toEqual(['H4', 'H5', 'UL', 'H5', 'UL', 'P']);
    expect(locationTexts(root)).toEqual(['Kanto: Isla 6 — Surf.', 'Johto: Ruta 45.', 'Hoenn: Ruta 116 — Corte.', 'Sinnoh: Ruta 210 — Treparrocas.', 'Teselia: Ruta 1 — Surf.']);
    expect([...root.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Desde el inicio: se activa Señuelo automáticamente. Los ataques de un solo objetivo dirigidos a Glaceon se desvían a sus aliados.',
      'Al 80 % de PS: Glaceon activa la nieve y recupera PS cada turno gracias a Gélido. En esta raid, ningún otro clima puede sustituir la nieve: Sequía no la elimina.',
      'Al 65 % de PS: Glaceon usa Reflejo.',
      'Al 50 % de PS: Glaceon usa Paz Mental.',
    ]);
    const advice = root.querySelector('.advice')?.textContent;
    expect(advice).toContain('Onda Ígnea y Estallido');
    expect(advice).toContain('uno o dos Pokémon con Anticura');
    expect(advice).toContain('Niebla para borrar las subidas de Paz Mental; Murkrow con Bromista');
    expect(advice).toContain('5 con ataques de Fuego de área + 1 con Niebla');
    expect(advice).toContain('4 con ataques de Fuego de área + 1 con Niebla + 1 con Anticura');
    expect(advice).not.toMatch(/Demolición|Sequía/);
    rail[1].focus();
    rail[1].click();
    await fixture.whenStable();
    expectRaidTitle(root, 'Raichu', 3);
    expect(locationTexts(root)).toEqual(['Kanto: Ruta 10.', 'Johto: Ruta 32.', 'Hoenn: Bosque Petalia.', 'Sinnoh: Forja Fuego — Surf.', 'Teselia: Ruta 2 — Corte.']);
    expect([...root.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio (100 % de PS): dos Clefairy inmunes al daño reducen el daño que recibe Raichu con Compiescolta.',
      'Entre el 75 % y el 85 % de PS: Raichu usa Levitón y se vuelve inmune a los ataques de Tierra.',
      'Alrededor del 60 % de PS: Raichu usa Reflejo.',
      'Alrededor del 30 % de PS: Raichu usa Maquinación.',
    ]);
    const raichuAdvice = root.querySelector('.advice')?.textContent;
    expect(raichuAdvice).toContain('Tierra + Gravedad: lleva de 4 a 5 atacantes físicos de tipo Tierra con Terremoto por jugador');
    expect(raichuAdvice).toContain('en cuanto Raichu active Levitón, normalmente en el turno 2');
    expect(raichuAdvice).toContain('Sol + Fuego: activa el sol y reparte dos Murkrow entre jugadores');
    expect(raichuAdvice).toContain('pasa a especiales cuando Raichu use Reflejo');
    expect(raichuAdvice).not.toMatch(/Demolición|Despejar/);
    expect(rail[0].getAttribute('aria-pressed')).toBe('false');
    expect(rail[1].getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(rail[1]);
    expect(root.querySelector('.boss-rail button')).toBe(rail[0]);
    root.querySelector<HTMLButtonElement>('button[aria-label="Volver a la cuadrícula"]')!.click();
    await fixture.whenStable();
    expect(root.querySelector('.details')).toBeNull();
    expect(document.activeElement?.getAttribute('data-boss')).toBe('Raichu');
    (document.activeElement as HTMLButtonElement).click();
    await fixture.whenStable();
    expectRaidTitle(root, 'Raichu', 3);
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Raichu');
  });

  it.each([undefined, []])('admite un encabezado externo y datos sin sprite, MO o mecánicas (%p)', async mechanics => {
    const { fixture, root } = await setup([{
      name: 'Jefe de prueba', stars: 4, advice: 'coordina con el grupo.', mechanics,
      locations: [{ region: 'Región de prueba', place: 'Ruta de prueba' }],
    }]);
    expect(root.querySelector('.selector > p')).toBeNull();
    const button = root.querySelector('button')!;
    expect(button.textContent).toContain('Jefe de prueba');
    expect(button.querySelector('img')).toBeNull();
    expect(button.querySelector('svg')).toBeTruthy();
    button.click();
    await fixture.whenStable();
    expectRaidTitle(root, 'Jefe de prueba', 4);
    expect(locationTexts(root)).toEqual(['Región de prueba: Ruta de prueba.']);
    expect(root.querySelector('.mechanics')).toBeNull();
    expect([...root.querySelectorAll('h5')].map(h => h.textContent)).toEqual(['Ubicaciones']);
    expect(root.querySelector('.advice')?.textContent).toBe('Consejo de combate: coordina con el grupo.');
  });
});
