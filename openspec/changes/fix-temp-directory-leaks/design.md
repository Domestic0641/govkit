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
its worktree. A runner guard keeps it that way. Guidance makes cleanup a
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

Migrate these to the helper and delete their file-level `after()` temp-root
cleanup: `tests/openspec-preflight.test.mjs:16`,
`tests/guidance-evaluation-harness.test.mjs:15`,
`tests/openspec-archive-transaction.test.mjs:15`,
`tests/openspec-feature-policy.test.mjs:15`,
`tests/osgk-release-bundle.test.mjs:30`,
`tests/support/native-fixture.mjs:35` and
`tests/support/pi-extension-fixture.mjs:21`. Where a factory creates the
folders and has no `t`, either pass `t` in or use `fileTempDir`. Prefer `t`
when the factory is called inside a test.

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
failure, run `rmSync(temporary, {recursive: true, force: true})` and rethrow.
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

Proof: a deliberate-leak test in `tests/test-rules.test.mjs`. It writes a
fixture test file that creates `osgk-leak-probe-*` in `tmpdir()` and does not
remove it. It calls `runTests` on that file with `hostLock: false` and asserts
three things: the return value is `1`, the output names the probe entry, and no
`osgk-test-run-*` folder from the run remains. The file is outside the size
inventory, so add one narrow option, `sizes` (default `TEST_SIZES`). `runTests`
passes it to `selectRunnable` and uses it for group membership. Add no other
seam.

### D6. Release notes as a change-local support file

The Kit has no release-notes file. `scripts/release.mjs` creates draft
releases with a one-line body. Write `release-notes.md` in this change folder
for the owner to use as the body of the next release. It says that
`integrate.mjs` no longer leaves an empty folder after a failed
`git worktree add`, and that the testing standard now requires proven
temporary-resource cleanup. It tells ADR, adr-production, dagster-etl and
paseo-remote-exec to pick the fix up through their own `./osgk upgrade`. Tests
and the runner are not distributed, so the notes do not claim that consumers'
tests are fixed. No release is published.

### D7. Guidance

- `.openspec-kit/standards/testing-and-evidence.md`, in `## Fixtures`: add a
  short rule. A test removes every temporary folder, worktree or process it
  creates, including on failure. A green suite is no proof of this. A project
  proves cleanup mechanically, for example with a runner that gives each run
  its own temporary folder and fails on leftovers. File-level hooks whose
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
| `.openspec-kit/standards/testing-and-evidence.md` `## Fixtures` (agent guidance, distributed) | New rule: cleanup required and proven | Mechanical: the D5 guard enforces the rule's outcome in this repository, and the deliberate-leak test proves the guard. Claimed only: the rule is stated. Not claimed: that agents in other projects follow it. No live check, because the rule adds an obligation and the guard checks the outcome here. |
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
  has zero `osgk-*` entries. The guard passing is also recorded.
- **E2 (D3):** the focused `worktree add` failure test passes.
- **E3 (D5):** the deliberate-leak test passes. In addition, a one-off run
  against `HEAD` with the D1 migration reverted for one file shows the guard
  naming that file's leaked entries. It is recorded in `evidence.md` and not
  kept as a test.
- **E4 (D2):** the default-branch integration files pass, and E1 shows no
  `osgk-integrate-*` entries.
- **E5:** `openspec validate fix-temp-directory-leaks --strict`, the static
  test-rules check and the link checks pass.

Tests retained: one focused integration test (E2), and one runner test (E3)
that runs a single tiny fixture file. Both are cheap, and no retention account
is needed. Record the results in `evidence.md` in this folder.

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
