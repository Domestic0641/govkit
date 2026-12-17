# Plan ledger: max-rating-picks-tier

---

entry: 1
kind: approval
record: plan-ledger
plan: max-rating-picks-tier
action: planning
route: plan written
date: 2026-12-17
session: 04abaa44-8f1e-4000-9628-f2f8fd09dbaa
authority: Yes
base: 3b583e939
summary: Pick the difficulty tier from the higher of openness and reach
approved: what is wanted
checked: 2026-12-17T12:45:31.770Z
recorded: 2026-12-17T12:45:43.737Z


## Approved
What is wanted: the item max-rating-picks-tier, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Fully reversible by git revert, caught immediately by unit tests, and does not weaken any check or guard
- Openness: low: One obvious answer: max(openness, reach) picks the tier
- Reach: middle: Touches pickTier in profiles.mjs, which model selection, planning, routing, docs, and tests depend on

### Item 1 of 1: Pick the difficulty tier from the higher of openness and reach

- Capability: model-selection (existing)
- Depends on: nothing

**Why**

Today, low openness with middle reach gets the low tier and middle openness with high reach gets the medium tier. Evidence from 62 rated plans shows both of those combinations carry much higher review and retry churn than their current tiers assume, so the higher of openness and reach should pick the tier directly.

**What changes**

- A change gets the `low` difficulty tier only when both openness and reach are `low`.
- A change gets the `medium` difficulty tier when the higher of openness and reach is `middle` (low/middle, middle/low, or middle/middle).
- A change gets the `high` difficulty tier when either openness or reach is `high` (including middle/high, high/middle, low/high, high/low, and high/high).
- Unrated work still defaults to the `low` tier, risk still governs ceremony rather than model strength, and owner model overrides still take precedence.

**You will see**

- Rating a change as `openness: low, reach: middle` picks the `medium` tier (`medium.planner` / `medium.reviewer`) instead of `low`.
- Rating a change as `openness: middle, reach: high` (or any combination with `high`) picks the `high` tier (`high.planner` / `high.reviewer`) instead of `medium`.
- Rating a change as `openness: low, reach: low` still picks the `low` tier.

**Not included**

- Changing host or project model-role mappings (`model-roles.yaml` or `govkit.yaml`).
- Including `risk` in difficulty tier selection or changing how risk governs reviews and acceptance.
- Changing worker profile selection (`cheap-executor` / `executor`) or task `Profile:` overrides.

**Changed requirement, in model-selection**

#### Requirement: The ratings pick each role's profile (R2)

Each role in a piece of work runs on the model and effort named for its difficulty tier or worker tier, picked from the work's ratings, and the owner sets the provider, model and effort each slot names.

##### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the higher of openness and reach picks the difficulty tier (`low` when both are low, `medium` when the higher is middle, `high` when either is high); the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

##### Scenario: The planner (deleted)
- WHEN the Phase 1 ratings are given for what is starting now
- THEN openness and reach pick the difficulty tier: `low` when both are low or when one is middle and the other low, `high` when both are high, and `medium` otherwise; the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

Planner: when you say yes, it starts on the low tier's low.planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the tier follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Pick the difficulty tier from the higher of openness and reach (max-rating-picks-tier).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `max-rating-picks-tier` next. No dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: evidence
record: plan-ledger
plan: max-rating-picks-tier
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 34f1ea1f2
summary: Updated pickTier to max(openness, reach) and updated unit and hand-packet tests; all 73 tests pass.
task: 1
outcome: done
worker: tasks-20261217124604 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/profiles.mjs`: updated `pickTier(ratings)` and its comment to return `max(openness, reach)` (`low` when both are `low`, `medium` when the higher is `middle`, `high` when either is `high`), keeping unrated work at `low` and ignoring `risk`.
- `tests/govkit/models.test.mjs`: updated all 9 `(openness, reach)` combinations to assert `max(openness, reach)`, and updated the `medium.planner` slot-resolution test from `reach: 'high'` to `reach: 'middle'`.
- `tests/govkit-slow/hand-packets.test.mjs`: updated the `openness: 'high', reach: 'low'` hand-packet assertion to expect `high.planner`.

## Proof observed
- Command: node --test tests/govkit/models.test.mjs tests/govkit-slow/hand-packets.test.mjs
- Expected: passes with 0 failures.

73 tests passed, 0 failed.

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
plan: max-rating-picks-tier
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 34f1ea1f2
summary: Updated tier-selection docs in action-command.md and ratings-policy.md to max(openness, reach)
task: 2
outcome: done
worker: tasks-20261217124920 · gemini-4-neon

## Done
- `govkit/docs/action-command.md` (reader: kit maintainers and agents reading action-command design; point: explain how `<tier>.planner` is chosen from ratings): updated the `## The ratings, from Phase 1 to the report` profile bullet so `<tier>.planner` is described as picked by `max(openness, reach)` (`low.planner` when both are low or unrated, `medium.planner` when the higher is middle, `high.planner` when either is high), removing the old "when both are high" wording.
- `govkit/docs/ratings-policy.md` (reader: the owner and maintainers changing the rating scheme; point: document the difficulty-tier selection policy and rationale): updated the `Who runs on what` tier matrix and the `Difficulty tier follows openness and reach, while risk governs review presence` choice bullet to reflect `max(openness, reach)` with no remaining references to the old `(low+middle -> low / high+high -> high)` formula.

## Proof observed
- Command: git diff -- govkit/docs/action-command.md govkit/docs/ratings-policy.md
- Expected: shows the updated `max(openness, reach)` wording with no remaining references to the old `(low+middle -> low / high+high -> high)` formula.

Observed: command exited 0; the diff shows `govkit/docs/action-command.md` updated to `max(openness, reach)` (`low.planner` when both are low or unrated, `medium.planner` when the higher is middle, `high.planner` when either is high) and `govkit/docs/ratings-policy.md` updated in both the tier table and the `Choice:` bullet to `max(openness, reach)`, with no remaining references to the old `(low+middle -> low / high+high -> high)` formula.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
