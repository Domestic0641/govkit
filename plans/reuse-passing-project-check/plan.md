# Plan: reuse-passing-project-check

Items: reuse-passing-project-check
Risk: low: Reversible on its branch, preserves all check-authenticity and ownership guards, and every defect is pinned by focused tests.
Openness: low: Three bounded defect fixes with clear expected behavior under existing review R4 and sessions R12.
Reach: middle: Touches shared delivery-review, record-cmd, action, and verification-run modules used by every change.

## Parts affected
- `govkit/bin/lib/record-cmd.mjs`: include `## Proofs run` and `## Mechanical check` in delivery-review short re-check entries and recognize them in `isShort`, while keeping plan-review re-checks unchanged · used by: `govkit/bin/lib/action.mjs` and `govkit/bin/lib/record-cmd.mjs`
- `govkit/bin/lib/action.mjs`: populate delivery-review short re-check drafts with `fillDelivery(text, dc)` so the passing mechanical check is committed to the ledger · used by: `govkit start delivery-review`
- `govkit/bin/lib/deliver.mjs`: stabilize `reviewBase` on the simple path across ledger-only `plan written` commits (where `plan.md` blob is unchanged) and stop/invalidate a stale or `--fresh`-superseded owned background run before starting a new generation · used by: `govkit start delivery-review`, `govkit deliver-check`, and `govkit/bin/lib/complete.mjs`
- `govkit/bin/lib/verification-run.mjs`: add safe ownership-verified invalidation of a running generation when inputs are stale or `--fresh` is requested, leaving unowned or uncertain runs blocked · used by: `govkit/bin/lib/deliver.mjs`
- `tests/govkit/deliver.test.mjs`: update the delivery re-check test to assert preserved mechanical-check sections and add a regression test for ledger-only `plan written` commits reusing the passing project check · used by: project test suite
- `tests/govkit/complete-clones-and-checks.test.mjs`: add a regression test that completion/merge reuses the passing project check from an in-context delivery re-check entry without re-running the project check · used by: project test suite
- `tests/govkit/delivery-run.test.mjs`: add regression tests for superseding a stale owned running check on new inputs and on `--fresh`, and for keeping unowned/uncertain runs blocked · used by: project test suite
- Evidence read: research report 276 (`records:research.md`), item `reuse-passing-project-check` (`records:items/reuse-passing-project-check.md`), and the code seams in `record-cmd.mjs`, `action.mjs`, `deliver.mjs`, and `verification-run.mjs`.

## Actions that need a yes
- none: all edits stay on the change's branch and no action on the always-ask list is needed.

## Kit text proof
not applicable: this plan changes no kit text.

## Tasks

### 1. Preserve mechanical check in delivery-review recheck entries so completion reuses it
Realizes: reuse-passing-project-check
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/record-cmd.mjs`: update `recheckText` (or add a delivery-review mode) so a `delivery-review` short re-check keeps `## Proofs run` and `## Mechanical check` alongside the short re-check sections, and update `isShort` / ledger validation so both plan-review short re-checks and delivery-review short re-checks validate cleanly.
- 1.2 `govkit/bin/lib/action.mjs`: in `start` for `delivery-review`, apply `fillDelivery(text, dc)` to short re-check drafts as well as full drafts so the passing mechanical check is written into the committed ledger entry.
- 1.3 `tests/govkit/deliver.test.mjs`: update the delivery re-check test to assert that `## Proofs run` and `## Mechanical check` are preserved in the re-check draft/entry.
- 1.4 `tests/govkit/complete-clones-and-checks.test.mjs`: add a regression test proving that completing a change whose newest delivery-review entry is an in-context re-check reuses the passing project check at merge without re-running it.
Proof: `node --test --test-name-pattern="re-check|reuses.*project check" tests/govkit/deliver.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` passes (0 failed).
Where: a worker
Profile: cheap-executor: small bounded defect fix with one short proof command and no judgment or final wording

### 2. Keep simple-path project-check base stable across ledger-only planning commits
Realizes: reuse-passing-project-check
Write: `govkit/bin/lib/deliver.mjs`, `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/verification-inputs.mjs`, `govkit/bin/lib/git-store.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/deliver.mjs`: update `reviewBase(repo, t)` so that on the simple path, when multiple `plan written` commits exist on the change branch with the exact same `plans/<name>/plan.md` blob as the current reviewed plan, it resolves to the earliest such commit (where `plan.md` actually took its current content) rather than a later ledger-only `plan written` commit; when `plan.md` content changes, `reviewBase` moves to that new commit.
- 2.2 `tests/govkit/deliver.test.mjs`: add a regression test proving that a ledger-only `plan written` commit on the simple path reuses the passing project check instead of invalidating its input fingerprint, while a `plan.md` content change invalidates it.
Proof: `node --test --test-name-pattern="check is not run again|ledger-only" tests/govkit/deliver.test.mjs` passes (0 failed).
Where: a worker
Profile: cheap-executor: small bounded defect fix with one short proof command and no judgment or final wording

### 3. Stop and invalidate stale owned background checks on new inputs or `--fresh`
Realizes: reuse-passing-project-check
Write: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/verification-inputs.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/verification-run.mjs`: add a lock-protected `invalidate(repo, {name, inputs, fresh, host})` (or supersede path) that, when the current run is `running` and either `rec.inputs !== keyOf(inputs)` or `fresh` is true, verifies ownership/liveness via `host`, stops an owned live process tree with `host.stopTree(rec.child)`, marks the record `state: 'invalidated'` with `endedAt` only once `liveness(host, rec.child) === 'stopped'`, and leaves `starting`, `uncertain`, or unproved/unowned runs blocked as `uncertain` without replacing them.
- 3.2 `govkit/bin/lib/deliver.mjs`: in `initiateCheck`, when an active run is `running` and either its inputs differ from the current `inputs` or `fresh` is true, invoke the invalidation path; if stop is proved and the old run is marked `invalidated`, clear its wakeup timer and proceed to claim and start the new generation; if stop is not proved, return the blocked pending response.
- 3.3 `tests/govkit/delivery-run.test.mjs`: add regression tests covering (a) new inputs stopping and invalidating a stale owned running check and starting a new generation, (b) `--fresh` stopping and invalidating an owned running check and starting a new generation, and (c) an unowned or uncertain running check staying blocked and never replaced.
Proof: `node --test --test-name-pattern="stale|fresh|invalidated|uncertain" tests/govkit/delivery-run.test.mjs` passes (0 failed).
Where: a worker
Profile: cheap-executor: small bounded defect fix with one short proof command and no judgment or final wording
