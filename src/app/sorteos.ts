import { WinterImage } from './winter-image';
import { CinematicPlayer } from './cinematic-player';
import { PresentationState } from './presentation-state';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { skip } from 'rxjs';
import { NgOptimizedImage, NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

const KEY = 'black-talon.sorteos.presentation.v1';
@Component({
  selector: 'app-sorteos', host: { '(window:keydown)': 'onKey($event)' }, imports: [WinterImage, RouterLink, NgOptimizedImage, NgTemplateOutlet, CinematicPlayer], templateUrl: './sorteos.html', styleUrls: ['./missions.css', './mission-guide.css', './sorteos.css']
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
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "Socamaru", text: "Justo a tiempo, camarada. Acércate al tablero. ¿Ya le echaste el ojo a algún número?" },
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "GhostyFly", text: "Yo sí. El nueve. Lo soñé anoche." },
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "Socamaru", text: "¿Y en el sueño te avisaron que ya estaba ocupado?" },
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "GhostyFly", text: "No. Pero traigo el ticket de la misión. ¿Eso no me da prioridad?" },
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "Socamaru", text: "Te da un ticket, Ghosty. El nueve sigue ocupado." },
    { ...this.guideScenes[1], title: "El tablero", image: "sorteos/plaza-numeros.svg", alt: "Un tablero ilustrativo con números en la plaza", speaker: "Weonaso", text: "Dale vuelta al papel." },
    { ...this.guideScenes[1], title: "El ticket", image: "sorteos/cine/ticket-seis.svg", alt: "Un ticket ilustrativo con el número seis junto a una lista", speaker: "GhostyFly", text: "¡Un seis! ¿Ese está libre?" },
    { ...this.guideScenes[1], title: "El ticket", image: "sorteos/cine/ticket-seis.svg", alt: "Un ticket ilustrativo con el número seis junto a una lista", speaker: "Socamaru", text: "Ese sí. Camarada, escoge el tuyo antes de que a este le dé por probar con el tablero entero." },
  ];
  readonly player = viewChild(CinematicPlayer);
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
    this.index.set(0); this.guide.set(false); this.presentation.active.set(true); this.focus('.cinematic h2');
  }
  onKey(event: KeyboardEvent) {
    if (this.guide() || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target?.isContentEditable || target?.closest('button, a, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const player = this.player(); if (player && !player.complete()) player.reveal(); else this.step(event.key === 'ArrowRight' ? 1 : -1); }
  }
}
