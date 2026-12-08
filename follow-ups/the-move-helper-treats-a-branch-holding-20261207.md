# The move helper treats a branch holding only a merge commit as unfinished work and blocks the move, and its refusal names no way out

## Why it matters
It stopped the move of adr-production; the owner would have to approve deleting a branch that holds nothing

## What was seen
Log review 2026-12-07: adr-production planning session 13:42 and 15:54; .agents/skills/move-from-old-kit/move.mjs line 170 (ahead > 0) (govkit/audit/log-review-20261207-moves.md)

## Owner's words
"1"

## Possible approach
Compare content against the default branch instead of counting commits; say in the refusal what the owner can decide

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a24eef-cebd-7141-8e20-25438f05236d
- authority: 1
- base: 02dc75492
- summary: The move helper treats a branch holding only a merge commit as unfinished work and blocks the move, and its refusal names no way out
- for: distribution
- seen-in: direct work
- project: none
- status: done
- note: done: yes to all
