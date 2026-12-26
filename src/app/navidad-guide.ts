import { Component } from '@angular/core';
import { GUIDE_CATALOG } from './guide-catalog';
import { GuidePage } from './guide-page';
import { NAVIDAD_SECTIONS, NAVIDAD_FOOTER, NAVIDAD_GLOSSARY, NAVIDAD_ALIASES } from './navidad-guide-data';
import type { GuideDefinition } from './guide-content';

@Component({
  selector: 'app-navidad-guide',
  imports: [GuidePage],
  template: '<app-guide-page [guide]="guide" />',
  styles: ':host { overflow-wrap: anywhere; }',
})
export class NavidadGuide {
  readonly guide: GuideDefinition = {
    ...GUIDE_CATALOG.navidad, sections: NAVIDAD_SECTIONS, footer: NAVIDAD_FOOTER,
    glossary: NAVIDAD_GLOSSARY, aliases: NAVIDAD_ALIASES,
  };
}
