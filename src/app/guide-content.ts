import type { RegionalRaid } from './regional-raid-selector';
import type { WinterImageDecoration } from './winter-image';
import type { RaidTurn } from './raid-turns';
import type { PokemonBuild } from './pokemon-build';
import type { GuideSource } from './guide-sources/guide-sources';
import type { GuideTopic } from './guide-routing';

export type InlineMark =
  | { readonly kind: 'glossary'; readonly term: string }
  | { readonly kind: 'item-icon' }
  | { readonly kind: 'emphasis' }
  | { readonly kind: 'italic' }
  | { readonly kind: 'language'; readonly value: string }
  | { readonly kind: 'time'; readonly datetime: string }
  | { readonly kind: 'strong' }
  | { readonly kind: 'link'; readonly href: string; readonly fragment?: string };
export interface InlineRun { readonly text: string; readonly marks: readonly InlineMark[]; }
export interface InlineRunsContext { readonly $implicit: readonly InlineRun[]; }
export interface GuideNoteContent {
  readonly title: string | readonly InlineRun[];
  readonly runs: readonly InlineRun[];
}
export interface GuideNoteContext {
  readonly $implicit: GuideNoteContent & { readonly id: string; readonly tone?: GuideNoteTone };
  readonly label?: string;
}
export interface FarmingCardBlock {
  readonly kind: 'farming-card';
  readonly id: string;
  readonly title: string;
  readonly accent?: 'carmine' | 'gold' | 'pine';
  readonly focusOnNavigate?: true;
  readonly investment: readonly InlineRun[];
  readonly requirements: readonly InlineRun[];
  readonly reward: readonly InlineRun[];
  readonly recommendedFor: readonly InlineRun[];
  readonly objective: readonly InlineRun[];
  readonly steps: readonly [FarmingStep, ...FarmingStep[]];
  readonly downside: readonly InlineRun[];
  readonly tip: GuideNoteContent;
  readonly verdict: readonly InlineRun[];
}
interface FarmingStep { readonly id: string; readonly runs: readonly InlineRun[]; }
export type GuideNoteTone = 'info' | 'recommendation' | 'trick' | 'warning';
export type GuideHeadingRole = 'section' | 'subsection' | 'sources';
export type HeadingAdornment = 'pennant' | 'pennant-strip';
export type GuideBlock =
  | { readonly kind: 'sources'; readonly id: string; readonly sources: readonly GuideSource[] }
  | { readonly kind: 'heading'; readonly id: string; readonly level: 2 | 3 | 4 | 5; readonly role: GuideHeadingRole; readonly adornment?: HeadingAdornment; readonly runs: readonly InlineRun[]; readonly focusOnNavigate?: true }
  | { readonly kind: 'note-title'; readonly id: string; readonly runs: readonly InlineRun[] }
  | { readonly kind: 'paragraph'; readonly id: string; readonly runs: readonly InlineRun[] }
  | { readonly kind: 'table'; readonly id: string; readonly labelledBy: string; readonly columns: readonly [string, string]; readonly rows: readonly { readonly id: string; readonly label: string; readonly runs: readonly InlineRun[] }[] }
  | { readonly kind: 'list'; readonly id: string; readonly ordered: boolean; readonly start?: number; readonly grid?: boolean; readonly itemCards?: boolean; readonly items: readonly { readonly id: string; readonly runs: readonly InlineRun[] }[] }
  | { readonly kind: 'image'; readonly winter: WinterImageDecoration; readonly id: string; readonly src: string; readonly alt: string; readonly width: number; readonly height: number; readonly caption?: string; readonly layout: 'wide' | 'aside' }
  | { readonly kind: 'breeding-simulator'; readonly id: string }
  | { readonly kind: 'diagram'; readonly id: string; readonly description: string }
  | FarmingCardBlock
  | { readonly kind: 'regional-raids'; readonly id: string; readonly intro?: string; readonly raids: readonly RegionalRaid[] }
  | { readonly kind: 'raid-turns'; readonly id: string; readonly turns: readonly RaidTurn[] }
  | { readonly kind: 'builds'; readonly id: string; readonly builds: readonly PokemonBuild[]; readonly collapsible?: boolean; readonly grid?: boolean; readonly hideUnspecified?: boolean; readonly stackWhenNarrow?: boolean }
  | (GuideNoteContext['$implicit'] & { readonly kind: 'tip' })
  | { readonly kind: 'subsection'; readonly id: string; readonly blocks: readonly GuideBlock[] }
  | { readonly kind: 'disclosure'; readonly id: string; readonly title: string; readonly blocks: readonly GuideBlock[] };
export interface GuideSection { readonly id: string; readonly blocks: readonly GuideBlock[]; readonly focusOnNavigate?: true; }

export interface GuideDefinition {
  readonly title: string; readonly category: string; readonly path: string; readonly subtitle: string;
  readonly contents: readonly GuideTopic[];
  readonly sections: readonly GuideSection[]; readonly footer?: readonly GuideBlock[];
  readonly glossary?: Readonly<Record<string, string>>; readonly adviceSection?: string; readonly aliases?: Readonly<Record<string, string>>; readonly description?: string;
}
