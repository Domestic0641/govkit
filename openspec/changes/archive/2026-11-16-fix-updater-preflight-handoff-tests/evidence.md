# Evidence

## 0.1 Profile

- Claim: every test the runner reports for the three files at the base has a time and a result.
- Observation: `evidence/profile.md` holds 37 (updater), 36 (preflight) and 139 (session-handoff) rows, all pass; lane baselines `./osgk-test` 2.1 s and `./osgk-test --integration` 45.3 s.
- Limitation: set-up shares are estimated from strace spawn counts and per-test times, not timing wrappers.

## 1.1 Claims inventory

- Claim: every test the runner reports at `78da07fd4` has a row.
- Observation: `evidence/claims.md` has 37 + 36 + 139 = 212 rows, matching the profile counts; the `session-handoff` inventory reviews as one table, so Decision 2's stop does not apply. All rows are planned `kept`; 44 rows change fixture only.
- Limitation: the claim is the test title; dispositions are final in task 5.1.

## 2.1 Updater rebuild

- Claim: no `clone` remains; file passes alone, every test under 10 s, file under 60 s.
- Command: `node --import ./tests/support/git-isolation.mjs --test --test-reporter=spec tests/osgk-updater.test.mjs`.
- Result: 37 of 37 pass, 9.3 s (was 32.5 s); slowest test `real updater entry ...` 5.6 s (was 23.2 s); no `git clone` remains (`grep -ni clone` finds only `structuredClone`, an unrelated JS call).
- Change: both slow tests use `writeGitStandIn` (sh `git` stand-in from `tests/support/git-template.mjs`) instead of a Node shim; the two clones became `git init` plus `remote add origin`. No test merged or deleted.

## 2.2 Preflight rebuild

- Claim: the file passes alone, every test under 10 s, file under 60 s.
- Command: `node --import ./tests/support/git-isolation.mjs --test --test-reporter=spec tests/openspec-preflight.test.mjs`.
- Result: 36 of 36 pass, 6.2 s (was 24.8 s). Slowest test is listed in the 5.1 timings.
- Change: off Windows the fake `openspec` is a `sh` script printing the same JSON (built by `shellProgram`); the Node form is kept for Windows. No test merged or deleted.
- Limitation: the Windows branch is unchanged and was not run (no Windows action in the plan).

## 2.3 Session-handoff rebuild

- Claim: no `git clone` remains; the file passes alone, every test under 10 s, file under 60 s.
- Command: `node --import ./tests/support/git-isolation.mjs --test --test-reporter=spec tests/session-handoff.test.mjs`.
- Result: 139 of 139 pass, 13.5 s (was 13.5 s), slowest test 1.3 s; `grep -ni clone` finds only `structuredClone` (lines 705 and 712).
- Change: `commandFixture` builds the primary checkout with `git init -b main` plus `remote add origin` instead of a clone (the following `checkout -b main` is dropped, as `init -b main` already names the branch). Per Decision 2 no other lever is applied: the file already meets the limits and the summed-time target is met without it.

## 2.4 Fallback and defects

- Observation: all three files meet the default medium limits after 2.1 to 2.3, so Decision 3 is not applied; no defect found (Decision 4). Recorded in `evidence/claims.md`.

## 3.1 Return the files

- Claim: three files unpaused, sized `medium`, tiers unchanged, `TEST_LIMITS` unchanged.
- Command and result: `node scripts/test-rules.mjs --check` printed `static check passed`; `git diff scripts/test-inventory.mjs` shows only three added `TEST_SIZES` lines; `session-handoff` stays in `FAST_TEST_FILES`, the other two in `INTEGRATION_TEST_FILES`.

## 4.1 Documentation

- Claim: `docs/testing.md` matches the returned files.
- Observation: the paused table lists two files; the paused introduction and the Measurements paragraph say two stay paused and point to this change's `evidence/profile.md`; the coverage-gap paragraph names only the agent action runtime and the Pi extension; the `session-handoff`, `openspec-preflight` and `osgk-updater` rows state the clone-free and shell stand-in fixtures; "Git fixtures" names the updater's use of `writeGitStandIn`. No file was split, so no new group row.

## 5.1 Verification

- Claim: all pass, no over-budget line names these files, every `evidence/` file is final.
- Commands: each file alone (as in 2.1 to 2.3); `./osgk-test`; `./osgk-test --integration`.
- Result: all exit 0. Summed file time 29.0 s against about 40 s (met). Lanes: `./osgk-test` 14.1 s (was 2.1 s with the files paused), `./osgk-test --integration` 51.9 s (was 45.3 s); the rise is the three files now running. Details in `evidence/timings.md`; `evidence/claims.md` finalized (212 rows kept).

## 5.2 Pre-integration check and validation

- Claim: the declared check and strict validation pass, and nothing outside `evidence.md` changes after the check.
- Command: `./osgk integration-check run` on the staged delivery (with `evidence.md` set aside, as the check refuses a dirty checkout). Earlier `node scripts/pre-integration-check.mjs` also exited 0.
- Result:

```
pre-integration check: pass
tree: b6c825b30fa2d62d30b4b6d6672fcbb870390da0
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 61365ms
```

- `openspec validate fix-updater-preflight-handoff-tests --strict`: valid.
- Documentation: `docs/testing.md` edits are short descriptive sentences revised for plain wording in place; no meaning beyond the measured fixture changes was added.

## Completion

- Authority: owner "Approve and complete" (2026-11-16), Human Acceptance and completion approval. Change Review round 1 (`findings.md`) is ready at accepted checkpoint A `acc80f02ee60da73fe65b20c0941536cd723cf9f`; no review blockers. Target T `78da07fd4ee841cd52c72eb8b9526cefc2c824a7`.
- Roadmap: `roadmaps/test-suite-standards/roadmap.md` Item 3b Status set to Done with the archive link (prepared from T; entry state clean and identical to T).
- Practice archive (`--target-ref T --run-integration-check --roadmap-file ...`): passed; whitespace checks clean; `skip_specs: true`, so no spec sync. Saved JSON: `/tmp/osgk-complete/rehearsal-saved.json`.
- pre-integration check: pass, checked tree `fc29f1083c5c61fbcf5b9930dc4d0f7050ae5ce4`, T `78da07fd4ee841cd52c72eb8b9526cefc2c824a7`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, 65008 ms.
- Real archive: `openspec-native archive --json --yes` archived as `2026-11-16-fix-updater-preflight-handoff-tests`, `specsUpdated: false` (`skip_specs: true`). `--compare-synced` against the saved practice JSON: passed, no divergent paths.
- Links: the change has no repository-relative Markdown links, so none were rewritten. The two plain-text mentions in `docs/testing.md` are not links.
- Paseo workspace retained.
- pre-integration check: reused from `fc29f1083c5c61fbcf5b9930dc4d0f7050ae5ce4` (not a fresh pass). Integrated tree I `a2df6e32d868ff6953caa20c18e6e79de726bbea` (T `78da07fd4` is an ancestor of C), reason `only-evidence-differs`; declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d` unchanged. Checked tree X = `fc29f1083c5c61fbcf5b9930dc4d0f7050ae5ce4`. T unmoved at `78da07fd4`.
