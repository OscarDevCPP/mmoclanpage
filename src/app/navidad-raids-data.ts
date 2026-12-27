import type { InlineRun } from './guide-content';
import type { RegionalRaid } from './regional-raid-selector';

const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const runs = (...parts: (string | InlineRun)[]): readonly InlineRun[] => parts.map(part => typeof part === 'string' ? { text: part, marks: [] } : part);

export const NAVIDAD_RAIDS: readonly RegionalRaid[] = [
  {
    name: 'Glaceon', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Isla 6', hm: 'Surf' },
      { region: 'Johto', place: 'Ruta 45' },
      { region: 'Hoenn', place: 'Ruta 116', hm: 'Corte' },
      { region: 'Sinnoh', place: 'Ruta 210', hm: 'Treparrocas' },
      { region: 'Teselia', place: 'Ruta 1', hm: 'Surf' },
    ],
    mechanics: [
      { id: 'proteccion-inicial', trigger: 'Desde el inicio', description: 'se activa Señuelo automáticamente. Los ataques de un solo objetivo dirigidos a Glaceon se desvían a sus aliados.' },
      { id: 'nieve', trigger: 'Al 80 % de PS', description: 'Glaceon activa la nieve y recupera PS cada turno gracias a Gélido. En esta raid, ningún otro clima puede sustituir la nieve: Sequía no la elimina.' },
      { id: 'reflejo', trigger: 'Al 65 % de PS', description: 'Glaceon usa Reflejo.' },
      { id: 'paz-mental', trigger: 'Al 50 % de PS', description: 'Glaceon usa Paz Mental.' },
    ],
    advice: 'Prioriza ataques especiales de Fuego que alcancen a varios objetivos, como Onda Ígnea y Estallido. '
      + 'Repartan entre todo el grupo uno o dos Pokémon con Anticura. '
      + 'Al menos una persona debe llevar Niebla para borrar las subidas de Paz Mental; Murkrow con Bromista es una opción. '
      + 'Si entras con jugadores al azar, prepara uno de estos equipos de seis: 5 con ataques de Fuego de área + 1 con Niebla; o 4 con ataques de Fuego de área + 1 con Niebla + 1 con Anticura.',
  },
  {
    name: 'Raichu', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Ruta 10' },
      { region: 'Johto', place: 'Ruta 32' },
      { region: 'Hoenn', place: 'Bosque Petalia' },
      { region: 'Sinnoh', place: 'Forja Fuego', hm: 'Surf' },
      { region: 'Teselia', place: 'Ruta 2', hm: 'Corte' },
    ],
    mechanics: [
      { id: 'barrera-inicial', trigger: 'Al inicio (100 % de PS)', description: 'dos Clefairy inmunes al daño reducen el daño que recibe Raichu con Compiescolta.' },
      { id: 'leviton', trigger: 'Entre el 75 % y el 85 % de PS', description: 'Raichu usa Levitón y se vuelve inmune a los ataques de Tierra.' },
      { id: 'reflejo', trigger: 'Alrededor del 60 % de PS', description: 'Raichu usa Reflejo.' },
      { id: 'maquinacion', trigger: 'Alrededor del 30 % de PS', description: 'Raichu usa Maquinación.' },
    ],
    advice: 'Tierra + Gravedad: lleva de 4 a 5 atacantes físicos de tipo Tierra con Terremoto por jugador, como Krookodile, Garchomp, Golurk o Mamoswine. '
      + 'Usa Gravedad con Sableye o Alakazam en cuanto Raichu active Levitón, normalmente en el turno 2, antes de volver a usar Terremoto. Un segundo usuario de Gravedad puede servir de respaldo. '
      + 'Abre con Viento Afín de Murkrow y renuévalo si el combate se alarga. Si tu equipo hace suficiente daño, sigue atacando sin quitar Reflejo. '
      + 'Sol + Fuego: activa el sol y reparte dos Murkrow entre jugadores para turnarse con Viento Afín. Empieza con atacantes físicos de Fuego y pasa a especiales cuando Raichu use Reflejo. Así no dependes de Gravedad.',
  },
  {
    name: 'Stantler', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Ruta 11' },
      { region: 'Johto', place: 'Ruta 39' },
      { region: 'Hoenn', place: 'Ruta 117' },
      { region: 'Sinnoh', place: 'Ruta 214' },
      { region: 'Teselia', place: 'Ruta 4', hm: 'Golpe Roca' },
    ],
    mechanics: [
      { id: 'inicio', trigger: 'Al inicio (100 % de PS)', description: 'Stantler activa Espacio Raro y reduce el daño que recibe de los ataques físicos.' },
      { id: 'escudo', trigger: 'Al 75 % de PS', description: 'activa un escudo que solo se rompe con daño especial.' },
      { id: 'hipnosis', trigger: 'Al 60 % de PS', description: 'usa Hipnosis.' },
      { id: 'rugido', trigger: 'Al 25 % de PS', description: 'usa Rugido.' },
    ],
    advice: [
      { kind: 'paragraph', id: 'stantler-preparacion', runs: runs(strong('Prioriza los ataques especiales de tipo Lucha.'), ' Cada jugador debe llevar al menos ', strong('dos Pokémon con Onda Certera'), ' para tener un reemplazo si cae el primero.') },
      { kind: 'paragraph', id: 'stantler-turno-1', runs: runs(strong('Turno 1: dos apoyos y dos atacantes.'), ' Repártanse estos puestos antes de entrar:') },
      { kind: 'list', id: 'stantler-puestos', ordered: false, items: [
        { id: 'dulce-aroma', runs: runs(strong('Jugador 1: Dulce Aroma.'), ' Equipa Bola Férrea para intentar actuar antes que los atacantes bajo Espacio Raro. Dulce Aroma baja la evasión de Stantler y ayuda a que acierte Onda Certera.') },
        { id: 'espacio-raro', runs: runs(strong('Jugador 2: Espacio Raro.'), ' Usa el movimiento para revertir el Espacio Raro de Stantler. Si tu Pokémon es rápido, también puedes equiparle Bola Férrea.') },
        { id: 'atacantes', runs: runs(strong('Jugadores 3 y 4: daño.'), ' Ataquen a Stantler, de preferencia con movimientos especiales de tipo Lucha.') },
      ] },
      { kind: 'paragraph', id: 'stantler-romper-escudo', runs: runs(strong('Al 75 %: los cuatro deben hacer daño especial.'), ' Preparen los cambios para tener cuatro atacantes especiales en el campo cuando aparezca el escudo. Si no aportan daño especial los cuatro, el escudo se reinicia. Si el Pokémon que usó Espacio Raro sigue en campo, cámbialo por un atacante. Si vas a usar Explosión para liberar ese puesto, hazlo antes de que aparezca el escudo.') },
      { kind: 'paragraph', id: 'stantler-prevenir-sueno', runs: runs(strong('Al 60 %: prepárate para Hipnosis.'), ' Puedes equipar una ', strong('Baya Atania'), ' a un atacante clave para que despierte de inmediato si se duerme.') },
    ],
  },
  {
    name: 'Chimecho', stars: 3,
    locations: [
      { region: 'Kanto', place: 'Monte Ascuas', hm: 'Surf y Fuerza' },
      { region: 'Johto', place: 'Ruta 47', hm: 'Surf y Cascada' },
      { region: 'Hoenn', place: 'Ruta 120', hm: 'Corte' },
      { region: 'Sinnoh', place: 'Ruta 222' },
      { region: 'Teselia', place: 'Santuario Abundancia' },
    ],
    mechanics: [
      { id: 'defensas', trigger: 'Al inicio', description: 'Chimecho sube su Defensa y su Defensa Especial.' },
      { id: 'inversion', trigger: 'Al 65 % de PS', description: 'invierte las categorías de daño. Los ataques físicos pasan a infligir daño especial y los especiales, daño físico. Por ejemplo, Zumbido pasa a infligir daño físico y Megacuerno, daño especial.' },
      { id: 'deseo', trigger: 'Al 50 % de PS', description: 'usa Deseo.' },
      { id: 'espacio-raro', trigger: 'Al 35 % de PS', description: 'usa Espacio Raro.' },
    ],
    advice: [
      { kind: 'paragraph', id: 'chimecho-preparacion', runs: runs('Antes de entrar, decidan quién lleva ', strong('Anticura'), ' y quién lleva ', strong('Espacio Raro'), '. Para el resto del equipo, prioricen ataques de tipo ', strong('Siniestro, Fantasma y Bicho'), '.') },
      { kind: 'list', id: 'chimecho-consejos', ordered: false, items: [
        { id: 'inversion', runs: runs(strong('Para la inversión del 65 %:'), ' lleven atacantes con un movimiento de la categoría opuesta. Un Heracross Firme con 252 EV en Ataque puede empezar con Megacuerno y pasar a Zumbido tras la inversión. Un Hydreigon Modesto puede hacer lo contrario y pasar de un ataque especial a Triturar.') },
        { id: 'anticura', runs: runs(strong('Para frenar Deseo:'), ' si te toca llevar Anticura, manda un Pokémon con defensas bajas cuando Chimecho se acerque al 50 % de PS. Si cae, saca a tu usuario de Anticura en el turno siguiente y usa el movimiento antes de que Deseo cure al jefe.') },
        { id: 'espacio-raro', runs: runs(strong('Para anular Espacio Raro:'), ' cuando Chimecho esté entre el 40 % y el 45 % de PS, calculen si el daño del grupo lo bajará al 35 % ese turno. Si llegan, hagan primero los ataques y dejen Espacio Raro para el final, después de que Chimecho active el suyo. Así no dejan de atacar antes de tiempo.') },
        { id: 'apertura-opcional', runs: runs(strong('Apertura opcional:'), ' en el turno 1, usa ', strong('Lanzamiento'), ' con un Krookodile equipado con ', strong('Flecha Venenosa'), '. Si Chimecho queda envenenado, los cuatro pueden usar ', strong('Infortunio'), ' en el turno 2, siempre que aún no haya invertido el daño. Reserven Infortunio para ese turno.') },
      ] },
    ],
  },
  {
    name: 'Sawsbuck', stars: 3,
    openingLine: '«Abre con Viento Afín y elimina la baya al inicio, dale con puro daño especial supereficaz sin poner el sol y guarda Niebla para borrar Agilidad al 20 %: Sawsbuck izi.»',
    locations: [
      { region: 'Kanto', place: 'Ruta 16', hm: 'Corte' },
      { region: 'Johto', place: 'Ruta 35' },
      { region: 'Hoenn', place: 'Ruta 111' },
      { region: 'Sinnoh', place: 'Bosque Vetusto' },
      { region: 'Teselia', place: 'Ruta 18', hm: 'Surf' },
    ],
    mechanicsIntro: { kind: 'paragraph', id: 'sawsbuck-habilidad-y-objeto', runs: runs('Sawsbuck tiene la habilidad ', strong('Clorofila'), ' y lleva equipada una ', strong('Baya Zidra'), '.') },
    mechanics: [
      { id: 'orden-fisico', trigger: 'Desde el inicio', description: 'Sawsbuck se adelanta a los Pokémon que usan ataques físicos. Esta mecánica no afecta a los ataques especiales.' },
      { id: 'danza-espada-inicial', trigger: 'Al 85 % de PS', description: 'usa Danza Espada.' },
      { id: 'danza-espada-final', trigger: 'Alrededor del 50 % de PS', description: 'vuelve a usar Danza Espada.' },
      { id: 'agilidad', trigger: 'Al 20 % de PS', description: 'usa Agilidad.' },
    ],
    advice: [
      { kind: 'list', id: 'sawsbuck-estrategia', ordered: false, items: [
        { id: 'apoyos', runs: runs(strong('Coordinen los apoyos.'), ' Que cada jugador lleve un Murkrow con ', strong('Viento Afín'), ' y ', strong('Niebla'), '. Antes de entrar, acuerden quién abre con Viento Afín en el primer turno y quién guarda Niebla para el final.') },
        { id: 'baya', runs: runs(strong('Quiten la baya al inicio.'), ' Usen ', strong('Truco'), ' con un Sableye equipado con ', strong('Llamasfera'), ', o ', strong('Calcinación'), ' con otro Pokémon.') },
        { id: 'dano', runs: runs(strong('Prioricen el daño especial.'), ' Lleven ataques especiales supereficaces de tipo ', strong('Bicho, Fuego, Hielo o Lucha'), '. Si llevan algún atacante físico, que tenga ', strong('Banda Focus'), ' o la habilidad ', strong('Robustez'), '.') },
        { id: 'sol', runs: runs(strong('No pongan el sol.'), ' Eviten llevar a Ninetales con ', strong('Día Soleado'), ': el sol activa Clorofila de Sawsbuck.') },
        { id: 'agilidad', runs: runs(strong('Guarden Niebla para Agilidad.'), ' No la gasten en borrar las subidas de Danza Espada: el plan es golpear primero, no aguantar sus golpes. Cuando Sawsbuck use Agilidad al 20 % de PS, usen ', strong('Niebla antes de renovar Viento Afín'), '.') },
      ] },
    ],
  },
];
