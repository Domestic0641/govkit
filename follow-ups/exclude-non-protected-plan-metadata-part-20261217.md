# Exclude non-protected plan metadata (Parts affected, Kit text proof, Research relied on) from plan.meaning hash so task-only corrections do not trigger extra plan reviews

## Why it matters
section-hash.mjs currently hashes Parts affected, Kit text proof, and Research relied on inside plan.meaning, even though plan.mjs does not treat them as owner-protected Meaning sections; updating them to settle review findings forces plan written --unchanged and an extra isolated plan review instead of corrected.

## What was seen
mechanical-gates-and-advance ledger entries 4 and 5 after settling task-level plan-review findings

## Owner's words
"yes file that follow up."

## Possible approach
Exclude Parts affected, Kit text proof, and Research relied on from the protected plan.meaning digest in govkit/bin/lib/section-hash.mjs (or hash them in a separate plan.meta digest) so settling non-protected metadata alongside task findings can take corrected without an extra isolated plan review.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 903bbf9a-b599-4173-a11b-7296a1211999
- authority: yes file that follow up.
- base: b17b366d3
- summary: Exclude non-protected plan metadata (Parts affected, Kit text proof, Research relied on) from plan.meaning hash so task-only corrections do not trigger extra plan reviews
- for: planning
- seen-in: mechanical-gates-and-advance
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
