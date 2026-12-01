# Design

## Context

Idea `unit-guard-scope` (intent v1; research report 3; sequencing decision entry 2). `findSessions` (`.openspec-kit/bin/session.mjs:107`) returns the lineage's sessions without marking which name found each. Unfiltered worker uses found by report 3: `unitFileMissing` (`lib/execute.mjs:327`, via `tasksDoneCheck` and execution-stop), `unitTakenCheck` (`action.mjs:290`), `executionBlock` (`lib/execute.mjs:237-242`), the `--done` unit-handed-apart check (`action.mjs:941-942`), and execution-stop's live set and closes (`lib/execution-stop.mjs:22-40`). Already safe: `session.mjs:748`, branch-cleanup, planner lookups; reviewer-dispatch does not call `findSessions`.

## Goals / Non-Goals

**Goals:**
- A parent idea's worker never refuses, lists in, or is closed by the execution of its change.
- A change's review baseline and plan commit are read from its own route commits only.
- A change's own worker with a missing unit file still refuses `tasks done` as today.

**Non-Goals:**
- Changing `findSessions` or the lineage lookup.
- Any wider session redesign; the change-measurement-report work itself.

## Decisions

1. **One filter, `ownWorkers(sessions, name)`, in `lib/execute.mjs`**, used by all five guards. Rejected: fixing only `unitFileMissing` (leaves execution-stop able to close idea workers and the run block listing them); tagging sessions in `findSessions` with the name that found them (touches `session.mjs`, which both active changes also edit, for no added safety today).
2. **Fail closed on an unreadable label.** A worker is skipped only when its stored label target is readable and is not `change <name>`; with no readable label it is kept, as today. Report 3 showed the label readable for the observed closed worker.
3. **Raise the change.execute card limit to 76,000 bytes** (owner's choice at the correction, disposition entry 8): the card was 74,993 bytes and the approved wording adds 15. Both rows of `docs/card-weight.md` that give the limit change, with one sentence saying why. Rejected: keeping the `tasks done` sentence unchanged, and trimming other approved card text.
4. **Reviewer dispatch recorded safe** (done item 4): it does not use `findSessions`.
5. **Route commits are the change's own** (owner's choice "B" at disposition entry 15): `routeCommits` keeps only commits whose `Osgk-Target` trailer is `change/<name>`. Every governed route commit carries it, so no history changes. This fixes `reviewBaseline` (review.delivery, reviewer dispatch, change.complete, `review-baseline`) and the three plan-commit lookups in `execute.mjs`. Rejected: a separate kit-fix change first (owner chose to fold it in); bounding by the merge base with main (depends on the remote-tracking ref and misses a branch that merged main later).

Specification impact: none

Files and state it may change: `.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/action.mjs`, `.openspec-kit/bin/lib/execution-stop.mjs`, `.openspec-kit/bin/lib/git-changes.mjs`, `.openspec-kit/bin/check-execute.mjs`, `.openspec-kit/bin/check-actions.mjs`, `.openspec-kit/bin/check-session.mjs`, their fixtures under `.openspec-kit/bin/`, `.openspec-kit/framework.md`, `.openspec-kit/docs/card-weight.md` (the change.execute limit rows and one note), `.openspec-kit/trace/table/actions.md` (the synchronized sentence), the files the kit regenerates from `framework.md` (rendered cards and the AGENTS.md rule block), and this change's folder.

Documentation result: `framework.md`'s `tasks done` and execution-stop text say "a worker session of this change".

## Execution direction

Owner, quoted in change ledger entry 15: "B" (answer to the options (a) separate fix first, (b) fold it into this change). Realisation: the fix is task 4.1 of this change; it is carried out here, in the planner session, like the other tasks.

## Effect envelope

Local delivery only: editing, building, testing (within the repository's test-run budget) and recording inside the paths above, in this repository on this host. No Windows host, no publication, no external, production, destructive, private-data or permission-changing effect.

## Risks / Trade-offs

- A worker with no readable label stays counted, so a rare idea worker without stored state can still refuse; accepted as fail-closed, revisit if seen.
- Both active changes may edit the same files; this change lands first, and they merge the default afterwards. Edits are small and in different places.

## Owner answers

approval: answered: "approve."
card budget correction (disposition entry 8), option (c), raise the limit: answered: "C"
route-commit fix folded in (disposition entry 15), option (b): answered: "B"
route-commit fix, the presented version (filter by Osgk-Target): answered: "Yes"

## Self-check

Checked against the list in `what-solution`: (a) justified by intent v1 and report 3; (b) baseline of fixing only the missing-unit check considered and rejected; (c) ideas and active changes compared, overlap with change-measurement-report and kit-upgrade-and-release-bundle stated and managed by landing first; follow-up 2026-11-30-unit-guard-counts-idea-workers taken in; (d) done 1 and 2 by fixtures, done 3 observed by the owner after landing, done 4 reached (unitTakenCheck fixed, reviewer dispatch recorded safe); (e) fixtures tied to the guards; (f) one change; (g) envelope local only; (h) plain language. Uncertain: exact fixture file split, settled at change.write. Differs from the approval: the filter's name and the check-file list are detail not spoken at the stop; no change of meaning. Correction (disposition entry 8): decision 3 and the two paths added as the owner chose option (c); the limit is 76,000, the next whole kilobyte, which I chose and state here. Correction (disposition entry 15): decision 5, one goal and `git-changes.mjs` added as the owner chose (b) and approved the presented version with "Yes"; the rejected merge-base bound was not spoken at the stop and is my reasoning.
