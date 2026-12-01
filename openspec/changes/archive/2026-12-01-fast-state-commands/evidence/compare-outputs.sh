#!/bin/sh
# Usage (from the change's worktree root): compare-outputs.sh <command>…   with <command> one of:
#   sequence-status  idea-state  cleanup  session-find
# Runs each command with the old kit (the primary checkout's .openspec-kit/bin) and the new kit (this worktree's), back to
# back, and prints "<command>: same" or "<command>: differs" with a unified diff. Read-only.
set -u
old="$(cd "$(git rev-parse --git-common-dir)/.." && pwd)/.openspec-kit/bin"; new="$(pwd)/.openspec-kit/bin"
status=0
for c in "$@"; do
  case "$c" in
    sequence-status) set -- sequence-status.mjs --repo . --json ;;
    idea-state) set -- idea-state.mjs action-framework ;;
    cleanup) set -- cleanup.mjs list --json ;;
    session-find) set -- session.mjs find ;;
    *) echo "unknown command $c"; exit 2 ;;
  esac
  script=$1; shift
  a=$(node "$old/$script" "$@" 2>&1); b=$(node "$new/$script" "$@" 2>&1)
  if [ "$a" = "$b" ]; then echo "$c: same"; else echo "$c: differs"; printf '%s\n' "$a" > /tmp/osgk-compare-old.$$; printf '%s\n' "$b" | diff -u /tmp/osgk-compare-old.$$ - ; rm -f /tmp/osgk-compare-old.$$; status=1; fi
done
exit $status
