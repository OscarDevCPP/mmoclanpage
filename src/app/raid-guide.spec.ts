import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATEGORIES } from './guide-catalog';
import { RAID_IDS, RAID_INTRO, raidCatalogEntry } from './raid-catalog';
import { RaidGuide } from './raid-guide';
import { RAID_ROUTES } from './raid-routes';
import { RAID_DETAILS } from './raid-details';
import { PVP_GLOSSARY } from './pvp-glossary';
import { RAID_LINEUPS } from './raid-lineups';
import { RAID_SETS } from './raid-sets';

function selectTurn(page: Element, number: number) {
  const picker = page.querySelector<HTMLSelectElement>('app-raid-turns select')!;
  picker.selectedIndex = number - 1;
  picker.dispatchEvent(new Event('change'));
}

async function openHarness() {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  return RouterTestingHarness.create();
}

describe('Datos de raids legendarias', () => {
  it.each(RAID_IDS)('%s conserva cuatro puestos y un set por integrante', (id) => {
    const lineup = RAID_LINEUPS[id];
    expect(lineup.parties).toHaveLength(4);
    expect(lineup.turns.length).toBeGreaterThan(0);
    for (const turn of lineup.turns) expect(turn).toHaveLength(4);
    const keys = lineup.parties.flatMap((party, index) => party.map(pokemon => `${index + 1}:${pokemon.name}`));
    expect(new Set(keys).size).toBe(keys.length);
    expect(Object.keys(RAID_SETS[id]).sort()).toEqual([...keys].sort());
    for (const key of keys) expect(RAID_SETS[id][key]!.iv || RAID_SETS[id][key]!.note).toBeTruthy();
  });
});

describe('Raids legendarias permanentes', () => {
  it('define las raids permanentes, introduce el EO y los Links, y enlaza solo las seis incursiones', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(RAID_INTRO.path, RaidGuide);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('h1')?.textContent).toBe(RAID_INTRO.title);
    expect(page.querySelector('#incursiones h2')?.textContent).toBe('Qué es una raid legendaria');
    const introduction = [...page.querySelectorAll('#incursiones > p')].map(p => p.textContent);
    expect(introduction[0]).toContain('combate cooperativo de cuatro jugadores contra un Pokémon legendario');
    expect(introduction[1]).toContain('oportunidad de capturarlo');
    expect(introduction[2]).toContain('sin esperar a un evento');
    expect(page.querySelector('#requisitos')?.textContent).toContain('al menos cuatro Pokémon con su propio EO');
    expect(page.querySelector('#formar-un-link')?.textContent).toContain('Black Talon [URSS]');
    expect(page.querySelector('#preparacion [data-tone="trick"]')?.textContent).toContain('Busquen el turno en que cambió el plan');
    expect([...page.querySelectorAll('#incursiones a')].map(a => a.getAttribute('href'))).toEqual(RAID_IDS.map(id => raidCatalogEntry(id).path));
  });

  it('explica la jerga en contexto, reutiliza el diccionario y permite cerrar la ayuda con Escape', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(RAID_INTRO.path, RaidGuide);
    let page = harness.routeNativeElement!;
    expect([...page.querySelectorAll('.glossary-trigger')].map(button => button.getAttribute('data-term')))
      .toEqual(['raid', 'boss', 'adds', 'eo', 'strat', 'puesto', 'link', 'set', 'support']);
    const support = page.querySelector<HTMLButtonElement>('[data-term="support"]')!;
    expect(support.getAttribute('aria-expanded')).toBe('false');
    support.focus();
    support.click();
    harness.detectChanges();
    expect(page.ownerDocument.getElementById(support.getAttribute('aria-controls')!)?.textContent).toBe(PVP_GLOSSARY['support']);
    page.ownerDocument.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    harness.detectChanges();
    expect(support.getAttribute('aria-expanded')).toBe('false');
    expect(page.ownerDocument.activeElement).toBe(support);
    expect(page.querySelector('#formar-un-link')?.textContent).toContain('+3 HEATRAN - STRAT DIG 4.0 - SOY P1');

    await harness.navigateByUrl(raidCatalogEntry('cobalion').path, RaidGuide);
    page = harness.routeNativeElement!;
    expect(page.querySelector('#mecanicas [data-term="boost"]')?.textContent).toBe('boosts');
    expect(page.querySelector('#equipos [data-term="iv"]')?.textContent).toBe('IV');
    expect(page.querySelector('.seat')?.textContent).toContain('P1');
  });

  it.each(RAID_IDS)('registra y renderiza la guía %s con equipos, turnos y anclas', async (id) => {
    const harness = await openHarness();
    const pve = GUIDE_CATEGORIES.find(group => group.id === 'pve')!;
    const meta = raidCatalogEntry(id);
    expect(pve.guides.some(guide => guide.path === meta.path)).toBe(true);
    await harness.navigateByUrl(`${meta.path}#turnos`, RaidGuide);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('h1')?.textContent).toBe(meta.title);
    expect(page.querySelector('.guide > section')?.id).toBe('plan');
    const opening = [...page.querySelectorAll('#plan > p')];
    expect(opening).toHaveLength(3);
    expect(opening[0]?.querySelector('strong')?.textContent).toBe(RAID_DETAILS[id].strategy);
    expect(page.querySelector('#plan a')).toBeNull();
    for (const item of meta.contents) {
      expect(page.querySelector(`.contents a[href="${meta.path}#${item.id}"]`)).toBeTruthy();
      expect(page.querySelector(`section[id="${item.id}"]`)).toBeTruthy();
    }
    const location = page.querySelector('#ubicacion')!;
    const routeImages = [...location.querySelectorAll('figure img')];
    expect(routeImages).toHaveLength(RAID_ROUTES[id].figures.length);
    expect(routeImages.length).toBeGreaterThan(0);
    expect(routeImages.every(img => img.hasAttribute('alt') && /^compendio\/raids\/rutas\/.+\.webp$/.test(img.getAttribute('src') ?? ''))).toBe(true);
    expect(location.querySelector('ol li')).toBeTruthy();
    expect(location.querySelector('a[href*="youtube.com/watch"]')?.getAttribute('href')).toContain('&t=');
    expect(page.querySelector(`a[href="${RAID_INTRO.path}#requisitos"]`)).toBeTruthy();
    expect(page.querySelectorAll('#equipos > details')).toHaveLength(4);
    for (const details of page.querySelectorAll('#equipos > details')) expect(details.querySelectorAll('app-pokemon-build')).toHaveLength(6);
    expect(page.querySelectorAll('app-raid-turns option')).toHaveLength(RAID_LINEUPS[id].turns.length);
    expect(page.querySelectorAll('app-raid-turns .actions > li')).toHaveLength(4);
    expect(page.querySelector('app-raid-turns details')).toBeNull();
    expect(page.querySelectorAll('app-raid-turns .actor-sprite')).toHaveLength(4);
    expect(page.querySelector('app-raid-turns [role=status]')?.textContent)
      .toBe(`Turno 1 de ${RAID_LINEUPS[id].turns.length}`);
    expect(page.querySelectorAll('app-pokemon-build .build-disclosure[open]')).toHaveLength(0);
    expect(page.querySelector('footer a[href^="https://www.youtube.com/"]')).toBeTruthy();
    expect(page.querySelector('#turnos > .guide-note')).toBeNull();
    expect(page.querySelector('footer h2')?.textContent).toBe('Fuentes');
    expect(page.querySelector('#otras-estrategias a[href^="https://"]')).toBeTruthy();
    expect(page.querySelector('#otras-estrategias')?.textContent).toContain('Elijan con su Link');
    expect(page.querySelector('#otras-estrategias [data-tone="warning"]')?.textContent).toContain('No mezclen equipos y turnos');
    expect(page.textContent).not.toMatch(/fotograma a fotograma|probadas por nosotros|contraste documental|variante no equiparada/i);
    expect(page.textContent).not.toMatch(/(?:Gafas|Pañuelo|Cinta) Elección|Banda Aguante/);
  });

  it('usa Combo Latino V2 en Cresselia sin mezclar equipos ni turnos con la estrategia anterior', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(raidCatalogEntry('cresselia').path, RaidGuide);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('#plan')?.textContent).toContain('Combo Latino V2');
    expect(page.querySelector('#equipos > .guide-note[data-tone="warning"]')?.textContent).toContain('512 EV');
    expect(page.querySelector('#equipos')?.textContent).not.toContain('Hippowdon');
    expect([...page.querySelectorAll('.actions li strong')].map(node => node.textContent)).toEqual(Array(4).fill('Golpe Bajo'));
    expect([...page.querySelectorAll('#equipos > details a')].map(a => a.getAttribute('href')))
      .toEqual(Array(4).fill('https://adefz5ds.github.io/PokeMMO-Guides-Hub/guides/raid-cresselia.html'));
    expect(page.querySelector('#otras-estrategias a')?.textContent).toContain('The Three Musketeers v2.1');
    expect(['1:Scyther', '3:Krookodile'].map(key => RAID_SETS.cresselia[key]?.item)).toEqual(Array(2).fill('Póliza de Tipo'));
    expect([1, 2, 3, 4].map(seat => RAID_SETS.cresselia[`${seat}:Blissey`]?.item)).toEqual(Array(4).fill('Manto Encubierto'));
    expect(page.querySelectorAll('#equipos summary .item-sprite[src$="/weakness-policy.png"]')).toHaveLength(2);
    expect(page.querySelectorAll('#equipos summary .item-sprite[src$="/covert-cloak.png"]')).toHaveLength(4);
    expect(RAID_SETS.cresselia['4:Gengar']?.ev?.Velocidad).toBeUndefined();
    expect(RAID_SETS.cresselia['4:Gengar']?.note).toContain('por encima del máximo de 510');
    selectTurn(page, 4);
    harness.detectChanges();
    expect([...page.querySelectorAll('.actions .target')].map(node => node.textContent))
      .toEqual(['Objetivo: Cresselia', 'Objetivo: Lilligant']);
    selectTurn(page, 6);
    harness.detectChanges();
    const p3 = page.querySelector('.actions [data-seat="3"]')!;
    expect(p3.querySelector('.pokemon')?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Krookodile o Blissey');
    expect([...p3.querySelectorAll('.actor-sprite')].map(img => img.getAttribute('src')?.split('/').at(-1)))
      .toEqual(['553.png', '242.png']);
    expect(page.querySelector('.turn-note')?.textContent).toContain('cayó por un crítico');
  });

  it('renderiza requisitos por puesto y distingue valores desconocidos, rangos y ceros', async () => {
    const harness = await openHarness();
    const page = () => harness.routeNativeElement!;
    const card = (seat: number, name: string) => [...page().querySelectorAll(`#equipos > details:nth-of-type(${seat}) app-pokemon-build`)]
      .find(element => element.querySelector('.build-name')?.textContent === name)!;
    const ivs = (seat: number, name: string) => [...card(seat, name).querySelectorAll('tbody tr td:first-of-type')].map(cell => cell.textContent?.trim());
    await harness.navigateByUrl(raidCatalogEntry('meloetta').path, RaidGuide);
    expect(ivs(1, 'Suicune')).toEqual(['31', '-', '-', '-', '20', '31']);
    expect(card(2, 'Mr. Mime').textContent).toContain('Pañuelo Elegido');
    expect(card(2, 'Mr. Mime').textContent).toContain('Neutra');
    expect(ivs(1, 'Crawdaunt').at(-1)).toBe('0');
    expect(ivs(1, 'Slowbro')[4]).toBe('≥ 20 y ≤ 25');

    await harness.navigateByUrl(raidCatalogEntry('cobalion').path, RaidGuide);
    expect(ivs(1, 'Empoleon').slice(0, 3)).toEqual(['≥ 1', '-', '≥ 1']);
    expect(ivs(2, 'Empoleon').slice(0, 3)).toEqual(['≥ 1', '-', '≥ 1']);

    await harness.navigateByUrl(raidCatalogEntry('terrakion').path, RaidGuide);
    expect(ivs(2, 'Claydol').at(-1)).toBe('0 rec.');
    expect(ivs(1, 'Poliwrath')).toEqual(Array(6).fill('-'));
    expect(card(1, 'Poliwrath').querySelector('td')?.getAttribute('aria-label')).toBe('Sin información');
    expect(card(1, 'Poliwrath').querySelector('.build-note')?.textContent).toContain('189+ Vel.');
  });

  it('mantiene los equipos, objetos y nueve turnos de iPhobos separados de Dig 4.0', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(raidCatalogEntry('heatran').path, RaidGuide);
    const page = harness.routeNativeElement!;
    expect(page.querySelector('#plan')?.textContent).toContain('iPhobos');
    expect(page.querySelector('#otras-estrategias a')?.textContent).toContain('Dig 4.0');
    expect([...page.querySelectorAll('#equipos > details a')].map(a => a.getAttribute('href')))
      .toEqual(Array(4).fill('https://es.scribd.com/document/990522841/GUIA-DE-HEATRAN'));
    expect([...page.querySelectorAll('.actions .pokemon')].map(p => p.textContent?.trim()))
      .toEqual(['Weavile', 'Nidoking', 'Nidoking', 'Nidoking']);
    const sprite = page.querySelector<HTMLImageElement>('.actions [data-seat="1"] .actor-sprite')!;
    expect(sprite.getAttribute('src')).toMatch(/461\.png$/);
    expect(sprite.alt).toBe('');
    expect(sprite.classList.contains('pokemon-api-sprite')).toBe(true);
    sprite.dispatchEvent(new Event('load'));
    harness.detectChanges();
    expect(sprite.classList.contains('pokemon-sprite-loaded')).toBe(true);
    sprite.dispatchEvent(new Event('error'));
    expect(sprite.hidden).toBe(true);
    expect(sprite.parentElement?.textContent?.trim()).toBe('Weavile');
    expect(RAID_SETS.heatran['1:Rotom']?.item).toBe('Tabla Linfa');
    expect(RAID_SETS.heatran['1:Weavile']?.item).toBe('Sin objeto');
    expect(RAID_SETS.heatran['3:Politoed']?.item).toBe('Agua Mística');
    expect(RAID_SETS.heatran['4:Pelipper']?.item).toBe('Pañuelo Elegido');
    const expected = [
      ['Kingdra', 'Hidrobomba'], ['Kingdra', 'Hidrobomba'], ['Kingdra', 'Salmuera'],
      ['Whimsicott', 'Llanto Falso'], ['Politoed', 'Meteorobola'],
    ];
    for (const [i, action] of expected.entries()) {
      selectTurn(page, i + 4);
      harness.detectChanges();
      const row = page.querySelector('.actions [data-seat="2"]')!;
      expect([row.querySelector('.pokemon')?.textContent?.trim(), row.querySelector('strong')?.textContent]).toEqual(action);
    }
    selectTurn(page, 9);
    harness.detectChanges();
    expect([...page.querySelectorAll('.actions li strong')].map(move => move.textContent))
      .toEqual(['Salmuera', '-', 'Salmuera', 'Salmuera']);
    expect(page.querySelector('.actions [data-seat="2"] .actor-sprite')).toBeNull();
    expect(page.querySelector('.turn-note')?.textContent).toContain('P2 ya no tiene Pokémon');
  });

  it('navega turno a turno y conserva el filtro sin ocultar los avisos', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(raidCatalogEntry('terrakion').path, RaidGuide);
    const panel = harness.routeNativeElement!.querySelector('app-raid-turns')!;
    const previous = panel.querySelector<HTMLButtonElement>('[aria-label="Turno anterior"]')!;
    const next = panel.querySelector<HTMLButtonElement>('[aria-label="Turno siguiente"]')!;
    const rows = () => [...panel.querySelectorAll('.actions li')].map(row => row.getAttribute('data-seat'));
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    previous.click();
    harness.detectChanges();
    expect(panel.querySelector('select')?.selectedIndex).toBe(0);
    selectTurn(panel.closest('section')!, 3);
    panel.querySelector<HTMLButtonElement>('button[data-seat="4"]')!.click();
    harness.detectChanges();
    expect(rows()).toEqual(['4']);
    next.click();
    harness.detectChanges();
    expect(panel.querySelector('select')?.selectedIndex).toBe(3);
    expect(rows()).toEqual(['4']);
    expect(panel.querySelector('.actions')?.textContent).toContain('Objetivo: Stoutland');
    expect(panel.querySelector('.turn-note')?.textContent).toContain('Poliwrath debe actuar primero');
    panel.querySelector<HTMLButtonElement>('button[data-seat="0"]')!.click();
    harness.detectChanges();
    expect(rows()).toEqual(['1', '2', '3', '4']);
    selectTurn(panel.closest('section')!, 14);
    harness.detectChanges();
    expect(next.getAttribute('aria-disabled')).toBe('true');
    next.click();
    harness.detectChanges();
    expect(panel.querySelector('select')?.selectedIndex).toBe(13);
  });

  it('distingue objetivos aliados y movimientos automáticos', async () => {
    const harness = await openHarness();
    await harness.navigateByUrl(raidCatalogEntry('terrakion').path, RaidGuide);
    selectTurn(harness.routeNativeElement!, 4);
    harness.detectChanges();
    const turn4 = harness.routeNativeElement?.querySelector('.turn-panel');
    expect(turn4?.textContent).toContain('Cambia Fuerza');
    expect(turn4?.textContent).toContain('Objetivo: Stoutland');
    expect(turn4?.textContent).toContain('Objetivo: Poliwrath de P1');
    await harness.navigateByUrl(raidCatalogEntry('virizion').path, RaidGuide);
    selectTurn(harness.routeNativeElement!, 12);
    harness.detectChanges();
    const turn12 = harness.routeNativeElement?.querySelector('.turn-panel');
    expect(turn12?.textContent).toContain('Excavar (impacto automático)');
  });
});
