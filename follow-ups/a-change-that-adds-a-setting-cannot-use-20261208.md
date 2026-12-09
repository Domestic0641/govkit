# A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so

## Why it matters
it stops the change at its own delivery check, after the build is paid for

## What was seen
`govkit/bin/lib/config.mjs:35`, `deliver.mjs:152`, `integrate.mjs:97`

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
- session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
- authority: none needed
- base: 311d916d0
- summary: A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so
- for: planning
- seen-in: simple-work-approved-by-its-item
- project: none
- status: open
- note: open: Accept
