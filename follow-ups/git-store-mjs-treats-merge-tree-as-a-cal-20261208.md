# `git-store.mjs` treats `merge-tree` as a call that may change refs, so each trial merge clears the command's git memo

## Why it matters
surveys of projects with many branches repeat their read-only git calls

## What was seen
govkit/bin/lib/git-store.mjs askOnly/afterCall, while adding the trial merge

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
- base: 92b6148a6
- summary: `git-store.mjs` treats `merge-tree` as a call that may change refs, so each trial merge clears the command's git memo
- for: new capability
- seen-in: move-helper-fixes
- project: none
- status: open
- note: open: Accept
