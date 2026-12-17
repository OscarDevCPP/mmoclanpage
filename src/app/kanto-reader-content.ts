import type { GuideBlock, GuideSection, InlineRun } from './guide-content';
import type { GuideReaderChapter, GuideReaderDefinition, GuideReaderPoint } from './guide-reader-state';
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

/** Associate real figures/disclosures with the immediately preceding action, never as synthetic points. */
export function kantoReaderPoints(sections: readonly GuideSection[], registry: Readonly<Record<string, string>> = kantoPointIds): readonly GuideReaderPoint[] {
  const points: { id: string; blocks: GuideBlock[] }[] = [];
  const ids = new Set<string>();
  for (const section of sections) {
    let prefix: GuideBlock[] = [];
    let last: { id: string; blocks: GuideBlock[] } | undefined;
    for (const block of section.blocks) {
      if (block.kind === 'list' && block.ordered) {
        block.items.forEach((item, index) => {
          const key = kantoPointKey(section.id, item.runs);
          const id = registry[key];
          if (!id) throw new Error(`Missing stable Kanto point ID for ${key}`);
          if (ids.has(id)) throw new Error(`Duplicate Kanto reader point: ${id}`);
          ids.add(id);
          last = { id, blocks: [...prefix, { ...block, id: `${id}-lista`, start: (block.start ?? 1) + index, items: [item] }] };
          points.push(last);
          prefix = [];
        });
      } else if (last) {
        last.blocks.push(block);
      } else {
        prefix.push(block);
      }
    }
    if (prefix.length) throw new Error(`Kanto section has no ordered actions: ${section.id}`);
  }
  return points;
}

const chapters: readonly GuideReaderChapter[] = kantoChapterDrafts.map((chapter, index) => {
  const points = kantoReaderPoints(chapter.sections);
  if (index !== kantoChapterDrafts.length - 1 || !points.length) return { id: chapter.slug, title: chapter.title, points };
  const last = points[points.length - 1];
  return { id: chapter.slug, title: chapter.title, points: [...points.slice(0, -1), { ...last, blocks: [...last.blocks, { kind: 'sources', id: 'fuentes-kanto', sources: kantoFirstSources }] }] };
});

export const kantoReader: GuideReaderDefinition = {
  guideId: 'speedrun-kanto', modeId: 'speedrun', progressLabel: 'Progreso de Speedrun de Kanto', chapters,
};
