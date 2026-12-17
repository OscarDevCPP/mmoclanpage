import { DOCUMENT } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { GuideReader } from './guide-reader';
import { kantoReader } from './kanto-reader-content';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import { kantoChapterDrafts, kantoFirstSources } from './kanto-speedrun-draft';
import type { GuideDefinition } from './guide-content';

export const kantoGuide = (index: number): GuideDefinition => {
  const chapter = kantoChapterDrafts[index];
  return {
    title: GUIDE_CATALOG.speedrunKanto.title, category: 'PvE', path: index === 0 ? '/compendio/pve/speedrun-kanto' : `/compendio/pve/speedrun-kanto/${chapter.slug}`,
    subtitle: chapter.title,
    sections: chapter.sections,
    contents: chapter.sections.map(section => ({ id: section.id, title: section.blocks[0].kind === 'heading' ? section.blocks[0].runs[0].text : section.id })),
    footer: index === kantoChapterDrafts.length - 1 ? [{ kind: 'sources', id: 'fuentes-kanto', sources: kantoFirstSources }] : undefined,
  };
};

@Component({
  selector: 'app-kanto-chapter-one', imports: [GuidePage, GuideReader],
  template: `
    @if (!reading()) {
      <button class="reader-play" type="button" aria-label="Iniciar lectura guiada" (click)="start()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16l12-8z"/></svg></button>
    }
    <app-guide-page #page="guidePage" [guide]="guide" [chapterContents]="chapters" [rendererOnly]="reading()" />
    @if (page.blockRenderer(); as renderer) {
      <div [hidden]="!reading()"><app-guide-reader [guide]="readerGuide" [blockTemplate]="renderer" [destinationId]="explicitFragment() ? '' : null" (ready)="restore($event)" (finished)="finish()" /></div>
    }
  `,
  styles: `.reader-play { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; color: var(--on-accent); background: var(--accent); border: 0; border-radius: .3rem; cursor: pointer; } .reader-play svg { width: 1.3rem; height: 1.3rem; fill: currentColor; }`,
})
export class KantoChapterOne {
  readonly chapters = [0, 1, 2, 3].map(kantoGuide);
  readonly guide = this.chapters[0];
  readonly readerGuide = kantoReader;
  readonly reading = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);
  readonly explicitFragment = signal(Boolean(this.route.snapshot.fragment));
  private readonly reader = viewChild(GuideReader);
  constructor() {
    this.route.fragment.pipe(takeUntilDestroyed()).subscribe(fragment => {
      this.explicitFragment.set(Boolean(fragment));
      if (fragment && this.guide.sections.some(section => section.id === fragment)) this.reading.set(false);
    });
  }
  restore(id: string | null): void {
    if (id && !this.explicitFragment()) this.reading.set(true);
    this.document.defaultView?.requestAnimationFrame(() => this.document.documentElement.removeAttribute('data-kanto-resuming'));
  }
  start(): void { this.reader()?.start(); this.reading.set(true); }
  finish(): void { this.reading.set(false); }
}
@Component({ selector: 'app-kanto-chapter-two', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterTwo { readonly guide = kantoGuide(1); }
@Component({ selector: 'app-kanto-chapter-three', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterThree { readonly guide = kantoGuide(2); }
@Component({ selector: 'app-kanto-chapter-four', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFour { readonly guide = kantoGuide(3); }
