import { Component } from '@angular/core';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideDefinition } from './guide-content';
import { GuidePage } from './guide-page';
import { PVP_GLOSSARY } from './pvp-glossary';
import { TEAMBUILDING_SECTIONS, TEAMBUILDING_SOURCES } from './pvp-teambuilding-content';

@Component({ selector: 'app-pvp-teambuilding', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class PvpTeambuilding {
  readonly guide: GuideDefinition = {
    ...GUIDE_CATALOG.teambuilding,
    sections: TEAMBUILDING_SECTIONS,
    footer: TEAMBUILDING_SOURCES,
    glossary: PVP_GLOSSARY,
  };
}
