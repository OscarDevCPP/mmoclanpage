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

  it('sitúa el esquema de Silph junto a sus pasos y conserva alt y crédito', () => {
    const silph = kantoLaterSections.find(section => section.id === 'azafran-silph');
    const image = silph?.blocks.find(block => block.kind === 'image' && block.id === 'silph-tercer-piso');
    expect(image?.kind).toBe('image');
    if (!image || image.kind !== 'image') throw new Error('Falta el esquema de Silph');
    expect(image.src).toBe('compendio/speedrun-kanto/silph-tercer-piso.svg');
    expect(image.alt).toContain('portal');
    expect(image.caption).toContain('Rojo Fuego');
    expect(image.caption).toContain('14 de diciembre de 2026');
  });
});
