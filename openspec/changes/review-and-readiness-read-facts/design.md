# Design

## Context

Sequence item 7 of idea `action-framework`, sequence version 9 (`ideas/action-framework/idea.md` entry 9, `ideas` commit 1759559d9). Research: entry 15 (sites 19 and 20), entry 21 (candidate lists), entry 23 (status of the open items on main at c37ca2252, with the smallest fix for each), entry 25 (rank: change 7a). Items 3 and 4 removed owner-word matching from stops; this change removes the remaining word and copied-value checks in review and readiness.

Follow-ups taken: [2026-12-01-delivery-passed-without-reviewed-commit](../../../follow-ups/2026-12-01-delivery-passed-without-reviewed-commit.md) (decision 2), [2026-12-01-review-baseline-from-unassessed-entry](../../../follow-ups/2026-12-01-review-baseline-from-unassessed-entry.md) (decision 3), [2026-12-01-unplaced-word-matching-sites](../../../follow-ups/2026-12-01-unplaced-word-matching-sites.md) (decisions 4 and 5), [2026-12-01-review-pair-not-checked](../../../follow-ups/2026-12-01-review-pair-not-checked.md) (decision 6), [2026-12-01-proof-fix-needs-owner](../../../follow-ups/2026-12-01-proof-fix-needs-owner.md) (decision 7). The follow-up files are on the `ideas` branch.

Specification impact: none

No accepted requirement in `openspec/specs/` states these checks, the review baseline, the planning-only line or the review pair; the change touches the kit's command contracts, rule text and templates only. Every accepted behaviour contract is preserved, and every approval point stays.

## Goals / Non-Goals

Goals: no review or readiness decision rests on wording or on a value the agent may leave out; the delivery review and completion run without a redone step; an owner-named review model is used; fixing a broken proof item needs no owner question.

Non-Goals: records written by commands (item 8); fewer mechanical steps, including `change.complete` chaining (item 9); session hygiene (item 5); card size (item 11); removing any approval point, isolated review or record; a live model test.

## Decisions

### 1. One reader of the reviewed commit
A single function in the shared record library reads `reviewed commit: <sha>` from an entry's Coverage and rigor section. `complete.mjs`, `execute.mjs`, `git-changes.mjs`, `readiness.mjs` and `dispatch.mjs` call it; their copies go. Readiness, which today reads the whole body, reads the section like the others.

### 2. Delivery passed checks its reviewed commit
The route `review.delivery/delivery passed` refuses, retry-safe, a drafted review entry whose reviewed commit is missing or is not the delivery commit (the last `tasks done` commit), naming the line to write; nothing is committed. It is the counterpart of `reviewedPlanRefusal`. `record-header` already writes the line when the body is given; the refusal covers an entry written another way. Rejected: leaving the check to `change.complete`, which is where the redone step came from.

### 3. Baseline from a passed delivery review
`reviewBaseline` takes, for a correction, the reviewed commit of the latest `review.delivery` review entry whose route is `delivery passed`; if there is none, the first-delivery baseline (the plan commit) applies. The output names the entry used. The route is written by the route's command, so no wording is read. Cost: after a findings round the next review sees the whole delivery since the last passed review, not only the rework; a review is never narrowed. Rejected: any entry with a line for a review step, because the incident entry (kit-breaking-defect-fixes entry 71) has such lines marked "not assessed" and nothing in its fields tells it apart (plan review entry 5, line 4).

### 4. Check 4b reads a line, not wording
A task whose proof can only be observed after a later step carries `Proof after: <action>`; check 4b refuses a task with that line, as today it refuses the matched wording. A task without it has its proof at the task, so most tasks write nothing more (owner, at the approval: the line only when a proof waits). The `LATER` patterns and the negation strip go. Trade-off, accepted: a planner who omits the line is caught by the plan review, not the command; the patterns already missed cases by their own comment.

### 5. Planning only as a header property
The origin entry carries `planning-only: <the owner's words, or none>` as a header property written by `record-header --planning-only`; the plan-passed route reads it with the record reader. The `Planning only:` body line and the two older forms go from the template and the reader. Origin entries of archived changes are not rewritten; the reader keeps reading the body line for a change whose origin predates this change.

### 6. Review pair from the Execution direction
`Review pair: <provider/model> <level>` in the design's Execution direction is read by the same parser as `Executor pair:` and passed by `reviewer-dispatch` for both gate reviews, before the role default; the Isolation section records it as an owner-named pair. Without the line, today's role selection holds. Review.planning's plan-faithful check (j) names the line beside the executor's.

### 7. A replaced proof item is not a narrowed proof
A `correct plan` disposition may name a replaced proof item as `` `old` → `new` `` in its Owner direction or a `Replaced proof:` line; check 6b accepts a removed item named there with a replacement present in the task, and refuses as today an item removed with no named replacement unless the owner's words name the removal. The `new` item must not already be among that task's proof items at the reviewed plan commit, so a replacement cannot drop a proof. This removes one owner stop, on the owner's yes (Owner answers): check 6b no longer asks the owner about a named replacement, settling sequence item 7's open question; a removal with no named replacement still needs the owner.

## Execution direction

The owner approved, with the meaning, the recommended models (planning Opus 5.5 medium, review Fable 5.2 low, execution Sonnet 5.5 medium), no live model test, and that every instruction and card edit is shown before and after and may be rewritten by the reviewer: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed." (change ledger entry 1, authority; this design's Owner answers).

Realisation: a change-level layer `openspec/changes/review-and-readiness-read-facts/model-roles.yaml` sets the `plan-reviewer` role's default to `claude-bridge/claude-fable-5-2` low, because the governing kit on the default branch does not yet read the `Review pair:` line this change builds. The before-and-after drafts are `drafts/framework-edits.md`; the plan reviewer's remedy for any of them may be rewritten wording.

After the correction of change ledger entry 3, the owner, for the plan review: "teh edits to the framework look ok but please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner.  proceed." (change ledger entry 3, Owner direction). Realisation: the plan review runs on Fable 5.2 low (the layer above) and checks every edit of `drafts/framework-edits.md` against these three criteria, which that file states.

During the correction after disposition entry 6, the owner, for the change review: "And opus meidum can do chnage rvejw . Generally change review is done wit the same model as the planner" (this planner session, 2026-12-01, while change.write ran; recorded here as the change ledger holds no entry for it). Realisation: the same layer sets the `planner` role's default to `claude-bridge/claude-opus-5-5` medium; the kit maps the delivery review's key (`stage-1-change-review`) to the planner role, so the delivery review runs on Opus 5.5 medium. The plan correction's review is in context, in this planner session (Opus 5.5 medium), as `review.isolation` gives for a bounded correction.

Executor pair: claude-bridge/claude-sonnet-5-5 medium

Test runs follow the test-run budget of `docs/testing.md`: targeted checks only. No live model test: the agent-facing claims (tasks.md, "Agent-facing claims") are proved by the commands that read each line and by the plan review.

## Instruction and card surfaces

Every edit to `framework.md` text and to a template is drafted in the plan as an exact before-and-after pair, so the owner sees each one, and the reviewer of the plan may return rewritten wording as its remedy for any of them (owner, at the approval). Surfaces: `change.write` (`write-plan`'s Execution direction and readiness checks 4b and 6b), `review.planning` (check (j), the plan-passed route's planning-only reading), `review.delivery` (the delivery-passed route), `change.propose` (the origin entry's planning-only property), the `review-baseline`, `reviewer-dispatch` and `record-header` contracts; templates `change/tasks.md`, `change-ledger/origin.md`, `change-ledger/review-disposition.md`. Not changed: the `AGENTS.md` rule block, every owner stop, every other card.

## Files and state it may change

`.openspec-kit/bin/lib/records.mjs` (or the record library that holds the shared reader), `bin/lib/complete.mjs`, `bin/lib/execute.mjs`, `bin/lib/git-changes.mjs`, `bin/lib/readiness.mjs`, `bin/lib/dispatch.mjs`, `bin/lib/change-start.mjs`, `bin/reviewer-dispatch.mjs`, `bin/action.mjs`, `bin/record-header` code, the matching `bin/check-*.mjs` cases; `.openspec-kit/framework.md` and the files the kit renders from it (cards, `.openspec-kit/trace/`); the three templates above; `.openspec-kit/docs/card-weight.md` and `bin/lib/budget.mjs` only if the edits pass a card limit, with the reason noted; `docs/` where a command's options are described; a change-level `model-roles.yaml` in this change folder; this change folder.

## Documentation

`framework.md` contracts for `plan-readiness`, `review-baseline`, `reviewer-dispatch` and `record-header`, the routes plan passed and delivery passed, and `change.write`'s Execution direction paragraph, updated in place; rendered copies regenerated.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- Test runs within the test-run budget of `docs/testing.md`: targeted checks.
- No network use, no live model runs, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, after the owner's yes there.

## Risks / Trade-offs

- A planner omits `Proof after:` on a waiting proof: caught by the plan review, not the command (decision 4).
- The overlap with active change `kit-upgrade-and-release-bundle` is `framework.md` and the `.openspec-kit/bin/` folder; none of the code files above is in its changed set, so only `framework.md` is merged at integration, whichever lands second.
- Old plans: tasks without `Proof after:` keep passing; an archived change's origin keeps its body line (decision 5).

## Owner answers

approval: answered: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."
correction of decisions 3 and 7 after plan review entry 5 (disposition 6): answered: "Appprve"
no live model test in this change: answered: "ok proceed as recommended."
`Proof after:` only on a task whose proof waits (not on every task): answered: "ok proceed as recommended."
a replaced proof item named old → new passes check 6b; a removal with no replacement still needs the owner: answered: "ok proceed as recommended."
models: planning Opus 5.5 medium, review Fable 5.2 low, execution Sonnet 5.5 medium: answered: "ok proceed as recommended."
instruction and card surfaces shown as before and after, and the reviewer may rewrite them: answered: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."

## Self-check

Checked against the list in `what-solution`: (a) each decision rests on research entries 23 and 25 and the code read on main at c37ca2252; (b) the simpler path, one change for all of item 7, was rejected at the sequence; nothing of items 8, 9 or 11 is taken; (c) overlap with `kit-upgrade-and-release-bundle` stated; no proposed ideas open; (d) done items 2 and 5 of the intent: 5 by the checks that every stop holds and 6b still refuses an unreplaced removal, 2 by the measurement report of the next change; (e) proof is the no-model tests for each decision; (f) one change; (g) envelope local, publication only at completion; (h) written for the owner.
Uncertain: whether the edits push a card past its weight limit (allowed in Files, with the reason noted).
Differs from the approval: decision 5 keeps reading the old body line for changes created before this one, which the stop did not mention; decision 3 states the "assessed" test the stop left open. Correction after plan review entry 5 (disposition 6): decision 3 now uses only passed delivery reviews, and decision 7 says it removes the 6b owner stop for a named replacement and refuses a `new` item the task already had; both approved by the owner.
