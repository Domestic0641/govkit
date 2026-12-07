# The planning card's `- Also at this stop:` line under approve-intent is not a field the card parser knows: the printed card drops its first line and prints the rest as part of the step's opening text, above Options

## Why it matters
the agent reads a broken sentence where it is told to put the offered follow-ups to the owner

## What was seen
`node govkit/bin/render.mjs planning`, step 12; `govkit/cards/planning.md`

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
- date: 2026-12-07
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: none needed
- base: f3ce59993
- summary: The planning card's `- Also at this stop:` line under approve-intent is not a field the card parser knows: the printed card drops its first line and prints the rest as part of the step's opening text, above Options
- for: planning
- seen-in: levels
- project: none
- status: open
- note: open: ok i approve. [to: Accept: merge and push, mark the five fixed follow-ups done, keep the 19 open]
