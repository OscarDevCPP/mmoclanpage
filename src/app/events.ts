import { WinterImage } from './winter-image';
import { CinematicPlayer } from './cinematic-player';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PresentationState } from './presentation-state';
import { sortedEventMemories } from './events-data';

const KEY = 'black-talon.events.presentation.v1';
@Component({ selector: 'app-events', imports: [WinterImage, RouterLink, NgOptimizedImage, CinematicPlayer], templateUrl: './events.html', styleUrls: ['./missions.css', './mission-guide.css', './events.css'], host: { '(window:keydown)': 'onKey($event)' } })
export class Events {
  private readonly presentation = inject(PresentationState);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  readonly memories = sortedEventMemories;
  readonly scenes = [
    { title: 'La foto de grupo', speaker: 'HuronVNLZ', text: 'Camarada, ponte aquí. Falta la foto de grupo y arrancamos.', image: 'foto-preparacion' },
    { title: 'La foto de grupo', speaker: 'Maykelsito', text: 'Yo pongo el temporizador. Tres segundos y me meto.', image: 'foto-preparacion' },
    { title: 'La foto de grupo', speaker: 'Socamaru', text: 'Pon diez. Te guardamos el sitio.', image: 'foto-preparacion' },
    { title: 'La foto de grupo', speaker: 'Maykelsito', text: 'En diez llega cualquiera.', image: 'foto-preparacion' },
    { title: 'La foto revelada', speaker: 'Maykelsito', text: '¿Salí?', image: 'foto-revelada' },
    { title: 'La foto revelada', speaker: 'Socamaru', text: 'Salió tu codo. Justo en el centro.', image: 'foto-revelada' },
    { title: 'La foto revelada', speaker: 'HuronVNLZ', text: 'La primera carrera del día la ganó tu codo.', image: 'foto-revelada' },
    { title: 'La foto revelada', speaker: 'Maykelsito', text: 'Ya, otra. Pon diez.', image: 'foto-revelada' },
    { title: 'La foto revelada', speaker: 'Socamaru', text: 'Camarada, pon doce. Que esta vez salga entero.', image: 'foto-revelada' },
  ];
  readonly player = viewChild(CinematicPlayer);
  readonly index = signal(0);
  readonly album = signal(false);
  private seen(): boolean { try { return localStorage.getItem(KEY) === 'seen'; } catch { return false; } }
  constructor() { this.presentation.active.set(true); afterNextRender(() => {
      setTimeout(() => delete this.host.ownerDocument.documentElement.dataset['presentationSeen']); if (this.seen()) { this.album.set(true); this.presentation.active.set(false); } }); this.destroyRef.onDestroy(() => this.presentation.active.set(false)); }
  private focus(selector: string) { setTimeout(() => { if (!this.destroyRef.destroyed) this.host.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true }); }); }
  step(delta: number) { const next = this.index() + delta; if (next >= this.scenes.length) return this.finish(); if (next >= 0) { this.index.set(next); this.focus('.cinematic h2'); } }
  finish() { try { localStorage.setItem(KEY, 'seen'); } catch { /* storage can be unavailable */ } this.album.set(true); this.presentation.active.set(false); this.focus('.intro h1'); }
  replay() { this.index.set(0); this.album.set(false); this.presentation.active.set(true); this.focus('.cinematic h2'); }
  onKey(event: KeyboardEvent) { if (this.album() || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return; const target = event.target instanceof HTMLElement ? event.target : null; if (target?.isContentEditable || target?.closest('button, a, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return; if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const player = this.player(); if (player && !player.complete()) player.reveal(); else this.step(event.key === 'ArrowRight' ? 1 : -1); } }
}
