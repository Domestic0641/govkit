# A line of a card's step that starts with "- " and is not a known field is silently dropped: step `read-tasks` of the execute card has one ("A returned action not approved … is a blocker for the planner: take `findings`") that no agent is shown

## Why it matters
an instruction about an action that needs the owner's yes is in the card's source and not on the printed card, and nothing reports it

## What was seen
`node govkit/bin/render.mjs execute` prints step 1 without that line; `govkit/bin/lib/framework.mjs` lines 157 to 162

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
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: none needed
- base: 7f0ada208
- summary: A line of a card's step that starts with "- " and is not a known field is silently dropped: step `read-tasks` of the execute card has one ("A returned action not approved … is a blocker for the planner: take `findings`") that no agent is shown
- for: authority
- seen-in: session-orchestration
- project: none
- status: open
- note: open: Yes
