import type { GuideBlock } from './guide-content';

/** A point is an editorial unit, not an automatically generated step. */
export interface GuideReaderPoint {
  readonly id: string;
  readonly blocks: readonly GuideBlock[];
  readonly before?: readonly GuideBlock[];
  readonly after?: readonly GuideBlock[];
  readonly sectionHeading?: GuideBlock;
}

export interface GuideReaderEpisode {
  readonly id: string;
  readonly pointIds: readonly string[];
}

export interface GuideReaderChapter {
  readonly id: string;
  readonly title: string;
  readonly points: readonly GuideReaderPoint[];
  readonly episodes?: readonly GuideReaderEpisode[];
}

export interface GuideReaderDefinition {
  readonly guideId: string;
  readonly modeId: string;
  readonly progressLabel: string;
  readonly chapters: readonly GuideReaderChapter[];
}

export interface GuideReaderPosition {
  readonly chapter: GuideReaderChapter;
  readonly point: GuideReaderPoint;
  /** Zero-based index in the entire guide. */
  readonly index: number;
  readonly total: number;
}

/** IDs must remain stable across editorial changes. Reject ambiguity rather than resuming at an arbitrary point. */
export function readerPositions(guide: GuideReaderDefinition): readonly GuideReaderPosition[] {
  const chapterIds = new Set<string>();
  const pointIds = new Set<string>();
  const points: { chapter: GuideReaderChapter; point: GuideReaderPoint }[] = [];
  if (!guide.guideId.trim() || !guide.modeId.trim()) throw new Error('Guide and mode IDs must not be empty');
  for (const chapter of guide.chapters) {
    if (!chapter.id.trim() || chapterIds.has(chapter.id)) throw new Error('Chapter IDs must be nonempty and unique');
    chapterIds.add(chapter.id);
    if (chapter.episodes) {
      const flattened = chapter.episodes.flatMap(episode => episode.pointIds);
      if (chapter.episodes.some(episode => !episode.id || !episode.pointIds.length) ||
          new Set(chapter.episodes.map(episode => episode.id)).size !== chapter.episodes.length ||
          flattened.length !== chapter.points.length || flattened.some((id, index) => id !== chapter.points[index].id)) {
        throw new Error(`Invalid episodes for ${chapter.id}`);
      }
    }
    for (const point of chapter.points) {
      if (!point.id.trim() || pointIds.has(point.id)) throw new Error('Point IDs must be nonempty and unique');
      pointIds.add(point.id);
      points.push({ chapter, point });
    }
  }
  return points.map((entry, index) => ({ ...entry, index, total: points.length }));
}

/** Global one-based ordinal; never display 100 before the final point. */
export function readerPercent(position: GuideReaderPosition | null): number {
  if (!position || position.total <= 0) return 0;
  if (position.index >= position.total - 1) return 100;
  return Math.min(99, Math.round(((position.index + 1) / position.total) * 100));
}

export function readerStorageKey(guide: Pick<GuideReaderDefinition, 'guideId' | 'modeId'>): string {
  const encode = (id: string) => encodeURIComponent(id).replaceAll('.', '%2E');
  return `black-talon.guide-reader.v1.${encode(guide.guideId)}.${encode(guide.modeId)}`;
}

/** Only these operations touch storage. Callers control browser/hydration timing and writes. */
export interface ReaderStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function readReaderPosition(storage: ReaderStorage | null, guide: GuideReaderDefinition, positions: readonly GuideReaderPosition[]): GuideReaderPosition | null {
  try {
    const id = storage?.getItem(readerStorageKey(guide));
    return positions.find(position => position.point.id === id) ?? null;
  } catch {
    return null;
  }
}

/** An explicit destination takes precedence, even when invalid: never silently resume elsewhere. */
export function resolveReaderPosition(positions: readonly GuideReaderPosition[], explicitId: string | null | undefined, saved: GuideReaderPosition | null): GuideReaderPosition | null {
  return explicitId != null ? positions.find(position => position.point.id === explicitId) ?? null : saved;
}

export function saveReaderPosition(storage: ReaderStorage | null, guide: GuideReaderDefinition, position: GuideReaderPosition): void {
  try { storage?.setItem(readerStorageKey(guide), position.point.id); } catch { /* Storage is optional. */ }
}
