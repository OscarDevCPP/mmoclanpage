import { Directive, input } from '@angular/core';

type PineCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export type WinterImageDecoration = Readonly<{
  scale: number;
} & (
  | { kind: 'pine'; placement: PineCorner }
  | { kind: 'horizontal-log'; placement: 'top' | 'bottom' }
  | { kind: 'vertical-log'; placement: 'left' | 'right' }
)>;

@Directive({
  selector: '[appWinterImage]',
  host: {
    '[attr.data-winter-image]': 'decoration()?.kind ?? null',
    '[attr.data-winter-placement]': 'decoration()?.placement ?? null',
    '[style.--winter-image-scale]': 'decoration()?.scale ?? null',
  },
})
export class WinterImage {
  readonly decoration = input.required<WinterImageDecoration | null>({ alias: 'appWinterImage' });
}
