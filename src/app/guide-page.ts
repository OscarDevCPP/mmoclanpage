import { GuideSources } from './guide-sources/guide-sources';
import { itemIcon } from './pokemon-icons';
import { WinterImage } from './winter-image';
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal, TemplateRef, viewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BreedingSimulator } from './breeding-simulator';
import { RegionalRaidSelector } from './regional-raid-selector';
import { RaidTurns } from './raid-turns';
import { PokemonBuildCard } from './pokemon-build';
import type { GuideBlock, GuideDefinition, GuideHeadingRole, GuideNoteTone, HeadingAdornment } from './guide-content';
import type { InlineRun } from './guide-content';
import type { ChapterNavigation } from './guide-routing';

export function popupPosition(anchor: DOMRect, popup: DOMRect, width: number, height: number, headerBottom: number) {
  const gap = 8;
  const topLimit = Math.max(gap, headerBottom + gap);
  const bottomLimit = Math.max(topLimit, height - gap);
  const below = anchor.bottom + gap;
  const above = anchor.top - gap - popup.height;
  const top = below + popup.height <= bottomLimit ? below : above >= topLimit ? above : Math.max(topLimit, bottomLimit - popup.height);
  const left = Math.max(gap, Math.min(anchor.left, width - gap - popup.width));
  return { top, left };
}

@Component({
  selector: 'app-guide-page',
  exportAs: 'guidePage',
  imports: [GuideSources, WinterImage, NgTemplateOutlet, RouterLink, PokemonBuildCard, BreedingSimulator, RaidTurns, RegionalRaidSelector],
  host: { '(document:click)': 'outside($event)', '(document:focusin)': 'focusChanged($event)', '(document:keydown.escape)': 'escape()', '(window:scroll)': 'reposition()', '(window:resize)': 'reposition()' },
  templateUrl: './guide-page.html',
  styleUrl: './guide-page.css',
})
export class GuidePage {
  private readonly noteLabels: Record<GuideNoteTone, string> = {
    info: 'Información', recommendation: 'Recomendación', trick: 'Truco', warning: 'Precaución',
  };
  protected noteLabel(tone: GuideNoteTone): string { return this.noteLabels[tone]; }
  protected headingClasses(role: GuideHeadingRole, adornment?: HeadingAdornment): string {
    return adornment ? `heading--${role} ${adornment}` : `heading--${role}`;
  }
  /** The same renderer can be placed in a reader without copying blocks or markup. */
  readonly blockRenderer = viewChild<TemplateRef<{ $implicit: readonly GuideBlock[] }>>('readerBlocks');
  /** Keep only the block templates mounted, without creating the ordinary article. */
  readonly rendererOnly = input(false);
  readonly guide = input.required<GuideDefinition>();
  readonly chapterContents = input<readonly GuideDefinition[]>([]);
  protected readonly chapterPresentation = inject(ActivatedRoute).snapshot.data['chapterPresentation'] as { readonly guideTitle: string; readonly title: string; readonly index: number } | undefined;
  protected readonly chapterNavigation = inject(ActivatedRoute).snapshot.data['chapterNavigation'] as ChapterNavigation | undefined;
  readonly openTerm = signal<string | null>(null);
  private openTrigger: HTMLButtonElement | null = null;
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  itemIcon(run: InlineRun): string | undefined {
    return run.marks.some(mark => mark.kind === 'item-icon') ? itemIcon(run.text) : undefined;
  }
  term(run: InlineRun): string | undefined {
    return run.marks.find(mark => mark.kind === 'glossary')?.term;
  }
  toggle(term: string, trigger: HTMLButtonElement) {
    if (this.openTerm() === term) { this.dismiss(); return; }
    this.openTerm.set(term);
    this.openTrigger = trigger;
    this.schedulePosition(term, trigger);
  }
  reposition() {
    const term = this.openTerm();
    if (!term) return;
    if (this.openTrigger) this.schedulePosition(term, this.openTrigger);
  }
  private schedulePosition(term: string, trigger: HTMLButtonElement) {
    const view = this.hostElement.ownerDocument.defaultView;
    view?.requestAnimationFrame(() => {
      if (this.openTerm() !== term || !trigger.isConnected) return;
      const popup = this.hostElement.ownerDocument.getElementById(this.definitionId(term));
      if (!popup) return;
      const header = this.hostElement.ownerDocument.querySelector<HTMLElement>('.site-header');
      const headerRect = header?.getBoundingClientRect();
      const headerBottom = headerRect && headerRect.top <= 0 && headerRect.bottom > 0 ? headerRect.bottom : 0;
      const anchor = trigger.getBoundingClientRect();
      if (anchor.bottom <= headerBottom || anchor.top >= view.innerHeight || anchor.right <= 0 || anchor.left >= view.innerWidth) {
        this.dismiss();
        return;
      }
      popup.style.maxHeight = `${Math.max(0, view.innerHeight - Math.max(8, headerBottom + 8) - 8)}px`;
      const position = popupPosition(anchor, popup.getBoundingClientRect(), view.innerWidth, view.innerHeight, headerBottom);
      popup.style.left = `${position.left}px`;
      popup.style.top = `${position.top}px`;
      popup.style.visibility = 'visible';
    });
  }
  dismiss() { this.openTerm.set(null); this.openTrigger = null; }
  focusChanged(event: FocusEvent) {
    const term = this.openTerm();
    if (!term) return;
    const target = event.target;
    if (target !== this.openTrigger) this.dismiss();
  }
  outside(event: MouseEvent) {
    if (!(event.target instanceof Element) || !event.target.closest('.glossary')) this.dismiss();
  }
  escape() {
    const term = this.openTerm();
    if (!term) return;
    const active = this.hostElement.ownerDocument.activeElement;
    if (active instanceof HTMLElement && active.closest('.glossary')) {
      this.openTrigger?.focus();
    }
    this.dismiss();
  }

  constructor() {
    const route = inject(ActivatedRoute);
    const router = inject(Router);
    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    // Angular suppresses its initial Scroll event during hydration. Restore only
    // an initial guide fragment after rendering; later navigation stays with Router.
    const initialFragment = router.lastSuccessfulNavigation() === null ? route.snapshot.fragment : null;
    afterNextRender(() => {
      if (!initialFragment || destroyRef.destroyed || route.snapshot.fragment !== initialFragment) return;
      const target = document.getElementById(initialFragment);
      if (target?.matches('section, .anchor-alias') && this.hostElement.contains(target)) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });
  }

  definitionId(term: string): string { return 'definition-' + encodeURIComponent(term); }

  href(run: InlineRun): string | undefined { return run.marks.find(mark => mark.kind === 'link')?.href; }
  fragment(run: InlineRun): string | undefined { return run.marks.find(mark => mark.kind === 'link')?.fragment; }
  has(run: InlineRun, kind: 'strong' | 'emphasis' | 'italic'): boolean { return run.marks.some(mark => mark.kind === kind); }
  language(run: InlineRun): string | null { return run.marks.find(mark => mark.kind === 'language')?.value ?? null; }
  date(run: InlineRun): string | undefined { return run.marks.find(mark => mark.kind === 'time')?.datetime; }
}
