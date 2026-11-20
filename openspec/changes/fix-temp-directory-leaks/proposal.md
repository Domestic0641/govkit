# Proposal: stop test runs and integration from leaving temporary folders

## Why

A green run of both test lanes under a private `TMPDIR` leaves about 85
`osgk-*` folders behind per run (measured 2026-11-20 in the planner session).
Nothing in the Kit noticed, because no rule or check asks tests to prove that
they clean up. The causes:

- **Top-level `after()` runs before the tests.** On Node 22,
  `tests/openspec-preflight.test.mjs` registers a file-level `after()` that
  fired while its root set was still empty (instrumented: 0 roots seen). Each
  run leaks 71 `osgk-preflight-primary` (and `-wt`) folders plus
  `osgk-preflight`, `other-root`, `preflight-log`, `missing-root` and `alias`
  folders. The same pattern is in `tests/guidance-evaluation-harness.test.mjs`,
  `tests/openspec-archive-transaction.test.mjs`,
  `tests/openspec-feature-policy.test.mjs`,
  `tests/osgk-release-bundle.test.mjs`, `tests/support/native-fixture.mjs` and
  `tests/support/pi-extension-fixture.mjs`.
- **Recovery worktrees from failure-path tests.** The default-branch
  integration tests that make a merge fail on purpose leave the retained
  `osgk-integrate-*` recovery worktree (3 per run). That retention is correct
  product behaviour; the tests never remove it after asserting.
- **A product leak in `integrate.mjs`.** `.openspec-kit/lib/integrate.mjs`
  creates `osgk-integrate-*` and then runs `git worktree add`. If that command
  fails, the empty folder stays and is not reported.
- **Exit-only cleanup.** `tests/support/git-isolation.mjs` removes its folder
  only on process `exit`, so a killed test process leaks it. The per-run
  `TMPDIR` (item 4) covers this: the runner deletes the whole folder even when
  a child is killed, so the helper itself is not changed.

Not OSGK: `one-call`, `store`, `connect` and `checkout-*` folders come from
`~/Dev/paseo-remote-exec` tests, and `adr-help-*` from ADR `helpdoc.py:114`.
They are recorded here for the owner only.

## What changes

1. A shared helper, `tests/support/temp-dir.mjs`, creates temporary folders that
   are removed per test through `t.after`, with a file-exit sweep as a backstop.
   The five test files and two support fixtures above move to it.
2. Integration failure-path tests remove the recovery worktree
   (`git worktree remove --force`) and its parent folder after asserting on it.
3. `integrate.mjs` removes its empty temporary folder when `git worktree add`
   fails. Every other failure still retains and reports the recovery worktree.
4. `runTests` in `scripts/test-rules.mjs` gives each run its own `TMPDIR` and
   deletes it in `finally`. Run logs (`osgk-test-logs`) stay outside it.
5. A guard: the runner fails the lane and names every `osgk-*` entry left in the
   run's `TMPDIR`. A small test feeds the guard's decision function a
   deliberately leaked entry, and a one-off deliberate-leak run proves it end
   to end.
6. Release notes tell vendored consumers (ADR, adr-production, dagster-etl,
   paseo-remote-exec) to take the fix through their own `./osgk upgrade`.
7. Guidance: `.openspec-kit/standards/testing-and-evidence.md` and the project
   test guide (`docs/testing.md`) state that tests must clean up temporary
   resources, and that the cleanup must be proven, for example by a runner guard.
   The release notes are a draft for the owner, who confirms them before any use.

## Outcome

A test run, a successful integration, and an integration that fails before
creating its worktree leave no new `osgk-*` entries in the system temporary
folder. The one exception is the run-log folder `osgk-test-logs`, which the
runner keeps on purpose. A failed merge still retains its reported recovery
worktree.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: this change restores the accepted
`default-branch-integration` requirement "Integration preserves checkout and
verifies the actual merge tree" ("an owned temporary worktree"; a conflict
"retains and reports" exact recoverable state). Removing an unreported empty
folder after a failed `git worktree add` brings the code back to that
requirement; retained recovery state is unchanged. The test-runner and
guidance changes govern the Kit's own tests and agent guidance, not an accepted
behaviour contract. No delta files are created.

## Origin and roadmap relationship

- **Origin:** owner-reported temporary-folder growth, investigated in the
  planner session (Pi session `01a1f9a8-4e2e-72ff-b320-ac286d67ef96`). The
  owner confirmed the protected meaning with "approve" on 2026-11-20 and asked
  for the guidance addition (item 7) as a Kit defect.
- **Roadmap:** standalone defect fix. The nearest roadmap,
  `roadmaps/test-suite-standards`, governs test size and time; none of its
  items covers temporary-resource cleanup. This change does not touch its
  sequence. No roadmap writes.
- **Improvement packet scan:** `improvements/` (bugs, features) was searched
  for temporary-folder, cleanup and leak topics. No packet is related; none is
  used or changed.
- **Overlap:** the active branches `change/card-delivery-design`,
  `change/report-only-ci`, `change/slim-rules-and-static-text` and
  `change/trial-outcome-cards` change none of this change's paths (checked
  against each merge base, 2026-11-20).

## Out of scope

Fixes in paseo-remote-exec or ADR; any cron or scheduled cleanup; changing
retain-on-failure for a failed merge; edits in other repositories; publishing a
release; Windows actions.

## Impact

- Product: `.openspec-kit/lib/integrate.mjs` (distributed).
- Guidance: `.openspec-kit/standards/testing-and-evidence.md` (distributed),
  `docs/testing.md`.
- Test apparatus: `scripts/test-rules.mjs`, `tests/support/temp-dir.mjs`
  (new), the listed test files and fixtures, and `scripts/test-inventory.mjs`
  if a new test file needs a size.
- Publication policy: `balanced` (already recorded in `AGENTS.md`).
