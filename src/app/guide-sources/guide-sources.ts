import { Component, input } from '@angular/core';

export interface GuideSource {
  readonly title: string;
  readonly href: string;
  readonly contribution?: string;
  readonly author?: string;
  readonly site?: string;
  readonly type?: string;
  readonly published?: string;
  readonly consulted?: string;
}

@Component({
  selector: 'app-guide-sources',
  template: `
    @if (sources().length) {
      <h2 class="heading heading--sources"><span>Fuentes</span></h2>
      <ul>
        @for (source of sources(); track $index) {
          <li><a [href]="source.href"><i>{{ source.title }}</i></a>@if (source.author) {, {{ source.author }}}@if (source.site && source.site !== source.author) {, {{ source.site }}}@if (source.type) {, {{ source.type }}}@if (source.published) {, publicado: {{ source.published }}}@if (source.consulted) {, consultado: {{ source.consulted }}}@if (source.contribution) { — {{ source.contribution }}}</li>
        }
      </ul>
    }
  `,
  styles: `:host { display: contents; } ul { margin: 0 0 1em; } li { margin-bottom: .4em; }`,
})
export class GuideSources {
  readonly sources = input.required<readonly GuideSource[]>();
}
