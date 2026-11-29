import { Component, input } from '@angular/core';

export interface RaidAction {
  readonly pokemon: string;
  readonly move: string;
  readonly target?: string;
}

export interface RaidTurn {
  readonly number: number;
  readonly actions: readonly RaidAction[];
  readonly note?: string;
}

@Component({
  selector: 'app-raid-turns',
  templateUrl: './raid-turns.html',
  styleUrl: './raid-turns.css',
})
export class RaidTurns {
  readonly turns = input.required<readonly RaidTurn[]>();
}
