# The command runs each handed task's proof and writes the command, exit code and last lines into the evidence.

## Why it matters
Evidence is then observed, not typed; reviewers and workers need not run the suite again.

## What was seen
Second trial (plan owner-facing-approvals), independent review 2026-12-05: an evidence entry records two checks its worker never ran, and the full suite ran five times. govkit/audit/second-trial-review.md findings 2 and 9.

## Owner's words
"Yes"

## Possible approach
govkit hand wait runs the Proof line's commands; the worker writes only what it did and what differs; the delivery-review packet says the proofs were run.

## Not checked
Proofs that are not a command.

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
- summary: The command runs each handed task's proof and writes the command, exit code and last lines into the evidence.
- for: new capability
- seen-in: owner-facing-approvals
- status: dropped
- note: dropped: Yes (answered another way: the first delivery review runs each proof and records it, plan observed-proofs-and-cheap-corrections)
