# Plan Review: recoverable-session-handoff-interruption

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint
  `d6495138`).
- **Branch / base:** `change/recoverable-session-handoff-interruption`, base
  `de6aff3f` (`main`).
- **Complete-plan readiness:** passed. `isPlanningComplete: true`; strict
  validation is valid; the task ledger is complete.

### Preflight practice archive

- **First run** (`d6495138`, target `main`): `specs-invalid`. The merged
  `openspec/specs/governed-work/spec.md` requirement *The Paseo implementation
  exposes only start, close-source and mark-planner* exceeded 500 characters.
- **Bounded correction (Stage 2, presiding authority):**
  - shortened that MODIFIED requirement's body to 487 characters;
  - dropped the clause "which reads only the provider inventory" from
    `profile`, which is already read-only by its own definition;
  - kept the reconcile-without-kind refusal as its scenario.

  No change in meaning. A bounded correction.
- **Re-run** (`eacc6e16`): `passed`, no paths.

### Classification

- **Coverage:** `new` (first complete plan).
- **Rigor:** Focused. The change touches agent-facing runtime messages,
  recovery classes and helper behaviour that controls session launches. It has
  no security or permission expansion, and `reconcile` is read-only.
- **Stage 1 route:** isolated read-only. This is an automatic `new` Focused
  round. The model role is `plan-reviewer`, default tier, from the configured
  role.

### Isolated Stage 1 dispatch

- **Command:** `session-handoff.mjs start --kind plan --coverage new --round 1`,
  run with a 700 s Bash limit from checkpoint `99e703ca`.
- **Session:** `paseo-session: contained (pi-reviewer)`, ID
  `283db0af-c0ee-4366-8816-635ce896a01d`, title `Review #1 [2cffd490]`.
  - Requested: `claude-bridge/claude-opus-5-5` / `medium`.
  - Selection: model role `plan-reviewer`, default tier.
- **Result:** `refused`, `review-post-check-failed`.
  - Differences: `sharedConfig`; the shared `.git/config` was rewritten at
    00:52:30 UTC, during the review.
  - Cleanup: `true` (stopped and archived).
  - Post-check limitation: cannot detect pushes, writes outside the reviewed
    worktree, or changes to other branches, worktrees or the stash.
- **Consequence:** under review-and-response, a post-check failure admits no
  partial result. The external-reviewer handoff is the fallback. The run has
  used its one isolated Stage 1 for this baseline.
- **Related observation (not attributed):**
  - The shared repository config sets `user.name = Fixture` and
    `user.email = fixture@example.test`.
  - Commits since at least `de6aff3f` (made in the source session before this
    one started) carry that identity.
  - This looks like a test fixture writing to the real repository config.
  - It is reported to the owner and is outside this change's scope.
- **Status:** stopped for an owner decision.

### Owner decision: second isolated Stage 1 (round 1)

- **Owner decision:** "A". Explain or fix the git config, then run one
  more isolated reviewer for round 1.
- **Explanation:**
  - `tests/openspec-preflight.test.mjs` (lines ~463 and ~551) sets
    `user.email fixture@example.test` in its fixtures. A test run that
    resolved to the real repository wrote it to the shared `.git/config`.
  - That config is unchanged since 00:52:30 UTC, and no test process is
    running.
  - The config was left unchanged; repairing it is the owner's call.
- **Dispatch:** the second reviewer is dispatched with
  `--owner-decision plan-review.md#owner-decision-second-isolated-stage-1-round-1`.

### Second isolated Stage 1 result

- **Session:** `f649b31d-6729-4613-bf8f-efa89325c60a`, `paseo-session:
  contained (pi-reviewer)`.
  - Requested = observed: `claude-bridge/claude-opus-5-5` / `medium`.
  - Reviewed checkpoint: `4f086d75`.
- **Result:** `completed` / `review-collected`.
  - Post-check `completed`; cleanup `true`.
  - Validation: no problems (12,387 bytes).
  - Limitation: cannot detect pushes, writes outside the reviewed worktree,
    or changes to other branches, worktrees or the stash.
- **Reviewer limitations:**
  - it ran no tests or validation;
  - it did not read `profiles.mjs`, `paseo.mjs` `startLifecycle`,
    `admission.mjs` or `snapshot.mjs`;
  - it located the insertion points by grep only.

### Stage 2 assessment

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 marker not unique per dispatch | Accepted | The D1 hash adds coverage, owner decision and owner request. The reconciliation row is restated truthfully. The spec scenarios are updated. |
| F2 command quote breaches the accepted privacy requirement (`agent-action-runtime` *Failure metadata stays private…*) | Accepted | The fix never echoes the command. Only the recognised `session-handoff.mjs start --kind` form is named, as fixed text. The spec, proposal, D3, E7 and task 3.1 are updated. **This narrows the owner-stated "fix text names the command" and is disclosed to the owner.** |
| F3 L1 stub cannot reach the timeout | Accepted | The readiness `wait` returns at once, and only the long wait sleeps. The stub serves `provider ls`/`models`. `PASEO_CLI` is unset, and the admission preconditions are added. A SETUP-OK preflight is added (task 5.2). |
| F4 `reconcile-review-only` unreachable | Accepted | D2 gains the refusal placement (CLI before `packet-file-required`; `sessionHandoff` before the manual fallback). Tasks 2.2 and 2.3 are updated. |
| F5 false `not-launched` after HEAD moves | Accepted | Guard: with no marker match but a non-archived `pi-reviewer` present, the result is `ambiguous` (`unmatched-reviewer-present`). Added to D2, the spec, E2 and task 2.1. |
| F6a MODIFIED title inaccurate | Accepted with limit | The title is kept so the delta applies to the accepted requirement by name. The body is accurate. A rename would add churn with no behaviour value. |
| F6b E9 fixture | Accepted | A new `sleep 5` / `timeout: 1` fixture is named. |
| F6c ~652 site | Accepted | The command is classified only at ~668; ~652 gets only the cause rename. |
| F6d archived recovery text | Accepted | The text now says the result may have been collected but was lost. |

All are bounded corrections. None replaces the result or its framing. They were
applied under presiding Stage 2 authority.

## Round 2 (bounded, context-integrated)

- **Coverage:** `bounded`; rigor Focused. Stage 1 ran in this session; there
  was no helper call.
- **Checks made:**
  - every correction appears consistently in the proposal, design, specs and
    tasks;
  - no quote/120-character text remains;
  - strict validation is `valid`;
  - the practice archive was re-run (below).
- **New findings:** none.
- **Practice archive** (`ac1b21e4`, target `main`): `passed`, no paths.
- **Stability:** stable, except the F2 narrowing of owner-stated meaning, which is waiting for owner confirmation before Change Execute.

## Owner scope reduction (2026-10-29)

- **Owner feedback:** "This seems extremely complex compared to the small
  problem we were trying to solve".
- **Proposed reduction:** document the 660 s limit, and add a separate timeout
  code in the existing `owner-action` class.
- **Dropped:** reconcile, the fixed marker, the new class, the command echo
  and the live check.
- **Owner approval:** "Agree".
- **Applied as a Change Update** in this session:
  - the proposal, design, tasks and the two remaining deltas were rewritten;
  - the `governed-work` delta was removed.
- **Superseded:** the Stage 2 findings above. The F2 question is moot,
  because nothing is echoed.

## Round 3 (bounded, context-integrated)

- **Coverage:** `bounded`; rigor Verification. There was no helper call.
- **Checks made:**
  - the reduced plan matches the approved scope;
  - the artifacts agree with each other;
  - the accepted requirement *Binding failures name their cause…* is
    unchanged-compatible, because the class set is unchanged;
  - *Failure metadata stays private…* is respected (no echo).
- **Practice archive and validation:** recorded below.
- **Strict validation:** valid.
- **Practice archive** (`8b7bbe0d`, target `main`): `passed`, no paths.
- **Stability:** stable. Ready for Change Execute.
