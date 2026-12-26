import { Component } from '@angular/core';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import { PVP_GLOSSARY } from './pvp-glossary';
import type { GuideBlock, GuideDefinition, InlineRun } from './guide-content';
import type { PokemonBuild, Stat } from './pokemon-build';

const text = (value: string): InlineRun[] => [{ text: value, marks: [] }];
const term = (value: string): InlineRun => ({ text: value, marks: [{ kind: 'glossary', term: value }] });
const paragraph = (id: string, value: string): GuideBlock => ({ kind: 'paragraph', id, runs: text(value) });
const heading = (id: string, title: string, level: 2 | 3): GuideBlock => ({
  kind: 'heading', id, level, role: level === 2 ? 'section' : 'subsection',
  ...(level === 2 ? { adornment: 'pennant' as const } : {}), runs: text(title),
});
const exact = (value: string) => ({ kind: 'exact' as const, value });
const unknown = { kind: 'unknown' } as const;
const unspecified = () => ({ PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown });
const build = (name: string, nature: PokemonBuild['nature'], ability: PokemonBuild['ability'], moves: string[], attack?: Stat): PokemonBuild => ({
  name, iv: attack ? { ...unspecified(), [attack]: { kind: 'exact', value: 31, recommended: true }, Velocidad: { kind: 'exact', value: 31, recommended: true } } : unspecified(),
  ev: attack ? { ...unspecified(), [attack]: { kind: 'exact', value: 252 }, Velocidad: { kind: 'exact', value: 252 } } : unspecified(), nature, ability, item: unknown, moves: moves.map(exact),
});
const builds: PokemonBuild[] = [
  build('Starmie', { kind: 'allowed', values: ['Modesta', 'Miedosa'] }, exact('Cura Natural'), ['Surf', 'Rayo', 'Psíquico', 'Rayo Hielo'], 'Ataque Especial'),
  build('Gallade', { kind: 'allowed', values: ['Alegre', 'Firme'] }, exact('Cortante'), ['Hoja Aguda', 'Psicocorte', 'Golpe Aéreo', 'Cuchillada'], 'Ataque'),
  build('Gyarados', { kind: 'allowed', values: ['Alegre', 'Firme'] }, { kind: 'allowed', values: ['Intimidación', 'Autoestima'] }, ['Latigazo', 'Cascada', 'Colmillo Hielo', 'Danza Dragón'], 'Ataque'),
  build('Krookodile', { kind: 'allowed', values: ['Alegre', 'Firme'] }, exact('Autoestima'), ['Terremoto', 'Triturar', 'Avalancha', 'Corte'], 'Ataque'),
  build('Porygon-Z', { kind: 'allowed', values: ['Miedosa', 'Modesta'] }, unknown, ['Rayo', 'Rayo Hielo', 'Recuperación', 'Triataque'], 'Ataque Especial'),
  build('Geodude', unknown, exact('Robustez'), ['Trampa Rocas']),
];

const guide: GuideDefinition = {
  title: GUIDE_CATALOG.speedrun.title, category: 'PvE', path: GUIDE_CATALOG.speedrun.path,
  subtitle: GUIDE_CATALOG.speedrun.subtitle, contents: GUIDE_CATALOG.speedrun.contents,
  glossary: { sweeper: PVP_GLOSSARY['sweeper'], support: PVP_GLOSSARY['support'] },
  aliases: { introduccion: 'punto-de-partida' },
  sections: [
    { id: 'introduccion', blocks: [
      heading('introduccion-titulo', 'Introducción', 2),
      paragraph('significado', 'Un speedrun consiste en completar un juego o un objetivo lo más rápido posible. En PokeMMO, puedes hacerlo para pasar la historia de una región en el menor tiempo posible.'),
      paragraph('motivos', 'Pasar la historia con cuentas secundarias te permite aprovechar eventos y capturar Pokémon alfa para farmear. También puedes avanzar hacia objetivos a largo plazo, como completar la Pokédex en cada cuenta.'),
    ] },
    { id: 'preparacion', blocks: [
      heading('preparacion-titulo', 'Preparación', 2),
      { kind: 'paragraph', id: 'roles', runs: [
        ...text('Prepara al menos un '), term('sweeper'), ...text(' para pasar la historia. Si lo necesitas, prepara un segundo. También puedes llevar a Geodude como '), term('support'), ...text('.'),
      ] },
      { kind: 'subsection', id: 'atacante', blocks: [
        heading('iv-ev-titulo', 'IV y EV del Sweeper', 3),
        paragraph('evs', 'Entrena 252 EV en Ataque para un sweeper físico o en Ataque Especial para uno especial, y otros 252 EV en Velocidad.'),
        paragraph('ivs', 'Busca 31 IV en Ataque o Ataque Especial, según el Pokémon, y otros 31 en Velocidad. Si quieres gastar menos, entre 27 y 30 IV en ambos también sirven.'),
      ] },
      { kind: 'subsection', id: 'apoyo', blocks: [
        heading('recomendados-titulo', 'Pokémon recomendados', 3),
        paragraph('sets', 'Elige entre estos cinco sweepers. Para Starmie, elige Modesta o, como alternativa, Miedosa. En Gyarados, Autoestima es una habilidad oculta. Geodude es opcional: prepáralo al nivel 12 con Robustez y Trampa Rocas, sin requisitos especiales de IV o EV.'),
        { kind: 'builds', id: 'pokemon-recomendados', builds, hideUnspecified: true },
      ] },
      { kind: 'subsection', id: 'nivel', blocks: [
        heading('consideraciones-titulo', 'Consideraciones', 3),
        paragraph('limite', 'Sube tu Pokémon ofensivo inicial hasta el nivel 20, sin pasarte: es el límite inicial de obediencia. Si todavía no tienes todos los movimientos de su ficha, enséñaselos mientras avanzas.'),
        { kind: 'tip', id: 'entrenamiento', title: 'Entrena sin ganar experiencia', runs: text('Usa Training Link para entrenar EV sin ganar experiencia. Si no lo tienes, encarga el entrenamiento a un compañero de confianza o usa vitaminas, como Proteína, Calcio y Carburante.') },
        { kind: 'subsection', id: 'kanto', blocks: [
          { kind: 'paragraph', id: 'enlace-kanto', runs: [ ...text('Ya tenemos una guía más detallada para pasar la historia de Kanto. Empieza por la '), { text: 'Guía de Speedrun - Kanto', marks: [{ kind: 'link', href: '/compendio/pve/speedrun-kanto' }] }, ...text('.') ] },
        ] },
      ] },
    ] },
  ],
  footer: [{ kind: 'sources', id: 'fuentes-speedrun', sources: [
    { title: 'Límites de nivel', href: 'https://pokemmo.info/', contribution: 'Referencia comunitaria de los límites de obediencia regionales.' },
    { title: 'Training Link', href: 'https://www.pikammo.fr/Pokemmo/en/items/training-link', contribution: 'Efecto del objeto sobre EV y experiencia.' },
    { title: 'PikaMMO — Pokédex', contribution: 'Referencias comunitarias de especies, habilidades y movimientos para PokeMMO.', resources: [
      { title: 'Starmie', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/starmie' },
      { title: 'Gallade', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/gallade' },
      { title: 'Krookodile', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/krookodile' },
    ] },
    { title: 'MMOBreeder — Pokédex', contribution: 'Datos comunitarios de habilidades y movimientos de PokeMMO.', resources: [
      { title: 'Gallade', href: 'https://mmobreeder.com/pokemon/gallade' },
      { title: 'Gyarados', href: 'https://mmobreeder.com/pokemon/gyarados' },
      { title: 'Porygon-Z', href: 'https://mmobreeder.com/pokemon/porygon-z' },
      { title: 'Geodude', href: 'https://mmobreeder.com/pokemon/geodude' },
    ] },
    { title: 'PokéAPI — sprites', href: 'https://github.com/PokeAPI/sprites', contribution: 'Sprites de las especies; los gráficos de Pokémon pertenecen a sus titulares.' },
  ] }],
};

@Component({ selector: 'app-speedrun-preparation', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class SpeedrunPreparation { readonly guide = guide; }
