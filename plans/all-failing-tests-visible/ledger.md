# Plan ledger: all-failing-tests-visible

---

entry: 1
kind: approval
record: plan-ledger
plan: all-failing-tests-visible
action: planning
route: plan written
date: 2026-12-14
session: 56692bf1-5ca7-42f0-b138-62f3b1989c37
authority: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES
base: f19a11811
summary: Show every failing test across delivery, merge, and release checks
approved: what is wanted
checked: 2026-12-14T17:12:29.179Z
recorded: 2026-12-14T17:12:41.153Z


## Approved
What is wanted: the item all-failing-tests-visible, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible on its branch, strengthens rather than weakens check diagnostics, and any mistake is caught immediately by tests.
- Openness: low: Bounded defect fixes with clear expected outputs: report all failing test names across delivery/merge/release checks, print wake time on normal delivery-review start, and relax one prose pin.
- Reach: middle: Touches a few shared check, release, and delivery-review surfaces that every change and release uses.

### Item 1 of 3: Show every failing test across delivery, merge, and release checks

- Capability: review (existing), distribution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: makes every failing test visible in one mechanical check run instead of hiding earlier failures behind tail truncation.
- distribution: gives release checks the same full failing-test visibility as delivery and merge checks.
- sessions: shows when a background delivery check will next be read at the normal delivery-review entry point.
- Objective: Cost and Owner's time: stops multi-round convergence loops caused by hidden test failures and stale prose test pins.

**Why**

When a project or release check fails, the kit prints only the tail of the log, hiding earlier failures and forcing multiple seven-minute full-suite rounds to discover them one by one. Normal delivery-review starts also omit when the background check will next be read.

**What changes**

- Delivery, merge, and release checks report every failing test name with its file and first diagnostic lines across both supported test output formats, rather than truncating to the tail of the log.
- Incomplete, truncated, or unrecognised check output is explicitly flagged instead of presented as a complete failure list.
- Starting a delivery review prints when the background check will next be read, matching the explicit check-status command.
- The stale exact-prose regex test pin left from trimming record templates is relaxed to check structure instead of wording.

**Why this is the least that does it**

Fixing failing-test visibility across delivery, merge, and release checks together with the adjacent wake-time notice and stale prose pin immediately ends one-by-one convergence loops without waiting for the larger verification-integrity overhaul.

**You will see**

- A failing delivery, merge, or release check with multiple failures across several files listing every failing test name and diagnostic in one run.
- Starting a delivery review while a background check is running showing when the next check read is scheduled.
- The project test suite passing with the relaxed template-record structure test.

**Not included**

- The remaining verification-integrity blind spots (proof-expectation parsing, cumulative correction reuse, review overlap, and real-topology live trials), which stay in `verification-integrity`.
- Execution-findings round counting, which is already being fixed in `simple-revision-no-extra-stop`.
- Refactoring test suites to run in memory, which stays in `kit-logic-testable-in-memory`.

### Item 2 of 3: Codify code-design and test-separation standards for all hosted projects

- Capability: review (existing)
- Depends on: nothing

**Contributes to**

- review: gives plan and delivery reviews enforceable code-design and test-separation rules so coupling and duplication are caught before merge.
- Objective: Self-improvement and Cost: keeps govkit and every hosted project modular, cheap to change, and free of brittle cross-file test cascades.

**Why**

Govkit has no code-design standard beyond one sentence on plain functions in the testing standard. Recent rework and historical reviews show repeated defects from duplicated state or format owners and integration tests that pin unrelated prose or layout.

**What changes**

- Add a shipped code-design standard alongside the testing standard for govkit and all hosted projects, covering single-owner boundaries, functional core with imperative shell, narrow explicit contracts, and incremental seam extraction.
- Tighten the testing standard so unit tests own a module's exact output or layout while integration tests assert only their own workflow contract and never another module's incidental prose or blank lines.
- Define clear review triggers for duplicated boundaries, oversized mixed-concern functions, and brittle cross-module test pins so plan review and delivery review settle them as findings.
- Base the lightweight minimum-viable standard on comprehensive research across coding/architectural/design and TDD best practices, how agentic frameworks keep agents aligned during planning and implementation review, and a concrete investigation of `dagster-etl` to understand what contributed to its worse structural/test problems and how govkit can prevent them in future hosted projects.

**You will see**

- A shipped code-design standard readable via the kit's standard command and included in hosted project releases.
- Updated testing standard text enforcing contract-only integration tests without growing kit text beyond approved limits.
- Plan and delivery reviews checking new and changed code and tests against the standard.

**Not included**

- Refactoring govkit's own existing modules and slow tests, which stays in `kit-logic-testable-in-memory`.
- Static dependency-graph or complexity-linter tooling beyond existing checks.

### Item 3 of 3: The kit's decisions are tested in memory; real git only where needed

- Capability: review (existing)
- Depends on: small-tests-by-default, item 2

**Contributes to**

- review: the check stays short as the kit grows, because most tests run in memory and each decision or format boundary has one owner.
- Objective: Cost and Self-improvement: a clean, modular kit that is cheaper to change, faster to check, and less prone to cross-file regressions.

**Why**

Most of the kit's logic is mixed with file and git work in large functions and duplicated across module boundaries, so even a test of one decision has to build a scratch repository. Over half the cases in the six slowest files test pure decisions a plain function could answer in milliseconds.

**What changes**

- The kit's pure decisions and formatters (routing, draft rendering, hand-over packets, completion reports, and check/review decisions) are plain functions with file and git work at the edges.
- Duplicated boundaries found in recent audits (such as separate draft builders, three close-after-filing paths, and repeated check-reuse notices) are collapsed to one owner per concern.
- Pure-decision tests in the slowest suites run in memory; tests with a real repository remain only for merges, branches, worktrees, and clones.
- The work proceeds seam by seam, starting with the highest-payoff packet, draft, report, and routing seams, while the kit behaves exactly as before.

**You will see**

- The project check time falling significantly in the delivery report, with far fewer tests creating scratch git repositories.
- Single-owner modules for draft rendering, hand-over packets, completion reports, and check/filing boundaries, with no change in what the kit does or prints.

**Not included**

- A big-bang rewrite of the whole kit in one change.
- Hosted projects' own codebases (covered by their own items once the standard and pattern are proven here).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. project-check-ran-493-9-s-against-the-36-20261214 · for review · Project check ran 493.9 s against the 360 s expected time

What I propose for the others:

- review:
- - Taken up by all-failing-tests-visible: show-all-failing-test-names-in-the-mecha-20261214 (includes merged release-when-the-kit-s-check-fails-name-20261208).
- - Taken up by code-design-and-test-separation-standard: code-test-separation-principles-and-temp-20261214 (alongside new capability follow-ups a-code-design-standard-ownership-of-stat-20261207 and record-refactoring-and-code-design-princ-20261214).
- - Left open (different scope): start-independent-delivery-review-only-w-20261214 (belongs with verification-integrity), the-correction-evidence-guard-red-for-du-20261213, avoid-crediting-unrelated-test-count-cha-20261212, a-change-that-the-plan-says-must-merge-a-20261208, for-simple-work-of-a-few-lines-with-a-co-20261207.
- - Offered follow-up project-check-ran-493-9-s-against-the-36-20261214 belongs to in-progress simple-revision-no-extra-stop; left for that change's acceptance.
- distribution:
- - release-when-the-kit-s-check-fails-name-20261208 is already merged into show-all-failing-test-names-in-the-mecha-20261214 (taken up by all-failing-tests-visible).
- - All other 16 open distribution follow-ups (move-helper, govkit.yaml keys, Windows approval, audit paths, update-all) are unrelated to check failure visibility and left open.
- sessions:
- - Taken up by all-failing-tests-visible: the-normal-delivery-review-start-should-20261214.
- - All other 12 open sessions follow-ups (check-lock Atomics.wait, independent intake, Paseo workspace/heartbeat/launcher issues) are unrelated and left open.
- new capability (adjacent follow-ups checked):
- - Taken up by all-failing-tests-visible: relax-the-exact-prose-regex-pin-in-tests-20261214.
- - Taken up by kit-logic-testable-in-memory: the-close-after-a-filing-exists-in-three-20261214, the-sentence-that-says-a-check-is-reused-20261214.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Show every failing test across delivery, merge, and release checks (all-failing-tests-visible); item 2, Codify code-design and test-separation standards for all hosted projects (code-design-and-test-separation-standard); item 3, The kit's decisions are tested in memory; real git only where needed (kit-logic-testable-in-memory).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: 1. Start `all-failing-tests-visible` immediately (zero dependencies, fixes multi-round check convergence).
2. Next: `starts-show-only-what-is-needed` (already ready; biggest immediate token-usage cut).
3. Then: `code-design-and-test-separation-standard` (sets enforceable code/test separation rules).
4. Then: `kit-logic-testable-in-memory` (depends on `code-design-and-test-separation-standard`; refactors duplicated seams and cuts test suite runtime).
5. Later: `verification-integrity` and a model-selection cost-tuning item.
The owner prioritized fixing failing-test visibility ASAP, cutting usage without degrading governance, and establishing clean code/test separation before refactoring.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- check-lock-mjs-s-treestate-and-stopowned-20261214 · `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- the-audit-inventories-still-cite-the-old-20261212 · The audit inventories still cite the old kit's paths, which no longer exist (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- no-released-text-describes-the-keys-of-c-20261209 · No released text describes the keys of `check` in `govkit.yaml`: the default settings file points to `govkit/design.md`, which does not name them, and `govkit/docs/` is not released (open when the Meaning was checked)
- a-project-s-govkit-yaml-accepts-rules-fo-20261209 · A project's govkit.yaml accepts rules for an action that does not exist, so a typo in an action's name is never reported (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-skill-md-error-table-row-for-check-r-20261208 · The SKILL.md error-table row for `check-refused` does not list the "neither finished nor parked" and "called finished" refusals, and the `unreadable-spec` row omits headings, repeated titles and scenarios outside a requirement (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- windows-change-approval-does-not-recogni-20261207 · Windows change approval does not recognise govkit changes (open when the Meaning was checked)
- project-check-runs-without-installed-dep-20261207 · Project check runs without installed dependencies; say so (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups filed by the move are labelled 'seen in direct work' (open when the Meaning was checked)
- a-project-updated-to-a-release-that-know-20261207 · A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys (open when the Meaning was checked)
- a-change-to-the-move-helper-landed-while-20261207 · A change to the move helper landed while another project's move was in flight and changed what that move needs; improvements the owner approved were left out while the report said all were done (open when the Meaning was checked)
- when-the-fifth-project-has-moved-from-th-20261206 · When the fifth project has moved from the old kit, remove the move skill's folder, its tests and the requirement that describes the move (open when the Meaning was checked)
- the-project-settings-reader-has-no-test-20261206 · The project settings reader has no test of its own (open when the Meaning was checked)
- the-move-s-survey-could-list-every-place-20261206 · The move's survey could list every place that names a path under `openspec/`, `roadmaps/` or `improvements/`, and names of the old kit in capitals (open when the Meaning was checked)
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move from the old kit carries a project's old model choices into its govkit settings (open when the Meaning was checked)
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs now import each other (open when the Meaning was checked)
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it already did when a later step fails (after the branch commit, the records or some renames), unlike `apply` (open when the Meaning was checked)
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent, not only a change with one (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: all-failing-tests-visible
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 4db370eca
summary: Shared failure formatter and root-relative failure paths
task: 1
outcome: done
worker: tasks-20261214171301 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/proof-results.mjs`: pass `root` through `withLine` into `relativeTo(file, root)` for both TAP and spec inventories; add exported `formatFailureInventory(output, {exit, root, truncated})` listing each failing test name, file, line and first diagnostic lines for both formats, explicitly flagging incomplete, truncated and unrecognised output, with a short fallback tail when no failing test names are extracted.
- `tests/govkit/delivery-results.test.mjs`: add tests for root-relative path stripping in TAP and spec inventories, complete multi-file failure formatting for both formats, and explicit incomplete, truncated and unrecognised flags with fallback tails.

## Proof observed
- Command: node --test tests/govkit/delivery-results.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: evidence
record: plan-ledger
plan: all-failing-tests-visible
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 4db370eca
summary: Full failure reporting in merge and release checks
task: 2
outcome: done
worker: tasks-20261214171424 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/check-lock.mjs`: `runProjectCheck` now returns `exit` and `truncated` (`ENOBUFS`), and exports `formatProjectCheckFailure(result, root)` backed by `formatFailureInventory`.
- `govkit/bin/lib/integrate.mjs`: `buildMerge` check-failed reporting uses `formatProjectCheckFailure(r, dir)` instead of a 20-line tail; removed the now-unused local `tail`.
- `govkit/bin/lib/release.mjs`: `release` check-failed reporting uses `formatProjectCheckFailure(r, repo)`; removed the now-unused local `tail`.
- `tests/govkit/integrate.test.mjs`: added coverage that a failing merge check with two failing tests reports both names and diagnostics, and that unrecognised and incomplete TAP output are flagged.
- `tests/govkit/release.test.mjs`: added matching coverage for a failing release check with two failing tests, unrecognised output and incomplete TAP output.

## Proof observed
- Command: node --test tests/govkit/integrate.test.mjs tests/govkit/release.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: all-failing-tests-visible
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 4db370eca
summary: Full failure reporting and normal-start wake time in delivery checks
task: 3
outcome: done
worker: tasks-20261214171523 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/verification-run.mjs`: persist an optional `wakeupAt` ISO timestamp alongside `wakeupIds` on the run record, expose it from `wakeupIds`, and clear it when the wake-up ids are cleared.
- `govkit/bin/lib/deliver.mjs`: use `formatFailureInventory` for project-check failures, `runProofSpec` failures and `worktreeProof` failures, preserving incomplete, truncated and unrecognised output flags; pass the snapshot run root to `saveDiagnostics` and inventory formatting; store `wake.times[0]` as `wakeupAt` in `initiateCheck`; include `the next check is at <wakeupAt>` in `pendingCheck` when present.
- `tests/govkit/deliver.test.mjs`: updated failure assertions for the full failure inventory, including failing-test names, diagnostics, incomplete and truncated flags.
- `tests/govkit/delivery-run.test.mjs`: added coverage that a normal delivery-review start while a background check runs prints `the next check is at <ISO>` and keeps `wakeupAt` on the run record.

## Proof observed
- Command: node --test tests/govkit/deliver.test.mjs tests/govkit/delivery-run.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: all-failing-tests-visible
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 4db370eca
summary: Relaxed the stale exact-prose regex pin in tests/govkit/records.test.mjs to a structural instruction-line check.
task: 4
outcome: done
worker: tasks-20261214172135 · deepseek/deepseek-flash

## Done
Replaced the exact-prose regex assertion on `## Are the stated risks true, and what was left out?` in tests/govkit/records.test.mjs with a structural match `/## Are the stated risks true, and what was left out\?\n> \S/` checking the heading is followed by a non-empty instruction line. Other assertions in the test are unchanged.

## Proof observed
- Command: node --test tests/govkit/records.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
