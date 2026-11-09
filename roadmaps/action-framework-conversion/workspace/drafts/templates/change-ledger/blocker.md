<!-- Drafted new by the execute workflow (S2, change draft-execute-workflow, 2026-11-09; held item H-T2 of drafts/execute.mapping.md). The entry the blocked route writes (schema §6: what stopped, at which step, what would unblock it; append-only), named `blocker` as the schema names it. Which ledger declares it is A1a's held item H-K3 for A4b and is not decided here; the file sits under change-ledger/ because change.execute's blocked route writes it to the change's ledger. HANDOFF §c item 7's execute pair: the blocker names the task and the entries it concerns; review.dispose's disposition names the blocker in its `of`. Header as every entry (preamble record-header); the declared properties follow in the same block. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: blocker
record: change-ledger
change: <name>
action: <the action that stopped>
route: blocked
date: <yyyy-mm-dd>
session: <session id>
source: <what the action was working on when it stopped>
purpose: <what it set out to do, and why>
authority: <the owner's words the work rested on, or none needed>
base: <commit observed at entry>
summary: <what is blocked, in one line>
task: <the blocked task's number in the tasks entry, or none when the whole plan is blocked>
step: <the step that named the cause>
of: <the entries this blocker concerns: the task's evidence entry, the review entry whose correction was being carried out, or none>
safety: <yes when a privacy, permission, safety or containment failure stopped the work; otherwise no>

## What stopped
The exact unmet condition, at which task and step; for a safety stop, the failure and the evidence.

## What was tried
Each correction tried and its result, under `recovery.bounded`; none when the cause admitted no correction.

## Best explanation

## What would unblock it
The options and a recommendation; when new authority is needed, one consolidated request, never fragmented into separate asks.

## Remaining work
The tasks still open from `plan.progress`, with the counts, and the independent tasks that continued before the stop.
