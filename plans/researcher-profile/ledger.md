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

---

entry: 3
kind: evidence
record: plan-ledger
plan: researcher-profile
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: b7111b16c
summary: Added researcher worker settings, slot selection, migration handling and unit-specific ceilings with focused tests.
task: 1
outcome: done
worker: tasks-20261217142512 · openai-codex/gpt-6.1-terra

## Done
Added researcher defaults in govkit/config/model-roles.yaml; task slot exports and research selection in govkit/bin/lib/profiles.mjs; migration preservation and unit-specific ceilings in govkit/bin/lib/models-core.mjs; and coverage in tests/govkit/models.test.mjs.

## Proof observed
- Command: node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs
- Expected: passes with all tests green.

Observed: 28 tests passed, 0 failed.

## Differs from the task
The tests were not verified red before the fix: the repository instruction limits affected tests to one run and forbids rerunning a failure. The pinned proof ran once after implementation.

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
plan: researcher-profile
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: b7111b16c
summary: Threaded research unit through model resolution and displayed its default profile.
task: 2
outcome: done
worker: tasks-20261217142627 · openai-codex/gpt-6.1-terra

## Done
Updated govkit/bin/lib/models.mjs to pass unit to pickSlot and show the research default in modelsList. Updated tests/govkit/models.test.mjs to cover research resolution, profile settings, task override and listing.

## Proof observed
- Command: node --test tests/govkit/models.test.mjs
- Expected: passes with all tests green.

Observed: 24 tests passed, 0 failed.

## Differs from the task
Tests were not verified red before the implementation; the named proof was run once after the changes.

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
plan: researcher-profile
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: b7111b16c
summary: Research dispatch and ceiling wiring present; pinned proof fails on an out-of-scope stale test.
task: 3
outcome: partly done
worker: tasks-20261217142915

## Done
Existing changes in govkit/bin/lib/launch.mjs and govkit/bin/lib/hand.mjs pass the unit to model resolution and ceiling enforcement and name the research ceiling. tests/govkit/launch.test.mjs covers distinct researcher dispatch, research override refusals, and task ceiling refusal.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs
- Expected: passes with all tests green.

Observed: 155 passed, 1 failed. The research placement test in tests/govkit-slow/hand-packets.test.mjs:63 still expects the old executor model; the new research dispatch uses the researcher model. The launch tests passed.

## Differs from the task
The pinned proof is not green. Correcting the stale assertion requires a file outside this task's Write list; rerun the pinned proof after correction.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The research placement test still requires the old executor model, preventing the pinned proof from passing; its file is outside the permitted Write list and the planner must amend the task or assign the correction · evidence: tests/govkit-slow/hand-packets.test.mjs:63 and the pinned proof (155 passed, 1 failed) · touches: tasks · why: Added tests/govkit-slow/hand-packets.test.mjs to Task 3 Write list and step 3.4 to update the research placement assertion to researcher

---

entry: 6
kind: evidence
record: plan-ledger
plan: researcher-profile
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: dfdc6e232
summary: Research hand dispatch and separate worker ceilings verified; pinned tests pass.
task: 3
outcome: done
worker: tasks-20261217143422 · openai-codex/gpt-6.1-terra

## Done
The existing wiring in govkit/bin/lib/launch.mjs and govkit/bin/lib/hand.mjs passes the unit to model resolution and ceiling enforcement, including the research-specific refusal. Existing tests in tests/govkit/launch.test.mjs cover distinct research dispatch, ceiling refusals and a scoped exception, and task ceiling isolation. The existing change to tests/govkit-slow/hand-packets.test.mjs expects the researcher profile. No further code edits were needed.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs
- Expected: passes with all tests green.

Observed: exit 0; 157 tests passed, 0 failed.

## Differs from the task
No; the implementation and test edits were already present when this attempt began.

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
plan: researcher-profile
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: dfdc6e232
summary: Task profile and loop hand validation refuse researcher; pinned proof passes.
task: 4
outcome: done
worker: tasks-20261217143746 · openai-codex/gpt-6.1-terra

## Done
The existing changes in govkit/bin/lib/plan.mjs validate task profiles against TASK_SLOTS and eligible workers against TASK_WORKERS, retaining the existing worker counts and exception summaries. govkit/bin/lib/hand-core.mjs validates loop task profiles against TASK_SLOTS. tests/govkit/plan.test.mjs covers researcher refusal, accepted worker and tier profiles, atomic eligibility and loop hands.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs
- Expected: passes with all tests green.

Observed: exit 0; 212 tests passed, 0 failed. The previous attempt's implementation and tests were already present, so a red-before-fix run was not observed in this attempt.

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
kind: evidence
record: plan-ledger
plan: researcher-profile
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: dfdc6e232
summary: Updated user documentation in hand-over.md and install-and-update.md for executor, strong-executor, and researcher worker profiles and the research default.
task: 5
outcome: done
worker: tasks-20261217143816 · gemini-4-neon

## Done
- `govkit/docs/hand-over.md` (reader: agents handing work and the owner choosing models; point: document the nine fixed slots including `executor`, `strong-executor`, and `researcher`, the `researcher` default for `--unit research`, updated host config example, and `govkit models` output including the research default profile line).
- `govkit/docs/install-and-update.md` (reader: the owner and agents bringing a project onto the kit; point: update the "Choosing models" section to name the three worker profiles `executor`, `strong-executor`, and `researcher`).

## Proof observed
- Command: git diff --stat govkit/docs/hand-over.md govkit/docs/install-and-update.md
- Expected: shows only the planned documentation updates.

Observed:
```
 govkit/docs/hand-over.md          | 45 ++++++++++++++++++++++-----------------
 govkit/docs/install-and-update.md | 16 +++++++-------
 2 files changed, 34 insertions(+), 27 deletions(-)
```

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- `govkit/docs/hand-over.md` lines 568–570 in "The execution loop" still refer to `cheap-executor` escalating to `executor` · why: left untouched because task 5.1 scoped edits to the Models section · seen: govkit/docs/hand-over.md · for: execution

## Findings
none

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: researcher-profile
action: delivery-review
route: findings
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: none needed
base: c348a88c8
summary: Code and tests meet all criteria and standards, but govkit/docs/hand-over.md falsely states that a task's Profile line may name researcher.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` · exit 0 · 3 s
    # Subtest: profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
    ok 30 - profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
      ---
      duration_ms: 465.347843
      type: 'test'
      ...
    1..30
    # tests 30
    # suites 0
    # pass 30
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2919.719184
- task 2 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1.8 s
    # Subtest: worker ceilings use the unit-specific provider, model and effort allowlist
    ok 24 - worker ceilings use the unit-specific provider, model and effort allowlist
      ---
      duration_ms: 0.397162
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1741.848853
- task 3 · `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs` · exit 0 · 59.1 s
    # Subtest: hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
    ok 157 - hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
      ---
      duration_ms: 3912.085789
      type: 'test'
      ...
    1..157
    # tests 157
    # suites 0
    # pass 157
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 58974.153804
- task 4 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 2.1 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 212 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.785964
      type: 'test'
      ...
    1..212
    # tests 212
    # suites 0
    # pass 212
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2037.823128
- task 5 · observation: not run by the command · Proof: `git diff --stat govkit/docs/hand-over.md govkit/docs/install-and-update.md` shows only the planned documentation updates.

## Mechanical check
- Size: 14 files changed, +185 -60 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 3): The tests were not verified red before the fix: the repository instruction limits affected tests to one run and forbids rerunning a failure. The pinned proof ran once after implementation., task 2 (entry 4): Tests were not verified red before the implementation; the named proof was run once after the changes., task 3 (entry 6): No; the implementation and test edits were already present when this attempt began.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 74.5 s
    Time: 74.5 s in the run, against 90 s at growing; 678 tests
    Test files over 30 s: none
- Proof lines: task 1 9dc2f2eb4216; task 2 a76145433363; task 3 92c0981ab543; task 4 7133a508f3f1; task 5 85b8f87d39b6
- Inputs: version 1 · project 143db9a6b9aecc2db3f0a82fa495236c14ac90effcee7b9f82e09143ac13d98d · proof 1 00744ee023eaf232e67db88e46c4402f29f06bf17787ff04ca7267faef453c3a · proof 2 d85aa6fdbf204dbad666394e9b49db4f7fc3a08c65d037233a06f7c401bd3bce · proof 3 440ba2276a46147806b0c011484c2130e1c45c3ce5c9e7b629553cd68cede640 · proof 4 7dd08fc3d7be8bf6607028e5ee1f03cb50a805b56260189d5b326439489a2934 · proof 5 b6a699fc3bc8b0b07d85a97b0def4e7f646224b7bc88611e74df1c9b44bcd0e2
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code 3a83e7d0ad75a9de35afcef21662d4ddaeab823f · default branch 49d5dbe1b0688b7f99676be531a3d90083cd975b · project check passed
flags: proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3

## Checked
- Commit `c348a88c8` (diff `ffdcd39ae..c348a88c8`) across all 14 changed code, config, test, and doc files.
- Plan `researcher-profile`, item `researcher-profile`, capability `model-selection` requirements and complete criteria, evidence entries 3–8, and the mechanical check.

## Judgment
Not ready to pass (`findings`): one factual error in user documentation (Task 5).

- **Scope and approvals:** All 14 changed files are within task `Write:` scopes; no unplanned changes. No actions needing a yes were planned or taken (confirmed across plan and evidence entries 3–8).
- **Tasks 1–4 (code, config, tests):** Cleanly implemented and verified by the mechanical check (all task proofs and the 678-test project check passed). Pure-core / thin-shell boundaries are preserved (`TASK_SLOTS`/`TASK_WORKERS` in `profiles.mjs`, `slotsOf` and unit-aware `exceedsWorkerCeiling` in `models-core.mjs`, threaded through `models.mjs`, `launch.mjs`, `hand.mjs`, `hand-core.mjs`, and `plan.mjs`). Tests are focused, in-process, and clean up their temporary directories.
- **Task 5 (docs):** `govkit/docs/install-and-update.md` is accurate. In `govkit/docs/hand-over.md`, the Models section falsely states that a task's `Profile:` line may name `researcher`, contradicting R2, R3, and `plan.mjs` (which refuses `Profile: researcher` on tasks).
- **Criteria:**
  - Changed/added scenarios (R2.1 tiers and worker profiles, R2.14 a task, R2.15 a research hand-over, R3.1 ordinary worker and research launches, R3.3 unapproved stronger worker or effort): all proven by Tasks 1–4 proofs (`models.test.mjs`, `provider.test.mjs`, `launch.test.mjs`, `plan.test.mjs`, `hand-packets.test.mjs`, `hand-return.test.mjs`).
  - Unchanged scenarios (R2.2–R2.13, R2.16–R2.17, R3.2, R3.4–R3.5): confirmed untouched and passing in the 678-test project check (`tests/govkit/*.test.mjs`).

### Improvements
- `govkit/docs/hand-over.md` lines 568–570 in "The execution loop" still refer to `cheap-executor` escalating to `executor` · why: outside Task 5's Models-section scope · seen: `govkit/docs/hand-over.md` · for: execution

## Findings
- [corrected] `govkit/docs/hand-over.md` (Models section, around line 650) falsely states that a task's `Profile: <slot>: <reason>` line may name `researcher`, contradicting R2, R3, and `plan.mjs` which refuse `Profile: researcher` on tasks (violates Documentation standard rule 5, "True") · evidence: `git diff ffdcd39ae..c348a88c8 -- govkit/docs/hand-over.md` vs `govkit/bin/lib/plan.mjs` (`TASK_SLOTS`) · touches: delivery · why: Added Task 6 to remove researcher from allowed task Profile slots in govkit/docs/hand-over.md

---

entry: 10
kind: owner-answer
record: plan-ledger
plan: researcher-profile
action: planning
route: delivery corrected
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: Yes
base: d12eda860
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 3
- entry 9

---

entry: 11
kind: evidence
record: plan-ledger
plan: researcher-profile
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: d9dc7ba95
summary: task 5: Update user documentation for researcher profile (delivery finding fix)
task: 5
outcome: done
worker: tasks-20261217144557 · gemini-4-neon

## Done
- `govkit/docs/hand-over.md` (reader: agents handing work and the owner choosing models; point: accurately document allowed task `Profile:` slots): removed `researcher` from the list of slots allowed on a task's `Profile: <slot>: <reason>` line in the Models section (lines 649-653), matching `TASK_SLOTS` in `govkit/bin/lib/profiles.mjs`.

## Proof observed
- Command: git diff --stat govkit/docs/hand-over.md govkit/docs/install-and-update.md
- Expected: shows only the planned documentation updates.
- Observed: exited 0 with `govkit/docs/hand-over.md | 2 +-` (`1 file changed, 1 insertion(+), 1 deletion(-)`).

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
plan: researcher-profile
action: delivery-review
route: passed
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: none needed
base: fb19f07da
summary: Delivery recheck passed: finding 9.1 corrected in govkit/docs/hand-over.md and mechanical delivery check run 0002-c74bd0ae passed.
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` · exit 0 · 3 s
    # Subtest: profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
    ok 30 - profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
      ---
      duration_ms: 467.893224
      type: 'test'
      ...
    1..30
    # tests 30
    # suites 0
    # pass 30
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2960.492244
- task 2 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1.7 s
    # Subtest: worker ceilings use the unit-specific provider, model and effort allowlist
    ok 24 - worker ceilings use the unit-specific provider, model and effort allowlist
      ---
      duration_ms: 0.389563
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1679.956463
- task 3 · `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs` · exit 0 · 57.2 s
    # Subtest: hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
    ok 157 - hand refuses launches exceeding strong-executor unless verified against approval ledger or --owner, and rejects post-approval edits or cross-task transfer
      ---
      duration_ms: 3796.337657
      type: 'test'
      ...
    1..157
    # tests 157
    # suites 0
    # pass 157
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57135.04221
- task 4 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 2 s
    # Subtest: checkPlan: Profile: strong-executor without a reason is refused
    ok 212 - checkPlan: Profile: strong-executor without a reason is refused
      ---
      duration_ms: 0.753644
      type: 'test'
      ...
    1..212
    # tests 212
    # suites 0
    # pass 212
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1988.092402
- task 5 · observation: not run by the command · Proof: `git diff --stat govkit/docs/hand-over.md govkit/docs/install-and-update.md` shows only the planned documentation updates.

## Mechanical check
- Size: 14 files changed, +185 -60 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 3): The tests were not verified red before the fix: the repository instruction limits affected tests to one run and forbids rerunning a failure. The pinned proof ran once after implementation., task 2 (entry 4): Tests were not verified red before the implementation; the named proof was run once after the changes., task 3 (entry 6): No; the implementation and test edits were already present when this attempt began.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 68.1 s
    Time: 68.1 s in the run, against 90 s at growing; 678 tests
    Test files over 30 s: none
- Proof lines: task 1 9dc2f2eb4216; task 2 a76145433363; task 3 92c0981ab543; task 4 7133a508f3f1; task 5 85b8f87d39b6
- Inputs: version 1 · project 56d6c0f93a4039630efe1c75e692453ef05ba5bbe85d5cc02e711e3826dfdb6b · proof 1 3d9377ef05e351e9ed697529eaa58e3e70176c2d7c96d331dfe003190db5a331 · proof 2 6816cd9582a58a7548573a84a587e93ff1aeeb0afce7ad83a0fa799cdb47a896 · proof 3 c4bf297bbfea3bb650d340d562d94ae6f368b85a718456c3317938803764cd32 · proof 4 d284beeb70628c8a20f78ccbc021c30fddb254ed35931af0020335362b91fcf2 · proof 5 825eb7a99d6613a34951fd916f1c5f63d8bbe2e29cb108623b1e3d3c7c1730eb
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code b379778d2d9413d529a8c143ea008afd59b9922f · default branch 49d5dbe1b0688b7f99676be531a3d90083cd975b · project check passed
flags: proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3

## What was corrected
Removed `researcher` from the list of allowed task `Profile:` slots in `govkit/docs/hand-over.md:651` (finding `9.1`).

## Checked against
Finding `9.1`, commit `fb19f07da` (`git diff c348a88c8..HEAD -- govkit/docs/hand-over.md`), Task 5 of `plans/researcher-profile/plan.md`, and mechanical delivery check `run 0002-c74bd0ae` (all 678 project tests and all task proofs passed).

## Findings
none

---

entry: 13
kind: completion
record: plan-ledger
plan: researcher-profile
action: completion
route: accepted
date: 2026-12-17
session: 37b21ccd-d394-4426-877c-cb8940ec66cf
authority: Yes
base: 4d688c3ab
summary: Accepted researcher-profile, merged into main, and kept both offered follow-ups open.
outcome: accepted


## Scenarios
- researcher-profile · The ratings pick each role's profile · The tiers and worker profiles: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.
- researcher-profile · The ratings pick each role's profile · A task: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.
- researcher-profile · The ratings pick each role's profile · A research hand-over: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.
- researcher-profile · Worker launches enforce the approved ceiling and scoped exceptions · Ordinary worker and research launches: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.
- researcher-profile · Worker launches enforce the approved ceiling and scoped exceptions · Unapproved stronger worker or effort: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.

## Waived
none

## Follow-ups raised
- `reset-the-two-round-findings-blocks-coun-20261217` (for `review`, open)
- `govkit-docs-hand-over-md-lines-568-570-i-20261217` (for `execution`, open)

## Not accepted
none

## Integrated
- Merged: 4d688c3ab (change/researcher-profile) into main
- model-selection: changed R2 · The ratings pick each role's profile
- model-selection: changed R3 · Worker launches enforce the approved ceiling and scoped exceptions
- Items delivered: researcher-profile
