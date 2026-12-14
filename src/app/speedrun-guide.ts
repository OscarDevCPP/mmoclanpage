import { Component } from '@angular/core';
import { GuidePage } from './guide-page';
import { GUIDE_CATALOG } from './guide-catalog';
import type { GuideBlock, GuideDefinition, GuideSection } from './guide-content';
import type { PokemonBuild } from './pokemon-build';

const text = (value: string) => [{ text: value, marks: [] }];
const paragraph = (id: string, value: string): GuideBlock => ({ kind: 'paragraph', id, runs: text(value) });
const section = (id: string, title: string, blocks: readonly GuideBlock[]): GuideSection => ({
  id, blocks: [{ kind: 'heading', id: `${id}-titulo`, level: 2, role: 'section', adornment: 'pennant', runs: text(title) }, ...blocks],
});
const list = (id: string, values: readonly string[]): GuideBlock => ({ kind: 'list', id, ordered: false, items: values.map((value, index) => ({ id: `${id}-${index}`, runs: text(value) })) });
const sources = (id: string, entries: Extract<GuideBlock, { kind: 'sources' }>['sources']): GuideBlock => ({ kind: 'sources', id, sources: entries });
const unknown = { kind: 'unknown' } as const;
const geodude: PokemonBuild = {
  name: 'Geodude',
  iv: { PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown },
  ev: { PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': unknown, 'Defensa Especial': unknown, Velocidad: unknown },
  nature: unknown, ability: { kind: 'exact', value: 'Robustez', recommended: true }, item: unknown,
  moves: [{ kind: 'exact', value: 'Trampa Rocas', recommended: true }],
  note: 'Apoyo reutilizable: aprende Trampa Rocas por nivel al 12. Robustez no garantiza que pueda actuar en todos los combates.',
};
const starmie: PokemonBuild = {
  name: 'Starmie',
  iv: { PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': { kind: 'exact', value: 31, recommended: true }, 'Defensa Especial': unknown, Velocidad: { kind: 'exact', value: 31, recommended: true } },
  ev: { PS: unknown, Ataque: unknown, Defensa: unknown, 'Ataque Especial': { kind: 'exact', value: 252, recommended: true }, 'Defensa Especial': unknown, Velocidad: { kind: 'exact', value: 252, recommended: true } },
  nature: { kind: 'allowed', values: ['Modesta', 'Miedosa'], recommended: true }, ability: unknown, item: unknown,
  moves: [{ kind: 'exact', value: 'Rayo Burbuja', recommended: true }],
  note: 'Inicio: conserva Rayo Burbuja aprendido por Staryu al 18. Los demás movimientos dependen de la preparación disponible.',
};
const makeGuide = (slug: string, title: string, sections: readonly GuideSection[], footer: readonly GuideBlock[]): GuideDefinition => ({
  title: GUIDE_CATALOG.speedrun.title, category: 'PvE', path: `/compendio/pve/speedrun/${slug}`, subtitle: GUIDE_CATALOG.speedrun.chapters?.find(chapter => chapter.slug === slug)?.title ?? title,
  contents: sections.map(({ id, blocks }) => ({ id, title: blocks[0].kind === 'heading' ? blocks[0].runs[0].text : id })), sections, footer,
});

const preparation = makeGuide('preparacion', 'Prepara el secundario', [
  section('punto-de-partida', 'Una historia con recursos previos', [
    paragraph('partida', 'Esta guía está pensada para quien ya conoce la aventura y quiere recorrer una historia con un personaje secundario, aprovechando recursos preparados en el principal. Primero organiza el equipo y las herramientas; después adapta el recorrido a la región y a sus bloqueos de historia.'),
    list('prepara', ['Prepara un atacante y, si te resultan útiles, apoyos y usuarios de movimientos de campo.', 'Reúne curación, repelentes y cuerdas huida para reducir visitas a tiendas y regresos a pie.', 'Comprueba el nivel, los movimientos y el acceso real al equipo antes de depender de él.']),
  ]),
  section('desbloqueos', 'El progreso pertenece al personaje', [
    paragraph('gtl', 'Los recursos del principal no desbloquean el mercado del secundario. Según el soporte oficial, comprar y publicar ventas en el GTL requiere cuatro medallas de la primera región de ese personaje, aunque se pueda abrir el sistema antes.'),
    paragraph('correo', 'El correo permite enviar Pokémon entre personajes, incluso de la misma cuenta. Comprueba el destinatario y la disponibilidad de recepción cuando organices el envío; no des por hecho que podrás retirar el equipo en cualquier momento de la historia.'),
    { kind: 'tip', id: 'mo', tone: 'info', title: 'Movimientos de campo preparados', runs: text('Un Pokémon transferido puede usar fuera de combate una MO que ya conoce sin que el personaje recoja esa MO, siempre que tenga habilitada la medalla correspondiente. Esto no elimina otros eventos o bloqueos de la historia.') },
  ]),
  section('nivel', 'Respeta el límite de nivel', [
    paragraph('limite', 'El límite de obediencia cambia con las medallas de la región y aparece en la tarjeta de entrenador. En Kanto comienza en nivel 20: no es el límite de toda la aventura. Prepara un Pokémon que pueda participar en el tramo inicial y sigue el aumento del límite al avanzar.'),
    paragraph('experiencia', 'Al alcanzar el límite, el Pokémon almacena la experiencia. Según soporte de PokeMMO, cuando aumenta el límite, derrotar al siguiente Pokémon permite recibir la experiencia guardada.'),
  ]),
], [sources('fuentes-preparacion', [
  { title: 'The GTL System', href: 'https://support.pokemmo.com/knowledgebase/article/the-gtl-system', contribution: 'Requisitos oficiales para comprar y publicar en el mercado.' },
  { title: 'Mail System', href: 'https://support.pokemmo.com/knowledgebase/article/mail-system', contribution: 'Envío de Pokémon y correo entre personajes.' },
  { title: 'Level Caps and Obedience', href: 'https://pokemmo.wiki/guides/pokemmo-level-caps-and-obedience', contribution: 'Tabla comunitaria de límites por región y medallas.' },
  { title: 'Send helppp', href: 'https://forums.pokemmo.com/index.php?/topic/126812-send-helppp/', contribution: 'Indicación del equipo de moderación sobre el límite en la tarjeta de entrenador.' },
  { title: 'No Level Item 4 Elite Four', href: 'https://forums.pokemmo.com/index.php?/topic/124646-no-level-item-4-elite-four/', contribution: 'Respuesta de soporte de 2020 sobre la experiencia almacenada al llegar al límite.' },
])]);

const team = makeGuide('equipo', 'Elige y prepara el equipo', [
  section('atacante', 'Un atacante para avanzar', [
    paragraph('rol', 'Elige un atacante según la región y la cobertura que quieras llevar. No necesita resolver todos los combates solo: un apoyo o una segunda opción puede cubrir una debilidad sin convertir cada recomendación en una compra obligatoria.'),
    paragraph('evs', 'Como pauta para un atacante preparado, distribuye 252 EV en su atributo ofensivo —Ataque si usa movimientos físicos o Ataque Especial si usa especiales— y 252 en Velocidad. No apliques esta plantilla automáticamente a un Pokémon de apoyo.'),
    paragraph('ivs', 'Busca preferiblemente 31 IV en el atributo ofensivo y en Velocidad. Si el precio lo justifica, 27–28 IV en el atributo ofensivo son una alternativa económica; compara el coste antes de comprar. Ninguna de estas cifras garantiza un KO o que actúes primero.'),
    paragraph('naturalezas', 'Para un atacante físico, Firme favorece el Ataque y Alegre la Velocidad. Para uno especial, Modesta favorece el Ataque Especial y Miedosa la Velocidad. Escoge según si prefieres potencia o iniciativa, sin dar por hecho un resultado concreto frente a cada rival.'),
  ]),
  section('apoyo', 'Un apoyo que puedes reutilizar', [
    paragraph('geodude-texto', 'Geodude con Robustez y Trampa Rocas puede acompañar al atacante como apoyo. La base comunitaria MMOBreeder sitúa el aprendizaje de Trampa Rocas por nivel en el 12; conserva el movimiento al prepararlo. El momento de entrar y el estado del combate importan: no cuentes con una supervivencia garantizada.'),
    { kind: 'builds', id: 'geodude-ficha', builds: [geodude] },
  ]),
], [sources('fuentes-equipo', [
  { title: 'Geodude', href: 'https://mmobreeder.com/pokemon/geodude', contribution: 'Habilidad y aprendizaje por nivel en una base comunitaria de PokeMMO.' },
])]);

const regions = makeGuide('regiones', 'Ideas para cada región', [
  section('kanto', 'Kanto: empieza con un plan', [
    paragraph('kanto-starmie', 'Starmie es una primera recomendación para Kanto. Para el inicio, puedes preparar un Staryu que haya aprendido Rayo Burbuja al nivel 18 y conservar ese movimiento al evolucionarlo con Piedra Agua. Revisa el nivel y los movimientos del ejemplar preparado antes de llevarlo al secundario.'),
    { kind: 'builds', id: 'starmie-inicial', builds: [starmie] },
    paragraph('kanto-cobertura', 'Como cobertura de referencia para más adelante, una propuesta comunitaria combina Surf, Rayo, Psíquico y Rayo Hielo. Las fichas comunitarias recogen compatibilidad con máquinas para Staryu y Starmie: si ya dispones de las correspondientes, puedes preparar alternativas, pero no necesitas contar con los cuatro movimientos al nivel 20.'),
    { kind: 'tip', id: 'surf-campo', tone: 'info', title: 'Surf en combate y fuera de él', runs: text('Usar Surf como ataque no es lo mismo que desplazarse sobre el agua: para utilizarlo fuera de combate necesitas la medalla correspondiente.') },
  ]),
  section('otras-regiones', 'Alternativas y precedentes', [
    paragraph('precedentes', 'Un jugador relató un recorrido preparado con Nidoking en Johto, Shiftry en Hoenn, Pinsir y después Blaziken en Sinnoh, y Archeops en Teselia. Son precedentes de una partida, no una lista de requisitos ni una garantía para todas las rutas.'),
    paragraph('teselia', 'Para Teselia también puedes considerar Krookodile o Gyarados con Autoestima como candidatos. Comprueba la habilidad del ejemplar y sus movimientos antes de prepararlo; no presupongas que esa habilidad viene por defecto.'),
    paragraph('alternativas', 'Gyarados también se ha propuesto con Intimidación y Danza Dragón. MMOBreeder sitúa Cascada por nivel en el 21, después del límite inicial de Kanto. Otra propuesta comunitaria usa Porygon-Z con Triataque: la base sitúa el aprendizaje por nivel en 22 para Porygon y 45 para Porygon-Z. No compres ninguno suponiendo que tendrá esos movimientos por nivel al 20.'),
  ]),
], [sources('fuentes-regiones', [
  { title: 'Recommended team to finish Kanto storyline fast', href: 'https://www.reddit.com/r/pokemmo/comments/nf359z/recommended_team_to_finish_kanto_storyline_fast/', contribution: 'Recomendación comunitaria de cobertura para Starmie.' },
  { title: 'Staryu', href: 'https://mmobreeder.com/pokemon/staryu', contribution: 'Evolución y aprendizaje por nivel de Staryu.' },
  { title: 'Staryu en PikaMMO', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/staryu', contribution: 'Compatibilidad comunitaria de movimientos por máquina.' },
  { title: 'Starmie en PikaMMO', href: 'https://www.pikammo.fr/Pokemmo/en/pokedex/starmie', contribution: 'Compatibilidad comunitaria de movimientos por máquina.' },
  { title: 'Speedrun to beat all 5 regions', href: 'https://www.reddit.com/r/pokemmo/comments/1cuw53o/speedrun_to_beat_all_5_regions/', contribution: 'Testimonio comunitario de atacantes empleados por región.' },
  { title: 'Gyarados', href: 'https://mmobreeder.com/pokemon/gyarados', contribution: 'Habilidades y niveles de aprendizaje de Gyarados.' },
  { title: 'Porygon y Porygon-Z', href: 'https://mmobreeder.com/pokemon/porygon', contribution: 'Aprendizaje de Triataque de Porygon.' },
  { title: 'Porygon-Z', href: 'https://mmobreeder.com/pokemon/porygon-z', contribution: 'Aprendizaje por nivel de Porygon-Z.' },
  { title: 'Quickest way to speed run the regions', href: 'https://www.reddit.com/r/pokemmo/comments/1m6fauw/what_the_quickest_way_to_speed_run_the_regions/', contribution: 'Propuesta comunitaria de Porygon-Z con Triataque.' },
  { title: 'Team to beat all 5 regions', href: 'https://www.reddit.com/r/pokemmo/comments/1smsyav/whats_the_best_team_to_beat_all_5_regions_asap/', contribution: 'Propuesta comunitaria de Gyarados con Intimidación y Danza Dragón.' },
])]);

// Las fuentes pertenecen a la guía completa, no se repiten por capítulo.
const allSources = [preparation, team, regions].flatMap(guide => guide.footer ?? [])
  .flatMap(block => block.kind === 'sources' ? block.sources : []);
const chapters = [preparation, team, regions].map((guide, index) => ({
  ...guide, footer: index === 2 ? [sources('fuentes-speedrun', allSources)] : undefined,
}));

@Component({ selector: 'app-speedrun-preparation', imports: [GuidePage], template: '<app-guide-page [guide]="guide" [chapterContents]="chapters" />' })
export class SpeedrunPreparation { readonly guide = chapters[0]; readonly chapters = chapters; }
@Component({ selector: 'app-speedrun-team', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class SpeedrunTeam { readonly guide = chapters[1]; }
@Component({ selector: 'app-speedrun-regions', imports: [GuidePage], template: '<app-guide-page [guide]="guide" />' })
export class SpeedrunRegions { readonly guide = chapters[2]; }
