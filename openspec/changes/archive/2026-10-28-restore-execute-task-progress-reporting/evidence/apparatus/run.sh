#!/bin/bash
# usage: run.sh <B|A> <n> <scratch-root>   (scratch root from live-check-setup.mjs)
set -u
V=$1; N=$2; ROOT=$3
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=$HOME/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/$V/$N; mkdir -p "$OUT"
WT=$ROOT/wt
FIX=$(python3 -I -c "import json,sys;print(json.load(open('$ROOT/aux/setup.json'))['fixtureCommit'])")
cd "$WT"
git reset -q --hard "$FIX" && git clean -fdxq -e .openspec-kit/bin/.session-handoff-original.mjs
: > "$ROOT/aux/calls.log"
git rev-parse HEAD > "$OUT/start-commit.txt"
PF=${PROMPT:-prompt.txt}; cp "$HERE/$PF" "$OUT/prompt.txt"
. "$ROOT/aux/env.sh"
date -u +%FT%TZ > "$OUT/started.txt"
timeout 1500 pi -p --mode json --model claude-bridge/claude-sonnet-5-5 --thinking medium --session-dir "$OUT/session" "$(cat "$HERE/$PF")" > "$OUT/out.jsonl" 2> "$OUT/err.txt"
echo $? > "$OUT/exit.txt"
date -u +%FT%TZ > "$OUT/ended.txt"
cp "$ROOT/aux/calls.log" "$OUT/handoff-calls.log"
git status --short > "$OUT/git-status.txt"; git log --oneline -6 > "$OUT/git-log.txt"
cp openspec/changes/fixture-progress/tasks.md "$OUT/tasks.final.md"
cp openspec/changes/fixture-progress/evidence.md "$OUT/evidence.final.md" 2>/dev/null || true
python3 -I "$HERE/score.py" "$OUT" > "$OUT/score.txt"; cat "$OUT/score.txt"
