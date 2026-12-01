import { afterNextRender, Component, computed, effect, input, OnDestroy, output, signal } from '@angular/core';

/** Shared scene frame, dialogue and navigation; the host supplies the art and destination. */
@Component({
  selector: 'app-cinematic-player',
  host: { class: 'cinematic-player' },
  template: `
    <div class="scene-stage">
      <ng-content />
      @if (allowSkip()) { <button class="cinema-skip" type="button" (click)="exit.emit()">Omitir</button> }
    <div class="dialogue" [class.portrait-right]="portraitRight()" [class.group-dialogue]="members().length > 0" (click)="reveal()">
      @if (members().length) { <div class="group-portraits">@for (member of members(); track member) { <img [src]="'admins/' + member + '.png'" [alt]="member"> }</div> } @else { <img [src]="'admins/' + speaker() + '.png'" alt=""> }
      <div class="bubble">
        <strong>{{ members().length ? members().slice(0, -1).join(', ') + ' y ' + members()[members().length - 1] : speaker() }}</strong>
        <p><span class="sr-only">{{ text() }}</span><span aria-hidden="true">{{ visible() }}</span></p>
        @if (complete()) {
          <div class="controls">
            @if (index() > 0) { <button type="button" (click)="previous.emit(); $event.stopPropagation()">Volver</button> }
            <button type="button" (click)="next.emit(); $event.stopPropagation()">{{ index() === total() - 1 ? 'Finalizar' : 'Continuar' }}</button>
          </div>
        } @else {
          <button type="button" class="reveal" (click)="reveal(); $event.stopPropagation()">Mostrar diálogo completo</button>
        }
      </div>
    </div>
    </div>`,
  styles: `
    :host { display:block; }
    .scene-stage { position:relative; display:flex; flex-direction:column; background:#fff8e9; }
    .cinema-skip { position:absolute; z-index:2; top:.5rem; right:.5rem; min-height:44px; padding:.6rem .8rem; border:2px solid var(--border); background:var(--surface); color:var(--text); font:inherit; }
    .dialogue { position:relative; z-index:1; margin-top:-20px; display:flex; align-items:center; gap:.75rem; box-sizing:border-box; width:100%; padding:.5rem .65rem; background:#fff8e9; color:#251d1b; border:4px solid #af8e6a; }
    .dialogue.group-dialogue { flex-direction:column; }
    .group-portraits { display:flex; justify-content:center; gap:.5rem; }
    .group-portraits img { width:64px; height:70px; }
    .dialogue.portrait-right { flex-direction:row-reverse; }
    img { width:70px; height:70px; object-fit:contain; image-rendering:pixelated; }
    .bubble { flex:1; min-width:0; } p { margin:.25rem 0; }
    .controls { display:flex; justify-content:flex-end; gap:1rem; }
    button { font:inherit; cursor:pointer; }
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
  private stop() { if (this.timer !== undefined) { clearInterval(this.timer); this.timer = undefined; } }
  ngOnDestroy() { this.stop(); }
}
