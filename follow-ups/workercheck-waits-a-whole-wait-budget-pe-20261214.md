# `workerCheck` waits a whole `wait` budget per call, unchanged from `waitWorker`, so a loop process still polls the same worker repeatedly under a permission prompt; a pause marker in the record would tell a reader why the run sits in `waiting`.

## Why it matters
a paused run is indistinguishable from a slow one in `loop status`

## What was seen
`govkit/bin/lib/loop.mjs` `executionHost.result`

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
- summary: `workerCheck` waits a whole `wait` budget per call, unchanged from `waitWorker`, so a loop process still polls the same worker repeatedly under a permission prompt; a pause marker in the record would tell a reader why the run sits in `waiting`.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
