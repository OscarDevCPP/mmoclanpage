#!/usr/bin/env bash
set -euo pipefail
sha=$(bash "$(dirname "$0")/resolve-pages-tag.sh")
[[ $sha =~ ^[0-9a-f]{40}$ ]]
printf 'sha=%s\n' "$sha" >> "$GITHUB_OUTPUT"
