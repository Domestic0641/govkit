# Evidence: fix-temp-directory-leaks

## 1.1 Baseline (base `a255c6c53`, Node v22.23.3)

Commands: `TMPDIR=<private> ./osgk-test` and `TMPDIR=<private> ./osgk-test --integration`, each with its own empty private `TMPDIR`.

Environment note: the worktree had no `node_modules`, so the first integration run failed on `@earendil-works/pi-coding-agent` (not found). I linked `node_modules` to the primary checkout's copy (same pinned 0.84.4; gitignored, so not part of the change) and reran. The counts below are from the rerun, exit 0. Before the link, the failed run left `cgf-native-*` folders, so the fixture's folder removal only matters when native-fixture tests fail early.

| Lane | Result | Entries left in private `TMPDIR` |
| --- | --- | --- |
| fast | exit 0 | only `osgk-test-logs` (kept on purpose) |
| integration | exit 0, 154 s | 82 `osgk-*` (81 besides `osgk-test-logs`) plus 6 other-tool entries |

Integration `osgk-*` leaks by prefix and originating file:

| Prefix | Count | File |
| --- | --- | --- |
| `osgk-preflight-primary-*` | 36 | `tests/openspec-preflight.test.mjs` |
| `osgk-preflight-primary-*-wt` | 36 | `tests/openspec-preflight.test.mjs` |
| `osgk-preflight-*` | 2 | `tests/openspec-preflight.test.mjs` |
| `osgk-other-root-*` | 2 | `tests/openspec-preflight.test.mjs` |
| `osgk-preflight-log-*`, `osgk-missing-root-*`, `osgk-alias-*` | 1 each | `tests/openspec-preflight.test.mjs` |
| `osgk-integrate-*` | 3 | `tests/default-branch-integration.test.mjs`, `tests/default-branch-integration-lineage.test.mjs` (retained recovery worktrees) |

Other entries (not OSGK, not counted by the guard): `jiti`, `node-compile-cache`, 4 `pi-bash-*.log`.

Direct `cgf-native-*` check: 0 left in the successful integration run. The other five D1 files (`guidance-evaluation-harness`, `openspec-archive-transaction`, `openspec-feature-policy`, `osgk-release-bundle`, `pi-extension-fixture`) left no `osgk-*` entry in this baseline; they still migrate, as D1 states.

## 2.1 Helper

`tests/support/temp-dir.mjs` added: `tempDir(t, prefix)`, `fileTempDir(prefix)` and one synchronous `process.on('exit')` sweep. Proof: it is used by the files in 2.2, whose runs follow.

## 2.2 Migration

Migrated: `openspec-preflight`, `guidance-evaluation-harness`, `openspec-archive-transaction`, `openspec-feature-policy` (all four now use `tempDir(t, ...)`, with `t` passed into `createFixture`/`fixture`), `osgk-release-bundle` and `native-fixture` (`fileTempDir`, module-level folders), `pi-extension-fixture` (`fileTempDir`). File-level temp-root `after()` hooks are gone. `native-fixture.mjs`: the environment restore and capture/bundle duties stay in the hook, only `rm(fixture)` moved; `:90` is unchanged. Targeted runs under a private `TMPDIR` pass and leave nothing: preflight 36 pass; guidance, archive and feature-policy 12 pass; `pi-extension*`, `osgk-release-bundle` and `agent-action-runtime*` 180 pass (only non-OSGK `jiti`, `node-compile-cache`, `pi-bash-*` remain).

Deviations kept inside the plan: `pi-extension-fixture.mjs` keeps its exported `mkdtemp(path)` (used by `pi-extension.test.mjs` and `pi-extension-delivery.test.mjs`, which are outside the listed seven) as a shim over `fileTempDir(basename(path))`, so those folders are removed by the exit sweep rather than per test. The archive rollback test's `/dev/shm/osgk-archive-rollback-*` folder (outside `tmpdir()`) is removed by an explicit `t.after`. The unused `createPaseoFixture` in the preflight test now takes `t` as well.

## 2.3 Inventory

No size needed: `temp-dir.mjs` is support code, not a `tests/*.test.mjs` file. `node scripts/test-rules.mjs --check`: static check passed.

## 3.1 Recovery-worktree cleanup (D2)

`removeRecoveryWorktree(t, repository, worktree)` added to `tests/support/default-branch-fixture.mjs`; it registers a `t.after` that runs `git -C <repository> worktree remove --force <worktree>` and then removes the parent `osgk-integrate-*` folder. Registered in the three places that assert a non-null `recoverableWorktree` (found with `grep -rn recoverableWorktree tests`): the conflict and the race cases in `tests/default-branch-integration.test.mjs`, and the stopped-merge case in `tests/default-branch-integration-lineage.test.mjs`. The other `recoverableWorktree` hits assert `null`. Run: `TMPDIR=<private> node --test` on both files, 12 pass, private `TMPDIR` empty afterwards.

## 3.2 integrate.mjs (D3)

`.openspec-kit/lib/integrate.mjs`: only `git worktree add` is wrapped. On failure it calls `rmdirSync(temporary)` in its own `try` (error ignored) and rethrows the original error. Nothing after `result.recoverableWorktree=worktree` changed. Proof is the focused test of 3.3.

## 3.3 / E2 Focused `worktree add` failure test (D3)

Test `a failed worktree add stops without a recovery worktree and leaves no temporary folder` added to `tests/default-branch-integration.test.mjs` (existing medium file, `scene(t)` fixture). A git stand-in (`writeGitStandIn(..., {before})`) fails `worktree add`; the command runs with a private `TMPDIR` from `tempDir(t, ...)`. It asserts `status: stopped`, `recoverableWorktree: null`, `publication: not-attempted`, and no `osgk-integrate-*` entry in the private `TMPDIR`.
- With the fix: the test passes; the whole file passes (5 tests).
- With the fix temporarily reverted (`integrate.mjs` taken from `HEAD`, then restored from a copy): the test fails. This shows it detects the leak. The fix is back in place (`git diff --stat`: 2 insertions, 1 deletion).

## 4.1 Per-run TMPDIR (D4)

`runTests` in `scripts/test-rules.mjs` creates `osgk-test-run-*` in the parent's `tmpdir()`, passes it as `TMPDIR`, `TMP` and `TEMP` to each group's `node --test`, and removes it in `finally`. The timing folder and `osgk-test-logs` stay in the parent's `tmpdir()`. Check: `TMPDIR=<private> ./osgk-test` exits 0 and leaves only `osgk-test-logs` in the private `TMPDIR`.

## 4.2 Guard (D5)

`scripts/test-rules.mjs`: pure `leftoverTempEntries(names)` returns the `osgk-*` names. After the groups run, `runTests` lists `runTmp`, and on any leftover sets `failed` and prints `test-rules: temporary entries left by tests: <names, comma-separated>`. No other seam. The printed line is proved end to end by the E3 one-off run in 6.2; the in-process test (4.3) can check the returned names but not the runner's line, because the plan adds no seam for the line.

## 4.3 / E3 (in-process part) Guard test

`tests/test-rules.test.mjs`: `leftoverTempEntries: names every osgk entry and ignores other tools` feeds `['osgk-leak-probe-x', 'other-tool', 'osgk-preflight-y']` and asserts `['osgk-leak-probe-x', 'osgk-preflight-y']`, plus two empty cases. `node --test tests/test-rules.test.mjs`: 30 pass. `node scripts/test-rules.mjs --check`: static check passed. Limitation: the test covers the decision function; the runner's printed line is covered by the one-off run in 6.2.

## 5.1 Standard (D7)

`.openspec-kit/standards/testing-and-evidence.md`, `## Fixtures`: one bullet added. It requires each test to remove what it creates, including on failure; says a green suite is no proof; names the per-run folder plus a leftover guard as an example of mechanical proof; says the guard proves only the entries it checks; and says a file-level hook with unguaranteed timing is not proof.

Same-context rewrite (execution-owned reconciliation): target = the new bullet; reader = a maintainer or agent writing tests in any project; need = what to do and what counts as proof. A shorter draft ("clean up after tests and prove it with a guard") dropped the failure case and the limit of the guard, so it was rejected. The kept wording is substantially retained plain text with one change from the first draft: "entries that belong to the project" replaced "anything of the project's". No meaning is unresolved.

## 5.2 Test guide (D7)

`docs/testing.md`: new `## Temporary folders` section before `## Direct integration and cleanup`. It names the helper and when to use `tempDir` or `fileTempDir`, the file-level `after()` timing problem, `removeRecoveryWorktree`, the per-run `TMPDIR` and its `TMP`/`TEMP`, and the guard with its failure line and its `osgk-*`-only limit. Link checks run in 6.3.

Same-context rewrite (execution-owned reconciliation): target = the new section; reader = a maintainer adding or changing a test; need = which function to call and what the runner enforces. Attempted a shorter draft that kept only the four bullets' first sentences; it dropped the Node 22 reason and the guard's limit, which the reader needs to avoid repeating the leak, so the longer wording is substantially retained. No meaning is unresolved.

## 5.3 Release notes (D6)

`release-notes.md` written as a draft in this change folder. It states the `integrate.mjs` fix and the guidance change, tells the four named consumers to upgrade through `./osgk upgrade`, and says tests and the runner are not distributed. It says the owner confirms it before use. No release, tag or other publication was made.

## 6.1 / E1 Outcome (both lanes under a private TMPDIR)

Commands: `TMPDIR=/tmp/e1-after/fast ./osgk-test` and `TMPDIR=/tmp/e1-after/integration ./osgk-test --integration`, each with an empty private `TMPDIR`.

| Lane | Exit | Guard | Entries left in the private `TMPDIR` |
| --- | --- | --- | --- |
| fast | 0 | passed (no leftover line) | `osgk-test-logs` only |
| integration | 0 (138.5 s; the 120 s lane budget was already exceeded at baseline, 154 s, and only the 240 s timeout fails) | passed | `osgk-test-logs` only |

Baseline (task 1.1) left 81 `osgk-*` entries besides `osgk-test-logs`; now 0. D4 is proved by the outer count; D1 and D2 by the guard passing in both lanes.

Plan gap found and resolved inside the plan: the first integration run failed the guard with `temporary entries left by tests: osgk-test-logs`. `tests/host-test-lock.test.mjs` calls `runTests({files: []})` in process, and that nested runner creates its own `osgk-test-logs` inside the outer run folder (the run folder is deleted afterwards, so nothing reached the system temporary folder). The plan says the runner keeps `osgk-test-logs` on purpose and that it is the one exception, so `leftoverTempEntries` now also ignores `osgk-test-logs` (same function, no new seam; the 4.3 test covers it). I did not edit `host-test-lock.test.mjs`, which is outside the listed paths.

## 6.2 E2 to E4

- **E2:** the focused `worktree add` failure test passes (see 3.3), and fails with the fix reverted.
- **E3, in-process:** `leftoverTempEntries` test passes (see 4.3).
- **E3, one-off deliberate-leak run (not kept):** `tests/openspec-preflight.test.mjs` was temporarily restored to its `HEAD` version (file-level hook, no helper) and run through `runTests({files: [that file], ...})` under a private `TMPDIR`. Exit 1. The runner printed `test-rules: temporary entries left by tests: osgk-alias-…, osgk-missing-root-…, osgk-other-root-…, osgk-preflight-…, osgk-preflight-log-…, osgk-preflight-primary-…, osgk-preflight-primary-…-wt, …` (full list in the run's output, which is not kept). The migrated file was restored from a copy right after; `git diff --stat` shows the same 165-line migration diff as before the run. This also proves the runner's failure line end to end.
- **E4:** `tests/default-branch-integration.test.mjs` (5 tests) and `tests/default-branch-integration-lineage.test.mjs` pass; E1 shows no `osgk-integrate-*` entries and the guard passing.
- **`cgf-native-*` direct check (D1):** `TMPDIR=<private> node --test tests/agent-action-runtime*.test.mjs` passes and leaves 0 `cgf-native-*` entries in the private `TMPDIR`. The baseline (1.1) also had 0 on a green run; the entries in the failed first baseline run were from tests that failed before reaching cleanup.

## 6.3 / E5 Validation and static checks

- `openspec validate fix-temp-directory-leaks --strict`: valid (`skip_specs` info only).
- `node scripts/test-rules.mjs --check`: static check passed.
- `node --test tests/documentation-target-review.test.mjs`: 2 pass (documentation anchors and locators).
- Link check of the new `docs/testing.md` section: the three links (`testing-and-evidence.md#fixtures`, `tests/support/temp-dir.mjs`, `scripts/test-rules.mjs`) and the anchor resolve.
- `git diff --check`: clean.

## Targeted tests before the `execute:` commit (step 11)

Full declared pre-integration check not run (Change Complete runs it). Covering what changed: both lanes in 6.1 (green, guard passing), `tests/test-rules.test.mjs` (30 pass), `tests/default-branch-integration*.test.mjs` (12 pass), `tests/agent-action-runtime*.test.mjs` (139 pass), `tests/openspec-preflight.test.mjs` (36 pass), the guidance, archive and feature-policy files (12 pass), `pi-extension*` and `osgk-release-bundle` (see 2.2).

## Limitations

- `pi-extension.test.mjs` and `pi-extension-delivery.test.mjs` still call the fixture's exported `mkdtemp`, now a shim: their folders are removed by the exit sweep, not per test.
- The guard checks `osgk-*` entries (except `osgk-test-logs`) only; other prefixes are removed with the run folder but not checked.
- Node 20 was not run; the worktree's `node_modules` is a link to the primary checkout's copy (same pinned version, not tracked).
- No Windows action, no publication, no other repository touched.

## Delivery scope packet (for Change Review Preflight)

- **Completed:** all 16 tasks (1.1 to 6.3). No findings, no blocked tasks.
- **Paths changed:**
  - Product (distributed): `.openspec-kit/lib/integrate.mjs` (best-effort `rmdirSync` after a failed `git worktree add`); `.openspec-kit/standards/testing-and-evidence.md` (one bullet under `## Fixtures`).
  - Project guidance: `docs/testing.md` (`## Temporary folders`).
  - Runner: `scripts/test-rules.mjs` (per-run `osgk-test-run-*` `TMPDIR`, `leftoverTempEntries`, the guard).
  - Tests and support: new `tests/support/temp-dir.mjs`; migrated `tests/openspec-preflight.test.mjs`, `tests/guidance-evaluation-harness.test.mjs`, `tests/openspec-archive-transaction.test.mjs`, `tests/openspec-feature-policy.test.mjs`, `tests/osgk-release-bundle.test.mjs`, `tests/support/native-fixture.mjs`, `tests/support/pi-extension-fixture.mjs`; `tests/support/default-branch-fixture.mjs` plus `tests/default-branch-integration.test.mjs` and `tests/default-branch-integration-lineage.test.mjs` (recovery-worktree removal, and the new E2 test); `tests/test-rules.test.mjs` (E3 test).
  - Change folder: `tasks.md`, `evidence.md`, `release-notes.md` (draft).
- **Proof:** E1 to E5 in the sections above. The proof for each decision: D1 and D2 by the guard passing in both lanes; D3 by the focused test (passes with the fix, fails without); D4 by the outer count (`osgk-test-logs` only); D5 by the unit test and the E3 deliberate-leak run; D7 by the guard plus link and anchor checks.
- **Judgement calls to check:** (1) the guard ignores `osgk-test-logs` because `tests/host-test-lock.test.mjs` runs the runner in process; the plan said the logs folder is the one exception, but it expected the outer guard never to see it (6.1); (2) the `pi-extension-fixture.mjs` `mkdtemp` shim keeps two out-of-list callers working and cleans up by the exit sweep (2.2); (3) the guard test checks the decision function only, since the plan adds no seam for the printed line (4.2).
- **Not run:** the full pre-integration check (Change Complete runs it); Node 20; any Windows host.
- **Environment:** the worktree's `node_modules` is an untracked link to the primary checkout's copy (same pinned version).
- **Release notes:** a draft; nothing published.

## Correction 7.1 (Change Review round 1, Finding 1)

- Added to the "The guard" bullet in `docs/testing.md` `## Temporary folders` that the guard ignores `osgk-test-logs`, the runner's own log folder, which a test running the runner in process makes inside the run folder. Nothing else changed.
- Proof: `git diff --check` clean; `node --test tests/documentation-target-review.test.mjs` pass (docs anchors/locators); the section's links and anchors are unchanged and still resolve.
- Same-context rewrite: the one added sentence was reviewed for plain wording; no meaning beyond D5 added.
- Limitation: full pre-integration check not run (Change Complete runs it).

## Completion: practice archive and pre-integration check

- Accepted checkpoint **A** = `d7c50037500603738547a6c1b53d09be81e74f1c`; target **T** = `main` `46e1b8689f403d749882c80e8b35d0dd605a7dd3`.
- Owner completion authority: "approve and complete." after Change Review round 2. The plan has no Human Acceptance label. No large tests were added. Origin roadmap item: none (standalone), so no Status edit.
- Practice archive (`--target-ref <T> --run-integration-check`): `passed`, no whitespace findings, no paths. The change uses `skip_specs`, so no accepted spec changed.
- `integrationCheck`: `pass`, checked tree id `116c6bbcd0cbc9a2d537a65f51311af006adba2c` on `T` `46e1b8689`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, `node scripts/pre-integration-check.mjs` exit 0 in 138.5 s.
- Saved rehearsal JSON (outside the repository): `/tmp/osgk-complete/rehearsal.json`.

## Completion: archive

- `openspec-native.mjs archive fix-temp-directory-leaks --json --yes`: archived as `openspec/changes/archive/2026-11-20-fix-temp-directory-leaks`, `specsUpdated: false` (`skip_specs`). No warnings.
- `--compare-synced` against the saved rehearsal: `passed`. The active change folder is gone.
- Links: all internal links are sibling-relative and unchanged; there are no incoming links to the old active path.
- Roadmap: standalone change, no Status edit. Workspace and worktree are retained by default.

## Completion: pre-integration check before integration

- Integrated tree **I** = `48abf25546bf01164d94d08a125c8efdfbd35038` (conflict-free merge of **T** `46e1b8689` and the completion tip). Step 5's checked tree **X** = `116c6bbcd0cbc9a2d537a65f51311af006adba2c`.
- `./osgk integration-check run --practice <saved rehearsal>`: `pre-integration check: reused from 116c6bbcd0cbc9a2d537a65f51311af006adba2c`, reason `only-evidence-differs`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. This is a reuse, not a fresh pass.
- Route: publishing (balanced policy). The `./osgk integrate` result follows in the final report; it is not written here.
