import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, input, output, signal, TemplateRef, viewChild } from '@angular/core';
import { readReaderPosition, readerPercent, readerPositions, resolveReaderPosition, saveReaderPosition, type GuideReaderDefinition, type GuideReaderPosition } from './guide-reader-state';
import type { GuideBlock } from './guide-content';

/** The host supplies its existing block renderer; the reader never duplicates editorial content. */
@Component({
  selector: 'app-guide-reader',
  imports: [NgTemplateOutlet],
  templateUrl: './guide-reader.html',
  styleUrl: './guide-reader.css',
  host: { '(window:scroll)': 'measure()', '(window:resize)': 'measure()', '(document:keydown)': 'keyboard($event)', '[attr.data-transition]': 'transition()' },
})
export class GuideReader {
  readonly guide = input.required<GuideReaderDefinition>();
  readonly blockTemplate = input.required<TemplateRef<{ $implicit: readonly GuideBlock[] }>>();
  /** Explicit destination beats saved progress. Null means ordinary entry. */
  readonly destinationId = input<string | null>(null);
  readonly finished = output<string>();
  readonly ready = output<string | null>();
  protected readonly positions = computed(() => readerPositions(this.guide()));
  protected readonly selectedId = signal<string | null>(null);
  protected readonly current = computed(() => this.positions().find(p => p.point.id === this.selectedId()) ?? null);
  protected readonly activeEpisode = computed(() => {
    const active = this.current();
    return active?.chapter.episodes?.find(episode => episode.pointIds.includes(active.point.id)) ?? null;
  });
  protected readonly visiblePoints = computed(() => {
    const active = this.current();
    const episode = this.activeEpisode();
    return active ? active.chapter.points.filter(point => !episode || episode.pointIds.includes(point.id)) : [];
  });
  protected readonly percent = computed(() => readerPercent(this.current()));
  protected readonly menuOpen = signal(false);
  protected readonly transition = signal<'entry' | 'point' | 'episode' | 'chapter'>('entry');
  protected readonly headerBottom = signal(0);
  protected readonly veilTop = signal(0);
  protected readonly veilBottom = signal(0);
  protected readonly railVeilHeight = signal(0);
  protected readonly railVeilTop = signal(0);
  protected readonly railVeilLeft = signal(0);
  protected readonly railVeilWidth = signal(0);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly destroy = inject(DestroyRef);
  private readonly view = this.document.defaultView;
  private frame = 0;
  private observer: ResizeObserver | null = null;
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  constructor() {
    afterNextRender(() => {
      if (this.destroy.destroyed) return;
      const positions = this.positions();
      const saved = this.destinationId() == null ? readReaderPosition(this.storage(), this.guide(), positions) : null;
      const selected = resolveReaderPosition(positions, this.destinationId(), saved);
      this.selectedId.set(selected?.point.id ?? null);
      this.ready.emit(selected?.point.id ?? null);
      if (selected) this.arrange(false);
    });
    this.destroy.onDestroy(() => { if (this.frame) this.view?.cancelAnimationFrame(this.frame); this.observer?.disconnect(); });
  }

  /** Start is an explicit reader action, separate from passive restoration. */
  start(): void { const first = this.positions()[0]; if (first) this.select(first); }
  protected previous(): void { const p = this.current(); if (p && p.index > 0) this.select(this.positions()[p.index - 1]); }
  protected next(): void {
    const p = this.current();
    if (!p) return;
    if (p.index === p.total - 1) { this.finished.emit(p.point.id); return; }
    this.select(this.positions()[p.index + 1]);
  }
  protected selectChapter(id: string): void {
    const p = this.positions().find(position => position.chapter.id === id);
    if (p) this.select(p);
    this.menuOpen.set(false);
  }
  protected selectEpisode(pointId: string): void {
    const position = this.positions().find(item => item.point.id === pointId);
    if (position) this.select(position);
    this.menuOpen.set(false);
  }
  private select(position: GuideReaderPosition): void {
    const previous = this.current();
    const episode = (p: GuideReaderPosition) => p.chapter.episodes?.find(item => item.pointIds.includes(p.point.id))?.id;
    this.transition.set(!previous ? 'entry' : previous.chapter.id !== position.chapter.id ? 'chapter' : episode(previous) !== episode(position) ? 'episode' : 'point');
    this.selectedId.set(position.point.id);
    saveReaderPosition(this.storage(), this.guide(), position);
    this.arrange(true);
  }
  protected keyboard(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.menuOpen() && !event.defaultPrevented) {
      event.preventDefault(); this.menuOpen.set(false); this.menuButton()?.nativeElement.focus(); return;
    }
    if (!this.current() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, button, a, [contenteditable="true"]')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.previous(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.next(); }
  }
  private storage(): Storage | null {
    try { return this.view?.localStorage ?? null; } catch { return null; }
  }
  private arrange(focus: boolean): void {
    if (!this.view) return;
    if (this.frame) this.view.cancelAnimationFrame(this.frame);
    this.frame = this.view.requestAnimationFrame(() => {
      this.frame = 0;
      const target = this.host.querySelector<HTMLElement>('[data-reader-active="true"]');
      if (!target) return;
      this.measure();
      this.observer?.disconnect();
      if (typeof ResizeObserver !== 'undefined') {
        this.observer = new ResizeObserver(() => this.measure());
        this.observer.observe(target);
      }
      const rect = target.getBoundingClientRect();
      const rail = this.host.querySelector<HTMLElement>('.reader-rail')?.getBoundingClientRect();
      const availableBottom = rail && rail.top > 0 && rail.top < this.view!.innerHeight ? rail.top : this.view!.innerHeight;
      const progress = this.host.querySelector<HTMLElement>('.reader-progress')?.getBoundingClientRect();
      const topLimit = Math.max(this.headerBottom(), progress?.bottom ?? 0);
      if (rect.bottom <= topLimit || rect.top >= availableBottom) {
        target.scrollIntoView({ block: 'start', behavior: this.view!.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
      if (focus) target.focus({ preventScroll: true });
      this.measure();
    });
  }
  protected measure(): void {
    const header = this.document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect();
    this.headerBottom.set(header && header.top <= 0 && header.bottom > 0 ? header.bottom : 0);
    const target = this.host.querySelector<HTMLElement>('[data-reader-active="true"]');
    if (!target || !this.view) return;
    const rect = target.getBoundingClientRect();
    const height = this.view.innerHeight;
    const rail = this.host.querySelector<HTMLElement>('.reader-rail')?.getBoundingClientRect();
    const buttons = this.host.querySelector<HTMLElement>('.reader-buttons')?.getBoundingClientRect();
    const railTop = rail && rail.bottom >= height - 1 && rail.top < height ? Math.max(0, rail.top) : height;
    const overlapTop = Math.max(railTop, rect.top, 0);
    const overlapBottom = Math.min(height, rect.bottom);
    this.railVeilTop.set(overlapTop);
    this.railVeilHeight.set(Math.max(0, overlapBottom - overlapTop));
    const railArea = this.view.matchMedia?.('(min-width: 48rem)').matches ? buttons : rail;
    this.railVeilLeft.set(railArea?.left ?? 0);
    this.railVeilWidth.set(railArea?.width ?? 0);
    this.veilTop.set(Math.max(0, Math.min(height, Math.max(rect.top, this.headerBottom()))));
    this.veilBottom.set(Math.max(0, Math.min(height, height - rect.bottom)));
  }
}
