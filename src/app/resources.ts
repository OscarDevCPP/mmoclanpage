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
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "Socamaru", text: "Pasa, camarada. Abre el diccionario de PvP, que Ghosty y yo estamos usando la misma palabra para dos cosas distintas." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "GhostyFly", text: "Mi lead es mi Pokémon estrella. Por eso lo guardo para el final." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "Socamaru", text: "Busca lead… Ahí está. Es el que mandas primero." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "Weonaso", text: "El tuyo lleva dos combates esperando que empiecen." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "GhostyFly", text: "Bueno, ya sé con cuál voy a abrir la próxima vez." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "HuronVNLZ", text: "No nos digas cuál." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "Maykelsito", text: "Déjalo, Hurón. Por una vez nos puede ahorrar leer la guía." },
    { title: "Consultar el diccionario", image: "compendio/cine/explorar.svg", speaker: "Socamaru", text: "Camarada, deja marcada esa página. Ahora hay que explicarles que leer al rival no es esperar a que te cuente el equipo." },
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
  replay() { this.index.set(0); this.guide.set(false); this.presentation.active.set(true); this.focus('.cinematic h2'); }
  onKey(event: KeyboardEvent) {
    if (this.guide() || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target?.isContentEditable || target?.closest('button, a, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const player = this.player(); if (player && !player.complete()) player.reveal(); else this.step(event.key === 'ArrowRight' ? 1 : -1); }
  }
}
