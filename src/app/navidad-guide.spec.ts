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
    expect(lists[1].textContent).toContain('capturas a los Elfbots');
    expect(lists[2].textContent).toContain('100 regalos');
    expect(lists[2].textContent).toContain('como seguidor');
    expect(lists[3].textContent).toContain('Xmas Mystery Boxes');
    expect(play.querySelector('#primer-paso[data-tone="recommendation"]')).toBeTruthy();
    expect(play.querySelector('#bonus[data-tone="info"]')).toBeTruthy();
    for (const id of ['swarm', 'link', 'eo', 'mo']) {
      expect(page.querySelectorAll(`button[data-term="${id}"]`)).toHaveLength(1);
    }
    expect(GUIDE_CATALOG.navidad.contents).toHaveLength(3);
    expect(page.querySelector('#como-jugar')?.textContent).toContain('Elfbots');
    expect(page.querySelector('#como-jugar')?.textContent).toContain('Si ambos circuitos regresan');
    expect(page.querySelector('#como-jugar')?.textContent).toContain('cinco regiones');
    expect(page.querySelector('#como-jugar')?.textContent).toContain('No está demostrado que completar las cinco Ligas');
    expect(page.querySelector('#raids')?.textContent).toContain('no son requisitos oficiales');
    const cards = [...page.querySelectorAll<HTMLDetailsElement>('#raids .build-disclosure')];
    expect(cards).toHaveLength(10);
    const group = page.querySelector<HTMLDetailsElement>('#raids .route-disclosure')!;
    expect(group.open).toBe(false);
    expect(group.querySelector('summary')?.textContent).toContain('Pokémon recomendados para criar');
    expect(group.querySelector('.build-grid')).toBeTruthy();
    group.open = true;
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
    expect(builds.builds).toHaveLength(10);
    for (const build of builds.builds) {
      const damage = ['Volcarona', 'Chandelure', 'Vanilluxe'].includes(build.name) ? 'Ataque Especial' : 'Ataque';
      for (const stat of Object.keys(build.ev) as (keyof typeof build.ev)[]) {
        const recommended = stat === damage || stat === 'Velocidad';
        expect(build.ev[stat]).toEqual(recommended ? { kind: 'exact', value: 252, recommended: true } : { kind: 'unknown' });
        if (recommended) expect(build.iv[stat]).toEqual({ kind: 'exact', value: 31, recommended: true });
      }
    }
    for (const index of [0, 2]) {
      expect(cards[index].querySelector('summary')?.textContent).toContain('252 rec.');
      expect(cards[index].textContent).toContain('252 rec.');
    }
    expect(page.querySelector('a[href*="194733-xmas-2025"]')).toBeTruthy();
    expect(page.querySelector('a[href*="2PACX-1vRCh5UmtV90"]')).toBeTruthy();
  });
});
