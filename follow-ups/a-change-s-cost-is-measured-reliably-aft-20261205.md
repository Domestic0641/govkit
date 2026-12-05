# A change's cost is measured reliably afterwards, as the old kit's measure command did, with every token kind counted, in place of a budget set beforehand.

## Why it matters
The printed cost leaves out cache-write tokens (true cost about 1.7 times) and hand wait prints cost: 0, so no figure can be trusted; the owner wants to see what work cost, not approve a budget.

## What was seen
Execute start of plan observed-proofs-and-cheap-corrections, Cost section, 2026-12-05; the old kit's legacy/bin/measure.mjs and legacy/bin/lib/measure.mjs.

## Owner's words
"What we need is just a way to measure how expensive things are afterwards, reliably. Like we had in the other kit, so you could look at that as a follow-up."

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
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: What we need is just a way to measure how expensive things are afterwards, reliably. Like we had in the other kit, so you could look at that as a follow-up.
- base: 6783853a3
- summary: A change's cost is measured reliably afterwards, as the old kit's measure command did, with every token kind counted, in place of a budget set beforehand.
- for: new capability
- seen-in: observed-proofs-and-cheap-corrections
- status: dropped
- note: dropped: Yes (delivered directly in commit 0fb24c318: govkit measure gives true cost by session, elapsed time, owner messages and reviews; active time and corrections are not counted)
