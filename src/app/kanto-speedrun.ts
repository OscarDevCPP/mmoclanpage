import { Component } from '@angular/core';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import { kantoChapterDrafts, kantoFirstSources, kantoGuideStratsSources } from './kanto-speedrun-draft';
import type { GuideDefinition } from './guide-content';

const guide = (index: number): GuideDefinition => {
  const chapter = kantoChapterDrafts[index];
  const sections: GuideDefinition['sections'] = index === 3 ? [...chapter.sections, { id: 'fuentes', blocks: [{ kind: 'heading', id: 'fuentes-anteriores-titulo', level: 2, role: 'section', runs: [{ text: 'Fuentes', marks: [] }] }, { kind: 'paragraph', id: 'fuentes-anteriores-enlace', runs: [{ text: 'Consulta la lista completa de fuentes en el capítulo final.', marks: [{ kind: 'link', href: '/compendio/pve/speedrun-kanto/zafiro-team-rocket', fragment: 'fuentes' }] }] }] }] : chapter.sections;
  return {
    title: GUIDE_CATALOG.speedrunKanto.title, category: 'PvE', path: index === 0 ? '/compendio/pve/speedrun-kanto' : `/compendio/pve/speedrun-kanto/${chapter.slug}`,
    subtitle: chapter.title,
    sections,
    contents: sections.map(section => ({ id: section.id, title: section.blocks[0].kind === 'heading' ? section.blocks[0].runs[0].text : section.id })),
    footer: index === kantoChapterDrafts.length - 1 ? [
      { kind: 'sources', id: 'fuentes-kanto', sources: kantoFirstSources },
      { kind: 'heading', id: 'fuentes-guide-strats-titulo', level: 3, role: 'subsection', runs: [{ text: 'ReOcelot (Guide Strats)', marks: [] }] },
      { kind: 'list', id: 'fuentes-guide-strats', ordered: false, items: kantoGuideStratsSources.map((source, i) => ({
        id: `fuente-guide-strats-${i}`, runs: [
          { text: source.title, marks: [{ kind: 'link', href: source.href }, { kind: 'italic' }] },
          { text: `, consultado: ${source.consulted} — ${source.contribution}`, marks: [] },
        ],
      })) },
    ] : undefined,
  };
};

@Component({ selector: 'app-kanto-chapter-one', imports: [GuidePage], template: '<app-guide-page [guide]="guide" [chapterContents]="chapters" />' })
export class KantoChapterOne { readonly chapters = [0, 1, 2, 3, 4, 5].map(guide); readonly guide = this.chapters[0]; }
@Component({ selector: 'app-kanto-chapter-two', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterTwo { readonly guide = guide(1); }
@Component({ selector: 'app-kanto-chapter-three', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterThree { readonly guide = guide(2); }
@Component({ selector: 'app-kanto-chapter-four', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFour { readonly guide = guide(3); }

@Component({ selector: 'app-kanto-chapter-five', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFive { readonly guide = guide(4); }
@Component({ selector: 'app-kanto-chapter-six', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterSix { readonly guide = guide(5); }
