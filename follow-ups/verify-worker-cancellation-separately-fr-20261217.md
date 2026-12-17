# Verify worker cancellation separately from dispatch policy

## Why it matters
Stopping the loop host does not prove the worker stopped. An accepted interrupt is not a terminal observation.

## What was seen
slim-ceremony-and-triage: loop stopped; interrupted worker hand still marked running. govkit/bin/lib/action.mjs, hand.mjs and launch.mjs.

## Owner's words
"Yes and ensure you have captured all of these recommendations linked them to the appropsote items so they get incorporated into the planning"

## Possible approach
Plan the minimum cancellation safety work separately from allocation within the post-ceremony safety step. Fence future starts; interrupt identifiable active hands, confirm an identity-bound terminal result or report unresolved with the reference. Preserve recovery state on missing/late references, unsupported hosts, failures, retries, withdrawal and cleanup. Do not assume host support, change host software, or infer stopped from loop exit. No automatic new project.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 01a2818d-59d2-72f8-b46b-be96bb639eca
- authority: Yes and ensure you have captured all of these recommendations linked them to the appropsote items so they get incorporated into the planning
- base: 667875bca
- summary: Verify worker cancellation separately from dispatch policy
- for: sessions
- seen-in: execution-cost-guard
- project: none
- raised-by: owner
- status: taken
- note: taken: execution-cost-guard (the owner said: Approve)
