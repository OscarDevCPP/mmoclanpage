import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { GUIDE_CATALOG } from './guide-catalog';
import { NavidadGuide } from './navidad-guide';
import { NAVIDAD_SECTIONS } from './navidad-guide-data';

describe('Consejos de preparación de Navidad', () => {
  it('explica los circuitos, el acceso y las fichas como recomendaciones, no requisitos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.navidad.path, NavidadGuide);
    const page = harness.routeNativeElement!;
    expect(GUIDE_CATALOG.navidad.title).toBe('Evento de Navidad 2026');
    expect(GUIDE_CATALOG.navidad.path).toBe('/compendio/pve/navidad-2026');
    expect(page.querySelector('h1')?.textContent).toContain('Evento de Navidad 2026');
    const play = page.querySelector('#como-jugar')!;
    expect(play.textContent).toContain('Global tanto en español como en inglés');
    expect(play.textContent).toContain('Terminar Kanto');
    const headings = [...play.querySelectorAll('h3')];
    expect(headings.map(h => h.textContent?.trim())).toEqual(['Regalos perdidos', 'Swarms o enjambres', 'Búsqueda de Starmie', 'Xmas Randoms: antecedente de PvP']);
    const lists = [...play.querySelectorAll('ul')];
    expect(lists).toHaveLength(4);
    for (const list of lists) {
      const items = list.querySelectorAll('li');
      expect(items).toHaveLength(3);
      for (const [index, label] of ['En qué consiste', 'Qué necesitas', 'Qué puedes conseguir'].entries()) {
        expect(items[index].textContent).toContain(label);
      }
    }
    expect(lists[0].textContent).toContain('entregaban a Santa');
    expect(lists[1].textContent).toContain('capturar sus Pokémon y entregárselos');
    expect(lists[2].textContent).toContain('100 regalos');
    expect(lists[2].textContent).toContain('como seguidor');
    expect(lists[3].textContent).toContain('Xmas Mystery Boxes');
    expect(play.querySelector('#primer-paso[data-tone="recommendation"]')).toBeTruthy();
    expect(play.querySelector('#bonus[data-tone="info"]')).toBeTruthy();
    for (const id of ['swarm', 'link', 'eo', 'lost-present']) {
      expect(page.querySelectorAll(`button[data-term="${id}"]`)).toHaveLength(1);
    }
    expect(GUIDE_CATALOG.navidad.contents).toHaveLength(3);
    const raidBlocks = NAVIDAD_SECTIONS.find(section => section.id === 'raids')!.blocks;
    const entryIndex = raidBlocks.findIndex(block => block.id === 'reglas-entrada');
    expect(raidBlocks[entryIndex]).toMatchObject({ kind: 'heading', level: 3 });
    expect(raidBlocks[entryIndex + 1]).toMatchObject({ kind: 'list', ordered: false, items: [{}, {}, {}] });
    expect(entryIndex).toBeGreaterThan(raidBlocks.findIndex(block => block.id === 'link'));
    expect(entryIndex).toBeLessThan(raidBlocks.findIndex(block => block.id === 'eo'));
    const entryHeading = [...page.querySelectorAll('#raids h3')].find(h => h.textContent?.includes('Reglas de entrada'))!;
    const entryList = entryHeading.nextElementSibling!;
    expect(entryList.tagName).toBe('UL');
    expect(entryList.querySelectorAll('li')).toHaveLength(3);
    expect(entryList.textContent).toContain('cada jugador');
    expect(entryList.textContent).toContain('Vaporeon y Jolteon');
    expect(entryList.textContent).toContain('dos Vidasferas');
    expect(entryList.textContent).toContain('comprado o prestado');
    expect(entryList.textContent).not.toMatch(/\b95\b|Jirachi/);
    expect(entryHeading.closest('details')).toBeNull();
    expect(page.querySelector('#como-jugar')?.textContent).toContain('Elfbots');
    expect(page.querySelector('#como-jugar')?.textContent).toContain('atender un swarm mientras esperas');
    expect(page.querySelector('#como-jugar')?.textContent).toContain('cinco regiones');
    expect(page.querySelector('#como-jugar')?.textContent).not.toContain('No está demostrado que completar las cinco Ligas');
    expect(page.querySelector('#raids')?.textContent).toContain('Si quieres preparar alguno antes del evento');
    expect(page.querySelector('#raids')?.textContent).toContain('No hace falta criarlos todos');
    expect(page.querySelector('#raids')?.textContent).toContain('no un requisito de entrada');
    const lostPresent = page.querySelector<HTMLButtonElement>('button[data-term="lost-present"]')!;
    expect(lostPresent.getAttribute('aria-expanded')).toBe('false');
    lostPresent.click();
    harness.detectChanges();
    expect(lostPresent.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('#definition-lost-present')?.textContent).toContain('Regalo perdido que encuentras por el mapa y entregas a Santa');
    lostPresent.click();
    harness.detectChanges();
    expect(lostPresent.getAttribute('aria-expanded')).toBe('false');
    const cards = [...page.querySelectorAll<HTMLDetailsElement>('#raids .build-disclosure')].slice(0, 10);
    expect(cards).toHaveLength(10);
    const group = page.querySelector<HTMLDetailsElement>('#raids .route-disclosure')!;
    expect(group.open).toBe(false);
    expect(group.querySelector('summary')?.textContent).toContain('Atacantes');
    expect(group.querySelector('.pillar-cards-list')).toBeTruthy();
    expect(group.querySelector('.build-grid')).toBeNull();
    const supports = [...page.querySelectorAll<HTMLDetailsElement>('#raids .route-disclosure')][1];
    expect(supports.open).toBe(false);
    expect(supports.querySelectorAll('.build-disclosure')).toHaveLength(5);
    expect(page.querySelector('#recomendacion-eo[data-tone="recommendation"]')?.textContent).toContain('podrías dejar de cumplir');
    group.open = true;
    expect(supports.open).toBe(false);
    supports.open = true;
    expect(group.open).toBe(true);
    for (const name of ['Whimsicott', 'Sableye', 'Murkrow']) expect(supports.textContent).toContain(name);
    expect(supports.textContent).toContain('Trapicheo');
    expect(supports.textContent).toContain('habilidad oculta');
    expect(supports.textContent).toContain('no son obligatorios');
    for (const [card, name, nature, damage] of [[cards[0], 'Volcarona', 'Modesta', 'Ataque Especial'], [cards[1], 'Chandelure', 'Modesta', 'Ataque Especial'], [cards[2], 'Lucario', 'Firme', 'Ataque']] as const) {
      expect(card.querySelector('summary')?.textContent).toContain(name);
      expect(card.querySelector('summary')?.textContent).toContain(nature);
      expect(card.querySelector('summary')?.textContent).toContain('2×31');
      card.open = true;
      expect(card.textContent).toContain('31 rec.');
      expect(card.querySelector(`[aria-label="${damage}"]`)).toBeTruthy();
      expect(card.textContent).toContain('recomendado');
    }
    for (const [index, name] of [[3, 'Blaziken'], [5, 'Gallade'], [9, 'Medicham']] as const) {
      const card = cards[index];
      expect(card.querySelector('summary')?.textContent).toContain(name);
      expect(card.querySelector('summary')?.textContent).toContain('2×31');
      card.open = true;
      const ivs = NAVIDAD_SECTIONS.flatMap(section => section.blocks).find(block => block.id === 'crianza');
      expect(ivs?.kind).toBe('disclosure');
      if (ivs?.kind !== 'disclosure') throw new Error('Fichas no encontradas');
      const builds = ivs.blocks.find(block => block.kind === 'builds');
      if (builds?.kind !== 'builds') throw new Error('Fichas no encontradas');
      const build = builds.builds.find(entry => entry.name === name)!;
      expect(build.iv.Ataque).toEqual({ kind: 'exact', value: 31, recommended: true });
      expect(build.iv.Velocidad).toEqual({ kind: 'exact', value: 31, recommended: true });
      expect(build.iv['Ataque Especial']).toEqual({ kind: 'unknown' });
    }
    const disclosure = NAVIDAD_SECTIONS.flatMap(section => section.blocks).find(block => block.id === 'crianza');
    if (disclosure?.kind !== 'disclosure') throw new Error('Fichas no encontradas');
    const builds = disclosure.blocks.find(block => block.kind === 'builds');
    if (builds?.kind !== 'builds') throw new Error('Fichas no encontradas');
    expect(builds.builds).toHaveLength(16);
    for (const build of builds.builds.slice(0, 10)) {
      const damage = ['Volcarona', 'Chandelure', 'Vanilluxe'].includes(build.name) ? 'Ataque Especial' : 'Ataque';
      for (const stat of Object.keys(build.ev) as (keyof typeof build.ev)[]) {
        const recommended = stat === damage || stat === 'Velocidad';
        expect(build.ev[stat]).toEqual(recommended ? { kind: 'exact', value: 252, recommended: true } : { kind: 'unknown' });
        if (recommended) expect(build.iv[stat]).toEqual({ kind: 'exact', value: 31, recommended: true });
      }
    }
    for (const [name, damage, ability, moves] of [
      ['Typhlosion', 'Ataque Especial', 'Mar Llamas', ['Estallido', 'Lanzallamas', 'Onda Certera']],
      ['Charizard', 'Ataque Especial', 'Mar Llamas', ['Lanzallamas', 'Anillo Ígneo', 'Onda Certera']],
      ['Tyranitar', 'Ataque', 'Chorro Arena', ['Buena Baza', 'Triturar', 'Roca Afilada']],
      ['Garchomp', 'Ataque', 'Velo Arena', ['Terremoto', 'Triturar']],
      ['Rampardos', 'Ataque', 'Rompemoldes', ['Terremoto', 'Testarazo']],
      ['Archeops', 'Ataque', 'Flaqueza', ['Testarazo']],
    ] as const) {
      const entry = builds.builds.find(b => b.name === name)!;
      expect(entry.iv[damage]).toMatchObject({ kind: 'exact', value: 31 });
      expect(entry.iv.Velocidad).toMatchObject({ kind: 'exact', value: 31 });
      expect(entry.ev[damage]).toMatchObject({ kind: 'exact', value: 252 });
      expect(entry.ev.Velocidad).toMatchObject({ kind: 'exact', value: 252 });
      expect(entry.nature).toMatchObject({ value: damage === 'Ataque' ? 'Firme' : 'Modesta' });
      expect(entry.ability).toMatchObject({ value: ability });
      expect(entry.moves.map(m => m.kind === 'exact' ? m.value : '')).toEqual(moves);
    }
    const supportBlock = NAVIDAD_SECTIONS.flatMap(s => s.blocks).find(b => b.id === 'apoyos');
    if (supportBlock?.kind !== 'disclosure') throw new Error('Apoyos no encontrados');
    const supportBuilds = supportBlock.blocks.find(b => b.kind === 'builds');
    if (supportBuilds?.kind !== 'builds') throw new Error('Fichas no encontradas');
    const bronzong = supportBuilds.builds.find(b => b.name === 'Bronzong')!;
    expect(bronzong.iv.Velocidad).toEqual({ kind: 'unknown' });
    for (const stat of ['PS', 'Defensa', 'Defensa Especial'] as const) expect(bronzong.iv[stat]).toMatchObject({ value: 31 });
    expect(bronzong.ev.PS).toMatchObject({ value: 252 });
    expect(bronzong.ev.Defensa).toMatchObject({ value: 126 });
    expect(bronzong.ev['Defensa Especial']).toMatchObject({ value: 126 });
    const smeargle = supportBuilds.builds.find(b => b.name === 'Smeargle')!;
    expect(smeargle.nature).toEqual({ kind: 'allowed', values: ['Miedosa', 'Alegre', 'Activa', 'Ingenua'] });
    expect(smeargle.item).toMatchObject({ value: 'Pañuelo Elegido' });
    expect(smeargle.moves).toEqual([
      { kind: 'exact', value: 'Anticura', optional: true },
      { kind: 'exact', value: 'Dulce Aroma', optional: true },
    ]);
    const expectedMoves: Record<string, string[]> = {
      Volcarona: ['Lanzallamas (Fuego)', 'Zumbido (Bicho)'],
      Chandelure: ['Lanzallamas (Fuego)', 'Bola Sombra (Fantasma)', 'Infortunio (Fantasma)'],
      Lucario: ['A Bocajarro (Lucha)'],
      Blaziken: ['Envite Ígneo (Fuego)', 'A Bocajarro (Lucha)'],
      Darmanitan: ['Envite Ígneo (Fuego)', 'Fuerza Bruta (Lucha)'],
      Gallade: ['Psicocorte (Psíquico)', 'A Bocajarro (Lucha)'],
      Vanilluxe: ['Rayo Hielo (Hielo)', 'Ventisca (Hielo)'],
      Cloyster: ['Concha Filo (Agua)', 'Carámbano (Hielo)'],
      Krookodile: ['Triturar (Siniestro)', 'Buena Baza (Siniestro)', 'Terremoto (Tierra)'],
      Medicham: ['Psicocorte (Psíquico)', 'Patada Salto Alta (Lucha)'],
    };
    const abilities: Record<string, string> = { Volcarona: 'Cuerpo Llama', Chandelure: 'Absorbe Fuego', Lucario: 'Foco Interno', Blaziken: 'Mar Llamas', Darmanitan: 'Potencia Bruta', Gallade: 'Cortante', Vanilluxe: 'Nevada', Cloyster: 'Encadenado', Krookodile: 'Intimidación', Medicham: 'Energía Pura' };
    for (const build of builds.builds.slice(0, 10)) expect(build.ability).toEqual({ kind: 'exact', value: abilities[build.name], recommended: true });
    expect(cards[2].textContent).not.toContain('Puño Meteoro');
    expect(cards[9].textContent).not.toContain('Cabezazo Zen');
    expect(builds.builds.find(build => build.name === 'Vanilluxe')?.nature).toMatchObject({ value: 'Miedosa' });
    for (const [name, moves] of Object.entries(expectedMoves)) {
      const card = cards.find(entry => entry.querySelector('summary')?.textContent?.includes(name))!;
      expect(card).toBeTruthy();
      card.open = true;
      for (const move of moves) expect(card.textContent).toContain(move);
      expect(builds.builds.find(entry => entry.name === name)?.moves).toEqual(
        moves.map(value => ({ kind: 'exact', value, optional: true })),
      );
    }
    expect(cards.find(card => card.textContent?.includes('Cloyster'))?.textContent).toContain('Encadenado');
    expect(cards.find(card => card.textContent?.includes('Krookodile'))?.textContent).toContain('comprueba a quién afecta');
    expect(cards.find(card => card.textContent?.includes('Medicham'))?.textContent).toContain('recibe daño');
    expect(supports.textContent).toContain('Viento Afín');
    expect(supports.textContent).toContain('Pantalla Luz');
    expect(supports.textContent).toContain('Truco');
    expect(supports.textContent).toContain('Niebla');
    for (const index of [0, 2]) {
      expect(cards[index].querySelector('summary')?.textContent).toContain('252 rec.');
      expect(cards[index].textContent).toContain('252 rec.');
    }
    const disclosures = [...page.querySelectorAll<HTMLDetailsElement>('#raids .route-disclosure')];
    const items = disclosures.find(d => d.querySelector('summary')?.textContent?.includes('Objetos para aumentar el daño'))!;
    expect(items.open).toBe(false);
    expect(disclosures.indexOf(items)).toBe(2);
    items.open = true;
    const grid = items.querySelector('ul.guide-list-grid')!;
    expect(grid.querySelectorAll('li')).toHaveLength(19);
    expect(items.querySelectorAll('p')).toHaveLength(1);
    expect(items.textContent).toContain('Hay muchas opciones y algunas cuestan más que otras.');
    expect(items.textContent).not.toContain('Volcarona');
    const icons = [...items.querySelectorAll<HTMLImageElement>('.inline-item-icon')];
    expect(icons).toHaveLength(19);
    expect(icons.every(icon => icon.getAttribute('src')?.includes('c0542f7c51215d9672439012838c99f520596cbd'))).toBe(true);
    expect([...grid.querySelectorAll('.item-card-name')].map(el => el.textContent?.trim())).toEqual(['Vidasfera', 'Cinta Elegida', 'Gafas Elegidas', 'Cinta Fuerte', 'Gafas Especiales', 'Cinta Xperto', 'Carbón', 'Cinturón Negro', 'Agua Mística', 'Antiderretir', 'Polvo Plata', 'Hechizo', 'Rev. Metálico', 'Cuchara Tor.', 'Arena Fina', 'Gafas Sol', 'Metrónomo', 'Gemas', 'Tablas']);
    const effects = [...grid.querySelectorAll('.item-card-effect')].map(el => el.textContent?.trim());
    expect(effects).toEqual([
      '+30 % daño de ataques físicos y especiales a costa de PS.',
      '+50 % Ataque · Te fija en un movimiento.', '+50 % Atq. Esp. · Te fija en un movimiento.',
      '+10 % potencia de movimientos físicos.', '+10 % potencia de movimientos especiales.',
      '+20 % potencia de movimientos supereficaces.',
      ...['Fuego', 'Lucha', 'Agua', 'Hielo', 'Bicho', 'Fantasma', 'Acero', 'Psíquico', 'Tierra', 'Siniestro'].map(type => `+20 % a movimientos de ${type}.`),
      '+20 % potencia al repetir el mismo movimiento.',
      '+50 % potencia a un movimiento de su tipo; se consumen.',
      '+20 % a movimientos de su tipo mientras están equipadas.',
    ]);
    expect(grid.textContent).toContain('se consumen');
    expect(grid.textContent).toContain('supereficaces');
    const firstName = icons[0].parentElement!.parentElement!.textContent;
    icons[0].dispatchEvent(new Event('error'));
    expect(icons[0].hidden).toBe(true);
    expect(icons[0].parentElement!.parentElement!.textContent).toBe(firstName);
    expect(page.querySelector('a[href*="111967-pokemmo-item-dex"]')).toBeTruthy();
    expect(page.querySelector('a[href*="188874-all-pokemmo-plates"]')).toBeTruthy();
    expect(page.querySelector('a[href*="194733-xmas-2025"]')).toBeTruthy();
    expect(page.querySelector('a[href*="2PACX-1vRCh5UmtV90"]')).toBeTruthy();
  });
});
