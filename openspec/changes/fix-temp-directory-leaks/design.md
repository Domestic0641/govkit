# Design: stop test runs and integration from leaving temporary folders

## Context

The findings and their measurements are in the [proposal](proposal.md#why).
In short: about 85 `osgk-*` folders are left per green run. Most come from a
file-level `after()` hook that runs before the file's tests on Node 22. Three
come from retained recovery worktrees in integration failure-path tests. One
product path, a failed `git worktree add` in `.openspec-kit/lib/integrate.mjs`,
can leave an unreported empty folder. Nothing checks for any of this.

## Goals / Non-Goals

**Goals:** no new `osgk-*` entries in the system temporary folder after a test
run, a successful integration, or an integration that fails before it creates
its worktree. The run-log folder `osgk-test-logs` is the one intended
exception. A runner guard keeps it that way. Guidance makes cleanup a
stated, provable test obligation.

**Non-goals:** changing retain-and-report for a failed merge; fixing
paseo-remote-exec or ADR; a scheduled cleanup; editing other repositories;
changing `tests/support/git-isolation.mjs` (D4 covers its killed-process case);
changing the mock-restoring `after()` at `tests/support/native-fixture.mjs:90`,
which is not a temporary-resource leak.

## Decisions

### D1. One helper with per-test cleanup and a file-exit sweep

New file `tests/support/temp-dir.mjs`, with two exports:

- `tempDir(t, prefix)`: `mkdtempSync(join(tmpdir(), prefix))`, records the
  path, registers `t.after(() => rmSync(path, {recursive: true, force: true}))`,
  and returns the path.
- `fileTempDir(prefix)`: for folders a file creates outside any test, such as
  module-level setup. It records the path for the sweep only.

The module installs one `process.on('exit')` handler. The handler runs
`rmSync(..., {recursive: true, force: true})` over every recorded path that
still exists. `exit` handlers must be synchronous, and `rmSync` is.

Why not keep a file-level `after()`: on Node 22 it ran before the file's tests
(instrumented, 0 roots seen), so it removed nothing. `t.after` is bound to the
test that created the folder.

Only the instrumented file (`openspec-preflight`) is proven to run its hook
early. The other files use the same pattern, and the task 1.1 baseline measures
each one. All seven move to the helper whatever the baseline shows, because
`t.after` is correct in every case and the owner approved the list.

Migrate these to the helper and delete only their file-level temp-root
removal: `tests/openspec-preflight.test.mjs:16`,
`tests/guidance-evaluation-harness.test.mjs:15`,
`tests/openspec-archive-transaction.test.mjs:15`,
`tests/openspec-feature-policy.test.mjs:15`,
`tests/osgk-release-bundle.test.mjs:30`,
`tests/support/native-fixture.mjs:35` and
`tests/support/pi-extension-fixture.mjs:21`. Where a factory creates the
folders and has no `t`, either pass `t` in or use `fileTempDir`. Prefer `t`
when the factory is called inside a test.

`tests/support/native-fixture.mjs:35` also restores `PI_CODING_AGENT_DIR` and
writes the `CGF_FIXTURE_BUNDLE_PATH` / `CGF_CAPTURE_PATH` outputs. Keep those
duties in that hook; move only the folder removal. Its prefix `cgf-native-`
is not covered by the guard (D5), so prove this file with a direct check in
the baseline and after the change.

### D2. Failure-path integration tests remove the recovery worktree

Every test that asserts a non-null `recoverableWorktree` (at least
`tests/default-branch-integration.test.mjs:85` and `:94`, and
`tests/default-branch-integration-lineage.test.mjs:142`) removes it after its
assertions. It runs `git -C <repository> worktree remove --force <worktree>`
and then removes the parent `osgk-integrate-*` folder. Register both through
`t.after` so that a failed assertion still cleans up. Put the shared function
in `tests/support/default-branch-fixture.mjs`. Find every such test with
`grep -n recoverableWorktree tests/`.

### D3. `integrate.mjs` removes its folder only when `git worktree add` fails

At `.openspec-kit/lib/integrate.mjs:198-200`, wrap only
`git(root,['worktree','add','--detach',worktree,T])` in `try`/`catch`. On
failure, call `rmdirSync(temporary)` inside its own `try`, ignore that error,
and rethrow the original error. This keeps the file's rule at line 125 (no
recursive cleanup), and a cleanup error cannot replace the original stop
reason. If git left files in `temporary`, `rmdirSync` fails and the folder
stays; that case is not reported, and the focused test covers the common case
of an empty folder.
The existing outer `catch` then reports the stop with
`recoverableWorktree: null`, because the assignment comes after the add. Do not
change anything after `result.recoverableWorktree=worktree`: a failed merge
still retains and reports its worktree.

Focused test: make `worktree add` fail through the existing `git` stand-in on
`PATH`, for example with an environment trigger that the stand-in honours only
for `worktree add`. Run the command with a private `TMPDIR` made by
`tempDir(t, ...)`. Assert that the result is stopped, that
`recoverableWorktree` is `null`, and that the private `TMPDIR` has no
`osgk-integrate-*` entry. Use the smallest existing integration test file that
already uses the fixture.

### D4. One `TMPDIR` per run, removed in `finally`

In `runTests` (`scripts/test-rules.mjs:208`), create
`runTmp = mkdtempSync(join(tmpdir(), 'osgk-test-run-'))` in the parent. Spawn
each group with `env: {...process.env, TMPDIR: runTmp, TMP: runTmp, TEMP:
runTmp}`. The timing folder and `osgk-test-logs` stay in the parent's
`tmpdir()`, so logs survive the run. In `finally`, remove `runTmp`
recursively. This removes leaks from killed children as well. Both lanes use
it: `osgk-test` and `scripts/pre-integration-check.mjs` call `runTests`.

### D5. The guard fails the lane on leftovers

After the groups run and before `finally`, list `runTmp`. If any entry name
starts with `osgk-`, set `failed = true` and print one line:
`test-rules: temporary entries left by tests: <names, comma-separated>`. Only
`osgk-*` entries count. Other tools' scratch is out of OSGK's control, and
`finally` removes it anyway.

The guard ignores the name `osgk-test-logs`. That is the runner's own retained
log folder, and a test that runs the runner in process
(`tests/host-test-lock.test.mjs`) makes one inside the run folder. Correction
from Change Review round 1 (`plan-review.md` round 3).

Put the decision in a pure exported function,
`leftoverTempEntries(names)`. It returns the `osgk-*` names, and the runner
prints the line above when the list is not empty. `runTests` only lists the
folder and calls it.

Proof:

- **Small test:** a test in `tests/test-rules.test.mjs`, in-process, passes
  a deliberately leaked list (for example
  `['osgk-leak-probe-x', 'other-tool', 'osgk-preflight-y']`) and asserts the
  returned names and the failure line.
- **End to end:** the one-off E3 run (below), recorded in `evidence.md`.

No runner call from inside a test, no new size seam, and no new
`TEST_LIMITS` exemption.

### D6. Release notes as a change-local support file

The Kit has no release-notes file. `scripts/release.mjs` creates draft
releases with a one-line body. Write `release-notes.md` in this change folder
for the owner to use as the body of the next release. It says that
`integrate.mjs` no longer leaves an empty folder after a failed
`git worktree add`, and that the testing standard now requires proven
temporary-resource cleanup. It tells ADR, adr-production, dagster-etl and
paseo-remote-exec to pick the fix up through their own `./osgk upgrade`. Tests
and the runner are not distributed, so the notes do not claim that consumers'
tests are fixed. The notes are a draft: the owner confirms them, including naming the consumer
repositories, before any use. No release is published.

### D7. Guidance

- `.openspec-kit/standards/testing-and-evidence.md`, in `## Fixtures`: add a
  short rule. A test removes every temporary folder, worktree or process it
  creates, including on failure. A green suite is no proof of this. A project
  proves cleanup mechanically, for example with a runner that gives each run
  its own temporary folder and fails on leftovers it can name. The rule states
  that a guard proves only the entries it checks. File-level hooks whose
  timing the runner does not guarantee are not proof.
- `docs/testing.md`: add a section `## Temporary folders`. It names
  `tests/support/temp-dir.mjs`, when to use `tempDir` or `fileTempDir`, the
  per-run `TMPDIR`, the guard and its failure line, and the D2 recovery-worktree
  cleanup.

## Effect envelope

Local edits on `change/fix-temp-directory-leaks` to the paths in the
[proposal's impact list](proposal.md#impact), this change folder, and test
runs on this Linux host. No Windows actions, no other repositories, no
publication.

## Specification impact

`skip_specs: true`. The reasons are in the
[proposal](proposal.md#modified-capabilities). Reconciled owner:
`openspec/specs/default-branch-integration/spec.md`, "Integration preserves
checkout and verifies the actual merge tree". It is unchanged and compatible:
retained state stays exact and reported, and the removed folder was never
reported state.

## Agent-behaviour surfaces

| Surface | Change | Proof |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md` `## Fixtures` (agent guidance, distributed) | New rule: cleanup required and proven | Mechanical: the D5 guard enforces the rule's outcome in this repository for `osgk-*` entries, and the small test plus the E3 run prove the guard. Other prefixes are removed by the per-run folder but are not proven clean by the guard. Claimed only: the rule is stated. Not claimed: that agents in other projects follow it. No live check, because the rule adds an obligation and the guard checks the outcome here. |
| `docs/testing.md` `## Temporary folders` (project test guide) | New section describing the apparatus | The same mechanical proof, plus link and anchor checks |

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md#fixtures` | Add the D7 rule | 5.1 |
| `docs/testing.md` | Add `## Temporary folders` (D7) | 5.2 |
| `openspec/changes/fix-temp-directory-leaks/release-notes.md` | New, D6 | 5.3 |

Apply the documentation writing rules to the new text.

## Evidence and Acceptance Plan

- **E1 (outcome):** both lanes (`./osgk-test` and `./osgk-test --integration`,
  or the tier commands that `docs/testing.md` names) pass under a private
  `TMPDIR` that the change creates outside the runner. Afterwards that `TMPDIR`
  has no `osgk-*` entry other than `osgk-test-logs`. This outer count proves
  D4. The guard passing in both lanes is what proves D1 and D2, and it is
  recorded too.
- **E2 (D3):** the focused `worktree add` failure test passes.
- **E3 (D5):** the small guard test passes. End to end, a one-off run of
  `tests/openspec-preflight.test.mjs` through the runner, with its D1
  migration temporarily reverted, fails and names the leaked
  `osgk-preflight-*` entries. It is recorded in `evidence.md`, not kept, and
  the revert is undone before the next commit.
- **E4 (D2):** the default-branch integration files pass, and E1 shows no
  `osgk-integrate-*` entries.
- **E5:** `openspec validate fix-temp-directory-leaks --strict`, the static
  test-rules check and the link checks pass.

Tests retained: one focused integration test (E2), in an existing medium
file, and one in-process guard test (E3), in the small file. Both are cheap, and
no retention account is needed. Record the results in `evidence.md` in this
folder.

## Risks / Trade-offs

- **The guard fails a lane for a leak in an untouched test.** That is intended,
  and the failure line names the entry. The D1 migration covers every leak
  measured.
- **A child that reads `os.tmpdir()` before the environment applies.** Children
  are new processes, so the environment is set before they start.
- **Windows:** `TMP` and `TEMP` are set as well as `TMPDIR`. Windows is not
  run in this change.

## Migration Plan

None. Consumers upgrade through `./osgk upgrade` (D6).

## Open Questions

None.
