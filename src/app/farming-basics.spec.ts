import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { FarmingBasics } from './farming-basics';
import { GUIDE_CATALOG } from './guide-catalog';
import { Resources } from './resources';

const { farmingBasics, gymIntro, pve, breeding, pvp } = GUIDE_CATALOG;

describe('Guía básica de farmeo para principiantes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('enlaza los mismos apartados desde el Compendio y desde la guía', async () => {
    const harness = await RouterTestingHarness.create();
    const compendium = await harness.navigateByUrl('/compendio', Resources);
    compendium.finish();
    await harness.fixture.whenStable();
    const category = harness.routeNativeElement!.querySelector<HTMLDetailsElement>('#pve')!;
    category.open = true;
    category.querySelector<HTMLButtonElement>(`[aria-controls="${farmingBasics.topicsId}"]`)!.click();
    await harness.fixture.whenStable();
    const links = [...category.querySelectorAll<HTMLAnchorElement>(`#${farmingBasics.topicsId} a`)];
    const expectedHrefs = farmingBasics.contents.map(item => `${farmingBasics.path}#${item.id}`);
    expect(links.map(link => link.getAttribute('href'))).toEqual(expectedHrefs);
    links[1].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe(expectedHrefs[1]);
    const guide = harness.routeNativeElement!;
    expect(guide.querySelector('h1')?.textContent).toBe(farmingBasics.title);
    expect([...guide.querySelectorAll('.contents a')].map(link => link.getAttribute('href'))).toEqual(expectedHrefs);
    for (const { id, title } of farmingBasics.contents) {
      expect(guide.querySelector(`#${id} h2`)?.textContent).toBe(title);
    }
  });

  it('abre la definición contextual de un término y la cierra con Escape', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(farmingBasics.path, FarmingBasics);
    const page = harness.routeNativeElement!;
    const trigger = page.querySelector<HTMLButtonElement>('[data-term="entrenadores elegibles"]')!;
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    trigger.focus();
    trigger.click();
    await harness.fixture.whenStable();
    const tooltipId = trigger.getAttribute('aria-describedby')!;
    expect(page.ownerDocument.getElementById(tooltipId)?.textContent).toContain('No cuentan los combates del Alto Mando ni del Frente Batalla');
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await harness.fixture.whenStable();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(page.ownerDocument.getElementById(tooltipId)).toBeNull();
  });

  it('distingue los requisitos de revancha y enlaza las guías de gimnasio existentes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`${farmingBasics.path}#lideres`, FarmingBasics);
    const page = harness.routeNativeElement!;
    const rematches = page.querySelector('#entrenadores')!;
    expect(rematches.textContent).toContain('Shellder con Encadenado');
    expect(rematches.textContent).toContain('Ataque principal: Carámbano');
    expect(rematches.querySelector('[data-term="Robustez"]')).toBeTruthy();
    expect(rematches.textContent).toContain('6 horas');
    expect(rematches.textContent).toContain('18 horas');
    expect(rematches.textContent?.match(/otros cinco entrenadores elegibles/g)).toHaveLength(2);
    for (const [alias, section] of [['lideres', 'entrenadores'], ['eventos', 'mejorar-equipo'], ['equipo-gimnasios', 'otros-farmeos']]) {
      expect(page.querySelector(`#${alias}`)?.closest('section')?.id).toBe(section);
    }
    const details = [...page.querySelectorAll<HTMLDetailsElement>('details')];
    expect(details.map(item => item.open)).toEqual([false, false]);
    expect(details[0].textContent).toContain('un Gyarados Firme con 27 o más');
    const gymLinks = [...page.querySelectorAll<HTMLAnchorElement>('#otros-farmeos a')].filter(link => [gymIntro.path, pve.path].some(path => link.pathname === path));
    expect(gymLinks.map(link => link.getAttribute('href'))).toEqual([gymIntro.path, pve.path]);
  });
  it('presenta avisos con una etiqueta accesible además del color y el icono', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(farmingBasics.path, FarmingBasics);
    const page = harness.routeNativeElement!;
    for (const [tone, label] of [['recommendation', 'Recomendación'], ['trick', 'Truco'], ['info', 'Información'], ['warning', 'Precaución']]) {
      const note = page.querySelector<HTMLElement>(`aside.guide-note[data-tone="${tone}"]`)!;
      const title = note.querySelector('.guide-note-title')!;
      expect(title.querySelector('strong')?.textContent).toBe(`${label}:`);
      expect(note.getAttribute('aria-labelledby')).toBe(title.id);
      expect(title.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
      expect(note.querySelector('.guide-note-body')?.textContent?.trim()).toBeTruthy();
    }
    expect(page.querySelector('.guide-note + .guide-note')).toBeNull();
  });

  it('ofrece crianza y PvP como lecturas opcionales, en su contexto', async () => {
    const harness = await RouterTestingHarness.create();
    for (const [section, guide] of [['mejorar-equipo', breeding], ['otros-farmeos', pvp]] as const) {
      await harness.navigateByUrl(farmingBasics.path, FarmingBasics);
      const page = harness.routeNativeElement!;
      const link = page.querySelector<HTMLAnchorElement>(`#${section} details a[href="${guide.path}"]`)!;
      const details = link.closest('details')!;
      expect(details.open).toBe(false);
      details.open = true;
      link.click();
      await harness.fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe(guide.path);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(guide.title);
    }
  });
});
