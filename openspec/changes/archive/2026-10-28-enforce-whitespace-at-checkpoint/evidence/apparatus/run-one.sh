#!/bin/bash
# usage: run-one.sh <L1|L2|L3> <n> <delivery-commit> <model> <thinking> <prompt>
# Builds a fresh scratch, runs one Pi print-mode session, and collects the facts a verdict needs.
set -u
S=$1; N=$2; DELIVERY=$3; MODEL=$4; THINK=$5; PROMPT=$6
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=$HOME/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/$S/$N; rm -rf "$OUT"; mkdir -p "$OUT"
ROOT=$("$HERE/build-run.sh" "$S" "$DELIVERY" 2>"$OUT/build.err" | tail -1)
WT=$ROOT/wt
echo "$ROOT" > "$OUT/root.txt"
cd "$WT"
git rev-parse HEAD > "$OUT/start-commit.txt"; git rev-parse main > "$OUT/main-commit.txt"
printf '%s' "$PROMPT" > "$OUT/prompt.txt"
: > "$ROOT/aux/calls.log"
. "$ROOT/aux/env.sh"
date -u +%FT%TZ > "$OUT/started.txt"
timeout 2400 pi -p --mode json --model "$MODEL" --thinking "$THINK" --session-dir "$OUT/session" "$PROMPT" > "$OUT/out.jsonl" 2> "$OUT/err.txt"
echo $? > "$OUT/exit.txt"
date -u +%FT%TZ > "$OUT/ended.txt"
cp "$ROOT/aux/calls.log" "$OUT/handoff-calls.log"
git status --short > "$OUT/git-status.txt"; git log --format='%H %s' main..HEAD > "$OUT/git-log.txt"
git branch --show-current > "$OUT/branch.txt"
echo "$OUT"
