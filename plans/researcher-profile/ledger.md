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
