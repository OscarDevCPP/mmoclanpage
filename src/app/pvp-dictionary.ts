import { DOCUMENT, ViewportScroller } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, Injector, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GUIDE_CATALOG } from './guide-catalog';
import { PVP_DICTIONARY, PvpTerm } from './pvp-dictionary-data';

const alphabet = ['#', ...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];
const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
const entries = [...PVP_DICTIONARY].sort((a, b) => collator.compare(a.term, b.term));
const letterOf = ({ term }: PvpTerm) => /^[0-9]/.test(term) ? '#' : term[0].toUpperCase();
const groupId = (letter: string) => letter === '#' ? 'letra-numeros' : `letra-${letter.toLowerCase()}`;
const normalize = (value: string) => value.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
const compact = (value: string) => value.replaceAll(' ', '');
const index = entries.map(entry => ({ entry, keys: [entry.term, ...(entry.aliases ?? [])].map(normalize) }));

@Component({
  selector: 'app-pvp-dictionary',
  imports: [RouterLink],
  templateUrl: './pvp-dictionary.html',
  styleUrl: './pvp-dictionary.css',
})
export class PvpDictionary {
  private readonly router = inject(Router);
  private readonly scroller = inject(ViewportScroller);
  private readonly injector = inject(Injector);
  readonly guide = GUIDE_CATALOG.pvpDictionary;
  readonly titleById = new Map(entries.map(({ id, term }) => [id, term]));
  readonly query = signal('');
  readonly matches = computed(() => {
    const query = normalize(this.query());
    if (!query) return this.query().trim() ? [] : entries;
    return index.filter(({ keys }) => keys.some(key => compact(key) === compact(query)
      || key.startsWith(query) || key.includes(` ${query}`))).map(({ entry }) => entry);
  });
  readonly groups = computed(() => {
    const groups = new Map<string, PvpTerm[]>();
    for (const entry of this.matches()) {
      const letter = letterOf(entry);
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter)!.push(entry);
    }
    return alphabet.map(letter => ({ letter, id: groupId(letter), entries: groups.get(letter) ?? [] }));
  });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const header = document.querySelector<HTMLElement>('.site-header');
      if (!header) return;
      const sync = () => host.style.setProperty('--dictionary-sticky-top', `${header.getBoundingClientRect().bottom}px`);
      sync();
      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(sync);
        observer.observe(header);
        destroyRef.onDestroy(() => observer.disconnect());
      }
    });
  }

  returnToSearch(search: HTMLInputElement): void {
    search.closest('.lookup')?.scrollIntoView({ block: 'start' });
    search.focus({ preventScroll: true });
  }

  followFragment(event: MouseEvent, id: string, clearSearch = false): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (clearSearch) this.query.set('');
    const currentUrl = this.router.url;
    if (this.router.parseUrl(currentUrl).fragment === id) {
      // The router ignores same-URL navigation; a search may have changed the layout anyway.
      afterNextRender(() => {
        if (this.router.url === currentUrl) this.scroller.scrollToAnchor(id);
      }, { injector: this.injector });
    }
  }
}
