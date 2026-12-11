# Planner handoffs should defer approval stops to the planning card

## Why it matters
The automatic brief says no branch commit precedes approval, but the review-first path requires a draft commit before approval. This stopped a planner unnecessarily.

## What was seen
plannerBrief in govkit/bin/lib/hand.mjs emits the obsolete restriction immediately before telling the planner to run the planning card. The review-first route check confirmed a draft commit was required; the owner then directed proceeding.

## Owner's words
"Flag that for follow up"

## Possible approach
Keep scope, ratings, explicit owner restrictions and the start command in the brief. Read workflow and approval stops from the card instead of repeating them in the brief. Check the independent draft and stage messages for the same stale claim.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-11
- session: 01a26348-b17a-77d0-af2d-808ae800db0c
- authority: Flag that for follow up
- base: b7e8b78d5
- summary: Planner handoffs should defer approval stops to the planning card
- for: sessions
- seen-in: completed-session-starts-planning
- project: none
- status: taken
- note: taken: review-first-plan-commits (the owner said: Yes use solmlow for planning , sol medium for review and terra medium for execution)
