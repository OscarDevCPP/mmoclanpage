import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, ElementRef, inject, Injector, input, signal, type TemplateRef } from '@angular/core';
import type { GuideBlock } from './guide-content';
import { pokemonSprite } from './pokemon-icons';

type RaidTextBlock = Extract<GuideBlock, { kind: 'paragraph' | 'list' }>;

export interface RegionalRaid {
  readonly name: string;
  readonly stars: 3 | 4;
  readonly locations: readonly { readonly region: string; readonly place: string; readonly hm?: string }[];
  readonly mechanics?: readonly { readonly id: string; readonly trigger: string; readonly description: string }[];
  readonly requirements?: Extract<RaidTextBlock, { kind: 'list' }>;
  readonly advice: string | readonly [RaidTextBlock, ...RaidTextBlock[]];
}

@Component({
  selector: 'app-regional-raid-selector',
  imports: [NgTemplateOutlet],
  template: `
    <div class="selector">
      @if (intro(); as prompt) { <p><strong>{{ prompt }}</strong></p> }
      @if (!current()) {
        <div class="bosses" role="group" aria-label="Jefes de raid" [animate.enter]="hasOpened() ? 'arrive' : ''" animate.leave="depart">
          @for (raid of raids(); track raid.name) {
            <button type="button" [attr.data-boss]="raid.name" (click)="select(raid.name)">
              <ng-container *ngTemplateOutlet="portrait; context: { $implicit: raid.name, size: 64 }" />
              <span>{{ raid.name }}</span><span>{{ raid.stars }} estrellas</span><span class="action">Ver ubicaciones</span>
            </button>
          }
        </div>
      } @else if (current(); as raid) {
        <div class="detail-layout" animate.enter="arrive" animate.leave="depart">
          <nav class="boss-rail" aria-label="Jefes de raid">
            @for (boss of raids(); track boss.name) {
              <button type="button" [attr.data-boss]="boss.name" [attr.aria-label]="boss.name" [attr.title]="boss.name" [attr.aria-pressed]="selected() === boss.name" (click)="select(boss.name)">
                <ng-container *ngTemplateOutlet="portrait; context: { $implicit: boss.name, size: 48 }" />
                <span>{{ boss.name }}</span>
                @if (selected() === boss.name) { <span aria-hidden="true">✓</span> }
              </button>
            }
          </nav>
          <div class="details">
            <button class="close" type="button" aria-label="Volver a la cuadrícula" title="Volver a la cuadrícula" (click)="close()">×</button>
            <div aria-live="polite">
              @for (card of [raid]; track card.name) {
                <div class="raid-card" animate.enter="arrive-card" animate.leave="depart">
                  <h4>
                    <span>{{ card.name }}</span>
                    <span class="raid-stars" role="img" [attr.aria-label]="card.stars + ' estrellas'">
                      @for (slot of starSlots; track slot) {
                        @if (slot <= card.stars) {
                          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                            <path d="m12 2 3 6.5 7 .9-5.2 5 1.4 7.1-6.2-3.5-6.2 3.5 1.4-7.1-5.2-5 7-.9z"/>
                          </svg>
                        }
                      }
                    </span>
                  </h4>
                  @if (card.requirements; as requirements) {
                    <h5>Requisitos de entrada</h5>
                    <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: [requirements] }" />
                  }
                  <h5>Ubicaciones</h5>
                  <ul class="locations">@for (location of card.locations; track location.region) {
                    <li><strong>{{ location.region }}:</strong> {{ location.place }}@if (location.hm; as hm) {<span> — {{ hm }}</span>}.</li>
                  }</ul>
                  @if (card.mechanics?.length) {
                    <h5>Mecánicas del jefe</h5>
                    <ul class="mechanics">@for (mechanic of card.mechanics; track mechanic.id) {
                      <li><strong>{{ mechanic.trigger }}:</strong> {{ mechanic.description }}</li>
                    }</ul>
                  }
                  @if (typeof card.advice === 'string') {
                    <p class="advice"><strong>Consejo de combate:</strong> {{ card.advice }}</p>
                  } @else {
                    <div class="advice strategy">
                      <h5>Estrategia</h5>
                      <ng-container *ngTemplateOutlet="renderBlocks(); context: { $implicit: card.advice }" />
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
    <ng-template #portrait let-name let-size="size">
      @if (sprite(name); as url) { <img #image [src]="url" alt="" [width]="size" [height]="size" loading="lazy" referrerpolicy="no-referrer" (error)="image.hidden = true"> }
      <svg viewBox="0 0 24 24" [attr.width]="size" [attr.height]="size" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="8"/><path d="M4 12h5.5m5 0H20"/><circle cx="12" cy="12" r="2.5"/>
      </svg>
    </ng-template>`,
  styles: [`
    .selector { margin-block: 1em 1.5em; }
    .bosses.depart, .detail-layout.depart, .raid-card.depart { position:absolute; width:100%; pointer-events:none; }
    .selector, .details { position:relative; }
    .arrive, .arrive-card { animation: reveal 180ms ease-out both; }
    .depart { animation: conceal 140ms ease-in both; }
    @keyframes reveal { from { opacity:0; transform:translateY(4px); } }
    @keyframes conceal { to { opacity:0; transform:translateY(-4px); } }
    @media (prefers-reduced-motion: reduce) { .arrive, .arrive-card, .depart { animation-duration:1ms; } }
    .bosses { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, 9em),1fr)); gap:.6rem; }
    button {
      display:flex; flex-direction:column; align-items:center; gap:.12rem; padding:.6em .45em;
      font:inherit; color:var(--text); background:var(--surface); border:2px solid var(--muted);
      border-radius:.35rem; cursor:pointer; min-height:44px; overflow-wrap:anywhere;
    }
    button[aria-pressed=true] { border-color:var(--accent-text); box-shadow:inset 0 0 0 1px var(--accent-text); }
    button span:first-of-type { font-weight:700; }
    .action { color:var(--accent-text); font-size:.85em; text-decoration:underline; text-underline-offset:.16em; }
    img { object-fit:contain; image-rendering:pixelated; }
    img:not([hidden]) + svg { display:none; }
    .detail-layout { display:grid; grid-template-columns:minmax(0, 1fr); gap:.75rem; align-items:start; }
    .boss-rail { display:flex; flex-wrap:wrap; gap:.4rem; min-width:0; padding:.25rem; }
    .boss-rail button { min-width:min(100%, 4.5rem); max-width:100%; font-size:.8em; }
    .details { min-width:0; border-inline-start:.2rem solid var(--accent-text); padding:.4rem clamp(.65rem, 3vw, 1rem); overflow-wrap:anywhere; }
    h4 { display:flex; flex-wrap:wrap; align-items:center; gap:.2em .45em; margin:0 0 .85em; padding-inline-end:3rem; }
    .raid-stars { display:inline-flex; flex:none; gap:.12em; color:var(--accent-text); }
    .raid-stars svg { width:.75em; height:.75em; }
    h5 { margin:0 0 .35em; font:700 1em/1.4 var(--font-body); }
    ul { margin:0 0 .85em; padding-inline-start:1.3em; }
    li { margin-block:.3em; }
    .advice { margin:0; padding-block-start:.6em; border-block-start:1px solid var(--muted); }
    .close { position:absolute; inset-inline-end:0; inset-block-start:0; width:44px; justify-content:center; font-size:1.4rem; padding:0; z-index:1; }
  `],
})
export class RegionalRaidSelector {
  readonly raids = input.required<readonly RegionalRaid[]>();
  readonly intro = input<string>();
  readonly renderBlocks = input.required<TemplateRef<{ $implicit: readonly RaidTextBlock[] }>>();
  readonly selected = signal<string | null>(null);
  readonly sprite = pokemonSprite;
  protected readonly starSlots = [1, 2, 3, 4] as const;
  readonly hasOpened = signal(false);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);
  select(name: string) {
    if (this.selected() === name) return;
    const opening = this.selected() === null;
    const outgoing = this.host.nativeElement.querySelector<HTMLElement>(opening ? '.bosses:not([inert])' : '.raid-card:not([inert])');
    outgoing?.setAttribute('inert', '');
    outgoing?.setAttribute('aria-hidden', 'true');
    this.hasOpened.set(true);
    this.selected.set(name);
    if (opening) this.focusAfterRender('.boss-rail', name);
  }
  close() {
    const name = this.selected();
    const outgoing = this.host.nativeElement.querySelector<HTMLElement>('.detail-layout:not([inert])');
    outgoing?.setAttribute('inert', '');
    outgoing?.setAttribute('aria-hidden', 'true');
    this.selected.set(null);
    if (name) this.focusAfterRender('.bosses', name);
  }
  private focusAfterRender(container: string, name: string) {
    afterNextRender(() => {
      if (container === '.boss-rail' ? this.selected() !== name : this.selected() !== null) return;
      this.host.nativeElement.querySelectorAll<HTMLButtonElement>(`${container}:not([inert]) [data-boss]`).forEach(button => {
        if (button.dataset['boss'] === name) button.focus();
      });
    }, { injector: this.injector });
  }
  current() { return this.raids().find(raid => raid.name === this.selected()); }
}
