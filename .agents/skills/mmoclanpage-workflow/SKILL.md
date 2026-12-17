---
name: mmoclanpage-workflow
description: Prepare and carry out authorized work on the PokeMMO clan website. Use before every authorized project modification, including app code, content, Markdown and documentation, tests, configuration, tooling, and skills; also use when starting project work or checking readiness.
metadata:
  author: "OscarDevCPP"
  version: "1.1.0"
---

# PokeMMO Clan Website Workflow

1. Read [the constitution](../../docs/constitution.md) for purpose, boundaries, current baseline, and unresolved decisions. For content or UI tasks, also read [the agreed content scope](../../../docs/alcance-de-contenidos.md); preserve its Spanish text.
2. Before changes affecting the delivered application, prepare the official local production preview as described below. This includes UI, behavior, published content, assets, and build or serving configuration affecting the site; mixed changes that include any of these also require preview. Documentation, instructions, and skills that do not change the application require static checks instead, not starting a preview. Read-only consultations do not start containers; an explicitly requested preview check may inspect their state without silently starting them.
3. Inspect current files before changing them. Confirm the requested outcome and preserve unrelated work.
4. Load the matching local skill: `angular-new-app` for authorized scaffolding, `angular-developer` for Angular work, `frontend-design` for visual design, or `web-design-guidelines` for UI review. Use the global `write-docs-github` skill for documentation if available. Consult [skill provenance](../SOURCES.md) when updating vendored skills.
5. Before scaffolding, resolve material application choices with the user. Do not overwrite this project index with generated AI instructions. Keep tooling local; upstream suggestions to install globally or add Tailwind do not establish project approval.
6. For Angular questions, use the project Angular MCP documentation and best-practice tools when available, with documentation aligned to the actual application version. Context7 can supplement dependency documentation. The MCP CLI pin alone is not an application version.
7. Validate only what exists and is relevant. For Markdown changes, inspect links and content against the request. Once an application exists, inspect its manifest, lockfile, scripts, and test configuration before selecting build or test commands. Do not invent commands or run unknown-effect scripts merely to verify documentation.
8. Report files changed, checks actually performed, and unresolved gaps. Distinguish static review, runtime checks, and visual inspection; do not imply deployment or activation from a file edit.

## Local production preview

- Before any authorized change affecting the delivered application, inspect the effective project-local configuration and run `make ps` from the repository root, with a timeout. Confirm that the intended builder and nginx are running, that the current build has been published, and that the configured nginx URL serves it. Reuse a healthy, correct instance: `make up` uses `--force-recreate`, so do not restart one blindly or disturb another owner's services.
- If the preview is stopped, start it with `make up` only when authorized and safe for its owner. If it is unhealthy or recreation is needed for dependencies, Angular/TypeScript configuration or `.docker/nginx/`, stop and coordinate before affecting an existing instance. Preserve effective `ENGINE`, `SITE_PORT`, `SITE_HOST` and ignored `.docker/local.mk` settings; do not install an engine or change network exposure implicitly. Docker is the default; Podman can be selected with `ENGINE=podman` or local configuration.
- After starting or recreating, check bounded, non-following builder logs using the effective engine, for example `podman compose logs --tail=40 builder` in the primary checkout, until `Build published to nginx`, then check the configured URL. In a secondary checkout, use `timeout 20 make logs` instead so the reserved Compose namespace is selected. `make logs` follows indefinitely; use a timeout if following it. The default is `http://localhost:8080`; its default bind exposes the site on the LAN. See the [README](../../../README.md#vista-previa-con-nginx) for configuration, phone access and network limits.
- Use the project's builder/nginx as the only site preview, including for verification: do not serve the site with `ng serve`, static servers or alternative previews. If the official preview cannot be made operational within existing authority, report and pause rather than substitute another server. Build and test commands that do not serve a preview remain available when relevant; Markdown-only changes do not require application tests.
- The builder recompiles changes in `src/` and `public/` and publishes only successful builds; refresh after publication. Check affected routes directly when relevant. Leave the preview running for ongoing work; use `make down` only when authorized, safe for its owner and limited to this project, never to stop unrelated services. This workflow neither deploys nor replaces relevant tests.
