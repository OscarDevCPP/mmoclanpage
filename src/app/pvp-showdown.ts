import { Component } from '@angular/core';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideDefinition } from './guide-content';
import { GuidePage } from './guide-page';
import { PVP_GLOSSARY } from './pvp-glossary';
import { SHOWDOWN_SECTIONS, SHOWDOWN_SOURCES } from './pvp-showdown-content';

@Component({ selector: 'app-pvp-showdown', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class PvpShowdown {
  readonly guide: GuideDefinition = {
    ...GUIDE_CATALOG.showdown,
    sections: SHOWDOWN_SECTIONS,
    footer: SHOWDOWN_SOURCES,
    glossary: PVP_GLOSSARY,
    description: 'Aprende a entrar a PokeMMO Showdown, importar y validar equipos, retar a un amigo y consultar herramientas de PvP.',
  };
}
