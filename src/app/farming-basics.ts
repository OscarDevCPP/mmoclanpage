import { Component } from '@angular/core';
import { FARMING_BASICS_FOOTER, FARMING_BASICS_SECTIONS } from './farming-basics-data';
import { FARMING_BASICS_GLOSSARY } from './farming-basics-glossary';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideDefinition } from './guide-content';
import { GuidePage } from './guide-page';

@Component({ selector: 'app-farming-basics', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class FarmingBasics {
  readonly guide: GuideDefinition = {
    ...GUIDE_CATALOG.farmingBasics,
    sections: FARMING_BASICS_SECTIONS,
    footer: FARMING_BASICS_FOOTER,
    glossary: FARMING_BASICS_GLOSSARY,
    aliases: {
      entrenadores: 'lideres',
      'mejorar-equipo': 'eventos',
      'otros-farmeos': 'equipo-gimnasios',
    },
  };
}
