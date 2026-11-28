import { Component } from '@angular/core';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideDefinition } from './guide-content';
import { GuidePage } from './guide-page';
import { HUB_FOOTER, HUB_GLOSSARY, HUB_SECTIONS } from './pokemmo-hub-data';

@Component({ selector: 'app-pokemmo-hub', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class PokemmoHub {
  readonly guide: GuideDefinition = {
    ...GUIDE_CATALOG.pokemmoHub,
    sections: HUB_SECTIONS,
    footer: HUB_FOOTER,
    glossary: HUB_GLOSSARY,
  };
}
