import { computed, Directive, input } from '@angular/core';
import { WINTER_ENABLED } from './winter-campaign';

type Pine = { kind: 'pine'; placement: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' };
type Log =
  | { kind: 'horizontal-log'; placement: 'top' | 'bottom' }
  | { kind: 'vertical-log'; placement: 'left' | 'right' };
type PlacedLog = Readonly<Log & { thickness?: number }>;

export type WinterImageDecoration =
  | (Readonly<Pine> & Readonly<{ extra?: PlacedLog }>)
  | (PlacedLog & Readonly<{ extra?: never }>);

@Directive({
  selector: '[appWinterImage]',
  host: {
    '[attr.data-winter-image]': 'active()?.kind ?? null',
    '[attr.data-winter-placement]': 'active()?.placement ?? null',
    '[style.--winter-image-thickness.px]': 'thickness()',
    '[attr.data-winter-extra]': 'active()?.extra?.kind ?? null',
    '[attr.data-winter-extra-placement]': 'active()?.extra?.placement ?? null',
    '[style.--winter-extra-thickness.px]': 'active()?.extra?.thickness ?? null',
  },
})
export class WinterImage {
  readonly decoration = input.required<WinterImageDecoration | null>({ alias: 'appWinterImage' });
  protected readonly active = computed(() => WINTER_ENABLED ? this.decoration() : null);
  protected readonly thickness = computed(() => {
    const decoration = this.active();
    return decoration && decoration.kind !== 'pine' ? decoration.thickness ?? null : null;
  });
}
