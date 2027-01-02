import type { InlineRun } from './guide-content';
import { NAVIDAD_JIRACHI_HARD } from './navidad-jirachi-data';
import type { RegionalRaid } from './regional-raid-selector';

const strong = (text: string): InlineRun => ({ text, marks: [{ kind: 'strong' }] });
const runs = (...parts: (string | InlineRun)[]): readonly InlineRun[] => parts.map(part => typeof part === 'string' ? { text: part, marks: [] } : part);

export const NAVIDAD_RAIDS: readonly RegionalRaid[] = [
  {
    name: 'Glaceon', stars: 3,
    openingLine: '«Dale con puro Fuego especial de área y lleva Anticura y Niebla en tu equipo: los randoms te lo agradecerán.»',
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
    advice: [
      { kind: 'list', id: 'glaceon-estrategia', ordered: false, items: [
        { id: 'dano', runs: runs(strong('Ataquen en área.'), ' Prioricen ', strong('Onda Ígnea'), ' y ', strong('Estallido'), ' para evitar que Señuelo desvíe sus ataques.') },
        { id: 'apoyos', runs: runs(strong('Cubran Anticura y Niebla.'), ' Repartan uno o dos usuarios de ', strong('Anticura'), ' entre todo el grupo y lleven al menos uno con ', strong('Niebla'), ' para borrar las subidas de Paz Mental. Murkrow con Bromista es una opción.') },
        { id: 'equipo', runs: runs(strong('Arma tu equipo según los apoyos.'), ' Si tú cubres ambos, lleva cuatro atacantes de Fuego de área, uno con Anticura y uno con Niebla. Si otro jugador cubre Anticura, puedes llevar cinco atacantes y uno con Niebla.') },
      ] },
    ],
  },
  {
    name: 'Raichu', stars: 3,
    openingLine: '«Gravedad y Viento Afín de entrada, puro Terremoto y bye bye, Raichu.»',
    locations: [
      { region: 'Kanto', place: 'Ruta 10' },
      { region: 'Johto', place: 'Ruta 32' },
      { region: 'Hoenn', place: 'Bosque Petalia' },
      { region: 'Sinnoh', place: 'Forja Fuego', hm: 'Surf' },
      { region: 'Teselia', place: 'Ruta 2', hm: 'Corte' },
    ],
    mechanics: [
      { id: 'barrera-inicial', trigger: 'Al inicio (100 % de PS)', description: 'dos Clefairy inmunes al daño reducen el daño que recibe Raichu con Compiescolta.' },
      { id: 'leviton', trigger: 'Entre el 75 % y el 85 % de PS', description: 'Raichu usa Levitón y se vuelve inmune a los ataques de Tierra si el movimiento tiene éxito.' },
      { id: 'reflejo', trigger: 'Alrededor del 60 % de PS', description: 'Raichu usa Reflejo.' },
      { id: 'maquinacion', trigger: 'Alrededor del 30 % de PS', description: 'Raichu usa Maquinación.' },
    ],
    advice: [
      { kind: 'list', id: 'raichu-estrategia', ordered: false, items: [
        { id: 'tierra', runs: runs(strong('Tierra + Gravedad.'), ' Lleva de cuatro a cinco atacantes físicos de Tierra con ', strong('Terremoto'), ' por jugador, como Krookodile, Garchomp, Golurk o Mamoswine.') },
        { id: 'apertura', runs: runs(strong('Gravedad en el turno 1.'), ' Úsenla con Sableye o Alakazam y abran también con ', strong('Viento Afín'), ' de Murkrow. Si Gravedad ya está activa cuando Raichu intenta usar Levitón, el movimiento falla y no hace falta repetir Gravedad.') },
        { id: 'leviton', runs: runs(strong('Si Raichu activa Levitón.'), ' Usen Gravedad antes de retomar Terremoto. Renuévenle Viento Afín al grupo si la pelea se alarga. Si el daño alcanza, sigan atacando sin quitar Reflejo.') },
        { id: 'fuego', runs: runs(strong('Alternativa: Sol + Fuego.'), ' Activen el sol y repartan dos Murkrow para turnarse con Viento Afín. Empiecen con Fuego físico y pasen a ', strong('Fuego especial'), ' cuando Raichu use Reflejo. Así no necesitan Gravedad.') },
      ] },
    ],
  },
  {
    name: 'Stantler', stars: 3,
    openingLine: '«Acuerda quién usa Dulce Aroma y quién usa Espacio Raro en el primer turno, coordina el daño especial de los cuatro para romper el escudo en un solo turno y dale hasta el final: pa’ su casa.»',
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
      { kind: 'list', id: 'stantler-estrategia', ordered: false, items: [
        { id: 'preparacion', runs: runs(strong('Antes de entrar.'), ' Prioricen el daño especial de Lucha. Lleven al menos ', strong('dos Pokémon con Onda Certera por jugador'), ' para tener un reemplazo.') },
        { id: 'dulce-aroma', runs: runs(strong('Turno 1 · Jugador 1.'), ' Usa ', strong('Dulce Aroma'), ' para bajar la evasión de Stantler y ayudar a que acierte Onda Certera. Equipa Bola Férrea para intentar actuar antes que los atacantes bajo Espacio Raro.') },
        { id: 'espacio-raro', runs: runs(strong('Turno 1 · Jugadores 2, 3 y 4.'), ' El jugador 2 revierte ', strong('Espacio Raro'), ' y puede llevar Bola Férrea si su Pokémon es rápido. Los jugadores 3 y 4 atacan, de preferencia con daño especial de Lucha.') },
        { id: 'escudo', runs: runs(strong('Al 75 % · Escudo.'), ' Los cuatro deben infligir ', strong('daño especial en el mismo turno'), ' o el escudo se reinicia. Si el usuario de Espacio Raro sigue en campo, cámbienlo por un atacante. Si usan Explosión para liberar el puesto, háganlo antes de que aparezca el escudo.') },
        { id: 'hipnosis', runs: runs(strong('Al 60 % · Hipnosis.'), ' Una ', strong('Baya Atania'), ' permite que un atacante clave despierte de inmediato si se duerme.') },
      ] },
    ],
  },
  {
    name: 'Chimecho', stars: 3,
    openingLine: '«Desde el 65 %, pega con movimientos especiales si tu Pokémon está entrenado en Ataque, o físicos si está entrenado en Ataque Especial, y lleva un Bronzong con Anticura, Espacio Raro y Psicoonda: suficiente por hoy.»',
    locations: [
      { region: 'Kanto', place: 'Monte Ascuas', hm: 'Surf y Fuerza' },
      { region: 'Johto', place: 'Ruta 47', hm: 'Surf y Cascada' },
      { region: 'Hoenn', place: 'Ruta 120', hm: 'Corte' },
      { region: 'Sinnoh', place: 'Ruta 222' },
      { region: 'Teselia', place: 'Santuario Abundancia' },
    ],
    mechanics: [
      { id: 'defensas', trigger: 'Al inicio', description: 'Chimecho sube su Defensa y su Defensa Especial.' },
      { id: 'inversion', trigger: 'Al 65 % de PS', description: 'invierte las categorías de daño: los movimientos físicos pasan a infligir daño especial y los especiales, daño físico.' },
      { id: 'deseo', trigger: 'Al 50 % de PS', description: 'usa Deseo.' },
      { id: 'espacio-raro', trigger: 'Al 35 % de PS', description: 'usa Espacio Raro.' },
    ],
    advice: [
      { kind: 'list', id: 'chimecho-consejos', ordered: false, items: [
        { id: 'preparacion', runs: runs(strong('Antes de entrar.'), ' Decidan quién cubre Anticura y Espacio Raro. Para el daño, prioricen ataques de tipo ', strong('Siniestro, Fantasma y Bicho'), '.') },
        { id: 'bronzong', runs: runs(strong('Bronzong para los dos apoyos.'), ' Aguanta varios turnos y puede encargarse él solo de usar ', strong('Anticura'), ' y revertir ', strong('Espacio Raro'), '. Cuando no le toque apoyar, puede seguir haciendo daño con ', strong('Psicoonda'), '.') },
        { id: 'apertura-opcional', runs: runs(strong('Turnos 1 y 2 · Apertura opcional.'), ' En el turno 1, usa ', strong('Lanzamiento'), ' con Krookodile equipado con ', strong('Flecha Venenosa'), '. Si Chimecho queda envenenado y aún no ha invertido el daño, los cuatro pueden usar ', strong('Infortunio'), ' en el turno 2. Resérvenlo para ese turno.') },
        { id: 'inversion', runs: runs(strong('Al 65 % · Inversión.'), ' Tras la inversión, manda un Pokémon entrenado en ', strong('Ataque'), ' con un ', strong('movimiento especial'), ', o uno entrenado en ', strong('Ataque Especial'), ' con un ', strong('movimiento físico'), '. No hace falta que siga en campo el atacante que empezó el combate.') },
        { id: 'anticura', runs: runs(strong('Cerca del 50 % · Deseo.'), ' Usa ', strong('Anticura'), ' antes de que Deseo cure al jefe. Si tu usuario de Anticura aún está en reserva, puedes sacar un Pokémon con defensas bajas cerca del 50 %; si cae, manda al apoyo en el turno siguiente.') },
        { id: 'espacio-raro', runs: runs(strong('Al 35 % · Espacio Raro.'), ' Cuando Chimecho esté entre el 40 % y el 45 %, calculen si ese turno lo bajarán al 35 %. Si llegan, ataquen primero y usen ', strong('Espacio Raro'), ' después de que Chimecho active el suyo.') },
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
  {
    name: 'Beartic', stars: 3,
    openingLine: '«Full fuego especial + Viento Afín, eso es todo ._.»',
    locations: [
      { region: 'Kanto', place: 'Calle Victoria', hm: 'Fuerza' },
      { region: 'Johto', place: 'Cueva Oscura', hm: 'Surf y Destello' },
      { region: 'Hoenn', place: 'Calle Victoria' },
      { region: 'Sinnoh', place: 'Isla Hierro' },
      { region: 'Teselia', place: 'Monte Tuerca' },
    ],
    mechanics: [
      { id: 'nieve', trigger: 'Al inicio', description: 'activa Paisaje Nevado. Con la nieve, Quitanieves duplica su Velocidad. Sequía no puede quitar la nieve.' },
      { id: 'danza-espada', trigger: 'Al 75 % de PS', description: 'usa Danza Espada.' },
      { id: 'rugido', trigger: 'Al 35 % de PS', description: 'usa Rugido.' },
      { id: 'escudo', trigger: 'Al 25 % de PS', description: 'activa un escudo protector. Para romperlo, Beartic debe tener reducida la Defensa o la Defensa Especial, según el tipo de ataque que usen.' },
    ],
    advice: [
      { kind: 'list', id: 'beartic-estrategia', ordered: false, items: [
        { id: 'apertura', runs: runs(strong('Fuego especial + Viento Afín desde el primer turno.'), ' Que un jugador abra con Viento Afín para contrarrestar la velocidad de Quitanieves. Para hacer daño, lleven atacantes especiales de Fuego: la nieve aumenta la Defensa de los Pokémon de tipo Hielo, no su Defensa Especial.') },
        { id: 'repuesto', runs: runs(strong('Lleven Viento Afín de repuesto.'), ' Conviene que los cuatro lleven un Pokémon con el movimiento. Si Rugido saca del campo al encargado de renovar Viento Afín, otro jugador puede cubrirlo.') },
        { id: 'escudo', runs: runs(strong('Si el escudo no se rompe, bajen la defensa que corresponda.'), ' Usen ', strong('Llanto Falso'), ' si están pegando con ataques especiales o ', strong('Chirrido'), ' si están pegando con físicos.') },
      ] },
      { kind: 'paragraph', id: 'beartic-consejo', runs: runs(strong('Consejo:'), ' No gasten un turno bajándole las defensas si Beartic ya se las redujo con ', strong('A Bocajarro'), '. Si quieren llevar un respaldo para el escudo, ', strong('Whimsicott con Viento Afín y Llanto Falso'), ' cubre ambos papeles.') },
    ],
  },
  {
    name: 'Clefable', stars: 3,
    openingLine: '«Full Lucha + Anticura, muy fácil.»',
    locations: [
      { region: 'Kanto', place: 'Monte Moon' },
      { region: 'Johto', place: 'Calle Victoria', hm: 'Fuerza' },
      { region: 'Hoenn', place: 'Cueva Granito' },
      { region: 'Sinnoh', place: 'Senda Desolada', hm: 'Surf y Golpe Roca' },
      { region: 'Teselia', place: 'Estancia Orientación', hm: 'Fuerza, Surf y Golpe Roca' },
    ],
    mechanics: [
      { id: 'tambor-y-descanso', trigger: 'Al inicio · Tambor y Descanso', description: 'Clefable usa Tambor y sube su Ataque a +6. Inmediatamente usa Descanso, se despierta con su Baya Atania y queda entre el 80 % y el 83 % de PS, aproximadamente.' },
      { id: 'barrera', trigger: 'Al inicio · Barrera extraña', description: 'También levanta una barrera que impide reducir sus estadísticas, así que no pueden quitarle el +6 de Ataque de Tambor.' },
      { id: 'masa-cosmica', trigger: 'Al 20 % de PS · Masa Cósmica', description: 'Sube su Defensa y su Defensa Especial.' },
    ],
    advice: [
      { kind: 'list', id: 'clefable-estrategia', ordered: false, items: [
        { id: 'anticura', runs: runs(strong('Repartan Anticura.'), ' Lleven tres o cuatro Pokémon con ', strong('Anticura'), ' entre todo el Link, idealmente uno por jugador.') },
        { id: 'lucha', runs: runs(strong('Ataquen con Lucha.'), ' Dediquen el resto del equipo a hacer daño de tipo ', strong('Lucha'), '. No necesitan ', strong('Viento Afín'), ': Clefable es lento.') },
      ] },
    ],
  },
  {
    name: 'Tangrowth', stars: 4,
    openingLine: '«Viento Afín + Chandelure con Anticura + Calcinación o Truco + 3 atacantes especiales supereficaces al inicio y 2 con daño no eficaz contra el tipo Planta: esa es la fórmula.»',
    locations: [
      { region: 'Kanto', place: 'Bosque Verde' },
      { region: 'Johto', place: 'Bosque Encinar' },
      { region: 'Hoenn', place: 'Ruta 119' },
      { region: 'Sinnoh', place: 'Ruta 212', hm: 'Corte' },
      { region: 'Teselia', place: 'Bosque Perdido' },
    ],
    mechanicsIntro: { kind: 'paragraph', id: 'tangrowth-defensa-y-baya', runs: runs('Tangrowth aguanta bien los ataques físicos y lleva una baya equipada.') },
    mechanics: [
      { id: 'sol', trigger: 'Al inicio', description: 'usa Día Soleado. El sol no se puede quitar durante la raid.' },
      { id: 'desarrollo', trigger: 'Al 80 % de PS', description: 'usa Desarrollo.' },
      { id: 'arraigo', trigger: 'Al 60 % de PS', description: 'usa Arraigo y empieza a recuperar PS con las raíces.' },
      { id: 'inversion', trigger: 'Al 35 % de PS', description: 'crea un área extraña que invierte la efectividad de los tipos y elimina las inmunidades de tipo.' },
    ],
    advice: [
      { kind: 'list', id: 'tangrowth-estrategia', ordered: false, items: [
        { id: 'quitar-baya', runs: runs(strong('Quiten la baya en el primer turno.'), ' Usen ', strong('Truco'), ' o ', strong('Calcinación'), '. ', strong('Trapicheo'), ' y ', strong('Picadura'), ' también sirven.') },
        { id: 'dano-inicial', runs: runs(strong('Empiecen con daño especial de Fuego, Bicho, Veneno, Hielo o Volador.'), ' Los ataques de Fuego aprovechan el sol.') },
        { id: 'anticura', runs: runs(strong('Túrnense con Anticura.'), ' Chandelure puede pegar con ', strong('Lanzallamas'), ' mientras no haga falta cortar la curación. Cuando Tangrowth use ', strong('Arraigo'), ', que un Chandelure ponga ', strong('Anticura'), ' y los demás sigan atacando. Si hace falta renovarla, se turnan.') },
        { id: 'dano-invertido', runs: runs(strong('Cambien de tipo al 35 %.'), ' Cuando se invierta la efectividad, usen daño especial de ', strong('Tierra, Eléctrico, Planta o Agua'), '. Agua también pasa a ser supereficaz, pero el sol sigue reduciendo su daño.') },
      ] },
      { kind: 'paragraph', id: 'tangrowth-apoyos-titulo', runs: runs(strong('Apoyos recomendados')) },
      { kind: 'list', id: 'tangrowth-apoyos', ordered: false, items: [
        { id: 'whimsicott', runs: runs(strong('Whimsicott para abrir con desconocidos.'), ' Si nadie se encarga de la baya, usa ', strong('Trapicheo'), '. Si ya está cubierto, puedes poner el primer ', strong('Viento Afín'), '. También puedes usar ', strong('Despejar'), ' para bajar la evasión y ayudar a que acierte ', strong('Trueno'), ', aunque con el sol fijo ', strong('Rayo'), ' es más fiable.') },
        { id: 'aves', runs: runs(strong('Articuno, Zapdos y Moltres como respaldo de Viento Afín.'), ' Con ', strong('Pañuelo Elegido'), ' pueden entrar a renovarlo si nadie más puede, o dedicarse a pegar. Si usan Viento Afín, deben salir del campo antes de elegir otro movimiento. ', strong('Articuno'), ' puede usar ', strong('Rayo Hielo'), ' y ', strong('Moltres'), ', ', strong('Sofoco'), ' antes de la inversión. ', strong('Zapdos'), ' puede usar ', strong('Meteorobola'), ' de Fuego bajo el sol y pasar a ', strong('Rayo'), ' tras la inversión.') },
      ] },
      { kind: 'paragraph', id: 'tangrowth-atacantes-titulo', runs: runs(strong('Atacantes con STAB supereficaz en ambas fases'), ' (antes → después de la inversión)') },
      { kind: 'list', id: 'tangrowth-atacantes', ordered: false, items: [
        { id: 'galvantula', runs: runs(strong('Galvantula:'), ' Zumbido · Bicho → Rayo · Eléctrico.') },
        { id: 'nido', runs: runs(strong('Nidoking o Nidoqueen:'), ' Bomba Lodo · Veneno → Tierra Viva · Tierra.') },
        { id: 'rosa-venusaur', runs: runs(strong('Roserade o Venusaur:'), ' Bomba Lodo · Veneno → Rayo Solar · Planta.') },
        { id: 'rotom', runs: runs(strong('Rotom Ventilador:'), ' Tajo Aéreo · Volador → Rayo · Eléctrico.') },
        { id: 'lapras', runs: runs(strong('Lapras:'), ' Rayo Hielo · Hielo → Salmuera · Agua.') },
      ] },
      { kind: 'paragraph', id: 'tangrowth-doble-stab', runs: runs(strong('Galvantula'), ' puede entrar desde el ', strong('turno 3'), ' con Zumbido y pasar a Rayo en cuanto se active la inversión, sin cambiar de Pokémon. ', strong('Roserade y Venusaur'), ' aprovechan el sol fijo para lanzar Rayo Solar sin cargar. ', strong('Lapras'), ' queda como alternativa de Agua.') },
    ],
  },
  {
    name: 'Vanilluxe', stars: 4,
    openingLine: '«Viento Afín y Niebla, más 3–4 atacantes especiales y 2 físicos por jugador, todos con daño supereficaz.»',
    locations: [
      { region: 'Kanto', place: 'Ruta 7' },
      { region: 'Johto', place: 'Ruta 44' },
      { region: 'Hoenn', place: 'Ruta 115', hm: 'Surf' },
      { region: 'Sinnoh', place: 'Ruta 217' },
      { region: 'Teselia', place: 'Boquete Gigante' },
    ],
    mechanics: [
      { id: 'inicio', trigger: 'Al inicio', description: 'activa nieve permanente y usa Aligerar automáticamente, antes de que actúe el equipo. La nieve no se puede quitar ni sustituir.' },
      { id: 'armadura-acida', trigger: 'Al 65 % de PS', description: 'usa Armadura Ácida y sube su Defensa.' },
      { id: 'burbuja-protectora', trigger: 'Al 60 % de PS', description: 'activa Burbuja protectora. Solo se rompe con ataques físicos. Si no la rompen en ese turno, la burbuja regenera el daño recibido.' },
      { id: 'aligerar-final', trigger: 'Al 35 % de PS', description: 'vuelve a usar Aligerar.' },
    ],
    advice: [
      { kind: 'list', id: 'vanilluxe-estrategia', ordered: false, items: [
        { id: 'apoyos', runs: runs(strong('Repartan los apoyos.'), ' Lleven ', strong('3–4 Murkrow con Bromista, Viento Afín y Niebla'), ' entre todo el Link. Cada jugador con Murkrow lleva ', strong('3 atacantes especiales y 2 físicos'), '; quien no lleve Murkrow lleva ', strong('4 especiales y 2 físicos'), '. Equipen a todos los atacantes con objetos que potencien su daño.') },
        { id: 'turno-1', runs: runs(strong('Usen Niebla en el turno 1.'), ' Quiten la subida de Velocidad inicial mientras los demás empiezan a hacer daño especial supereficaz. ', strong('Eviten abrir con Volcarona'), ': si sigue en campo al llegar a la burbuja, puede retrasar el relevo al atacante físico.') },
        { id: 'beartic', runs: runs(strong('Apunten solo a Vanilluxe.'), ' Prefieran ataques de un solo objetivo para no debilitar a sus acompañantes y provocar la entrada de ', strong('Beartic'), '. Si aparece, intenten tumbarlo con ', strong('Onda Ígnea'), ' o ', strong('Estallido'), '.') },
        { id: 'relevos', runs: runs(strong('Preparen los relevos entre el 70 % y el 64 %.'), ' No esperen a ver la burbuja. Cuando se active, los cuatro puestos deben tener un atacante físico en campo y ', strong('golpear a Vanilluxe en el mismo turno'), '.') },
        { id: 'viento-afin', runs: runs(strong('Adelanten Viento Afín entre el 45 % y el 37 %.'), ' Pónganlo antes de que Vanilluxe vuelva a usar Aligerar. En el turno siguiente a Aligerar, usen ', strong('Niebla'), ' para quitarle la subida de Velocidad.') },
      ] },
    ],
  },
  {
    name: 'Togekiss', stars: 4,
    openingLine: '«¡Truenos y testarazos, más testarazos que truenos! ♪♪♪ Y entre los cuatro: Viento Afín ×2, Dulce Aroma, Truco y Anticura.»',
    locations: [
      { region: 'Kanto', place: 'Ruta 21', hm: 'Surf' },
      { region: 'Johto', place: 'Ruta 46', hm: 'Treparrocas' },
      { region: 'Hoenn', place: 'Ruta 111', hm: 'Bici Acrobática' },
      { region: 'Sinnoh', place: 'Ruta 207' },
      { region: 'Teselia', place: 'Ruta 14', hm: 'Surf y Cascada' },
    ],
    mechanicsIntro: { kind: 'paragraph', id: 'togekiss-baya', runs: runs('Togekiss lleva equipada una ', strong('Baya Arabol'), '.') },
    mechanics: [
      { id: 'arcoiris', trigger: 'Al inicio', description: 'aparece un arcoíris del lado rival que aumenta la probabilidad de que sus ataques causen efectos secundarios.' },
      { id: 'paz-mental', trigger: 'Al 80 % de PS', description: 'usa Paz Mental y sube su Ataque Especial y su Defensa Especial.' },
      { id: 'viento-afin', trigger: 'Al 65 % de PS', description: 'activa Viento Afín para su equipo.' },
      { id: 'deseo', trigger: 'Al 35 % de PS', description: 'usa Deseo para recuperar PS.' },
    ],
    advice: [
      { kind: 'list', id: 'togekiss-estrategia', ordered: false, items: [
        { id: 'apoyos', runs: runs(strong('Repartan los apoyos antes de entrar.'), ' Entre los cuatro, lleven ', strong('dos usuarios de Viento Afín, uno de Dulce Aroma y uno de Truco'), '. Acuerden también ', strong('quién se encarga de Anticura'), '. Dediquen el resto del equipo a hacer daño.') },
        { id: 'apertura', runs: runs(strong('Abran con Dulce Aroma, Viento Afín, Truco y un ataque.'), ' Repartan una acción por jugador. ', strong('Dulce Aroma'), ' baja la evasión de Togekiss y ', strong('Truco'), ' le quita la Baya Arabol. ', strong('Sableye'), ' puede encargarse de Truco y, si sobrevive, usar ', strong('Velo Sagrado'), ' o ', strong('Pantalla Luz'), '.') },
        { id: 'atacantes', runs: runs(strong('Prioricen Testarazo.'), ' Lleven más usuarios de ', strong('Testarazo'), ' que de ', strong('Trueno'), '. Si no tienen Testarazo, usen ', strong('Roca Afilada'), '. Si llevan Trueno, lo habitual es ', strong('uno por jugador'), ', con ', strong('dos como máximo'), ' si el segundo sustituye a ', strong('Avalancha'), ', que no se recomienda.') },
        { id: 'relevos', runs: runs(strong('Guarden a los más rápidos para el final.'), ' Si llevan usuarios de ', strong('Trueno'), ', sáquenlos primero. Hagan entrar a los atacantes más lentos en los primeros turnos y reserven a los más rápidos para el remate. Guarden el segundo ', strong('Viento Afín'), ' para cuando Togekiss acelere a su equipo.') },
        { id: 'anticura', runs: runs(strong('Bloqueen Deseo con Anticura.'), ' Al acercarse al ', strong('35 % de PS'), ', tengan listo a quien lleve ', strong('Anticura'), ' y úsenla antes de que Deseo cure a Togekiss. Guíense por los PS del jefe, no por un turno fijo.') },
      ] },
    ],
  },
  {
    name: 'Gardevoir', stars: 4,
    openingLine: '«Esquema intercalado: 2–3 atacantes de Siniestro y 2–3 de Lucha por jugador; un Viento Afín y un Último Lugar entre los cuatro.»',
    locations: [
      { region: 'Kanto', place: 'Bosque Baya, en Isla Tera' },
      { region: 'Johto', place: 'Ruinas Alfa' },
      { region: 'Hoenn', place: 'Ruta 123', hm: 'Surf' },
      { region: 'Sinnoh', place: 'Ruta 221' },
      { region: 'Teselia', place: 'Solar de los Sueños' },
    ],
    mechanics: [
      { id: 'alternancia', trigger: 'Desde el inicio', description: 'la efectividad de los tipos alterna cada turno. En los impares rige la tabla normal y Siniestro es supereficaz. En los pares se invierten la efectividad y las inmunidades: Lucha y Psíquico pasan a ser supereficaces contra Gardevoir.' },
      { id: 'paz-mental', trigger: 'Al 75 % de PS', description: 'usa Paz Mental y sube su Ataque Especial y su Defensa Especial.' },
      { id: 'zona-extrana', trigger: 'Al 50 % de PS', description: 'activa Zona Extraña, que intercambia la Defensa y la Defensa Especial de los Pokémon en campo.' },
      { id: 'espacio-raro', trigger: 'Al 35 % de PS', description: 'activa Espacio Raro. Los Pokémon más lentos actúan primero entre movimientos de la misma prioridad.' },
    ],
    advice: [
      { kind: 'paragraph', id: 'gardevoir-apoyos', runs: runs('Antes de entrar, acuerden quién usa ', strong('Viento Afín'), ' y quién usa ', strong('Último Lugar'), '. Solo necesitan uno de cada entre los cuatro.') },
      { kind: 'list', id: 'gardevoir-estrategia', ordered: false, items: [
        { id: 'turno-1', runs: runs(strong('Turno 1:'), ' tres ataques supereficaces y un ', strong('Viento Afín'), '.') },
        { id: 'turno-2', runs: runs(strong('Turno 2:'), ' cuatro ataques de ', strong('Lucha o Psíquico'), '.') },
        { id: 'turno-3', runs: runs(strong('Turno 3:'), ' cuatro ataques supereficaces con la tabla normal.') },
        { id: 'turno-4', runs: runs(strong('Turno 4:'), ' tres ataques de ', strong('Lucha o Psíquico'), ' y ', strong('Último Lugar'), ' sobre Gardevoir para retrasar sus ataques.') },
        { id: 'turno-5', runs: runs(strong('Turno 5:'), ' usen ', strong('Golpe Bajo'), ' con los cuatro Pokémon para atacar con prioridad.') },
        { id: 'turno-6', runs: runs(strong('Turno 6:'), ' usen cuatro ataques de ', strong('Lucha o Psíquico'), ' con Pokémon lentos o equipados con ', strong('Servicio de Habitación'), '.') },
      ] },
      { kind: 'paragraph', id: 'gardevoir-avisos', runs: runs('Si las fases por PS no coinciden con el turno previsto, guíense por los avisos del combate.') },
    ],
  },
  {
    name: 'Salamence', stars: 4,
    openingLine: '«Full hielo | Xatu-viento afin | viento afin | Niebla | Anticura | Pokémon más rápidos al final = derrotar a salamance»',
    locations: [
      { region: 'Kanto', place: 'Cañón Sétano, en Isla 7' },
      { region: 'Johto', place: 'Guarida Dragón', hm: 'Surf y Torbellino' },
      { region: 'Hoenn', place: 'Monte Cenizo' },
      { region: 'Sinnoh', place: 'Ruta 225', hm: 'Surf' },
      { region: 'Teselia', place: 'Zona Desierto' },
    ],
    mechanics: [
      { id: 'rugido', trigger: 'Al inicio', description: 'Salamence usa Rugido y fuerza cambios. Xatu puede reflejar el Rugido que reciba con Espejo Mágico.' },
      { id: 'subidas', trigger: 'Alrededor del 70 % de PS', description: 'sube su Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.' },
      { id: 'viento-afin', trigger: 'Alrededor del 50 % de PS', description: 'activa Viento Afín para su equipo.' },
      { id: 'deseo', trigger: 'Alrededor del 35 % de PS', description: 'usa Deseo para recuperar PS.' },
      { id: 'pulso-cura', trigger: 'Durante el combate', description: 'Clefable y Chimecho pueden curar a Salamence con Pulso Cura.' },
    ],
    advice: [
      { kind: 'list', id: 'salamence-estrategia', ordered: false, items: [
        { id: 'apoyos', runs: runs(strong('Repartan los apoyos entre los cuatro.'), ' Lleven ', strong('un Xatu con Espejo Mágico y Viento Afín'), ', ', strong('un segundo usuario de Viento Afín'), ', ', strong('uno con Niebla'), ' y ', strong('uno con Anticura'), '. Completen los equipos con atacantes de ', strong('Hielo (×4)'), '.') },
        { id: 'apertura', runs: runs(strong('Abran con los apoyos en campo.'), ' Xatu pone el primer Viento Afín. Los otros tres también empiezan con sus apoyos: si solo tienen atacantes en reserva, ', strong('Rugido hará entrar a uno sin gastar un turno en cambiarlo'), '.') },
        { id: 'objetivo', runs: runs(strong('Ataquen solo a Salamence.'), ' Usen ', strong('Rayo Hielo, Carámbano'), ' u otros ataques de Hielo de un solo objetivo. Eviten los ataques de área: debilitar a sus acompañantes puede provocar que entre un Clefable o un Chimecho.') },
        { id: 'relevos', runs: runs(strong('Vuelvan a sacar los apoyos cuando toque.'), ' Usen ', strong('Niebla'), ' después de la subida del 70 %. Renueven ', strong('Viento Afín cuando termine el primero de su equipo'), '. Usen ', strong('Anticura en cuanto vean la animación de Deseo'), '.') },
      ] },
    ],
  },
  {
    name: 'Jirachi', stars: 4,
    openingLine: '«Quiten las rocas al abrir y hagan suficiente daño en los turnos 2 y 4 para activar los dos Deseos Ocultos.»',
    requirements: { kind: 'list', id: 'jirachi-requisitos', ordered: false, items: [
      { id: 'nivel-eo', runs: runs('El combate tiene un límite de nivel 80. Cada jugador debe llevar al menos ', strong('un Pokémon con su EO'), '.') },
    ] },
    locationInstruction: { kind: 'paragraph', id: 'jirachi-ubicacion', runs: runs('Usar objeto ', strong('Estrella de deseos'), ', que se forma al derrotar a las 12 raids.') },
    mechanics: [
      { id: 'rocas-y-compiescolta', trigger: 'Al inicio', description: 'Jirachi coloca Trampa Rocas★. Hacen falta dos Despejar para retirarlas por completo. Clefairy aparece a la izquierda y reduce el daño que recibe Jirachi con Compiescolta.' },
      { id: 'deseo-oculto', trigger: 'Alrededor del 80 % de PS', description: 'Jirachi prepara el primer Deseo Oculto★. El golpe llega con retraso, antes de que el equipo pueda actuar en un turno posterior. Jirachi vuelve a prepararlo más adelante.' },
      { id: 'primera-inversion', trigger: 'Cerca del 60 % de PS', description: 'Jirachi concentra su energía. La efectividad de los tipos se invierte y las inmunidades desaparecen al terminar el turno, no al aparecer el aviso de concentración. Mientras dure la inversión, Psíquico y Roca golpean supereficaz a Jirachi.' },
      { id: 'segunda-inversion', trigger: 'En el tramo final', description: 'la efectividad vuelve a la normalidad y luego se invierte otra vez. Fíjense en el aviso antes de elegir con qué tipo atacar.' },
    ],
    advice: [
      { kind: 'list', id: 'jirachi-estrategia', ordered: false, items: [
        { id: 'turno-1', runs: runs(strong('Turno 1 — Quiten las rocas y tumben a Clefairy.'), ' Coloquen a ', strong('Typhlosion en uno de los dos puestos de la izquierda'), ' y usen ', strong('Estallido'), ' para tumbar a Clefairy. Los otros puestos los ocupan ', strong('dos Murkrow con Despejar'), ' y un usuario de ', strong('Truco'), ' para quitarle los ', strong('Restos'), ' a Jirachi. Murkrow es recomendable por su bajo aguante; lleven al usuario de Truco ', strong('sin EV en PS ni en Defensa Especial'), ' para facilitar el relevo. No necesitan buscar un segundo acompañante concreto. ', strong('Reinicien si Clefairy reaparece en el turno 2.')) },
        { id: 'turno-2', runs: runs(strong('Turno 2 — Activen el primer Deseo Oculto★.'), ' Usen ', strong('cuatro atacantes de Fuego'), ' con objetos que potencien el daño y movimientos fuertes como ', strong('Sofoco'), ' o ', strong('Anillo Ígneo'), '. Bajen a Jirachi hasta ', strong('alrededor del 80 % de PS'), ', donde debe aparecer el aviso de ', strong('Deseo Oculto★'), '. Si los ataques acertaron y no salió el aviso, revisen la potencia de los movimientos y los objetos equipados.') },
        { id: 'turno-3', runs: runs(strong('Turno 3 — Aguanten el primer Deseo Oculto★.'), ' Entren con atacantes de ', strong('Fuego'), ' con ', strong('Chaleco Asalto'), ' o ', strong('Banda Focus'), '. Los de Banda Focus deben entrar con ', strong('todos sus PS'), '; por eso es importante quitar las rocas al abrir. Después del golpe, sigan con Fuego hasta acercar a Jirachi al ', strong('60 % de PS'), ' y provocar la inversión al final del turno.') },
        { id: 'turno-4', runs: runs(strong('Turno 4 — Activen el segundo Deseo Oculto★.'), ' Con los tipos invertidos, usen ataques fuertes de ', strong('Psíquico o Roca'), '. Pueden usar ', strong('Starmie, Medicham, Alakazam o Gallade'), '. El objetivo de este turno es que aparezca el ', strong('segundo aviso de Deseo Oculto★'), '. Si no aparece, faltó daño para seguir el guion.') },
        { id: 'turno-5', runs: runs(strong('Turno 5 — Aguanten el segundo Deseo Oculto★.'), ' Cuando los tipos vuelvan a la normalidad, saquen otro grupo de atacantes de ', strong('Fuego con Banda Focus o Chaleco Asalto'), '. Aguanten el golpe y sigan pegando con Fuego hasta provocar la segunda inversión.') },
        { id: 'turno-6', runs: runs(strong('Turno 6 — Rematen con los tipos invertidos.'), ' Cuando aparezca el aviso de inversión, vuelvan a usar ', strong('Psíquico o Roca'), '. ', strong('Archeops con Testarazo'), ' es una opción.') },
      ] },
      { kind: 'paragraph', id: 'jirachi-preparacion', runs: runs(strong('Preparación:'), ' los atacantes del plan deben superar los ', strong('228 de Velocidad'), ' al nivel 80. Un ', strong('Volcarona'), ' con una naturaleza que no modifique la Velocidad, ', strong('31 IV en Velocidad'), ' y ', strong('252 EV en Ataque Especial, 62 en Defensa Especial y 196 en Velocidad'), ' llega a ', strong('229 de Velocidad'), '.') },
    ],
  },
  NAVIDAD_JIRACHI_HARD,
];
