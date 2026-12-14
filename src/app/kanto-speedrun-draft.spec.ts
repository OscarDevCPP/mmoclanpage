import { kantoChapterDrafts, kantoFirstSections, kantoLaterSections } from './kanto-speedrun-draft';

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

  it('presenta cuatro recortes ordenados de las escaleras con leyenda y procedencia', () => {
    const tunnel = kantoLaterSections.find(section => section.id === 'tunel-roca');
    const images = tunnel?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.src)).toEqual([1, 2, 3, 4].map(n => `compendio/speedrun-kanto/tunel-escalera-${n}.webp`));
    images.forEach((image, index) => {
      expect(image.alt).toContain('flecha');
      expect(image.caption).toContain(`${index + 1} de 4`);
      expect(image.caption).toContain('Guide Strats');
    });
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
      expect(image.caption).toContain('Guide Strats');
      expect(image.caption).toContain('14 de diciembre de 2026');
    }
  });
});
