import { kantoChapterDrafts, kantoFirstSections, kantoLaterSections, kantoFirstSources, kantoGuideStratsSources, kantoIslandSections } from './kanto-speedrun-draft';

describe('Borrador de capítulos de Kanto', () => {
  it('explica la roca aislada y el acceso directo a la cascada sin exigir el hielo', () => {
    const rubi = kantoIslandSections.find(section => section.id === 'rubi-celio')!;
    const rock = rubi.blocks.filter(block => block.kind === 'list').flatMap(block => block.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const phrase of ['una casilla a la derecha, no más', 'Rodéala por arriba', 'una o dos casillas hacia abajo', 'camino izquierdo']) expect(rock).toContain(phrase);
    const cave = kantoIslandSections.find(section => section.id === 'cueva-lorelei')!;
    const images = cave.blocks.filter(block => block.kind === 'image');
    expect(images.map(image => image.id)).toEqual(['cascada-entrada']);
    expect(images[0].alt).toContain('escalera 3');
    const lists = cave.blocks.filter(block => block.kind === 'list');
    expect(lists.map(list => list.start)).toEqual([undefined, 2]);
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const phrase of ['barco a Isla 4', 'Cueva Cascada (1)', 'Usa Surf', 'punto 2', 'usa Cascada', 'escalera 3', 'abertura del norte']) expect(text).toContain(phrase);
    expect(rock).toContain('Usa Fuerza');
    expect(text).not.toContain('si ya puedes');
    expect(text).not.toContain('zonas de hielo');
    expect(kantoGuideStratsSources.some(source => source.href === 'https://guidestrats.com/pokemon-frlg-sapphire/')).toBe(true);
  });

  it('mantiene instrucciones directas y condiciones materiales en el itinerario', () => {
    const text = JSON.stringify(kantoChapterDrafts);
    expect(text).not.toMatch(/presupone|equipo preparado|movimientos de campo ya aprendidos|Lleva Surf y Fuerza|Prepara Surf|Corte preparado|si ya puedes usarla/i);
    expect(text).toContain('acepta la invitación de Bill');
    expect(text).toContain('toma el barco desde Ciudad Carmín hasta Isla 1');
    expect(text).toContain('Si eliges una incorrecta, se reinician ambos interruptores');
    expect(text).toContain('Cuando puedas abrirla');
  });

  it('agrupa el recorrido en orden sin duplicar ni perder secciones', () => {
    expect(kantoChapterDrafts.map(chapter => chapter.slug)).toEqual([
      'paleta-carmin', 'lavanda-azulona', 'fucsia-azafran', 'canela-liga', 'siete-islas', 'zafiro-team-rocket',
    ]);
    const ids = kantoChapterDrafts.flatMap(chapter => chapter.sections.map(section => section.id));
    expect(ids).toEqual([...kantoFirstSections, ...kantoLaterSections, ...kantoIslandSections].map(section => section.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe('paleta-verde');
    expect(ids.at(-1)).toBe('islas-rocket');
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
      expect(image.caption).toBeUndefined();
    });
    expect(tunnel?.blocks.some(block => block.id === 'tunel-mapas-plantas')).toBe(false);
    const sources = kantoFirstSources.filter(source => source.href.startsWith('https://poketrainervault.com/') && source.title.startsWith('Mapas de ubicaciones'));
    expect(sources).toHaveLength(1);
    expect(sources[0].href).toBe('https://poketrainervault.com/fire-red-leaf-green/guides/locations/');
    expect(sources[0].contribution).toContain('Planos de las mazmorras');
    expect(sources[0].contribution).toContain('14 de diciembre de 2026');
    const lists = tunnel?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const label of ['entrada norte', 'escalera 1', 'escalera 2', 'escalera 3', 'escalera 4', 'salida sur', 'mismo número']) expect(text).toContain(label);
  });

  it('presenta las plantas de Monte Moon con las transiciones y salida', () => {
    const moon = kantoFirstSections.find(section => section.id === 'monte-moon');
    const images = moon?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.id)).toEqual(['moon-1f', 'moon-b1f', 'moon-b2f']);
    expect(images.every(image => image.alt)).toBe(true);
    const lists = moon?.blocks.filter(block => block.kind === 'list') ?? [];
    expect(lists.map(list => list.start)).toEqual([undefined, 2, 3, 4]);
    expect(moon?.blocks.slice(1).map(block => block.id)).toEqual(['pasos-moon', 'moon-1f', 'pasos-moon-sotano', 'moon-b1f', 'pasos-moon-fosiles', 'moon-b2f', 'pasos-moon-salida']);
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const expected of ['escalera 1', 'escalera 2', 'fósiles 3', 'escalera 4', 'salida 5', 'Ruta 4']) expect(text).toContain(expected);
    expect(text).not.toContain('dos escaleras');
  });

  it('sitúa cinco plantas de Silph con sus portales junto a los pasos', () => {
    const silph = kantoLaterSections.find(section => section.id === 'azafran-silph');
    const images = silph?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.id)).toEqual(['silph-5f', 'silph-9f', 'silph-3f', 'silph-7f', 'silph-11f', 'gimnasio-azafran']);
    expect(images.every(image => image.alt)).toBe(true);
    const lists = silph?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const label of ['portal 1', 'tarjeta magnética en 2', 'puerta 3', 'portal 4', 'portal 5', 'piso 11', 'Sabrina']) expect(text).toContain(label);
  });
  it('identifica las cuatro plantas y el orden de interruptores de la Mansión', () => {
    const mansion = kantoLaterSections.find(section => section.id === 'canela-mansion');
    const images = mansion?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.id)).toEqual(['mansion-1f', 'mansion-2f', 'mansion-3f', 'mansion-b1f']);
    const lists = mansion?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const label of ['hueco ancho de la izquierda', 'estatua 9', 'estatua 10', 'llave secreta en 11', 'estatua 10 y luego la 9', 'salida 12']) expect(text).toContain(label);
  });

  it('conserva Fuerza y el primer empuje de la roca de Calle Victoria', () => {
    const section = kantoLaterSections.find(item => item.id === 'verde-victoria');
    const lists = section?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    expect(text).toContain('usa Fuerza');
    const detail = section?.blocks.find(block => block.kind === 'disclosure' && block.id === 'victoria-empujes-texto');
    if (!detail || detail.kind !== 'disclosure') throw new Error('Faltan empujes en texto');
    const listDetail = detail.blocks.find(block => block.kind === 'list');
    if (!listDetail || listDetail.kind !== 'list') throw new Error('Falta la lista de empujes');
    const detailText = listDetail.items.flatMap(item => item.runs.map(run => run.text)).join(' ');
    expect(detailText).toContain('una casilla abajo, cinco a la derecha');
    expect(detailText).toContain('veintidós a la izquierda');
    expect(text).not.toContain('veintidós a la izquierda');
    for (const value of ['roca 3', 'roca 5', 'paso 6', 'roca 7', 'escalera 9', 'escalera 10', 'salida 11', 'solo el recorrido de cada roca']) expect(text).toContain(value);
    const images = section?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.id)).toEqual(['gimnasio-verde', 'victoria-1f', 'victoria-2f', 'victoria-3f']);
    expect(images.every(image => image.alt)).toBe(true);
  });
  it('conserva los paneles y conexiones del escondite Rocket', () => {
    const rocket = kantoLaterSections.find(section => section.id === 'azulona-rocket');
    const images = rocket?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(image => image.id)).toEqual(['rocket-b1f', 'rocket-b2f', 'rocket-b3f', 'rocket-b4f']);
    expect(images.every(image => image.alt)).toBe(true);
    const lists = rocket?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const label of ['panel 6', 'panel 2', 'paneles 4 y 5', 'misma escalera E', 'llave del ascensor', 'sótano 4', 'Scope Silph']) expect(text).toContain(label);
    expect(kantoFirstSources.filter(source => source.href === 'https://www.vgmaps.com/Atlas/GBA/index.htm')).toHaveLength(1);
  });
  it('conserva los dos corredores del S. S. Anne sin asumir que el barco se puede omitir', () => {
    const section = kantoFirstSections.find(item => item.id === 'carmin');
    expect(section?.blocks.filter(block => block.kind === 'image').map(block => block.id)).toEqual(['anne-1f', 'anne-2f', 'carmin-gimnasio']);
    const lists = section?.blocks.filter(block => block.kind === 'list') ?? [];
    expect(lists.map(list => list.start)).toEqual([undefined, 3, 4, 6]);
    expect(section?.blocks.slice(1).map(block => block.id)).toEqual(['pasos-carmin', 'anne-1f', 'pasos-carmin-capitan', 'anne-2f', 'pasos-carmin-gimnasio', 'carmin-gimnasio', 'pasos-carmin-medalla']);
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const part of ['S. S. Anne', 'escalera 1', 'acceso 2', 'tu rival', 'Usa Corte']) expect(text).toContain(part);
  });

  it('muestra las papeleras de Carmín sin imponer una pareja fija', () => {
    const section = kantoFirstSections.find(item => item.id === 'carmin');
    const image = section?.blocks.find(block => block.kind === 'image' && block.id === 'carmin-gimnasio');
    if (!image || image.kind !== 'image') throw new Error('Falta el plano de Carmín');
    expect(image.alt).toContain('papeleras');
    expect(image.caption).toBeUndefined();
    const steps = section?.blocks.find(block => block.kind === 'list' && block.id === 'pasos-carmin-gimnasio');
    if (!steps || steps.kind !== 'list') throw new Error('Faltan pasos de Carmín');
    const text = steps.items.flatMap(item => item.runs.map(run => run.text)).join(' ');
    expect(text).toContain('papelera inmediatamente contigua');
    expect(text).toContain('se reinician ambos interruptores');
    expect(text).toContain('busca de nuevo el primero');
    const source = kantoFirstSources.find(item => item.href === 'https://www.vgmaps.com/Atlas/GBA/index.htm');
    expect(source?.contribution).toContain('Lord RM');
    expect(source?.contribution).toContain('Jaromaru');
  });

  it('representa las siete plantas de la Torre y la escalera central', () => {
    const section = kantoLaterSections.find(item => item.id === 'torre-flauta');
    expect(section?.blocks.filter(block => block.kind === 'image').map(block => block.id)).toEqual(['tower-1f', 'tower-2f', 'tower-3f', 'tower-4f', 'tower-5f', 'tower-6f', 'tower-7f']);
    const lists = section?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    for (const part of ['escalera central 6', 'Scope Silph', 'señor Fuji', 'Poké Flauta']) expect(text).toContain(part);
  });

  it('mantiene el gimnasio de Fucsia sin exigir la recogida de MO', () => {
    const section = kantoLaterSections.find(item => item.id === 'fucsia-safari');
    const images = section?.blocks.filter(block => block.kind === 'image') ?? [];
    expect(images.map(block => block.id)).toEqual(['gimnasio-fucsia']);
    const lists = section?.blocks.filter(block => block.kind === 'list') ?? [];
    const text = lists.flatMap(list => list.items.flatMap(item => item.runs.map(run => run.text))).join(' ');
    expect(text).toContain('quinta medalla');
    expect(text).not.toContain('Zona Safari');
  });
  it('identifica los gimnasios sin mezclar rutas ni eliminar el retorno de Sabrina', () => {
    const textFor = (id: string, listId: string) => {
      const section = kantoLaterSections.find(item => item.id === id);
      const list = section?.blocks.find(block => block.kind === 'list' && block.id === listId);
      if (!list || list.kind !== 'list') throw new Error('Faltan pasos de gimnasio');
      return list.items.flatMap(item => item.runs.map(run => run.text)).join(' ');
    };
    expect(textFor('fucsia-safari', 'pasos-fucsia')).toContain('línea del 1 al 7');
    expect(textFor('azafran-silph', 'pasos-silph-sabrina')).toContain('sal de esa baldosa y vuelve a pisarla');
    expect(textFor('verde-victoria', 'pasos-victoria')).toContain('Pisa los paneles 1 y 2');
    expect(kantoFirstSources.filter(item => item.href === 'https://www.vgmaps.com/Atlas/GBA/index.htm')).toHaveLength(1);
  });
  it('ilustra Bosque Verde y usa Destello sin desvío de recogida', () => {
    const forest = kantoFirstSections.find(section => section.id === 'bosque-plateada');
    expect(forest?.blocks.some(block => block.kind === 'image' && block.id === 'bosque-verde')).toBe(true);
    const tunnel = kantoLaterSections.find(section => section.id === 'tunel-roca');
    const list = tunnel?.blocks.find(block => block.kind === 'list' && block.id === 'pasos-tunel');
    if (!list || list.kind !== 'list') throw new Error('Faltan pasos del túnel');
    const text = list.items.flatMap(item => item.runs.map(run => run.text)).join(' ');
    expect(text).toContain('Usa Destello');
    expect(text).not.toContain('MO Destello');
  });
});
