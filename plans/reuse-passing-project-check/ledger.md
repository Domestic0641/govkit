# Plan ledger: reuse-passing-project-check

---

entry: 1
kind: approval
record: plan-ledger
plan: reuse-passing-project-check
action: planning
route: plan written
date: 2026-12-14
session: 1e041549-bd11-48e2-bbcd-4bb2f29456c2
authority: yes
base: b78335112
summary: Reuse passing project checks across re-checks, record updates, and merges
approved: what is wanted
checked: 2026-12-14T18:29:54.074Z
recorded: 2026-12-14T18:30:15.656Z


## Approved
What is wanted: the item reuse-passing-project-check, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible on its branch, preserves all check-authenticity and ownership guards, and any regression is caught immediately by tests.
- Openness: low: Three bounded defect fixes with clear expected behavior under existing review R4 and sessions R12.
- Reach: middle: Touches shared delivery-review, completion, and verification-run modules used by every change.

### Item 1 of 1: Reuse passing project checks across re-checks, record updates, and merges

- Capability: review (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: enforces that the project check runs once for unchanged code across in-context re-checks, ledger-only planning updates, and merge.
- sessions: lets a stale owned background check be safely stopped and invalidated when newer inputs or a fresh check are requested.
- Objective: Cost and Owner's time: cuts repeated seven-minute full-suite waits by 50–75% on every change immediately.

**Why**

A small change currently runs the seven-minute full test suite multiple times unnecessarily: a short re-check omits the mechanical check so merge re-runs the whole suite, a ledger-only planning commit invalidates the project check key, and a stale active background run cannot be cancelled when new commits land.

**What changes**

- An in-context delivery re-check preserves the passing mechanical check in the ledger so completion and merge reuse it instead of re-running the full project check on unchanged code.
- A ledger-only planning commit that does not change the code, plan content, settings, or default branch reuses the existing passing project check instead of invalidating it.
- When a background delivery check is running on stale inputs (or a fresh check is explicitly requested), an owned live run is safely stopped, marked invalidated, and replaced by the new run; unowned or uncertain runs stay blocked.

**Why this is the least that does it**

Fixing all three reuse breaks together eliminates the 2–5× redundant full-suite runs on every change without waiting for the larger verification-integrity overhaul or rewriting the test suite.

**You will see**

- Completing a change after an in-context delivery re-check merges immediately without re-running the seven-minute project check.
- Updating only a plan's ledger or item records reuses the passing project check on the next delivery review.
- Requesting a delivery check after a new commit (or with `--fresh`) stops a stale owned background run and starts the new check immediately.

**Not included**

- Refactoring the test suite to run in memory (stays in `kit-logic-testable-in-memory` after `code-design-and-test-separation-standard`).
- Independent re-review policy, seam-test standards, and live trials (stay in `verification-integrity`).
- Automatic in-place execution and scoped owner waivers (stay in `automatic-in-place`).

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

Offered, waiting for your word:

1. project-check-ran-493-9-s-against-the-36-20261214 · for review · Project check ran 493.9 s against the 360 s expected time
2. populate-code-onto-and-inputs-on-reused-20261214 · for review · Populate code, onto, and inputs on reused background delivery checks in deliver.mjs
3. allow-govkit-to-recover-or-clear-a-deliv-20261214 · for review · Allow govkit to recover or clear a delivery check orphaned by a server restart

What I propose for the others:

- the-background-capable-path-treats-a-ter-20261214: left open (foreground-to-background adoption is separate from stale active-run cancellation).
- allow-govkit-to-recover-or-clear-a-deliv-20261214: left offered (orphaned uncertain run recovery stays separate; uncertain/unowned runs remain blocked).

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Reuse passing project checks across re-checks, record updates, and merges (reuse-passing-project-check).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan and build `reuse-passing-project-check` immediately (depends on nothing); then proceed to `code-design-and-test-separation-standard` -> `kit-logic-testable-in-memory`.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- check-lock-mjs-s-treestate-and-stopowned-20261214 · `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: reuse-passing-project-check
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: e52a09afe
summary: Preserved Proofs run and Mechanical check in delivery-review short re-check entries and made completion reuse the recorded passing project check.
task: 1
outcome: done
worker: tasks-20261214183036 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/record-cmd.mjs`: kept `## Proofs run` and `## Mechanical check` in delivery-review short re-check entries via `recheckText`, split short-review detection into plan-review and delivery-review forms, and added `validateLedgerEntry` to validate delivery-review short re-checks alongside the existing plan-review short validation.
- `govkit/bin/lib/action.mjs`: applied `fillDelivery(text, dc)` to delivery-review short re-check drafts, and used `validateLedgerEntry` when validating routed entries.
- `tests/govkit/deliver.test.mjs`: updated the delivery re-check test to assert the preserved sections in both the draft and committed ledger entry.
- `tests/govkit/complete-clones-and-checks.test.mjs`: added a regression test showing completion and the merge reuse the passing project check recorded by the newest in-context delivery re-check without running it again.

## Proof observed
- Command: node --test --test-name-pattern="re-check|reuses.*project check" tests/govkit/deliver.test.mjs tests/govkit/complete-clones-and-checks.test.mjs
- Expected: passes (0 failed).
- Result: passed (3 tests, 0 failed).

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
plan: reuse-passing-project-check
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: e52a09afe
summary: Kept the simple-path review base at the earliest plan written commit with the current plan.md blob so ledger-only plan written commits reuse the passing project check, while plan.md changes move the base and invalidate it.
task: 2
outcome: done
worker: tasks-20261214183315 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: updated `reviewBase` so on the simple path, when the reviewed base is the newest `plan written` commit, it resolves to the oldest `plan written` commit for the target whose `plans/<name>/plan.md` blob matches the reviewed plan's blob; a changed plan.md has a new blob and therefore moves the base to the commit that wrote it.
- `tests/govkit/deliver.test.mjs`: imported `reviewBase` and added a simple-path regression test proving a ledger-only `plan written` commit keeps the same project input fingerprint and reuses the passing project check, while a plan.md content change moves `reviewBase` and runs the project check again.

## Proof observed
- Command: node --test --test-name-pattern="check is not run again|ledger-only" tests/govkit/deliver.test.mjs
- Expected: passes (0 failed).
- Result: passed (2 tests, 0 failed).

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
plan: reuse-passing-project-check
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: e52a09afe
summary: Added lock-protected run invalidation for stale inputs or --fresh, wired it into delivery check initiation, and added regression tests.
task: 3
outcome: done
worker: tasks-20261214183520 · deepseek/deepseek-flash

## Done
- govkit/bin/lib/verification-run.mjs: added `invalidate(repo, {name, inputs, fresh, host})` under the claim lock. It stops only a host-live owned tree through `host.stopTree(rec.child)`, marks the record `state: 'invalidated'` with `endedAt` only after `liveness(host, rec.child) === 'stopped'`, and returns blocked `uncertain` without replacing starting, uncertain, unowned or unproved runs.
- govkit/bin/lib/deliver.mjs: imported the invalidation path; `initiateCheck` now invalidates a running generation when its inputs differ or `fresh` is true. On a proved stop it clears the old wakeup timer and proceeds to claim and start the next generation; otherwise it returns the blocked uncertain pending response.
- tests/govkit/delivery-run.test.mjs: added regression tests for new inputs invalidating a stale owned running check, `--fresh` invalidating a running check, both proved-stop generations advancing, and unowned/unproved/uncertain runs staying blocked and never replaced.

## Proof observed
- Command: node --test --test-name-pattern="stale|fresh|invalidated|uncertain" tests/govkit/delivery-run.test.mjs
- Expected: passes (0 failed).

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
kind: delivery-review
record: plan-ledger
plan: reuse-passing-project-check
action: delivery-review
route: passed
date: 2026-12-14
session: 1e041549-bd11-48e2-bbcd-4bb2f29456c2
authority: none needed
base: 15a85fce2
summary: All 3 tasks delivered as planned; mechanical check and 1197 project tests passed with no findings.
reviewer: same context · model unknown


## Proofs run
- task 1 · `node --test --test-name-pattern="re-check|reuses.*project check" tests/govkit/deliver.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` · exit 0 · 10 s
    # Subtest: backgroundCheck: the prior check is forwarded, so a background run reuses unchanged proofs and the project check
    ok 3 - backgroundCheck: the prior check is forwarded, so a background run reuses unchanged proofs and the project check
      ---
      duration_ms: 3322.087804
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9920.463203
- task 2 · `node --test --test-name-pattern="check is not run again|ledger-only" tests/govkit/deliver.test.mjs` · exit 0 · 7.6 s
    # Subtest: ledger-only plan written commit on the simple path keeps the passing project check and its input fingerprint; a plan.md change invalidates it
    ok 2 - ledger-only plan written commit on the simple path keeps the passing project check and its input fingerprint; a plan.md change invalidates it
      ---
      duration_ms: 3485.968248
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7557.362526
- task 3 · `node --test --test-name-pattern="stale|fresh|invalidated|uncertain" tests/govkit/delivery-run.test.mjs` · exit 0 · 9.8 s
    # Subtest: invalidation: --fresh stops and invalidates an owned running check and starts a new generation
    ok 6 - invalidation: --fresh stops and invalidates an owned running check and starts a new generation
      ---
      duration_ms: 2092.861389
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9783.244595

## Mechanical check
- Reused: the code is unchanged since the check at 15a85fce2; not run again: the proofs of tasks 1, 2, 3 (--fresh runs everything again).
- Size: 7 files changed, +343 -26 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 404.9 s (expected 360 s)
    Time: 404.9 s in the run, against 360 s at growing; 1197 tests
    Test files over 150 s: none
- Ran long: the project's check took 404.9 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 0408718a53e4; task 2 7921eea62d41; task 3 f438017f5fc6
- Inputs: version 1 · project 6381c4d993943af243f8d3c18d3c5d5462de8985029e4ebc0947aca57c926a55 · proof 1 31db52e62351aa2920c4c5a77f7d2889388aae999355d178a1f520417a109965 · proof 2 890b93de298ab506900ef5174b5bf7f256b9f602bd828dc8d9b1d59380b17805 · proof 3 424954c262259d11a111f60a92498d417c3b328afe4ded40184151130b0c1357
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed
- Checked on: code e353601c11631c0f2e0f283226c08c3df8cd387c · default branch 882701bcebf57dd4cac1e8edfb697e2608437772 · project check passed
flags: none

## What was read and what the check flagged?
Read the mechanical check (run 0002-6f792841), the plan (`plans/reuse-passing-project-check/plan.md`), the 3 evidence entries in `plans/reuse-passing-project-check/ledger.md`, and the git diff (`e52a09afe..15a85fce2`) across all 7 changed files. The mechanical check passed all 3 task proofs and the full project check (1197 tests, 404.9 s), with `flags: none` (a ran-long follow-up was offered for 404.9 s vs 360 s expected).

## Is each task delivered as planned?
- Task 1: delivered as planned. `record-cmd.mjs` preserves `## Proofs run` and `## Mechanical check` on delivery-review short re-checks and validates them via `validateLedgerEntry`; `action.mjs` calls `fillDelivery(text, dc)` on delivery-review re-check drafts; `deliver.test.mjs` and `complete-clones-and-checks.test.mjs` prove re-check preservation and completion/merge reuse (proof exit 0, 3 passed).
- Task 2: delivered as planned. `deliver.mjs` stabilizes `reviewBase` on the simple path across ledger-only `plan written` commits with unchanged `plan.md` blob while moving the base when `plan.md` changes; `deliver.test.mjs` proves both cases (proof exit 0, 2 passed).
- Task 3: delivered as planned. `verification-run.mjs` adds lock-protected `invalidate` that stops only owned live trees, marks `invalidated` only after `liveness === 'stopped'`, and keeps `starting`/`uncertain`/unowned runs blocked; `deliver.mjs` invokes it in `initiateCheck` on stale inputs or `--fresh` and clears the old wakeup timer before starting a new generation; `delivery-run.test.mjs` proves stale, `--fresh`, and unowned/uncertain cases (proof exit 0, 6 passed).

## Did anything unplanned change?
No. All 7 changed files (`action.mjs`, `deliver.mjs`, `record-cmd.mjs`, `verification-run.mjs`, `complete-clones-and-checks.test.mjs`, `deliver.test.mjs`, `delivery-run.test.mjs`) are named by the tasks and `Parts affected`, and every edit stays inside its task's scope.

## Was every action taken covered by an approval?
none taken: compared evidence "Actions that needed a yes" (none across all 3 entries) against tasks' `Actions: none` and plan "Actions that need a yes" (`none`).

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Result matches only the item `reuse-passing-project-check` (re-check mechanical-check preservation, ledger-only simple-path base stability, and safe stale/`--fresh` owned run invalidation) and stays clear of everything in "Not included".
2. Tasks and `Parts affected` stayed inside the item.
3. Every changed file is in `Parts affected`, the ratings (`risk low, openness low, reach middle`) still hold, and no unnamed requirement is made untrue.

## Were the planned tests and documents made?
Yes. All planned regression tests in `deliver.test.mjs`, `complete-clones-and-checks.test.mjs`, and `delivery-run.test.mjs` were written and passed in the mechanical check. No documents were planned.

## What could be improved
none

## Findings
none

---

entry: 6
kind: completion
record: plan-ledger
plan: reuse-passing-project-check
action: completion
route: accepted
date: 2026-12-14
session: 1e041549-bd11-48e2-bbcd-4bb2f29456c2
authority: yes
base: 7a8858214
summary: accepted on the owner's yes to what is wanted: reuse-passing-project-check
outcome: accepted


## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: 7a8858214 (change/reuse-passing-project-check) into main
- Requirements: no change
- Items delivered: reuse-passing-project-check
