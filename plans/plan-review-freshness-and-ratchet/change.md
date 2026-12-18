# Intent
Items: plan-review-freshness-and-ratchet

## Purpose
- review, proportion: Today, raising a plan's openness after a pre-approval review or approving a changed Meaning after a pre-approval review fails to trigger a fresh challenge review, while a planner can still hand out unnecessary isolated plan reviews when an in-context re-check is due. In addition, Phase 1 ratings live only in the intake session's start record, allowing a new planner worktree to lower a Phase 1 rating without owner approval.

## Ratings & models
Risk: middle: Changes review/approval freshness sequencing, plan-review hand-over guard, and monotonic rating ratchet on a branch with focused tests and independent review
Openness: middle: Persistence format for Phase 1 ratings on the change branch and explicit fresh-review override flag were settled from alternatives in planning
Reach: middle: Touches 7 coupled core govkit/bin/lib modules (action-core, plan-state, action, hand, level-core, level, advance), 2 capability files, and 3 new focused test files
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- A fresh independent plan review is required whenever the review level rises above prior independent reviews (for example, from `review` to `challenge`), or when a plan receives its first Meaning approval after a pre-approval review changed the Meaning without an approved in-context re-check.
- Handing a plan review to an isolated reviewer is refused when no fresh review is due, directing the planner to re-review in context unless the owner explicitly requested a fresh review.
- Phase 1 ratings are persisted onto the change branch when planning starts in a change worktree and seed the monotonic rating ratchet, so no Phase 1 rating can be lowered without the owner's words.

## Definition of Done
- Raising `openness` from `low` to `middle` after a `review`-level plan review triggers a full fresh `challenge` plan review automatically, matching the approval text.
- Attempting to hand out an isolated plan review when only an in-context re-check is due fails cleanly with guidance to re-review in context.
- Attempting to lower a Phase 1 rating in a newly opened planner worktree without `--owner` is refused by the ratchet.

## Not included
- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

## Depends on
- none

## Capability deltas
- review: change A plan beyond the simple path is reviewed by a fresh reviewer (R2) (9 scenarios)
- proportion: change A rating follows the facts (R2) (9 scenarios)

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- none

# Plan

## Executive summary
- Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the required review level rises above prior independent reviews, e.g., `review` → `challenge`) and post-review-approval-aware (requiring a fresh review on first Meaning approval after a pre-approval review changed Meaning unless the approval explicitly authorizes `re-check: in context: ...`).
- Guard `govkit hand <name> --unit plan-review` in `govkit/bin/lib/hand.mjs` using `freshPlanDecision` so isolated plan-review hand-overs are refused with in-context re-review guidance when no fresh review is due, unless explicitly requested by the owner via `--fresh "<owner words>"`.
- Enforce the one-way rating rule in `govkit/bin/lib/level-core.mjs` and `govkit/bin/lib/level.mjs` starting from the initial (Phase 1) ratings: check the worktree's start record during the uncommitted `meaning` stage, record the initial ratings into `plans/<name>/ledger.md` on the first change-branch commit (`plan written` / `plan approved`), and check them in order in `ratchetFloorFromHistory`, `level.mjs`, `action.mjs`, and `advance.mjs` so no rating can be lowered without the owner's words.
- Update `capabilities/review.md` and `capabilities/proportion.md` with the approved scenarios. No card, rule, or template prose is changed, and no delivery-review, execution-loop, or legacy branch migration changes are included.

## Decisions

### Persistence format for Phase 1 ratings on the change branch
- **Choice:** Enforce the Phase 1 ratings from the worktree's start record during the uncommitted `meaning` stage, and persist the Phase 1 ratings anchor into `plans/<name>/ledger.md` atomically on the first change-branch commit (`plan written` / `plan approved`), seeding `ratchetFloorFromHistory` in `level-core.mjs`.
- **Why:** Preserves the documented invariant that nothing is committed on `change/<name>` before `plan written` / approval, keeps all plan governance history in one ledger file without adding a new tracked artifact, and prevents lowering a Phase 1 rating both on the first plan draft and after `.start.json` is deleted.
- **Rejected:** Committing a separate Phase 1 snapshot file immediately when the worktree opens (conflicts with the no-commit-before-approval lifecycle and breaks branch/stage detection assumptions); referencing a moving `records` branch tip (cross-branch atomicity and availability complexity).

### Explicit owner request flag for isolated plan-review hand-over
- **Choice:** Add `--fresh "<owner words>"` to `govkit hand <name> --unit plan-review` (validated as non-empty one-line plain words) rather than overloading `--owner`.
- **Why:** `--owner` on `govkit hand` already serves model-ceiling exceptions (`hand.mjs:436-440`); a dedicated `--fresh` flag keeps the two owner authorizations distinct and unambiguous.
- **Rejected:** Reusing `--owner` for both model-ceiling exceptions and forced fresh reviews (could silently bypass the freshness guard when only a model exception was intended).

### Explicit in-context re-check authorization on first Meaning approval
- **Choice:** Retain `approved: meaning` and allow a validated `re-check: in context: <findings>` header on first Meaning approval only when a pre-approval review and Meaning change occurred, shown and fingerprinted in the owner ask.
- **Why:** Reuses the existing `re-check` ledger contract and validation in `records-core.mjs` / `action-core.mjs` without introducing a new approval kind or template change.
- **Rejected:** Adding a new approval ledger kind or template section (unnecessary surface area and would require template prose changes outside scope).

## Simpler alternatives considered
- Checking only `govkit level` during `open` stage: rejected because direct edits to the first plan draft or `govkit level` during `meaning` stage could still lower a Phase 1 rating before the first commit.
- Checking review level only in `hand.mjs`: rejected because `action.mjs` route checks and `plan-state.mjs` must share one single decision owner (`freshPlanDecision`) to avoid divergent freshness rules.

## Risks and assumptions
- Assumes: Existing `plans/<name>/ledger.md` entries on legacy branches without a Phase 1 anchor or without a `level` header on prior plan reviews must remain readable (checked: research report `#410` inspected `action-core.mjs` and `level-core.mjs`).
- Risk: Existing slow tests that run `govkit hand <name> --unit plan-review` on a re-review fixture might expect an isolated hand-over when `!decision.fresh` → verified by running `tests/govkit-slow/hand-rereview.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` in Task 2 proof.
- Risk: Persisting Phase 1 ratings in `plans/<name>/ledger.md` could affect ledger entry validation → verified by running `validateEntry` and `tests/govkit/advance.test.mjs` + `tests/govkit-slow/action-intent.test.mjs` in Task 3 proof.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| plan-review-freshness-and-ratchet | A plan beyond the simple path is reviewed by a fresh reviewer | Review level raised after an earlier independent review | Raising `openness` from `low` to `middle` after a `review`-level independent plan review causes `freshPlanDecision` to require a fresh `challenge` review | proof |
| plan-review-freshness-and-ratchet | A plan beyond the simple path is reviewed by a fresh reviewer | First approval after a pre-approval review changed the meaning | Approving Meaning for the first time after a pre-approval review changed Meaning requires a fresh review unless the approval carries `re-check: in context: ...` | proof |
| plan-review-freshness-and-ratchet | A plan beyond the simple path is reviewed by a fresh reviewer | No unnecessary isolated plan review hand-over | `govkit hand <name> --unit plan-review` refuses before packet creation or launch when `!decision.fresh`, directing to re-review in context unless `--fresh "<owner words>"` is given | proof |
| plan-review-freshness-and-ratchet | A rating follows the facts | Phase 1 ratings seed the monotonic ratchet | Lowering a Phase 1 rating on the first plan draft or after first commit without `--owner` is refused by `govkit level`, `route`, and `advance` | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on `change/plan-review-freshness-and-ratchet` with no external writes, pushes, installs, or kit-text limit raises.

## Not included
- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

## Parts affected
- `govkit/bin/lib/action-core.mjs`: add ordered review-level comparison (`review` < `challenge`) and post-review first-approval check to `freshPlanDecision` · used by: `plan-state.mjs`, `action.mjs`, `hand.mjs`
- `govkit/bin/lib/plan-state.mjs`: pass current required `level` and `meaningChanged` into `freshPlanDecisionCore`; preserve explicit `re-check` on first Meaning approval after pre-approval review changed Meaning · used by: `action.mjs`, `hand.mjs`
- `govkit/bin/lib/plan.mjs`: include `re-check` recommendation/authorization line in `reviewedShown` when a pre-approval review changed Meaning · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: wire updated `freshPlanDecision` on review/approval routes, persist Phase 1 ratings anchor into `plans/<name>/ledger.md` on first change-branch commit, and enforce Phase 1 floor against draft/committed ratings · used by: `govkit/bin/govkit.mjs`, `advance.mjs`
- `govkit/bin/lib/hand.mjs`: guard `plan-review` hand-over in `handRun` with `freshPlanDecision` before packet creation/launch, with `--fresh-review "<owner words>"` override · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/govkit.mjs`: add `--fresh-review` value flag to `allowed.hand` and pass it to `hand(...)` dispatch · used by: CLI entrypoint
- `govkit/bin/lib/level-core.mjs`: accept `seedFloor` in `ratchetFloorFromHistory` and enforce chronological owner-override verification · used by: `level.mjs`, `action.mjs`
- `govkit/bin/lib/level.mjs`: enforce Phase 1 start-record floor during `meaning` stage and pass persisted ledger Phase 1 floor into `ratchetFloorFromHistory` in `branchRatchetFloor` · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/lib/advance.mjs`: ensure advance-time rating tamper check honors the seeded Phase 1 floor · used by: `govkit/bin/govkit.mjs`
- `capabilities/review.md`: add the 3 approved scenarios under R2 · used by: kit requirements and reviews
- `capabilities/proportion.md`: add the approved Phase 1 ratchet scenario under R2 · used by: kit requirements and reviews
- `new: tests/govkit/plan-review-freshness.test.mjs`: pure unit tests for level-aware and post-review-approval `freshPlanDecision` · used by: fast test suite
- `new: tests/govkit/hand-plan-review-guard.test.mjs`: focused tests for `handRun` plan-review refusal and `--fresh` override · used by: fast test suite
- `new: tests/govkit/ratchet-phase1-seed.test.mjs`: focused pure and integration tests for Phase 1 floor seeding, draft-stage refusal, ledger persistence, and chronological overrides · used by: fast test suite
- Evidence read: research report `.govkit/drafts/plan-plan-review-freshness-and-ratchet/research.report.md` (static inspection of `action-core.mjs`, `plan-state.mjs`, `action.mjs`, `hand.mjs`, `level.mjs`, `level-core.mjs`, `place-state.mjs`, `advance.mjs`, and fast/slow test pins).

## What changes where

| Part | Where | What changes |
|---|---|---|
| `action-core.mjs` | `freshPlanDecision` | Compare ordered `REVIEW_LEVELS` (`review` < `challenge`) against last independent review's `level`; require fresh review on post-review first Meaning approval when `meaningChanged` unless `re-check: in context: ...` |
| `plan-state.mjs` | `freshPlanDecision`, approval composer | Compute `level` from `follows(parsePlan(nowText)).review` and `meaningChanged` from `approvedOf(was) !== approvedOf(now)`; allow `re-check` on first Meaning approval after pre-approval Meaning change |
| `hand.mjs` | `handRun` (`plan-review`) | Check `freshPlanDecision` before packet creation/launch; refuse with in-context guidance when `!fresh` unless `--fresh "<owner words>"` |
| `level-core.mjs` | `ratchetFloorFromHistory` | Accept `seedFloor` parameter; process commits and owner overrides chronologically |
| `level.mjs` | `levelRun`, `branchRatchetFloor` | Enforce start-record Phase 1 floor in `meaning` stage; read persisted Phase 1 floor from `plans/<name>/ledger.md` (or `.start.json`) |
| `action.mjs` | first change-branch commit & rating checks | Persist Phase 1 ratings anchor into `plans/<name>/ledger.md` on first commit; enforce seeded floor on route/advance |

## Kit text proof
not applicable: no card, rule, or template prose is changed; enforced purely in kit commands and evaluators.

## Research relied on
- `#410` (drafted report): mapped exact code seams in `action-core.mjs`, `plan-state.mjs`, `action.mjs`, `hand.mjs`, `level.mjs`, `level-core.mjs`, `place-state.mjs`, `advance.mjs`, persistence alternatives for Phase 1 ratings, and affected fast/slow test pins.

## Tasks

### Tests
- Level-aware `freshPlanDecision` (raising `review` → `challenge`, same/higher level satisfied, absent/unknown legacy level fails conservatively) · prevents silent bypass of challenge review · pure in-process test in `tests/govkit/plan-review-freshness.test.mjs` · Task 1
- Post-review first Meaning approval freshness (changed Meaning without `re-check` requires fresh review; explicit `re-check: in context: ...` allows in-context; `> half` replaced still requires fresh) · prevents unreviewed Meaning changes after pre-approval review · pure in-process test in `tests/govkit/plan-review-freshness.test.mjs` · Task 1
- `hand --unit plan-review` refusal when `!decision.fresh` (no packet created, no launch, clear in-context guidance) and acceptance when `--fresh "<owner words>"` is given or `decision.fresh` is true · prevents unnecessary isolated plan reviews · focused test in `tests/govkit/hand-plan-review-guard.test.mjs` · Task 2
- Phase 1 rating floor seeding in `ratchetFloorFromHistory` (chronological owner overrides, no retroactive lowering), `meaning`-stage refusal in `levelRun`, and durable persistence in `plans/<name>/ledger.md` across `.start.json` removal · prevents lowering Phase 1 ratings without `--owner` · focused pure and repo-lifecycle test in `tests/govkit/ratchet-phase1-seed.test.mjs` · Task 3

### Documentation
- none: no user-facing documentation files or kit prose are changed.

### 1. Enforce level-aware and post-review-approval plan-review freshness
Realizes: A plan beyond the simple path is reviewed by a fresh reviewer
Write: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/advance.mjs`, `new: tests/govkit/plan-review-freshness.test.mjs`
Read: `govkit/bin/lib/records-core.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`
Verify: command
Actions: none
- 1.1 `new: tests/govkit/plan-review-freshness.test.mjs`: add red tests covering level-raised freshness (`review` → `challenge`, prior `challenge` covers `review`, both `passed` and `findings` independent reviews qualify, legacy absent level fails conservatively), post-review first Meaning approval with/without `re-check: in context: ...`, and Gate 3 `records.planReview` requiring `!freshPlanDecision(...).fresh`; verify red before code edits.
- 1.2 `govkit/bin/lib/action-core.mjs`: extend `freshPlanDecision` with ordered review-level comparison (`REVIEW_LEVELS = ['review', 'challenge']`, returning `why: 'level'` when raised or prior level absent/unknown) and `meaningChanged` post-review first-approval handling (`why: 'post-review-approval'` unless `re-check: in context: ...`).
- 1.3 `govkit/bin/lib/plan-state.mjs`: compute current required `level` and `meaningChanged` in `freshPlanDecision`, and allow `re-check` to be retained on first Meaning approval only when a pre-approval review and Meaning change occurred.
- 1.4 `govkit/bin/lib/plan.mjs`: include the `re-check` line in `reviewedShown` when a pre-approval review changed Meaning so it is shown and fingerprinted in the owner ask.
- 1.5 `govkit/bin/lib/action.mjs`: update `checkIndependent` for the new `why` codes (`level`, `post-review-approval`), and update `planApprovedRun` to carry `re-check` on the `newEntry` first Meaning approval when shown and approved.
- 1.6 `govkit/bin/lib/advance.mjs`: update Gate 3 (`records.planReview`) to require `Boolean(reviewed) && !freshPlanDecision({repo, t, action: 'plan-review'}).fresh`.
Proof: `node --test tests/govkit/plan-review-freshness.test.mjs tests/govkit/reviewed-approval-form.test.mjs tests/govkit-slow/action-corrections.test.mjs` passes (0 failures).
Where: a worker
Profile: executor: clear code seam with command-run proof

### 2. Refuse unnecessary isolated plan-review hand-overs
Realizes: A plan beyond the simple path is reviewed by a fresh reviewer
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`, `new: tests/govkit/hand-plan-review-guard.test.mjs`
Read: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/level-core.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Verify: command
Actions: none
- 2.1 `new: tests/govkit/hand-plan-review-guard.test.mjs`: add red tests proving `handRun` (and CLI parsing via `govkit.mjs`) refuses `plan-review` when `!decision.fresh` without creating a packet or launching a worker, accepts `--fresh-review "<owner words>"`, and still allows required fresh reviews; verify red before code edits.
- 2.2 `govkit/bin/govkit.mjs`: add `--fresh-review` value flag to `allowed.hand` and pass it into `hand(...)` dispatch (distinct from the global boolean `--fresh` switch).
- 2.3 `govkit/bin/lib/hand.mjs`: check `freshPlanDecision({repo, t, action: 'plan-review'})` in `handRun` before packet creation and launch, refusing with in-context re-review guidance when `!decision.fresh` unless `--fresh-review "<owner words>"` (validated one-line plain words) is supplied; also handle the new `why` codes (`level`, `post-review-approval`) in `reviewInputs`.
Proof: `node --test tests/govkit/hand-plan-review-guard.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes (0 failures).
Where: a worker
Profile: executor: clear code seam with command-run proof

### 3. Record initial ratings on the change branch and block lowering without the owner
Realizes: A rating follows the facts
Write: `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/advance.mjs`, `new: tests/govkit/ratchet-phase1-seed.test.mjs`
Read: `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/advance.test.mjs`
Verify: command
Actions: none
- 3.1 `new: tests/govkit/ratchet-phase1-seed.test.mjs`: add red tests for seeded `ratchetFloorFromHistory` (including chronological owner overrides), `meaning`-stage lowering refusal without `--owner` and preservation of `--owner` overrides across the first commit, unified `checkRatingsHeld`, and durable Phase 1 floor persistence in `plans/<name>/ledger.md` after `.start.json` removal; verify red before code edits.
- 3.2 `govkit/bin/lib/level-core.mjs`: extend `ratchetFloorFromHistory(commits, ledgerEntries, seedFloor)` to seed initial floors from `seedFloor` and verify owner overrides chronologically.
- 3.3 `govkit/bin/lib/level.mjs`: enforce start-record Phase 1 ratings during `meaning` stage in `levelRun` (recording any `--owner` lowering in `.start.json` for first-commit persistence), and pass persisted Phase 1 ratings from `plans/<name>/ledger.md` (`kind: owner-answer`, `action: level`, `route: phase1-seed`) or `.start.json` as `seedFloor` in `branchRatchetFloor` (run sequentially after Task 1 since both edit `action.mjs` and `advance.mjs`).
- 3.4 `govkit/bin/lib/action.mjs`: unify `checkRatingsHeld` onto `branchRatchetFloor`/`ratchetFloorFromHistory`, and persist the `validateEntry`-compatible `phase1-seed` entry (plus any `meaning`-stage `--owner` override entry) into `plans/<name>/ledger.md` on the first change-branch commit (`plan written` / `plan approved`).
- 3.5 `govkit/bin/lib/advance.mjs`: ensure advance-time rating validation enforces the seeded Phase 1 floor via the unified helper.
Proof: `node --test tests/govkit/ratchet-phase1-seed.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` passes (0 failures).
Where: a worker
Profile: executor: clear code seam with command-run proof

# Delivery

## Diff summary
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

## What the agent proved
- task 1: done — Level-aware and post-review-approval plan-review freshness wired across action-core, plan-state, plan, action, and advance; 52/52 proof tests pass
- task 2: done — Guarded isolated plan-review hand-overs and added the owner fresh-review flag.
- task 3: done — Phase 1 ratings seed and meaning-stage lowering guard implemented across level-core, level, and action; all 105 proof tests pass
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- task 3: done — task 3: Record initial ratings on the change branch and block lowering without the owner
- delivery check: passed

## Human acceptance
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

## Follow-ups raised
- none

## What acceptance does
- Merge change/plan-review-freshness-and-ratchet into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
