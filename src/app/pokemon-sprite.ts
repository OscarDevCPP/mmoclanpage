import { afterNextRender, Directive, ElementRef, inject, signal } from '@angular/core';

/** Apply shared sprite styling to PokéAPI portraits, starting the motion only once the image loads. */
@Directive({
  selector: 'img[appPokemonSprite]',
  host: {
    class: 'pokemon-api-sprite',
    '(load)': 'loaded.set(true)',
    '(error)': 'loaded.set(false)',
    '[class.pokemon-sprite-loaded]': 'loaded()',
  },
})
export class PokemonSprite {
  protected readonly loaded = signal(false);

  constructor() {
    const image = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      if (image.complete && image.naturalWidth > 0) this.loaded.set(true);
    });
  }
}
