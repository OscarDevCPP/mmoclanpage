---
name: mmoclanpage-workflow
description: Prepare and carry out authorized work on the PokeMMO clan website. Use when starting project work, checking development readiness, or changing content, Angular features, documentation, or local agent tooling.
metadata:
  author: "OscarDevCPP"
  version: "1.1.0"
---

# PokeMMO Clan Website Workflow

1. Read [the constitution](../../docs/constitution.md) for purpose, boundaries, current baseline, and unresolved decisions. For content or UI tasks, also read [the agreed content scope](../../../docs/alcance-de-contenidos.md); preserve its Spanish text.
2. For development work on the site, prepare the local production preview at the start as described below; read-only consultations and documentation-only work do not start containers.
3. Inspect current files before changing them. Confirm the requested outcome and preserve unrelated work.
4. Load the matching local skill: `angular-new-app` for authorized scaffolding, `angular-developer` for Angular work, `frontend-design` for visual design, or `web-design-guidelines` for UI review. Use the global `write-docs-github` skill for documentation if available. Consult [skill provenance](../SOURCES.md) when updating vendored skills.
5. Before scaffolding, resolve material application choices with the user. Do not overwrite this project index with generated AI instructions. Keep tooling local; upstream suggestions to install globally or add Tailwind do not establish project approval.
6. For Angular questions, use the project Angular MCP documentation and best-practice tools when available, with documentation aligned to the actual application version. Context7 can supplement dependency documentation. The MCP CLI pin alone is not an application version.
7. Validate only what exists and is relevant. For Markdown changes, inspect links and content against the request. Once an application exists, inspect its manifest, lockfile, scripts, and test configuration before selecting build or test commands. Do not invent commands or run unknown-effect scripts merely to verify documentation.
8. Report files changed, checks actually performed, and unresolved gaps. Distinguish static review, runtime checks, and visual inspection; do not imply deployment or activation from a file edit.

## Local production preview

- At the start of site development, run `make ps` from the repository root. Check that the intended builder and nginx are running and that the configured URL serves the current build. Reuse a healthy, correct instance: `make up` uses `--force-recreate`, so do not restart an existing instance blindly or disturb another owner's services.
- If the preview is absent or unhealthy, or changes to dependencies, Angular/TypeScript configuration or `.docker/nginx/` require recreation, run `make up` only when authorized and safe for the instance's owner. Otherwise stop and coordinate. Preserve the effective `ENGINE`, `SITE_PORT`, `SITE_HOST` and ignored `.docker/local.mk` settings; do not install an engine or change network exposure implicitly. Docker is the default; Podman can be selected with `ENGINE=podman` or local configuration.
- After starting or recreating, use `make logs` until `Build published to nginx`, then open the configured URL. The default is `http://localhost:8080`; its default bind exposes the site on the LAN. See the [README](../../../README.md#vista-previa-con-nginx) for configuration, phone access and network limits.
- The builder recompiles changes in `src/` and `public/` and publishes only successful builds; refresh after publication. Check affected routes directly. Use `make down` only for a preview owned by this work when appropriate. This workflow neither deploys nor replaces relevant tests. Do not start containers for read-only consultation or documentation-only changes.
