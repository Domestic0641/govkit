# The start of a delivery review says nothing when a background check's passed result was reused: `initiateCheck` returns the held result, but `start` prints `dc.text`, which carries no reuse line of its own (the foreground path's `checkFor` does add one)

## Why it matters
the planner cannot tell from the start whether the check just ran or was reused, and so cannot say so in the review

## What was seen
`initiateCheck` and `backgroundCheck` in govkit/bin/lib/deliver.mjs, and the `dc.text` insertion in govkit/bin/lib/action.mjs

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
- date: 2026-12-13
- session: 96bd4470-f16a-4c49-b1a6-5ab10c8fb89a
- authority: none needed
- base: 418ce1187
- summary: The start of a delivery review says nothing when a background check's passed result was reused: `initiateCheck` returns the held result, but `start` prints `dc.text`, which carries no reuse line of its own (the foreground path's `checkFor` does add one)
- for: review
- seen-in: loop-and-check-fixes
- project: none
- status: taken
- note: taken: delivery-evidence-convergence (the owner said: Yes)
