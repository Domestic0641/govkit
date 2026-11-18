#!/bin/bash
# usage: pi.sh <outfile.jsonl> <session flags...> -- <message>
# Runs Pi in the scratch clone with a clean environment, the bridge as the only extension, under a 20-minute watchdog.
R=$HOME/.cache/osgk-work/a4b-live/run-3
out="$1"; shift
args=(); while [ "$1" != "--" ]; do args+=("$1"); shift; done; shift
cd "$R/repo" || exit 9
exec timeout 1200 env -i HOME="$HOME" PATH="$PATH" LANG="${LANG:-C.UTF-8}" TERM=xterm \
  pi --no-extensions -e "$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts" \
  --model claude-bridge/claude-opus-5-5 --thinking low --append-system-prompt "$R/rules.md" \
  --session-dir "$R/sessions" --mode json "${args[@]}" -p "$1" > "$out" 2> "$out.err"
