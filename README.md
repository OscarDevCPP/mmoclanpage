# Black Talon [URSS]

Página de presentación del clan latinoamericano de PokeMMO. La aplicación Angular pregenera HTML estático y se hidrata en el navegador; no necesita servidor de aplicación ni gestor de contenidos en producción.

## Informar o proponer en GitHub

No necesitas preparar el entorno para informar de un fallo o proponer una mejora. Busca primero issues existentes y elige el formulario adecuado; consulta la [guía para contribuir](docs/contribuir.md).

## Preparar un cambio

Para este recorrido necesitas Git, Make, Bash, Docker con Docker Compose operativo y acceso a las imágenes y paquetes durante la primera construcción. El recorrido supone un clon principal sin `.docker/local.mk` ni variables o parámetros que cambien el motor o puerto; revisa esa configuración si ya existe. No necesitas Node ni npm en el equipo. Para contribuir mediante un fork o si no puedes enviar ramas al repositorio original, sigue los [pasos para un fork](docs/mantenimiento.md#trabajar-desde-un-fork).

1. Clona el repositorio original y crea una rama desde su `develop`:

   ```sh
   git clone https://github.com/OscarDevCPP/mmoclanpage.git
   cd mmoclanpage
   git switch develop
   git switch -c mi-cambio
   ```

   `mi-cambio` es un nombre de ejemplo. No necesitas permiso de escritura para clonar; para publicar una rama directamente necesitas permiso, o puedes usar un fork.
2. Antes de arrancar, ejecuta `make ps` y comprueba si ya existe una vista previa de este checkout. Si builder y nginx están activos, revisa `make logs` y la URL configurada; reutilízala si el build actual está publicado y responde. Sal de los logs con Ctrl+C. Si pertenece a otra persona, está averiada o no puedes identificarla, coordina antes de actuar.
3. Si no hay una instancia existente y es seguro iniciar una propia, comprueba que el puerto 8080 esté libre. Por defecto se usa Docker y el bind `0.0.0.0` expone la vista previa a la red; el comando siguiente limita el acceso al equipo. **`make up` reconstruye y fuerza la recreación** de esta instancia, por lo que no debes ejecutarlo a ciegas sobre una existente.

   ```sh
   make up SITE_HOST=127.0.0.1
   make logs
   ```

   Espera `Build published to nginx`, interrumpe el seguimiento con Ctrl+C y abre <http://127.0.0.1:8080/>. Debes recibir la página. Si la compilación falla, nginx conserva la última correcta: no confundas una página antigua con el cambio nuevo.
4. Prepara tu cambio y sigue la [guía para contribuir](docs/contribuir.md) para describirlo en un PR hacia el `develop` del repositorio original. Para contenido, consulta las [indicaciones de edición del Compendio](docs/mantenimiento.md#ampliar-una-guía) y el [alcance](docs/alcance-de-contenidos.md).

### Vista previa con Nginx

Para Podman, acceso desde la red, configuración local y worktrees secundarios, consulta la [vista previa detallada](docs/mantenimiento.md#vista-previa-con-nginx). Los worktrees secundarios usan una reserva de puerto y selección de motor distintas.

## Más información

- [Desarrollo y mantenimiento](docs/mantenimiento.md): pruebas, contenido, recursos y publicación manual en Pages.
- [Inventario de herramientas](docs/herramientas.md): requisitos, opciones de navegador y SEO, y herramientas internas.
