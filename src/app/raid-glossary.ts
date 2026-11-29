import type { InlineRun } from './guide-content';
import { PVP_GLOSSARY } from './pvp-glossary';

const shared = ['set', 'support', 'iv', 'ev', 'boost'] as const;
type SharedTerm = typeof shared[number];
const specific = {
  raid: 'Combate cooperativo en el que un grupo de jugadores se enfrenta a un Pokémon principal y sus aliados.',
  boss: 'Pokémon principal de la raid. Para ganar hay que derrotarlo, no solo derrotar a sus aliados.',
  adds: 'Pokémon del bando del boss que lo acompañan durante la raid. Algunos turnos exigen apuntar a uno de ellos en vez de al boss.',
  eo: 'Entrenador Original. En los requisitos de la raid, «tu EO» significa que tu personaje figura como entrenador original del Pokémon.',
  link: 'Grupo que forman los jugadores en PokeMMO para entrar juntos al combate. En estas raids se forma con cuatro personas.',
  strat: 'Abreviatura de «estrategia». En el chat identifica el plan de equipos y turnos que seguirá el grupo.',
  puesto: 'P1 significa jugador 1; P2, P3 y P4 son los demás puestos de la estrategia. No indican el orden en que actúan los Pokémon.',
} as const;

type RaidTerm = SharedTerm | keyof typeof specific;
export const RAID_GLOSSARY: Readonly<Record<RaidTerm, string>> = {
  ...specific,
  ...Object.fromEntries(shared.map(id => [id, PVP_GLOSSARY[id]])) as Record<SharedTerm, string>,
};

export const raidTerm = (term: RaidTerm, label: string): InlineRun => ({ text: label, marks: [{ kind: 'glossary', term }] });
