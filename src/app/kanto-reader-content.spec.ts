import { describe, expect, it } from 'vitest';
import { kantoPointKey, kantoReader, kantoReaderPoints } from './kanto-reader-content';
import { kantoPointIds } from './kanto-reader-ids';
import { readerPositions } from './guide-reader-state';
import { kantoChapterDrafts } from './kanto-speedrun-draft';

describe('Puntos del lector de Kanto', () => {
  it('conserva cada acción y plano sin crear puntos por imagen', () => {
    const positions = readerPositions(kantoReader);
    const sections = kantoChapterDrafts.flatMap(chapter => chapter.sections);
    const actions = sections.flatMap(section => section.blocks).filter(block => block.kind === 'list' && block.ordered).reduce((n, block) => n + (block.kind === 'list' ? block.items.length : 0), 0);
    const images = sections.flatMap(section => section.blocks).filter(block => block.kind === 'image');
    expect(positions).toHaveLength(actions);
    expect(positions.flatMap(position => position.point.blocks).filter(block => block.kind === 'image')).toEqual(images);
    expect(new Set(positions.map(position => position.point.id)).size).toBe(positions.length);
  });
  it('conserva el ID al actualizar la clave de una acción editada', () => {
    const section = kantoChapterDrafts[0].sections[0];
    const list = section.blocks.find(block => block.kind === 'list');
    if (!list || list.kind !== 'list') throw new Error('missing list');
    const original = list.items[0];
    const edited = { ...original, runs: [{ text: 'Texto editado.', marks: [] }] };
    const key = kantoPointKey(section.id, original.runs);
    const editedKey = kantoPointKey(section.id, edited.runs);
    const registry = { ...kantoPointIds, [editedKey]: kantoPointIds[key] };
    delete registry[key];
    const revised = { ...section, blocks: section.blocks.map(block => block === list ? { ...list, items: [edited, ...list.items.slice(1)] } : block) };
    expect(kantoReaderPoints([revised], registry)[0].id).toBe(kantoReaderPoints([section])[0].id);
  });
  it('mantiene identidad al reordenar acciones de una lista existente', () => {
    const section = kantoChapterDrafts[0].sections[0];
    const list = section.blocks.find(block => block.kind === 'list');
    if (!list || list.kind !== 'list') throw new Error('missing list');
    const reordered = { ...section, blocks: section.blocks.map(block => block === list ? { ...list, items: [...list.items].reverse() } : block) };
    expect(kantoReaderPoints([reordered]).map(point => point.id)).toEqual(kantoReaderPoints([section]).map(point => point.id).reverse());
  });
});
