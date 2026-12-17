# Plan: researcher-profile

Items: researcher-profile
Risk: middle: Extends the worker-ceiling allowlist for research hand-overs, touching a safety guard (at least middle)
Openness: low: One clear design settled with the owner: workers.researcher for research only, unit-specific ceiling
Reach: middle: Touches a few interconnected parts of model-selection, settings, hand-over, plan checking, and docs

## Executive summary
- Add a third worker profile, `workers.researcher`, alongside `executor` and `strong-executor`, configurable per host, per project, and inside named profile sets, shipping with the same default model and effort as `strong-executor`.
- Route research hand-overs (`unit === 'research'`) to `researcher` by default, while keeping plan tasks on `executor` by default or `strong-executor` with a stated reason and refusing `Profile: researcher` on tasks at plan check and in non-plan task paths.
- Enforce a unit-specific worker ceiling in `models-core.mjs`: research hand-overs are confined to `researcher` (at or below its configured effort) without an exception and never use `executor` or `strong-executor`, while task hand-overs remain capped at `executor` and `strong-executor`.
- Leave `roles.worker` unchanged (no separate `roles.researcher`), keep `models.worker` overrides applying as today, and leave research completeness and one-command dispatch to their own items.

## Parts affected
- `govkit/config/model-roles.yaml`: add `workers.researcher` with the same default provider, model, and effort as `workers.strong-executor` · used by: `kitProfiles`, `resolveProfiles`, `resolveModels`
- `govkit/bin/lib/profiles.mjs`: add `'researcher'` to `WORKERS`, export `TASK_WORKERS` (`['executor', 'strong-executor']`) and `TASK_SLOTS` (excluding `'researcher'`), validate `taskProfile.name` against `TASK_SLOTS`, and extend `pickSlot` with `unit` so research defaults to `'researcher'` · used by: `models-core.mjs`, `models.mjs`, `plan.mjs`, `hand-core.mjs`
- `govkit/bin/lib/models-core.mjs`: validate all nine slots in `slotsOf`, preserve `workers.researcher` across legacy `cheap-executor` migration branches, and make `exceedsWorkerCeiling` unit-aware (`research` allows only `researcher`; `tasks` allows `executor`/`strong-executor`) · used by: `models.mjs`, `hand.mjs`, `config.mjs`
- `govkit/bin/lib/models.mjs`: thread `unit` through `resolveModels` into `pickSlot` and show `researcher` under worker profiles and as the research default in `modelsList` · used by: `launch.mjs`, `hand.mjs`, `govkit models` CLI
- `govkit/bin/lib/launch.mjs`: thread `unit` through `resolveRole` into `resolveModels` · used by: `hand.mjs`
- `govkit/bin/lib/hand.mjs`: pass `unit` to `resolveRole` and `exceedsWorkerCeiling` on hand-over launch, and name the research ceiling (`researcher`) in the refusal message when `unit === 'research'` · used by: `govkit hand`, `govkit loop`
- `govkit/bin/lib/hand-core.mjs`: validate `loopIdentity` profile against `TASK_SLOTS` so `'researcher'` cannot slip through loop task hands · used by: `hand.mjs`, `loop.mjs`
- `govkit/bin/lib/plan.mjs`: validate task `Profile:` lines against `TASK_SLOTS` (and `atomicTaskProblems` against `TASK_WORKERS`) so `Profile: researcher` is refused at plan check · used by: `govkit route`, `govkit record submit`
- `govkit/docs/hand-over.md`: update the Models section (profile table, config, `govkit models` output) for `researcher` · used by: owners configuring models
- `govkit/docs/install-and-update.md`: update worker profile names in the configuration example · used by: owners installing or updating govkit
- `tests/govkit/models.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`: add targeted unit, `modelsList`, hand-over, and plan-check tests for the new slot, unit-specific ceiling, and task refusal, and update the stale research placement assertion · used by: `node --test`
- Evidence read: research report `#373` (note: stopped at its budget and did not inspect every consumer; used as the initial map), item `researcher-profile`, and direct inspection of `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, and `govkit/bin/lib/plan.mjs`.

## Actions that need a yes
- none: all edits stay on `change/researcher-profile` inside this repository, with no pushes, installs, external writes, or Windows actions.

## What changes where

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

## Kit text proof
not applicable: no kit cards, rules, or preamble files are changed.

## Simpler alternatives considered
- Adding `researcher` to the single shared `exceedsWorkerCeiling` allowlist without a `unit` parameter: rejected because it would let task launches run on a distinct `researcher` model without an owner exception, violating R3.
- Adding a separate `roles.researcher` role alongside `roles.worker`: rejected by the owner in Phase 1 (`Not included` in item `researcher-profile`) to avoid changing role-level `models.worker` override semantics.

## Decisions

### Boundary ownership for worker slots and ceiling
- **Choice:** Keep slot names (`WORKERS`, `SLOTS`, `TASK_WORKERS`, `TASK_SLOTS`) and `pickSlot` in `govkit/bin/lib/profiles.mjs`, and keep pure slot parsing (`slotsOf`) and unit-specific ceiling enforcement (`exceedsWorkerCeiling`) in `govkit/bin/lib/models-core.mjs`.
- **Why:** Preserves the pure-core / thin-shell boundary (`code-design` standard): `plan.mjs` and `hand-core.mjs` import `TASK_SLOTS`/`TASK_WORKERS` without I/O, and `hand.mjs` delegates ceiling checks to `models-core.mjs` with `{unit}`.
- **Rejected:** Checking `unit === 'research'` inside `hand.mjs` directly, which would duplicate ceiling policy outside `models-core.mjs`.

### Legacy `cheap-executor` migration with `researcher`
- **Choice:** Handle `workers.researcher` independently of the `cheap-executor` / `executor` / `strong-executor` legacy migration branches in `slotsOf`.
- **Why:** Prevents mixed old/new configs from silently dropping `workers.researcher`.
- **Rejected:** Leaving the existing `if`/`else if` branches untouched, which would silently ignore `researcher` whenever `cheap-executor` is present.

## Risks and assumptions
- Assumes: `govkit/bin/lib/hand.mjs` passes `unit` into `resolveRole` (`launch.mjs`) and `exceedsWorkerCeiling` (`models-core.mjs`) for all hand-over paths including loop hands (checked: direct inspection of `hand.mjs:414-421` and `launch.mjs:25-28`).
- Assumes: `escalateProfile` in `models-core.mjs` only escalates `'executor'` to `'strong-executor'` (checked: direct inspection of `models-core.mjs:9`, returns `null` for all other slots including `'researcher'`).
- Risk: A task could accidentally be allowed to run on a distinct `researcher` model if `exceedsWorkerCeiling` defaults `unit` to `'research'` → `exceedsWorkerCeiling` defaults `unit` to `'tasks'` and only includes `'researcher'` when `unit === 'research'`.
- Risk: Existing tests asserting 8 slots or exact `modelsList` wording could fail → Task 1 and Task 2 run `tests/govkit/models.test.mjs` and `tests/govkit/provider.test.mjs` to update stale 8-slot assertions and prove the new `modelsList` output.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| researcher-profile | The ratings pick each role's profile | The tiers and worker profiles | `govkit models` lists `executor`, `strong-executor`, and `researcher` under worker profiles, configurable per host, per project, and inside named profile sets | proof |
| researcher-profile | The ratings pick each role's profile | A task | Plan check refuses `Profile: researcher` on a task; tasks continue defaulting to `executor` or `strong-executor` with a reason | proof |
| researcher-profile | The ratings pick each role's profile | A research hand-over | A research hand-over with no override resolves to `researcher` by default (never inheriting a stronger planner model/effort) | proof |
| researcher-profile | Worker launches enforce the approved ceiling and scoped exceptions | Ordinary worker and research launches | Research hand-overs on `researcher` launch without an exception; `Profile: researcher` on a task is refused at plan check | proof |
| researcher-profile | Worker launches enforce the approved ceiling and scoped exceptions | Unapproved stronger worker or effort | Research launches outside `researcher` (including `executor`/`strong-executor` when distinct, or above `researcher` effort) and task launches outside `executor`/`strong-executor` (including a distinct `researcher` model) are refused without a scoped owner exception | proof |

## Not included
- Changing how plan tasks choose between `executor` and `strong-executor` or allowing tasks to use `researcher`.
- Adding a separate `roles.researcher` role or changing how `models.worker` overrides apply.
- Rewriting research completeness or one-command research dispatch (covered by `research-completeness` and `unified-planner-and-fast-execution`).
- Taking up unrelated open `model-selection` follow-ups.

## Research relied on
- `#373` (stopped at its budget; supplemented by direct inspection of `profiles.mjs`, `models-core.mjs`, `models.mjs`, `launch.mjs`, `hand.mjs`, `hand-core.mjs`, and `plan.mjs`): Mapped dispatch, settings, ceiling, plan validation, docs, and overlap boundaries for adding `workers.researcher`.

## Tasks

### Tests
- Nine-slot parsing, `pickSlot` for research vs tasks (and refusing `'researcher'` as `taskProfile`), legacy `cheap-executor` + `researcher` coexistence, `exceedsWorkerCeiling` unit-specific allowlist, and `escalateProfile('researcher') === null` · guards against dropping `researcher` in legacy configs, leaking `researcher` into task ceilings, or escalating research · in-process unit tests in `tests/govkit/models.test.mjs` with no git/repo needed · Task 1
- `govkit models` (`modelsList`) listing `researcher` under worker profiles and showing it as the default profile for research, and `resolveModels` threading `unit` · guards against stale 8-slot or task-only display output · in-process unit test in `tests/govkit/models.test.mjs` · Task 2
- Research hand-over default to `researcher`, distinct `researcher` model launch without exception, refusal of research override above ceiling (naming the research ceiling), and task refusal of distinct `researcher` model · guards against wiring regressions between `hand.mjs`, `launch.mjs`, `models.mjs`, and `models-core.mjs` · targeted hand-over tests in `tests/govkit/launch.test.mjs` (plus affected slow tests `tests/govkit-slow/hand-packets.test.mjs` and `tests/govkit-slow/hand-return.test.mjs` for concurrent research hand-overs) · Task 3
- Plan check refusal of `Profile: researcher` on a task and `loopIdentity` refusal of `'researcher'` · guards against tasks selecting `researcher` through plan or loop paths · in-process tests in `tests/govkit/plan.test.mjs` · Task 4

### Documentation
- `govkit/docs/hand-over.md` · owners configuring models · user documentation · document `workers.researcher` in the profile table, configuration examples, and `govkit models` output · Task 5
- `govkit/docs/install-and-update.md` · owners installing or updating govkit · user documentation · update worker profile names in the configuration example to `executor`, `strong-executor`, and `researcher` · Task 5

### 1. Add researcher worker slot, settings, and unit-specific ceiling
Realizes: The ratings pick each role's profile; Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `tests/govkit/models.test.mjs`
Read: `govkit/bin/lib/config.mjs`
Verify: command
Actions: none
- 1.1 `govkit/config/model-roles.yaml`: add `workers.researcher` with the same default provider, model, and effort as `workers.strong-executor`.
- 1.2 `govkit/bin/lib/profiles.mjs`: add `'researcher'` to `WORKERS`, export `TASK_WORKERS` (`['executor', 'strong-executor']`) and `TASK_SLOTS` (excluding `'researcher'`), validate `taskProfile.name` against `TASK_SLOTS`, and update `pickSlot(role, {ratings, taskProfile, unit})` so `role === 'worker'` with `unit === 'research'` and no `taskProfile` returns `{slot: 'researcher', why: 'a research hand-over runs on the researcher'}` while tasks still default to `'executor'`.
- 1.3 `govkit/bin/lib/models-core.mjs`: update `slotsOf` to validate all nine slots and preserve `workers.researcher` alongside legacy `cheap-executor` migration branches; update `exceedsWorkerCeiling(resolved, slots, {unit = 'tasks'} = {})` so `unit === 'research'` allows only `['researcher']` at or below its configured effort while `unit !== 'research'` allows only `['executor', 'strong-executor']`; keep `escalateProfile` returning `null` for `'researcher'`.
- 1.4 `tests/govkit/models.test.mjs`: add tests for the nine slots, `pickSlot` for research vs tasks (and refusing `'researcher'` as `taskProfile`), `slotsOf` preserving `researcher` with legacy `cheap-executor` settings, `exceedsWorkerCeiling` unit-specific allowlist (including distinct provider/model and effort ceiling), and `escalateProfile('researcher') === null`; update any stale 8-slot assertions.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs` passes with all tests green.
Where: a worker

### 2. Thread unit through resolveModels and show researcher in govkit models
Realizes: The ratings pick each role's profile
Write: `govkit/bin/lib/models.mjs`, `tests/govkit/models.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/models.mjs`: thread `unit` through `resolveModels` into `pickSlot`, and update `modelsList` so `govkit models` lists `researcher` under worker profiles and shows `researcher` as the default profile for research.
- 2.2 `tests/govkit/models.test.mjs`: add/update tests verifying `resolveModels` with `unit: 'research'` picks `researcher` and `modelsList` lists `researcher` under worker profiles and shows it as the research default.
Proof: `node --test tests/govkit/models.test.mjs` passes with all tests green.
Where: a worker

### 3. Wire researcher dispatch and ceiling enforcement in launch and hand
Realizes: The ratings pick each role's profile; Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/launch.mjs`: accept `unit` in `resolveRole` and pass it to `resolveModels`.
- 3.2 `govkit/bin/lib/hand.mjs`: pass `unit` to `resolveRole` and `{unit}` to `exceedsWorkerCeiling` so research hand-overs default to `researcher` and enforce the research ceiling (`researcher` only) while task hand-overs remain on `executor`/`strong-executor` and enforce the task ceiling; name the research ceiling (`researcher`) in the refusal message when `unit === 'research'`.
- 3.3 `tests/govkit/launch.test.mjs`: add tests verifying research hand-overs default to `researcher`, launch without an exception on a distinct configured `researcher` model/effort, refuse overrides outside the research ceiling without a scoped exception, and task hand-overs still refuse `researcher`'s distinct model without an exception.
- 3.4 `tests/govkit-slow/hand-packets.test.mjs`: update the research placement assertion to expect the `researcher` profile instead of `executor`.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-return.test.mjs` passes with all tests green.
Where: a worker

### 4. Refuse researcher on plan tasks and loop hands
Realizes: The ratings pick each role's profile; Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand-core.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/plan.mjs`: validate task `Profile:` lines against `TASK_SLOTS` (and `atomicTaskProblems` against `TASK_WORKERS`) so `Profile: researcher` on a task is refused at plan check with a clear message, keeping `executor`/`strong-executor` counts and exception summaries intact.
- 4.2 `govkit/bin/lib/hand-core.mjs`: validate `loopIdentity` profile against `TASK_SLOTS` so `'researcher'` cannot be used on a loop task hand.
- 4.3 `tests/govkit/plan.test.mjs`: add a test verifying `Profile: researcher` on a plan task is refused at plan check while `executor`, `strong-executor`, and tier-slot validation continue to work.
Proof: `node --test tests/govkit/plan.test.mjs` passes with all tests green.
Where: a worker

### 5. Update user documentation for researcher profile
Realizes: The ratings pick each role's profile; Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/docs/hand-over.md`, `govkit/docs/install-and-update.md`
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/models.mjs`
Verify: observation
Actions: none
- 5.1 `govkit/docs/hand-over.md`: update the Models section (profile table, config examples, and `govkit models` output) to document `executor`, `strong-executor`, and `researcher` and the research default.
- 5.2 `govkit/docs/install-and-update.md`: update worker profile names in the configuration example to `executor`, `strong-executor`, and `researcher`.
Proof: `git diff --stat govkit/docs/hand-over.md govkit/docs/install-and-update.md` shows only the planned documentation updates.
Where: a worker
Profile: low.planner: final wording for user-facing documentation
