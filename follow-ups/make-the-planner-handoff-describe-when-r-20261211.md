# Make the planner handoff describe when review-first plans are committed

## Why it matters
A blanket no-commits-until-approval instruction contradicts the review-first route and forced an extra owner stop before review.

## What was seen
The planner handoff from govkit/bin/lib/hand.mjs said nothing could be committed on the change branch before the owner approved the plan. The plan-written check required an unapproved plan and ledger commit for fresh review; the planner paused and got explicit permission for those commits before proceeding.

## Owner's words
"And file a follow up for the incorrect handoff instruction"

## Possible approach
Make the handoff reflect the selected path; for review-first work distinguish unapproved plan and review commits from approval and implementation. Check the matching notices in inputs.mjs and action.mjs for the same blanket claim.

## Not checked
No fix or regression test attempted in this change.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-11
- session: 01a26528-3a15-74ed-8301-70ba6f0567e0
- authority: And file a follow up for the incorrect handoff instruction
- base: 2b0ea5143
- summary: Make the planner handoff describe when review-first plans are committed
- for: sessions
- seen-in: approval-comparison-defect
- project: none
- status: taken
- note: taken: review-first-plan-commits (the owner said: Yes use solmlow for planning , sol medium for review and terra medium for execution)
