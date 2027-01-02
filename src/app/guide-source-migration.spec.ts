import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

const expected: readonly [string, number | null][] = [
  ['/compendio/pve/crianza', 5],
  ['/compendio/pve/farmeo-para-principiantes', 13],
  ['/compendio/pve/pokemmo-hub', 4],
  ['/compendio/pve/introduccion-farmeo-gimnasios', 5],
  ['/compendio/pve/seis-pilares', 1],
  ['/compendio/pvp/pokemmo-showdown', 8],
  ['/compendio/pvp/construccion-de-equipos', 11],
  ['/compendio/pve/incursiones-legendarias', 5],
  ['/compendio/pve/incursiones-legendarias/heatran', 8],
  ['/compendio/pve/incursiones-legendarias/cresselia', 10],
  ['/compendio/pve/incursiones-legendarias/meloetta', 6],
  ['/compendio/pve/incursiones-legendarias/cobalion', 7],
  ['/compendio/pve/incursiones-legendarias/terrakion', 7],
  ['/compendio/pve/incursiones-legendarias/virizion', 7],
];

describe('Migración de fuentes del Compendio', () => {
  it('muestra una lista semántica con títulos enlazados en cada guía migrada', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const [path, count] of expected) {
      await harness.navigateByUrl(path);
      const page = harness.routeNativeElement!;
      expect(page.querySelectorAll('#fuentes')).toHaveLength(1);
      const footer = page.querySelector('#fuentes')!;
      expect(footer.querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
      expect(footer.querySelectorAll('app-guide-sources')).toHaveLength(1);
      const links = Array.from(footer.querySelectorAll('app-guide-sources ul > li > a'));
      expect(new Set(links.map(link => link.getAttribute('href')?.trim())).size).toBe(links.length);
      if (count !== null) expect(links).toHaveLength(count);
      if (path === '/compendio/pve/farmeo-para-principiantes') {
        const entries = Array.from(footer.querySelectorAll('app-guide-sources ul > li'));
        const pokedex = entries[4];
        expect(pokedex.querySelector('a')?.getAttribute('href')).toBe('https://mmobreeder.com/pokedex');
        expect(pokedex.querySelector('a')?.textContent).toContain('Pokédex de PokeMMO');
        expect(pokedex.querySelector('.source-contribution')?.textContent).toContain('movimientos y habilidades');
        expect(links.map(link => link.getAttribute('href'))).toEqual(expect.arrayContaining([
          'https://mmobreeder.com/es/guides/money-making',
          'https://mmobreeder.com/es/items/everstone',
        ]));
      }
      expect(footer.querySelectorAll('app-guide-sources ul > li > a > i')).toHaveLength(links.length);
      {
        const entries = Array.from(footer.querySelectorAll('app-guide-sources ul > li'));
        for (const entry of entries) {
          const link = entry.querySelector('a')!;
          const contribution = entry.querySelector('.source-contribution');
          expect(link.getAttribute('href')?.trim()).toBeTruthy();
          expect(link.textContent?.trim()).toBeTruthy();
          expect(contribution?.textContent?.trim()).toBeTruthy();
          expect(link.contains(contribution)).toBe(false);
          expect(link.getAttribute('target')).toBe('_blank');
          expect(link.getAttribute('rel')?.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
        }
      }
    }
  }, 20000);

  it('agrupa las fuentes de Navidad 2026 por sitio sin perder enlaces, créditos ni aportes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/compendio/pve/navidad-2026');
    await harness.fixture.whenStable();
    const page = harness.routeNativeElement!;
    expect(page.querySelectorAll('#fuentes')).toHaveLength(1);
    const footer = page.querySelector('footer#fuentes')!;
    expect(footer.querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
    expect(footer.querySelectorAll('app-guide-sources')).toHaveLength(1);
    const entries = [...footer.querySelectorAll('app-guide-sources ul > li')];
    expect(entries.map(entry => entry.querySelectorAll('a').length)).toEqual([10, 1, 4, 2, 2, 12, 1, 2]);
    expect(entries.map(entry => entry.textContent?.trim())).toEqual([
      'Foro de PokeMMO. Changelog: Xmas 2026, parte 1 (Kyu): vigencia, actividades, recompensas y bonus; [Xmas 2026] The Ultimate Christmas Event Guide (CALLMESENSEIX): entregas, desbloqueos y ubicaciones, incluidas las de Vanilluxe, Togekiss, Gardevoir y Salamence; dificultad, ubicación y recompensa de Suicune; Corrección de la IA de raids (Desu): corrección de las decisiones de los jefes; The Complete Lost Present Hunt Guide (Xanarchy): punto de entrega en Kanto; Christmas Raid Strategy Guide (karlozOB): propuestas comunitarias de combate; PokeMMO Shiny Hunting Guide (2026) (Sethsen): búsqueda por hordas con Dulce Aroma; Swift Swimming Through the Competition: icono de PvP y acceso a Matchmaking Signup en el cliente; Guía general de alfas: uso de Anegar y Espora y nombre de la habilidad Experto en español; Pouf’s Smeargles Services: movimientos de Smeargle para capturar; [Xmas 2025] Articuno Raid Guide (CALLMESENSEIX): ejemplo histórico de Darmanitan.',
      'Soporte de PokeMMO. Shiny Rate: compatibilidad del Amuleto Variocolor y el Estado de Donador.',
      'PikaMMO. Shiny Charm (+10 %) y Donator Status Ticket: bonos individuales, duración del amuleto y compra en la Tienda de Regalos; Dragonite: compatibilidad con las cuatro MO del ejemplo; Dive Ocarina: ejemplo de ocarina para usar una MO fuera de combate sin enseñársela a un Pokémon.',
      'MMOBreeder. Smeargle: habilidad Experto; Pokédex de PokeMMO: movimientos y habilidades para consultar las fichas de referencia.',
      'Google Docs. 2024 XMas Raid Info (caav): ejemplos de Pokémon en raids de 2024, no configuraciones confirmadas para 2026; Jirachi modo fácil (iPhobos): referencia de Velocidad y entrenamiento de Volcarona.',
      'YouTube. Glaceon, incursión 1/12 (PaludaGameplays) y Raichu, incursión 2/12 (PaludaGameplays): combates de la edición 2026, publicados el 25 de diciembre; PokeMMO Christmas Event 2026: Vanilluxe Raid Guide (wsir): aparición, regeneración y ruptura de la burbuja protectora de Vanilluxe; PokeMMO Christmas Event 2026: Togekiss Raid Guide (wsir): fases por PS, Baya Arabol y uso de Anticura; Combate contra Togekiss (PaludaGameplays): arcoíris, Paz Mental y Viento Afín en la raid de 2026; PokeMMO Christmas Event 2026: Gardevoir Raid Guide (wsir): alternancia de la efectividad y fases por PS; Gardevoir, incursión 11/12 (PaludaGameplays): Zona Extraña y Espacio Raro en combate; PokeMMO Christmas Event 2026: Salamence Raid Guide (wsir): Rugido, fases por PS y apoyos; Salamence, incursión 12/12 (PaludaGameplays): Rugido y Deseo en el combate de 2026; Jirachi 4★ en seis turnos (iPhobos): mecánicas y referencia de los relevos después del segundo turno; PokeMMO Christmas Event 2026: Jirachi 4 Star Raid Guide (wsir): límite de nivel y requisito de EO; PokeMMO Christmas Event 2026: Jirachi 5 Star Raid Guide (wsir): requisitos, reinicios y combate de nivel 100.',
      'Notion. Jirachi 5★ (wsir): fases, equipos por puesto y secuencia de siete turnos.',
      'Bilibili. Tabla actualizada de Dream chaser (DiTiao): fichas y secuencia; Grabación de la victoria: fases y ajustes durante el combate.',
    ]);
    expect(footer.querySelector('p')?.textContent).toBe('Consultadas el 25 de diciembre de 2026; las referencias de Suicune se consultaron el 29 y el 30 de diciembre de 2026; las de Vanilluxe, Togekiss y Gardevoir, el 31 de diciembre de 2026; las de Salamence y Jirachi 4★, el 1 de enero de 2027; y las de Jirachi 5★, el 2 de enero de 2027.');
    const links = entries.flatMap(entry => [...entry.querySelectorAll('a')]);
    expect(links.map(a => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Changelog: Xmas 2026, parte 1', 'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/'],
      ['[Xmas 2026] The Ultimate Christmas Event Guide', 'https://forums.pokemmo.com/index.php?/topic/202257-xmas-2026-the-ultimate-christmas-event-guide/'],
      ['Corrección de la IA de raids', 'https://forums.pokemmo.com/index.php?/topic/202376-changelog-xmas-2026/#comment-2255795'],
      ['The Complete Lost Present Hunt Guide', 'https://forums.pokemmo.com/index.php?/topic/185673-the-complete-lost-present-hunt-guide/'],
      ['Christmas Raid Strategy Guide', 'https://forums.pokemmo.com/index.php?/topic/202337-christmas-raid-strategy-guide/'],
      ['PokeMMO Shiny Hunting Guide (2026)', 'https://forums.pokemmo.com/index.php?/topic/120706-pokemmo-shiny-hunting-guide-2026-encnespt-released-in-2020/'],
      ['Swift Swimming Through the Competition', 'https://forums.pokemmo.com/index.php?/topic/191883-uu-swift-swimming-through-the-competition-friday-26th-september/'],
      ['Guía general de alfas', 'https://forums.pokemmo.com/index.php?/topic/188257-es-%E2%98%85guia-general-de-alfas%E2%98%85-en-proceso-sujeta-a-cambios/'],
      ['Pouf’s Smeargles Services', 'https://forums.pokemmo.com/index.php?/topic/111185-poufs-smeargles-services/'],
      ['[Xmas 2025] Articuno Raid Guide', 'https://forums.pokemmo.com/index.php?/topic/194980-xmas-2025-articuno-raid-guide/'],
      ['Shiny Rate', 'https://support.pokemmo.com/knowledgebase/article/shiny-rate'],
      ['Shiny Charm (+10 %)', 'https://www.pikammo.fr/Pokemmo/en/items/shiny-charm-10'],
      ['Donator Status Ticket', 'https://www.pikammo.fr/Pokemmo/en/items/donator-status-ticket---7-days'],
      ['Dragonite', 'https://www.pikammo.fr/Pokemmo/en/pokedex/dragonite'],
      ['Dive Ocarina', 'https://www.pikammo.fr/Pokemmo/en/items/dive-ocarina'],
      ['Smeargle', 'https://mmobreeder.com/pokemon/smeargle'],
      ['Pokédex de PokeMMO', 'https://mmobreeder.com/pokedex'],
      ['2024 XMas Raid Info', 'https://docs.google.com/document/d/e/2PACX-1vRCh5UmtV90xoUisssxcNVyNkE_OfKE-MJHhYYVQRb_bAA8AeyXV0mcTBws4i6Rb4S7wyiBBT5yXZcy/pub'],
      ['Jirachi modo fácil', 'https://docs.google.com/document/d/1F5kWdIco9wauatZ11p61hWabvbPYAwxnhrcpyYicP0Y/edit'],
      ['Glaceon, incursión 1/12', 'https://www.youtube.com/watch?v=3YH3pFkk0mY'],
      ['Raichu, incursión 2/12', 'https://www.youtube.com/watch?v=H4XRNAbXJ5Q'],
      ['PokeMMO Christmas Event 2026: Vanilluxe Raid Guide', 'https://youtu.be/OAUbG3citwA?t=285'],
      ['PokeMMO Christmas Event 2026: Togekiss Raid Guide', 'https://youtu.be/DYnwdSRacKM?t=48'],
      ['Combate contra Togekiss', 'https://youtu.be/0LcfkA2c0Mg?t=40'],
      ['PokeMMO Christmas Event 2026: Gardevoir Raid Guide', 'https://youtu.be/WIc9AvsOauk?t=63'],
      ['Gardevoir, incursión 11/12', 'https://youtu.be/RgYKOX2a-4g?t=215'],
      ['PokeMMO Christmas Event 2026: Salamence Raid Guide', 'https://youtu.be/JEpoEOW1bZM?t=61'],
      ['Salamence, incursión 12/12', 'https://youtu.be/0Fu6RWHLUzM?t=50'],
      ['Jirachi 4★ en seis turnos', 'https://www.youtube.com/watch?v=QUI7P2Gcp9Y'],
      ['PokeMMO Christmas Event 2026: Jirachi 4 Star Raid Guide', 'https://youtu.be/fUGNjla7VjU?t=5'],
      ['PokeMMO Christmas Event 2026: Jirachi 5 Star Raid Guide', 'https://youtu.be/e9xBIftGLiY'],
      ['Jirachi 5★', 'https://app.notion.com/p/Jirachi-5-448f878d8d46801cb54bc2b66a2cfc48'],
      ['Tabla actualizada de Dream chaser', 'https://i0.hdslb.com/bfs/new_dyn/9ce6dfdb08b016c5c03e3899d704e35f263205397.jpg'],
      ['Grabación de la victoria', 'https://www.bilibili.com/video/BV1fd2Bz3Eg2/?t=1061'],
    ]);
    for (const link of links) {
      expect(link.textContent?.trim()).toBeTruthy();
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('se abre en una nueva pestaña');
      expect(link.querySelector('.source-contribution')).toBeNull();
    }
  });

  it('presenta una única sección de fuentes al final de cada guía Speedrun', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const paths of [
      ['/compendio/pve/speedrun/preparacion'],
      ['/compendio/pve/speedrun-kanto', '/compendio/pve/speedrun-kanto/lavanda-azulona', '/compendio/pve/speedrun-kanto/fucsia-azafran', '/compendio/pve/speedrun-kanto/canela-liga', '/compendio/pve/speedrun-kanto/siete-islas', '/compendio/pve/speedrun-kanto/zafiro-team-rocket'],
    ]) {
      for (const [index, path] of paths.entries()) {
        await harness.navigateByUrl(path + (index === paths.length - 1 ? '#fuentes' : ''));
        const page = harness.routeNativeElement!;
        const footers = page.querySelectorAll('footer#fuentes');
        expect(footers).toHaveLength(index === paths.length - 1 ? 1 : 0);
        if (footers.length) {
          expect(footers[0].querySelectorAll('h2')).toHaveLength(1);
          expect(footers[0].querySelector('h2')?.textContent?.trim()).toBe('Fuentes');
          const links = Array.from(footers[0].querySelectorAll('li > a')).map(a => a.getAttribute('href'));
          expect(links.length).toBeGreaterThan(0);
          expect(new Set(links).size).toBe(links.length);
          expect(TestBed.inject(Router).url).toBe(path + '#fuentes');
        }
      }
    }
  }, 20000);

  it('agrupa las 17 referencias de Kanto en 12 sitios sin perder destinos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pve/speedrun-kanto/zafiro-team-rocket#fuentes');
    const footer = harness.routeNativeElement!.querySelector('footer#fuentes')!;
    expect(footer.querySelectorAll('h2')).toHaveLength(1);
    expect(footer.querySelectorAll('h3, ul ul')).toHaveLength(0);
    const entries = Array.from(footer.querySelectorAll('ul > li'));
    expect(entries).toHaveLength(12);
    const links = Array.from(footer.querySelectorAll('li a'));
    expect(links).toHaveLength(17);
    expect(new Set(links.map(a => a.getAttribute('href'))).size).toBe(17);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('se abre en una nueva pestaña');
    }
    expect(entries.find(e => e.textContent?.includes('Foro oficial'))?.querySelectorAll('a')).toHaveLength(3);
    expect(entries.find(e => e.textContent?.includes('Guide Strats'))?.querySelectorAll('a')).toHaveLength(4);
    for (const credit of ['Biel', 'DoctorPBC', 'ReOcelot', 'Jaromaru', 'Lord RM', 'MightyBoxer']) expect(footer.textContent).toContain(credit);
  });

  it('conserva las excepciones de Fundamentos y Diccionario', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/compendio/pvp/fundamentos');
    expect(harness.routeNativeElement!.querySelector('#fuentes')).toBeNull();
    await harness.navigateByUrl('/compendio/pvp/diccionario');
    expect(harness.routeNativeElement!.querySelector('app-guide-sources')).toBeNull();
    expect(harness.routeNativeElement!.textContent).toContain('Fuentes y criterio editorial');
  });
});
