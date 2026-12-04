#!/usr/bin/env bash
set -euo pipefail
dir=$(cd "$(dirname "$0")" && pwd)
workflow="$dir/../workflows/pages.yml"
# Exercise the exact metadata command and pre-checkout guard from the workflow.
publisher=$(sed -n 's/^        run: \(bash .github\/scripts\/publish-pages-sha.sh\)$/\1/p' "$workflow")
guard=$(sed -n "s/^        run: '\(\[\[.*\]\]\)'$/\1/p" "$workflow")
[[ -n $publisher && -n $guard ]]
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
git init -q
git config user.name Fixture
git config user.email fixture@example.invalid
mkdir -p .github/scripts
cp "$dir"/{resolve-pages-tag.sh,publish-pages-sha.sh} .github/scripts/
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
output="$tmp/output"
run() { RELEASE_TAG="$1" EVENT_SHA="$main" GITHUB_OUTPUT="$output" bash -e -c "$publisher"; }
consume() { RELEASE_SHA="$1" bash -e -c "$guard"; }
: > "$output"
run 1.2.3
frozen=$(sed -n 's/^sha=//p' "$output")
[[ $frozen == "$first" ]]
consume "$frozen"
for tag in 1.2.5 v1.2.3 01.2.3 '1.2.3$(touch pwned)' 1.2.4 2.0.0; do
  : > "$output"
  if run "$tag" >/dev/null 2>&1; then echo "Unexpected success: $tag" >&2; exit 1; fi
  [[ ! -s $output ]]
  if consume "$(sed -n 's/^sha=//p' "$output")"; then echo 'Empty SHA passed guard' >&2; exit 1; fi
done
[[ ! -e pwned ]]
if consume invalid; then exit 1; fi
git tag -fa 1.2.3 "$main" -m moved >/dev/null
: > "$output"
run 1.2.3
fresh=$(sed -n 's/^sha=//p' "$output")
[[ $fresh == "$main" && $fresh != "$frozen" ]]
consume "$frozen"
git checkout -q --detach "$frozen"
[[ $(git rev-parse HEAD) == "$first" ]]
echo 'Fixtures: output fail-closed, guard, etiquetas y checkout SHA congelado tras mover etiqueta: OK'
