# Proposal

## Why

Several kit checks still decide by matching wording, or read a value that is missing or taken from the wrong record, so work fails and is redone. The delivery-passed route can commit a review entry with no reviewed commit, which `change.complete` then refuses (change fast-state-commands). The next delivery review's baseline comes from a review that assessed nothing, so the reviewer saw three record files instead of the code (change kit-breaking-defect-fixes). Readiness check 4b guesses from the wording of a task's proof whether it waits for a later step, and tasks were reworded twice to pass it. Check 6b treats a corrected proof item as a narrowed proof and asks the owner. An owner-named review model is not used by the reviewer launch. Research for idea `action-framework` (research.md entries 15, 21, 23 and 25) found these sites. This is sequence item 7, review and readiness read facts, not words.

## What Changes

- The delivery-passed route refuses, retry-safe, a review entry whose reviewed commit is missing or is not the delivery commit, as the plan-passed route already does for the plan commit.
- The review baseline for a correction comes from the latest delivery review that passed, or the plan commit when none has; a review that stopped before reviewing is never used.
- Check 4b reads an optional per-task line that says a proof is available only after a later step, and refuses that; a task without the line has its proof at the task. The wording patterns go.
- "Planning only" is a header property of the origin entry, written by the command; the three wording patterns go.
- An Execution direction line `Review pair: <provider/model> <level>` is used by the isolated reviewer launch for both gate reviews, as `Executor pair:` is for the executor.
- Check 6b accepts a removed proof item that the disposition names as replaced (`old → new`); the owner is no longer asked for a named replacement, a replacement that was already a proof item of the task is refused, and a removal with no named replacement still needs the owner's words.
- One shared reader of the reviewed-commit line replaces five copies.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command contracts and rule text in `framework.md` and the templates change to match; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/` (the delivery-passed route, review-baseline, plan-readiness, the plan-passed route, reviewer-dispatch, record-header for the origin property, the shared reader) and its check cases.
- `.openspec-kit/framework.md` and the cards rendered from it; templates `change/tasks.md`, `change-ledger/origin.md`, `change-ledger/review-disposition.md`.
- No effect outside this repository before completion.
