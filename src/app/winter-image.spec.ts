import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WinterImage, type WinterImageDecoration } from './winter-image';

@Component({
  imports: [WinterImage],
  template: '<div [appWinterImage]="decoration()"><img alt="Una foto del clan"></div>',
})
class TestFrame {
  readonly decoration = signal<WinterImageDecoration | null>(null);
}

describe('WinterImage', () => {
  it('reflects an explicit decoration without hiding or replacing its image', () => {
    const fixture = TestBed.createComponent(TestFrame);
    fixture.detectChanges();
    const frame: HTMLElement = fixture.nativeElement.firstElementChild;
    const image = frame.firstElementChild;
    expect(frame.hasAttribute('data-winter-image')).toBe(false);

    fixture.componentInstance.decoration.set({ kind: 'vertical-log', placement: 'right', thickness: 7 });
    fixture.detectChanges();
    expect(frame.dataset['winterImage']).toBe('vertical-log');
    expect(frame.dataset['winterPlacement']).toBe('right');
    expect(frame.style.getPropertyValue('--winter-image-thickness')).toBe('7px');
    expect(frame.firstElementChild).toBe(image);
    expect(image?.getAttribute('alt')).toBe('Una foto del clan');
    expect(frame.hasAttribute('aria-hidden')).toBe(false);

    fixture.componentInstance.decoration.set({
      kind: 'pine', placement: 'top-left',
      extra: { kind: 'horizontal-log', placement: 'bottom', thickness: 6 },
    });
    fixture.detectChanges();
    expect(frame.dataset['winterImage']).toBe('pine');
    expect(frame.dataset['winterExtra']).toBe('horizontal-log');
    expect(frame.dataset['winterExtraPlacement']).toBe('bottom');
    expect(frame.style.getPropertyValue('--winter-extra-thickness')).toBe('6px');
    expect(frame.style.getPropertyValue('--winter-image-thickness')).toBe('');

    fixture.componentInstance.decoration.set(null);
    fixture.detectChanges();
    expect(frame.hasAttribute('data-winter-image')).toBe(false);
    expect(frame.hasAttribute('data-winter-placement')).toBe(false);
    expect(frame.style.getPropertyValue('--winter-image-thickness')).toBe('');
    expect(frame.hasAttribute('data-winter-extra')).toBe(false);
    expect(frame.style.getPropertyValue('--winter-extra-thickness')).toBe('');
  });
});
