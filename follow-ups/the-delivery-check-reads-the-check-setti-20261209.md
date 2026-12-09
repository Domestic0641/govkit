# The delivery check reads the check setting from the change's own branch, and `readDefaultConfig` is called nowhere, so a change can alter the command, expected time or limit it is checked against

## Why it matters
the comment on `readDefaultConfig` says a change cannot widen what it is checked against, and only work done in place is held to that

## What was seen
`govkit/bin/lib/deliver.mjs:152`, `govkit/bin/lib/config.mjs:130`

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
- date: 2026-12-09
- session: 01a25ad9-0321-762d-806d-ce009a234432
- authority: none needed
- base: e3275a1aa
- summary: The delivery check reads the check setting from the change's own branch, and `readDefaultConfig` is called nowhere, so a change can alter the command, expected time or limit it is checked against
- for: review
- seen-in: small-tests-by-default
- project: none
- status: open
- note: open: A — accept, merge, allow the records/plan-ledger.md limit raise, and keep the offered follow-ups
