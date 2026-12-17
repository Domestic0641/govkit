# Plan ledger: execution-safety

---

entry: 1
kind: plan-review
record: plan-ledger
plan: execution-safety
action: plan-review
route: findings
date: 2026-12-17
session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
authority: none needed
base: 974ceb4ab
summary: Plan ratings and scope match the item, but six findings must be settled before approval: post-approval exception loophole and ceiling comparison rule, missing CLI --owner wiring, legacy cheap-executor config collision, missing affected tests and atomicTaskProblems update, missing plan.md template/docs and planning.md stage coverage, and plan-ask/warning boundary wiring.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Checked
- Commit `974ceb4ab` on `change/execution-safety`.
- Packet inputs: purposes (`model-selection`, `sessions`), item `execution-cost-guard`, current requirements (`capabilities/model-selection.md`, `capabilities/sessions.md`, `kit-text`), research `#322`, `#327`, `#355`, `#362`, `#363`, and `plans/execution-safety/plan.md`.
- Repository sources verified directly: `govkit/bin/govkit.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `AGENTS.md`, and `rg` inventory of `cheap-executor` across `govkit/`, `tests/govkit/`, and `tests/govkit-slow/`.

## Judgment
Verdict: **findings** (do not put to the owner until the six open findings below are settled).

- **Meaning against item and purposes:** The plan covers every scenario of `execution-cost-guard` and stays within `model-selection`, `sessions`, and `Not included`. However, Decision 2 ("Scoped owner exception binding without a new parallel ledger") reintroduces the post-approval escalation gap documented in research `#322` unless launch-time checking verifies the owner-approved plan commit rather than trusting `HEAD` task `Profile:` lines, and `exceedsWorkerCeiling` needs an explicit default-deny rule for resolved `(provider, model)` pairs outside `executor`/`strong-executor`.
- **Parts affected and tasks:** Incomplete. `govkit/bin/govkit.mjs` (missing `owner: flags.owner` pass-through to `hand()`), `govkit/records/plan.md` (still names `cheap-executor`), `govkit/bin/lib/record-cmd.mjs` (caller of `checkPlan`), and 11 fast/slow test files that hardcode `cheap-executor` or `escalateProfile('cheap-executor')` are omitted from `Parts affected` and tasks. `govkit/bin/lib/plan.mjs:905` (`atomicTaskProblems`) will also conflict with `SLOTS` once `cheap-executor` is removed, and Task 1.2 does not resolve the key collision when legacy configs define both `cheap-executor` and `executor`. Task 3 splits plan-ask formatting into `action-core.mjs` instead of extending `plan.mjs`'s existing `planShown`/`reviewedShown` owner.
- **Kit text and documentation:** `govkit/records/plan.md` is missing from `Kit text proof` and `Documentation` (`kit-text` R3, Documentation standard rule 3). `govkit/cards/planning.md` only updates Step 20 (`When: review-first`), leaving `simple` (Step 16) and `ask-first` (Step 19) planners without the design-before-slicing guidance. `AGENTS.md:38` and `govkit/docs/` still document `cheap-executor` and are omitted from `Documentation` (or not explicitly deferred).
- **Tests:** The five planned test areas follow the Testing standard, including justification for the two slow-lane files, but the plan omits the existing fast and slow-lane tests broken by the profile rename (and the repo's temporary slow-lane rule requiring affected `tests/govkit-slow/` files in a task's `Proof:`).
- **Risks and assumptions:** Reasonable for the listed items, except the legacy-config assumption understates the dual-key (`cheap-executor` + `executor`) collision risk.
- **Ratings and route (confirmed):**
  - `Risk: middle` — confirmed: strengthens dispatch/stop guards on the change branch and is reversible, with real spend/live-worker risk if defective.
  - `Openness: low` — confirmed: narrow scope is settled by the approved item and prior follow-ups with no open architectural choice for the owner.
  - `Reach: middle` — confirmed: spans model/profile resolution, plan check/ask, loop retry/stop, hand/launch cancellation, and kit text across two capabilities (`model-selection` and `sessions`).
  - Route (`review-first` / `low` tier) follows from these ratings and is right.

## Findings
- [corrected] Launch-time exception verification and ceiling comparison leave a post-approval loophole: Decision 2 accepts a task's `Profile:` line as an approved exception without verifying that the owner's approval commit actually covered that task (on `ask-first` plans tasks are written after approval, and after review tasks can be edited via `corrected`), and Task 2.1 does not specify default-deny when a resolved `(provider, model)` matches neither `executor` nor `strong-executor` · evidence: plan Decisions & Task 2.1–2.2; research `#322`; `govkit/bin/lib/models-core.mjs:87-99` (no cross-model ranking) · touches: meaning · why: Added default-deny exceedsWorkerCeiling in models-core.mjs and verified committed approval ledger matching exact task + resolved tuple (or single-hand --owner) in Decisions and Task 2.
- [corrected] `govkit/bin/govkit.mjs` is missing from `Parts affected` and Task 2 even though Decision 2 relies on `govkit hand ... --owner "<words>"` for single-hand scoped exceptions · evidence: `govkit/bin/govkit.mjs:164-166` does not forward `owner: flags.owner` to `hand(ctx, ...)` · touches: tasks · why: Added govkit/bin/govkit.mjs to Parts affected and Task 2.2 to forward --owner to hand(ctx, ...).
- [corrected] Legacy `cheap-executor` compatibility in Task 1.2 does not handle the collision when an existing `workers:` block defines both `cheap-executor` and `executor` (without `strong-executor`), risking overwriting `executor` with the stronger model or dropping `strong-executor` · evidence: `govkit/bin/lib/models-core.mjs:55-61`; `govkit/config/model-roles.yaml:8-14`; plan Task 1.2 · touches: tasks · why: Specified two-tier legacy mapping in Task 1.2: when both cheap-executor and executor exist without strong-executor, map cheap-executor to executor and executor to strong-executor.
- [corrected] `Parts affected`, `Tests`, and tasks omit existing code and tests broken by removing `cheap-executor` from `SLOTS` and changing `escalateProfile`: `govkit/bin/lib/plan.mjs:905` (`atomicTaskProblems`), fast tests (`tests/govkit/provider.test.mjs`, `hold.test.mjs`, `loop-cli.test.mjs`, `loop-integration.test.mjs`, `render.test.mjs`), and slow-lane tests (`tests/govkit-slow/loop-hand.test.mjs`, `hand-rereview.test.mjs`, `hand-packets.test.mjs`, `deliver.test.mjs`, `action-corrections.test.mjs`, `open.test.mjs`, which also need naming in a task `Proof:` per `AGENTS.md`) · evidence: `rg -l cheap-executor` on `974ceb4ab`; `govkit/bin/lib/plan.mjs:905`; `tests/govkit/provider.test.mjs:105-168`; `tests/govkit-slow/loop-hand.test.mjs:69` · touches: tasks · why: Added plan.mjs atomicTaskProblems to Task 3 and added Tasks 8, 9, and 10 covering all affected fast and slow-lane tests with slow-lane files named in Proof:.
- [corrected] Kit text and documentation coverage is incomplete: `govkit/records/plan.md:123` still instructs `cheap-executor` and is missing from `Parts affected`, `Kit text proof`, `Documentation`, and Task 7 (`kit-text` R3); `govkit/cards/planning.md` only updates Step 20 (`When: review-first`), missing `simple` (Step 16) and `ask-first` (Step 19); and `AGENTS.md:38` plus `govkit/docs/{hand-over,install-and-update,action-command,ratings-policy,what-every-record-asks}.md` still document `cheap-executor` without being listed in `Documentation` or explicitly deferred · evidence: `govkit/records/plan.md:123`; `govkit/cards/planning.md:129-177`; `AGENTS.md:38`; research `#322` · touches: meaning · why: Added govkit/records/plan.md and all three planning.md task-writing steps (16, 19, 20) to Kit text proof and Task 7; added AGENTS.md to Task 8; explicitly deferred the 5 govkit/docs/ reference guides in Not included.
- [corrected] Task 3 splits the plan-ask boundary into `action-core.mjs` instead of extending `plan.mjs`'s existing `planShown`/`reviewedShown` owner (`Code design standard` rule 1), and omits `govkit/bin/lib/record-cmd.mjs` and a separate non-blocking warning channel for the >4 `Write:` / >5 steps review-trigger warning so `checkPlan` does not treat warnings as refusals · evidence: `govkit/bin/lib/plan.mjs:933,1107-1163`; `govkit/bin/lib/record-cmd.mjs:541`; `govkit/bin/lib/action.mjs:1644`; plan Task 3 · touches: tasks · why: Kept plan-ask summary in plan.mjs (planShown/reviewedShown), removed action-core.mjs, and added record-cmd.mjs plus a separate non-blocking warnings channel in plan.mjs.
