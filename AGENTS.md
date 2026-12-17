# Agent Guide

## How to Use

Read [the constitution](.agents/docs/constitution.md) before project work. Before any authorized project modification, first load and follow [mmoclanpage-workflow](.agents/skills/mmoclanpage-workflow/SKILL.md), then load the skill matching the task. This file is an index; procedures live in skills. Preserve existing Spanish documents in their original language.

Keep environment changes project-local. Generic upstream skill suggestions do not authorize global installations, scaffolding, or additional dependencies.

## Skills

| Name | When to use | Path |
| --- | --- | --- |
| mmoclanpage-workflow | Starting project work or checking readiness; required before every authorized project modification | [.agents/skills/mmoclanpage-workflow/SKILL.md](.agents/skills/mmoclanpage-workflow/SKILL.md) |
| mmoclanpage-release | Preparing an approved Git Flow version and handing it off for manual Pages publication | [.agents/skills/mmoclanpage-release/SKILL.md](.agents/skills/mmoclanpage-release/SKILL.md) |
| angular-new-app | Creating the Angular application once requested | [.agents/skills/angular-new-app/SKILL.md](.agents/skills/angular-new-app/SKILL.md) |
| angular-developer | Implementing Angular features, architecture, styling, or tests | [.agents/skills/angular-developer/SKILL.md](.agents/skills/angular-developer/SKILL.md) |
| frontend-design | Establishing visual direction or building and reshaping UI | [.agents/skills/frontend-design/SKILL.md](.agents/skills/frontend-design/SKILL.md) |
| compendium-guide-authoring | Planning, researching, assembling, or verifying Compendio guides and extending shared guide components | [.agents/skills/compendium-guide-authoring/SKILL.md](.agents/skills/compendium-guide-authoring/SKILL.md) |
| compendio-editorial | Writing, editing, or proofreading the Compendio’s educational content in Spanish | [.agents/skills/compendio-editorial/SKILL.md](.agents/skills/compendio-editorial/SKILL.md) |
| web-design-guidelines | Reviewing existing UI for usability and accessibility issues | [.agents/skills/web-design-guidelines/SKILL.md](.agents/skills/web-design-guidelines/SKILL.md) |
| seo-audit | Auditing site-wide crawlability, indexing, metadata, content, and search performance | [.agents/skills/seo-audit/SKILL.md](.agents/skills/seo-audit/SKILL.md) |
| write-docs-github (global, if available) | Creating, updating, or reviewing project documentation | — |

## Documentation

| Resource | When to read |
| --- | --- |
| [Constitution](.agents/docs/constitution.md) | Before work that depends on purpose, scope, boundaries, priorities, or durable principles |
| [Alcance de contenidos de la web](docs/alcance-de-contenidos.md) | Defining or implementing content; this Spanish document is the agreed content reference |
| [Local skill sources](.agents/skills/SOURCES.md) | Reviewing skill provenance, licenses, or updates |

## Tools

MCP availability depends on the operator's environment; verify access when needed. See the [project-local MCP configuration](.pi/mcp.json) for server commands, version pins where specified, and settings. User-level servers are not team prerequisites. Do not send secrets in external queries.

| Server | When to use and constraints |
| --- | --- |
| angular-cli (project-local) | Official Angular documentation and best practices; configured with `--read-only`. Align documentation with the application version in its manifest, not the MCP CLI version. |
| playwright (project-local) | Browser testing when creating or changing pages: screenshots, responsive layouts, interactions and console checks using headless Chromium and an isolated profile. Requires the matching Playwright browser and a trusted project; availability depends on the local environment and session reload. |
| search-console (project-local, optional) | Read-only index status and URL inspection, sitemap and Google Search performance. Requires the configured local executable and operator OAuth; do not store authentication credentials in the repository. Availability and authentication depend on the operator's environment. |
| context7 (user-level) | Library and framework documentation, including dependencies beyond Angular. Queries go to an external service; check version and source. |
| gh_grep (user-level) | Public GitHub code examples when useful; examples are not authoritative project requirements. |
| raven (user-level) | Project context and tracked work, subject to inherited identity and lifecycle controls. The root `.raven-memory.json` identifies this project; resolve it before identity-dependent work. |
| engram (user-level) | Relevant collaborative knowledge when available; historical records do not establish current scope or permission. |
