# Implement a real failing `--check` mode in `govkit/bin/text-limits.mjs` so `node govkit/bin/text-limits.mjs --check` (invoked by `govkit/bin/lib/loop.mjs` for kit-text `Verify: structural` tasks) exits non-zero when any limit is over, under, or missing

## Why it matters
currently `text-limits.mjs` prints sizes and exits 0 for any flag other than `--lower`

## What was seen
the worker gave no evidence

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
- date: 2026-12-15
- session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
- authority: none needed
- base: 8aa63d14f
- summary: Implement a real failing `--check` mode in `govkit/bin/text-limits.mjs` so `node govkit/bin/text-limits.mjs --check` (invoked by `govkit/bin/lib/loop.mjs` for kit-text `Verify: structural` tasks) exits non-zero when any limit is over, under, or missing
- for: new capability
- seen-in: unified-execution-loop
- project: none
- raised-by: agent
- status: dropped
- note: dropped: yes
