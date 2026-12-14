import { Component } from '@angular/core';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import { kantoChapterDrafts, kantoFirstSources } from './kanto-speedrun-draft';
import type { GuideDefinition } from './guide-content';

const guide = (index: number): GuideDefinition => {
  const chapter = kantoChapterDrafts[index];
  const topics = [[], ['Túnel Roca', 'Escondite Rocket'], ['Silph Co.', 'Saffron,', 'How to get to Giovanni'], ['Mansión Pokémon', 'Calle Victoria', 'Victory Road']][index];
  const sources = kantoFirstSources.filter(source => source.title === 'Le Guide de Kanto' || source.title === 'Kanto Complete Walkthrough' || topics.some(topic => source.title.startsWith(topic)));
  return {
    title: GUIDE_CATALOG.speedrunKanto.title, category: 'PvE', path: index === 0 ? '/compendio/pve/speedrun-kanto' : `/compendio/pve/speedrun-kanto/${chapter.slug}`,
    subtitle: chapter.title,
    sections: chapter.sections,
    contents: chapter.sections.map(section => ({ id: section.id, title: section.blocks[0].kind === 'heading' ? section.blocks[0].runs[0].text : section.id })),
    footer: [{ kind: 'sources', id: 'fuentes-kanto', sources }],
  };
};

@Component({ selector: 'app-kanto-chapter-one', imports: [GuidePage], template: '<app-guide-page [guide]="guide" [chapterContents]="chapters" />' })
export class KantoChapterOne { readonly chapters = [0, 1, 2, 3].map(guide); readonly guide = this.chapters[0]; }
@Component({ selector: 'app-kanto-chapter-two', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterTwo { readonly guide = guide(1); }
@Component({ selector: 'app-kanto-chapter-three', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterThree { readonly guide = guide(2); }
@Component({ selector: 'app-kanto-chapter-four', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFour { readonly guide = guide(3); }
