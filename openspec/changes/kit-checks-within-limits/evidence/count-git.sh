#!/usr/bin/env bash
# A `git` wrapper for the speed measurement: appends one tab-separated line per call to $OSGK_GIT_COUNT_LOG
# (unit, git subcommand, caller script, session folder the call's environment resolves), then runs the real git.
# Install it first on PATH as a symlink named `git` in this folder. Unit = the check-all unit that ran the call,
# found from the checker process among the call's ancestors (checker name and its group argument).
# The real git is fixed, not looked up on PATH: a group may put its own git stand-in first on PATH, and a lookup would find it and loop.
real="${OSGK_REAL_GIT:-/usr/bin/git}"
log="${OSGK_GIT_COUNT_LOG:-/tmp/osgk-git-count.log}"
unit=-
caller=-
p=$PPID
first=1
while [ "$p" -gt 1 ] 2>/dev/null; do
  cmd="$(tr '\0' ' ' < /proc/$p/cmdline 2>/dev/null)"
  if [ "$first" = 1 ]; then
    first=0
    caller="$(printf '%s' "$cmd" | sed -E 's/^[^ ]*node[^ ]* +//; s/ .*//' | sed -E 's#.*/(bin/[^ ]*|[^/]*)$#\1#')"
    a2="$(printf '%s' "$cmd" | awk '{print $3}')"
    case "$caller" in osgk.mjs|*/osgk.mjs) caller="$caller $a2";; esac
  fi
  if [[ "$cmd" =~ check-([a-z]+)\.mjs[[:space:]]*(--only=|--section=)?([0-9]*) ]]; then
    unit="${BASH_REMATCH[1]}:${BASH_REMATCH[3]}"
    break
  fi
  if [[ "$cmd" =~ trace\.mjs[[:space:]]+check ]]; then unit=trace; break; fi
  p="$(awk '{print $4}' /proc/$p/stat 2>/dev/null)"
  [ -n "$p" ] || break
done
sess="${PI_CODING_AGENT_SESSION_DIR:-default:${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/sessions}"
sub="-"
skip=0
for a in "$@"; do
  if [ "$skip" = 1 ]; then skip=0; continue; fi
  case "$a" in -C|-c) skip=1;; -*) ;; *) sub="$a"; break;; esac
done
printf '%s\t%s\t%s\t%s\n' "$unit" "$sub" "$caller" "$sess" >> "$log" 2>/dev/null
exec "$real" "$@"
