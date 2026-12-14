# Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree

## Why it matters
action-command.md line 21 still says "runs each task's Proof command in the worktree", which drifted when delivery-convergence switched deliverCheck to snapshotAt(repo, 'HEAD')

## What was seen
govkit/docs/action-command.md:21 vs govkit/bin/lib/deliver.mjs:325-337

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
- date: 2026-12-13
- session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
- authority: none needed
- base: 74a20d29f
- summary: Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree
- for: review
- seen-in: mechanical-execution-loop
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
