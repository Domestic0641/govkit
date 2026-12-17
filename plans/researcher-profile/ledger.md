# Plan ledger: researcher-profile

---

entry: 1
kind: plan-review
record: plan-ledger
plan: researcher-profile
action: plan-review
route: findings
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: none needed
base: f859e5de3
summary: Three open findings: missing launch.mjs in parts/Task 2, untested modelsList change in Task 2, and budget-stopped research #373 relied on without closing gaps or flagging it.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Checked
Commit `f859e5de3` on `change/researcher-profile`. Checked the plan, item `researcher-profile`, purpose and current requirements for `model-selection`, research report `#373`, and repository files: `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/rules/ratings.md`, `govkit/docs/hand-over.md`, `govkit/docs/install-and-update.md`, `tests/govkit/models.test.mjs`, `tests/govkit/launch.test.mjs`, and `tests/govkit/provider.test.mjs`.

## Judgment
Verdict: findings (not ready to pass to owner approval until settled).

- **Scope & meaning vs item/purpose:** The design aligns with item `researcher-profile` and `model-selection` purpose (unit-specific ceiling, `workers.researcher` default for research only, `roles.worker` unchanged, tasks barred from `researcher`). However, `Parts affected` and `What changes where` omit `govkit/bin/lib/launch.mjs`, which is the actual call bridge (`resolveRole`) between `hand.mjs` and `resolveModels`.
- **Research relied on:** Report `#373` has `outcome: stopped at the budget` and explicitly warns it did not establish every exact affected file and must not alone support final meaning. Under `rules/research.md`, a budget-stopped report cannot support meaning unless the owner has seen that it did, and the planner's direct inspection omitted `launch.mjs`, `hand.mjs`, `hand-core.mjs`, and `plan.mjs`.
- **Tasks, proofs & standards:** Code-design boundaries (pure core in `profiles.mjs`/`models-core.mjs`, thin shell in `models.mjs`/`launch.mjs`/`hand.mjs`) and the Documentation section (`hand-over.md`, `install-and-update.md`, reader and point named) meet the standards. Task 4's `Profile: low.planner` is justified under `AGENTS.md` (final wording for user-facing documentation) and will surface as a scoped exception in the plan ask. Task sizes are bounded (at most 4 Write files and 4 steps). However, Task 2 edits `modelsList` in `models.mjs` without including `tests/govkit/models.test.mjs` in `Write:` or `Proof:` (contradicting Risk 2) and without a planned test proving `govkit models` lists `researcher` under worker profiles and shows it as the research default (Item `You will see` / `How each scenario is shown` row 1). Also, `launch.mjs` is missing from Task 2's `Write:` and steps.
- **Risks & assumptions:** Assumption 1 (`hand.mjs` passes `unit` into model resolution) fails unless `launch.mjs:resolveRole` accepts and forwards `unit`. Risk 2 claims Task 2 runs `tests/govkit/models.test.mjs`, which Task 2's `Proof:` omits.
- **Ratings & route:** Risk `middle` (touches safety guard/ceiling allowlist) and Reach `middle` (a few interconnected model-selection/hand-over/plan-check/docs parts) are right. Openness `low` cites the settled design rather than the problem as brought (note below), but even at `middle` the difficulty tier (`medium`), review level (`review`), and route (review before owner approval) are unchanged.

## Findings
- [corrected] `govkit/bin/lib/launch.mjs` is missing from `Parts affected`, `What changes where`, and Task 2 (`Write:` and steps): `hand.mjs:414` calls `resolveRole` in `launch.mjs:25-28`, not `resolveModels` directly, so without threading `unit` through `resolveRole`, research hand-overs will never pass `unit` to `resolveModels` · evidence: `govkit/bin/lib/hand.mjs:414`, `govkit/bin/lib/launch.mjs:25-28` · touches: meaning · why: Added launch.mjs to Parts affected, What changes where, and Task 3 (resolveRole threads unit to resolveModels)
- [corrected] Research report `#373` has `outcome: stopped at the budget` and states it must not alone support final meaning, yet the plan relies on it without noting that it stopped at its budget (for the owner to see per `rules/research.md`) or completing direct inspection of `hand.mjs`, `launch.mjs`, `hand-core.mjs`, and `plan.mjs` · evidence: research `#373` (`outcome: stopped at the budget`, `Not checked`) and `Parts affected` (`Evidence read`) · touches: meaning · why: Noted #373 stopped at its budget and directly inspected launch.mjs, hand.mjs, hand-core.mjs, and plan.mjs
- [corrected] Task 2 modifies `modelsList` in `govkit/bin/lib/models.mjs` without adding a planned test proving `govkit models` lists `researcher` under worker profiles and as the research default (required by `How each scenario is shown` row 1) and without listing `tests/govkit/models.test.mjs` in Task 2 `Write:` or `Proof:` (contradicting Risk 2; `tests/govkit/models.test.mjs:239` asserts exact `modelsList` output for `worker`) · evidence: plan `Tests`, Task 2 `Write:`/`Proof:`, Risk 2, `tests/govkit/models.test.mjs:239` · touches: tasks · why: Split models.mjs and tests/govkit/models.test.mjs into Task 2 with a planned test for modelsList showing researcher
- [note] Once `'researcher'` is added to `WORKERS` and `SLOTS`, validate `taskProfile.name` in `govkit/bin/lib/profiles.mjs:38` and `loopIdentity` in `govkit/bin/lib/hand-core.mjs:173` against `TASK_SLOTS` (and `atomicTaskProblems` in `govkit/bin/lib/plan.mjs:905` against `['executor', 'strong-executor']`) so `'researcher'` cannot slip through non-plan task paths.
- [note] `govkit/bin/lib/hand.mjs:419` hardcodes `exceeds the worker ceiling (strong-executor): ... for this exact task and model`; for `unit === 'research'`, naming the research ceiling (`researcher`, `executor`, `strong-executor`) avoids a misleading refusal message.
- [note] `Openness: low` reasons from the settled design rather than the problem as brought (`rules/ratings.md`: "Choosing an answer does not lower it"); even if raised to `middle`, the tier (`medium`), review level (`review`), and route are unchanged.

---

entry: 2
kind: approval
record: plan-ledger
plan: researcher-profile
action: planning
route: plan approved
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: Appprve
base: ee2cd7aae
summary: Add a third worker profile, `workers.researcher`, alongside `executor` and `strong-executor`, configurable per host, per project, and inside named profile sets,
approved: meaning
checked: 2026-12-17T14:24:16.513Z
recorded: 2026-12-17T14:24:58.785Z


## Approved
The plan plans/researcher-profile/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 2ed0190340c9; the plan at ee2cd7aae).
## Shown to the owner
### Item 1 of 1: Add a separate researcher worker profile for research (updated)

**Requirements (updated)**

Updated requirements in model-selection.

Unchanged sections omitted: Why, What changes, You will see, Not included.

### How it will be built

- Add a third worker profile, `workers.researcher`, alongside `executor` and `strong-executor`, configurable per host, per project, and inside named profile sets, shipping with the same default model and effort as `strong-executor`.
- Route research hand-overs (`unit === 'research'`) to `researcher` by default, while keeping plan tasks on `executor` by default or `strong-executor` with a stated reason and refusing `Profile: researcher` on tasks at plan check and in non-plan task paths.
- Enforce a unit-specific worker ceiling in `models-core.mjs`: research hand-overs are confined to `researcher` (at or below its configured effort) without an exception and never use `executor` or `strong-executor`, while task hand-overs remain capped at `executor` and `strong-executor`.
- Leave `roles.worker` unchanged (no separate `roles.researcher`), keep `models.worker` overrides applying as today, and leave research completeness and one-command dispatch to their own items.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Worker slot list & pick rule | `govkit/bin/lib/profiles.mjs` | Add `'researcher'` to `WORKERS`; export `TASK_WORKERS` and `TASK_SLOTS`; validate `taskProfile.name` against `TASK_SLOTS`; `pickSlot('worker', {unit: 'research'})` returns `'researcher'` when no `taskProfile` is given |
| Default config | `govkit/config/model-roles.yaml` | Add `workers.researcher` matching `workers.strong-executor` defaults |
| Slot parsing & ceiling | `govkit/bin/lib/models-core.mjs` | `slotsOf` requires all 9 slots and preserves `researcher` during legacy `cheap-executor` migration; `exceedsWorkerCeiling(resolved, slots, {unit})` uses unit-specific allowlist |
| Model resolution & display | `govkit/bin/lib/models.mjs` | `resolveModels` passes `unit` to `pickSlot`; `modelsList` lists `researcher` under worker profiles and notes research defaults to `researcher` |
| Role resolution bridge | `govkit/bin/lib/launch.mjs` | `resolveRole` accepts `unit` and passes it to `resolveModels` |
| Hand-over launch | `govkit/bin/lib/hand.mjs` | Pass `unit` to `resolveRole` and `exceedsWorkerCeiling`; name the research ceiling in the refusal message when `unit === 'research'` |
| Plan & loop task validation | `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand-core.mjs` | Validate task `Profile:` and `loopIdentity` against `TASK_SLOTS`, and `atomicTaskProblems` against `TASK_WORKERS` |
| User docs | `govkit/docs/hand-over.md`, `govkit/docs/install-and-update.md` | Update Models section and install config examples for `researcher` |

### Simpler alternatives considered

- Adding `researcher` to the single shared `exceedsWorkerCeiling` allowlist without a `unit` parameter: rejected because it would let task launches run on a distinct `researcher` model without an owner exception, violating R3.
- Adding a separate `roles.researcher` role alongside `roles.worker`: rejected by the owner in Phase 1 (`Not included` in item `researcher-profile`) to avoid changing role-level `models.worker` override semantics.

### Not included

- Changing how plan tasks choose between `executor` and `strong-executor` or allowing tasks to use `researcher`.
- Adding a separate `roles.researcher` role or changing how `models.worker` overrides apply.
- Rewriting research completeness or one-command research dispatch (covered by `research-completeness` and `unified-planner-and-fast-execution`).
- Taking up unrelated open `model-selection` follow-ups.

### Risks and assumptions

- Assumes: `govkit/bin/lib/hand.mjs` passes `unit` into `resolveRole` (`launch.mjs`) and `exceedsWorkerCeiling` (`models-core.mjs`) for all hand-over paths including loop hands (checked: direct inspection of `hand.mjs:414-421` and `launch.mjs:25-28`).
- Assumes: `escalateProfile` in `models-core.mjs` only escalates `'executor'` to `'strong-executor'` (checked: direct inspection of `models-core.mjs:9`, returns `null` for all other slots including `'researcher'`).
- Risk: A task could accidentally be allowed to run on a distinct `researcher` model if `exceedsWorkerCeiling` defaults `unit` to `'research'` → `exceedsWorkerCeiling` defaults `unit` to `'tasks'` and only includes `'researcher'` when `unit === 'research'`.
- Risk: Existing tests asserting 8 slots or exact `modelsList` wording could fail → Task 1 and Task 2 run `tests/govkit/models.test.mjs` and `tests/govkit/provider.test.mjs` to update stale 8-slot assertions and prove the new `modelsList` output.

- Exception: task 5 on low.planner (antigravity, gemini-4-neon, low) — final wording for user-facing documentation

### The ratings

- Risk: middle: Extends the worker-ceiling allowlist for research hand-overs, touching a safety guard (at least middle)
- Openness: low: One clear design settled with the owner: workers.researcher for research only, unit-specific ceiling
- Reach: middle: Touches a few interconnected parts of model-selection, settings, hand-over, plan checking, and docs

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 3 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: govkit/bin/lib/launch.mjs is missing from Parts affected, What changes where, and Task 2 (Write: and steps): hand.mjs:414 calls resolveRole in launch.mjs:25-28, not resolveModels directly, so without threading unit through resolveRole, research hand-overs will never pass unit to resolveModels
   Corrected: Added launch.mjs to Parts affected, What changes where, and Task 3 (resolveRole threads unit to resolveModels)
2. Found: Research report #373 has outcome: stopped at the budget and states it must not alone support final meaning, yet the plan relies on it without noting that it stopped at its budget (for the owner to see per rules/research.md) or completing direct inspection of hand.mjs, launch.mjs, hand-core.mjs, and plan.mjs
   Corrected: Noted #373 stopped at its budget and directly inspected launch.mjs, hand.mjs, hand-core.mjs, and plan.mjs
3. Found: Task 2 modifies modelsList in govkit/bin/lib/models.mjs without adding a planned test proving govkit models lists researcher under worker profiles and as the research default (required by How each scenario is shown row 1) and without listing tests/govkit/models.test.mjs in Task 2 Write: or Proof: (contradicting Risk 2; tests/govkit/models.test.mjs:239 asserts exact modelsList output for worker)
   Corrected: Split models.mjs and tests/govkit/models.test.mjs into Task 2 with a planned test for modelsList showing researcher

It also left 3 notes for the build, which change nothing you are asked to approve.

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
none open
