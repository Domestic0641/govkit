# The pinned snapshot writes every path of the index and worktree, with its mode and content id, into the hand record: about 87 KB for this repository's 515 files, and it grows with the tree, while every command that reads hand-over records reads it.

## Why it matters
a large project would pay that size on every status and check; a digest with the paths that differ at return would keep the check and cut the weight

## What was seen
`snapshotOf` in `govkit/bin/lib/deliver.mjs`, stored as `assignment.snapshot` in `govkit/bin/lib/hand.mjs`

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
- date: 2026-12-12
- session: 01a26a33-9be3-754f-9a65-f835e02bc163
- authority: none needed
- base: 9ab8f69ef
- summary: The pinned snapshot writes every path of the index and worktree, with its mode and content id, into the hand record: about 87 KB for this repository's 515 files, and it grows with the tree, while every command that reads hand-over records reads it.
- for: new capability
- seen-in: atomic-task-slicing
- project: none
- status: open
- note: open: Accept merge
