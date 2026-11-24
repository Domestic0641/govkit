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

## 5.1 Local settings and local lfs.storage (CR1-1, CR1-2)

- `preparePrivateRepository` now reads `remote.*`/`url.*` with `git config --local -z --get-regexp` and `lfs.storage` with `git config --local --get`; exit status other than 0 or 1 (or a spawn error) fails the build. `lfs.storage` is the real local value when set, otherwise `<common dir>/lfs`.
- AE-3 test extended: the fixture sets a local `lfs.storage` (carried over, exit 27 otherwise) and the isolated global config gets a `url.<base>.insteadOf` that must not appear in the private repository's local config (exit 28 otherwise); the global file is restored in `finally`. Against the pre-correction library the test fails (exit 27); with the correction `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs`: 26 pass, 0 fail. `node scripts/test-rules.mjs --check`: passed.

## 5.2 Documentation corrections (CR1-1, CR1-2, CR1-3)

- `.openspec-kit/docs/pre-integration-check.md` "The Git environment the check runs in": settings are read from your repository's own (local) config; `lfs.storage` is the local value when set; hooks do not run though a global `core.hooksPath` still applies; the "not carried over" list is split into hooks, other local settings (including every `filter.*`, so a locally installed LFS filter, with LFS content checked out when the filter is in global or system config) and relative remote URLs; the inherited-variables paragraph drops "other" and says object-store variables set by your own environment pass through unchanged. Reads consistently with design Decisions 1, 3 and 4.
- Same-context rewrite: the edit is a bounded revision of reference prose; reread against design Decisions 1, 3, 4 and the three findings; no meaning change from the plan.

## 5.3 Rerun after the round 1 corrections

- `node --import ./tests/support/git-isolation.mjs --test tests/openspec-archive-rehearsal.test.mjs`: 4 pass, 0 fail.
- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change isolate-integration-check-git-env --target-ref main --run-integration-check --json` on `dda39c2eb` (tasks 5.1 and 5.2 committed): `status: passed`, `integrationCheck.status: pass`, 2 m 40 s wall. The Kit's own declared check ran in the private repository. Suite mode as in 4.1 (full); `./osgk-test` not needed.

## Completion: practice archive and pre-integration check

- Accepted checkpoint A = `bce43ebe01674402004e87a5eb23145b48b30aa0`; target T = `aa3ed0a89dc1e1cbb2d3a3305aaa2487d3610e36` (`main`, equal to the planning base). Standalone change: origin-item Done Status edit is a no-op. No large tests were added: nothing to dispose of.
- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change isolate-integration-check-git-env --target-ref aa3ed0a89 --run-integration-check --json`: `passed`. Whitespace checks (synchronized specs, prospective integration) had no findings. `specCombination` passed: `openspec/specs/change-completion/spec.md` `b576e57c…da872` and `openspec/specs/project-integration-check/spec.md` `78e10716…01697` match their expected digests.
- `integrationCheck`: status `pass`, checked tree id `6675dc9e37036ab40b18b8e5ec5e362dd9017aea`, T commit `aa3ed0a89`, declaration from T (digest `a614c071…fb74a`), `node scripts/pre-integration-check.mjs` exit 0 in 148.5 s. Change-branch declaration identical to T's.
- Saved rehearsal JSON (outside the repository): `/tmp/osgk-complete-iicge/rehearsal.saved.json`.

## Completion: archive result

- `openspec-native.mjs archive isolate-integration-check-git-env --json --yes`: archived as `2026-11-24-isolate-integration-check-git-env`; accepted specs updated (2 modified: `openspec/specs/change-completion/spec.md`, `openspec/specs/project-integration-check/spec.md`; 0 added, removed or renamed). No warnings.
- `--compare-synced` against the saved rehearsal JSON: `passed`, no divergent paths. The active change has no working copy. `validate --specs --strict`: 29 passed, 0 failed.
- Links: the archived change has no relative Markdown links, and nothing outside it links to the retired active path; no rewrites.
- Roadmap: standalone change, no origin item, so no Done Status entry. No strategic follow-up arises from the delivery. Review's CR1-4 (stale `action-framework-conversion` inventory rows K141 and T297) stays routed to that roadmap's owner; completion writes no roadmap.
- Paseo workspace `wks_3c679ca7e220962c` is retained.

## Completion: pre-integration gate (step 11)

- T (`aa3ed0a89`) is an ancestor of the completion tip, so the integrated tree I is the completion tip's tree `e1ea2960ef2b34684287130f21999567d3efbe34` (checked as a throwaway two-parent commit with no ref). X, the practice archive's checked tree, is `6675dc9e37036ab40b18b8e5ec5e362dd9017aea`.
- `./osgk integration-check run --ref <throwaway> --practice <saved JSON>`: `pre-integration check: reused from 6675dc9e37036ab40b18b8e5ec5e362dd9017aea`; I `e1ea2960…`, T declaration digest `a614c071…fb74a`, reason `only-evidence-differs`. A reuse, not a fresh pass. T and the declarations are unchanged and the change branch adds no declaration of its own.
- Used-packet drift: no packet used (`improvements/` had none for this objective). T has not moved since the planning base.
