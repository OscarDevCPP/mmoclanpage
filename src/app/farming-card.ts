import { NgTemplateOutlet } from '@angular/common';
import { Component, input, type TemplateRef } from '@angular/core';
import type { FarmingCardBlock, InlineRunsContext } from './guide-content';

@Component({
  selector: 'app-farming-card',
  imports: [NgTemplateOutlet],
  templateUrl: './farming-card.html',
  styleUrl: './farming-card.css',
})
export class FarmingCard {
  readonly card = input.required<FarmingCardBlock>();
  readonly renderRuns = input.required<TemplateRef<InlineRunsContext>>();
  readonly aliases = input<Readonly<Record<string, string>>>();
}
