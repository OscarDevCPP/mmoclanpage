import { describe, expect, it, vi } from 'vitest';
import { readReaderPosition, readerPercent, readerPositions, readerStorageKey, resolveReaderPosition, saveReaderPosition, type GuideReaderDefinition } from './guide-reader-state';

const guide: GuideReaderDefinition = {
  guideId: 'una.guía', modeId: 'modo/rápido', progressLabel: 'Progreso', chapters: [
    { id: 'uno', title: 'Uno', points: [
      { id: 'a', blocks: [{ kind: 'paragraph', id: 'texto', runs: [{ text: 'Texto', marks: [] }] }] },
      { id: 'b', blocks: [] },
    ] },
    { id: 'dos', title: 'Dos', points: [{ id: 'c', blocks: [] }] },
  ],
};

describe('guide reader state', () => {
  it('flattens points in chapter order, with one-based global progress', () => {
    const positions = readerPositions(guide);
    expect(positions.map(p => [p.chapter.id, p.point.id, readerPercent(p)])).toEqual([
      ['uno', 'a', 33], ['uno', 'b', 67], ['dos', 'c', 100],
    ]);
    expect(readerPercent(null)).toBe(0);
    expect(readerPercent({ ...positions[0], index: 998, total: 1000 })).toBe(99);
    expect(readerPositions({ ...guide, chapters: [] })).toEqual([]);
  });

  it('rejects ambiguous or empty IDs', () => {
    expect(() => readerPositions({ ...guide, guideId: '' })).toThrow();
    expect(() => readerPositions({ ...guide, chapters: [guide.chapters[0], guide.chapters[0]] })).toThrow();
    expect(() => readerPositions({ ...guide, chapters: [{ ...guide.chapters[0], points: [guide.chapters[0].points[0], guide.chapters[0].points[0]] }] })).toThrow();
  });

  it('separates guide and mode and persists only the current point ID', () => {
    expect(readerStorageKey(guide)).not.toBe(readerStorageKey({ ...guide, modeId: 'otro' }));
    expect(readerStorageKey({ guideId: 'a.b', modeId: 'c' })).not.toBe(readerStorageKey({ guideId: 'a', modeId: 'b.c' }));
    const storage = { getItem: vi.fn(() => 'b'), setItem: vi.fn() };
    const positions = readerPositions(guide);
    expect(readReaderPosition(storage, guide, positions)?.point.id).toBe('b');
    expect(storage.setItem).not.toHaveBeenCalled();
    saveReaderPosition(storage, guide, positions[2]);
    expect(storage.setItem).toHaveBeenCalledWith(readerStorageKey(guide), 'c');
  });

  it('handles absent, outdated and inaccessible storage and explicit destinations', () => {
    const positions = readerPositions(guide);
    const blocked = { getItem: () => { throw Error('blocked'); }, setItem: () => { throw Error('blocked'); } };
    expect(readReaderPosition(null, guide, positions)).toBeNull();
    expect(readReaderPosition(blocked, guide, positions)).toBeNull();
    expect(readReaderPosition({ ...blocked, getItem: () => 'obsolete' }, guide, positions)).toBeNull();
    expect(() => saveReaderPosition(blocked, guide, positions[0])).not.toThrow();
    expect(resolveReaderPosition(positions, 'a', positions[2])).toBe(positions[0]);
    expect(resolveReaderPosition(positions, 'obsolete', positions[2])).toBeNull();
    expect(resolveReaderPosition(positions, null, positions[2])).toBe(positions[2]);
  });
});
