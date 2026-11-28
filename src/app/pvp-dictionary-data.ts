import entries from './pvp-dictionary.json';

export interface PvpTerm {
  readonly id: string;
  readonly term: string;
  readonly definition: string;
  readonly aliases?: readonly string[];
  readonly related?: readonly string[];
  readonly example?: string;
}

export const PVP_DICTIONARY: readonly PvpTerm[] = entries;
