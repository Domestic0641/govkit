# A command counts correction rounds since the owner's last answer and stops the third

## Why it matters
The requirement that the owner is asked after two rounds of findings rests only on the agent following the findings rule; in an unattended run nothing stops a third round

## What was seen
capabilities/review.md, After two rounds of findings the owner is asked; govkit/rules/findings.md, Two rounds, then the owner; govkit/trace.md names no command for it

## Owner's words
"The return to owner blocked route likely must count correction rounds since owner stop. But we can put that as a follow up"

## Possible approach
The route that sends work back with findings counts, from the plan's ledger, the review entries with findings since the owner's last recorded answer, and on the third refuses and routes back to the owner; no separate counter is kept

## Not checked
Whether the ledger alone gives the count in every case, such as a re-check in the planner's context

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: The return to owner blocked route likely must count correction rounds since owner stop. But we can put that as a follow up
- base: 2213544e5
- summary: A command counts correction rounds since the owner's last answer and stops the third
- for: review
- seen-in: direct work
- status: taken
- note: taken: third-round-stopped-by-command (the owner said: 3yes)
