import { kantoChapterDrafts, kantoFirstSections, kantoLaterSections, kantoFirstSources } from './kanto-speedrun-draft';

describe('Borrador de capítulos de Kanto', () => {
  it('agrupa el recorrido en orden sin duplicar ni perder secciones', () => {
    expect(kantoChapterDrafts.map(chapter => chapter.slug)).toEqual([
      'paleta-carmin', 'lavanda-azulona', 'fucsia-azafran', 'canela-liga',
    ]);
    const ids = kantoChapterDrafts.flatMap(chapter => chapter.sections.map(section => section.id));
    expect(ids).toEqual([...kantoFirstSections, ...kantoLaterSections].map(section => section.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe('paleta-verde');
    expect(ids.at(-1)).toBe('liga');
  });

  it('presenta los mapas completos por planta con leyenda y procedencia', () => {
    const tunnel = kantoLaterSections.find(section => section.id === 'tunel-roca');
    const images = tunnel?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.src)).toEqual([
      'compendio/speedrun-kanto/tunel-mapa-1f.webp',
      'compendio/speedrun-kanto/tunel-mapa-b1f.webp',
    ]);
    images.forEach(image => {
      expect(image.alt).toContain('numerad');
      expect(image.caption).not.toContain('Poké Trainer Vault');
      expect(image.caption).toContain('1F');
      expect(image.caption).toContain('B1F');
    });
    expect(tunnel?.blocks.some(block => block.id === 'tunel-mapas-plantas')).toBe(false);
    const sources = kantoFirstSources.filter(source => source.href.startsWith('https://poketrainervault.com/') && source.title.startsWith('Mapas de ubicaciones'));
    expect(sources).toHaveLength(1);
    expect(sources[0].href).toBe('https://poketrainervault.com/fire-red-leaf-green/guides/locations/');
    expect(sources[0].contribution).toContain('Planos de las mazmorras');
    expect(sources[0].contribution).toContain('14 de diciembre de 2026');
    const steps = tunnel?.blocks.find(block => block.kind === 'list' && block.id === 'pasos-tunel');
    if (!steps || steps.kind !== 'list') throw new Error('Faltan pasos del Túnel Roca');
    const text = steps.items.map(item => item.runs.map(run => run.text).join('')).join(' ');
    for (const label of ['entrada norte en 1F', 'conexión 1 a B1F', 'conexión 1 en B1F', 'conexión 2 a 1F', 'conexión 2 en 1F', 'conexión 3 del noreste', 'conexión 3 en B1F', 'conexión 4 al norte a 1F', 'conexión 4 en 1F', 'salida sur']) expect(text).toContain(label);
  });

  it('sitúa los recortes de Silph junto a sus pasos con alt y procedencia', () => {
    const silph = kantoLaterSections.find(section => section.id === 'azafran-silph');
    const images = silph?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.src)).toEqual([
      'compendio/speedrun-kanto/silph-5-portal.webp',
      'compendio/speedrun-kanto/silph-5-corredor.webp',
      'compendio/speedrun-kanto/silph-3-portal.webp',
    ]);
    for (const image of images) {
      expect(image.alt).toContain('flecha');
      expect(image.caption).not.toContain('Guide Strats');
      expect(image.caption).not.toContain('14 de diciembre de 2026');
    }
  });
});
