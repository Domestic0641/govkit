# Pass `-uall` to `git status --porcelain` in `executionHost().dirty()` (`govkit/bin/lib/loop.mjs:602`)

## Why it matters
when Task 1 creates a new file in an untracked directory (`src/a.txt`), `git status --porcelain` collapses it to `src/`, which does not match `authorized: ['src/a.txt']` and blocks Task 2 with `dirty-workspace`

## What was seen
pilot 1 of live convergence trial (`govkit/audit/live-convergence-trial.md`)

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
- session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
- authority: none needed
- base: 356adcc9c
- summary: Pass `-uall` to `git status --porcelain` in `executionHost().dirty()` (`govkit/bin/lib/loop.mjs:602`)
- for: new capability
- seen-in: live-convergence
- project: none
- status: taken
- note: taken: loop-dirty-and-draft (the owner said: Approve)
