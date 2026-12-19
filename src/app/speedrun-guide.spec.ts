import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { PVP_GLOSSARY } from './pvp-glossary';
import { SpeedrunPreparation } from './speedrun-guide';

describe('Guía general de speedrun', () => {
  it('registra una sola ruta y dos secciones', () => {
    const entry = GUIDE_CATALOG.speedrun;
    const guide = new SpeedrunPreparation().guide;
    expect(GUIDES.filter(item => item.topicsId === entry.topicsId)).toHaveLength(1);
    expect(entry.path).toBe('/compendio/pve/speedrun/preparacion');
    expect(guideRoutes([entry]).map(route => route.path)).toEqual([entry.path.slice(1)]);
    expect(entry.contents.map(item => item.title)).toEqual(['Introducción', 'Preparación']);
    expect(guide.sections.map(section => section.id)).toEqual(['introduccion', 'preparacion']);
    expect(guide.contents).toEqual(entry.contents);
  });
  it('renderiza fichas, ayudas, fragmentos compatibles, enlace y fuentes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(guideRoutes([GUIDE_CATALOG.speedrun, GUIDE_CATALOG.speedrunKanto]))] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(GUIDE_CATALOG.speedrun.path);
    const page = harness.routeNativeElement!;
    const links = [...page.querySelectorAll('nav.contents a')];
    expect(links).toHaveLength(2);
    for (const [index, item] of GUIDE_CATALOG.speedrun.contents.entries()) {
      expect(links[index].getAttribute('href')).toContain(`#${item.id}`);
      expect(page.querySelector(`#${item.id}`)).toBeTruthy();
    }
    for (const id of ['punto-de-partida', 'atacante', 'apoyo', 'nivel', 'kanto']) expect(page.querySelector(`#${id}`)).toBeTruthy();
    for (const id of ['desbloqueos', 'otras-regiones']) expect(page.querySelector(`#${id}`)).toBeNull();
    expect(page.querySelectorAll('.route-disclosure')).toHaveLength(0);
    const cards = [...page.querySelectorAll('app-pokemon-build')];
    expect(cards).toHaveLength(6);
    const expected: Record<string, string[]> = {
      Starmie: ['Modesta', 'Miedosa', 'Cura Natural', 'Surf', 'Rayo', 'Psíquico', 'Rayo Hielo'],
      Gallade: ['Alegre', 'Firme', 'Cortante', 'Hoja Aguda', 'Psicocorte', 'Golpe Aéreo', 'Cuchillada'],
      Gyarados: ['Alegre', 'Firme', 'Intimidación', 'Autoestima', 'Latigazo', 'Cascada', 'Colmillo Hielo', 'Danza Dragón'],
      Krookodile: ['Alegre', 'Firme', 'Autoestima', 'Terremoto', 'Triturar', 'Avalancha', 'Corte'],
      'Porygon-Z': ['Miedosa', 'Modesta', 'Rayo', 'Rayo Hielo', 'Recuperación', 'Triataque'],
      Geodude: ['Robustez', 'Trampa Rocas'],
    };
    cards.forEach((card, i) => {
      const [name, values] = Object.entries(expected)[i];
      expect(card.textContent).toContain(name);
      for (const value of values) expect(card.textContent).toContain(value);
      expect(card.querySelector('img.pokemon-sprite')?.getAttribute('src')).toContain('/black-white/');
      expect(!!card.querySelector('table')).toBe(i < 5);
      expect(card.querySelector('.held-item')).toBeNull();
      expect(card.querySelector('.build-preview')?.textContent).toContain(i < 5 ? '31 rec.' : 'IV: —');
      expect(card.querySelector('.build-preview')?.textContent).toContain(i < 5 ? '252' : 'EV: —');
      if (i < 5) {
        const rows = [...card.querySelectorAll('tbody tr')];
        const attack = [0, 4].includes(i) ? 3 : 1;
        rows.forEach((row, index) => {
          const cells = row.querySelectorAll('td');
          expect(cells[0].textContent?.trim()).toBe(index === attack || index === 5 ? '31 (recomendado)' : '-');
          expect(cells[1].textContent?.trim()).toBe(index === attack || index === 5 ? '252' : '-');
        });
      }
    });
    expect(cards[4].querySelector('img.pokemon-sprite')?.getAttribute('src')).toContain('/black-white/474.png');
    expect(cards[4].querySelector('.loadout')?.textContent).not.toContain('Habilidad');
    expect(cards[5].querySelector('.loadout')?.textContent).toContain('Robustez');
    for (const word of ['sweeper', 'support']) {
      const button = page.querySelector<HTMLButtonElement>(`button[data-term="${word}"]`)!;
      expect(button.getAttribute('aria-expanded')).toBe('false');
      button.getBoundingClientRect = () => new DOMRect(20, 20, 80, 20);
      button.focus();
      button.click();
      await harness.fixture.whenStable();
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(page.ownerDocument.getElementById(button.getAttribute('aria-controls')!)?.textContent).toBe(PVP_GLOSSARY[word]);
      button.click();
      await harness.fixture.whenStable();
    }
    expect(page.textContent).toContain('252 EV');
    expect(page.textContent).toContain('27 y 30 IV');
    expect(page.textContent).toContain('Training Link');
    expect(page.querySelector('a[href="/compendio/pve/speedrun-kanto"]')).toBeTruthy();
    expect(page.querySelectorAll('footer#fuentes')).toHaveLength(1);
    expect(page.querySelector('.chapter-heading')).toBeNull();
  });
});
