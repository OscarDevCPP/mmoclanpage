import { NgTemplateOutlet } from '@angular/common';
import { Component, input, type TemplateRef } from '@angular/core';
import type { GuideBlock } from './guide-content';
import { pokemonSprite } from './pokemon-icons';

type RaidTextBlock = Extract<GuideBlock, { kind: 'paragraph' | 'list' }>;
type RaidStrategyBlock = Extract<GuideBlock, { kind: 'paragraph' | 'list' | 'heading' | 'disclosure' | 'raid-turns' }>;

type RaidLocation = { readonly region: string; readonly place: string; readonly hm?: string };
type RaidParagraph = Extract<RaidTextBlock, { kind: 'paragraph' }>;

export type RegionalRaid = {
  readonly name: string;
  readonly stars: 3 | 4 | 5;
  readonly openingLine?: string;
  readonly mechanicsIntro?: RaidParagraph;
  readonly mechanics?: readonly { readonly id: string; readonly trigger: string; readonly description: string }[];
  readonly requirements?: Extract<RaidTextBlock, { kind: 'list' }>;
  readonly advice: string | readonly [RaidStrategyBlock, ...RaidStrategyBlock[]];
} & (
  | { readonly locations: readonly RaidLocation[]; readonly locationInstruction?: never }
  | { readonly locationInstruction: RaidParagraph; readonly locations?: never }
);

@Component({
  selector: 'app-regional-raid-selector',
  imports: [NgTemplateOutlet],
  template: `
    <div class="selector">
      @if (intro(); as prompt) { <p><strong>{{ prompt }}</strong></p> }
      <div class="bosses" role="group" aria-label="Jefes de raid" [style.--raid-count]="raids().length">
        @for (raid of raids(); track raid.name + ':' + raid.stars) {
          <details #disclosure class="raid" [attr.data-boss]="raid.name" [attr.data-stars]="raid.stars" [attr.name]="'regional-raids-' + groupId()" (toggle)="revealOpenRaid(disclosure, title)">
            <summary #title>
              <span class="portrait" aria-hidden="true">
                @if (sprite(raid.name); as url) { <img #image [src]="url" alt="" width="48" height="48" loading="lazy" referrerpolicy="no-referrer" (error)="image.hidden = true"> }
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="8"/><path d="M4 12h5.5m5 0H20"/><circle cx="12" cy="12" r="2.5"/>
                </svg>
              </span>
              <span class="raid-label">
                <strong>{{ raid.name }}</strong>
                <span class="raid-stars" role="img" [attr.aria-label]="raid.stars + ' estrellas'">
                  @for (slot of starSlots; track slot) {
                    @if (slot <= raid.stars) {
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                        <path d="m12 2 3 6.5 7 .9-5.2 5 1.4 7.1-6.2-3.5-6.2 3.5 1.4-7.1-5.2-5 7-.9z"/>
                      </svg>
                    }
                  }
                </span>
              </span>
              <svg class="chevron" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m3 6 5 5 5-5"/></svg>
            </summary>
            <div class="raid-card">
              @if (raid.openingLine; as line) {
                <p class="opening-line"><em>{{ line }}</em></p>
              }
              @if (raid.requirements; as requirements) {
                <h4>Requisitos de entrada</h4>
                <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: [requirements] }" />
              }
              <h4>Ubicaciones</h4>
              @if (raid.locationInstruction; as instruction) {
                <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: [instruction] }" />
              } @else {
                <ul class="locations">@for (location of raid.locations; track location.region) {
                  <li><strong>{{ location.region }}:</strong> {{ location.place }}@if (location.hm; as hm) {<span> — {{ hm }}</span>}.</li>
                }</ul>
              }
              @if (raid.mechanicsIntro || raid.mechanics?.length) {
                <h4>Mecánicas del jefe</h4>
                @if (raid.mechanicsIntro; as mechanicsIntro) {
                  <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: [mechanicsIntro] }" />
                }
                @if (raid.mechanics?.length) {
                  <ul class="mechanics">@for (mechanic of raid.mechanics; track mechanic.id) {
                    <li><strong>{{ mechanic.trigger }}:</strong> {{ mechanic.description }}</li>
                  }</ul>
                }
              }
              @if (typeof raid.advice === 'string') {
                <p class="advice"><strong>Consejo de combate:</strong> {{ raid.advice }}</p>
              } @else {
                <div class="advice strategy">
                  <h4>Estrategia</h4>
                  <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: raid.advice }" />
                </div>
              }
            </div>
          </details>
        }
      </div>
    </div>
  `,
  styles: `
    .selector { margin-block: 1em 1.5em; }
    .bosses {
      --raid-gap:.6rem;
      /* The full-width card spans every track; bound their count so it cannot activate extra columns. */
      --raid-share:calc((100% + var(--raid-gap)) / max(1, var(--raid-count)) - var(--raid-gap));
      display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, max(12.5rem, var(--raid-share))),1fr));
      gap:var(--raid-gap); align-items:start;
    }
    .raid { min-width:0; }
    .raid[open] { grid-row:1; grid-column:1 / -1; }
    summary {
      display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:.45rem;
      min-height:44px; padding:.45rem .55rem; background:var(--surface); border:2px solid var(--border);
      border-radius:.35rem; cursor:pointer; list-style:none;
    }
    summary::-webkit-details-marker { display:none; }
    summary:hover, .raid[open] > summary { border-color:var(--accent-text); }
    .portrait { display:grid; place-items:center; }
    .portrait img { object-fit:contain; image-rendering:pixelated; }
    .portrait img:not([hidden]) + svg { display:none; }
    .raid-label { display:grid; gap:.15rem; overflow-wrap:anywhere; }
    .raid-stars { display:flex; flex-wrap:wrap; gap:.12rem; color:var(--accent-text); }
    .raid-stars svg { width:.75em; height:.75em; }
    .chevron { color:var(--accent-text); transition:transform 140ms ease; }
    .raid[open] .chevron { transform:rotate(180deg); }
    .raid-card {
      padding:.75em clamp(.65rem, 3vw, 1rem); margin-block-start:.4em;
      border-inline-start:2px solid var(--accent-text); overflow-wrap:anywhere;
    }
    .opening-line { margin:0 0 .85em; }
    h4 { margin:0 0 .35em; font:700 1em/1.4 var(--font-body); }
    ul { margin:0 0 .85em; padding-inline-start:1.3em; }
    li { margin-block:.3em; }
    .advice { margin:0; padding-block-start:.6em; border-block-start:1px solid var(--border); }
    @media (prefers-reduced-motion: reduce) { .chevron { transition:none; } }
  `,
})
export class RegionalRaidSelector {
  readonly raids = input.required<readonly RegionalRaid[]>();
  readonly groupId = input.required<string>();
  readonly intro = input<string>();
  readonly renderBlocks = input.required<TemplateRef<{ $implicit: readonly RaidStrategyBlock[] }>>();
  protected readonly sprite = pokemonSprite;
  protected readonly starSlots = [1, 2, 3, 4, 5] as const;

  protected revealOpenRaid(disclosure: HTMLDetailsElement, summary: HTMLElement): void {
    if (disclosure.open) summary.scrollIntoView?.({ block: 'nearest', behavior: 'instant' });
  }
}
