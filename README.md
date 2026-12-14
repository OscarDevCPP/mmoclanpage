# Black Talon [URSS]

Página de presentación del clan latinoamericano de PokeMMO. La aplicación Angular pregenera HTML estático y se hidrata en el navegador; no necesita servidor de aplicación ni gestor de contenidos en producción.

## Primer inicio local

Necesitas Git, Make, Bash y Docker con Docker Compose, o Podman con un proveedor Compose instalado y operativo. Necesitas acceso a las imágenes y dependencias durante la primera construcción. No necesitas Node ni npm instalados en el host para la vista previa oficial. Los comandos siguientes se ejecutan en la raíz del repositorio.

1. Obtén el repositorio y prepara tu cambio desde `develop` del repositorio original. Si usas un fork, comprueba también el repositorio y la rama base del PR: consulta la [guía para contribuir](docs/contribuir.md).
2. Comprueba la configuración antes de arrancar. En un checkout principal, sin `.docker/local.mk` ni overrides, se usa Docker, puerto `8080` y `0.0.0.0` (accesible desde la red). Para limitarlo a tu equipo, pasa `SITE_HOST=127.0.0.1`. Si eliges Podman, usa `ENGINE=podman` en **cada** comando o configura el motor localmente como se explica en [vista previa y worktrees](docs/mantenimiento.md#vista-previa-con-nginx). Revisa que el puerto esté libre y no recrees servicios de otra persona: `make up` fuerza la recreación de esta instancia.
3. Para un checkout principal con Docker y acceso solo local:

   ```sh
   make up SITE_HOST=127.0.0.1
   make logs
   ```

   Espera `Build published to nginx`, interrumpe el seguimiento de logs con Ctrl+C y abre <http://127.0.0.1:8080/>. Debes recibir la página; `make ps` muestra el estado de los contenedores. Si el build falla, se conserva el último build correcto: revisa los logs, no confundas una página antigua con el cambio nuevo.

En un **worktree secundario** el puerto se reserva desde `8490`, no es necesariamente `8080`; el bind predeterminado es `127.0.0.1`. El motor se selecciona mediante la configuración Git compartida, no con `ENGINE`: lee primero [vista previa y worktrees](docs/mantenimiento.md#vista-previa-con-nginx) para preparar el motor y localizar el puerto con `make ps`. Los puertos en conflicto no se reasignan automáticamente. Usa `make down` solo para detener una instancia propia cuando corresponda.

## Más información

- [Contribuir: issues, ramas y pull requests](docs/contribuir.md).
- [Desarrollo y mantenimiento](docs/mantenimiento.md): configuración de red y worktrees, pruebas, Compendio, recursos y publicación manual en Pages.
- [Inventario de herramientas](docs/herramientas.md): requisitos, opciones de navegador y SEO, y herramientas internas.
- [Alcance de contenidos](docs/alcance-de-contenidos.md).
