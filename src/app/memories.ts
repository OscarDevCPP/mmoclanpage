import { CinematicPlayer } from './cinematic-player';
import { afterNextRender, Component, DestroyRef, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PresentationState } from './presentation-state';

import { WinterImage, type WinterImageDecoration } from './winter-image';

type Memory = { date: string; label: string; title: string; file: string; story: string } & (
  | { type: 'image'; winter: WinterImageDecoration }
  | { type: 'video' }
);

const KEY = 'black-talon.memories.presentation.v1';
@Component({ selector: 'app-memories', imports: [RouterLink, CinematicPlayer, WinterImage], templateUrl: './memories.html', styleUrls: ['./missions.css', './mission-guide.css', './events.css', './memories.css'], host: { '(window:keydown)': 'onKey($event)' } })
export class Memories {
  private readonly presentation = inject(PresentationState);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  readonly scenes = [
    { title: 'Fotos sobre la mesa', speaker: 'Maykelsito', image: 'fotos-mesa', text: 'Camarada, pásame la foto del primer evento. Ya tengo el pie: «Aquí empezó todo».' },
    { title: 'Fotos sobre la mesa', speaker: 'GhostyFly', image: 'fotos-mesa', text: 'Listo. ¿Y qué le ponemos a la de la primera clase?' },
    { title: 'Fotos sobre la mesa', speaker: 'Maykelsito', image: 'fotos-mesa', text: '«Aquí empezó todo».' },
    { title: 'Fotos sobre la mesa', speaker: 'HuronVNLZ', image: 'fotos-mesa', text: 'Entonces, ¿cuál de las dos va primero?' },
    { title: 'Fotos sobre la mesa', speaker: 'Maykelsito', image: 'fotos-mesa', text: 'La del evento. Lo de la Academia empezó después.' },
    { title: 'Fotos sobre la mesa', speaker: 'Socamaru', image: 'fotos-mesa', text: 'Menos mal que todavía no llegamos a Halloween.' },
    { title: 'Fotos sobre la mesa', speaker: 'Weonaso', image: 'fotos-mesa', text: 'A esa ponle «Primer Halloween». Así sabemos cuál es.' },
    { title: 'Fotos sobre la mesa', speaker: 'Maykelsito', image: 'fotos-mesa', text: 'Está bien. Camarada, tú ponles nombre a las fotos y yo me encargo de la portada.' },
    { title: 'La portada del álbum', speaker: 'HuronVNLZ', image: 'portada-album', text: '«Aquí empezó todo». Al fin encontraste dónde ponerlo.' },
  ];
  readonly memories = signal<Memory[]>([
    { date: '2026-09-17', label: '17 de septiembre de 2026', title: 'Nuestro primer evento', file: '1_recuerdo_primer_evento.jpeg', type: 'image', winter: { kind: 'pine', placement: 'top-right', scale: 0.82, edge: 'outside' }, story: 'Nos reunimos en Ciudad Verde, Kanto, canal 1 para nuestro primer evento de PvP aleatorios, organizado por maykelsito. Cintiacamila ganó 500k.' },
    { date: '2026-10-12', label: '12 de octubre de 2026', title: 'La primera clase de la Academia', file: '2_recuerdo_primera_clase.jpeg', type: 'image', winter: { kind: 'horizontal-log', placement: 'bottom', scale: 0.82, edge: 'outside' }, story: 'Compartimos nuestra primera clase de PvP en Red Wings Academy con maykelsito. Gracias al profesor y a quienes nos acompañaron para aprender juntos.' },
    { date: '2026-11-13', label: '13 de noviembre de 2026', title: 'Nuestro primer Halloween', file: '3_recuerdo_primer_evento_de_hallowen.jpeg', type: 'image', winter: { kind: 'vertical-log', placement: 'right', scale: 0.82, edge: 'outside' }, story: 'Vivimos juntos nuestro primer Halloween. Felicitaciones a quienes pudieron aprovecharlo y ánimo a quienes no; esperamos compartir muchos Halloween más.' },
    { date: '2026-11-13', label: '13 de noviembre de 2026', title: 'Se abrieron las puertas de los 12 Templos', file: '4_recuerdo_presentacion_2_los_12_templos.mp4', type: 'video', story: 'El anuncio de los 12 Templos convocó a quienes querían convertirse en Guardianes y representar un tipo de Pokémon. Se invitó a los aspirantes a elegir su tipo y se anunció un torneo para poner a prueba sus habilidades. Fue el comienzo de una nueva historia para el clan.' },
  ]);
  readonly sortedMemories = computed(() => [...this.memories()].sort((a, b) => b.date.localeCompare(a.date)));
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
