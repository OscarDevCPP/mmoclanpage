import type { Route, Routes } from '@angular/router';

interface GuideTopicLink { readonly id: string; readonly title: string; }

export interface GuideTopic extends GuideTopicLink {
  /** A chapter destination; absent for an anchor in a single-page guide. */
  readonly path?: string;
  /** Overrides only the table of contents inside a single-page guide. */
  readonly inPage?: (
    | { readonly groupOnly?: false; readonly children?: readonly GuideTopicLink[] }
    | { readonly groupOnly: true; readonly children: readonly [GuideTopicLink, ...GuideTopicLink[]] }
  ) & { readonly title?: string };
}

export interface GuideChapter {
  readonly slug: string;
  readonly title: string;
  readonly description?: string;
  readonly loadComponent: NonNullable<Route['loadComponent']>;
}

export interface GuideCatalogEntry {
  readonly topicsId: string;
  readonly title: string;
  readonly category: string;
  readonly path: string;
  readonly subtitle: string;
  readonly seoTitle?: string;
  readonly description?: string;
  readonly contents: readonly GuideTopic[];
  readonly loadComponent: NonNullable<Route['loadComponent']>;
  readonly chapters?: readonly GuideChapter[];
  readonly chapterRoot?: string;
  readonly firstChapterAtRoot?: boolean;
}

/** One catalog entry, with an explicit static route for every chapter. */
export function chapteredGuide(options: {
  readonly topicsId: string;
  readonly title: string;
  readonly category: string;
  readonly path: string;
  readonly subtitle: string;
  readonly description?: string;
  readonly firstChapterAtRoot?: boolean;
  readonly chapters: readonly [GuideChapter, ...GuideChapter[]];
}): GuideCatalogEntry {
  const { chapters, path, ...metadata } = options;
  if (!path.startsWith('/') || path.endsWith('/') || new Set(chapters.map(chapter => chapter.slug)).size !== chapters.length ||
      chapters.some(chapter => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(chapter.slug))) {
    throw new Error('Chapter guide paths and slugs must be unique, stable URL segments');
  }
  const contents = chapters.map((chapter, index) => ({ id: chapter.slug, title: chapter.title, path: options.firstChapterAtRoot && index === 0 ? path : `${path}/${chapter.slug}` }));
  return { ...metadata, path: contents[0].path, loadComponent: chapters[0].loadComponent, chapterRoot: path, chapters, contents };
}

export function guideRoutes(guides: readonly GuideCatalogEntry[]): Routes {
  return guides.flatMap(guide => {
    const description = guide.description ?? guide.subtitle;
    if (!guide.chapters || !guide.chapterRoot) {
      return [{ path: guide.path.slice(1), title: guide.seoTitle ?? `${guide.title} · El Compendio · Black Talon`, data: { description }, loadComponent: guide.loadComponent }];
    }
    const chapters = guide.chapters.map((chapter, index) => ({ title: chapter.title, path: guide.firstChapterAtRoot && index === 0 ? guide.chapterRoot! : `${guide.chapterRoot}/${chapter.slug}` }));
    return guide.chapters.map((chapter, index) => ({
      path: chapters[index].path.slice(1),
      title: `${chapter.title} · ${guide.title} · El Compendio · Black Talon`,
      data: { description: chapter.description ?? description, chapterPresentation: { guideTitle: guide.title, title: chapter.title, index }, chapterNavigation: { previous: chapters[index - 1], next: chapters[index + 1] } },
      loadComponent: chapter.loadComponent,
    }));
  });
}

export interface ChapterNavigation {
  readonly previous?: { readonly path: string; readonly title: string };
  readonly next?: { readonly path: string; readonly title: string };
}
