# Add a `--check` mode to `govkit/bin/text-limits.mjs` that exits non-zero when any entry is over, under, or missing from its limit

## Why it matters
`govkit/bin/lib/loop.mjs:120` invokes `node govkit/bin/text-limits.mjs --check` for kit-text `Verify: structural` tasks, but `text-limits.mjs` currently only checks `--lower` and exits 0 otherwise

## What was seen
`govkit/bin/text-limits.mjs:12-25` and `govkit/bin/lib/loop.mjs:120`

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Merged from govkit-bin-text-limits-mjs-exits-0-even-20261210
govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale
### Why it matters
commands used as task proofs or manual checks appear to pass when a card or file exceeds its byte limit in govkit/text-limits.txt

### What was seen
govkit/bin/text-limits.mjs lines 11 and 21-25 print sizes without checking isClean(r) or setting a non-zero exit code

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-15
- session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
- authority: none needed
- base: 45def0464
- summary: Add a `--check` mode to `govkit/bin/text-limits.mjs` that exits non-zero when any entry is over, under, or missing from its limit
- for: kit-text
- seen-in: unified-execution-loop
- project: none
- raised-by: agent
- status: taken
- note: taken: mechanical-gates-and-advance (the owner said: Yes)
