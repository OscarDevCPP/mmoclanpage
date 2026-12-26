import { Component, computed, input } from '@angular/core';

export interface GuideSingleSource {
  readonly title: string;
  readonly href: string;
  readonly contribution: string;
  readonly author?: string;
  readonly site?: string;
  readonly type?: string;
  readonly published?: string;
  readonly consulted?: string;
}

interface GuideSourceLink {
  readonly title: string;
  readonly href: string;
}

export interface GuideSourceGroup {
  readonly title: string;
  readonly format?: never;
  readonly contribution: string;
  readonly resources: readonly GuideSourceLink[];
}

export interface GuideAnnotatedSourceGroup {
  readonly title: string;
  readonly format: 'annotated';
  readonly contribution?: string;
  readonly resources: readonly (GuideSourceLink & {
    readonly author?: string;
    readonly contribution?: string;
    readonly joinWith?: 'y';
  })[];
}

export type GuideSource = GuideSingleSource | GuideSourceGroup | GuideAnnotatedSourceGroup;

@Component({
  selector: 'app-guide-sources',
  template: `
    @if (uniqueSources().length) {
      <h2 class="heading heading--sources"><span>Fuentes</span></h2>
      <ul>
        @for (source of uniqueSources(); track $index) {
          <li [class.annotated]="'resources' in source && source.format === 'annotated'">@if ('resources' in source) {
            @if (source.format === 'annotated') {
              <strong>{{ source.title }}.</strong>
              @for (resource of source.resources; track resource.href; let first = $first) {
                <ng-container>{{ first ? ' ' : resource.joinWith === 'y' ? ' y ' : '; ' }}</ng-container><a [href]="resource.href" target="_blank" rel="noopener noreferrer" [attr.aria-label]="source.title + ' — ' + resource.title + ' (se abre en una nueva pestaña)'">{{ resource.title }}</a>@if (resource.author) { ({{ resource.author }})}@if (resource.contribution) {: <span class="source-contribution">{{ resource.contribution }}</span>}
              }@if (source.contribution) {: <span class="source-contribution">{{ source.contribution }}</span>}.
            } @else { <i>{{ source.title }}</i> — <span class="source-contribution">{{ source.contribution }}</span> (@for (resource of source.resources; track resource.href; let last = $last) {<a [href]="resource.href" target="_blank" rel="noopener noreferrer" [attr.aria-label]="source.title + ' — ' + resource.title + ' (se abre en una nueva pestaña)'">{{ resource.title }}</a>@if (!last) {; }}). }
          } @else {<a [href]="source.href" target="_blank" rel="noopener noreferrer" [attr.aria-label]="source.title + ' (se abre en una nueva pestaña)'"><i>{{ source.title }}</i></a>@if (source.author) {, {{ source.author }}}@if (source.site && source.site !== source.author) {, {{ source.site }}}@if (source.type) {, {{ source.type }}}@if (source.published) {, publicado: {{ source.published }}}@if (source.consulted) {, consultado: {{ source.consulted }}}@if (source.contribution) { — <span class="source-contribution">{{ source.contribution }}</span>}}</li>
        }
      </ul>
    }
  `,
  styles: `:host { display: contents; } ul { margin: 0 0 1em; } li { margin-bottom: .4em; } .annotated { overflow-wrap: anywhere; }`,
})
export class GuideSources {
  readonly sources = input.required<readonly GuideSource[]>();

  readonly uniqueSources = computed(() => {
    const entries = new Map<string, { source: GuideSingleSource; contributions: string[] }>();
    const result: GuideSource[] = [];
    for (const source of this.sources()) {
      if ('resources' in source) { result.push(source); continue; }
      const key = source.href.trim();
      const entry = entries.get(key);
      if (!entry) {
        const entry = { source: { ...source, href: key }, contributions: source.contribution ? [source.contribution] : [] };
        entries.set(key, entry);
        result.push(entry.source);
        continue;
      }
      const first = entry.source;
      Object.assign(entry.source, {
        ...first,
        author: first.author || source.author,
        site: first.site || source.site,
        type: first.type || source.type,
        published: first.published || source.published,
        consulted: first.consulted || source.consulted,
      });
      if (source.contribution && !entry.contributions.includes(source.contribution)) {
        entry.contributions.push(source.contribution);
      }
    }
    for (const { source, contributions } of entries.values()) {
      Object.assign(source, { contribution: contributions.join(' ') });
    }
    return result;
  });
}
