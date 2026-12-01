import { afterNextRender, Component, computed, effect, input, OnDestroy, output, signal } from '@angular/core';

/** Shared scene frame, dialogue and navigation; the host supplies the art and destination. */
@Component({
  selector: 'app-cinematic-player',
  host: { class: 'cinematic-player' },
  template: `
    <div class="scene-stage">
    <div class="scene-row">
      @if (members().length === 2 || (members().length < 2 && !portraitRight())) {
        <div class="portrait-layer" aria-hidden="true"><img [src]="'admins/' + (members()[0] || speaker()) + '.png'" alt=""></div>
      }
      <div class="art-frame"><ng-content />
        @if (allowSkip()) { <button class="cinema-skip" type="button" (click)="exit.emit()">Omitir</button> }
      </div>
      @if (members().length === 2 || (members().length < 2 && portraitRight())) {
        <div class="portrait-layer portrait-right" aria-hidden="true"><img [src]="'admins/' + (members()[1] || members()[0] || speaker()) + '.png'" alt=""></div>
      }
    </div>
    @if (members().length > 2) {
      <div class="portrait-layer group-portraits" aria-hidden="true">@for (member of members(); track member) { <img [src]="'admins/' + member + '.png'" alt=""> }</div>
    }
    <div class="dialogue-frame">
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
    .scene-row { display:flex; align-items:stretch; min-width:0; }
    .art-frame { position:relative; flex:1 1 0; min-width:0; aspect-ratio:16 / 9; }
    :host ::ng-deep .art-frame > .cinema-art.event-art { max-height:none; }
    .portrait-layer { flex:0 0 20%; min-width:0; display:flex; align-items:center; justify-content:center; overflow:hidden; background:repeating-conic-gradient(from 15deg at 50% 60%, #f7c75c 0deg 12deg, #e66f52 12deg 23deg, #be405c 23deg 35deg); }
    .portrait-right { background:repeating-conic-gradient(from 15deg at 50% 60%, #79d3d2 0deg 12deg, #628dc8 12deg 23deg, #995cb2 23deg 35deg); }
    .portrait-layer img { display:block; width:100%; max-height:100%; object-fit:contain; image-rendering:pixelated; }
    .group-portraits { flex:none; height:clamp(80px, 13vw, 150px); }
    .group-portraits img { width:auto; height:100%; max-width:33.333%; }
    .dialogue { box-sizing:border-box; width:100%; padding:.5rem .65rem; background:#fff8e9; color:#251d1b; border:4px solid #af8e6a; }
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
