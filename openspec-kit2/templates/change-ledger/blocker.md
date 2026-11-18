<!-- Drafted new by the execute workflow (S2, change draft-execute-workflow, 2026-11-09; held item H-T2 of history/adopted-drafts/execute.mapping.md). The entry the blocked route writes (schema §6: what stopped, at which step, what would unblock it; append-only), named `blocker` as the schema names it. Both ledger items declare the entry; this file is the change ledger's, and `templates/idea-ledger/blocker.md` is the idea ledger's. HANDOFF §c item 7's execute pair: the blocker names the task and the entries it concerns; review.dispose's disposition names the blocker in its `of`. Header as every entry (preamble record-header); the declared properties follow in the same block. Replace each instruction line with the content. -->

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
stop: <for change.complete after the archive, the stop's kind: archive divergence, validation after archive, archive warning, integration stop, or pre-integration check; otherwise none>

## What stopped
The exact unmet condition, at which task and step; for a safety stop, the failure and the evidence. For change.complete: the paths and exact differences with the full failing result, whether accepted requirements, behaviour, design, policies or workflow rules are affected and why, and after the archive every completed and incomplete effect with the repository, worktree, branch and tip.

## What was tried
Each correction tried and its result, under `recovery.bounded`; none when the cause admitted no correction.

## Best explanation

## What would unblock it
The options and a recommendation; when new authority is needed, one consolidated request, never fragmented into separate asks. For a conflict or failed proof involving the default branch, exactly three options naming the affected paths: keep the default branch's version; keep the change's version; return the work to execution. The first two only when accepted meaning is unaffected, and only on the owner's exact grant.

## Remaining work
The tasks still open from `plan.progress`, with the counts, and the independent tasks that continued before the stop.
