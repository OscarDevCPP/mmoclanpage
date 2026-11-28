import { PVP_DICTIONARY } from './pvp-dictionary-data';

/** Guide popups use the same definition as the dictionary entry with this ID. */
export const PVP_GLOSSARY: Readonly<Record<string, string>> = Object.fromEntries(
  PVP_DICTIONARY.map(({ id, definition }) => [id, definition]),
);

// Preserve the introduction’s existing popup keys and visible labels.
const introductionTerms = {
  Singles: 'singles', Doubles: 'doubles', Randoms: 'randoms', tiers: 'tier',
  OU: 'ou', UU: 'uu', NU: 'nu', STAB: 'stab', IV: 'iv', EV: 'ev', core: 'core',
} as const;

export const PVP_INTRODUCTION_GLOSSARY: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(introductionTerms).map(([label, id]) => [label, PVP_GLOSSARY[id]]),
);
