# Print the exact allowed/scope/until/owner syntax required by test-times.mjs permissionOf() in the slow-file refusal message

## Why it matters
action.mjs slow-file error tells the agent to pass --why "<their words>", omitting the structured allowed/scope/until/owner tokens required by test-times.mjs:permissionOf(), which causes an already-settled deadlock when passing delivery-review

## What was seen
Settling finding 20.1 on verification-hardening-and-research-citations with --why "Owner allowed..." failed permissionOf() on delivery-review passed

## Owner's words
none yet

## Possible approach
Include the exact structured fields (allowed: <lo>-<hi> s · scope: <plan> · until: YYYY-MM-DD · owner: <words>) in the slow-file error message in govkit/bin/lib/action.mjs

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-19
- session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
- authority: none needed
- base: 1558a71ff
- summary: Print the exact allowed/scope/until/owner syntax required by test-times.mjs permissionOf() in the slow-file refusal message
- for: review
- seen-in: verification-hardening-and-research-citations
- project: none
- raised-by: agent
- status: open
- note: open: Approve
