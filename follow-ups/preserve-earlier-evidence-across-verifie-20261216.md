# Preserve earlier evidence across verified overlapping task edits without accepting unverified drift

## Why it matters
Blocks execution-cost-guard finding 7.1. The governor runs from committed main, so the repair must land separately before resuming. Owner answered “Yes” to “Say yes to planning the prerequisite change.” Planning only.

## What was seen
Research committed at records 889831308: earlier proof at 713993a7f predates re-review. Later planned edits touch all three earlier outputs. deliver.mjs deliveredTasks/laterTaskFiles drops the result after commit; action.mjs passing review can reject it as stale. Related append-only report do-not-mark-unchanged-earlier-tasks-evid-20261215.

## Owner's words
"Yes"

## Possible approach
Prove queue reload and delivery review after committed verified overlap; require current proof for affected inputs, reject unverified changes and changed assignments. Do not rerun the completed implementation.

## Not checked
Source inspection only; reproduce in isolated fixture.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-16
- session: 01a27ed3-eceb-7098-8dce-3f649111d577
- authority: Yes
- base: fbb877d5f
- summary: Preserve earlier evidence across verified overlapping task edits without accepting unverified drift
- for: review
- seen-in: execution-cost-guard
- project: none
- raised-by: owner
- status: taken
- note: taken: evidence-reuse (the owner said: Yes)
