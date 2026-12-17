# Project Constitution

## Purpose

Build a website for the user's PokeMMO clan using Angular. The agreed content is recorded in [Alcance de contenidos de la web](../../docs/alcance-de-contenidos.md), in Spanish.

## Content and priorities

The website will present the clan, explain its activities, provide resources, and publish memories of shared events and moments. Resources and memories will grow over time. Use the content document for the details rather than duplicating it here.

Content scope was established before visual design. Do not turn possible layouts, tools, or upstream skill defaults into product decisions. Obtain actual clan details instead of inventing names, dates, leaders, activities, or event records.

## Environment boundaries

Skills and the Angular MCP were deliberately configured locally to this project. Preserve upstream skill files and their provenance; see [Local skill sources](../skills/SOURCES.md).

Existing Spanish documentation remains in its original language. The agent guidance introduced with this constitution is in English; communication with the user is in Spanish.

## Visual and accessibility principles

The website presents the clan community rather than a promotional landing page. Its agreed visual direction uses retro and pixel-art accents while keeping text readable. Preserve accessible, visible keyboard focus on interactive controls and respect reduced-motion preferences. Particular fonts, icons, focus effects and page compositions are implementations of these principles, not additional permanent design requirements.

## Current state and unresolved decisions

The repository contains an Angular application presenting Black Talon [URSS], a growing Latin American PokeMMO clan. Its local routes include the four activities Misiones, Sorteos, Eventos Semanales and Red Wings Academy, as well as Compendio and Recuerdos. Local development, test, and build commands are documented in the README. Resources and memories can grow over time.

The repository documents and configures manual GitHub Pages publication from a verified tag; see [the README](../../README.md#publicación-manual-en-github-pages) and [release workflow](../skills/mmoclanpage-release/SKILL.md). This does not establish that a remote deployment has occurred. Content storage and recurring publication beyond that manual flow remain unresolved.
