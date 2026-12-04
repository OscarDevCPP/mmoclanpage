import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { pokemonSprite } from './pokemon-icons';

export interface RegionalRaid {
  readonly name: string;
  readonly stars: 3 | 4;
  readonly locations: readonly { readonly region: string; readonly place: string; readonly hm: string }[];
  readonly advice: string;
}

@Component({
  selector: 'app-regional-raid-selector',
  template: `
    <div class="selector">
      <p><strong>Referencia histórica: Navidad 2025.</strong> Las ubicaciones y MO pueden cambiar. El consejo resume estrategias comunitarias de 2024, no mecánicas confirmadas para 2026.</p>
      @if (!current()) {
        <div class="bosses" [animate.enter]="hasOpened() ? 'arrive' : ''" animate.leave="depart" aria-label="Selecciona un Pokémon de una raid histórica">
          @for (raid of raids(); track raid.name) {
            <button type="button" [attr.data-boss]="raid.name" (click)="select(raid.name)">
              @if (sprite(raid.name); as url) { <img [src]="url" alt="" width="64" height="64" loading="lazy"> }
              <span>{{ raid.name }}</span><span>{{ raid.stars }} estrellas</span><span>Ver ubicaciones</span>
            </button>
          }
        </div>
      } @else if (current(); as raid) {
        <div class="detail-layout" animate.enter="arrive" animate.leave="depart">
          <nav class="boss-rail" aria-label="Pokémon de raids históricas">
            @for (boss of raids(); track boss.name) {
              <button type="button" [attr.aria-label]="boss.name" [attr.title]="boss.name" [attr.aria-pressed]="selected() === boss.name" (click)="select(boss.name)">
                @if (sprite(boss.name); as url) { <img [src]="url" alt="" width="48" height="48" loading="lazy"> }
                <span class="boss-name">{{ boss.name }}</span>
                @if (selected() === boss.name) { <span aria-hidden="true">✓</span> }
              </button>
            }
          </nav>
          <div class="details" aria-live="polite">
            <button class="close" type="button" aria-label="Volver a la cuadrícula" title="Volver a la cuadrícula" (click)="close()">×</button>
            @for (card of [raid]; track card.name) {
            <div class="raid-card" animate.enter="arrive-card" animate.leave="depart">
            <h3>{{ card.name }} · {{ card.stars }} estrellas</h3>
            <p>{{ card.advice }}</p>
            <ul>@for (location of card.locations; track location.region) {
              <li><strong>{{ location.region }}:</strong> {{ location.place }} — {{ location.hm }}</li>
            }</ul>
            </div>
            }
          </div>
        </div>
      }
    </div>`,
  styles: [`
    .selector { margin-block: 1.5rem; }
    .bosses.depart, .detail-layout.depart, .raid-card.depart { position:absolute; width:100%; pointer-events:none; }
    .selector, .details { position:relative; }
    .arrive, .arrive-card { animation: reveal 180ms ease-out both; }
    .depart { animation: conceal 140ms ease-in both; }
    @keyframes reveal { from { opacity:0; transform:translateY(4px); } }
    @keyframes conceal { to { opacity:0; transform:translateY(-4px); } }
    @media (prefers-reduced-motion: reduce) { .arrive, .arrive-card, .depart { animation-duration:1ms; } } .bosses { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, 135px),1fr)); gap:.6rem; }
    button { font:inherit; color:var(--text-color, inherit); background:var(--surface, transparent); border:2px solid #438c83; border-radius:.8rem; padding:.65rem .3rem; display:flex; flex-direction:column; align-items:center; gap:.12rem; cursor:pointer; }
    button:nth-child(3n+2) { border-color:#b96b73; } button:nth-child(3n) { border-color:#a77922; }
    button[aria-pressed=true] { box-shadow: inset 0 0 0 3px #bd8c2d; } button span:first-of-type { font-weight:700; }
    button span:last-child { font-size:.8rem; } img { object-fit:contain; image-rendering:pixelated; }
    .detail-layout { display:grid; grid-template-columns:minmax(65px, 90px) minmax(0, 1fr); gap:1rem; align-items:start; }
    .boss-rail { display:flex; flex-direction:column; gap:.4rem; max-height:36rem; overflow-y:auto; padding:.25rem; }
    .boss-rail button { width:100%; font-size:.7rem; overflow-wrap:anywhere; }
    .boss-rail button[aria-pressed=true] { border:3px solid #a77922; box-shadow: inset 0 0 0 2px currentColor; }
    .boss-name { font-weight:700; }
    .details { position:relative; min-width:0; border-inline-start:4px solid #438c83; padding:.4rem 1rem; overflow-wrap:anywhere; }
    .details h3 { padding-inline-end:2.5rem; } .details li { margin-block:.4rem; }
    button.close { position:absolute; right:0; top:0; font-size:1.5rem; padding:.1rem .5rem; }

  `],
})
export class RegionalRaidSelector {
  readonly raids = input.required<readonly RegionalRaid[]>();
  readonly selected = signal<string | null>(null);
  readonly sprite = pokemonSprite;
  readonly hasOpened = signal(false);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  select(name: string) {
    if (this.selected() === name) return;
    const outgoing = this.host.nativeElement.querySelector<HTMLElement>(this.selected() ? '.raid-card:not([inert])' : '.bosses:not([inert])');
    outgoing?.setAttribute('inert', '');
    outgoing?.setAttribute('aria-hidden', 'true');
    this.hasOpened.set(true);
    this.selected.set(name);
  }
  close() {
    const name = this.selected();
    const outgoing = this.host.nativeElement.querySelector<HTMLElement>('.detail-layout:not([inert])');
    outgoing?.setAttribute('inert', '');
    outgoing?.setAttribute('aria-hidden', 'true');
    this.selected.set(null);
    setTimeout(() => {
      if (this.selected() !== null) return;
      this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.bosses:not([inert]) [data-boss]').forEach(button => {
        if (button.dataset['boss'] === name) button.focus();
      });
    });
  }
  current() { return this.raids().find(raid => raid.name === this.selected()); }
}
