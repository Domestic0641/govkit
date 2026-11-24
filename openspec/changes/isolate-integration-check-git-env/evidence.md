# Evidence

## 1.1 Private repository (Decision 1)

- Implemented `preparePrivateRepository` in `.openspec-kit/lib/integration-check.mjs`; `runCheck` uses it when `storeEnv` is supplied, and the declared command gets the caller's `env` with no store entries. Directory removed in `finally` and on build failure. Doc comments updated.
- `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs`: 26 pass, 0 fail. Git 2.43.0 supported every step as stated.

## 1.2 Rehearsal comment

- `git diff` of `.openspec-kit/bin/openspec-archive-rehearsal.mjs` shows comment lines only (449-452).

## 2.1 Extended temporary-store test

- `tests/integration-check.test.mjs` AE-3 test: real fixture repository gets remote `origin`, symbolic `refs/remotes/origin/HEAD`, an executable `pre-push` hook and `core.autocrlf`. The declared command (private-repository run only) checks the two store variables are absent, makes a nested repository and runs `git clone --depth 1 file://...`, reads `remote get-url origin` and `symbolic-ref refs/remotes/origin/HEAD`, and finds no hook and no local `core.autocrlf`. Existing `HEAD`, `write-tree` and `clone --local` checks kept. The test asserts refs, `count-objects -v` and `worktree list` equal before/after, and that the command's recorded working directory no longer exists.
- Against the pre-change `integration-check.mjs` the test fails (record `exit-code:21`, store variables present). Against the new code: file passes, 26 pass, 0 fail.

## 2.2 Practice-archive nested shallow clone

- New case in `tests/openspec-archive-rehearsal.test.mjs`: `rehearse(..., { runIntegrationCheck: true })` with a declared command that makes a nested shallow clone; `integrationCheck.status` is `pass`.
- `node --import ./tests/support/git-isolation.mjs --test tests/openspec-archive-rehearsal.test.mjs`: 4 pass, 0 fail. The new case fails against the pre-change library (checked), passes with the change.

## 3.1 Documentation

- Rewrote "The Git environment the check runs in" in `.openspec-kit/docs/pre-integration-check.md` per the Documentation Plan: private temporary repository with detached `HEAD` at the target commit and merged tree; own alternates; caller's environment with no Kit-set object-store variables and no keep-or-clear advice; carried over: refs including `origin/HEAD`, `remote.*`, `url.*`, `lfs.storage`; not carried over: hooks, other repository settings, relative remote URLs; different `git worktree list` layout; kept the inherited-variable list and the `Popen` note; reproduction now points to the practice archive with `--run-integration-check`.
- Same-context rewrite: the section was written once as plain reference prose and reread against every Documentation Plan bullet; no meaning change from the plan. The two `action-framework-conversion` workspace rows that describe the old contract (code-behaviours.md, tests.md) are outside this change's scope, as the proposal flagged.

## 2.2 correction: fixture placement (found by task 4.1's first run)

- First 4.1 run on `2cc3234fe` failed in the Kit's own declared check: `scripts/test-rules.mjs --check` rejects a test file that names a Git clone (rule `clone`), and no new exemption may be added (the `TEST_LIMITS` ratchet). The new rehearsal case had the clone script inline.
- Correction inside the plan: the declared nested-shallow-clone command moved to `nestedShallowCloneCheck` in the existing `tests/support/rehearsal-declared-fixture.mjs`; the case stays in `tests/openspec-archive-rehearsal.test.mjs` and proves the same obligation. This adds one existing support file to the touched paths; no requirement, effect or proof obligation changed. `node scripts/test-rules.mjs --check` passes; the rehearsal file passes again (4 pass, 0 fail).

## 4.1 Practice archive with the Kit's own declared check

- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change isolate-integration-check-git-env --target-ref main --run-integration-check --json` on the commit holding tasks 1.1-3.1 (`9a50ef563`, since amended only to add this record and tick 4.1): `status: passed`, `integrationCheck.status: pass`, command `node scripts/pre-integration-check.mjs`, 147.8 s (2 m 32 s wall). The check ran in the private repository and resolved `origin/HEAD` there.
- Suite mode: `full` ("`.openspec-kit/bin/openspec-archive-rehearsal.mjs` is outside the untested paths"), so `./osgk-test` was not run separately. The test-rules lane line reports 142.0 s of a 120 s budget (over budget, under the 240 s timeout; a report, not a failure).
- An earlier run on the first working commit (`2cc3234fe`, amended away) failed on the `clone` test rule; fixed and recorded under "2.2 correction" above.
- Spec reconciliation: `project-integration-check` delta modified for the temporary-store requirement; `change-completion` delta wording changed from "detached worktree" to private temporary repository and checkout in the two named scenarios. Delivery matches the reviewed `skip_specs` classification (no new behaviour beyond the deltas).
