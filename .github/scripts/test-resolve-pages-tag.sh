#!/usr/bin/env bash
set -euo pipefail
script=$(cd "$(dirname "$0")" && pwd)/resolve-pages-tag.sh
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
git init -q
git config user.name Fixture
git config user.email fixture@example.invalid
printf a > file
git add file
git commit -qm first
first=$(git rev-parse HEAD)
git tag -a 1.2.3 -m release
git tag 1.2.4
printf b >> file
git commit -qam second
main=$(git rev-parse HEAD)
git checkout -q --orphan unrelated
git rm -q -f file
printf c > other
git add other
git commit -qm unrelated
git tag -a 2.0.0 -m unrelated
run() { RELEASE_TAG="$1" EVENT_SHA="$main" bash "$script"; }
[[ $(run 1.2.3) == "$first" ]]
for tag in 1.2.5 v1.2.3 01.2.3 '1.2.3$(touch pwned)' 1.2.4 2.0.0; do
  if run "$tag" >/dev/null 2>&1; then echo "Unexpected success: $tag" >&2; exit 1; fi
done
[[ ! -e pwned ]]
frozen=$(run 1.2.3)
git tag -fa 1.2.3 -m moved >/dev/null
[[ $frozen == "$first" && $(run 1.2.3 2>/dev/null || :) != "$frozen" ]]
echo 'Fixtures: válida, ausente, inválidas, ligera, ajena y SHA congelado tras mover etiqueta: OK'
