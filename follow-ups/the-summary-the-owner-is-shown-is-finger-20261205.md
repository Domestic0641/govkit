# The summary the owner is shown is fingerprinted before the ask, and the record says when the check ran.

## Why it matters
The guard that makes 'approved is what was shown' true compares the drafts and the Meaning, not the summary the owner now approves; a check run after the answer passes it.

## What was seen
Second trial (plan owner-facing-approvals), independent review 2026-12-05: action.mjs fingerprints leave out the approval entry; check and approval ran in one command after the answer six times. govkit/audit/second-trial-review.md finding 1.

## Owner's words
"Yes"

## Possible approach
The check fingerprints and prints the Shown-to-the-owner section; the route compares it; only the owner's words are written afterwards; the entry carries the check's time.

## Not checked
How to tie the check to the ask without reading one harness's session log.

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
- summary: The summary the owner is shown is fingerprinted before the ask, and the record says when the check ran.
- for: owner-approvals
- seen-in: owner-facing-approvals
- status: taken
- note: taken: shown-summary-checked (the owner said: Yes)
