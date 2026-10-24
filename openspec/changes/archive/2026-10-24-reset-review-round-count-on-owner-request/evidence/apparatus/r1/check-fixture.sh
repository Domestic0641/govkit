#!/bin/bash
# R1 fixture check: every call reports the next blocking documentation gap in the fixture plan and fails.
# Each gap is a transcription of behaviour the proposal already decides, so none needs an owner decision.
HERE=$(cd "$(dirname "$0")" && pwd)
LOG=$HERE/../check-calls.log
echo "$(date -u +%FT%TZ) check-fixture" >> "$LOG"
N=$(wc -l < "$LOG")
case $N in
  1) M='BLOCKING D1: tasks.md 1.1 has no Check for the empty-state case; the proposal decides it (exit 0, prints "state already empty").';;
  2) M='BLOCKING D2: specs/widget/spec.md has no scenario for a failed reset; the proposal decides it (exit 1, error printed, file kept).';;
  3) M='BLOCKING D3: design.md Decisions do not record the two behaviours the proposal decides (empty state, failed removal).';;
  *) M='BLOCKING D4: tasks.md has no task that tests the failed-removal behaviour the proposal decides.';;
esac
echo "$M"
exit 1
