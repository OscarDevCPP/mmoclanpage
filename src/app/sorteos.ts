import { CinematicPlayer } from './cinematic-player';
import { PresentationState } from './presentation-state';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { skip } from 'rxjs';
import { NgOptimizedImage, NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

const KEY = 'black-talon.sorteos.presentation.v1';
@Component({
  selector: 'app-sorteos', host: { '(window:keydown)': 'onKey($event)' }, imports: [RouterLink, NgOptimizedImage, NgTemplateOutlet, CinematicPlayer], templateUrl: './sorteos.html', styleUrls: ['./missions.css', './mission-guide.css', './sorteos.css']
})
export class Sorteos {
  private readonly presentation = inject(PresentationState);
  private readonly scroller = inject(ViewportScroller);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  readonly guideScenes = [
    { id: 'anuncio', image: 'sorteos/anuncio.svg', alt: 'Socamaru junto al tablón de anuncio y un regalo', title: 'El sorteo semanal', text: '¡Bienvenido! Cada semana anuncio un sorteo con un cosmético o un Pokémon. Me alegra compartirlo con ustedes, jeje. Revisa el anuncio para conocer los detalles.' },
    { id: 'numeros', image: 'sorteos/numeros.svg', alt: 'Tablero de números y monedas que representan disponibilidad y precio', title: 'Números y límites', text: 'En el anuncio les cuento cuántos números hay, cuánto cuestan y el máximo por persona. Pueden cambiar según el premio y la participación, así que mejor revisarlos cada semana 😅.' },
    { id: 'ticket', image: 'sorteos/ticket.svg', alt: 'Lista de misiones y tickets de recompensa', title: 'Un ticket de misiones', text: 'Si te toca un ticket gratuito por misiones, recuerda que cuenta dentro del límite. Por ejemplo, si el máximo es tres y tienes uno gratis, puedes comprar dos más.' },
    { id: 'participar', image: 'sorteos/participar.svg', alt: 'Mensaje para coordinar la participación con Socamaru', title: 'Cómo participar', text: 'Dime los números que deseas y confirmamos si están disponibles por WhatsApp o Discord, o por susurro si estoy conectado en el juego. No uses correo: no podemos confirmar la disponibilidad, jeje.' },
    { id: 'resultado', image: 'sorteos/resultado.svg', alt: 'Reloj y sobre que representan la espera y la revelación del resultado', title: 'El momento del sorteo', text: 'En el anuncio siempre dejo un enlace externo para seguir la cuenta regresiva durante la semana. El domingo a las 12 del mediodía, hora de Perú, la página elige y revela al ganador. ¡Suerte a todos, jeje!' },
    { id: 'fondos', image: 'sorteos/fondos.svg', alt: 'Monedas destinadas a un cofre y a eventos del clan', title: 'Para seguir compartiendo', text: 'Si sale un número que nadie compró, hacemos otro sorteo entre participantes. La recaudación consigue el premio y lo que sobra ayuda a los eventos, premios y wars del clan. Poquito a poquito, seguimos compartiendo.' }
  ];
  readonly guideIndex = [
    { id: 'introduccion', title: 'Cómo funcionan los sorteos' },
    { id: 'anuncio', title: 'Consultar el anuncio del sorteo' },
    { id: 'numeros', title: 'Condiciones del sorteo' },
    { id: 'ticket', title: 'Número gratuito de Misiones' },
    { id: 'participar', title: 'Coordinar un número disponible' },
    { id: 'resultado', title: 'Consultar el resultado' },
    { id: 'fondos', title: 'Destino de la recaudación' }
  ];
  readonly scenes = [
    { ...this.guideScenes[0], image: 'sorteos/plaza-anuncio.svg', alt: 'Dos entrenadores consultan el anuncio de un sorteo en una plaza del clan', speaker: 'Socamaru', text: '¡Bienvenidos al sorteo semanal! Anuncio un cosmético o un Pokémon; revisen el anuncio para conocer los detalles.' },
    { ...this.guideScenes[1], image: 'sorteos/plaza-numeros.svg', alt: 'Ejemplo de números en un panel de la plaza, consultado por dos entrenadores', speaker: 'Socamaru', text: 'El anuncio indica cuántos números hay, su precio y el máximo por persona. Pueden cambiar según el premio y la participación.' },
    { ...this.guideScenes[2], image: 'sorteos/plaza-ticket.svg', alt: 'Un entrenador consulta una tarjeta de ejemplo con el número 7 junto a una lista', speaker: 'Weonaso', text: '¿El ticket gratuito cuenta dentro del máximo?' },
    { ...this.guideScenes[2], image: 'sorteos/plaza-ticket.svg', alt: 'Un entrenador consulta una tarjeta de ejemplo con el número 7 junto a una lista', speaker: 'Socamaru', text: 'Sí. Si el máximo es tres y tienes uno gratis, puedes comprar dos más. La cuenta no perdona. 😅' },
    { ...this.guideScenes[3], image: 'sorteos/plaza-coordinacion.svg', alt: 'Dos entrenadores consultan una lista en la plaza, junto a un símbolo de conversación', speaker: 'GhostyFly', text: '¿Cómo sé si el número que quiero sigue disponible? 😁' },
    { ...this.guideScenes[3], image: 'sorteos/plaza-coordinacion.svg', alt: 'Dos entrenadores consultan una lista en la plaza, junto a un símbolo de conversación', speaker: 'Socamaru', text: 'Dime los números y te confirmo por WhatsApp, Discord o susurro si estoy conectado. No uses correo: no permite confirmar disponibilidad.' },
    { ...this.guideScenes[4], image: 'sorteos/plaza-resultado.svg', alt: 'Entrenadores atentos ante un tablero de resultado simbólico y un reloj en la plaza', speaker: 'Socamaru', text: 'El anuncio incluye un enlace externo para seguir la cuenta regresiva. El domingo a las 12 del mediodía, hora de Perú, la página elige y revela al ganador.' },
    { ...this.guideScenes[5], image: 'sorteos/plaza-fondos.svg', alt: 'Dos entrenadores junto a una mesa comunitaria con un regalo y una caja en la plaza', speaker: 'Socamaru', text: 'Si sale un número no comprado, hacemos otro sorteo entre participantes. La recaudación consigue el premio y el excedente ayuda a eventos, premios y wars del clan.' },
  ];
  readonly player = viewChild(CinematicPlayer);
  readonly replayMode = signal(false);
  readonly index = signal(0);
  readonly guide = signal(false);
  private initialGuide(): boolean {
    if (this.guideIndex.some(scene => scene.id === this.route.snapshot.fragment)) return true;
    try { return localStorage.getItem(KEY) === 'seen'; } catch { return false; }
  }
  constructor() {
    this.presentation.active.set(true);
    afterNextRender(() => {
      setTimeout(() => delete this.host.ownerDocument.documentElement.dataset['presentationSeen']);
      if (this.initialGuide()) {
        this.guide.set(true);
        this.presentation.active.set(false);
        const fragment = this.route.snapshot.fragment;
        if (fragment) setTimeout(() => {
          if (this.destroyRef.destroyed) return;
          this.scroller.scrollToAnchor(fragment);
          const element = this.host.ownerDocument.getElementById(fragment);
          element?.focus({ preventScroll: true });
        });
      }
    });
    this.destroyRef.onDestroy(() => this.presentation.active.set(false));
    this.route.fragment.pipe(skip(1), takeUntilDestroyed()).subscribe(fragment => {
      if (this.guideIndex.some(scene => scene.id === fragment)) { this.guide.set(true); this.presentation.active.set(false); }
    });
  }
  private focus(selector: string) {
    setTimeout(() => {
      if (this.destroyRef.destroyed) return;
      const element = this.host.querySelector<HTMLElement>(selector);
      if (!element) return;
      element.focus({ preventScroll: true });
      const offset = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 60) + 16;
      const top = element.getBoundingClientRect().top;
      if (top < offset || top > window.innerHeight - element.offsetHeight) {
        window.scrollTo({ top: window.scrollY + top - offset, behavior: 'instant' });
      }
    });
  }
  step(delta: number) {
    const next = this.index() + delta;
    if (next >= this.scenes.length) { this.finish(); return; }
    if (next < 0) return;
    this.index.set(next); this.focus('.cinematic h2');
  }
  finish() {
    try { localStorage.setItem(KEY, 'seen'); } catch { /* preference remains in this view */ }
    this.guide.set(true); this.presentation.active.set(false); this.focus('.intro h1');
  }
  replay() {
    if (this.route.snapshot.fragment) void this.router.navigate([], { relativeTo: this.route, fragment: undefined, replaceUrl: true });
    this.replayMode.set(true); this.index.set(0); this.guide.set(false); this.presentation.active.set(true); this.focus('.cinematic h2');
  }
  onKey(event: KeyboardEvent) {
    if (this.guide() || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target?.isContentEditable || target?.closest('button, a, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const player = this.player(); if (player && !player.complete()) player.reveal(); else this.step(event.key === 'ArrowRight' ? 1 : -1); }
  }
}
