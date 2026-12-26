import { Directive, inject, TemplateRef } from '@angular/core';
import type { InlineRunsContext } from './guide-content';

@Directive({ selector: 'ng-template[appGuideInlineRuns]', exportAs: 'appGuideInlineRuns' })
export class GuideInlineRuns {
  readonly template = inject<TemplateRef<InlineRunsContext>>(TemplateRef);

  static ngTemplateContextGuard(_directive: GuideInlineRuns, context: unknown): context is InlineRunsContext {
    return true;
  }
}
