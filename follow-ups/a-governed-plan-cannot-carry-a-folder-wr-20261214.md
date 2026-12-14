# A governed plan cannot carry a folder `Write` target, because the plan check refuses a tree and requires each step's file to be on the `Write` list exactly; the folder case the loop and hand now both allow is reachable only by a folder entry that names no step file.

## Why it matters
the new shared matcher is worth having, but the task format gives it little to do

## What was seen
`govkit/bin/lib/plan.mjs` plan checks for `Write` and step files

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
- summary: A governed plan cannot carry a folder `Write` target, because the plan check refuses a tree and requires each step's file to be on the `Write` list exactly; the folder case the loop and hand now both allow is reachable only by a folder entry that names no step file.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
