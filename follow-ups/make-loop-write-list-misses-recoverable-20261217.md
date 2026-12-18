# Make loop Write-list misses recoverable without tripping the 2-block owner stop

## Why it matters
Minor Write-list omissions (such as generated limit files like govkit/start-limits.txt updated by text-limits.mjs --lower) currently halt the execution loop and count toward the 2-block owner-stop guard.

## What was seen
execution-safety: tasks 4, 7, and 9 stopped on minor Write-list/fixture scope misses and tripped the 2-block owner-stop guard on task 9

## Owner's words
"File the follow up and go"

## Possible approach
Allow the planner to recover from minor Write-list scope misses within the approved Meaning without counting tasks-only Write-list adjustments toward the 2-block owner-stop limit.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
- authority: File the follow up and go
- base: 4d1a0c5dc
- summary: Make loop Write-list misses recoverable without tripping the 2-block owner stop
- for: execution
- seen-in: execution-safety
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
