# A re-review resumes the first reviewer's session instead of starting a fresh one.

## Why it matters
The reviewer already holds the code and owns the correction it prescribed; a fresh reviewer re-reads everything and disputes the last one's wording.

## What was seen
Second trial (plan owner-facing-approvals), independent review 2026-12-05: the fourth plan review refused a sentence the first delivery reviewer had prescribed. govkit/audit/second-trial-review.md finding 7.

## Owner's words
"Yes"

## Possible approach
hand --unit plan-review on re-entry continues the earlier reviewer's session with the findings and the diff.

## Not checked
Whether a resumed reviewer is still independent enough; what Paseo allows.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Yes
- base: 94a189017
- summary: A re-review resumes the first reviewer's session instead of starting a fresh one.
- for: work-contexts
- seen-in: owner-facing-approvals
- status: dropped
- note: dropped: Yes (answered another way: who re-checks is set by the re-check rule, commit 892231f65)
