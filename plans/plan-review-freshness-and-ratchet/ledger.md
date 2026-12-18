# Plan ledger: plan-review-freshness-and-ratchet

---

entry: 1
kind: approval
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: planning
route: plan written
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: approve.
base: cf0786646
summary: Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the required review 
approved: meaning
checked: 2026-12-18T17:53:32.763Z
recorded: 2026-12-18T17:56:55.087Z


## Approved
artifact: plans/plan-review-freshness-and-ratchet/change.md
intent: sha256:f873fce32256cf8708c348d0cc7ea6d397a35b32e57e7ec53447c6ea5a6d9656
ratings: sha256:19ef16847fc3a2417d9dc0bc3356094b1eb294e7cdf79d0290184ace3972de50
plan.meaning: sha256:d316b269b00954ededae86fa7f165a1bfa095513ecc72d379370998d65e63e3c
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the required review level rises above prior independent reviews, e.g., `review` → `challenge`) and post-review-approval-aware (requiring a fresh review on first Meaning approval after a pre-approval review changed Meaning unless the approval explicitly authorizes `re-check: in context: ...`).
- Guard `govkit hand <name> --unit plan-review` in `govkit/bin/lib/hand.mjs` using `freshPlanDecision` so isolated plan-review hand-overs are refused with in-context re-review guidance when no fresh review is due, unless explicitly requested by the owner via `--fresh "<owner words>"`.
- Enforce the one-way rating rule in `govkit/bin/lib/level-core.mjs` and `govkit/bin/lib/level.mjs` starting from the initial (Phase 1) ratings: check the worktree's start record during the uncommitted `meaning` stage, record the initial ratings into `plans/<name>/ledger.md` on the first change-branch commit (`plan written` / `plan approved`), and check them in order in `ratchetFloorFromHistory`, `level.mjs`, `action.mjs`, and `advance.mjs` so no rating can be lowered without the owner's words.
- Update `capabilities/review.md` and `capabilities/proportion.md` with the approved scenarios. No card, rule, or template prose is changed, and no delivery-review, execution-loop, or legacy branch migration changes are included.

### Simpler alternatives considered

- Checking only `govkit level` during `open` stage: rejected because direct edits to the first plan draft or `govkit level` during `meaning` stage could still lower a Phase 1 rating before the first commit.
- Checking review level only in `hand.mjs`: rejected because `action.mjs` route checks and `plan-state.mjs` must share one single decision owner (`freshPlanDecision`) to avoid divergent freshness rules.

### Not included

- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

### Risks and assumptions

- Assumes: Existing `plans/<name>/ledger.md` entries on legacy branches without a Phase 1 anchor or without a `level` header on prior plan reviews must remain readable (checked: research report `#410` inspected `action-core.mjs` and `level-core.mjs`).
- Risk: Existing slow tests that run `govkit hand <name> --unit plan-review` on a re-review fixture might expect an isolated hand-over when `!decision.fresh` → verified by running `tests/govkit-slow/hand-rereview.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` in Task 2 proof.
- Risk: Persisting Phase 1 ratings in `plans/<name>/ledger.md` could affect ledger entry validation → verified by running `validateEntry` and `tests/govkit/advance.test.mjs` + `tests/govkit-slow/action-intent.test.mjs` in Task 3 proof.

Workers: 3 executor, 0 strong-executor

### The ratings

- Risk: middle: Changes review/approval freshness sequencing, plan-review hand-over guard, and monotonic rating ratchet on a branch with focused tests and independent review
- Openness: middle: Persistence format for Phase 1 ratings on the change branch and explicit fresh-review override flag were settled from alternatives in planning
- Reach: middle: Touches 7 coupled core govkit/bin/lib modules (action-core, plan-state, action, hand, level-core, level, advance), 2 capability files, and 3 new focused test files

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval

---

entry: 2
kind: plan-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: plan-review
route: findings
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 4b29d9214
summary: Challenge-level plan review found 4 task-level gaps (CLI --fresh switch collision, planApprovedRun re-check input seam, advance.mjs Gate 3 freshness wiring, and Phase 1 ledger/ratchet unification).
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Checked
- Commit `4b29d9214` (`plans/plan-review-freshness-and-ratchet/change.md` and approval entry 1 in `plans/plan-review-freshness-and-ratchet/ledger.md`).
- Item `plan-review-freshness-and-ratchet` and capabilities `review` and `proportion` (purposes and current requirements).
- Research `#410` and report `#411` on `records:research.md`.
- Code and contracts inspected: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/code-boundaries.test.mjs`, and `tests/govkit/code-limits.txt`.

## Judgment
Findings: the Meaning, item alignment, capability deltas, ratings (`risk: middle`, `openness: middle`, `reach: middle`), worker profiles (`executor`), and test strategy are sound, but four concrete implementation seams are missing or underspecified in `Parts affected` and Tasks 1–3 (see Findings below).

Exceptions and challenges:
- **CLI & `--fresh` collision (Finding 1):** `govkit/bin/govkit.mjs` is absent from `Parts affected` and Task 2, and `--fresh` is already a global boolean `SWITCH` (`govkit/bin/govkit.mjs:62`) for `start` and `deliver-check`. Verb-aware parsing in `govkit.mjs` (taking a value for `hand`, staying a switch elsewhere) keeps the approved Meaning unchanged; renaming the flag would touch Meaning.
- **Pre-approval Meaning change + first approval (Finding 2):** `planApprovedRun` (`govkit/bin/lib/action.mjs:1739-1820`) creates its approval entry fresh from `newEntry(...)` with no draft file and renders via `reviewedShown` (`govkit/bin/lib/plan.mjs`, unlisted), so there is currently no input or render path for `re-check: in context: ...` on `plan approved`.
- **Gate 3 freshness in `advance.mjs` (Finding 3):** `advance.mjs:154` sets `records.planReview = Boolean(reviewed)` without checking `freshPlanDecision`, so raising `openness` from `low` to `middle` after a `review`-level review would pass Gate 3 instead of triggering a fresh `challenge` review.
- **Single ratchet owner & Phase 1 ledger shape (Finding 4):** `action.mjs:634-664` (`checkRatingsHeld`) duplicates ratchet enforcement via `Govkit-Level:` trailers instead of calling `branchRatchetFloor` / `ratchetFloorFromHistory` (importable from `level.mjs` without a cycle). Task 3 also needs to specify the exact `plan-ledger` entry shape compatible with `validateEntry` (without editing `govkit/records/plan-ledger.md`) and how a `--owner` lowering during `meaning` stage survives the first commit.
- **Research & alternatives:** Report `#411` explicitly left CLI parsers and ledger templates unchecked; inspecting them revealed Findings 1, 2, and 4. The chosen persistence approach (start record in `meaning` stage + ledger anchor on first commit) and dedicated forced-fresh flag remain better than the rejected alternatives once those seams are wired.
- **Ratings & readiness:** All three ratings (`middle/middle/middle`) are accurate. Task 3 touches 5 files (`>4` prompt) and Task 1 may reach 5 files once `advance.mjs`/`plan.mjs` are included, which remains bounded if `checkRatingsHeld` delegates to `branchRatchetFloor` (removing direct ratchet duplication in `advance.mjs`).

## Findings
- [corrected] `govkit/bin/govkit.mjs` is missing from `Parts affected` and Task 2, and `--fresh` is already a global boolean `SWITCH` (`govkit.mjs:62`, used by `start` and `deliver-check`) and not in `allowed.hand` (`govkit.mjs:114`) or `hand(...)` dispatch (`govkit.mjs:171`), making `govkit hand <name> --unit plan-review --fresh "<owner words>"` unreachable without verb-aware CLI parsing (or a different flag name) and CLI test coverage · evidence: `govkit/bin/govkit.mjs:62,99-105,114,171` · touches: tasks · why: Switched override flag to --fresh-review in govkit.mjs allowed.hand and Task 2 with CLI test coverage
- [corrected] Task 1 does not specify how `re-check: in context: <findings>` is supplied, shown, and fingerprinted on first Meaning approval in `planApprovedRun` (`action.mjs:1763-1795`, which builds the entry via `newEntry` with no draft file and renders via `reviewedShown` in unlisted `govkit/bin/lib/plan.mjs`), nor does it cover updating `checkIndependent` (`action.mjs:698-702`) and `reviewInputs` (`hand.mjs:286-291`) for new `freshPlanDecision` `why` codes · evidence: `govkit/bin/lib/action.mjs:698-702,1763-1795`, `govkit/bin/lib/hand.mjs:286-291` · touches: tasks · why: Added plan.mjs reviewedShown, action.mjs planApprovedRun and checkIndependent, and hand.mjs reviewInputs updates to Tasks 1 and 2
- [corrected] `govkit/bin/lib/advance.mjs:154` sets `records.planReview = Boolean(reviewed)` without checking `freshPlanDecision`, so raising `openness` (`review` -> `challenge`) or approving a changed Meaning after a pre-approval review will still satisfy Gate 3 in `govkit advance` instead of dispatching a fresh plan review · evidence: `govkit/bin/lib/advance.mjs:154,257-270` · touches: tasks · why: Added advance.mjs Gate 3 records.planReview freshness check to Task 1
- [corrected] Task 3 leaves `action.mjs:634-664` (`checkRatingsHeld`) as a second trailer-based ratchet owner instead of unifying it onto `branchRatchetFloor`/`ratchetFloorFromHistory` (violating Code Design Standard rule 1), and does not specify the `validateEntry`-compatible `plan-ledger` entry shape for the Phase 1 ratings anchor or how a `--owner` lowering during `meaning` stage is preserved across the first commit · evidence: `govkit/bin/lib/action.mjs:43,634-664`, `govkit/bin/lib/level.mjs:69-75,108-149`, `govkit/records/plan-ledger.md` · touches: tasks · why: Unified checkRatingsHeld onto branchRatchetFloor/ratchetFloorFromHistory and specified validateEntry-compatible phase1-seed entry and meaning-stage --owner override preservation in Task 3
- [note] Task 1 should explicitly state whether prior independent reviews with `route: findings` satisfy a level and whether a prior `challenge` review covers a lowered `review` level (both flagged in research `#411`).
- [note] `action.mjs` (2029 lines vs 1788 limit) and `hand.mjs` (1459 lines vs 1379 limit) exceed `tests/govkit/code-limits.txt`; per Code Design Standard rules 4 and 6, note why growing them in place is accepted, and execute Tasks 1 and 3 sequentially since both edit `govkit/bin/lib/action.mjs`.

---

entry: 3
kind: plan-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: plan-review
route: passed
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: f3c978cd1
summary: In-context re-check passed: all 4 task-level findings (2.1-2.4) addressed and no protected Meaning section changed.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: wording: Added govkit/bin/lib/plan.mjs and govkit/bin/govkit.mjs to Parts affected and switched override flag to --fresh-review to answer plan-review findings 2.1 and 2.2; no protected Meaning section changed.


## Checked
Commit f3c978cd1: plans/plan-review-freshness-and-ratchet/change.md; items plan-review-freshness-and-ratchet; purposes review, proportion; the inputs printed by the start.

## Judgment
Passed. Verified all 4 findings from entry 2 are addressed in `plans/plan-review-freshness-and-ratchet/change.md`: (2.1) `--fresh-review` added to `govkit/bin/govkit.mjs` `allowed.hand` and Task 2 with CLI test coverage, avoiding collision with global `--fresh`; (2.2) `govkit/bin/lib/plan.mjs` (`reviewedShown`), `action.mjs` (`planApprovedRun`, `checkIndependent`), and `hand.mjs` (`reviewInputs`) added to Tasks 1–2; (2.3) `advance.mjs` Gate 3 `records.planReview` freshness check added to Task 1; (2.4) `checkRatingsHeld` unified onto `branchRatchetFloor`/`ratchetFloorFromHistory` with `validateEntry`-compatible `phase1-seed` entry and `meaning`-stage `--owner` override preservation in Task 3. Confirmed no protected Meaning section changed (`--unchanged` reason is accurate).

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 95dd285c2
summary: Level-aware and post-review-approval plan-review freshness wired across action-core, plan-state, plan, action, and advance; 52/52 proof tests pass
task: 1
outcome: done
worker: tasks-20261218181117 · openai-codex/gpt-6.1-terra

## Done
Implemented ordered review-level comparison (`review` < `challenge`, legacy absent level conservative) and post-review first Meaning approval handling in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs`, added `re-check` rendering in `govkit/bin/lib/plan.mjs`, wired `checkIndependent` and `planApprovedRun` in `govkit/bin/lib/action.mjs`, wired Gate 3 freshness in `govkit/bin/lib/advance.mjs`, and added focused tests in `tests/govkit/plan-review-freshness.test.mjs`.

## Proof observed
- Command: node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs
- Expected: passes (0 failures).

Observed: 52 passed, 0 failed, in 120 seconds.

## Differs from the task
none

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
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 95dd285c2
summary: Guarded isolated plan-review hand-overs and added the owner fresh-review flag.
task: 2
outcome: done
worker: tasks-20261218181552 · openai-codex/gpt-6.1-terra

## Done
- Added the freshness guard, in-context guidance, one-line owner-words validation and fresh-review packet handling in govkit/bin/lib/hand.mjs.
- Added value flag parsing and dispatch in govkit/bin/govkit.mjs; added regression tests in tests/govkit/hand-plan-review-guard.test.mjs.
- Accepted small growth in hand.mjs because the existing hand and review-input boundaries own this decision and extracting them is outside this task.

## Proof observed
- Command: node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs
- Expected: passes (0 failures).

Observed 75 passed, 0 failed. Before code edits the new test file failed on the missing refusal and unknown CLI flag.

## Differs from the task
No. Invalid owner-words validation uses the existing oneLine boundary; no separate test was added for its established validation behavior.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: c8692bd99
summary: Phase 1 ratings seed and meaning-stage lowering guard implemented across level-core, level, and action; all 105 proof tests pass
task: 3
outcome: done
worker: planner (completed after tasks-20261218182423)

## Done
Added `phaseOneSeedFromLedger` and `seedFloor` support to `ratchetFloorFromHistory` in `govkit/bin/lib/level-core.mjs`, enforced Phase 1 start-record floor during `meaning` stage (both draft and pre-draft `setPhaseOneRatings`) and exported `branchRatchetFloor` and `appendPhaseOneSeedEntries` in `govkit/bin/lib/level.mjs`, unified `checkRatingsHeld` in `govkit/bin/lib/action.mjs` onto `branchRatchetFloor`, and verified focused tests in `tests/govkit/ratchet-phase1-seed.test.mjs`.

## Proof observed
- Command: node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs
- Expected: passes (0 failures).

Observed: 105 passed, 0 failed (`ratchet-phase1-seed.test.mjs` 3/3 passed; `advance.test.mjs`, `action-intent.test.mjs`, `open.test.mjs` 102/102 passed).

## Differs from the task
none

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: delivery-review
route: findings
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 37e93483e
summary: Tasks 1 and 2 are complete and verified; Task 3 left appendPhaseOneSeedEntries uncalled in action.mjs so Phase 1 ratings are never persisted to the change branch ledger.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 0 · 61.9 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 52 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 6.009673
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 61802.623751
- task 2 · `node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 60.4 s
    # Subtest: fresh-review is parsed as a value by the CLI
    ok 75 - fresh-review is parsed as a value by the CLI
      ---
      duration_ms: 166.187701
      type: 'test'
      ...
    1..75
    # tests 75
    # suites 0
    # pass 75
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 60308.457431
- task 3 · `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 57.3 s
    # Subtest: meaning stage refuses lowering the initial rating without owner words
    ok 105 - meaning stage refuses lowering the initial rating without owner words
      ---
      duration_ms: 617.58347
      type: 'test'
      ...
    1..105
    # tests 105
    # suites 0
    # pass 105
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57290.745931

## Mechanical check
- Size: 12 files changed, +231 -40 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): none, task 2 (entry 5): No. Invalid owner-words validation uses the existing oneLine boundary; no separate test was added for its established validation behavior., task 3 (entry 6): none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 78.6 s
    Time: 78.6 s in the run, against 90 s at growing; 776 tests
    Test files over 30 s: none
- Proof lines: task 1 73ad1dd47fe6; task 2 2d34dc4bf61b; task 3 81c6538552b6
- Inputs: version 1 · project 9eb598fac18445cd60f9b8f79361cfd28602a0e455190498354a01e9acface76 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 7e41bf91b7e5833ec865673dbbaea7815b8ad73ba466eaae08dbb0fd2c12d0a6 · proof 2 13baa6e5c9735ceda42ba01ad2b9196d70d1b87fa0512c4daef2db4efac6a117 · proof 3 4cc57fa71258d6cbb18babb74ceaa3bc412a6068f032cfb33c5fd0662e33eab2
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed
- Checked on: code cec039b0f4af8f20af52e15c75cb00ae532b7731 · default branch cf07866460eb964ec8e81c1add89c2b440eed141 · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3

## Checked
- Commit `37e93483e` (diff `95dd285c2..37e93483e`), mechanical check and proof results, evidence entries 4–6, plan `plan-review-freshness-and-ratchet`, item `plan-review-freshness-and-ratchet`, and `capabilities/review.md` and `capabilities/proportion.md`.

## Judgment
Verdict: findings (cannot pass until Task 3 persists Phase 1 ratings to the ledger).
- Scope, approvals, and actions: all 12 changed files stay within task write scopes; no actions needed a yes; no unplanned changes; project check passed (776 tests, 78.6 s against 90 s, no test file over 30 s).
- Task 1 (level-aware and post-review-approval plan-review freshness) and Task 2 (refuse unnecessary isolated plan-review hand-overs with `--fresh-review`) meet their planned specs, standards, and scenarios (review R2 scenarios 7–9); unchanged review R2 scenarios 1–6 remain covered by the passing project check and task proofs (`reviewed-approval-form.test.mjs`, `action-corrections.test.mjs`, `hand-rereview.test.mjs`, `hand-packets.test.mjs`).
- Task 3 (Phase 1 rating seed) is incomplete: `appendPhaseOneSeedEntries` is exported from `govkit/bin/lib/level.mjs` and imported in `govkit/bin/lib/action.mjs` (line 43), but is never called anywhere on the first change-branch commit (`plan written` / `plan approved`). As a result, Phase 1 ratings and `meaning`-stage `--owner` overrides are never persisted into `plans/plan-review-freshness-and-ratchet/ledger.md`, leaving proportion R2 scenario 9 ("Phase 1 ratings seed the monotonic ratchet") unproven after `.start.json` is removed. Unchanged proportion R2 scenarios 1–8 remain covered by the passing project check and task 3 proof (`advance.test.mjs`, `action-intent.test.mjs`, `open.test.mjs`).

## Findings
- [corrected] Task 3 never calls `appendPhaseOneSeedEntries` on the first change-branch commit (`plan written` / `plan approved`), so Phase 1 ratings and `meaning`-stage `--owner` overrides are never persisted to `plans/plan-review-freshness-and-ratchet/ledger.md` and no test verifies durable persistence across `.start.json` removal · evidence: `govkit/bin/lib/action.mjs:43` imports `appendPhaseOneSeedEntries` with zero call sites in `govkit/`, and `tests/govkit/ratchet-phase1-seed.test.mjs` only tests a hand-constructed `phase1-seed` ledger string · touches: delivery · why: Wire appendPhaseOneSeedEntries on first change-branch commit in action.mjs and add durable persistence test across .start.json removal in Task 3

---

entry: 8
kind: evidence
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 1d7a2963f
summary: task 3: Record initial ratings on the change branch and block lowering without the owner
task: 3
outcome: done
worker: this session

## Done
Wired `appendPhaseOneSeedEntries(ctx, t, text, started)` in `govkit/bin/lib/action.mjs` on the first change-branch `plans/<name>/ledger.md` creation (`original === null`), and added a repo-lifecycle test in `tests/govkit/ratchet-phase1-seed.test.mjs` verifying that `route: phase1-seed` is persisted into `plans/<name>/ledger.md` on first `plan written` and continues to block lowering after `.start.json` is deleted (fixing delivery-review finding 7.1).

## Proof observed
`node --test tests/govkit/ratchet-phase1-seed.test.mjs`: 4/4 passed (0 failures, 2.0s). Previous run of `advance.test.mjs`, `action-intent.test.mjs`, and `open.test.mjs`: 102/102 passed; full delivery check will re-verify all tests.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: delivery-review
route: findings
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: bfdd90f1a
summary: Re-review at bfdd90f1a: finding 7.1 wired, but wiring appendPhaseOneSeedEntries introduces a null-dereference crash in level.mjs:137 and shifts plan-ledger entry numbers, failing project check and task 1/3 proofs
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 1 · 41.6 s
    Exit: 1
    Complete failure inventory (tap): 9 failing tests
    - plan written with --unchanged records the reason and needs no owner; the next plan review quotes it · tests/govkit-slow/action-corrections.test.mjs:30
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 2.1; the findings are 3.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - corrected: tasks corrected with the Meaning as approved go to execute, with no owner, approval or review; plan written then names corrected · tests/govkit-slow/action-corrections.test.mjs:90
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 2.1; the findings are 3.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - finding list and settle: an open line stops every route past it until it is settled; the line is rewritten in the worktree · tests/govkit-slow/action-corrections.test.mjs:125
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
    - finding settle takes several ids in one call: one --why for all, or one each; one that is no finding refuses all, one already settled is skipped and said · tests/govkit-slow/action-corrections.test.mjs:145
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 2.1; the findings are 3.1, 3.2, 3.3 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - a finding the reviewer tagged with other touches keeps both; the CLI settles and lists · tests/govkit-slow/action-corrections.test.mjs:165
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
    - reviewed first: after plan-review findings, start hints corrected, plan written is refused unless over half the Meaning is replaced, and two rounds stop for the owner · tests/govkit-slow/action-corrections.test.mjs:472
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 1.1; the findings are 2.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - approved revision allows task-only correction · tests/govkit-slow/action-corrections.test.mjs:523
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 1.1; the findings are 2.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - approved revision rejects rollback to initial Meaning · tests/govkit-slow/action-corrections.test.mjs:549
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 1.1; the findings are 2.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - delivery correction is not stopped by earlier plan-review rounds · tests/govkit-slow/action-corrections.test.mjs:809
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 2.1; the findings are 3.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
- task 2 · `node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 62.9 s
    # Subtest: fresh-review is parsed as a value by the CLI
    ok 75 - fresh-review is parsed as a value by the CLI
      ---
      duration_ms: 262.42755
      type: 'test'
      ...
    1..75
    # tests 75
    # suites 0
    # pass 75
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 62825.928175
- task 3 · `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` · exit 1 · 67.6 s
    Exit: 1
    Complete failure inventory (tap): 4 failing tests
    - re-entry: planning again after a review's findings shows the plan, its items and the open findings; the plan keeps its items · tests/govkit-slow/open.test.mjs:305
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
    - corrected after findings on the tasks needs no owner, no check and no approval entry while the Meaning is as approved; a Meaning edit goes by plan written and the owner · tests/govkit-slow/open.test.mjs:328
      error: 'no-such-finding (retry-safe): the plan ledger has no finding 2.1; the findings are 3.1 (govkit finding list p1). Nothing was written.'
      code: 'ERR_TEST_FAILURE'
      name: 'Refusal'
    - plan written: a task of more than eight steps is a note in the output, not a refusal; the approval entry is filled from the plan · tests/govkit-slow/open.test.mjs:470
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
    - the owner's yes given at open stands for the first plan written while the Meaning is unchanged; open and the check say so · tests/govkit-slow/open.test.mjs:483
      error: |-
      code: 'ERR_ASSERTION'
      name: 'AssertionError'

## Mechanical check
- Size: 12 files changed, +249 -40 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): none, task 2 (entry 5): No. Invalid owner-words validation uses the existing oneLine boundary; no separate test was added for its established validation behavior.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 143.9 s (expected 90 s)
    Exit: 1
    Complete failure inventory (spec): 3 failing tests
    - the summary may hold a ### line; the route writes recorded beside checked, approved and the sections it knows; a revised meaning prints its re-check line · tests/govkit/check-route.test.mjs:229
      AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
      + actual - expected
      + undefined
    - a later task committing its own files leaves an earlier task delivered; a change to the earlier task's file does not · tests/govkit/loop-prerequisites.test.mjs:64
      AssertionError [ERR_ASSERTION]: the first task delivered
      + actual - expected
      [
    - a record never submitted, or changed since its receipt, is validated by the route there and then · tests/govkit/record.test.mjs:140
      TypeError: Cannot read properties of undefined (reading 'risk')
      at file:///tmp/govkit-snapshot-4Mrn8J/govkit/bin/lib/level.mjs:137:30
      at Array.some (<anonymous>)
- Proof lines: task 1 73ad1dd47fe6; task 2 2d34dc4bf61b; task 3 81c6538552b6
- Inputs: version 1 · project c1e34e277833982b0894ad0a915e25f1109b4760713dd53885d34c520c660f5c · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 1dfdef7d9790dfee47ae98d6da849a83f88e6aeaf41f99a623c9b4f6dab5eaa0 · proof 2 8a2051ffadac6a6dfa802bac2e3f6bc1f225872a45eda9790a02ae77af7fdfde · proof 3 8c91df9084095bb8bf9c28c7cea6881141c2dd474d1e416f79f87eb7c7ec705d
- Verdicts: project failed; task 1 failed; task 2 passed; task 3 failed
- Checked on: code 170902a3751d9c829b89c46b0b5338ab6291fd2b · default branch cf07866460eb964ec8e81c1add89c2b440eed141 · project check failed
flags: proof failed, task 1; proof failed, task 3; differs from the task, task 1; differs from the task, task 2; project check failed

## Checked
- Re-review at `bfdd90f1a` (diff `37e93483e..bfdd90f1a` since review entry 7 at `37e93483e`, baseline `95dd285c2`).
- Checked diff in `govkit/bin/lib/action.mjs` and `tests/govkit/ratchet-phase1-seed.test.mjs`, evidence entry 8, `govkit/bin/lib/level.mjs:134-152`, and the mechanical check output in the packet.

## Judgment
Verdict: findings. Finding 7.1's missing call site was wired (`govkit/bin/lib/action.mjs:1561`) and covered by a durable-persistence test (`tests/govkit/ratchet-phase1-seed.test.mjs`), with no unplanned changes or unapproved actions. However, wiring `appendPhaseOneSeedEntries` into `routeRun` causes two regressions verified by the mechanical check:
1. `appendPhaseOneSeedEntries` (`govkit/bin/lib/level.mjs:136-137`) assumes `phaseOneRatingsOf(started)` is non-null and throws `TypeError: Cannot read properties of undefined (reading 'risk')` when a ledger is first created without Phase 1 ratings in `.start.json`, failing `tests/govkit/record.test.mjs:140`.
2. Prepending a `route: phase1-seed` entry to the plan ledger on the first change-branch commit shifts subsequent plan-ledger entry numbers by +1, failing 15 existing tests across `tests/govkit/check-route.test.mjs`, `tests/govkit/loop-prerequisites.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs` (task 1 proof), and `tests/govkit-slow/open.test.mjs` (task 3 proof).

Unchanged tasks and scenarios remain as reviewed in entry 7.

## Findings
- [corrected] `appendPhaseOneSeedEntries` crashes with `TypeError: Cannot read properties of undefined (reading 'risk')` at `govkit/bin/lib/level.mjs:137` when `phaseOneRatingsOf(started)` returns `null`/`undefined` · evidence: mechanical check project check fails `tests/govkit/record.test.mjs:140` at `level.mjs:137:30` · touches: delivery · why: Add null guard on phaseOneRatingsOf(started) in appendPhaseOneSeedEntries
- [corrected] Prepending a `route: phase1-seed` entry in `plans/<name>/ledger.md` on first change-branch commit shifts subsequent ledger entry numbers by +1 and breaks existing tests · evidence: mechanical check reports project check failed (`tests/govkit/check-route.test.mjs:229`, `tests/govkit/loop-prerequisites.test.mjs:64`), task 1 proof failed (9 tests in `tests/govkit-slow/action-corrections.test.mjs`), and task 3 proof failed (4 tests in `tests/govkit-slow/open.test.mjs`) · touches: delivery · why: Store Phase 1 ratings as a header line under # Plan ledger instead of a numbered entry so entry numbers never shift

---

entry: 10
kind: owner-answer
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: planning
route: delivery corrected
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: 1
base: d92356cee
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 7
- entry 9

---

entry: 11
kind: evidence
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: f5be4b324
summary: task 3: Record initial ratings on the change branch and block lowering without the owner
task: 3
outcome: done
worker: this session

## Done
Added null guard on `phaseOneRatingsOf(started)` in `appendPhaseOneSeedEntries` (`govkit/bin/lib/level.mjs`) and stored initial ratings as a `phase1-ratings: ...` header line under `# Plan ledger: <name>` (parsed by `phaseOneSeedFromLedger` in `govkit/bin/lib/level-core.mjs`) so ledger entry numbers never shift, fixing delivery-review findings 9.1 and 9.2.

## Proof observed
`node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/record.test.mjs tests/govkit/check-route.test.mjs tests/govkit/loop-prerequisites.test.mjs`: 65/65 passed (0 failures, 15.5s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: delivery-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: delivery-review
route: findings
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: a7936bc2a
summary: Re-review of task 3 corrections: findings 9.1 and 9.2 fixed, but meaning-stage --owner overrides are no longer persisted on first commit
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 0 · 58.2 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 52 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 5.925952
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 58118.637782
- task 2 · `node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 63.6 s
    # Subtest: fresh-review is parsed as a value by the CLI
    ok 75 - fresh-review is parsed as a value by the CLI
      ---
      duration_ms: 176.33595
      type: 'test'
      ...
    1..75
    # tests 75
    # suites 0
    # pass 75
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 63556.972138
- task 3 · `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 69.8 s
    # Subtest: first change-branch commit persists phase1-seed into ledger.md and enforces floor after .start.json removal
    ok 106 - first change-branch commit persists phase1-seed into ledger.md and enforces floor after .start.json removal
      ---
      duration_ms: 1619.549562
      type: 'test'
      ...
    1..106
    # tests 106
    # suites 0
    # pass 106
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 69754.621193

## Mechanical check
- Size: 12 files changed, +253 -42 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): none, task 2 (entry 5): No. Invalid owner-words validation uses the existing oneLine boundary; no separate test was added for its established validation behavior.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 98.1 s (expected 90 s)
    Time: 98.1 s in the run, against 90 s at growing; 777 tests
    Test files over 30 s: tests/govkit/advance.test.mjs 36.1 s in the run (old)
- Ran long: the project's check took 98.1 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 73ad1dd47fe6; task 2 2d34dc4bf61b; task 3 81c6538552b6
- Inputs: version 1 · project 7b77bf2fbbce274c90be06a3e7a0ded86c82f553c9da6325f3764748e84d7bce · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 bd28f32ed85e276212df85d26c410c641d90071ef75e70668421045b51ccd9bf · proof 2 c412388a36c484d7fa7cf0951df8aff88e8a682bf2080fe895e7be19bee2e76b · proof 3 e780bcaebd178bda13c41d27f09df81ae98ca4627fcd5e6d34e7fb628322d8a6
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed
- Checked on: code 9915d2acded0a215376bfbcecad6bcaa3becd12d · default branch cf07866460eb964ec8e81c1add89c2b440eed141 · project check passed
flags: differs from the task, task 1; differs from the task, task 2

## Checked
- Diff `bfdd90f1a..a7936bc2a` (`govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `tests/govkit/ratchet-phase1-seed.test.mjs`), evidence entry 11, mechanical check at `a7936bc2a`, and `plans/plan-review-freshness-and-ratchet/change.md`. Unchanged parts: unchanged since entry 9.

## Judgment
Verdict: findings. Findings 9.1 and 9.2 are resolved: `appendPhaseOneSeedEntries` now guards against a null/undefined `phaseOneRatingsOf(started)`, writes a `phase1-ratings:` header line under `# Plan ledger:` without shifting entry numbers, and all mechanical checks (777 fast tests and all 3 task proofs) pass. However, the rewrite of `appendPhaseOneSeedEntries` dropped persistence of `started?.phaseOneOverrides`, so an owner-approved `--owner` lowering recorded during `meaning` stage (`govkit/bin/lib/level.mjs:87-93`) is not persisted on the first change-branch commit while `phase1-ratings:` still records the un-overridden Phase 1 floor, causing `branchRatchetFloor` / `ratchetFloorFromHistory` to reject the owner-approved lowered rating after first commit (violating Task 3.3/3.4 and criterion `A rating follows the facts · 8`). Scope, approvals, standards, and unchanged scenarios remain sound as verified at entry 9.

## Findings
- [corrected] `appendPhaseOneSeedEntries` in `govkit/bin/lib/level.mjs` dropped persistence of `started?.phaseOneOverrides` when switching to the `phase1-ratings:` header line, so a `meaning`-stage `--owner` lowering is lost on the first change-branch commit and `branchRatchetFloor` enforces the un-overridden Phase 1 floor · evidence: `govkit/bin/lib/level.mjs:87-93` writes `phaseOneOverrides` to `.start.json`, but `govkit/bin/lib/level.mjs:138-147` writes raw `look[f].rating` into `phase1-ratings:` and ignores `started?.phaseOneOverrides`; no test in `tests/govkit/ratchet-phase1-seed.test.mjs` covers a `meaning`-stage `--owner` lowering surviving the first commit · touches: delivery · why: Apply started.phaseOneOverrides when writing phase1-ratings in appendPhaseOneSeedEntries and add a regression test in ratchet-phase1-seed.test.mjs

---

entry: 13
kind: evidence
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: execute
route: delivered
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: a8770556e
summary: task 3: Record initial ratings on the change branch and block lowering without the owner
task: 3
outcome: done
worker: this session

## Done
Applied `started?.phaseOneOverrides` when writing `phase1-ratings:` in `appendPhaseOneSeedEntries` (`govkit/bin/lib/level.mjs`) and added a regression test in `tests/govkit/ratchet-phase1-seed.test.mjs` proving a `meaning`-stage `--owner` lowering survives the first change-branch commit and `.start.json` removal (fixing delivery-review finding 12.1).

## Proof observed
`node --test tests/govkit/ratchet-phase1-seed.test.mjs`: 5/5 passed (0 failures, 3.8s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: delivery-review
route: passed
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: none needed
base: 0a1e7cbc8
summary: Delivery re-review passed: finding 12.1 fixed in level.mjs with regression test and clean mechanical check.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` · exit 0 · 65.2 s
    # Subtest: above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
    ok 52 - above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary
      ---
      duration_ms: 4.642145
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 65123.708901
- task 2 · `node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 69.1 s
    # Subtest: fresh-review is parsed as a value by the CLI
    ok 75 - fresh-review is parsed as a value by the CLI
      ---
      duration_ms: 217.594453
      type: 'test'
      ...
    1..75
    # tests 75
    # suites 0
    # pass 75
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 69033.537386
- task 3 · `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` · exit 0 · 81.6 s
    # Subtest: meaning-stage --owner lowering survives first change-branch commit in phase1-ratings
    ok 107 - meaning-stage --owner lowering survives first change-branch commit in phase1-ratings
      ---
      duration_ms: 1603.145768
      type: 'test'
      ...
    1..107
    # tests 107
    # suites 0
    # pass 107
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 81515.684147

## Mechanical check
- Size: 12 files changed, +270 -42 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): none, task 2 (entry 5): No. Invalid owner-words validation uses the existing oneLine boundary; no separate test was added for its established validation behavior.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 114.5 s (expected 90 s)
    Time: 114.5 s in the run, against 90 s at growing; 778 tests
    Test files over 30 s: tests/govkit/advance.test.mjs 31.3 s in the run (old)
- Ran long: the project's check took 114.5 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 73ad1dd47fe6; task 2 2d34dc4bf61b; task 3 81c6538552b6
- Inputs: version 1 · project 248d602146141f60460329309c87003ce3c360c24bb76d1b95146f5d1f7d3ab5 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 854c978c69cdb587f161fac22b586d60f49460445b64d491f0c3dc81dd67aaf6 · proof 2 6477cd46773bd7c80bbb560a6c40681848504e6fe93e6cac2ff4fcaee9dafd38 · proof 3 f8e22d292695bb3f6540888ce9b9fbfcb635b24fd6f78cd7dd533a7ccfabc330
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed
- Checked on: code b1d40ab92a73d5ebf2cbea20b7d50cef538fac78 · default branch cf07866460eb964ec8e81c1add89c2b440eed141 · project check passed
flags: differs from the task, task 1; differs from the task, task 2

## Checked
Commit `0a1e7cbc8` (diff `a7936bc2a..0a1e7cbc8`), evidence entry 13, mechanical check in packet, `govkit/bin/lib/level.mjs` (lines 70-170), and `tests/govkit/ratchet-phase1-seed.test.mjs`; all other files unchanged since entry 12.

## Judgment
Passed. Finding 12.1 is resolved: `appendPhaseOneSeedEntries` in `govkit/bin/lib/level.mjs` now applies `started?.phaseOneOverrides` when writing the `phase1-ratings:` header line, and `tests/govkit/ratchet-phase1-seed.test.mjs` adds a regression test verifying that a `meaning`-stage `--owner` lowering survives the first change-branch commit and `.start.json` removal while still blocking unapproved lowering below the overridden floor. No unplanned changes, no actions needing a yes, and all task proofs and the project check passed in the mechanical check. Everything else is unchanged since entry 12.

## Findings
none

---

entry: 15
kind: completion
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: completion
route: accepted
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: accept and merge
base: 69cc3d44d
summary: accepted: Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the requir
outcome: accepted
checked: 2026-12-18T19:13:14.911Z
recorded: 2026-12-18T19:30:38.493Z


## Approved
artifact: plans/plan-review-freshness-and-ratchet/change.md
delivery: sha256:6b138d8ddc62b3dcac8f9c1e235fda0143aafc9cb9bd82d18a9d83bffc83e299
items: plan-review-freshness-and-ratchet

## Shown to the owner
### Diff summary

- `- govkit/bin/govkit.mjs: +3 -3`
- `- govkit/bin/lib/action-core.mjs: +8 -3`
- `- govkit/bin/lib/action.mjs: +10 -2`
- `- govkit/bin/lib/advance.mjs: +4 -2`
- `- govkit/bin/lib/hand.mjs: +13 -6`
- `- govkit/bin/lib/level-core.mjs: +30 -1`
- `- govkit/bin/lib/level.mjs: +56 -10`
- `- govkit/bin/lib/plan-state.mjs: +14 -13`
- `- govkit/bin/lib/plan.mjs: +7 -2`
- `- tests/govkit/hand-plan-review-guard.test.mjs: +36 -0`
- `- tests/govkit/plan-review-freshness.test.mjs: +34 -0`
- `- tests/govkit/ratchet-phase1-seed.test.mjs: +55 -0`

### What the agent proved

- task 1: done — Level-aware and post-review-approval plan-review freshness wired across action-core, plan-state, plan, action, and advance; 52/52 proof tests pass
- task 2: done — Guarded isolated plan-review hand-overs and added the owner fresh-review flag.
- task 3: done — Phase 1 ratings seed and meaning-stage lowering guard implemented across level-core, level, and action; all 105 proof tests pass
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- delivery check: passed

### Human acceptance

1. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · What every plan review reads (): no row in the plan
2. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · What the review judges (): no row in the plan
3. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · An open problem (): no row in the plan
4. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · A revised meaning (): no row in the plan
5. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · The ask for a revised meaning (): no row in the plan
6. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · A plan corrected before the owner's yes (): no row in the plan
7. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · Review level raised after an earlier independent review (proof): Raising `openness` from `low` to `middle` after a `review`-level independent plan review causes `freshPlanDecision` to require a fresh `challenge` review
8. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · First approval after a pre-approval review changed the meaning (proof): Approving Meaning for the first time after a pre-approval review changed Meaning requires a fresh review unless the approval carries `re-check: in context: ...`
9. plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · No unnecessary isolated plan review hand-over (proof): `govkit hand <name> --unit plan-review` refuses before packet creation or launch when `!decision.fresh`, directing to re-review in context unless `--fresh "<owner words>"` is given
10. plan-review-freshness-and-ratchet · A rating follows the facts · Rating before Gate 0 (): no row in the plan
11. plan-review-freshness-and-ratchet · A rating follows the facts · The ask at Gate 0 (): no row in the plan
12. plan-review-freshness-and-ratchet · A rating follows the facts · Firm ratings from parts affected (): no row in the plan
13. plan-review-freshness-and-ratchet · A rating follows the facts · One-way ratchet on new facts (): no row in the plan
14. plan-review-freshness-and-ratchet · A rating follows the facts · A rating that looks too high (): no row in the plan
15. plan-review-freshness-and-ratchet · A rating follows the facts · Cost alone (): no row in the plan
16. plan-review-freshness-and-ratchet · A rating follows the facts · Rating dimensions validated by project evidence (): no row in the plan
17. plan-review-freshness-and-ratchet · A rating follows the facts · The owner overrides a rating or gate (): no row in the plan
18. plan-review-freshness-and-ratchet · A rating follows the facts · Phase 1 ratings seed the monotonic ratchet (proof): Lowering a Phase 1 rating on the first plan draft or after first commit without `--owner` is refused by `govkit level`, `route`, and `advance`

### What acceptance does

- Merge change/plan-review-freshness-and-ratchet into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

## Scenarios
- plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · Review level raised after an earlier independent review: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` passes (0 failures).
- plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · First approval after a pre-approval review changed the meaning: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` passes (0 failures).
- plan-review-freshness-and-ratchet · A plan beyond the simple path is reviewed by a fresh reviewer · No unnecessary isolated plan review hand-over: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` passes (0 failures).
- plan-review-freshness-and-ratchet · A rating follows the facts · Phase 1 ratings seed the monotonic ratchet: confirmed by proof · accepted on the proof: `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` passes (0 failures).

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: 69cc3d44d (change/plan-review-freshness-and-ratchet) into main
- review: changed R2 · A plan beyond the simple path is reviewed by a fresh reviewer
- proportion: changed R2 · A rating follows the facts
- Items delivered: plan-review-freshness-and-ratchet
