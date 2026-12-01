import { CinematicPlayer } from './cinematic-player';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PresentationState } from './presentation-state';
import { RouterLink } from '@angular/router';
import { GUIDE_CATEGORIES } from './guide-catalog';

const KEY = 'black-talon.compendio.presentation.v1';

@Component({
  selector: 'app-resources',
  host: { '(window:keydown)': 'onKey($event)' },
  imports: [NgOptimizedImage, RouterLink, CinematicPlayer],
  templateUrl: './resources.html',
  styleUrls: ['./missions.css', './mission-guide.css', './resources.css'],
})
export class Resources {
  private readonly presentation = inject(PresentationState);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  readonly guide = signal(false);
  readonly replayMode = signal(false);
  readonly player = viewChild(CinematicPlayer);
  readonly index = signal(0);
  readonly categories = GUIDE_CATEGORIES;
  readonly openChapters = signal<ReadonlySet<string>>(new Set());
  toggleChapter(path: string) {
    this.openChapters.update(previous => {
      const next = new Set(previous);
      if (next.has(path)) next.delete(path); else next.add(path);
      return next;
    });
  }
  readonly scenes = [
    { title: 'Un lugar para compartir', image: 'compendio/cine/bienvenida.svg', speaker: 'Socamaru', text: '¡Bienvenidos al Compendio! Aquí reunimos lo que vamos aprendiendo para compartirlo con el clan, jeje.' },
    { title: 'Una duda', image: 'compendio/cine/temas.svg', speaker: 'GhostyFly', text: '¿Y qué podemos encontrar aquí? 😁' },
    { title: 'Entre combates y aventuras', image: 'compendio/cine/temas.svg', speaker: 'Socamaru', text: 'La idea es reunir guías de PvP y PvE, y recursos sobre eventos del juego. Así será más fácil encontrar lo que buscamos.' },
    { title: 'Por dónde empezar', image: 'compendio/cine/explorar.svg', speaker: 'Weonaso', text: '¿Y si tengo dudas para avanzar en PvE?' },
    { title: 'Explorar juntos', image: 'compendio/cine/explorar.svg', speaker: 'Socamaru', text: 'Puedo compartir lo que sé de PvE. Preguntar antes también ahorra unas cuantas vueltas, jeje.' },
    { title: 'Preparar la jugada', image: 'compendio/cine/estrategia.svg', speaker: 'HuronVNLZ', text: 'Yo puedo aportar tanto en PvP como en PvE. Si algo no sale, lo revisamos y probamos otra vez.' },
    { title: 'La revancha', image: 'compendio/cine/revancha.svg', speaker: 'maykelsito', text: 'Y para PvP, aquí estoy, causa. A ver si la chama se anima a otra partida.' },
    { title: 'Seguimos aprendiendo', image: 'compendio/cine/revancha.svg', speaker: 'HuronVNLZ', text: 'Me animo. Después vemos quién pide la revancha. 👊' },
    { title: 'Un espacio abierto', image: 'compendio/cine/compartir.svg', speaker: 'Socamaru', text: 'Hay muchas experiencias que compartir, no solo las nuestras. Puedes empezar con la introducción al competitivo o consultar una palabra en el diccionario de PvP.' },
  ];
  constructor() {
    this.presentation.active.set(true);
    afterNextRender(() => {
      try { if (localStorage.getItem(KEY) === 'seen') { this.guide.set(true); this.presentation.active.set(false); } } catch { /* presentation remains available */ }
      delete document.documentElement.dataset['compendioSeen'];
    });
    this.destroyRef.onDestroy(() => this.presentation.active.set(false));
  }
  private focus(selector: string) {
    setTimeout(() => {
      if (this.destroyRef.destroyed) return;
      const element = this.host.querySelector<HTMLElement>(selector);
      if (!element) return;
      element.focus({ preventScroll: true });
      const offset = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 60) + 16;
      const top = element.getBoundingClientRect().top;
      if (top < offset || top > window.innerHeight - element.offsetHeight) window.scrollTo({ top: window.scrollY + top - offset, behavior: 'instant' });
    });
  }
  step(delta: number) {
    const next = this.index() + delta;
    if (next >= this.scenes.length) { this.finish(); return; }
    if (next < 0) return;
    this.index.set(next); this.focus('.cinematic h2');
  }
  finish() {
    try { localStorage.setItem(KEY, 'seen'); } catch { /* retain state in this view */ }
    this.guide.set(true);
    this.presentation.active.set(false);
    this.focus('.compendium h1');
  }
  replay() { this.replayMode.set(true); this.index.set(0); this.guide.set(false); this.presentation.active.set(true); this.focus('.cinematic h2'); }
  onKey(event: KeyboardEvent) {
    if (this.guide() || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target?.isContentEditable || target?.closest('button, a, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const player = this.player(); if (player && !player.complete()) player.reveal(); else this.step(event.key === 'ArrowRight' ? 1 : -1); }
  }
}
