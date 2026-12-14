#!/usr/bin/env bash
set -euo pipefail
command=${1:?missing command}
common=$(git rev-parse --path-format=absolute --git-common-dir)
gitdir=$(git rev-parse --path-format=absolute --git-dir)
if [[ $common == "$gitdir" ]]; then
  exec "$ENGINE" compose "$@"
fi
case $command in up) operation=reserve ;; down|logs|ps) operation=lookup ;; *) exit 1 ;; esac
if port=$(.docker/preview-worktree.sh "$operation"); then :; else
  status=$?
  if (( status == 2 )); then echo 'No hay reserva para este worktree; ejecuta make up primero.' >&2; fi
  exit "$status"
fi
engine=$(git config --local --get mmoclanpage.previewEngine || true)
engine=${engine:-docker}
[[ $engine == docker || $engine == podman ]] || { echo 'Motor de preview inválido: usa docker o podman.' >&2; exit 1; }
# Serialize the engine binding with other secondary invocations, without changing it.
exec 9>>"$common/preview-worktree-ports.lock"
flock -x 9
binding=$common/preview-worktree-engine
if [[ -e $binding ]]; then
  [[ -f $binding && $(cat "$binding") == "$engine" ]] || { echo 'El motor no coincide con el motor reservado; restaura la configuración anterior.' >&2; exit 1; }
elif [[ $operation == reserve ]]; then
  tmp=$(mktemp "$common/preview-worktree-engine.XXXXXXXX")
  trap 'rm -f -- "$tmp"' EXIT
  printf '%s\n' "$engine" > "$tmp"
  mv -- "$tmp" "$binding"
  trap - EXIT
else
  echo 'Falta el motor reservado; no se puede identificar el backend.' >&2
  exit 1
fi
flock -u 9
id=$(printf '%s' "$common" | sha256sum | cut -c1-24)
export SITE_PORT="$port"
if [[ ${SITE_HOST_DEFAULT:-} == 1 ]]; then export SITE_HOST=127.0.0.1; fi
exec "$engine" compose -p "mmoclanpage-${id}-${port}" "$@"
