# Allow govkit follow-up merge to merge a duplicate into a taken follow-up

## Why it matters
After intent approval marks taken-up follow-ups as taken, follow-up merge refuses to merge their approved duplicates into them (bad-target)

## What was seen
During execution-loop-fixes Phase 1 hygiene, govkit follow-up merge refused all 7 duplicate pairs because intent approved and planning had just moved their kept targets to taken

## Owner's words
"1 - as long as we don't lose the evidence from these that could be rleevent to planning"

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
- session: e8803a24-6f6b-4a7c-9e8e-d322ff9e781b
- authority: 1 - as long as we don't lose the evidence from these that could be rleevent to planning
- base: 6c2158e58
- summary: Allow govkit follow-up merge to merge a duplicate into a taken follow-up
- for: planning
- seen-in: direct work
- project: none
- raised-by: owner
- status: taken
- note: taken: slim-ceremony-and-triage (the owner said: Yes)
