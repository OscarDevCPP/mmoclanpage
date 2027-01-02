# Desarrollo y mantenimiento

[Volver al inicio](../README.md) · [Cómo contribuir](contribuir.md) · [Herramientas](herramientas.md)

Página de presentación del clan latinoamericano de PokeMMO. La aplicación Angular pregenera HTML estático y se hidrata en el navegador; no requiere servidor de aplicación en producción ni gestor de contenidos.

## Desarrollo local

### Vista previa con Nginx

Necesitas Make, Bash y Docker con Docker Compose, o Podman con un proveedor Compose instalado. Antes de arrancar, usa `make ps` para comprobar la instancia de este checkout. Si builder y nginx están activos, revisa `make logs`, espera la publicación del build actual y comprueba la URL configurada; reutiliza una instancia sana. Sal de los logs con Ctrl+C. Si no es tuya o no puedes identificarla, coordina antes de actuar.

Si no hay instancia y es seguro iniciar una propia, comprueba que el puerto esté libre. `make up` reconstruye y fuerza la recreación: no lo ejecutes a ciegas sobre una instancia existente. En el checkout principal, el bind predeterminado `0.0.0.0` expone el puerto en todas las interfaces IPv4. Para limitarlo al equipo local en el checkout principal:

```sh
make up SITE_HOST=127.0.0.1
make logs
```

Espera `Build published to nginx` y abre `http://127.0.0.1:8080` en el checkout principal con el puerto predeterminado. Para verlo desde el celular se requiere acceso de red: configura `SITE_HOST` apropiadamente y abre `http://IP_LOCAL_DE_TU_PC:8080` desde la misma red Wi-Fi. Usa solo una red de confianza, no abras el puerto en el router y, si el cortafuegos lo bloquea, permite el acceso solo desde tu red local.

- `make ps`: consulta los contenedores; `make down`: detiene la vista previa propia.
- `make up ENGINE=podman`: usa Podman; el valor predeterminado es `docker`. Para usar Podman en el checkout principal, crea `.docker/local.mk` (ignorado por Git) con `ENGINE = podman`. Una opción de línea de comandos tiene prioridad. Mantén la misma configuración en los comandos posteriores.
- `make up SITE_PORT=8081`: cambia el puerto principal. `make up SITE_HOST=127.0.0.1`: limita el acceso al equipo local.

En un worktree secundario, `make up` reserva automáticamente un puerto estable desde 8490 y un proyecto Compose independiente. `make ps`, `make logs` y `make down` usan esa misma reserva; antes del primer `up` informan que no existe, sin crearla. El acceso predeterminado es `127.0.0.1`; `SITE_HOST` permite cambiarlo explícitamente. `SITE_PORT` no modifica la reserva secundaria. El puerto no se comprueba ni se cambia si otro proceso lo ocupa: Compose informa el conflicto.

Los worktrees de un mismo repositorio comparten el selector `git config --local mmoclanpage.previewEngine podman` (admite `docker` o `podman`); sin clave se usa Docker. Configúralo una sola vez antes del primer `up` secundario, según el motor que corresponda. No copies `.docker/local.mk`: sus opciones de motor solo afectan al principal. El motor efectivo queda vinculado a las reservas y un cambio posterior se rechaza; mantén también el mismo contexto o endpoint externo del motor, que no se controla aquí. Detén cada vista previa secundaria con `make down` antes de mover o eliminar su worktree. Las reservas no se reutilizan automáticamente.

Al guardar en `src/` o `public/`, el contenedor `builder` vuelve a compilar en modo producción. Nginx sirve el HTML prerenderizado y sus recursos; no ejecuta Node ni Angular CLI. Cuando termine el build, refresca la página en el navegador. Si falla, se conserva la última compilación correcta; consulta `make logs`. Si cambias dependencias, configuración de Angular/TypeScript o archivos de `.docker/nginx/`, puede requerirse recrear la instancia: coordina antes de afectar una instancia existente. No se publica nada en GitHub Pages.

### Sin contenedores

Se utilizó Node.js 22.23.4 y npm 10.9.9. En la raíz del proyecto:

```sh
npm ci
```

Para ejecutar las pruebas y generar una compilación de producción sin servir la web:

```sh
npm test -- --watch=false
npm run build
```

La compilación estática se genera en `dist/black-talon/browser/`: contiene `index.html`, un `index.html` por cada ruta y sus recursos. Para la vista previa usa el builder y nginx del proyecto, no un servidor alternativo. La compilación local predeterminada usa la raíz (`/`) como base. El contenido y el emblema son locales; no se necesitan servicios externos para mostrarlos.

En las cinco presentaciones, el HTML inicial contiene la primera escena. Tras la hidratación, una visita anterior o un fragmento de guía puede mostrar la guía o el álbum: podría verse brevemente la primera escena antes de ese cambio. La preferencia de tema se aplica antes del arranque cuando el almacenamiento está disponible; si está bloqueado, se sigue la preferencia del sistema. En el Compendio, la escena prerenderizada se oculta antes de hidratar si la presentación ya fue vista; el índice también está en el HTML inicial.

## Trabajar desde un fork

Crea un fork en GitHub y clónalo con la URL de tu fork. Desde su directorio, añade el repositorio original como `upstream`, obtén su `develop` y crea tu rama desde esa referencia:

```sh
git remote add upstream https://github.com/OscarDevCPP/mmoclanpage.git
git fetch upstream
git switch -c mi-cambio upstream/develop
```

Sustituye `mi-cambio` por un nombre propio. Publica la rama en tu fork y, al abrir el PR, selecciona como base `develop` del repositorio original y como origen tu rama. Si ya existe un remoto llamado `upstream`, comprueba su URL antes de añadirlo o usarlo. Consulta la [guía para contribuir](contribuir.md).

## El Compendio

El índice `/compendio` reúne las guías reales de PvP y PvE. La presentación se muestra en la primera visita al índice, guarda su estado en `black-talon.compendio.presentation.v1` y puede repetirse desde allí; las rutas directas no la interceptan. No hay gestor de contenidos ni publicación automática.

### Ampliar una guía

El catálogo `src/app/guide-catalog.ts` define título, categoría, ruta, cargador diferido y secciones del índice. El índice general y las rutas se derivan del catálogo; el índice interior usa los mismos metadatos. Para encontrar su contenido, sigue el `loadComponent` de la entrada hasta el componente y sus fuentes. Por ejemplo, crianza carga `breeding-guide.ts`, donde se definen sus secciones; otras guías usan `pvp-guide.ts` o `pve-guide.ts`. Se emplean los tipos de `guide-content.ts` y el renderer `guide-page`. Mantén únicos los identificadores de sección y conserva los fragmentos públicos existentes.

Para incorporar una guía aprobada, crea su contenido y un componente de ruta como `pve-pilares.ts` que entregue al `GuidePage` una `GuideDefinition`; añade una entrada propia al catálogo con su `loadComponent`, `topicsId` y secciones. En las guías por capítulos, `description` en cada capítulo aparece en los metadatos de su URL; si se omite, se hereda la descripción de la guía. Por ejemplo, una sección de contenido (ficticia y no publicada) puede tener esta forma:

```ts
{ id: 'primer-paso', blocks: [
  { kind: 'heading', id: 'primer-paso-titulo', level: 2,
    runs: [{ text: 'Primer paso', marks: [] }] },
  { kind: 'paragraph', id: 'primer-paso-texto',
    runs: [{ text: 'Contenido verificado.', marks: [] }] },
] }
```

Incluye `{ id: 'primer-paso', title: 'Primer paso' }` en `contents` de esa entrada: ambos índices apuntarán al mismo fragmento, sin editar el contenido de otras guías. En una guía de una sola página, `inPage.title` cambia el rótulo solo en el índice interior, `inPage.children` añade enlaces anidados a fragmentos reales y `inPage.groupOnly: true` deja el rótulo principal sin enlace. Usa `focusOnNavigate: true` en una sección, encabezado o ficha de farmeo si debe recibir el foco al navegar a su fragmento, sin añadir una parada al pulsar Tab. Al usarlo en un encabezado, el `id` del bloque se convierte en su fragmento público. Antes de enlazar contenido, verifica sus fuentes y el destino real. Para un tipo de bloque nuevo que realmente se necesite, amplía la unión `GuideBlock` y el `@switch` de `guide-page.html`, y añade pruebas de renderizado y accesibilidad; las guías existentes no necesitan modificarse. Ejecuta las pruebas y el build para comprobar rutas, prerender y enlaces.
En un bloque `image`, conserva `alt` y omite `caption` si el pie visible repetiría el paso; si aporta orientación adicional, mantenlo breve.

Usa `table` para una consulta de dos columnas, como los umbrales de PS y sus efectos. Declara los encabezados en `columns` y cada fila como `{ id, label, runs }`: `label` es el encabezado de fila y `runs` admite el marcado habitual. En `labelledBy`, usa el `id` de un encabezado visible con `focusOnNavigate: true` para dar nombre a la tabla. El contenido queda visible sin abrir fichas ni depender de los filtros de turnos.

En el `footer`, el bloque `{ kind: 'sources', id: 'bibliografia', sources: [...] }` recibe registros con `title`, `href` y `contribution`; `author`, `site`, `type`, `published` y `consulted` son opcionales. Para agrupar varios recursos de un mismo sitio en una entrada, usa `title`, `contribution` y `resources: [{ title, href }, ...]`; cada enlace apunta directamente al recurso. Cuando el manuscrito pida los recursos en primer plano y aportes o créditos por enlace, usa `format: 'annotated'` en el grupo. En ese formato, cada recurso admite `author` y `contribution`; si todos comparten un aporte, decláralo en el grupo. No cierres estos aportes con punto: el bloque separa los recursos con punto y coma (o con «y» si el recurso que se une lleva `joinWith: 'y'`) y añade el punto final de la entrada. No inventes metadatos ni aportes. El pie conserva el fragmento `#fuentes` y admite otros bloques de crédito. Una colección vacía no muestra el apartado.

Para destacar una acción o una precaución al final de un tema, usa el bloque `tip` con un `title` breve y su texto en `runs`. El título puede ser un texto simple o una lista de `InlineRun` si necesita una ayuda de vocabulario u otro marcado. Selecciona `tone: 'info'`, `'trick'` o `'warning'` según el propósito; si omites `tone`, se muestra como recomendación. Evita poner varias notas seguidas o repetir en ellas lo que acaba de decir el párrafo.

El diccionario y las ayudas de vocabulario de PvP toman sus definiciones de `src/app/pvp-dictionary.json`. Para corregir un término, edita allí su `definition`; conserva su `id` para no romper enlaces ni ayudas existentes. `aliases`, `related` y `example` son opcionales y los muestra el diccionario. En una guía de PvP, el marcado `glossary` remite al `id` mediante `PVP_GLOSSARY`; las ayudas específicas de otras guías conservan su propio glosario.

Las fichas `builds` empiezan plegadas por defecto. El resumen deriva IV, EV, naturaleza y objeto del mismo set que el detalle; no mantengas una segunda versión a mano. Usa `role` para indicar el cometido sin cambiar el `name` canónico que identifica el sprite. Usa `fullIvRanges: true` en un set cuando deba mostrar los dos límites inclusivos de IV, también si son 0 o 31. En un bloque estrecho, `stackWhenNarrow: true` permite que el resumen ocupe una fila completa cuando no quepa junto al retrato. En la vista compacta, el retrato y el objeto comparten un recuadro: el objeto va en la esquina inferior derecha. Usa `collapsible: false` solo si una explicación necesita mostrar toda la ficha de entrada. Con `hideUnspecified: true`, la ficha omite objeto, naturaleza y habilidad sin valores concretos, y resume cada familia IV o EV sin valores como «—»; por defecto conserva la tabla completa. Las fichas usan el catálogo visual `src/app/pokemon-icons.ts`. Para incorporar un Pokémon o un objeto, verifica su forma o su identificador en [PokéAPI](https://pokeapi.co/docs/v2) y comprueba el PNG en la revisión fijada del [repositorio de sprites](https://github.com/PokeAPI/sprites). Solo las imágenes se cargan desde el repositorio: el navegador no consulta la API ni la guía depende de ella para mostrar los sets. Usa la directiva `appPokemonSprite` en los retratos de PokéAPI para darles el mismo movimiento circular y suave en bucle. Si el dispositivo indica movimiento reducido, los retratos permanecen quietos. No mantengas copias locales de los retratos; si falta un sprite, la ficha muestra el icono genérico y el nombre. Conserva el nombre de PokeMMO y usa el sprite de PokéAPI si hay una equivalencia confirmada; no lo sustituyas por un icono solo parecido. Por ejemplo, Manto Encubierto usa `covert-cloak` y Póliza de Tipo usa `weakness-policy` (véase el [changelog de Navidad de 2024](https://forums.pokemmo.com/index.php?/topic/185480-changelog-xmas-2024/)). Si no hay equivalencia o la imagen falla, se muestra el nombre. Los gráficos de Pokémon pertenecen a sus respectivos titulares, según el [aviso de PokéAPI](https://github.com/PokeAPI/sprites/blob/master/LICENCE.txt).

La guía de crianza usa el bloque `breeding-simulator` con un `id` único en su sección interactiva. El bloque renderiza `BreedingSimulator`; las reglas del ejercicio y sus pruebas están en `breeding-cross.ts` y `breeding-cross.spec.ts`. El lector configura los rasgos de dos padres ya compatibles: el bloque no valida especies ni sustituye la vista previa del criador.

El bloque `farming-card` es una ficha visible para una actividad de farmeo dentro de su sección. Declara `id` y `title`, y los campos requeridos `investment`, `requirements`, `reward`, `recommendedFor`, `objective`, `steps`, `downside`, `tip` y `verdict`. Los campos de prosa son listas de `InlineRun` y admiten el mismo marcado que la guía. `steps` es una lista ordenada no vacía de `{ id, runs }`; `tip` contiene `{ title, runs }` y usa la misma nota de recomendación del Compendio con el rótulo «Consejo:». `accent` es opcional (`'carmine'`, `'gold'` o `'pine'`) y distingue la cabecera, el resumen y el cierre sin cambiar los rótulos. La ficha y cada paso tienen su propio fragmento; conserva los identificadores públicos o añade una entrada en `GuideDefinition.aliases` del identificador del paso al anterior. Rellena la ficha una sola vez: sus rótulos y orden son comunes y los pasos nunca quedan plegados.

El bloque `regional-raids` muestra un selector de jefes independiente de los turnos. Todas las fichas se incluyen en el HTML inicial y empiezan plegadas; se pueden consultar sin JavaScript. Usa un `id` distinto por bloque para que plegar una ficha al abrir otra solo afecte a su propio selector. Coloca el encabezado en la guía e indica, si hace falta, la invitación a seleccionar un jefe en `intro`. Cada jefe de `raids` lleva `name`, `stars` (3, 4 o 5), `advice` y una forma de indicar el acceso: una lista `locations` o, si se accede con un objeto en vez de una ruta regional, un bloque `paragraph` en `locationInstruction`. Usa solo una de las dos formas; ambas se muestran bajo «Ubicaciones». Usa `openingLine` solo si la ficha tiene una frase de apertura aprobada: se muestra en cursiva al principio de la ficha, antes de los demás apartados. Incluye en el propio texto las comillas cuando correspondan. Si la raid tiene requisitos propios documentados, usa `requirements` con un bloque `list` antes de las ubicaciones. Para cada ubicación usa `{ region, place, hm? }`: omite `hm` si no hay una MO documentada; no equivale a que no se requiera. Si las mecánicas tienen una introducción sin disparador, usa `mechanicsIntro` con un bloque `paragraph` al inicio del apartado. `mechanics` es opcional y admite `{ id, trigger, description }`. Escribe en `trigger` el disparador documentado tal como se lee en el manuscrito (por ejemplo, «Al inicio»); el componente no supone porcentajes ni muestra un apartado sin datos. Después de las mecánicas, `advice` admite texto simple para «Consejo de combate» o una lista no vacía para «Estrategia». Usa `paragraph` y `list` para las recomendaciones o, cuando haya un plan documentado por puesto como el de Jirachi 5★, combina encabezados de nivel 5, `disclosure` con fichas `builds` y `raid-turns`. Esos bloques y los requisitos usan el mismo renderizador que el resto de la guía. Cada pareja de nombre y estrellas identifica una ficha; conserva el nombre canónico para el sprite aunque el jefe tenga dos dificultades.

Las raids legendarias comparten `raid-catalog.ts` (rutas e índices), `raid-details.ts` (mecánicas, fuentes, objetivos y avisos), `raid-lineups.ts` (equipos y acciones por turno), `raid-sets.ts` (IV, EV y configuración por puesto) y `raid-build-checks.ts` (condiciones de orden y objetivos de la IA). El bloque `raid-turns` muestra un turno a la vez. El filtro P1–P4 se conserva al cambiar de turno, pero no oculta sus avisos; los puestos no describen la prioridad del combate. En los equipos, cada ficha se abre de forma independiente. Indica cuándo una acción es automática, cuándo falta evidencia y si la variante fue cotejada con fuentes o probada en el cliente. Enlaza los sets completos antes de recomendar una compra o una crianza.

## Imágenes del equipo

Los retratos provisionales son un personaje pixel art original y genérico, no oficial de PokeMMO. Para sustituirlos individualmente, reemplaza los PNG transparentes en `public/admins/` conservando los nombres `maykelsito.png`, `HuronVNLZ.png`, `Socamaru.png`, `GhostyFly.png` y `Weonaso.png`. La fuente del marcador original está en `public/admins/source/trainer-placeholder.svg`.

## Ilustraciones de actividades

Las escenas pixel art son ilustraciones originales del proyecto, no imágenes oficiales del juego. Se pueden sustituir individualmente los PNG de `public/activities/`; sus fuentes SVG editables están en `public/activities/source/`.

### Álbum de Eventos semanales

Este álbum es distinto de la página `/recuerdos`; para esta última consulta [Ampliar Recuerdos](alcance-de-contenidos.md#ampliar-recuerdos). Los registros del álbum están en `src/app/events-data.ts`. Para añadir uno, incorpora fecha ISO, fecha legible, hora de Perú, organizador, relato, resultados verificados y dimensiones reales de ambas imágenes. Guarda el cartel y la foto completa en `public/eventos/` con el mismo nombre base y el sufijo `_recuerdo` para la foto. El álbum ordena automáticamente por fecha descendente.

## Publicación manual en GitHub Pages

El workflow de `.github/workflows/pages.yml` comprueba pruebas y compilación en los pull requests, sin publicar ni consultar Pages; usa `/mmoclanpage/` como base de comprobación. No se ejecuta al hacer push. Para publicar, abre [Actions](https://github.com/OscarDevCPP/mmoclanpage/actions/workflows/pages.yml), ejecuta manualmente **Comprobar y publicar Pages**, selecciona `main` e introduce en el campo obligatorio `tag` (descripción: «Etiqueta anotada MAJOR.MINOR.PATCH (sin prefijo)») la etiqueta anotada, por ejemplo `1.2.3` (sin prefijo). La etiqueta debe existir y apuntar a un commit del historial de `main` en el momento de la ejecución. Se fija ese SHA para compilarlo, no la punta actual de la rama. El entorno `github-pages` debe permitir esa rama y Pages debe estar configurado para GitHub Actions. Solo la ejecución manual válida en `main` genera y publica el artefacto `dist/black-talon/browser/`.

La ejecución manual obtiene `base_path` de la configuración de Pages: actualmente corresponde a `/mmoclanpage` y el build añade la barra final. Si en el futuro se configura un dominio propio, Pages puede devolver una base vacía, que produce `/`. Esto no configura ni conecta ningún dominio ni DNS. Un cambio de dominio requiere una nueva compilación y publicación y su propia verificación.

Para generar localmente una compilación con esa base, ejecuta `npm run build -- --base-href /mmoclanpage/`. Para raíz, `npm run build` utiliza `/`. Estos comandos compilan, no inician una vista previa.

### Ambientación de invierno

La campaña es manual y está activada actualmente. Para apagarla, cambia
`WINTER_ENABLED` a `false` en `src/app/winter-campaign.ts` y vuelve a compilar.
No hace falta quitar configuraciones: no se crean efectos ni atributos
estacionales. Las banderolas de Black Talon permanecen. Cada nevada dura 7 segundos
y genera 30 copos con forma, tamaño, posición y trayectoria aleatorios. Los copos
caen por delante del contenido sin bloquear clics y se desvanecen entre los 5,5 y
los 7 segundos.

Para adornar una imagen editorial, elige su variante **a mano** en la plantilla
(o en el dato `winter` del medio si lo dibuja un componente compartido). Importa
`WinterImage` en el componente y aplica la directiva al marco de la imagen, sin
incluir su leyenda:

```html
<div [appWinterImage]="{ kind: 'vertical-log', placement: 'left', thickness: 1.5 }">
  <img src="compendio/pvp/teambuilding/calculadora-garra-dragon.webp" alt="Resultado de Garra Dragón">
</div>
```

`pine` acepta las cuatro esquinas; `horizontal-log`, `top` o `bottom`; y
`vertical-log`, `left` o `right`. El tronco recorre el 84 % del borde, con
`thickness` en píxeles para ajustar solo el grosor (7 por defecto). El pino
se mide en un cuadrado de esquina cuyo lado es la mitad del lado corto del
marco: su silueta ocupa al menos el 80 % en ambos ejes.
Todos los adornos se superponen dentro de la imagen. Solo si queda espacio,
añade un segundo tronco con `extra: { kind: 'vertical-log', placement: 'right', thickness: 6 }`.
Comprueba el resultado en móvil, intermedio y escritorio: conserva sujetos,
texto, foco y controles libres. No se dibujan adornos en colores forzados ni en cinemáticas. No
apliques la directiva a logos, avatares, iconos, sprites funcionales ni vídeos; una
composición se adorna como unidad, no por objeto.

Para retirar definitivamente **solo los adornos de las imágenes**, elimina los
usos de `appWinterImage`, sus configuraciones tipadas y los imports de
`WinterImage`; quita la clase condicional `winter-images` del shell y el import
`winter-image.css` de `src/styles.css`. Borra `src/app/winter-image.*`,
`src/app/winter-pine.svg` y `src/app/winter-log.svg`. Conserva los marcos que
sostienen la geometría y deja intactas nieve, guirnalda y banderolas.

Para retirar también el resto de la campaña, elimina el import y el elemento
`app-winter`, `src/app/winter-campaign.ts` y la propiedad `winterEnabled` del shell, el
elemento y las reglas `.winter-garland`, los archivos `src/app/winter.*` y
`src/app/winter-garland.svg`, y la prueba de apagado en `src/app/app.spec.ts`.

En una lista sin orden, `grid: true` muestra sus elementos en cuadrícula adaptable. En los bloques de una guía, la marca inline `item-icon` muestra el sprite registrado en `pokemon-icons.ts` junto al nombre visible del objeto. Si falta o falla la imagen, el nombre sigue siendo legible; registra únicamente equivalentes comprobados.
