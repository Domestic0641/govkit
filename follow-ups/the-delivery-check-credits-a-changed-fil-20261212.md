# The delivery check credits a changed file to a task when any step or Read line names a path with the same file name, so step 1.5's `README.md` covered `legacy/README.md` and `legacy/vendor/README.md`

## Why it matters
an unplanned edit to a same-named file elsewhere in the tree would be credited to a task and never listed as unplanned

## What was seen
this delivery's changed-files list, where both are marked "task 1", and `govkit/bin/lib/deliver.mjs`'s `bare.has(basename(f))`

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
- session: 01a26a99-ae52-71bd-b4af-de1112027910
- authority: none needed
- base: 644de297a
- summary: The delivery check credits a changed file to a task when any step or Read line names a path with the same file name, so step 1.5's `README.md` covered `legacy/README.md` and `legacy/vendor/README.md`
- for: review
- seen-in: remove-legacy-folder
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
