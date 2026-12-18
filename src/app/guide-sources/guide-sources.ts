import { Component, computed, input } from '@angular/core';

export interface GuideSource {
  readonly title: string;
  readonly href: string;
  readonly contribution: string;
  readonly author?: string;
  readonly site?: string;
  readonly type?: string;
  readonly published?: string;
  readonly consulted?: string;
}

@Component({
  selector: 'app-guide-sources',
  template: `
    @if (uniqueSources().length) {
      @if (groupTitle(); as title) { <h3 class="heading heading--subsection"><span>{{ title }}</span></h3> }
      @else { <h2 class="heading heading--sources"><span>Fuentes</span></h2> }
      <ul>
        @for (source of uniqueSources(); track $index) {
          <li><a [href]="source.href" target="_blank" rel="noopener noreferrer" [attr.aria-label]="source.title + ' (se abre en una nueva pestaña)'"><i>{{ source.title }}</i></a>@if (source.author) {, {{ source.author }}}@if (source.site && source.site !== source.author) {, {{ source.site }}}@if (source.type) {, {{ source.type }}}@if (source.published) {, publicado: {{ source.published }}}@if (source.consulted) {, consultado: {{ source.consulted }}}@if (source.contribution) { — <span class="source-contribution">{{ source.contribution }}</span>}</li>
        }
      </ul>
    }
  `,
  styles: `:host { display: contents; } ul { margin: 0 0 1em; } li { margin-bottom: .4em; }`,
})
export class GuideSources {
  readonly sources = input.required<readonly GuideSource[]>();
  readonly groupTitle = input<string>();

  readonly uniqueSources = computed(() => {
    const entries = new Map<string, { source: GuideSource; contributions: string[] }>();
    for (const source of this.sources()) {
      const key = source.href.trim();
      const entry = entries.get(key);
      if (!entry) {
        entries.set(key, { source: { ...source, href: key }, contributions: source.contribution ? [source.contribution] : [] });
        continue;
      }
      const first = entry.source;
      entry.source = {
        ...first,
        author: first.author || source.author,
        site: first.site || source.site,
        type: first.type || source.type,
        published: first.published || source.published,
        consulted: first.consulted || source.consulted,
      };
      if (source.contribution && !entry.contributions.includes(source.contribution)) {
        entry.contributions.push(source.contribution);
      }
    }
    return Array.from(entries.values(), ({ source, contributions }) => ({
      ...source,
      contribution: contributions.join(' '),
    }));
  });
}
