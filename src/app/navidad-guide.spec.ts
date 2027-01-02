import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router, Scroll } from '@angular/router';
import type { Subject } from 'rxjs';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { GUIDE_CATALOG, GUIDE_CATEGORIES } from './guide-catalog';
import type { InlineRun } from './guide-content';
import { NavidadGuide } from './navidad-guide';
import { NAVIDAD_GLOSSARY, NAVIDAD_SECTIONS } from './navidad-guide-data';

const path = '/compendio/pve/navidad-2026';
const plain = (runs: readonly InlineRun[]) => runs.map(run => run.text).join('');

async function openGuide() {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create(path);
  await harness.fixture.whenStable();
  return { page: harness.routeNativeElement!, harness };
}

describe('Evento de Navidad 2026', () => {
  it('usa metadatos de búsqueda propios sin cambiar el título de la guía', async () => {
    const { page } = await openGuide();
    const route = TestBed.inject(Router).routerState.snapshot.root.firstChild!;
    expect(route.title).toBe('Navidad 2026 en PokeMMO: guía de farmeo y raids');
    expect(route.data['description']).toBe('Cómo conseguir regalos y cajas, elegir un farmeo y encontrar las raids del evento de Navidad 2026 en PokeMMO.');
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Evento de Navidad 2026');
  });

  it('conserva la ruta, la entrada en PvE y los fragmentos de la guía y de las notas anteriores', async () => {
    const { page } = await openGuide();
    expect(GUIDE_CATALOG.navidad.path).toBe(path);
    expect(GUIDE_CATEGORIES.find(c => c.name === 'PvE')?.guides).toContain(GUIDE_CATALOG.navidad);
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Evento de Navidad 2026');
    expect(page.querySelector('article > header > p')?.textContent).toBe('Guía de farmeos y actividades del evento de Navidad 2026 en PokeMMO: cajas de PvP, regalos, enjambres, raids y búsqueda de shinies.');
    for (const id of ['que-es', 'como-jugar', 'raids', 'shiny', 'fuentes', 'randoms', 'regalos', 'swarms', 'primer-paso', 'primer-paso-titulo', 'bonus', 'bonus-titulo', 'recomendacion-eo', 'recomendacion-eo-titulo']) {
      expect(page.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
    expect(page.querySelector('#regalos ol > li:first-child')?.id).toBe('primer-paso');
    expect(page.querySelector('#primer-paso > #primer-paso-titulo')).toBeTruthy();
    expect(page.querySelector('#shiny #bonus > p:first-of-type')?.textContent).toContain('Holiday Magic aumenta un 15 %');
    expect(page.querySelector('#bonus > #bonus-titulo')).toBeTruthy();
    expect(page.querySelector('#recomendacion-eo > #recomendacion-eo-titulo + h3')?.textContent).toBe('Reglas de entrada');
    const ids = [...page.querySelectorAll('[id]')].map(element => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(page.querySelector('#starmie')).toBeNull();
  });

  it('indexa los tres farmeos, el selector de jefes, Suicune y la sección principal del bono shiny', async () => {
    const { page } = await openGuide();
    const toc = page.querySelector('nav[aria-label="Contenido de esta guía"]')!;
    expect(toc.querySelector('details, [hidden]')).toBeNull();
    const groups = [...toc.querySelectorAll(':scope > ol > li')];
    expect(groups.map(group => [
      group.querySelector(':scope > :is(a, span)')?.textContent,
      [...group.querySelectorAll(':scope > ol a')].map(link => link.textContent),
    ])).toEqual([
      ['El evento y hasta cuándo dura', []],
      ['Farmeos recomendados', ['Cajas de Navidad en Xmas Randoms', 'Regalos de Navidad y de Santa', 'Enjambres navideños']],
      ['Raids de esta temporada', ['Jefes disponibles', 'Raid de Suicune Alfa']],
      ['Actividad Extra - Bono shiny', []],
    ]);
    expect(groups[2].querySelector(':scope > a')).toBeNull();
    const links = [...toc.querySelectorAll<HTMLAnchorElement>('a')];
    expect(links.map(link => link.getAttribute('href'))).toEqual(
      ['que-es', 'como-jugar', 'randoms', 'regalos', 'swarms', 'jefes', 'suicune', 'shiny'].map(id => `${path}#${id}`),
    );
    for (const link of links) {
      const targets = page.querySelectorAll(link.hash);
      expect(targets).toHaveLength(1);
      expect(targets[0].getAttribute('tabindex')).toBe('-1');
    }
    expect(page.querySelector('#jefes')?.nextElementSibling?.matches('app-regional-raid-selector')).toBe(true);
  });

  it.each(['jefes', 'suicune', 'suicune-fases', 'primer-paso', 'recomendacion-eo', 'recomendacion-eo-titulo'])('restaura el enlace #%s al entrar directamente', async (id) => {
    const scroll = vi.fn();
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = scroll;
    try {
      TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(`${path}#${id}`, NavidadGuide);
      await harness.fixture.whenStable();
      const target = harness.routeNativeElement!.querySelector(`#${id}`);
      expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' });
      expect(scroll.mock.contexts).toContain(target);
      expect(document.activeElement).not.toBe(target);
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });

  it('muestra todo el contenido de las fichas en orden y deja los pasos a la vista', async () => {
    const { page } = await openGuide();
    const play = page.querySelector('#como-jugar')!;
    const cards = [...play.querySelectorAll('section[aria-labelledby]')];
    expect(cards.map(card => card.id)).toEqual(['randoms', 'regalos', 'swarms']);
    expect(cards.map(card => card.querySelector('h3')?.textContent)).toEqual([
      'Cajas misteriosas de Navidad · Xmas Randoms', 'Regalos de Navidad y regalos de Santa', 'Enjambres navideños · Holiday Swarms',
    ]);
    expect(cards.map(card => card.querySelectorAll('ol > li').length)).toEqual([3, 4, 3]);
    expect(cards.map(card => card.getAttribute('data-accent'))).toEqual(['carmine', 'gold', 'pine']);
    const data = NAVIDAD_SECTIONS.find(section => section.id === 'como-jugar')!.blocks.filter(block => block.kind === 'farming-card');
    for (const [i, card] of cards.entries()) {
      const block = data[i];
      expect(card.getAttribute('aria-labelledby')).toBe(card.querySelector('h3')?.id);
      expect(card.querySelector('details, [hidden]')).toBeNull();
      expect([...card.children].map(child => child.tagName)).toEqual(['H3', 'DL', 'P', 'H4', 'OL', 'P', 'ASIDE', 'P']);
      expect([...card.querySelectorAll('dt')].map(label => label.textContent)).toEqual(['Inversión:', 'Requisitos:', 'Recompensa:', 'Recomendado para:']);
      expect([...card.querySelectorAll('dd')].map(value => value.textContent)).toEqual([
        plain(block.investment), plain(block.requirements), plain(block.reward), plain(block.recommendedFor),
      ]);
      expect(card.querySelector('h4')?.textContent).toBe('Cómo hacerlo');
      expect([...card.querySelectorAll('ol > li')].map(item => item.textContent)).toEqual(block.steps.map(step => plain(step.runs)));
      expect([...card.querySelectorAll(':scope > p')].map(item => item.textContent)).toEqual([
        `Objetivo: ${plain(block.objective)}`, `Desventaja: ${plain(block.downside)}`, `Veredicto: ${plain(block.verdict)}`,
      ]);
      const notes = card.querySelectorAll('aside');
      expect(notes).toHaveLength(1);
      const note = notes[0];
      const title = note.querySelector('p[id]');
      expect(note.getAttribute('data-tone')).toBe('recommendation');
      expect(note.getAttribute('aria-labelledby')).toBe(title?.id);
      expect(title?.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
      expect(title?.textContent).toBe(`Consejo: ${typeof block.tip.title === 'string' ? block.tip.title : plain(block.tip.title)}`);
      expect(title?.nextElementSibling?.textContent).toBe(plain(block.tip.runs));
    }
    expect(cards[0].querySelectorAll('ol strong')).toHaveLength(2);
  });

  it('conserva los popups en las primeras menciones', async () => {
    const { page, harness } = await openGuide();
    for (const [term, selector] of Object.entries({ gtl: '#randoms aside p[id]', mo: '#regalos dd', link: '#raids p', eo: '#raids p' })) {
      const matches = page.querySelectorAll<HTMLButtonElement>(`button[data-term="${term}"]`);
      expect(matches).toHaveLength(1);
      if (term === 'gtl') {
        expect(page.querySelector('article')?.textContent?.match(/\bGTL\b/g)).toEqual(['GTL']);
        expect(matches[0].closest('p')?.textContent).toBe('Consejo: Revisa el GTL antes de vender.');
      }
      const button = matches[0];
      expect(button.closest(selector)).toBeTruthy();
      expect(button.getAttribute('aria-expanded')).toBe('false');
      // jsdom no calcula el layout: representa un disparador dentro del viewport.
      vi.spyOn(button, 'getBoundingClientRect').mockReturnValue(new DOMRect(20, 150, 30, 24));
      button.focus();
      button.click();
      await harness.fixture.whenStable();
      const popup = page.querySelector(`#definition-${term}`);
      expect(popup?.textContent).toBe(NAVIDAD_GLOSSARY[term as keyof typeof NAVIDAD_GLOSSARY]);
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(button.getAttribute('aria-controls')).toBe(popup?.id);
      button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await harness.fixture.whenStable();
      expect(button.getAttribute('aria-expanded')).toBe('false');
    }
  });

  it('enlaza a la actividad shiny y mueve el foco sin añadir una parada de tabulación', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const scroller = TestBed.inject(ViewportScroller);
    vi.spyOn(scroller, 'scrollToAnchor').mockImplementation(() => {});
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    await router.navigateByUrl(path);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const link = page.querySelector<HTMLAnchorElement>('#regalos aside a')!;
    const shiny = page.querySelector('#shiny')!;
    expect(link.textContent).toBe('buscar shinies');
    expect(link.getAttribute('href')).toBe(`${path}#shiny`);
    expect(shiny.getAttribute('tabindex')).toBe('-1');
    link.focus();
    expect(document.activeElement).toBe(link);
    link.click();
    await fixture.whenStable();
    expect(router.url).toBe(`${path}#shiny`);
    // Modela el evento de restauración del Router posterior al clic.
    (router.events as Subject<Scroll>).next(new Scroll(new NavigationEnd(1, router.url, router.url), null, 'shiny'));
    await fixture.whenStable();
    expect(document.activeElement).toBe(shiny);
  });

  it('presenta dos builds de enjambres con sus roles, sprites y requisitos concretos', async () => {
    const { page, harness } = await openGuide();
    const play = page.querySelector('#como-jugar')!;
    expect(play.querySelector(':scope > h4')?.textContent).toBe('Equipo de ejemplo para enjambres');
    const [hunter, mobility] = [...play.querySelectorAll('details')];
    expect(play.querySelectorAll('details')).toHaveLength(2);
    expect(hunter.querySelector('summary small')?.textContent?.trim()).toBe('· Cazador');
    expect(mobility.querySelector('summary small')?.textContent?.trim()).toBe('· Pokémon para MO');
    expect(hunter.querySelector('summary')?.textContent).toMatch(/Smeargle\s*· Cazador/);
    expect(mobility.querySelector('summary')?.textContent).toMatch(/Dragonite\s*· Pokémon para MO/);
    expect(hunter.querySelector('summary img')?.getAttribute('src')).toMatch(/black-white\/235\.png$/);
    expect(mobility.querySelector('summary img')?.getAttribute('src')).toMatch(/black-white\/149\.png$/);
    expect(hunter.querySelector('summary [aria-hidden="true"] b')?.parentElement?.textContent).toContain('31 Atq / 27–31 Vel.');
    expect(hunter.querySelector('summary')?.textContent).toContain('Velocidad: mayor o igual que 27 y menor o igual que 31');
    for (const card of [hunter, mobility]) {
      expect(card.open).toBe(false);
      card.querySelector('summary')!.click();
      await harness.fixture.whenStable();
      expect(card.open).toBe(true);
    }
    expect(hunter.querySelector('tr:has([aria-label="Ataque"]) td')?.textContent).toBe('31');
    const speed = hunter.querySelector('tr:has([aria-label="Velocidad"]) td');
    expect(speed?.textContent).toBe('27–31');
    expect(speed?.getAttribute('aria-label')).toBe('mayor o igual que 27 y menor o igual que 31');
    expect(hunter.querySelector('[aria-label="EV: Sin información"]')).toBeTruthy();
    expect([...hunter.querySelectorAll('dt + dd[aria-label]')].map(dd => dd.getAttribute('aria-label'))).toEqual(['Firme', 'Experto']);
    expect([...hunter.querySelectorAll('dd li')].map(li => li.textContent)).toEqual(['Falsotortazo', 'Anegar', 'Espora', 'una MO a elección o Dulce Aroma']);
    expect([...mobility.querySelectorAll('dd li')].map(li => li.textContent)).toEqual(['Surf', 'Vuelo', 'Corte', 'Fuerza']);
    expect(mobility.querySelector('table, dt + dd[aria-label]')).toBeNull();
    expect(mobility.textContent).toContain('Sin nivel adicional, naturaleza, IV, EV, habilidad ni objeto específicos para este uso.');
  });

  it('mantiene los dos grupos de referencias plegados justo antes de los jefes', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector('#raids')!;
    const selector = raid.querySelector('app-regional-raid-selector')!;
    const bosses = [...selector.querySelectorAll<HTMLDetailsElement>('details.raid')];
    expect(bosses.map(boss => boss.querySelector('summary strong')?.textContent)).toEqual(['Glaceon', 'Raichu', 'Stantler', 'Chimecho', 'Sawsbuck', 'Beartic', 'Clefable', 'Tangrowth', 'Vanilluxe', 'Togekiss', 'Gardevoir', 'Salamence', 'Jirachi', 'Jirachi']);
    expect(bosses.slice(-2).map(boss => boss.dataset['stars'])).toEqual(['4', '5']);
    expect(bosses.every(boss => !boss.open)).toBe(true);
    expect(bosses.slice(0, 12).every(boss => boss.querySelectorAll('.locations li').length === 5)).toBe(true);
    expect(bosses.every(boss => boss.querySelector('.mechanics') && boss.querySelector('.advice'))).toBe(true);
    const choices = [...raid.querySelectorAll<HTMLDetailsElement>(':scope > details')];
    expect(choices.map(choice => choice.querySelector(':scope > summary')?.textContent)).toEqual(['Atacantes', 'Apoyos']);
    expect(choices[1].nextElementSibling?.id).toBe('jefes');
    expect(choices.map(choice => choice.open)).toEqual([false, false]);
    expect(choices.map(choice => [...choice.querySelectorAll('details > summary')].map(summary => summary.querySelector('.build-name')?.textContent).filter(Boolean))).toEqual([
      ['Volcarona', 'Chandelure', 'Lucario', 'Blaziken', 'Darmanitan', 'Gallade', 'Vanilluxe', 'Cloyster', 'Krookodile', 'Medicham', 'Typhlosion', 'Charizard', 'Tyranitar', 'Garchomp', 'Rampardos', 'Archeops'],
      ['Whimsicott', 'Sableye', 'Murkrow', 'Bronzong', 'Smeargle'],
    ]);
    choices[1].querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(choices.map(choice => choice.open)).toEqual([false, true]);
    const support = [...choices[1].querySelectorAll('details')].find(card => card.querySelector('.build-name')?.textContent === 'Smeargle')!;
    support.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(support.open).toBe(true);
    expect(support.querySelector('dd[aria-label="Ritmo Propio"]')).toBeTruthy();
    expect(support.querySelector('dd[aria-label="Pañuelo Elegido"]')).toBeTruthy();
    expect([...support.querySelectorAll('tr:has([aria-label="Velocidad"]) td')].map(td => td.textContent)).toEqual(['31', '252']);
  });

  it('muestra los apoyos generales de Glaceon y prioriza Gravedad al inicio contra Raichu', async () => {
    const { page } = await openGuide();
    const glaceon = page.querySelector('details[data-boss="Glaceon"]')!;
    expect(glaceon.querySelector('.opening-line em')?.textContent).toBe('«Dale con puro Fuego especial de área y lleva Anticura y Niebla en tu equipo: los randoms te lo agradecerán.»');
    expect([...glaceon.querySelectorAll('.strategy li > strong:first-child')].map(label => label.textContent)).toEqual([
      'Ataquen en área.', 'Cubran Anticura y Niebla.', 'Arma tu equipo según los apoyos.',
    ]);
    expect(glaceon.querySelector('.strategy')?.textContent).toContain('Si otro jugador cubre Anticura, puedes llevar cinco atacantes y uno con Niebla.');
    expect(glaceon.querySelector('.strategy')?.textContent).not.toContain('randoms');

    const raichu = page.querySelector('details[data-boss="Raichu"]')!;
    expect(raichu.querySelector('.opening-line em')?.textContent).toBe('«Gravedad y Viento Afín de entrada, puro Terremoto y bye bye, Raichu.»');
    const advice = [...raichu.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(advice).toHaveLength(4);
    expect(advice[1]).toContain('Gravedad en el turno 1.');
    expect(advice[1]).toContain('el movimiento falla y no hace falta repetir Gravedad');
    expect(advice[2]).toContain('Usen Gravedad antes de retomar Terremoto.');
    expect(advice[3]).toContain('Alternativa: Sol + Fuego.');
  });

  it('muestra Stantler con tres iconos y conserva su ficha sin requisitos particulares', async () => {
    const { page, harness } = await openGuide();
    const selector = page.querySelector('app-regional-raid-selector')!;
    const stantler = selector.querySelector<HTMLDetailsElement>('details[data-boss="Stantler"]')!;
    expect(stantler.open).toBe(false);
    const card = stantler.querySelector('.raid-card')!;
    expect(stantler.querySelector('summary strong')?.textContent).toBe('Stantler');
    expect(stantler.querySelectorAll('summary [role="img"][aria-label="3 estrellas"] svg')).toHaveLength(3);
    expect([...card.querySelectorAll('h4')].map(h => h.textContent)).toEqual([
      'Ubicaciones', 'Mecánicas del jefe', 'Estrategia',
    ]);
    expect(card.textContent).not.toMatch(/Nivel mínimo:|Entrenador Original \(EO\):|no repitas objetos equipados/);
    expect([...card.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Ruta 11.', 'Johto: Ruta 39.', 'Hoenn: Ruta 117.', 'Sinnoh: Ruta 214.', 'Teselia: Ruta 4 — Golpe Roca.',
    ]);
    expect([...card.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio (100 % de PS): Stantler activa Espacio Raro y reduce el daño que recibe de los ataques físicos.',
      'Al 75 % de PS: activa un escudo que solo se rompe con daño especial.',
      'Al 60 % de PS: usa Hipnosis.',
      'Al 25 % de PS: usa Rugido.',
    ]);
    const strategy = card.querySelector('.strategy')!;
    expect(card.querySelector('.opening-line em')?.textContent).toContain('coordina el daño especial de los cuatro para romper el escudo en un solo turno');
    expect([...strategy.querySelectorAll('li > strong:first-child')].map(role => role.textContent)).toEqual([
      'Antes de entrar.', 'Turno 1 · Jugador 1.', 'Turno 1 · Jugadores 2, 3 y 4.', 'Al 75 % · Escudo.', 'Al 60 % · Hipnosis.',
    ]);
    const advice = [...strategy.querySelectorAll('li')].map(li => li.textContent);
    expect(advice[0]).toContain('dos Pokémon con Onda Certera por jugador');
    expect(advice[1]).toContain('Equipa Bola Férrea');
    expect(advice[2]).toContain('puede llevar Bola Férrea si su Pokémon es rápido');
    expect(advice[3]).toContain('Los cuatro deben infligir daño especial en el mismo turno o el escudo se reinicia.');
    expect(advice[4]).toContain('Baya Atania');
    stantler.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(stantler.open).toBe(true);
    stantler.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(stantler.open).toBe(false);
    expect(stantler.querySelector('.strategy')).toBe(strategy);
  });

  it('muestra las ubicaciones y la estrategia de Chimecho al abrir su ficha', async () => {
    const { page, harness } = await openGuide();
    const chimecho = page.querySelector<HTMLDetailsElement>('details[data-boss="Chimecho"]')!;
    chimecho.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(chimecho.open).toBe(true);
    expect([...chimecho.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Monte Ascuas — Surf y Fuerza.', 'Johto: Ruta 47 — Surf y Cascada.', 'Hoenn: Ruta 120 — Corte.',
      'Sinnoh: Ruta 222.', 'Teselia: Santuario Abundancia.',
    ]);
    expect([...chimecho.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio: Chimecho sube su Defensa y su Defensa Especial.',
      'Al 65 % de PS: invierte las categorías de daño: los movimientos físicos pasan a infligir daño especial y los especiales, daño físico.',
      'Al 50 % de PS: usa Deseo.',
      'Al 35 % de PS: usa Espacio Raro.',
    ]);
    expect(chimecho.querySelector('.opening-line em')?.textContent).toContain('un Bronzong con Anticura, Espacio Raro y Psicoonda');
    const advice = [...chimecho.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(advice).toHaveLength(6);
    expect(advice[1]).toContain('usar Anticura y revertir Espacio Raro');
    expect(advice[1]).toContain('seguir haciendo daño con Psicoonda');
    expect(advice[2]).toContain('los cuatro pueden usar Infortunio en el turno 2');
    expect(advice[3]).toContain('manda un Pokémon entrenado en Ataque con un movimiento especial, o uno entrenado en Ataque Especial con un movimiento físico.');
    expect(advice[4]).toContain('Usa Anticura antes de que Deseo cure al jefe.');
    expect(advice[5]).toContain('usen Espacio Raro después de que Chimecho active el suyo.');
  });

  it('muestra la frase de Sawsbuck en cursiva antes de las ubicaciones y conserva su estrategia', async () => {
    const { page, harness } = await openGuide();
    const sawsbuck = page.querySelector<HTMLDetailsElement>('details[data-boss="Sawsbuck"]')!;
    expect(sawsbuck.open).toBe(false);
    expect(sawsbuck.querySelectorAll('summary [role="img"][aria-label="3 estrellas"] svg')).toHaveLength(3);
    sawsbuck.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(sawsbuck.open).toBe(true);
    const opening = sawsbuck.querySelector('.raid-card > p:first-child > em');
    expect(opening?.textContent).toBe('«Abre con Viento Afín y elimina la baya al inicio, dale con puro daño especial supereficaz sin poner el sol y guarda Niebla para borrar Agilidad al 20 %: Sawsbuck izi.»');
    expect(opening?.parentElement?.nextElementSibling?.textContent).toBe('Ubicaciones');
    expect([...sawsbuck.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Ruta 16 — Corte.', 'Johto: Ruta 35.', 'Hoenn: Ruta 111.',
      'Sinnoh: Bosque Vetusto.', 'Teselia: Ruta 18 — Surf.',
    ]);
    const mechanics = sawsbuck.querySelector('.mechanics')!;
    expect(mechanics.previousElementSibling?.textContent).toBe('Sawsbuck tiene la habilidad Clorofila y lleva equipada una Baya Zidra.');
    expect([...mechanics.querySelectorAll('li')].map(li => li.textContent)).toEqual([
      'Desde el inicio: Sawsbuck se adelanta a los Pokémon que usan ataques físicos. Esta mecánica no afecta a los ataques especiales.',
      'Al 85 % de PS: usa Danza Espada.', 'Alrededor del 50 % de PS: vuelve a usar Danza Espada.', 'Al 20 % de PS: usa Agilidad.',
    ]);
    const advice = [...sawsbuck.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(advice).toHaveLength(5);
    expect(advice[0]).toContain('un Murkrow con Viento Afín y Niebla');
    expect(advice[1]).toContain('Truco con un Sableye equipado con Llamasfera, o Calcinación');
    expect(advice[2]).toContain('Banda Focus o la habilidad Robustez');
    expect(advice[3]).toContain('el sol activa Clorofila de Sawsbuck');
    expect(advice[4]).toContain('Niebla antes de renovar Viento Afín');
  });

  it('muestra las cinco ubicaciones de Beartic y distingue la apertura del respaldo para su escudo', async () => {
    const { page, harness } = await openGuide();
    const beartic = page.querySelector<HTMLDetailsElement>('details[data-boss="Beartic"]')!;
    beartic.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(beartic.open).toBe(true);
    expect(beartic.querySelectorAll('summary [role="img"][aria-label="3 estrellas"] svg')).toHaveLength(3);
    expect(beartic.querySelector('.opening-line em')?.textContent).toBe('«Full fuego especial + Viento Afín, eso es todo ._.»');
    expect([...beartic.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Calle Victoria — Fuerza.', 'Johto: Cueva Oscura — Surf y Destello.',
      'Hoenn: Calle Victoria.', 'Sinnoh: Isla Hierro.', 'Teselia: Monte Tuerca.',
    ]);
    expect([...beartic.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio: activa Paisaje Nevado. Con la nieve, Quitanieves duplica su Velocidad. Sequía no puede quitar la nieve.',
      'Al 75 % de PS: usa Danza Espada.',
      'Al 35 % de PS: usa Rugido.',
      'Al 25 % de PS: activa un escudo protector. Para romperlo, Beartic debe tener reducida la Defensa o la Defensa Especial, según el tipo de ataque que usen.',
    ]);
    const advice = [...beartic.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(advice).toEqual([
      'Fuego especial + Viento Afín desde el primer turno. Que un jugador abra con Viento Afín para contrarrestar la velocidad de Quitanieves. Para hacer daño, lleven atacantes especiales de Fuego: la nieve aumenta la Defensa de los Pokémon de tipo Hielo, no su Defensa Especial.',
      'Lleven Viento Afín de repuesto. Conviene que los cuatro lleven un Pokémon con el movimiento. Si Rugido saca del campo al encargado de renovar Viento Afín, otro jugador puede cubrirlo.',
      'Si el escudo no se rompe, bajen la defensa que corresponda. Usen Llanto Falso si están pegando con ataques especiales o Chirrido si están pegando con físicos.',
    ]);
    expect(beartic.querySelector('.strategy > p:last-child')?.textContent).toBe('Consejo: No gasten un turno bajándole las defensas si Beartic ya se las redujo con A Bocajarro. Si quieren llevar un respaldo para el escudo, Whimsicott con Viento Afín y Llanto Falso cubre ambos papeles.');
  });

  it('muestra las ubicaciones, las fases y la estrategia aprobadas para Clefable', async () => {
    const { page, harness } = await openGuide();
    const clefable = page.querySelector<HTMLDetailsElement>('details[data-boss="Clefable"]')!;
    clefable.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(clefable.open).toBe(true);
    expect(clefable.querySelectorAll('summary [role="img"][aria-label="3 estrellas"] svg')).toHaveLength(3);
    expect(clefable.querySelector('.opening-line em')?.textContent).toBe('«Full Lucha + Anticura, muy fácil.»');
    expect([...clefable.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...clefable.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Monte Moon.', 'Johto: Calle Victoria — Fuerza.', 'Hoenn: Cueva Granito.',
      'Sinnoh: Senda Desolada — Surf y Golpe Roca.', 'Teselia: Estancia Orientación — Fuerza, Surf y Golpe Roca.',
    ]);
    expect([...clefable.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio · Tambor y Descanso: Clefable usa Tambor y sube su Ataque a +6. Inmediatamente usa Descanso, se despierta con su Baya Atania y queda entre el 80 % y el 83 % de PS, aproximadamente.',
      'Al inicio · Barrera extraña: También levanta una barrera que impide reducir sus estadísticas, así que no pueden quitarle el +6 de Ataque de Tambor.',
      'Al 20 % de PS · Masa Cósmica: Sube su Defensa y su Defensa Especial.',
    ]);
    expect([...clefable.querySelectorAll('.strategy li')].map(li => li.textContent)).toEqual([
      'Repartan Anticura. Lleven tres o cuatro Pokémon con Anticura entre todo el Link, idealmente uno por jugador.',
      'Ataquen con Lucha. Dediquen el resto del equipo a hacer daño de tipo Lucha. No necesitan Viento Afín: Clefable es lento.',
    ]);
  });

  it('muestra las cuatro fases y distingue los apoyos de los atacantes de Tangrowth', async () => {
    const { page, harness } = await openGuide();
    const tangrowth = page.querySelector<HTMLDetailsElement>('details[data-boss="Tangrowth"]')!;
    expect(tangrowth.open).toBe(false);
    tangrowth.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(tangrowth.open).toBe(true);
    expect(tangrowth.querySelectorAll('summary [role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    const opening = tangrowth.querySelector('.opening-line em');
    expect(opening?.textContent).toBe('«Viento Afín + Chandelure con Anticura + Calcinación o Truco + 3 atacantes especiales supereficaces al inicio y 2 con daño no eficaz contra el tipo Planta: esa es la fórmula.»');
    expect(opening?.parentElement?.nextElementSibling?.textContent).toBe('Ubicaciones');
    expect([...tangrowth.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...tangrowth.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Bosque Verde.', 'Johto: Bosque Encinar.', 'Hoenn: Ruta 119.', 'Sinnoh: Ruta 212 — Corte.', 'Teselia: Bosque Perdido.',
    ]);
    const mechanics = tangrowth.querySelector('.mechanics')!;
    expect(mechanics.previousElementSibling?.textContent).toBe('Tangrowth aguanta bien los ataques físicos y lleva una baya equipada.');
    expect([...mechanics.querySelectorAll('li')].map(li => li.textContent)).toEqual([
      'Al inicio: usa Día Soleado. El sol no se puede quitar durante la raid.',
      'Al 80 % de PS: usa Desarrollo.',
      'Al 60 % de PS: usa Arraigo y empieza a recuperar PS con las raíces.',
      'Al 35 % de PS: crea un área extraña que invierte la efectividad de los tipos y elimina las inmunidades de tipo.',
    ]);
    const strategy = tangrowth.querySelector('.strategy')!;
    const [phases, supports, attackers] = strategy.querySelectorAll(':scope > ul');
    expect(phases.textContent).toContain('Usen Truco o Calcinación. Trapicheo y Picadura también sirven.');
    expect(phases.textContent).toContain('que un Chandelure ponga Anticura y los demás sigan atacando');
    expect(phases.textContent).toContain('Tierra, Eléctrico, Planta o Agua');
    expect(supports.previousElementSibling?.textContent).toBe('Apoyos recomendados');
    expect(supports.textContent).toContain('Despejar para bajar la evasión');
    expect(supports.textContent).toContain('Articuno, Zapdos y Moltres como respaldo de Viento Afín');
    expect(attackers.previousElementSibling?.textContent).toBe('Atacantes con STAB supereficaz en ambas fases (antes → después de la inversión)');
    expect([...attackers.querySelectorAll('li')].map(li => li.textContent)).toEqual([
      'Galvantula: Zumbido · Bicho → Rayo · Eléctrico.',
      'Nidoking o Nidoqueen: Bomba Lodo · Veneno → Tierra Viva · Tierra.',
      'Roserade o Venusaur: Bomba Lodo · Veneno → Rayo Solar · Planta.',
      'Rotom Ventilador: Tajo Aéreo · Volador → Rayo · Eléctrico.',
      'Lapras: Rayo Hielo · Hielo → Salmuera · Agua.',
    ]);
    expect(strategy.querySelector('p:last-child')?.textContent).toContain('desde el turno 3 con Zumbido y pasar a Rayo en cuanto se active la inversión');
    expect(strategy.textContent).not.toMatch(/en área|Onda Ígnea|Starmie/);
  });

  it('muestra a Vanilluxe con el formato de las otras raids y coordina los relevos para la burbuja', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Vanilluxe"]')!;
    expect(raid.open).toBe(false);
    raid.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(raid.querySelectorAll('summary [role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    expect(raid.querySelector('.opening-line em')?.textContent).toBe('«Viento Afín y Niebla, más 3–4 atacantes especiales y 2 físicos por jugador, todos con daño supereficaz.»');
    expect([...raid.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...raid.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Ruta 7.', 'Johto: Ruta 44.', 'Hoenn: Ruta 115 — Surf.', 'Sinnoh: Ruta 217.', 'Teselia: Boquete Gigante.',
    ]);
    expect([...raid.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio: activa nieve permanente y usa Aligerar automáticamente, antes de que actúe el equipo. La nieve no se puede quitar ni sustituir.',
      'Al 65 % de PS: usa Armadura Ácida y sube su Defensa.',
      'Al 60 % de PS: activa Burbuja protectora. Solo se rompe con ataques físicos. Si no la rompen en ese turno, la burbuja regenera el daño recibido.',
      'Al 35 % de PS: vuelve a usar Aligerar.',
    ]);
    const [support, opening, targets, bubble, speed] = [...raid.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(support).toContain('3–4 Murkrow con Bromista, Viento Afín y Niebla entre todo el Link. Cada jugador con Murkrow lleva 3 atacantes especiales y 2 físicos; quien no lleve Murkrow lleva 4 especiales y 2 físicos.');
    expect(support).toContain('objetos que potencien su daño');
    expect(opening).toContain('Usen Niebla en el turno 1.');
    expect(opening).toContain('Eviten abrir con Volcarona');
    expect(targets).toContain('ataques de un solo objetivo para no debilitar a sus acompañantes y provocar la entrada de Beartic. Si aparece, intenten tumbarlo con Onda Ígnea o Estallido.');
    expect(bubble).toContain('entre el 70 % y el 64 %');
    expect(bubble).toContain('los cuatro puestos deben tener un atacante físico en campo y golpear a Vanilluxe en el mismo turno');
    expect(speed).toContain('Viento Afín entre el 45 % y el 37 %');
    expect(speed).toContain('En el turno siguiente a Aligerar, usen Niebla');
    expect(raid.querySelector('table, app-raid-turns')).toBeNull();
  });

  it('muestra a Togekiss en el selector y coordina Anticura antes de la curación de Deseo', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Togekiss"]')!;
    expect(raid.open).toBe(false);
    raid.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(raid.querySelectorAll('summary [role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    expect(raid.querySelector('.opening-line em')?.textContent).toBe('«¡Truenos y testarazos, más testarazos que truenos! ♪♪♪ Y entre los cuatro: Viento Afín ×2, Dulce Aroma, Truco y Anticura.»');
    expect([...raid.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...raid.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Ruta 21 — Surf.', 'Johto: Ruta 46 — Treparrocas.', 'Hoenn: Ruta 111 — Bici Acrobática.',
      'Sinnoh: Ruta 207.', 'Teselia: Ruta 14 — Surf y Cascada.',
    ]);
    expect(raid.querySelector('.mechanics')?.previousElementSibling?.textContent).toBe('Togekiss lleva equipada una Baya Arabol.');
    expect([...raid.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio: aparece un arcoíris del lado rival que aumenta la probabilidad de que sus ataques causen efectos secundarios.',
      'Al 80 % de PS: usa Paz Mental y sube su Ataque Especial y su Defensa Especial.',
      'Al 65 % de PS: activa Viento Afín para su equipo.',
      'Al 35 % de PS: usa Deseo para recuperar PS.',
    ]);
    const [support, opening, attacks, speed, healing] = [...raid.querySelectorAll('.strategy li')].map(li => li.textContent);
    expect(support).toContain('dos usuarios de Viento Afín, uno de Dulce Aroma y uno de Truco. Acuerden también quién se encarga de Anticura.');
    expect(opening).toContain('Abran con Dulce Aroma, Viento Afín, Truco y un ataque. Repartan una acción por jugador.');
    expect(attacks).toContain('lo habitual es uno por jugador, con dos como máximo si el segundo sustituye a Avalancha');
    expect(speed).toContain('Guarden el segundo Viento Afín para cuando Togekiss acelere a su equipo.');
    expect(healing).toBe('Bloqueen Deseo con Anticura. Al acercarse al 35 % de PS, tengan listo a quien lleve Anticura y úsenla antes de que Deseo cure a Togekiss. Guíense por los PS del jefe, no por un turno fijo.');
    expect(raid.querySelector('table, app-raid-turns')).toBeNull();
  });

  it('separa la alternancia de Gardevoir y sus fases del plan de seis turnos', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Gardevoir"]')!;
    expect(raid.open).toBe(false);
    raid.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(raid.querySelectorAll('summary [role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    expect(raid.querySelector('.opening-line em')?.textContent).toBe('«Esquema intercalado: 2–3 atacantes de Siniestro y 2–3 de Lucha por jugador; un Viento Afín y un Último Lugar entre los cuatro.»');
    expect([...raid.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...raid.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Bosque Baya, en Isla Tera.', 'Johto: Ruinas Alfa.', 'Hoenn: Ruta 123 — Surf.',
      'Sinnoh: Ruta 221.', 'Teselia: Solar de los Sueños.',
    ]);
    expect([...raid.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Desde el inicio: la efectividad de los tipos alterna cada turno. En los impares rige la tabla normal y Siniestro es supereficaz. En los pares se invierten la efectividad y las inmunidades: Lucha y Psíquico pasan a ser supereficaces contra Gardevoir.',
      'Al 75 % de PS: usa Paz Mental y sube su Ataque Especial y su Defensa Especial.',
      'Al 50 % de PS: activa Zona Extraña, que intercambia la Defensa y la Defensa Especial de los Pokémon en campo.',
      'Al 35 % de PS: activa Espacio Raro. Los Pokémon más lentos actúan primero entre movimientos de la misma prioridad.',
    ]);
    expect([...raid.querySelectorAll('.strategy li')].map(li => li.textContent)).toEqual([
      'Turno 1: tres ataques supereficaces y un Viento Afín.',
      'Turno 2: cuatro ataques de Lucha o Psíquico.',
      'Turno 3: cuatro ataques supereficaces con la tabla normal.',
      'Turno 4: tres ataques de Lucha o Psíquico y Último Lugar sobre Gardevoir para retrasar sus ataques.',
      'Turno 5: usen Golpe Bajo con los cuatro Pokémon para atacar con prioridad.',
      'Turno 6: usen cuatro ataques de Lucha o Psíquico con Pokémon lentos o equipados con Servicio de Habitación.',
    ]);
    expect(raid.querySelector('table, app-raid-turns')).toBeNull();
  });

  it('muestra las ubicaciones y fases de Salamence y distingue los avisos para cada apoyo', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Salamence"]')!;
    expect(raid.open).toBe(false);
    raid.querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(raid.querySelectorAll('summary [role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    expect(raid.querySelector('.opening-line em')?.textContent).toBe('«Full hielo | Xatu-viento afin | viento afin | Niebla | Anticura | Pokémon más rápidos al final = derrotar a salamance»');
    expect([...raid.querySelectorAll('h4')].map(heading => heading.textContent)).toEqual(['Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect([...raid.querySelectorAll('.locations li')].map(li => li.textContent)).toEqual([
      'Kanto: Cañón Sétano, en Isla 7.', 'Johto: Guarida Dragón — Surf y Torbellino.', 'Hoenn: Monte Cenizo.',
      'Sinnoh: Ruta 225 — Surf.', 'Teselia: Zona Desierto.',
    ]);
    expect([...raid.querySelectorAll('.mechanics li')].map(li => li.textContent)).toEqual([
      'Al inicio: Salamence usa Rugido y fuerza cambios. Xatu puede reflejar el Rugido que reciba con Espejo Mágico.',
      'Alrededor del 70 % de PS: sube su Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.',
      'Alrededor del 50 % de PS: activa Viento Afín para su equipo.',
      'Alrededor del 35 % de PS: usa Deseo para recuperar PS.',
      'Durante el combate: Clefable y Chimecho pueden curar a Salamence con Pulso Cura.',
    ]);
    const [roles, opening, focus, timings] = [...raid.querySelectorAll('.strategy li')].map(item => item.textContent);
    expect(roles).toContain('un Xatu con Espejo Mágico y Viento Afín, un segundo usuario de Viento Afín, uno con Niebla y uno con Anticura');
    expect(opening).toContain('si solo tienen atacantes en reserva, Rugido hará entrar a uno');
    expect(focus).toContain('ataques de Hielo de un solo objetivo');
    expect(timings).toBe('Vuelvan a sacar los apoyos cuando toque. Usen Niebla después de la subida del 70 %. Renueven Viento Afín cuando termine el primero de su equipo. Usen Anticura en cuanto vean la animación de Deseo.');
  });

  it('muestra el acceso de Jirachi y los dos controles de daño en la estrategia', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Jirachi"][data-stars="4"]')!;
    const summary = raid.querySelector('summary')!;
    expect(raid.open).toBe(false);
    summary.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(summary.querySelectorAll('[role="img"][aria-label="4 estrellas"] svg')).toHaveLength(4);
    const headings = [...raid.querySelectorAll('h4')];
    expect(headings.map(heading => heading.textContent)).toEqual(['Requisitos de entrada', 'Ubicaciones', 'Mecánicas del jefe', 'Estrategia']);
    expect(headings[0].nextElementSibling?.textContent).toBe('El combate tiene un límite de nivel 80. Cada jugador debe llevar al menos un Pokémon con su EO.');
    expect(headings[1].nextElementSibling?.textContent).toBe('Usar objeto Estrella de deseos, que se forma al derrotar a las 12 raids.');
    expect(raid.querySelector('.locations, a, iframe')).toBeNull();
    expect([...raid.querySelectorAll('.mechanics li > strong')].map(label => label.textContent)).toEqual([
      'Al inicio:', 'Alrededor del 80 % de PS:', 'Cerca del 60 % de PS:', 'En el tramo final:',
    ]);
    const turns = [...raid.querySelectorAll('.strategy li')];
    expect(turns).toHaveLength(6);
    expect(turns[0].textContent).toContain('Typhlosion en uno de los dos puestos de la izquierda');
    expect(turns[0].textContent).toContain('dos Murkrow con Despejar');
    expect(turns[0].textContent).toContain('sin EV en PS ni en Defensa Especial');
    expect(turns[1].textContent).toContain('alrededor del 80 % de PS');
    expect(turns[1].querySelector('strong')?.textContent).toBe('Turno 2 — Activen el primer Deseo Oculto★.');
    expect(turns[2].textContent).toContain('Chaleco Asalto o Banda Focus');
    expect(turns[3].querySelector('strong')?.textContent).toBe('Turno 4 — Activen el segundo Deseo Oculto★.');
    expect(turns[4].textContent).toContain('Fuego con Banda Focus o Chaleco Asalto');
    expect(turns[5].textContent).toContain('Archeops con Testarazo');
    expect(raid.querySelector('.strategy p')?.textContent).toContain('229 de Velocidad');
  });

  it('muestra los requisitos, los equipos por puesto y los siete turnos de Jirachi 5★ en su ficha', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector<HTMLDetailsElement>('app-regional-raid-selector details[data-boss="Jirachi"][data-stars="5"]')!;
    expect(raid.previousElementSibling?.matches('[data-boss="Jirachi"][data-stars="4"]')).toBe(true);
    expect(raid.open).toBe(false);
    const summary = raid.querySelector<HTMLElement>(':scope > summary')!;
    summary.click();
    await harness.fixture.whenStable();
    expect(raid.open).toBe(true);
    expect(summary.querySelectorAll('[aria-label="5 estrellas"] svg')).toHaveLength(5);
    const headings = [...raid.querySelectorAll('h4, h5')];
    expect(headings.map(heading => heading.textContent)).toEqual([
      'Requisitos de entrada', 'Ubicaciones', 'Mecánicas del jefe', 'Estrategia', 'Equipo por jugador', 'Turno por turno',
    ]);
    expect([...headings[0].nextElementSibling!.querySelectorAll('li')].map(item => item.textContent)).toEqual([
      'El combate tiene un límite de nivel 100. Cada jugador debe llevar al menos dos Pokémon con su EO.',
      'Completen primero Jirachi de 4 estrellas.',
    ]);
    expect(headings[1].nextElementSibling?.textContent).toContain('para ir a Birth Island y elegir el combate de 5 estrellas');
    expect(raid.querySelector('.locations, a, iframe')).toBeNull();
    expect([...raid.querySelectorAll('.mechanics li > strong')].map(label => label.textContent)).toEqual([
      'Al inicio:', 'Alrededor del 85 % de PS:', 'Cerca del 60 % de PS:', 'Alrededor del 50 % de PS:', 'Cerca de un tercio de PS:',
    ]);
    expect(raid.querySelector('.strategy > p')?.textContent).toContain('si el Whimsicott de P2 no cae después de usar Despejar en el turno 2');

    const teams = [...raid.querySelectorAll<HTMLDetailsElement>('.strategy > details')];
    expect(teams.map(team => team.querySelector('summary')?.textContent)).toEqual([
      'P1 — Abre con Typhlosion', 'P2 — Abre con Whimsicott (Despejar)', 'P3 — Abre con Ninetales', 'P4 — Abre con Whimsicott (Trapicheo)',
    ]);
    expect(teams.every(team => !team.open)).toBe(true);
    expect(teams.map(team => [...team.querySelectorAll('.build-name')].map(name => name.textContent))).toEqual([
      ['Typhlosion', 'Charizard', 'Volcarona', 'Archeops', 'Darmanitan', 'Espeon'],
      ['Whimsicott', 'Volcarona', 'Archeops', 'Darmanitan', 'Espeon', 'Typhlosion'],
      ['Ninetales', 'Charizard', 'Volcarona', 'Archeops', 'Darmanitan', 'Espeon'],
      ['Whimsicott', 'Charizard', 'Volcarona', 'Murkrow', 'Darmanitan', 'Espeon'],
    ]);
    teams[1].querySelector('summary')!.click();
    await harness.fixture.whenStable();
    expect(teams[1].open).toBe(true);
    const [whimsicott, volcarona] = teams[1].querySelectorAll('app-pokemon-build');
    expect(whimsicott.querySelector('dd[aria-label="Baya Zidra"]')).toBeTruthy();
    expect(whimsicott.querySelector('tr:has([aria-label="PS"]) td:last-child')?.textContent).toBe('252');
    expect(whimsicott.querySelector('tr:has([aria-label="Defensa Especial"]) td:last-child')?.textContent).toBe('252');
    expect(volcarona.querySelector('dd[aria-label="Chaleco Asalto"]')).toBeTruthy();
    expect([...volcarona.querySelectorAll('tbody td:last-child')].map(cell => cell.textContent)).toEqual(['-', '-', '-', '252', '62', '196']);
    expect(teams[3].querySelector('dd[aria-label="Sin objeto"]')).toBeTruthy();

    const panel = raid.querySelector('app-raid-turns')!;
    const picker = panel.querySelector('select')!;
    expect(picker.options).toHaveLength(7);
    const pick = async (index: number) => {
      picker.selectedIndex = index;
      picker.dispatchEvent(new Event('change'));
      await harness.fixture.whenStable();
    };
    const moves = () => [...panel.querySelectorAll('.actions li strong')].map(move => move.textContent);
    const byTurn = [
      ['Estallido', 'Despejar', 'Sofoco', 'Trapicheo'], ['Sofoco', 'Despejar', 'Sofoco', 'Sofoco'],
      ['Sofoco', 'Sofoco', 'Sofoco', 'Sofoco'], ['Testarazo', 'Testarazo', 'Testarazo', 'Chirrido'],
      ['Envite Ígneo', 'Envite Ígneo', 'Envite Ígneo', 'Envite Ígneo'], ['Psíquico', 'Psíquico', 'Psíquico', 'Psíquico'],
      ['—', 'Estallido', '—', '—'],
    ];
    for (const [index, actions] of byTurn.entries()) {
      await pick(index);
      expect(moves()).toEqual(actions);
    }
    panel.querySelector<HTMLButtonElement>('button[data-seat="2"]')!.click();
    await pick(5);
    expect(moves()).toEqual(['Psíquico']);
    expect(panel.querySelector('.turn-note')?.textContent).toContain('Entren con todos los PS');
    panel.querySelector<HTMLButtonElement>('button[aria-label="Turno siguiente"]')!.click();
    await harness.fixture.whenStable();
    expect(moves()).toEqual(['Estallido']);
    expect(panel.querySelector('.turn-note')?.textContent).toContain('P2 remata con Estallido');
  });

  it('distingue los EV publicados de Jirachi 5★ del entrenamiento recomendado', async () => {
    const { page } = await openGuide();
    const raid = page.querySelector('details.raid[data-boss="Jirachi"][data-stars="5"]')!;
    const teams = [...raid.querySelectorAll('.strategy > details')];
    const build = (seat: number, name: string) => [...teams[seat - 1].querySelectorAll('app-pokemon-build')]
      .find(card => card.querySelector('.build-name')?.textContent === name)!;
    const training = (card: Element, stat: string) => [...card.querySelectorAll(`tbody tr:has([aria-label="${stat}"]) td`)]
      .map(cell => cell.textContent);
    const special = ['Typhlosion', 'Charizard', 'Espeon'];
    const physical = ['Archeops', 'Darmanitan'];
    for (const name of [...special, ...physical]) {
      const card = build(1, name);
      const offense = special.includes(name) ? 'Ataque Especial' : 'Ataque';
      expect(training(card, offense)).toEqual(['31 (recomendado)', '252 (recomendado)']);
      expect(training(card, 'Velocidad')).toEqual(['31 (recomendado)', '252 (recomendado)']);
      expect(training(card, 'PS')).toEqual(['-', '-']);
    }
    expect(training(build(3, 'Ninetales'), 'Velocidad')).toEqual(['31 (recomendado)', '248 (recomendado)']);
    expect(raid.querySelector('.strategy > p:nth-of-type(3)')?.textContent).toContain('Ninetales debe ser más lento');
    const volcarona = build(2, 'Volcarona');
    expect(training(volcarona, 'PS')).toEqual(['20–31 (recomendado)', '-']);
    expect(training(volcarona, 'Defensa Especial')).toEqual(['20–31 (recomendado)', '62']);
    expect(training(volcarona, 'Ataque Especial')).toEqual(['31 (recomendado)', '252']);
    expect(training(volcarona, 'Velocidad')).toEqual(['31 (recomendado)', '196']);
    expect(training(build(2, 'Whimsicott'), 'PS')).toEqual(['-', '252']);
    expect(training(build(2, 'Whimsicott'), 'Defensa Especial')).toEqual(['-', '252']);
    expect(build(4, 'Whimsicott').querySelector('table')).toBeNull();
    expect(build(4, 'Murkrow').querySelector('table')).toBeNull();
  });

  it('mantiene la raid especial fuera del selector y muestra la ubicación y los requisitos propios', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector('#raid-suicune')!;
    expect(raid.previousElementSibling?.matches('app-regional-raid-selector')).toBe(true);
    expect(raid.querySelector('#suicune + p')?.textContent).toBe('Ubicación: Ruta 37, Johto, al sur de Ciudad Iris.');
    const requirements = raid.querySelector(':scope > h4 + ul')!;
    expect(requirements.previousElementSibling?.textContent).toBe('Requisitos');
    expect([...requirements.querySelectorAll('li')].map(item => item.textContent)).toEqual([
      'Un Link de cuatro personas.', 'Al menos cuatro Pokémon con tu EO por persona.',
    ]);
    const eo = requirements.querySelector<HTMLButtonElement>('button[data-term="suicune-eo"]')!;
    eo.click();
    await harness.fixture.whenStable();
    expect(eo.getAttribute('aria-expanded')).toBe('true');
    const definitionId = eo.getAttribute('aria-controls');
    expect(page.querySelector(`#${definitionId}`)?.textContent).toBe(NAVIDAD_GLOSSARY['suicune-eo']);
    expect(page.querySelectorAll(`#${definitionId}`)).toHaveLength(1);
    expect(page.querySelector('button[data-term="eo"]')?.getAttribute('aria-expanded')).toBe('false');
  });

  it('agrupa las notas, las fichas exactas por puesto y los turnos en un solo desplegable', async () => {
    const { page, harness } = await openGuide();
    const raid = page.querySelector('#raid-suicune')!;
    const strategies = raid.querySelectorAll<HTMLDetailsElement>(':scope > details');
    expect(strategies).toHaveLength(1);
    const strategy = strategies[0];
    const summary = strategy.querySelector<HTMLElement>(':scope > summary')!;
    expect(summary.textContent).toBe('Estrategia china de Dream chaser: Lluevehojas y Trueno');
    expect(strategy.open).toBe(false);
    summary.click();
    await harness.fixture.whenStable();
    expect(strategy.open).toBe(true);
    const notes = strategy.querySelector(':scope > ul')!;
    expect([...notes.querySelectorAll('li > strong:first-child')].map(label => label.textContent)).toEqual([
      'Apertura:', 'Daño:', 'Preparación:', 'Ajustes:',
    ]);
    expect(notes.textContent).toContain('Golduck a la izquierda');
    expect(notes.textContent).toContain('Eléctrico → Planta → Eléctrico');
    expect([...strategy.querySelectorAll(':scope > h4')].map(heading => heading.textContent)).toEqual(['Equipo', 'Turno por turno']);
    expect(notes.nextElementSibling?.textContent).toBe('Equipo');
    expect(strategy.querySelector(':scope > h4:last-of-type + app-raid-turns select')?.children).toHaveLength(11);
    expect(strategy.querySelectorAll(':scope > p')).toHaveLength(0);
    const parties = [...strategy.querySelectorAll<HTMLDetailsElement>(':scope > details')];
    expect(parties.map(party => party.querySelector('summary')?.textContent)).toEqual([
      'P1 — Abre con Jynx', 'P2 — Abre con Sableye', 'P3 — Abre con Murkrow', 'P4 — Abre con Ninetales',
    ]);
    expect(parties.map(party => party.querySelectorAll('app-pokemon-build').length)).toEqual([5, 6, 6, 6]);
    expect(parties.every(party => !party.open)).toBe(true);
    const checkSpeed = (party: HTMLDetailsElement, name: string, iv: string, ev: string) => {
      const build = [...party.querySelectorAll('app-pokemon-build')].find(card => card.querySelector('.build-name')?.textContent === name)!;
      expect([...build.querySelectorAll('tbody tr:last-child td')].map(cell => cell.textContent)).toEqual([iv, ev]);
    };
    checkSpeed(parties[0], 'Jynx', '31', '252');
    checkSpeed(parties[1], 'Sableye', '0', '0');
    checkSpeed(parties[2], 'Zapdos', '31', '80');
    checkSpeed(parties[3], 'Shaymin Forma Cielo', '29', '0');
    expect(page.querySelector('a[href*="9ce6dfdb08b016c5c03e3899d704e35f263205397"]')).toBeTruthy();
  });

  it('deja visibles las cinco fases de Suicune sin depender de la estrategia', async () => {
    const { page } = await openGuide();
    const raid = page.querySelector('#raid-suicune')!;
    expect([...raid.querySelectorAll(':scope > h4')].map(heading => heading.textContent)).toEqual(['Requisitos', 'Fases']);
    const table = raid.querySelector(':scope > #suicune-fases + table')!;
    expect(table.getAttribute('aria-labelledby')).toBe('suicune-fases');
    expect([...table.querySelectorAll('thead th[scope="col"]')].map(cell => cell.textContent)).toEqual(['PS de Suicune', 'Qué hace Suicune']);
    const rows = [...table.querySelectorAll('tbody tr')];
    expect(rows.map(row => row.querySelector('th[scope="row"]')?.textContent)).toEqual([
      '100 % · Inicio', 'Alrededor del 80 %', 'Entre el 75 % y el 70 %', 'Alrededor del 50 %', 'Cerca del 30 %',
    ]);
    expect(rows.map(row => row.querySelector('td')?.textContent)).toEqual([
      'Usa Viento Afín.',
      'Empieza a llover y los ataques de Agua ganan potencia.',
      'Activa un aura protectora. Si dos ataques consecutivos son del mismo tipo, bloquea el segundo aunque lo lance otro jugador.',
      'Usa Paz Mental: sube su Ataque Especial y su Defensa Especial.',
      'Se desespera y acelera sus acciones. No está confirmado que sea otro Viento Afín.',
    ]);
    expect(table.nextElementSibling?.textContent).toBe('Los porcentajes son aproximados. Guíate por los avisos del combate.');
    expect(table.nextElementSibling?.nextElementSibling?.matches('details:not([open])')).toBe(true);
  });

  it('conserva la selección de puesto y los avisos al recorrer los turnos de Suicune', async () => {
    const { page, harness } = await openGuide();
    page.querySelector<HTMLElement>('#raid-suicune > details > summary')!.click();
    await harness.fixture.whenStable();
    const panel = page.querySelector('#raid-suicune app-raid-turns')!;
    const select = panel.querySelector('select')!;
    const next = panel.querySelector<HTMLButtonElement>('button[aria-label="Turno siguiente"]')!;
    expect(select.options).toHaveLength(11);
    expect(panel.querySelector('li[data-seat="1"]')?.textContent).toContain('Objetivo: Suicune');
    panel.querySelector<HTMLButtonElement>('button[data-seat="3"]')!.click();
    select.selectedIndex = 5;
    select.dispatchEvent(new Event('change'));
    await harness.fixture.whenStable();
    expect(panel.querySelectorAll('.actions li')).toHaveLength(1);
    expect(panel.querySelector('.actions li')?.textContent).toContain('Movimiento Sísmico o Lanzamiento');
    expect(panel.querySelector('.turn-note')?.textContent).toContain('Si Suicune ya está paralizado');
    next.click();
    await harness.fixture.whenStable();
    expect(next.getAttribute('aria-disabled')).toBe('false');
    expect(panel.querySelector('button[data-seat="3"]')?.getAttribute('aria-pressed')).toBe('true');
    expect(panel.querySelector('.turn-note')?.textContent).toContain('no cuentes con el daño de veneno');
  });

  it('deja visibles las reglas de entrada y las exclusiones shiny sin trasladar bloques históricos', async () => {
    const { page } = await openGuide();
    expect(page.querySelector('#que-es')?.textContent).toContain('8 de enero de 2027');
    const raid = page.querySelector('#raids')!;
    expect([...raid.querySelectorAll('h3')].map(h => h.textContent)).toEqual([
      'Reglas de entrada', 'Pokémon de referencia para raids', 'Jefes disponibles', 'Raid de Suicune Alfa ★★★★★',
    ]);
    expect(raid.querySelector('#recomendacion-eo')?.nextElementSibling?.textContent).toBe('Pokémon de referencia para raids');
    expect(raid.querySelector('h3')?.nextElementSibling?.textContent).toContain('Reúne un Link de cuatro jugadores.');
    expect(raid.querySelector(':scope > ul > li:last-child')?.textContent).toContain('12 Wish Tags');
    expect(raid.querySelector('aside, .item-cards')).toBeNull();
    expect(raid.querySelectorAll('app-raid-turns')).toHaveLength(2);
    expect(raid.querySelector('app-regional-raid-selector p > strong')?.textContent).toBe('Selecciona un jefe para ver sus ubicaciones, mecánicas y consejos.');
    const shiny = page.querySelector('#shiny')!;
    expect(shiny.querySelector(':scope > p')?.textContent).toContain('Es una actividad recreativa, no uno de los farmeos recomendados.');
    expect(shiny.querySelectorAll('ol > li')).toHaveLength(3);
    const notes = [...shiny.querySelectorAll('aside[data-tone="info"]')];
    expect(notes.map(note => note.querySelector('p[id]')?.textContent)).toEqual([
      'Información: El bono salvaje no se aplica a huevos.', 'Información: Bono de las Mysterious Balls.',
    ]);
    expect(notes[0].parentElement?.id).toBe('bonus');
    expect(notes[0].querySelector('p + p')?.textContent).toContain('Shedinja obtenido por evolución');
    expect(notes[1].querySelector('p + p strong')?.textContent).toBe('15 % adicional sobre su propia tasa base');
    expect(page.querySelector('article')?.textContent).not.toMatch(/Navidad 2025|NON-PUBLIC|ea19d3a|Revisa tu equipo antes de criar/);
  });
});
