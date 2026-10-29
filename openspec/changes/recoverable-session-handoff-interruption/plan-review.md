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
