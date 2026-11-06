# Evidence: add-caller-branch-prefixes

## 1.1 validateBranchPrefix and branchPrefix parameters

- Command: `node --test tests/governed-workspace.test.mjs`. Result: 26 pass, 0 fail, 1 skipped (existing win32-only test).
- New cases: accepted `job` prefix, mismatch naming `job/x`, unchanged `change/x` default error, and the unsafe-value table (Automated Evidence 1, 2, 3 library part).

## 1.2 paseo-workspace.mjs --branch-prefix

- Command: `node --test tests/governed-workspace.test.mjs`. Result: 27 pass, 0 fail.
- New CLI case: `--verify-session --branch-prefix job` in a `job/x` checkout reports `ready-for-scaffold` with branch `job/x`. `--apply --branch-prefix a/b` exits 1 with `Unsafe --branch-prefix`, with the launcher `/must-not-run` never called and `git for-each-ref` unchanged.
- `harness-workspaces.md` diff adds only the one sentence (plus a blank line).

## 2.1 validateEligiblePrefix and --eligible-prefix parsing

- Command: `node --test tests/branch-cleanup.test.mjs`. Result: 4 pass, 0 fail.
- Extended "cleanup bounds selectors, families and local-only mode" covers extra-prefix eligibility, repeat and de-duplication, other keys still single-use, and refusal of `job`, `job//`, `a//b/`, `archive/`, `archive/x/` and other unsafe values. `eligibleBranch('archive/a', ['archive/'])` is false (Automated Evidence 5 parse part).
- Limitation: `-a/` is refused by the existing leading-dash value check ("missing cleanup value") before `validateEligiblePrefix` runs; it is still refused.

## 2.2 Production cleanup fixture with a declared family

- Command: `node --test tests/branch-cleanup.test.mjs`. Result: 4 pass, 0 fail.
- Added to the production fixture (reusing its release file, `PASEO_CLI` stub and `gh` stub): contained `job/x` and `job/x2`, contained `project/y`, unmerged `job/z`.
  - Without the option, `job/x` is retained as "excluded branch" and its ref remains.
  - With `--eligible-prefix job/`: `job/x` is removed under `--branch`; `job/x2` is removed under `--sweep`; `project/y` stays excluded (absent from the sweep, ref kept, `--branch` reports "excluded branch"); `job/z` is retained as "not contained" under both modes (Automated Evidence 4, 5 retention part).

## 2.3 branch-cleanup documentation

- `git diff` of `operations-and-handoffs.md` adds only the one sentence to the `branch-cleanup` step. `./osgk branch-cleanup --help` shows `--eligible-prefix` in Usage and a line saying it only adds eligibility.

## 3.1 integrate --eligible-prefix parsing and pass-through

- Command: `node --test tests/default-branch-integration.test.mjs`. Result: 10 pass, 0 fail.
- Parse cases: no option leaves `eligiblePrefixes` undefined; accepted, repeated and de-duplicated values; refusal of `job`, `job//`, `archive/`, `archive/x/`, `a b/`, `a..b/`, `-a/` and a missing value.
- `grep -rn eligiblePrefix .openspec-kit` outside `branch-cleanup.mjs` shows only the parse in `integrate.mjs` and the two `cleanupBranches` calls (post-publication and already-integrated). No other use.

## 3.2 integrate job/x fixture

- Command: `node --test tests/default-branch-integration.test.mjs`. Result: 11 pass, 0 fail.
- New test uses a local bare remote with the existing `git`/`gh`/`paseo` stub pattern and an owner release file. Without the option, `job/x` integrates (`integrated`) and cleanup retains it as "excluded branch", with its worktree left. With `--eligible-prefix job/`, `job/y` integrates (`integrated`) and cleanup removes it and its worktree. `--eligible-prefix archive/` stops before any publication (`publication: not-attempted`) (Automated Evidence 6).

## 3.3 integrate documentation

- `git diff` of `operations-and-handoffs.md` adds only the `[--eligible-prefix <prefix/> ...]` option to the `integrate` invocation block and one sentence after it.

## 4.1 Full suite and strict validation

- Command: `node --test $(node -e "import('./scripts/test-inventory.mjs').then(m=>console.log(m.ALL_TEST_FILES.join(' ')))")`. Result: 386 tests, 383 pass, 2 skipped (existing platform skips), 1 fail.
- The one failure is the file `tests/agent-action-runtime.test.mjs`. It fails to load: `Cannot find package '@earendil-works/pi-coding-agent'`, which is not installed in this worktree. This is an environment gap, not a result of this change.
  - Diagnosis: with the globally installed package temporarily linked into the git-excluded `node_modules` (removed afterwards), the file loads and 11 of 128 tests fail (37, 68, 72, 76, 79, 82, 87 among them).
  - Baseline: an unmodified export of the plan commit `cb4fd8a1` with the same link gives the identical result (128 tests, 117 pass, 11 fail, same test names). So the failures exist without this change.
  - Limitation: the task's "all pass" is not met for this file. The file exercises the Pi SDK and none of its inputs (`paseo-workspace`, cleanup, integrate) are touched here. Change Review should treat it as a pre-existing, environment-dependent failure.
- Command: `openspec validate add-caller-branch-prefixes --strict`. Result: `Change 'add-caller-branch-prefixes' is valid`.
- Mapping to Automated Evidence:
  - 1, 2, 3: `tests/governed-workspace.test.mjs` (27 pass): library accept/mismatch/default cases, unsafe-value table, and the CLI case (`--verify-session --branch-prefix job` gives `ready-for-scaffold`; `a/b` refused with launcher uncalled and refs unchanged). Task 1.1, 1.2.
  - 4, 5: `tests/branch-cleanup.test.mjs` (4 pass): tasks 2.1, 2.2.
  - 6: `tests/default-branch-integration.test.mjs` (11 pass): tasks 3.1, 3.2. Integrate's early refusal of an unsafe prefix is shown by the parse cases and the `archive/` run (`publication: not-attempted`).
  - 7: the suite result and strict validation above.

## 4.2 Return items for the requester (dagster-etl `add-change-job-git-workflow`)

- **Delivery commit:** the `execute:` working commit on `change/add-caller-branch-prefixes`. Its hash cannot be written into the commit itself; read it with `git log -1 --format=%H` on that branch, or from the delivery handoff packet. No kit release or version exists yet; that follows Change Complete and normal publication.
- **Option names:**
  - `paseo-workspace.mjs --branch-prefix <segment>` (default `change`).
  - `./osgk branch-cleanup --eligible-prefix <prefix/>` (repeatable).
  - `./osgk integrate --eligible-prefix <prefix/>` (repeatable; passed only to post-publication cleanup).
- **Item 3 departure:** the request said `integrate` needed no change. It gains `--eligible-prefix` because without it integrate still reports `integrated` but always keeps a merged `job/*` branch as "excluded branch", so the caller would need a second `branch-cleanup` call with its own release evidence. With the option, one integrate call cleans up using integrate's own release evidence. (An earlier draft said integrate would report `partial`; that was wrong and was corrected in Plan Review round 1.)
- **Removal conditions unchanged:** a declared family is removed only with exact release evidence (`--release-file`/`--operation-id`, or integrate's same-operation release), a contained tip, and a branch with no Paseo workspace. Unmerged, current, primary or Paseo-held branches are retained. `archive` prefixes are refused and the default branch is never selected.
- **Upgrade command**, quoted from `.openspec-kit/docs/install-or-upgrade.md` ("Normal upgrade", run from the installed project root):
  - Bash: `./osgk upgrade`
  - Windows PowerShell: `.\osgk.cmd upgrade`
  - When the launcher is unavailable, the same file gives `node "$tmp/.openspec-kit/bin/osgk-updater.mjs" upgrade --target /absolute/path/to/project`.
  - The installation itself is out of scope for this change.

## Same-context rewrite (execution-owned reconciliation)

Reader: an operator or agent running the helpers. Targets and outcomes:

- `operations-and-handoffs.md`, `branch-cleanup` step sentence: materially simplified. One long clause chain became three short sentences, with the same conditions (`archive` refused, default never selected, every retention guard including exact release evidence and Paseo-held retention).
- `operations-and-handoffs.md`, `integrate` invocation sentence: substantially retained. It is one short sentence, and the option name and "post-publication cleanup only" are the required precision.
- `harness-workspaces.md` provisioning sentence: substantially retained. A shorter version would drop the governed-workflows condition or the `change/` default, both of which are meaning.
- Help strings (`CLEANUP_HELP`, `INTEGRATE_HELP`): substantially retained. Each is one line naming the option and its limit; the option names and flags are required tokens.

No possible meaning change was found, so nothing returns to Change Update.

## Pre-integration check (step 11)

`./osgk integration-check run --json` on the staged delivery (before this record was added):

- status: `pass`, exit code 0, duration 189585 ms
- treeId: `9f42eb02b550872faf8421689bfd6fb2acdf957f`
- declarationDigest: `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
- command: `node scripts/pre-integration-check.mjs` (mode=full, base `7ec17ca136954660ef4b94a90b1f26ef2f712cd7`); the run reported 532 tests, 530 pass, 0 fail, 2 skipped
- reason: null

The staged tree has since changed only by the rewritten `branch-cleanup` documentation sentence above and this record, neither of which is exercised by tests; strict validation and the whitespace check below are re-run after them.

## Completion: practice archive (step 5)

- Standalone change, no recorded roadmap origin: roadmap Done Status edit is a no-op; no roadmap file written.
- A = `1385159ebd39ccb995f8a9776587a4a21a0e0f22`; T = `7ec17ca136954660ef4b94a90b1f26ef2f712cd7` (main = origin/main).
- Command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change add-caller-branch-prefixes --target-ref 7ec17ca1 --run-integration-check --json`. Result: `passed`; whitespace checks clean, no findings.
- specCombination: passed for `openspec/specs/default-branch-integration/spec.md` (`bdb2bba60e44d78d49c661c6c6a05f113a36f59f1b9339a5a5ef3a26e6e176ec`) and `openspec/specs/governed-work/spec.md` (`dedae244944c165ac185580f76ea2086679bc65c0a3cb72bf58d4a38876352c2`).
- integrationCheck: `pass`, checked treeId `97571ef1297b55562f6d786828ab0ecaa14393bf`, T commit `7ec17ca1`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, `node scripts/pre-integration-check.mjs` mode=full, 532 tests, 530 pass, 0 fail, 2 skipped.

## Completion: archive and validation (steps 6-9)

- Command: `node .openspec-kit/bin/openspec-native.mjs archive add-caller-branch-prefixes --json --yes`. Result: archived as `openspec/changes/archive/2026-11-06-add-caller-branch-prefixes`; specs updated: added 2, modified 1, removed 0, renamed 0; no warnings.
- `--compare-synced` against the saved passing rehearsal: `passed`, no divergent paths.
- Accepted specs changed: `openspec/specs/default-branch-integration/spec.md` and `openspec/specs/governed-work/spec.md`. The active change no longer exists; it is present only at the archive path.
- Links: the change held no repository-relative Markdown links that the move affected, and no outside file linked to the active path. No rewrites were needed.
- Roadmap: standalone change, no roadmap write and no material strategic follow-up. No Roadmap Develop handoff.
- Paseo workspace: retained by default (not archived here).

## Completion: pre-integration check on integrated tree (step 11)

- T `7ec17ca1` is an ancestor of C `6649ec2e`, so the integrated tree I equals C's tree. Step 5's checked tree X was `97571ef1297b55562f6d786828ab0ecaa14393bf`.
- `./osgk integration-check run --ref <throwaway two-parent commit of T and C>` on I `804293efb9167a935aa7369b3d250fdabdd18cb9`: status `pass`. T and C declare the same check.
- Later evidence appends (this section) change only this record.
