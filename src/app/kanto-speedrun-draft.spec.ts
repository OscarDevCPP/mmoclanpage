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
    const transitions = [
      ['Conexión 1', 'entrada norte de 1F', 'B1F'],
      ['Conexión 2', 'conexión 1 en B1F', '1F'],
      ['Conexión 3', 'conexión 2 en 1F', 'B1F'],
      ['Conexión 4', 'conexión 3 en B1F', '1F', 'salida sur'],
    ];
    images.forEach((image, index) => {
      expect(image.alt).toContain('flecha');
      transitions[index].forEach(label => expect(image.caption).toContain(label));
      expect(image.caption).toContain('Guide Strats');
    });
    const maps = tunnel?.blocks.find(block => block.kind === 'paragraph' && block.id === 'tunel-mapas-plantas');
    if (!maps || maps.kind !== 'paragraph') throw new Error('Faltan enlaces a los mapas por planta');
    const links = maps.runs.flatMap(run => run.marks.filter(mark => mark.kind === 'link').map(mark => ({ text: run.text, href: mark.href })));
    expect(links).toEqual([
      { text: 'planta 1F', href: 'https://poketrainervault.com/images/frlg/maps/Rock_Tunnel_1F.webp' },
      { text: 'sótano B1F', href: 'https://poketrainervault.com/images/frlg/maps/Rock_Tunnel_B1F.webp' },
    ]);
    const steps = tunnel?.blocks.find(block => block.kind === 'list' && block.id === 'pasos-tunel');
    if (!steps || steps.kind !== 'list') throw new Error('Faltan pasos del Túnel Roca');
    const text = steps.items.map(item => item.runs.map(run => run.text).join('')).join(' ');
    for (const label of ['entrada norte en 1F', 'conexión 1 a B1F', 'conexión 1 en B1F', 'conexión 2 del noroeste a 1F', 'conexión 2 en 1F', 'conexión 3 del noreste', 'conexión 3 en B1F', 'conexión 4 al norte a 1F', 'conexión 4 en 1F', 'salida sur']) expect(text).toContain(label);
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
