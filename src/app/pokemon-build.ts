import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { itemIcon, pokemonSprite } from './pokemon-icons';
import { PokemonSprite } from './pokemon-sprite';

/** A missing source statement is not the same as permission to choose anything. */
export type Requirement<T> =
  | { kind: 'exact'; value: T; optional?: boolean; recommended?: boolean }
  | { kind: 'allowed'; values: readonly T[]; optional?: boolean; recommended?: boolean }
  | { kind: 'any' }
  | { kind: 'unknown' };
export type NumericRequirement = Requirement<number> | {
  kind: 'range'; min?: { value: number; inclusive: boolean }; max?: { value: number; inclusive: boolean };
  optional?: boolean; recommended?: boolean;
};
export type Stat = 'PS' | 'Ataque' | 'Defensa' | 'Ataque Especial' | 'Defensa Especial' | 'Velocidad';
export type NatureRequirement = Requirement<string> | { kind: 'stat-rule'; increases: Stat; doesNotDecrease?: Stat; optional?: boolean; recommended?: boolean };
export interface PokemonBuild {
  name: string;
  role?: string;
  iv: Record<Stat, NumericRequirement>;
  ev: Record<Stat, NumericRequirement>;
  nature: NatureRequirement;
  ability: Requirement<string>;
  item: Requirement<string>;
  moves: readonly Requirement<string>[];
  note?: string;
  explicitRequirements?: boolean;
  fullIvRanges?: boolean;
}
export const STATS: readonly Stat[] = ['PS', 'Ataque', 'Defensa', 'Ataque Especial', 'Defensa Especial', 'Velocidad'];
export function describeRequirement(value: NumericRequirement | NatureRequirement | Requirement<string>, separator = ' o '): string {
  let label: string;
  switch (value.kind) {
    case 'unknown': return 'Sin información';
    case 'any': return 'Indiferente';
    case 'exact': label = String(value.value); break;
    case 'allowed': label = value.values.join(separator); break;
    case 'stat-rule': label = `Sube ${value.increases}${value.doesNotDecrease ? `; no baja ${value.doesNotDecrease}` : ''}`; break;
    case 'range': {
      const min = value.min ? `${value.min.inclusive ? '≥' : '>'} ${value.min.value}` : '';
      const max = value.max ? `${value.max.inclusive ? '≤' : '<'} ${value.max.value}` : '';
      label = [min, max].filter(Boolean).join(' y ') || 'Sin límites especificados';
      break;
    }
  }
  return `${label}${value.optional ? ' (opcional)' : ''}${value.recommended ? ' (recomendado)' : ''}`;
}
@Component({
  selector: 'app-pokemon-build',
  imports: [NgTemplateOutlet, PokemonSprite],
  templateUrl: './pokemon-build.html',
  styleUrl: './pokemon-build.css',
})
export class PokemonBuildCard {
  readonly build = input.required<PokemonBuild>();
  readonly collapsible = input(true);
  readonly hideUnspecified = input(false);
  readonly stackWhenNarrow = input(false);
  private hasDetails(value: NumericRequirement | NatureRequirement | Requirement<string>): boolean {
    return value.kind !== 'unknown' && value.kind !== 'any';
  }
  protected readonly hasIv = computed(() => STATS.some(stat => this.hasDetails(this.build().iv[stat])));
  protected readonly hasEv = computed(() => STATS.some(stat => this.hasDetails(this.build().ev[stat])));
  protected readonly showIv = computed(() => !this.hideUnspecified() || this.hasIv());
  protected readonly showEv = computed(() => !this.hideUnspecified() || this.hasEv());
  protected readonly showNature = computed(() => !this.hideUnspecified() || this.hasDetails(this.build().nature));
  protected readonly showItem = computed(() => !this.hideUnspecified() || this.hasDetails(this.build().item));
  protected readonly showAbility = computed(() => !this.hideUnspecified() || this.hasDetails(this.build().ability));
  private readonly portrait = computed(() => pokemonSprite(this.build().name));
  protected readonly portraitFailed = linkedSignal({ source: this.portrait, computation: () => false });
  protected readonly sprite = computed(() => this.portraitFailed() ? undefined : this.portrait());
  protected readonly heldIcon = computed(() => {
    const item = this.build().item;
    return item.kind === 'exact' ? itemIcon(item.value) : undefined;
  });
  protected readonly itemFailed = linkedSignal({ source: this.heldIcon, computation: () => false });
  readonly stats = STATS;
  readonly statLabels: Record<Stat, string> = { PS: 'PS', Ataque: 'Atq', Defensa: 'Def', 'Ataque Especial': 'Atq. Esp', 'Defensa Especial': 'Def. Esp', Velocidad: 'Vel.' };
  protected readonly preview = computed(() => ({
    iv: this.statPreview(this.build().iv, true),
    ev: this.statPreview(this.build().ev, false),
  }));
  private statPreview(values: PokemonBuild['iv'], iv: boolean): { text: string; spoken: string } {
    const groups: { stats: Stat[]; value: string; exact: boolean }[] = [];
    const spoken: string[] = [];
    for (const stat of STATS) {
      const req = values[stat];
      const value = this.compact(req, iv, true, this.build().fullIvRanges).replace(' (recomendado)', ' rec.');
      if (value === '-') continue;
      const match = iv && req.kind === 'exact' ? groups.find(group => group.exact && group.value === value) : undefined;
      if (match) match.stats.push(stat);
      else groups.push({ stats: [stat], value, exact: req.kind === 'exact' });
      spoken.push(`${stat}: ${this.accessible(req)}`);
    }
    return {
      text: groups.map(group => `${group.stats.length > 1 ? `${group.stats.length}×` : ''}${group.value} ${group.stats.map(stat => this.statLabels[stat]).join('/')}`).join(' / ') || '—',
      spoken: spoken.join('; ') || 'Sin información',
    };
  }
  compact(value: NumericRequirement, iv = false, explicit = false, fullIvRanges = false): string {
    if (value.kind === 'unknown' || value.kind === 'any') return this.display(value);
    if (explicit && value.kind === 'exact' && value.recommended) return `${value.value} rec.`;
    if (iv && value.kind === 'range' && fullIvRanges) {
      if (value.min?.inclusive && value.max?.inclusive) {
        return `${value.min.value}–${value.max.value}${value.optional ? ' *' : ''}${value.recommended ? ' (recomendado)' : ''}`;
      }
    } else if (iv && value.kind === 'range') {
      const min = value.min?.inclusive && value.min.value === 0 ? undefined : value.min;
      const max = value.max?.inclusive && value.max.value === 31 ? undefined : value.max;
      if (!min && !max) return !explicit && value.optional ? '- *' : '-';
      value = { ...value, min, max };
    }
    return describeRequirement(value).replace(' (opcional)', ' *');
  }
  accessible(value: NumericRequirement | NatureRequirement | Requirement<string>): string { return describeRequirement(value).replaceAll('≥', 'mayor o igual que').replaceAll('≤', 'menor o igual que').replaceAll('>', 'mayor que').replaceAll('<', 'menor que'); }
  natureDisplay(value: NatureRequirement): string {
    if (value.kind === 'unknown' || value.kind === 'any') return '-';
    return describeRequirement(value, '/').replace(' (opcional)', ' *');
  }
  natureAccessible(value: NatureRequirement): string { return value.kind === 'allowed' ? describeRequirement(value, '/') : this.accessible(value); }
  display(value: NumericRequirement | NatureRequirement | Requirement<string>): string {
    if (value.kind === 'unknown' || value.kind === 'any') return '-';
    return describeRequirement(value).replace(' (opcional)', ' *');
  }
}
