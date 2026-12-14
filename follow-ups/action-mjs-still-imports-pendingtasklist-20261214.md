# `action.mjs` still imports `pendingTaskList` and `draftEvidence`, which its own code uses elsewhere, but the queue comment there now points at `loop.mjs`; a later trim could move the remaining `deliver` reads the loop also makes (`draftEvidence` for `authorized`) behind one accessor.

## Why it matters
two modules read the same draft ledger for two loop inputs

## What was seen
`govkit/bin/lib/loop.mjs` `authorized` and `action.mjs` `loopCommand start`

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
- date: 2026-12-14
- session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
- authority: none needed
- base: bab635aef
- summary: `action.mjs` still imports `pendingTaskList` and `draftEvidence`, which its own code uses elsewhere, but the queue comment there now points at `loop.mjs`; a later trim could move the remaining `deliver` reads the loop also makes (`draftEvidence` for `authorized`) behind one accessor.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
