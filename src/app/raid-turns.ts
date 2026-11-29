import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { pokemonSprite } from './pokemon-icons';
import { PokemonSprite } from './pokemon-sprite';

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
  imports: [PokemonSprite],
  templateUrl: './raid-turns.html',
  styleUrl: './raid-turns.css',
})
export class RaidTurns {
  readonly turns = input.required<readonly RaidTurn[]>();
  protected readonly filters = [0, 1, 2, 3, 4] as const;
  protected readonly seat = signal<(typeof this.filters)[number]>(0);
  protected readonly turnIndex = linkedSignal({ source: this.turns, computation: () => 0 });
  protected readonly currentTurn = computed(() => this.turns()[this.turnIndex()]);
  protected readonly visibleActions = computed(() => {
    const seat = this.seat();
    return (this.currentTurn()?.actions ?? [])
      .map((action, index) => ({ ...action, seat: index + 1 }))
      .filter(action => seat === 0 || action.seat === seat)
      .map(action => ({
        ...action,
        actors: action.pokemon ? action.pokemon.split(' o ').map(name => ({ name, sprite: pokemonSprite(name) })) : [],
      }));
  });

  protected goTo(index: number): void {
    if (index >= 0 && index < this.turns().length) this.turnIndex.set(index);
  }
}
