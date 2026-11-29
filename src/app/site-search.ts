import { Component, computed, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationSkipped, NavigationStart, Router, RouterLink } from '@angular/router';

function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

@Component({
  selector: 'app-site-search',
  imports: [RouterLink],
  templateUrl: './site-search.html',
  styleUrl: './site-search.css',
})
export class SiteSearch {
  private readonly router = inject(Router);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('searchDialog');
  readonly opened = output<void>();
  readonly query = signal('');

  // Use the registered page titles so newly published routes are searchable automatically.
  private readonly pages = this.router.config.flatMap(({ path, title, redirectTo, outlet }) => {
    if (path === undefined || typeof title !== 'string' || redirectTo !== undefined ||
        (outlet && outlet !== 'primary') || /[:*]/.test(path)) return [];
    const label = title.replace(/ · (?:El Compendio · )?Black Talon$/, '');
    const section = path.startsWith('compendio/') ? 'El Compendio' :
      path.startsWith('actividades/') ? 'Actividades' : path ? 'Página' : 'Inicio';
    return [{
      label, section, path: '/' + path,
      keywords: normalize(label + ' ' + path.replace(/[/-]/g, ' ')),
    }];
  });

  readonly results = computed(() => {
    const query = normalize(this.query()).trim();
    if (!query) return [];
    const words = query.split(/\s+/);
    return this.pages.filter(page => words.every(word => page.keywords.includes(word)));
  });
  readonly status = computed(() => {
    if (!this.query().trim()) return 'Escribe el nombre de una página, actividad o guía.';
    const count = this.results().length;
    if (!count) return 'No hay resultados. Prueba con otra palabra.';
    return count === 1 ? '1 resultado' : `${count} resultados`;
  });

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationStart || event instanceof NavigationSkipped)) return;
      const dialog = this.dialog()?.nativeElement;
      if (dialog?.open) dialog.close();
    });
  }

  open(dialog: HTMLDialogElement): void {
    this.query.set('');
    dialog.showModal();
    this.opened.emit();
  }
}
