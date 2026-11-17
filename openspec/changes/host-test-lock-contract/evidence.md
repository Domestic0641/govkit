# Evidence

## Task 1.1: standard subsection
- Inserted "Share the host test lock" from design.md "Draft section text" verbatim, between the last bullet of "Declare a test-suite contract" and "Run the project's declared pre-integration check". No other change in the file (`git diff --stat`: one file, insertions only).

## Task 2.1: runTests hostLock option
- `scripts/test-rules.mjs`: `hostLock = true` default; `false` skips `acquireHostTestLock`; an object is passed as its options (spread over `{cwd}`); comment updated. `lock?.release()` already handles no lock. Proof: tests under tasks 2.3 and 3.1.

## Task 2.2: tierOptions, osgk-test, docs
- `scripts/test-rules.mjs` exports `tierOptions(integration)`: fast tier `FAST_TEST_FILES`/`fastLane`/`hostLock: false`; integration `INTEGRATION_TEST_FILES`/`lane`/`hostLock: true`. `osgk-test` spreads it with its existing `preload` and `failOnUnresolvedBase`. `node -e` check: `tierOptions(false).hostLock` false, `tierOptions(true).hostLock` true.
- `scripts/pre-integration-check.mjs` unchanged; it calls `runTests({files: tests, failOnUnresolvedBase: true})`, so it keeps the lock.
- `docs/testing.md` "One test run at a time per host": first paragraph replaced as in the Documentation Plan; bullets unchanged. Execution-owned rewrite: the replaced paragraph and the new standard subsection were re-read for meaning; no rule added, dropped or weakened relative to design.md.

## Task 2.3: fast-tier test (Automated Evidence 1 and 2)
- Added "the fast tier never waits on a held lock; heavy runs do" to `tests/host-test-lock.test.mjs` under `flockSkip`; existing five tests unchanged. It holds a temp lock, shows a `hostLock: {lockPath}` run blocks and prints the waiting line (positive control), shows a `hostLock: false` run resolves 0 with no waiting line while the lock is held, releases, shows the blocked run then resolves 0, and checks `tierOptions(false/true).hostLock`.
- Test-method correction within plan: `resolveBase` returns `TEST_LIMITS` (the current limits as the base) instead of an empty list, because an empty base fails the ratchet static check ("ratchet: tests/integration-check.test.mjs", exit 1). Still no `git` call; the proof is unchanged.
- Also cleared the 5 s guard timer, which otherwise kept the file open ~5 s.
- `node --test tests/host-test-lock.test.mjs`: 6 tests, 6 pass, file 2.7 s (new test about 1 s); medium file limit 60 s, no limit raised in `scripts/test-inventory.mjs`.

## Task 3.1: delivery checks (Automated Evidence 1-4)
- `openspec validate host-test-lock-contract --strict`: "Change 'host-test-lock-contract' is valid".
- `./osgk-test` (fast tier): exit 0; lane 2.8 s of 15 s.
- `node --test tests/host-test-lock.test.mjs`: 6 of 6 pass, 2.7 s (Automated Evidence 1 and 2; the five existing tests unchanged and passing).
- Callers of `runTests` (Automated Evidence 2): `osgk-test` passes `tierOptions(integration)`, so only the fast tier has `hostLock: false`; `scripts/pre-integration-check.mjs:95` calls `runTests({files: tests, failOnUnresolvedBase: true})` with no `hostLock`, so it keeps the lock.
- `git diff --name-only $(git merge-base HEAD main)` (Automated Evidence 4): the five planned files (`.openspec-kit/standards/testing-and-evidence.md`, `docs/testing.md`, `osgk-test`, `scripts/test-rules.mjs`, `tests/host-test-lock.test.mjs`) plus this change's directory only.
- `./osgk-test --integration`: exit 1. Limitation, not caused by this change: all 12 failures are `agent-action-runtime*.test.mjs` files that stop with `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`, because this worktree has no `node_modules`. Installing dependencies is an effect outside the plan's grant (the plan has no effect envelope), so it was not done. The declared pre-integration check (task 3.2) passed on the same tree.

## Task 3.2: pre-integration check on the staged delivery (Automated Evidence 3)
- Command: `./osgk integration-check run` on the staged delivery (tree before this entry: `0e6e5acb96f388d09ff986a55ed655a9822f2403`).
- Result record: `pre-integration check: pass`; tree `0e6e5acb96f388d09ff986a55ed655a9822f2403`; declaration `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`; command `["node","scripts/pre-integration-check.mjs"]`; exit 0; duration 168931 ms; mode full.
- Limitation: the lane ran 168.4 s against a 120 s budget (reported over budget, not failed; timeout 240 s), partly from other host load. An earlier run on the same tree minus evidence edits took 129.3 s. This change's new test takes about 1 s.

## Task 3.3: live agent-behaviour check
- **Waived** by the owner (2026-11-16) for the new standard subsection and the `docs/testing.md` section. Not run. This is "waived", not "passed".

## Change Review round 1 remediation (RF1, RF2) — new Change Execute
- **RF1:** `docs/testing.md` "One test run at a time per host": kept "one test group (one `runTests` call)"; replaced "bounded by its 240 s lane timeout" with the real limits: the 240 s lane timeout fails the run after it ends but does not stop it; each `node --test` process is stopped by its per-file timeout; the pre-integration check is also stopped by its 900 s check timeout. No code change. Execution-owned rewrite: re-read for meaning; no rule changed.
- **RF2:** `tests/host-test-lock.test.mjs`: the fixed 1 s sleep is replaced by polling captured stderr every 50 ms (upper limit 10 s) for the waiting line; the pending heavy call is released and awaited, and the guard timer cleared, in `finally`. Same proof obligation (Automated Evidence 1).
- `node --test tests/host-test-lock.test.mjs`: 6 of 6 pass, 1.8 s (new test about 75 ms). `./osgk-test`: exit 0. `openspec validate host-test-lock-contract --strict`: valid. `git diff --cached --check`: clean.
- Pre-integration check on the staged correction (`./osgk integration-check run`, tree before this entry `5a4626507c7e2752b33b742bc37e25325b3dd65f`): `pre-integration check: pass`; declaration `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`; command `["node","scripts/pre-integration-check.mjs"]`; exit 0; duration 131698 ms; mode full. Limitation: lane 131.4 s against the 120 s budget (over budget, not failed; timeout 240 s). An earlier identical run in this session also passed.
- RF3 was done by the planner (design.md D3); not touched here.
