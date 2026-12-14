# The pre-send classification reads fetch's cause wording (`bad port`, `Invalid URL`), which belongs to Node rather than the kit; a Node upgrade that rewords it would turn a not-sent failure back into `uncertain`.

## Why it matters
a message-matching classifier can drift with the runtime

## What was seen
`govkit/bin/lib/launch.mjs` `PRE_SEND` and `notSent`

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
- summary: The pre-send classification reads fetch's cause wording (`bad port`, `Invalid URL`), which belongs to Node rather than the kit; a Node upgrade that rewords it would turn a not-sent failure back into `uncertain`.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
