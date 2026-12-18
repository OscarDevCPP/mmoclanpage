import type { GuideBlock, GuideSection, InlineRun } from './guide-content';
import type { GuideReaderChapter, GuideReaderDefinition, GuideReaderPoint, GuideReaderEpisode } from './guide-reader-state';
import { kantoChapterDrafts, kantoFirstSources } from './kanto-speedrun-draft';
import { kantoPointIds } from './kanto-reader-ids';

/** Content fingerprint: insertion and reordering of other list items do not renumber this ID. */
function fingerprint(text: string): string {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
  return (hash >>> 0).toString(36);
}

/** Registry lookup key, not the persisted ID. */
export function kantoPointKey(sectionId: string, runs: readonly InlineRun[]): string {
  return `${sectionId}-${fingerprint(runs.map(run => run.text).join(''))}`;
}

/** Keep actions and their figures together; editorial context never becomes progress. */
export function kantoReaderPoints(sections: readonly GuideSection[], registry: Readonly<Record<string, string>> = kantoPointIds): readonly GuideReaderPoint[] {
  const points: { id: string; blocks: GuideBlock[]; before: GuideBlock[]; after: GuideBlock[]; sectionHeading?: GuideBlock }[] = [];
  const ids = new Set<string>();
  for (const section of sections) {
    let pending: GuideBlock[] = [];
    let heading: GuideBlock | undefined;
    let last: (typeof points)[number] | undefined;
    for (const block of section.blocks) {
      if (block.kind === 'heading' && !last) {
        heading = block;
      } else if (block.kind === 'list' && block.ordered) {
        block.items.forEach((item, index) => {
          const key = kantoPointKey(section.id, item.runs);
          const id = registry[key];
          if (!id) throw new Error(`Missing stable Kanto point ID for ${key}`);
          if (ids.has(id)) throw new Error(`Duplicate Kanto reader point: ${id}`);
          ids.add(id);
          last = { id, blocks: [{ ...block, id: `${id}-lista`, start: (block.start ?? 1) + index, items: [item] }], before: pending, after: [], sectionHeading: heading };
          points.push(last);
          pending = [];
        });
      } else if (block.kind === 'image' && last) {
        last.blocks.push(block);
      } else if (block.kind === 'heading') {
        pending.push(block);
      } else if (last) {
        last.after.push(block);
      } else {
        pending.push(block);
      }
    }
    if (pending.length) throw new Error(`Kanto section has unassociated context: ${section.id}`);
  }
  return points;
}

/** Episodes are an internal view over stable point IDs, never a new progress unit. */
export function kantoEpisodes(points: readonly GuideReaderPoint[]): readonly GuideReaderEpisode[] {
  const episodes: GuideReaderEpisode[] = [];
  let pending: string[] = [];
  const flush = () => { if (pending.length) { episodes.push({ id: pending[0], pointIds: pending }); pending = []; } };
  for (const point of points) {
    if (point.blocks.some(block => block.kind === 'image')) {
      flush(); pending.push(point.id); flush();
    } else {
      pending.push(point.id);
      if (pending.length === 3) flush();
    }
  }
  flush();
  return episodes;
}

const chapters: readonly GuideReaderChapter[] = kantoChapterDrafts.map((chapter, index) => {
  let points = kantoReaderPoints(chapter.sections);
  if (index === kantoChapterDrafts.length - 1 && points.length) {
    const last = points[points.length - 1];
    points = [...points.slice(0, -1), { ...last, after: [...(last.after ?? []), { kind: 'sources', id: 'fuentes-kanto', sources: kantoFirstSources }] }];
  }
  return { id: chapter.slug, title: chapter.title, points, episodes: kantoEpisodes(points) };
});

export const kantoReader: GuideReaderDefinition = {
  guideId: 'speedrun-kanto', modeId: 'speedrun', progressLabel: 'Progreso de Speedrun de Kanto', chapters,
};
