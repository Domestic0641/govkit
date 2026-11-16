# Evidence

## 1.1 Lock module
Ad hoc check: `acquireHostTestLock` with a temp path returned `held`; a second call printed the holder line, waited 2 s after release, printed `waited 2 s`, returned `held`; Node exited. Formal proof is task 3.1.

## 2.1 Runner
`runTests` acquires after static check/size refusal, inside one try with release in finally; `node --test tests/test-rules.test.mjs`: 28 pass. Behavioural proof is task 5.2.

## 3.1 Lock tests
`node --test tests/host-test-lock.test.mjs`: 4 pass (busy wait + waited line, marker skip, missing flock, release on SIGKILL after `held`). Environment cleaned of the marker; every case asserts `status`.

## 3.2 Inventory
Added tests/host-test-lock.test.mjs to INTEGRATION_TEST_FILES and TEST_SIZES (medium); no limits entry.

## 4.1 Documentation
Added "One test run at a time per host" to docs/testing.md after "How the entry points run". Same-context rewrite: text written once from the design bullets, checked against it; no meaning change.

## 5.1 Verification
- `./osgk-test`: exit 0 (lane 2.5 s of 15 s).
- First `./osgk-test --integration` failed 12 files with `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`: the worktree had no `node_modules`. Cause: unprepared worktree, not the change. Ran the README's documented source-worktree setup (`npm install --ignore-scripts --package-lock=false --no-audit --no-fund`; gitignored, pinned devDependency, no tracked change). This was the only install.
- Rerun `./osgk-test --integration`: exit 0 (load average 2.36 at start; lane 110.0 s, recorded in evidence/lane-remeasure.md).
- `openspec validate host-test-lock --strict`: valid.

## 5.2 Two-run demo
Recorded in evidence/two-run-demo.md: holder line, `waited 2 s`, lane 2.1 s for the second run.

## 5.3 Lane re-measure
Recorded in evidence/lane-remeasure.md: lane 120.2 s at load 0.92 (1-min); not below ~100 s, so a roadmap follow-up is recorded. No budget changed.

## Round 1 corrections (RF1–RF4)
- **RF1:** the busy-wait, parent-death and new could-not-be-taken cases skip visibly (`flock is not available on this host`) when `flock --version` fails; marker and missing-`flock` cases stay unconditional.
- **RF2:** `docs/testing.md` states that `--ref` runs (such as the pre-integration check) show the temporary worktree path and `HEAD` in the holder line. Note contents unchanged.
- **RF3:** the "never overlap" claim is limited to checkouts that include this runner; other projects and older checkouts are stated as not coordinated.
- **RF4:** new case `a lock that cannot be taken warns and runs uncoordinated` (lock path under a missing directory; asserts `uncoordinated`, the warning line and no marker). §5.1 now points at `evidence/lane-remeasure.md`.
- `node --test tests/host-test-lock.test.mjs`: 5 pass, 0 skipped.
- `./osgk-test`: exit 0 (lane 2.1 s of 15 s). `./osgk-test --integration`: exit 0 (load 0.37 at start; lane 113.4 s of 120 s). `openspec validate host-test-lock --strict`: valid.
- Same-context rewrite: the two `docs/testing.md` edits are single sentences drawn from RF2/RF3; no meaning change beyond the findings.

## Pre-integration check
`./osgk integration-check run` on the staged delivery (tree 416be89e73f6187517767620156ce83f1cd64951, before this record):
```
pre-integration check: pass
tree: 416be89e73f6187517767620156ce83f1cd64951
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
pre-integration check: mode=full base=b6a4ecc3a919cdb326c070a75d21355d028cce46 (docs/testing.md is outside the untested paths)
```
Lane in that run: 114.7 s of 120 s.

## Pre-integration check (round 1 corrections)
`./osgk integration-check run` on the staged correction (tree 0b51104b99f7275c8113a16443d616445dc485bf, before this record):
```
pre-integration check: pass
tree: 0b51104b99f7275c8113a16443d616445dc485bf
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
```
Lane in the first of two runs: 118.1 s of 120 s (the run was repeated only to capture the result lines).

## Human acceptance
Owner, 2026-11-16, in planner session `01a1e572`: "ok accept the current lock. and save these as future improvement ideas in the roadmap." Accepted delivery checkpoint A = `d104e3d53` (Change Review round 2, no findings). Ideas raised before acceptance (agent-decided recovery of a stuck holder, start-and-check background runs, pid and log path in the note) are routed to Roadmap Develop, not this change.

## Completion
- Target T = `b6a4ecc3a` (origin/main, unchanged since the planning base).
- Origin item Status edit prepared from T: roadmap `test-suite-standards` Item 3e, whole Status list item replaced by `- **Status:** Done; [host-test-lock](../../openspec/changes/archive/2026-11-16-host-test-lock/).`; file at T and on this branch were identical before the edit.
- Incoming links to the active change path: none. Outbound links in the change: none.
- Practice archive (`--run-integration-check --roadmap-file roadmaps/test-suite-standards/roadmap.md`, T `b6a4ecc3a`): passed. integrationCheck: pass, tree `e8056e2f6bf3fd3d17f90b779a729b89be334ab2`, declaration from T (digest `8064a6c3…`), exit 0, 118.3 s. Saved rehearsal JSON: `~/.cache/osgk/host-test-lock-rehearsal.json`.
- Real archive: `openspec-native archive host-test-lock --json --yes` succeeded as `2026-11-16-host-test-lock`; 1 requirement added to `repository-test-limits` ("Test runs on one host do not overlap"); no warnings. Compare-synced against the saved rehearsal: passed. `openspec validate --specs --strict`: 28 passed. No link rewrites needed.
- Strategy reconciliation: Item 3e is Done. Material Roadmap Develop input: the lane re-measure follow-up (110–120 s, not below ~100 s; CPU-time limits undecided) and the owner's new ideas (agent-decided recovery of a stuck lock holder, start-and-check background test runs, pid and log path in the lock note and waiting line, a no-overlap test of two real runs). These go beyond Item 3e's "no status command" boundary.
- Pre-integration gate: pre-integration check: reused from `e8056e2f6bf3fd3d17f90b779a729b89be334ab2` (X) for integrated tree `60ce3e93688298b30c48ab6d847d40c4de45b3a4` (I, before this line); reason only-evidence-differs; T `b6a4ecc3a`.
