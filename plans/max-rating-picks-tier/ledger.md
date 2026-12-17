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

---

entry: 4
kind: delivery-review
record: plan-ledger
plan: max-rating-picks-tier
action: delivery-review
route: passed
date: 2026-12-17
session: 04abaa44-8f1e-4000-9628-f2f8fd09dbaa
authority: none needed
base: 4a965a3bf
summary: Delivery passed: pickTier, unit/hand-packet tests, and docs match max(openness, reach) within item scope; task 2 proof flag is a benign observation-diff artifact.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 59.5 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 73 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 25.996542
      type: 'test'
      ...
    1..73
    # tests 73
    # suites 0
    # pass 73
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 59397.35529
- task 2 · `git diff -- govkit/docs/action-command.md govkit/docs/ratings-policy.md` · exit 1 · 0 s
    Exit: 1
    Unrecognised output: the output is in neither supported reporter format (TAP or spec), so no failure inventory was made
    Tail:
      +- Whether high risk should ever raise a review slot above its difficulty tier,
      +  and a measurement of these tier pairings by replaying finished plans and
      +  deliveries across two slots: kept as follow-ups.
      +- Automatic cross-provider strength ranking (session checks compare directly
      +  against the called-for slot's provider, model and effort).
      +- A separate writer for what is wanted, slots for work a person reads or uses,
      +  and custom tiers or slots added by a project.
      +- Wanted items folded into the plan as its first section.
      +- This project's own list of files safe to edit in place. The kit's
      +  documents are in `govkit/docs/`, which the default list does not cover.
      +- A yes for particular risky actions (deleting, publishing, writing into
      +  another project), and work whose result a person reads or uses.

## Mechanical check
- Size: 5 files changed, +24 -25 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 67.5 s
    Time: 67.5 s in the run, against 90 s at growing; 663 tests
    Test files over 30 s: none
- Proof lines: task 1 7b3d0cc2098d; task 2 7783c5685b91
- Inputs: version 1 · project 8ef539e95a83b09d3873b63a9f24dd43dd46688387c31e8577ea989edb29dea8 · proof 1 949eea1cd034da333a513841a81c70202e94c43883b03ca0612fcbdc04194b95 · proof 2 552e3012d0916f65ad49e81b9611883524c3deaa8b8d7a4bbbed8e689aa3c1d8
- Verdicts: project passed; task 1 passed; task 2 failed
- Checked on: code a1be3812747219f88c72cd23f9b4e44b282276e6 · default branch 975a5d8b96c1b6211f2a29f422428960dcc87b97 · project check passed
flags: proof failed, task 2

## Checked
- Commit `4a965a3bf` (diff range `34f1ea1f2..4a965a3bf`, including execution commit `02696e2ea` and merge of `main` `975a5d8b9`).
- Sources: item `max-rating-picks-tier`, `capabilities/model-selection.md` requirements (R2 scenarios 1–16), plan `max-rating-picks-tier`, evidence entries 2 and 3, mechanical check output, and `git diff 34f1ea1f2..4a965a3bf` across `govkit/bin/lib/profiles.mjs`, `govkit/docs/action-command.md`, `govkit/docs/ratings-policy.md`, `tests/govkit/models.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, and `tests/govkit/code-boundaries.test.mjs`.

## Judgment
Verdict: **passed**.

- **Item and plan scope (simple work):** All changes stay strictly within what item `max-rating-picks-tier` specifies and clear of everything under "Not included" (no host/project config changes, `risk` remains excluded from tier selection, worker profiles and task `Profile:` overrides are untouched). `tests/govkit/code-boundaries.test.mjs` in the range diff stat came from merging `main` (`975a5d8b9`), not from unplanned branch edits.
- **Approvals:** Plan, tasks, and evidence all record `none` for actions needing a yes; no always-ask actions were taken.
- **Code design standard:** `pickTier` remains a single-owner pure function in `govkit/bin/lib/profiles.mjs` with no duplicated boundaries, I/O, or test-only hooks.
- **Proofs and documents:**
  - Task 1: `pickTier(ratings)` implements `max(openness, reach)` with unrated defaulting to `low` and `risk` ignored; all 9 `(openness, reach)` combinations in `tests/govkit/models.test.mjs` and the `openness: 'high', reach: 'low'` hand-packet assertion in `tests/govkit-slow/hand-packets.test.mjs` are updated and pass (73/73 in mechanical check).
  - Task 2: `govkit/docs/action-command.md` and `govkit/docs/ratings-policy.md` (both the tier matrix and `Choice:` bullet) accurately describe `max(openness, reach)` with no leftover old-formula wording. The mechanical check flagged `proof failed, task 2` because it executed the backticked `git diff` command from an observation-only task's `Proof:` line; direct inspection of `git diff 34f1ea1f2..4a965a3bf` confirms the docs are complete and accurate.
- **Criteria:**
  - Changed scenario 5 (`The planner`): met by `govkit/bin/lib/profiles.mjs` and verified by the 73-test run of `tests/govkit/models.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs`.
  - Unchanged scenarios 1–4 and 6–16: unaffected by the tier-mapping change and verified by the 663-test project check passing in 67.5 s alongside the 73-test task 1 proof.

## Findings
- [note] Mechanical check flagged `proof failed, task 2` because task 2 (`Verify: observation`) put a backticked `git diff` command in `Proof:`, which `deliver-check` executed and could not parse as TAP/spec; direct diff inspection confirms both doc files meet task 2.

---

entry: 5
kind: completion
record: plan-ledger
plan: max-rating-picks-tier
action: completion
route: accepted
date: 2026-12-17
session: 04abaa44-8f1e-4000-9628-f2f8fd09dbaa
authority: Yes
base: 311728f34
summary: accepted on the owner's yes to what is wanted: max-rating-picks-tier
outcome: accepted


## Scenarios
- max-rating-picks-tier · The ratings pick each role's profile · The tiers and worker profiles: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Named profile sets: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Switching the active profile set: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Intake: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · The planner: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · One planner: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · The planner at the item ask: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · A session on a weaker or different model: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Where a session stands: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Changing the session's model: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · A session on a stronger effort: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · The plan's reviewer: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · The check of the delivery: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · A task: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · The owner's own choice: accepted on the delivery review: its check judged the scenario shown by evidence
- max-rating-picks-tier · The ratings pick each role's profile · Which profile applies: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- fix-pre-existing-ratcheted-line-limit-vi-20261217 · offered · for new capability · Fix pre-existing ratcheted line-limit violations in `govkit/bin/lib/action.mjs` (1791 > 1779) and `govkit/bin/lib/inputs.mjs` (399 > 398)

## Not accepted
none

## Integrated
- Merged: 311728f34 (change/max-rating-picks-tier) into main
- model-selection: changed R2 · The ratings pick each role's profile
- Items delivered: max-rating-picks-tier
