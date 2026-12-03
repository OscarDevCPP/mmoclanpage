import { computed, Directive, input } from '@angular/core';
import { WINTER_ENABLED } from './winter-campaign';

type Pine = { kind: 'pine'; placement: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' };
type Log =
  | { kind: 'horizontal-log'; placement: 'top' | 'bottom' }
  | { kind: 'vertical-log'; placement: 'left' | 'right' };
type Placement = Readonly<{ scale: number; edge: 'inside' | 'outside' }>;
type PlacedLog = Readonly<Log> & Placement;

export type WinterImageDecoration =
  | (Readonly<Pine> & Placement & Readonly<{ extra?: PlacedLog }>)
  | (PlacedLog & Readonly<{ extra?: never }>);

@Directive({
  selector: '[appWinterImage]',
  host: {
    '[attr.data-winter-image]': 'active()?.kind ?? null',
    '[attr.data-winter-placement]': 'active()?.placement ?? null',
    '[attr.data-winter-edge]': 'active()?.edge ?? null',
    '[style.--winter-image-scale]': 'active()?.scale ?? null',
    '[attr.data-winter-extra]': 'active()?.extra?.kind ?? null',
    '[attr.data-winter-extra-placement]': 'active()?.extra?.placement ?? null',
    '[attr.data-winter-extra-edge]': 'active()?.extra?.edge ?? null',
    '[style.--winter-extra-scale]': 'active()?.extra?.scale ?? null',
  },
})
export class WinterImage {
  readonly decoration = input.required<WinterImageDecoration | null>({ alias: 'appWinterImage' });
  protected readonly active = computed(() => WINTER_ENABLED ? this.decoration() : null);
}
