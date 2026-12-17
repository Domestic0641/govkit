# Fix deliver-check 240s ceiling so govkit next --timed does not restart a healthy delivery check

## Why it matters
Running all task proofs plus the full project test suite takes ~9-10 minutes, exceeding the 240s ceiling in run.json and causing next --timed to kill and restart healthy runs

## What was seen
deliver-check runs 0004-ebd09fdc and 0005-840730a7 during normal-architect-ladder delivery review

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
- authority: none needed
- base: 04da54b47
- summary: Fix deliver-check 240s ceiling so govkit next --timed does not restart a healthy delivery check
- for: review
- seen-in: normal-architect-ladder
- project: none
- raised-by: agent
- status: done
- note: done: Yes any of the follow ups that were addressed directly
