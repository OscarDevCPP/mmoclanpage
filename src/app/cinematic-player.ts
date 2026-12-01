import { afterNextRender, Component, computed, effect, input, OnDestroy, output, signal } from '@angular/core';

/** Shared scene frame, dialogue and navigation; the host supplies the art and destination. */
@Component({
  selector: 'app-cinematic-player',
  host: { class: 'cinematic-player' },
  template: `
    <div class="scene-stage">
      <ng-content />
      @if (allowSkip()) { <button class="cinema-skip" type="button" (click)="exit.emit()">Omitir</button> }
    <div class="dialogue-frame">
    <div class="portrait-layer" [class.portrait-right]="portraitRight()" [class.group-portraits]="members().length > 0" aria-hidden="true">
      @if (members().length) { @for (member of members(); track member) { <img [src]="'admins/' + member + '.png'" alt=""> } } @else { <img [src]="'admins/' + speaker() + '.png'" alt=""> }
    </div>
    <div class="dialogue" role="group" tabindex="0" aria-label="Diálogo. Pulsa Intro o Espacio para mostrar el texto completo." (click)="reveal()" (keydown.enter)="revealKey($event)" (keydown.space)="revealKey($event)">
      <div class="bubble">
        <strong>{{ members().length ? members().slice(0, -1).join(', ') + ' y ' + members()[members().length - 1] : speaker() }}</strong>
        <p><span class="sr-only">{{ text() }}</span><span aria-hidden="true">{{ visible() }}</span></p>
        @if (complete()) {
          <div class="controls">
            @if (index() > 0) { <button type="button" (click)="previous.emit(); $event.stopPropagation()">Volver</button> }
            <button type="button" (click)="next.emit(); $event.stopPropagation()">{{ index() === total() - 1 ? 'Finalizar' : 'Continuar' }}</button>
          </div>
        }
      </div>
    </div>
    </div>
    </div>`,
  styles: `
    :host { display:block; }
    .scene-stage { position:relative; display:flex; flex-direction:column; background:#fff8e9; }
    .cinema-skip { position:absolute; z-index:4; top:.5rem; right:.5rem; color:white; text-shadow:0 1px 2px #000, 0 0 5px #000, 0 0 9px #000; }
    .dialogue { position:relative; z-index:2; margin-top:-20px; box-sizing:border-box; width:100%; padding:.5rem .65rem; background:#fff8e9; color:#251d1b; border:4px solid #af8e6a; }
    .dialogue-frame { position:relative; }
    .portrait-layer { position:absolute; z-index:3; bottom:calc(100% + 20px); left:.5rem; display:flex; pointer-events:none; transform:translateY(0); }
    .portrait-layer.portrait-right { left:auto; right:.5rem; }
    .portrait-layer.group-portraits { left:50%; right:auto; transform:translateX(-50%); }
    .portrait-layer img { width:clamp(110px, 15vw, 180px); height:clamp(110px, 15vw, 180px); object-fit:contain; image-rendering:pixelated; }
    .portrait-layer.group-portraits img { width:clamp(86px, 12vw, 150px); height:clamp(86px, 12vw, 150px); }
    .bubble { min-width:0; } p { margin:.25rem 0; }
    .controls { display:flex; justify-content:flex-end; gap:1rem; }
    button { appearance:none; border:0; background:transparent; font:inherit; font-weight:700; cursor:pointer; min-height:44px; padding:.5rem .65rem; }
    .controls button { color:#251d1b; }
    .sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
  `,
})
export class CinematicPlayer implements OnDestroy {
  readonly speaker = input.required<string>();
  readonly members = input<string[]>([]);
  readonly text = input.required<string>();
  readonly index = input.required<number>();
  readonly total = input.required<number>();
  readonly interval = input(25);
  readonly allowSkip = input(false);
  readonly portraitRight = input(false);
  readonly exit = output<void>();
  readonly previous = output<void>();
  readonly next = output<void>();
  readonly visible = signal('');
  readonly complete = computed(() => this.visible() === this.text());
  private timer: ReturnType<typeof setInterval> | undefined;
  private readonly ready = signal(false);

  constructor() {
    effect(() => {
      const text = this.text();
      this.index();
      const delay = this.interval();
      this.stop();
      this.visible.set(text);
      if (!this.ready() || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const segments = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), part => part.segment);
      let count = 0;
      this.visible.set('');
      this.timer = setInterval(() => {
        this.visible.set(segments.slice(0, ++count).join(''));
        if (count >= segments.length) this.stop();
      }, Math.max(1, delay));
    });
    afterNextRender(() => { this.ready.set(true); });
  }
  reveal() { this.stop(); this.visible.set(this.text()); }
  revealKey(event: Event) { if (event.target !== event.currentTarget) return; event.preventDefault(); this.reveal(); }
  private stop() { if (this.timer !== undefined) { clearInterval(this.timer); this.timer = undefined; } }
  ngOnDestroy() { this.stop(); }
}
