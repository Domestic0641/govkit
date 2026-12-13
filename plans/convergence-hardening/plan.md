# Plan: convergence-hardening

Items: delivery-evidence-convergence
Risk: low: Five targeted defect fixes in evidence gating, draft preservation, packet holds, reuse display, and verification-run cleanup without weakening any verification gate; cleanly revertible and verified by focused tests.
Openness: low: Each defect has one direct fix traced to a specific function seam in research report 224 and Phase 2 research.
Reach: middle: Touches action.mjs, deliver.mjs, hand.mjs, complete.mjs, verification-run.mjs, and five test files.

## Parts affected
- `govkit/bin/lib/action.mjs`: allow unchanged task evidence in `passEvidenceGate` after plan-only revisions, preserve answered evidence entries in `startRun`, and render the background-check reuse line on delivery-review start · used by: `govkit start`, `govkit route`, `govkit hand`
- `govkit/bin/lib/deliver.mjs`: return the background-check reuse notice line alongside `dc` from `initiateCheck` · used by: `govkit start delivery-review`, `govkit deliver-check`
- `govkit/bin/lib/hand.mjs`: guard `appendEntries` against overwriting drafts with answered entries and pass `holdsOfDraft` to `newEntry` for hand packets · used by: `govkit hand`, `govkit loop`
- `govkit/bin/lib/verification-run.mjs`: export `forget` to delete a change's verification storage under its ownership lock · used by: `govkit/bin/lib/complete.mjs`
- `govkit/bin/lib/complete.mjs`: call `forget` in `removeChange` to clean up verification storage when a change ends · used by: completion and withdrawal routes
- `tests/govkit/delivery-gates.test.mjs`: add regression test for unchanged task evidence after a plan-only `corrected` commit · used by: project test suite
- `tests/govkit/loop-hand.test.mjs`: add regression test for preserving filed task evidence across `start execute` and subsequent appends · used by: project test suite
- `tests/govkit/hand-packets.test.mjs`: add heading-alignment assertion for handed delivery-review packets · used by: project test suite
- `tests/govkit/delivery-run.test.mjs`: extend reuse-start and `removeChange` tests for the reuse line and verification-run cleanup · used by: project test suite
- `tests/govkit/complete-merge.test.mjs`: update `removed:` assertion for verification-run cleanup · used by: project test suite
- Evidence read: research report 224 (traced the five defects and open follow-ups at `a75aba7c2`) and the Phase 2 research report in `.govkit/drafts/plan-convergence-hardening/research.report.md` (verified exact function bodies, edge cases, and target test files).

## Actions that need a yes
- none: all edits stay inside the change branch and its tests, with no pushes, installs, external writes, or production changes.

## Kit text proof

not applicable: no kit text changes


## Tasks

### 1. Accept unchanged task evidence after a task-only plan revision
Realizes: delivery-evidence-convergence
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/git-store.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/action.mjs`: import `codeId` from `./git-store.mjs` and in `passEvidenceGate` compute `deliveredTasks(repo, t.name)` once before the task loop; when `rb` is not an ancestor of the entry's `base`, accept the entry only if `base` is an ancestor of `HEAD`, `codeId(repo, t.name, base) === codeId(repo, t.name, 'HEAD')`, and `done.has(task.n)`, keeping all four existing refusals (`evidence-missing`, `evidence-incomplete`, `evidence-unverified`, `evidence-authority`) and stale-base refusals for forged, unrelated, changed-code, or changed-task evidence intact.
- 1.2 `tests/govkit/delivery-gates.test.mjs`: add a regression test where a plan-only `corrected` commit sits between an unchanged task's evidence and delivery review `passed`, verifying that the unchanged task's evidence passes while stale/forged-base and changed-code/changed-task evidence remain refused.
Proof: `node --test tests/govkit/delivery-gates.test.mjs` exits 0 with the revised-plan unchanged-evidence test and existing evidence-gate refusals passing.
Where: a worker
Profile: cheap-executor: small mechanical edit in `passEvidenceGate` with a direct command-run test proof.

### 2. Preserve filed task evidence across execution cycles and loop stops
Realizes: delivery-evidence-convergence
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop-hand.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/records.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/action.mjs`: in `startRun`'s draft generation loop, when regenerating the `plan-ledger` `evidence` draft and an existing draft parses as a ledger with answered entries (non-empty `summary`), preserve those answered entries before the fresh skeleton entry (dropping any trailing unanswered skeleton) instead of overwriting them, leaving non-evidence drafts and non-ledger files on existing behaviour.
- 2.2 `govkit/bin/lib/hand.mjs`: in `appendEntries`, treat an existing draft as `untouched` only when `cur === null` or its sha1 matches `started.drafts?.[draftFile].sha1` and every parsed entry in `cur` has an empty `summary`, so a draft holding previously filed entries is concatenated rather than replaced.
- 2.3 `tests/govkit/loop-hand.test.mjs`: add a regression test verifying that task evidence filed via `fileLoopEvidence` survives a subsequent `start execute` (and `--fresh` restart) and a later `fileLoopEvidence`/`appendEntries` call without losing or duplicating earlier entries.
Proof: `node --test tests/govkit/loop-hand.test.mjs` exits 0 with the evidence-preservation regression test passing.
Where: a worker
Profile: cheap-executor: two coordinated small edits in `startRun` and `appendEntries` with a direct command-run test proof.

### 3. Pass draft holds when generating handed review packets
Realizes: delivery-evidence-convergence
Write: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/records.mjs`, `govkit/records/plan-ledger.md`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: import `holdsOfDraft` from `./action.mjs` and pass `{holds: holdsOfDraft(repo, t, DRAFT[unit])}` to `newEntry` when building the hand packet skeleton for both single-entry and `tasks` units.
- 3.2 `tests/govkit/hand-packets.test.mjs`: extend the packet test to assert that the handed delivery-review packet's skeleton headings match the due headings of the plan's delivery-review draft and contain no headings refused by `record submit` for that plan's path and scope.
Proof: `node --test tests/govkit/hand-packets.test.mjs` exits 0 with the packet-heading alignment assertion passing.
Where: a worker
Profile: cheap-executor: one-line `holds` option and import in `hand.mjs` with a direct command-run test proof.

### 4. Show background-check reuse notice on delivery-review start
Realizes: delivery-evidence-convergence
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/verification-run.mjs`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/deliver.mjs`: in `initiateCheck`'s `held.state === 'passed'` reuse return, return the reuse notice line (`reuse`) alongside `dc` without mutating `dc.text`.
- 4.2 `govkit/bin/lib/action.mjs`: in the delivery-review start block where `initiateCheck`'s result is rendered into `## Mechanical check`, include the returned `reuse` line when present.
- 4.3 `tests/govkit/delivery-run.test.mjs`: extend the background-check reuse test to assert that the delivery-review start output prints the `Reused:` line while keeping the stored `deliverCheck` record unchanged.
Proof: `node --test tests/govkit/delivery-run.test.mjs` exits 0 with the reuse-line assertion passing.
Where: a worker
Profile: cheap-executor: small mechanical edit returning and rendering the reuse line with a direct command-run test proof.

### 5. Delete verification run storage during change cleanup
Realizes: delivery-evidence-convergence
Write: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/complete-merge.test.mjs`
Read: `govkit/bin/lib/integrate.mjs`
Mechanical: eligible
Actions: none
- 5.1 `govkit/bin/lib/verification-run.mjs`: export `forget(repo, {name})` running under `under(repo, name, ...)` that returns `{removed: false, why}` while a blocking state (`starting`, `running`, or `uncertain`) holds, and otherwise removes `dirOf(repo, name)` recursively and returns `{removed: true}`.
- 5.2 `govkit/bin/lib/complete.mjs`: import `forget` from `./verification-run.mjs` and call it in `removeChange` after `cleanup(...)` against the primary checkout, recording the removal in `removed` or any refusal reason in `kept`.
- 5.3 `tests/govkit/delivery-run.test.mjs`: extend the `removeChange` test to assert that the change's verification run record (`readRun(...) === null`) and storage directory are removed after `removeChange`.
- 5.4 `tests/govkit/complete-merge.test.mjs`: update the `removed:` output assertion to include the verification-run cleanup item.
Proof: `node --test tests/govkit/delivery-run.test.mjs tests/govkit/complete-merge.test.mjs` exits 0 with both cleanup assertions passing.
Where: a worker
Profile: cheap-executor: small mechanical cleanup helper and call in `removeChange` with direct command-run test proofs.
