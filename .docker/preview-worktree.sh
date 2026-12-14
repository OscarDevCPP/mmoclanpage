#!/usr/bin/env bash
# reserve: print the checkout's stable port; lookup: print it without allocating.
# Exit codes: 0 success, 2 lookup has no reservation, 1 invalid usage/state/I/O.
# Reservations persist until Git metadata is removed; ports are never recycled.
set -euo pipefail

fail() { echo "preview-worktree: $*" >&2; exit 1; }
[[ $# == 1 && ( $1 == reserve || $1 == lookup ) ]] || fail 'use reserve or lookup'
operation=$1
common=$(git rev-parse --path-format=absolute --git-common-dir) || fail 'not a Git checkout'
gitdir=$(git rev-parse --path-format=absolute --git-dir) || fail 'not a Git checkout'
[[ $gitdir != "$common" ]] || fail 'primary checkout is not eligible'
[[ $gitdir != *$'\n'* && $gitdir != *$'\t'* ]] || fail 'unsupported checkout metadata path'
state=$common/preview-worktree-ports
marker=$gitdir/preview-worktree-port
lock=$common/preview-worktree-ports.lock

# A missing state implies an unreserved checkout; do not create even a lock.
if [[ $operation == lookup && ! -e $state && ! -e $lock && ! -e $marker ]]; then
  exit 2
fi
# Only reserve may initialize the lock. Existing state without it is inconsistent.
if [[ ! -e $lock && ( -e $state || -e $marker ) ]]; then
  # Another initializer may have created the lock and published state meanwhile.
  [[ -e $lock ]] || fail 'missing lock for existing state'
fi
[[ $operation == reserve || -e $lock ]] || fail 'missing lock for existing state'
exec 9>>"$lock" || fail 'cannot open lock'
flock -x 9 || fail 'cannot lock state'

if [[ -e $state ]]; then
  [[ -f $state ]] || fail 'invalid state file'
  # First line is next port; remaining lines are increasing port<TAB>git-dir records.
  awk -F '\t' '
    NR == 1 { if (NF != 1 || $1 !~ /^[0-9]+$/ || $1 < 8490 || $1 > 65536 || $1 != sprintf("%d", $1)) exit 1; nextport=$1; next }
    NF != 2 || $1 !~ /^[0-9]+$/ || $1 != sprintf("%d", $1) || $1 < 8490 || $1 >= nextport || $1 <= prev || $2 == "" { exit 1 }
    { prev=$1 }
    END { if (NR == 0) exit 1 }
  ' "$state" || fail 'invalid or inconsistent state'
  IFS= read -r next < "$state" || fail 'cannot read counter'
else
  [[ ! -e $marker && ! -s $lock ]] || fail 'missing state for initialized allocator'
  if [[ $operation == lookup ]]; then exit 2; fi
  # Mark initialization first: an interrupted initialization fails closed.
  printf 'initialized\n' >&9 || fail 'cannot initialize lock'
  next=8490
fi
if [[ -e $marker ]]; then
  [[ -f $marker ]] || fail 'invalid checkout reservation'
  port=$(cat "$marker") || fail 'cannot read reservation'
  [[ $port =~ ^[0-9]+$ ]] || fail 'invalid checkout reservation'
  PREVIEW_GITDIR="$gitdir" awk -F '\t' -v port="$port" 'NR > 1 && $1 == port && $2 == ENVIRON["PREVIEW_GITDIR"] { found++ } END { exit found != 1 }' "$state" || fail 'inconsistent checkout reservation'
  printf '%s\n' "$port"
  exit 0
fi
[[ $operation == reserve ]] || exit 2
(( next <= 65535 )) || fail 'port range exhausted'
# Commit the counter before the checkout marker: failures may leave a gap, never reuse.
tmp=$(mktemp "$common/preview-worktree-ports.XXXXXXXX") || fail 'cannot create state temporary file'
trap 'rm -f -- "$tmp"' EXIT
{
  printf '%s\n' "$((next + 1))"
  if [[ -e $state ]]; then tail -n +2 -- "$state"; fi
  printf '%s\t%s\n' "$next" "$gitdir"
} > "$tmp" || fail 'cannot write state'
mv -f -- "$tmp" "$state" || fail 'cannot publish state'
tmp=$(mktemp "$gitdir/preview-worktree-port.XXXXXXXX") || fail 'cannot create reservation temporary file'
printf '%s\n' "$next" > "$tmp" || fail 'cannot write reservation'
mv -f -- "$tmp" "$marker" || fail 'cannot publish reservation'
printf '%s\n' "$next"
