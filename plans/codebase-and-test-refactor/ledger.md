# Plan ledger: codebase-and-test-refactor

---

entry: 1
kind: plan-review
record: plan-ledger
plan: codebase-and-test-refactor
action: plan-review
route: findings
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 8c2c566ea
summary: Plan review of codebase-and-test-refactor: sound architecture and acyclicity strategy, with one finding on omitted tests/govkit/code-limits.txt write permissions for ratcheted files that grow.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Commit `8c2c566ea` (`change/codebase-and-test-refactor`). Read the full packet (`packet.1.md`, `packet.2.md`), including capability `review` purpose and requirements (`R1`–`R11`), item `untangle-bin-lib-cycles`, research question `#305`, the unapproved plan (Meaning and Tasks), and the code-design and testing standards. Beyond the printed inputs, read `govkit/rules/ratings.md`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, and independently inspected all 64 `govkit/bin/lib/*.mjs` files for static/dynamic imports, SCCs, `DRAFT_FILE` occurrences, and exact line counts of `session.mjs`, `usage.mjs`, and `govkit.mjs`. Nothing unapproved was read as approved.

## Do the tasks carry the whole meaning and nothing more?
- Tasks 1–4 cover all parts of the Meaning: consolidating `DRAFT_FILE` into `record-core.mjs`, breaking all four SCC1 back-edges, extracting the five lower-layer state modules (`ledger-state.mjs`, `follow-up-state.mjs`, `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`) and moving `planCostLine` to `usage.mjs`, decoupling `hand.mjs -> action.mjs` hooks, updating direct test imports, fixing multiline `specifiersOf`, and adding the acyclicity guard. Nothing outside `untangle-bin-lib-cycles` is included.
- Each task's Proof runs 1–5 focused `node --test` files (no full suite or long job). No task uses `Where: here`; Task 4's `Profile: cheap-executor` matches `ratings.md` for a small mechanical edit with a command-run proof.
- Gap found (see Findings): `tests/govkit/code-limits.txt` is omitted from `Parts affected` and from `Write:` in Tasks 1, 2, and 3, even though `govkit/bin/lib/session.mjs` (42/42 lines), `govkit/bin/lib/usage.mjs` (65/65 lines), and `govkit/bin/govkit.mjs` (217/217 lines) are already at their exact ratcheted caps and will grow when functions or wiring are added, causing `tests/govkit/code-boundaries.test.mjs` to fail.

## Are the Tests and Documentation sections sound?
- **Tests:** Sound. The planned structural acyclicity test and multiline `specifiersOf` fix in `tests/govkit/code-boundaries.test.mjs` protect the one-way import invariant (`code-design.md` Rule 5) via the cheapest faithful method (in-process static graph check in milliseconds, no repo or subprocess). Placing it in Task 4 after Tasks 1–3 break the cycles is necessary so earlier task proofs pass `code-boundaries.test.mjs`. Planned module boundaries keep pure `*-core.mjs` modules I/O-free and place I/O-bearing state helpers in non-core lower modules under the 400-line cap, satisfying `code-design.md` Rules 1–2 and `testing.md`.
- **Documentation:** Sound (`none`: internal library refactoring and structural test guard with no CLI, requirement, or workflow documentation changes).

## Are the stated risks true, and what was left out?
- **No dynamic `import()` cycles:** Verified against all 64 `govkit/bin/lib/*.mjs` files. The only `import(` occurrence is a string literal in `govkit/bin/lib/deliver.mjs:742` for a background worker subprocess, not an internal library cycle.
- **Exact SCCs and `DRAFT_FILE`:** Independently verified 64 modules, the exact 14-module SCC1 and 7-module SCC2, and the two `DRAFT_FILE` definitions in `record-core.mjs:17` and `items.mjs:18` (with consumers in `action.mjs` and `record-cmd.mjs`).
- **Consumer import breakage and 400-line cap on new modules:** Both risks and mitigations are accurate.
- **Left out:** The plan missed that moving functions/wiring into existing ratcheted files (`session.mjs`, `usage.mjs`, `govkit.mjs`) will exceed their current exact limits in `tests/govkit/code-limits.txt` (raised as a finding).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once `tests/govkit/code-limits.txt` is included in `Parts affected` and the affected tasks' `Write:` lists. The callee-first layering cleanly eliminates both SCCs, removes duplicated `DRAFT_FILE` ownership and top-level re-exports, enforces `code-design.md` Rule 5 mechanically, and keeps all `review` requirements (`R1`–`R11`) true without changing CLI behaviour.

## Is the plan's level right?
- **Risk: middle** — Agree. Reversible via git, and covered by tests, but refactoring imports and hook wiring across 21 library modules carries moderate risk of ESM initialization or export regressions.
- **Openness: low** — Agree. The target (zero cycles, single lower owners, acyclicity guard) is mechanical with one clear layering direction.
- **Reach: middle** — Agree. Touches 21 existing library modules, 5 new lower modules, `govkit.mjs`, and `tests/govkit/` (all internal to govkit with no requirement or external contract changes).
- **Level: review** — Right for middle risk, low openness, middle reach.

## What could be improved
none

## Findings
- [corrected] `tests/govkit/code-limits.txt` is omitted from `Parts affected` and from `Write:` in Tasks 1, 2, and 3, but moving `sessionNow` into `govkit/bin/lib/session.mjs` (currently 42/42 lines), `planCostLine` into `govkit/bin/lib/usage.mjs` (currently 65/65 lines), and hook wiring into `govkit/bin/govkit.mjs` (currently 217/217 lines) will exceed their ratcheted caps and fail `tests/govkit/code-boundaries.test.mjs` in each task's Proof · evidence: `wc -l` on `session.mjs` (42), `usage.mjs` (65), `govkit.mjs` (217) matches their exact limits in `tests/govkit/code-limits.txt:51,62,2` · touches: tasks · why: Added tests/govkit/code-limits.txt to Parts affected and to Write and steps in Tasks 1, 2, and 3

---

entry: 2
kind: plan-review
record: plan-ledger
plan: codebase-and-test-refactor
action: plan-review
route: passed
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 754d38b94
summary: Re-review passed: Parts affected and Tasks 1–3 now include tests/govkit/code-limits.txt for session.mjs, usage.mjs, and govkit.mjs, and Research relied on points to #306.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Read at `754d38b94`: re-review diff `8c2c566ea..754d38b94`, `plans/codebase-and-test-refactor/plan.md` at HEAD, research report `#306`, and `tests/govkit/code-limits.txt`. Read nothing unapproved as approved.

## Do the tasks carry the whole meaning and nothing more?
Checked the diff in `Parts affected` and Tasks 1–3. Entry 1's finding is resolved: `tests/govkit/code-limits.txt` is now listed in `Parts affected`, moved from `Read:` to `Write:` in Tasks 1 and 2, added to `Write:` in Task 3, and covered by explicit steps `1.15`, `2.11`, and `3.10` to update the ratcheted caps for `govkit/bin/lib/session.mjs`, `govkit/bin/lib/usage.mjs`, and `govkit/bin/govkit.mjs` (and any trimmed files) so each task's `code-boundaries.test.mjs` proof can pass. Everything else is unchanged since entry 1.

## Are the Tests and Documentation sections sound?
unchanged since entry 1

## Are the stated risks true, and what was left out?
unchanged since entry 1

## Can the tasks deliver the meaning and serve the purposes?
Checked the Meaning changes (`Parts affected` adding `tests/govkit/code-limits.txt` and `Evidence read`/`Research relied on` updating `#305` to `#306`): `#306` matches the inventory and consumer map relied on by the plan, and Tasks 1–3 now carry the `code-limits.txt` updates needed to keep `code-boundaries.test.mjs` green. Everything else is unchanged since entry 1.

## Is the plan's level right?
Adding `tests/govkit/code-limits.txt` updates for three ratcheted files does not change risk (middle), openness (low), or reach (middle); ratings and review level remain right.

## What could be improved
none

## Findings
- [note] `Risks and assumptions` lines 56–57 still reference `#305` while `Evidence read` and `Research relied on` were updated to `#306` · evidence: `plans/codebase-and-test-refactor/plan.md:56-57` · touches: meaning

---

entry: 3
kind: approval
record: plan-ledger
plan: codebase-and-test-refactor
action: planning
route: plan approved
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: Appprve
base: 7c1ee4a39
summary: Break all circular imports across `govkit/bin/lib/` (14 modules in SCC1 and 7 modules in SCC2) so every library module imports only lower-layer modules.
approved: meaning
checked: 2026-12-15T14:08:10.054Z
recorded: 2026-12-15T14:09:03.240Z


## Approved
The plan plans/codebase-and-test-refactor/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint cefebeff6d72; the plan at 7c1ee4a39).
## Shown to the owner
### How it will be built

- Break all circular imports across `govkit/bin/lib/` (14 modules in SCC1 and 7 modules in SCC2) so every library module imports only lower-layer modules.
- Consolidate the duplicated `DRAFT_FILE` regex into `govkit/bin/lib/record-core.mjs` and extract shared read-only plan-state, place/intake-state, and loop-host helpers into single lower-layer owners rather than re-exporting them through `action.mjs` or `complete.mjs`.
- Fix multiline import scanning in `tests/govkit/code-boundaries.test.mjs` and add a mechanical one-way import acyclicity test covering every `govkit/bin/lib/*.mjs` module.
- Existing CLI behaviour, governance rules, and requirements remain unchanged; splitting oversized modules and refactoring test helpers are left out (handled in later items).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Draft regex | `govkit/bin/lib/record-core.mjs`, `items.mjs`, `action.mjs` | Single `DRAFT_FILE` definition in `record-core.mjs`; `items.mjs` and `action.mjs` import it there |
| SCC1 cuts | `git-store.mjs`, `session.mjs`, `launch.mjs`, `models.mjs`, `ledger-state.mjs`, `follow-up-state.mjs`, `finding.mjs`, `follow-up.mjs`, `inputs.mjs`, `measure.mjs` | Cut `git-store -> install`, `models -> launch`, `inputs -> finding`, `inputs -> follow-up` |
| Lower state owners | `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`, `usage.mjs` | Own shared read-only plan queries, place/intake/draft helpers, loop-host state, and `planCostLine` |
| SCC2 layering | `deliver.mjs`, `record-cmd.mjs`, `hand.mjs`, `complete.mjs`, `level.mjs`, `loop.mjs`, `action.mjs`, `govkit.mjs` | Strict low-to-high imports (`deliver -> record-cmd -> hand -> complete -> level -> loop -> action`); lift/inject `autoStart` and `timedReviewRecovery` hooks |
| Acyclicity guard | `tests/govkit/code-boundaries.test.mjs` | Multiline `specifiersOf` scanner + Tarjan/DFS zero-cycle test over `govkit/bin/lib/*.mjs` |

### Simpler alternatives considered

- Re-exporting moved read-only queries from `action.mjs` to avoid updating test imports: rejected because the item explicitly requires single lower-layer owners instead of re-exports through top-level orchestrators, and keeping re-exports preserves the facade coupling.
- Adding the acyclicity test without fixing `specifiersOf`: rejected because the current line-bounded regex misses multiline `import`/`export ... from` clauses (`records.mjs:8`, `loop.mjs:24`) and would allow false negatives.

### Risks and assumptions

- Assumes: Static `import` and `export ... from` statements capture all internal `govkit/bin/lib/` edges, with no dynamic `import()` cycles (checked: research report `#305` inspected all 64 `govkit/bin/lib/*.mjs` files).
- Risk: Moving functions between modules could break a test or CLI caller that imports a moved symbol from `action.mjs`, `complete.mjs`, or `finding.mjs` → mitigated by updating every mapped consumer from research `#305` and running the focused tests for each touched area plus the full suite at delivery check.
- Risk: New lower modules could exceed the 400-line default cap in `tests/govkit/code-limits.txt` → mitigated by keeping each extracted module focused and running `tests/govkit/code-boundaries.test.mjs` on every task.

### The ratings

- Risk: middle: Refactors import graphs across 21 library modules (SCC1 and SCC2) and decouples hand/action hooks where ESM initialization or export regressions could affect CLI commands, though behaviour is preserved and covered by focused and full tests.
- Openness: low: Clear mechanical target: zero circular imports in govkit/bin/lib/, single lower owners for DRAFT_FILE and read-only plan-state queries, and a structural acyclicity guard.
- Reach: middle: Spans 21 existing library modules, 5 new lower state modules, govkit.mjs, code-boundaries.test.mjs, and direct test imports within govkit, with no requirement or external contract changes.

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised one point; what was done about it is below, and the plan above is the plan as it now stands.

1. Found: tests/govkit/code-limits.txt is omitted from Parts affected and from Write: in Tasks 1, 2, and 3, but moving sessionNow into govkit/bin/lib/session.mjs (currently 42/42 lines), planCostLine into govkit/bin/lib/usage.mjs (currently 65/65 lines), and hook wiring into govkit/bin/govkit.mjs (currently 217/217 lines) will exceed their ratcheted caps and fail tests/govkit/code-boundaries.test.mjs in each task's Proof
   Corrected: Added tests/govkit/code-limits.txt to Parts affected and to Write and steps in Tasks 1, 2, and 3

It also left one note for the build, which changes nothing you are asked to approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- do-not-mark-unchanged-earlier-tasks-evid-20261215 · Do not mark unchanged earlier tasks evidence-stale when a plan revision appends new tasks (open when the Meaning was checked)
- design-a-fast-slow-test-lane-split-and-p-20261215 · Design a fast/slow test lane split and path-based test selection under Growing to bring everyday check under 60 s (open when the Meaning was checked)
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- omit-full-research-reports-and-duplicate-20261214 · Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 4
kind: evidence
record: plan-ledger
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 67b7dfc90
summary: Consolidated DRAFT_FILE and broke the SCC1 import cycles with ledger-state and follow-up-state owners.
task: 1
outcome: done
worker: tasks-20261215140917 · deepseek/deepseek-flash

## Done
- Moved `DRAFT_FILE` to `record-core.mjs` and updated `items.mjs` and `action.mjs` to import it there.
- Pointed `git-store.mjs` at `install-core.mjs`.
- Moved `sessionNow` (and the Paseo invocation helpers it needs) into `session.mjs`; `launch.mjs` and `models.mjs` import it from there.
- Added `ledger-state.mjs` owning `readLedger` and `roundsSince`; added `follow-up-state.mjs` owning `followUpsOf`; updated `finding.mjs`, `follow-up.mjs`, `inputs.mjs`, `measure.mjs` and the named tests to import the lower owners.
- Updated `tests/govkit/code-limits.txt` for `session.mjs` and the other changed files.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/install.test.mjs` — 84 tests passed, 0 failed (`passed`).

## Differs from the task
Moved `paseoFor`, `onPath`, `run`, `runJson`, Paseo reason parsing and `LIMIT_MS` from `launch.mjs` to `session.mjs` with `sessionNow`, preventing a new `session`↔`launch` cycle; `launch.mjs` re-exports `paseoFor` for existing importers. Kept `finding.mjs` and `follow-up.mjs` re-exports for unlisted callers. Updated all changed file caps in `code-limits.txt` to their current line counts.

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
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 67b7dfc90
summary: Extracted lower-layer plan-state, place-state and loop-host owners, and moved planCostLine to usage.
task: 2
outcome: done
worker: tasks-20261215140917 · deepseek/deepseek-flash

## Done
- Added `plan-state.mjs` owning the shared read-only plan/approval/review queries, scenario rows, accepted completion lookups, approval filling and kit proof helper.
- Added `place-state.mjs` owning place creation/removal/workspace lines, continuation tokens, intake ownership, `currentPlannerHands`, `readyToPlan` and `draftPlan`.
- Added `loop-host.mjs` owning `fileStore`, its lock and `loopHostState`/`stopLoopHost`; moved `planCostLine` to `usage.mjs`.
- Repointed `action.mjs`, `complete.mjs`, `level.mjs`, `loop.mjs`, `deliver.mjs`, `record-cmd.mjs`, `hand.mjs` and the named tests to the lower owners; `action.mjs` keeps only the CLI entry exports needed by `govkit.mjs`.
- Updated `tests/govkit/code-limits.txt`.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/open.test.mjs tests/govkit/git-store.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs` — 102 tests passed, 0 failed (`passed`).

## Differs from the task
Moved supporting read-only helpers into `plan-state.mjs` with the named symbols so their owners stay lower-layer and `plan-state.mjs` stays under 400 lines: `configOf`, `approvalCommit`, `approvedPlan`, `approvedMeaning`, `reviewedSinceWritten`, `correctable`, `planItems`, `defaultName`, `hasApproval`, `intentSpec`, `intentCaps`, `simpleAsk` helpers and the private trailer/approval helpers (`refOf`, `standingPlan`, `writtenFirst`, `approvalsAt`, `noPlanApproval`). Moved `canStartPlanner` to `launch-core.mjs` so `place-state.mjs` does not import `hand.mjs`. Updated `deliver.mjs`, `record-cmd.mjs` and `hand.mjs` imports early to keep modules loadable. Updated caps to current line counts.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] Plan lines 56-57 still reference #305 while Evidence read and Research relied on were updated to #306 · evidence: plans/codebase-and-test-refactor/plan.md:56-57 · touches: meaning

---

entry: 6
kind: evidence
record: plan-ledger
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 67b7dfc90
summary: Broke the remaining SCC2 back-edges and decoupled hand orchestration hooks.
task: 3
outcome: done
worker: tasks-20261215140917 · deepseek/deepseek-flash

## Done
- Repointed `deliver.mjs`, `record-cmd.mjs` and `complete.mjs` imports to the lower owners (`plan-state`, `place-state`, `refusal`, `target-core`, `action-core`).
- Removed every `action.mjs`, `complete.mjs`, `level.mjs` and `loop.mjs` import from `hand.mjs`; added optional `autoStart` and `timedReviewRecovery` hooks to `hand`/`handCheck`.
- Exported wired `hand` and `handCheck` entry points from `action.mjs` using its `autoStart` and `timedReviewRecovery` implementations.
- Updated `govkit.mjs` and the named hand/loop tests to call the wired entry points.
- Updated `tests/govkit/code-limits.txt` to current line counts.

## Proof observed
`node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/deliver.test.mjs tests/govkit/loop.test.mjs` — 177 tests passed, 0 failed (`passed`); `code-boundaries.test.mjs` passed again (3/3) after the final cap update.

## Differs from the task
Tests call the wired `hand`/`handCheck` entry points exported by `action.mjs` instead of passing the hook objects directly. Updated all changed file caps in `code-limits.txt`, not only `govkit.mjs`.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 67b7dfc90
summary: Fixed multiline import/export scanning and added the library acyclicity guard in tests/govkit/code-boundaries.test.mjs.
task: 4
outcome: done
worker: tasks-20261215142527 · deepseek/deepseek-flash

## Done
Updated `specifiersOf` in `tests/govkit/code-boundaries.test.mjs` to scan multiline `import` and `export ... from` statements, so relative edges such as those in `records.mjs` and `loop.mjs` are included. Added the library acyclicity structural test over all `govkit/bin/lib/*.mjs` modules, reporting the cycle path on any self-loop or cyclic import component.

## Proof observed
- Command: node --test tests/govkit/code-boundaries.test.mjs
- Expected: passes with 0 failures and includes the new library acyclicity test.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: delivery-review
record: plan-ledger
plan: codebase-and-test-refactor
action: delivery-review
route: findings
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 8caaebc26
summary: Delivery review found two delivery defects causing 5 project-check test failures: missing DONE_IN_PLACE import in plan-state.mjs and stale sessionNow import in tests/govkit/launch.test.mjs.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/install.test.mjs` · exit 0 · 31.8 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 69 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 26.144947
      type: 'test'
      ...
    1..69
    # tests 85
    # suites 4
    # pass 85
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 31772.771077
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/open.test.mjs tests/govkit/git-store.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs` · exit 0 · 32.9 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 103 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 43.643045
      type: 'test'
      ...
    1..103
    # tests 103
    # suites 0
    # pass 103
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 32821.474663
- task 3 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/deliver.test.mjs tests/govkit/loop.test.mjs` · exit 0 · 47.1 s
    # Subtest: a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
    ok 178 - a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
      ---
      duration_ms: 80.922894
      type: 'test'
      ...
    1..178
    # tests 178
    # suites 0
    # pass 178
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 46999.783739
- task 4 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 4 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 27.542675
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 142.54096

## Mechanical check
- Size: 43 files changed, +1003 -812 lines
- Changed outside all task write scopes: govkit/bin/lib/launch-core.mjs
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): Moved `paseoFor`, `onPath`, `run`, `runJson`, Paseo reason parsing and `LIMIT_MS` from `launch.mjs` to `session.mjs` with `sessionNow`, preventing a new `session`↔`launch` cycle; `launch.mjs` re-exports `paseoFor` for existing importers. Kept `finding.mjs` and `follow-up.mjs` re-exports for unlisted callers. Updated all changed file caps in `code-limits.txt` to their current line counts., task 2 (entry 5): Moved supporting read-only helpers into `plan-state.mjs` with the named symbols so their owners stay lower-layer and `plan-state.mjs` stays under 400 lines: `configOf`, `approvalCommit`, `approvedPlan`, `approvedMeaning`, `reviewedSinceWritten`, `correctable`, `planItems`, `defaultName`, `hasApproval`, `intentSpec`, `intentCaps`, `simpleAsk` helpers and the private trailer/approval helpers (`refOf`, `standingPlan`, `writtenFirst`, `approvalsAt`, `noPlanApproval`). Moved `canStartPlanner` to `launch-core.mjs` so `place-state.mjs` does not import `hand.mjs`. Updated `deliver.mjs`, `record-cmd.mjs` and `hand.mjs` imports early to keep modules loadable. Updated caps to current line counts., task 3 (entry 6): Tests call the wired `hand`/`handCheck` entry points exported by `action.mjs` instead of passing the hook objects directly. Updated all changed file caps in `code-limits.txt`, not only `govkit.mjs`.
- Open or note findings in the evidence: 5.1 [note] Plan lines 56-57 still reference #305 while Evidence read and Research relied on were updated to #306 · evidence: plans/codebase-and-test-refactor/plan.md:56-57 · touches: meaning
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 254.7 s
    Exit: 1
    Complete failure inventory (spec): 5 failing tests
    - intake continuation keeps local ownership until the matching receipt and preserves fresh handoffs · tests/govkit/action-intent.test.mjs:768
      AssertionError [ERR_ASSERTION]: commit-failed (stop): the commit on change/in-place failed: DONE_IN_PLACE is not defined. Nothing was changed. The edit is left in /tmp/kit-test-PBzbyn/.govkit/worktre…
      1 !== 0
      at ok (file:///tmp/govkit-snapshot-3WRRsJ/tests/govkit/action-intent.test.mjs:789:16)
    - done in place: the yes makes the branch and folder with no planner and names the route; the route records the edit, merges it and reports the change · tests/govkit/complete-merge.test.mjs:438
      Refusal: commit-failed (stop): the commit on change/p1 failed: DONE_IN_PLACE is not defined. Nothing was changed. The edit is left in /tmp/kit-test-AwWFP8/.govkit/worktrees/p1.
      at refuse (file:///tmp/govkit-snapshot-3WRRsJ/govkit/bin/lib/refusal.mjs:6:70)
      at doneInPlaceRun (file:///tmp/govkit-snapshot-3WRRsJ/govkit/bin/lib/complete.mjs:517:66)
    - done in place: a failing check, the look or the project's, merges nothing and leaves the edit uncommitted on the branch for a correction · tests/govkit/complete-merge.test.mjs:495
      AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
      Caught error:
      Refusal: commit-failed (stop): the commit on change/p1 failed: DONE_IN_PLACE is not defined. Nothing was changed. The edit is left in /tmp/kit-test-x5OYUw/.govkit/worktrees/p1.
    - done in place: the session that closes it keeps its name, though it runs the route in the change's folder · tests/govkit/complete-merge.test.mjs:520
      Refusal: commit-failed (stop): the commit on change/p1 failed: DONE_IN_PLACE is not defined. Nothing was changed. The edit is left in /tmp/kit-test-FWfEa8/.govkit/worktrees/p1.
      at refuse (file:///tmp/govkit-snapshot-3WRRsJ/govkit/bin/lib/refusal.mjs:6:70)
      at doneInPlaceRun (file:///tmp/govkit-snapshot-3WRRsJ/govkit/bin/lib/complete.mjs:517:66)
    - tests/govkit/launch.test.mjs · tests/govkit/launch.test.mjs:1
      'test failed'
- Proof lines: task 1 03c4cc8b9249; task 2 adc461a4db7d; task 3 448414df699f; task 4 3f99406b45d7
- Inputs: version 1 · project 956a658aab16f87c32ebd23505fd794b3f1e0b901db5e482a74f524755f8fd1f · proof 1 7ab7b9d75adb8ae1c3ed7556d15aaedd1a7595646f2918072413d9635cccddc7 · proof 2 539a728f38c7ef82d9366a81294ee1f862da4039355ad6e0afd5208cbe183656 · proof 3 080cd1b81aaa9c8bf955200cbaa9949866af439c972ce7eae3860d9e6f681fdd · proof 4 5f385294ae723fc4ffddd977c7901c013315a5cca25687143597006b1a071b42
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed
- Checked on: code 3dcb83946ae4e7f89bc9984b20a8eedbf753625d · default branch 3445e4a0411600ccc6e3359e4da74f1c069e5556 · project check failed
flags: unplanned file (1); differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; project check failed

## What was read and what the check flagged?
Read the mechanical check, plan (`codebase-and-test-refactor`), item `untangle-bin-lib-cycles`, research `#306`, evidence entries 4–7, diff stat (`7c1ee4a39..8caaebc26`), and the changed/failing source files (`govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/launch-core.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/code-boundaries.test.mjs`). The mechanical check flagged: 1 unplanned file (`govkit/bin/lib/launch-core.mjs`), task-vs-evidence differences on tasks 1, 2, and 3, and a failed project check (exit 1, 5 failing tests).

## Is each task delivered as planned?
- Task 1 (Consolidate DRAFT_FILE and break SCC1 import cycles): task proof passed (85/85), but moving `sessionNow` out of `govkit/bin/lib/launch.mjs` into `govkit/bin/lib/session.mjs` without updating `tests/govkit/launch.test.mjs:11` (which still imports `sessionNow` from `launch.mjs`) caused `tests/govkit/launch.test.mjs` to fail in the project check.
- Task 2 (Extract lower-layer plan-state, place-state, and loop-host owners): task proof passed (103/103), but `govkit/bin/lib/plan-state.mjs:335` references `DONE_IN_PLACE` in `inPlaceApproval` without importing it from `./action-core.mjs` (line 12), causing 4 done-in-place test failures in the project check (`tests/govkit/action-intent.test.mjs:768` and `tests/govkit/complete-merge.test.mjs:438, 495, 520`).
- Task 3 (Break remaining SCC2 back-edges and decouple hand orchestration hooks): delivered as planned; task proof passed (178/178).
- Task 4 (Fix multiline import scanning and add the library acyclicity guard): delivered as planned; task proof passed (4/4).

## Did anything unplanned change?
`govkit/bin/lib/launch-core.mjs` (+1 line: `export const canStartPlanner = ...`) was changed outside all task write scopes. Task 2 evidence explains this as needed so `place-state.mjs` does not import `hand.mjs`; `canStartPlanner` is a pure helper over `operationsOf(l)` with zero I/O, so it fits `launch-core.mjs`. All other 42 changed files fall within their tasks' write scopes.

## Was every action taken covered by an approval?
none taken: compared evidence entries 4–7 ("Actions that needed a yes: none") against tasks 1–4 (`Actions: none`) and the plan's "Actions that need a yes" (`none`).

## Were the planned tests and documents made?
The planned structural test in `tests/govkit/code-boundaries.test.mjs` (multiline `specifiersOf` scanner and `library acyclicity` guard over `govkit/bin/lib/*.mjs`) was written in Task 4 and passed (4/4). No documentation was planned (`none`). Against the code-design and testing standards, the new lower-layer modules stay under the 400-line cap, keep pure cores zero-I/O, and enforce acyclicity mechanically; the two missing/stale imports above must be fixed for the suite to pass.

## Is each scenario shown by evidence?
not applicable: `untangle-bin-lib-cycles` changes no requirement and has no requirement scenarios; its proof is the acyclicity guard and the full govkit test suite, which currently fails on the two findings below.

## What could be improved
none

## Findings
- [corrected] `govkit/bin/lib/plan-state.mjs` uses `DONE_IN_PLACE` in `inPlaceApproval` without importing it from `./action-core.mjs`, causing 4 done-in-place failures in the project check · evidence: `govkit/bin/lib/plan-state.mjs:12,335`; mechanical check failures in `tests/govkit/action-intent.test.mjs:768` and `tests/govkit/complete-merge.test.mjs:438,495,520` · touches: delivery · why: Import DONE_IN_PLACE from ./action-core.mjs in govkit/bin/lib/plan-state.mjs
- [corrected] `tests/govkit/launch.test.mjs` still imports `sessionNow` from `govkit/bin/lib/launch.mjs` after Task 1 moved `sessionNow` to `govkit/bin/lib/session.mjs`, causing `tests/govkit/launch.test.mjs` to fail in the project check · evidence: `tests/govkit/launch.test.mjs:11`, `govkit/bin/lib/launch.mjs:10-11`; mechanical check failure in `tests/govkit/launch.test.mjs:1` · touches: delivery · why: Import sessionNow from ../../govkit/bin/lib/session.mjs in tests/govkit/launch.test.mjs

---

entry: 9
kind: evidence
record: plan-ledger
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: c3ef073c1
summary: Repair Task 1 delivery finding 8.2 by importing sessionNow from session.mjs in tests/govkit/launch.test.mjs
task: 1
outcome: done
worker: this session

## Done
- Updated `tests/govkit/launch.test.mjs` to import `sessionNow` from `../../govkit/bin/lib/session.mjs` instead of `../../govkit/bin/lib/launch.mjs` (settling delivery-review finding 8.2).

## Proof observed
- `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/launch.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/action-intent.test.mjs`: 125/125 tests passed (0 failures, 48.0 s) — passed.

## Differs from the task
- Applied delivery-review entry 8 finding 8.2 in `tests/govkit/launch.test.mjs` (not originally in Task 1 Write list, explicitly disposed to Task 1 in entry 9).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: codebase-and-test-refactor
action: execute
route: delivered
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: c3ef073c1
summary: Repair Task 2 delivery finding 8.1 by importing DONE_IN_PLACE in plan-state.mjs and direct lower-owner test imports
task: 2
outcome: done
worker: this session

## Done
- Imported `DONE_IN_PLACE` from `./action-core.mjs` in `govkit/bin/lib/plan-state.mjs` (settling delivery-review finding 8.1).
- Updated `tests/govkit/deliver-times.test.mjs`, `tests/govkit/deliver.test.mjs`, and `tests/govkit/hand-rereview.test.mjs` to import `followUpsOf`/`readLedger` directly from their lower owners.

## Proof observed
- `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/launch.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/action-intent.test.mjs`: 125/125 tests passed (0 failures, 48.0 s) — passed.

## Differs from the task
- Completed in this session after the repair worker stalled (per `govkit hand stop` guidance).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: codebase-and-test-refactor
action: delivery-review
route: passed
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: ce12effc3
summary: Re-review passed; both entry 8 findings are fixed and all task proofs and the full project check pass
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/inputs.test.mjs tests/govkit/models.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/install.test.mjs` · exit 0 · 32.1 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 69 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 24.662096
      type: 'test'
      ...
    1..69
    # tests 85
    # suites 4
    # pass 85
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 32017.345182
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/open.test.mjs tests/govkit/git-store.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs` · exit 0 · 33.8 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 103 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 42.927198
      type: 'test'
      ...
    1..103
    # tests 103
    # suites 0
    # pass 103
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 33730.505078
- task 3 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/deliver.test.mjs tests/govkit/loop.test.mjs` · exit 0 · 49.2 s
    # Subtest: a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
    ok 178 - a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again
      ---
      duration_ms: 81.611412
      type: 'test'
      ...
    1..178
    # tests 178
    # suites 0
    # pass 178
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 49149.042498
- task 4 · `node --test tests/govkit/code-boundaries.test.mjs` · exit 0 · 0.2 s
    # Subtest: govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
    ok 4 - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files
      ---
      duration_ms: 27.201271
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 137.964204

## Mechanical check
- Size: 44 files changed, +1010 -817 lines
- Changed outside all task write scopes: govkit/bin/lib/launch-core.mjs, tests/govkit/launch.test.mjs
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 9): - Applied delivery-review entry 8 finding 8.2 in `tests/govkit/launch.test.mjs` (not originally in Task 1 Write list, explicitly disposed to Task 1 in entry 9)., task 2 (entry 10): - Completed in this session after the repair worker stalled (per `govkit hand stop` guidance)., task 3 (entry 6): Tests call the wired `hand`/`handCheck` entry points exported by `action.mjs` instead of passing the hook objects directly. Updated all changed file caps in `code-limits.txt`, not only `govkit.mjs`.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 301.1 s
    Time: 301.1 s in the run, against 360 s at growing; 1147 tests
    Test files over 150 s: none
- Proof lines: task 1 03c4cc8b9249; task 2 adc461a4db7d; task 3 448414df699f; task 4 3f99406b45d7
- Inputs: version 1 · project 65ab2233062698013cccddebc77d9d763413bfa66a7461a59463fe81f3816d01 · proof 1 17e6a33eb538861e916e7e3a1a4b4746b1a140a167c30cab3a64d60355f1bb4f · proof 2 b0335e0753f05d3d19b94d45d1d2364f90201cb4db96a561f537e559d63e17d8 · proof 3 771172b5a5674f97b1e038b20a7764d86964cb70d2da6ad68acd409f517bb48a · proof 4 5942c4a32c9585d00f48ee1f58bae8bcb4ab0f3c425a9d5748f275e3ff630ac8
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed
- Checked on: code b28596d9d9590f5707edf07360abd86792583e47 · default branch 3445e4a0411600ccc6e3359e4da74f1c069e5556 · project check passed
flags: unplanned file (2); differs from the task, task 1; differs from the task, task 2; differs from the task, task 3

## What was read and what the check flagged?
Read the mechanical check at `ce12effc3`, `plans/codebase-and-test-refactor/plan.md`, the diff since entry 8 (`8caaebc26..ce12effc3`), evidence entries 9 and 10, and the changed files list. The check passed all four task proofs and the full project check (1147 tests, 301.1 s against 360 s), and flagged two files outside task write scopes (`govkit/bin/lib/launch-core.mjs`, `tests/govkit/launch.test.mjs`) and differs-from-task notes on tasks 1, 2, and 3.

## Is each task delivered as planned?
- Task 1 (repair in entry 9): `tests/govkit/launch.test.mjs` now imports `sessionNow` from `../../govkit/bin/lib/session.mjs`, settling entry 8 finding 8.2; task 1 proof passed (85/85).
- Task 2 (repair in entry 10): `govkit/bin/lib/plan-state.mjs` now imports `DONE_IN_PLACE` from `./action-core.mjs`, settling entry 8 finding 8.1, and `tests/govkit/deliver-times.test.mjs`, `tests/govkit/deliver.test.mjs`, and `tests/govkit/hand-rereview.test.mjs` import `followUpsOf`/`readLedger` directly from their lower owners; task 2 proof passed (103/103).
- Tasks 3 and 4: unchanged since entry 8; both proofs passed (178/178 and 4/4) and the full project check passed (1147/1147).

## Did anything unplanned change?
`tests/govkit/launch.test.mjs` is outside Task 1's original `Write:` list, but the one-line import fix was explicitly required to settle entry 8 finding 8.2 and is recorded in evidence entry 9. `govkit/bin/lib/launch-core.mjs` is unchanged since entry 8. All other edits since entry 8 (`govkit/bin/lib/plan-state.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/hand-rereview.test.mjs`) are within Task 2's `Write:` list.

## Was every action taken covered by an approval?
none taken (evidence entries 9 and 10 both record `none`, matching `Actions: none` on Tasks 1–2 and `Actions that need a yes: none` in the plan).

## Were the planned tests and documents made?
unchanged since entry 8 (the test-import updates in `tests/govkit/launch.test.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/deliver.test.mjs`, and `tests/govkit/hand-rereview.test.mjs` follow the code-design and testing standards by importing directly from lower owners).

## Is each scenario shown by evidence?
unchanged since entry 8

## What could be improved
none

## Findings
none

---

entry: 12
kind: completion
record: plan-ledger
plan: codebase-and-test-refactor
action: completion
route: accepted
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: accept.
base: 84448c92d
summary: accepted: Break all circular imports across `govkit/bin/lib/` (14 modules in SCC1 and 7 modules in SCC2) so every library module imports only lower-layer module
outcome: accepted


## Scenarios
not applicable: `untangle-bin-lib-cycles` changes no requirement and has no requirement scenarios; proven by `tests/govkit/code-boundaries.test.mjs` (library acyclicity guard) and the full project check (1,147 tests passed, 0 failures).

## Waived
none

## Follow-ups raised
- `detached-delivery-check-dies-without-wri-20261215` · for `review` · open (recorded during delivery check on owner's word: "flag it for follow up").

## Not accepted
none

## Integrated
- Merged: 84448c92d (change/codebase-and-test-refactor) into main
- Requirements: no change
- Items delivered: untangle-bin-lib-cycles
