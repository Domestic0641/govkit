# `git-store.mjs` treats `merge-tree` as a call that may change refs, so each trial merge clears the git memo (the executor raised this too, in evidence 6)

## Why it matters
a survey of a project with many branches repeats its read-only git calls

## What was seen
govkit/bin/lib/git-store.mjs `afterCall`, the branch verdict's trial merge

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
- date: 2026-12-08
- session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
- authority: none needed
- base: 6dd9405de
- summary: `git-store.mjs` treats `merge-tree` as a call that may change refs, so each trial merge clears the git memo (the executor raised this too, in evidence 6)
- for: new capability
- seen-in: move-helper-fixes
- project: none
- status: dropped
- note: dropped: Accept
