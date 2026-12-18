import { Component } from '@angular/core';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import { kantoChapterDrafts, kantoFirstSources, kantoGuideStratsSources } from './kanto-speedrun-draft';
import type { GuideDefinition } from './guide-content';
import type { GuideSource } from './guide-sources/guide-sources';

const forum = kantoFirstSources.filter(source => source.href.startsWith('https://forums.pokemmo.com/'));
const kantoSources: readonly GuideSource[] = [
  { title: 'Foro oficial de PokeMMO', contribution: 'Guías comunitarias: Biel traduce a DoctorPBC para el Rubí, el pase y el Zafiro; no se ha comprobado en el cliente y la relación con Cueva Celeste no confirma otras condiciones actuales. Respuestas sobre Bill no establecen su estado tras la Liga; tampoco se han confirmado en el cliente la segunda contraseña del Almacén ni el recorrido por sus paneles. Recorrido de Paleta a Carmín consultado el 14 de diciembre de 2026.', resources: forum.map((source, index) => ({ href: source.href, title: ['Islas Sevii', 'Bill e islas', 'Kanto'][index] })) },
  ...kantoFirstSources.filter(source => !source.href.startsWith('https://forums.pokemmo.com/')),
  { title: 'Guide Strats — ReOcelot', contribution: 'Guías y capturas de Rojo Fuego y Verde Hoja: rocas de Monte Ascuas, ruta geométrica de Cueva Cascada, escaleras de Túnel Roca y recorrido de Silph Co.; con marcas originales y añadidas. Túnel Roca y Silph consultados o capturados el 14 de diciembre de 2026; Rubí y Zafiro consultados el 18 de diciembre de 2026. La geometría no acredita eventos ni permisos actuales de PokeMMO.', resources: kantoGuideStratsSources.map((source, index) => ({ href: source.href, title: ['Rubí', 'Zafiro', 'Túnel Roca', 'Silph Co.'][index] })) },
];

const guide = (index: number): GuideDefinition => {
  const chapter = kantoChapterDrafts[index];
  const sections: GuideDefinition['sections'] = index === 3 ? [...chapter.sections, { id: 'fuentes', blocks: [{ kind: 'heading', id: 'fuentes-anteriores-titulo', level: 2, role: 'section', runs: [{ text: 'Fuentes', marks: [] }] }, { kind: 'paragraph', id: 'fuentes-anteriores-enlace', runs: [{ text: 'Consulta la lista completa de fuentes en el capítulo final.', marks: [{ kind: 'link', href: '/compendio/pve/speedrun-kanto/zafiro-team-rocket', fragment: 'fuentes' }] }] }] }] : chapter.sections;
  return {
    title: GUIDE_CATALOG.speedrunKanto.title, category: 'PvE', path: index === 0 ? '/compendio/pve/speedrun-kanto' : `/compendio/pve/speedrun-kanto/${chapter.slug}`,
    subtitle: chapter.title,
    sections,
    contents: sections.map(section => ({ id: section.id, title: section.blocks[0].kind === 'heading' ? section.blocks[0].runs[0].text : section.id })),
    footer: index === kantoChapterDrafts.length - 1 ? [
      { kind: 'sources', id: 'fuentes-kanto', sources: kantoSources },
    ] : undefined,
  };
};

@Component({ selector: 'app-kanto-chapter-one', imports: [GuidePage], template: '<app-guide-page [guide]="guide" [chapterContents]="chapters" />' })
export class KantoChapterOne { readonly chapters = [0, 1, 2, 3, 4, 5].map(guide); readonly guide = this.chapters[0]; }
@Component({ selector: 'app-kanto-chapter-two', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterTwo { readonly guide = guide(1); }
@Component({ selector: 'app-kanto-chapter-three', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterThree { readonly guide = guide(2); }
@Component({ selector: 'app-kanto-chapter-four', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFour { readonly guide = guide(3); }

@Component({ selector: 'app-kanto-chapter-five', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterFive { readonly guide = guide(4); }
@Component({ selector: 'app-kanto-chapter-six', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class KantoChapterSix { readonly guide = guide(5); }
