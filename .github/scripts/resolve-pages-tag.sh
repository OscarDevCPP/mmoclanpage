#!/usr/bin/env bash
set -euo pipefail

# Inputs are data, never shell source. The checkout must contain the event commit and tags.
tag=${RELEASE_TAG:-}
event_sha=${EVENT_SHA:-}
if [[ ! $tag =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
  echo 'Etiqueta no canónica: usa MAJOR.MINOR.PATCH sin prefijo.' >&2
  exit 1
fi
if [[ ! $event_sha =~ ^[0-9a-f]{40}$ ]] || ! git cat-file -e "$event_sha^{commit}"; then
  echo 'SHA del evento inválido o ausente.' >&2
  exit 1
fi
ref="refs/tags/$tag"
object=$(git show-ref --verify --hash "$ref") || { echo 'Etiqueta inexistente.' >&2; exit 1; }
if [[ $(git cat-file -t "$object") != tag ]]; then
  echo 'La etiqueta debe ser anotada.' >&2
  exit 1
fi
sha=$(git rev-parse --verify "$object^{commit}")
if ! git merge-base --is-ancestor "$sha" "$event_sha"; then
  echo 'El commit no pertenece al historial de main del evento.' >&2
  exit 1
fi
printf '%s\n' "$sha"
