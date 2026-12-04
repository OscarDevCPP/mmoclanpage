import { Component, input, signal } from '@angular/core';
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
      <div class="bosses" aria-label="Selecciona un jefe histórico">
        @for (raid of raids(); track raid.name) {
          <button type="button" [attr.aria-pressed]="selected() === raid.name" (click)="select(raid.name)">
            @if (sprite(raid.name); as url) { <img [src]="url" alt="" width="64" height="64" loading="lazy"> }
            <span>{{ raid.name }}</span><span>{{ raid.stars }} estrellas</span>
            <span>{{ selected() === raid.name ? 'Seleccionado' : 'Ver ubicaciones' }}</span>
          </button>
        }
      </div>
      @if (current(); as raid) {
        <div class="details" aria-live="polite">
          <h3>{{ raid.name }} · {{ raid.stars }} estrellas</h3>
          <p>{{ raid.advice }}</p>
          <ul>@for (location of raid.locations; track location.region) {
            <li><strong>{{ location.region }}:</strong> {{ location.place }} — {{ location.hm }}</li>
          }</ul>
        </div>
      }
    </div>`,
  styles: [`
    .selector { margin-block: 1.5rem; } .bosses { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, 135px),1fr)); gap:.6rem; }
    button { font:inherit; color:var(--text-color, inherit); background:var(--surface, transparent); border:2px solid #438c83; border-radius:.8rem; padding:.65rem .3rem; display:flex; flex-direction:column; align-items:center; gap:.12rem; cursor:pointer; }
    button:nth-child(3n+2) { border-color:#b96b73; } button:nth-child(3n) { border-color:#a77922; }
    button[aria-pressed=true] { box-shadow: inset 0 0 0 3px #bd8c2d; } button span:first-of-type { font-weight:700; }
    button span:last-child { font-size:.8rem; } img { object-fit:contain; image-rendering:pixelated; }
    .details { margin-top:1rem; border-inline-start:4px solid #438c83; padding:.4rem 1rem; } .details li { margin-block:.4rem; }
  `],
})
export class RegionalRaidSelector {
  readonly raids = input.required<readonly RegionalRaid[]>();
  readonly selected = signal<string | null>(null);
  readonly sprite = pokemonSprite;
  select(name: string) { this.selected.set(this.selected() === name ? null : name); }
  current() { return this.raids().find(raid => raid.name === this.selected()); }
}
