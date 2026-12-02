## Context

Idea `dispatch-large-diff`, intent v1: a delivery review must dispatch whatever the size of the delivery's diff. Evidence is in the idea's research report 1 (supplied); the fix shape is settled in research plan 2. `dispatch.mjs` line 23 defines a local `git` helper (`spawnSync`, no `maxBuffer`, returns null on failure). Lines 193–194 turn that null into the refusal, and line 186 reads idea files through another `spawnSync` with no limit. The shared `git` in `git-store.mjs` uses `execFileSync` with `maxBuffer: 1 << 28` and throws a `GitError`.

## Goals / Non-Goals

**Goals:** done items 1–3 of the intent: a diff over 1 MiB dispatches with the full diff written; a check covers output over 1 MiB; the delivery review of `decision-point-tests` dispatches after this merges.

**Non-Goals:** filtering or summarising bulky evidence for the reviewer (intent question 2, deferred); auditing the kit's other `spawnSync` calls (question 3, deferred).

## Decisions

1. **Raise the limit in place.** Add `maxBuffer: 1 << 28` to the local helper's `spawnSync` options and to the `cat-file blob` call. Rejected: switching to the shared helper, because it throws where the local helper returns null, which would change the error handling of all 9 callers for no gain to this outcome.
2. **Same limit as the shared helper (256 MiB).** It is one value used across the kit. An output above it still fails as before, with the same refusal.
3. **One focused check.** The test builds a temporary repository whose diff exceeds 1 MiB, runs the dispatch module's diff step, and asserts that the written diff equals `git diff` byte for byte. It goes in the kit check that covers the dispatch module, which change.write names.

Specification impact: none

Rationale: no accepted requirement of governance-framework or of any other spec states a size limit, so raising the limit only restores behaviour the specs already require.

## Files and state it may change

- `.openspec-kit/bin/lib/dispatch.mjs`
- the kit check that covers the dispatch module (a `.openspec-kit/bin/check-*.mjs` file), and its fixtures in a temporary directory only
- `openspec/changes/dispatch-large-diff/` (plan, ledger, evidence)

## Effect envelope

Local delivery only: editing, building, testing and recording inside the paths above, in this change's worktree on this Linux host. No Windows host, no publication, no external service, no destructive or permission-changing effect. Merging to the default branch happens through change.complete under its own approval.

## Risks / Trade-offs

- Overlap with change `kit-upgrade-and-release-bundle`: its design may change `.openspec-kit/bin/`, but its branch does not touch `dispatch.mjs`. The two stay separate; this edit is two lines and merges cleanly in either order.
- A reviewer handed a 2 MB diff may struggle; deferred under intent question 2.

## Follow-ups

`2026-12-02-dispatch-large-diff` (proposed idea, still a draft in the `decision-point-tests` worktree) is taken by this change; it is marked done when that draft is committed.

## Execution direction

none

## Owner answers

approval: answered: "Approve"
overlap with kit-upgrade-and-release-bundle kept separate: answered: "Approve"

## Self-check

clean: checked items (a)–(h) of "A sound solution": justified by intent v1 and research plan 2; the simpler baseline (the shared helper) was considered and rejected with its reason; overlap with the active changes and proposed ideas stated; must-have done items 1–3 reached; one change; envelope local only; written as presented and approved.
