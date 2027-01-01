# Herramientas de desarrollo y mantenimiento

[Inicio](../README.md) · [Desarrollo y mantenimiento](mantenimiento.md) · [Contribuir](contribuir.md)

Este inventario distingue lo necesario para la vista previa de las herramientas que se usan según el cambio. La configuración versionada no garantiza que un servicio, navegador, credencial o herramienta de usuario esté instalado o disponible.

## Para ver la web

Git, Make y Bash ejecutan el wrapper del proyecto; Docker y Docker Compose son el motor predeterminado, o Podman con un proveedor Compose. El builder de `.docker/nginx/Dockerfile` usa Node 22.23.4 y `npm ci` dentro del contenedor; nginx sirve el resultado. La primera construcción necesita poder obtener imágenes y paquetes. Consulta [configuración, red y worktrees](mantenimiento.md#vista-previa-con-nginx). No hace falta instalar Node ni MCP en el host para este recorrido.

## Según la contribución

- **Node/npm, Angular CLI, TypeScript y Vitest:** `package.json`, lockfile, `angular.json` y `vitest.config.mts` definen compilación y pruebas. Para trabajar sin contenedores se utilizaron Node 22.23.4 y npm 10.9.9; comandos y salida en [desarrollo sin contenedores](mantenimiento.md#sin-contenedores). La vista previa oficial de trabajo del proyecto es builder/nginx. Prettier y `.editorconfig` apoyan formato; no son requisito adicional para arrancar.
- **Revisión en navegador:** inspecciona páginas, interacción y tamaños relevantes para cambios visuales. `.pi/mcp.json` configura opcionalmente Playwright MCP `0.0.86`, Chromium headless y perfil aislado; requiere cliente compatible, navegador Playwright correspondiente y entorno confiable. Su disponibilidad depende del operador; no es requisito del inicio ni sustituye todas las pruebas de accesibilidad.
- **SEO:** después del build, ejecuta `node scripts/verify-prerender.mjs` para comparar las rutas públicas estáticas de `src/app/app.routes.ts` con el resultado de Angular y revisar el HTML, los metadatos y el sitemap. Usa la salida predeterminada `dist/black-talon` o acepta otra carpeta de build como argumento. La prueba del inventario se ejecuta con `node --test scripts/expected-prerender-paths.test.mjs`. La skill local [seo-audit](../.agents/skills/seo-audit/SKILL.md) orienta auditorías, no es necesaria para arrancar. El MCP Search Console opcional de `.pi/mcp.json` usa una ruta de entorno local bajo `tmp/`, OAuth del operador y configuración de solo lectura; necesita preparación y acceso autorizados, no está garantizado ni debe guardar secretos en el repositorio.
- **Documentación Angular:** `.pi/mcp.json` configura Angular CLI MCP `22.2.7` con `--read-only` mediante `npx`. Es una versión de herramienta, no una afirmación sobre la versión de la aplicación; el uso puede requerir acceso a paquetes. Alinea la documentación con la versión de la aplicación. No es requisito para iniciar la web.

## Mantenimiento interno

- `.github/workflows/pages.yml` y `.github/scripts/` comprueban PR y preparan la publicación manual; consulta [Pages](mantenimiento.md#publicación-manual-en-github-pages). La skill [mmoclanpage-release](../.agents/skills/mmoclanpage-release/SKILL.md) documenta la preparación de versiones con Git Flow AVH y sus aprobaciones; no ejecuta por sí sola una publicación de Pages.
- [AGENTS.md](../AGENTS.md) indexa instrucciones y skills locales para asistentes, incluida la guía editorial y de autoría del Compendio. `.agents/skills/SOURCES.md` registra procedencia. Son apoyo al trabajo autorizado, no requisitos de un colaborador para ver la web. No instalar ni probar OpenPencil por estas guías.
- `.pi/mcp.json` es configuración de cliente local; servidores de usuario como Raven, Engram, Context7 o gh_grep dependen del entorno y no forman parte del arranque. Las consultas externas no deben incluir secretos. `.raven-memory.json` identifica el proyecto para ese servicio, no configura la aplicación.
