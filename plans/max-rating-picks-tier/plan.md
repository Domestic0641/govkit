# Plan: max-rating-picks-tier

Items: max-rating-picks-tier
Risk: low: Fully reversible by git revert, caught immediately by unit and hand-packet tests, and does not weaken any check or guard
Openness: low: One obvious answer: max(openness, reach) picks the tier as specified in the approved item
Reach: middle: Touches pickTier in profiles.mjs (used by models, launch, hand, action, level), capability spec, two docs, and two test files

## Parts affected
- `govkit/bin/lib/profiles.mjs`: change `pickTier(ratings)` and its comment so the higher of `openness` and `reach` picks the difficulty tier (`low` when both are `low`, `medium` when the higher is `middle`, `high` when either is `high`) · used by: `pickSlot`, `models.mjs`, `launch.mjs`, `hand.mjs`, `action.mjs`, `level.mjs`
- `govkit/docs/action-command.md`: update the difficulty tier description for `high.planner` so it reflects that either `openness` or `reach` being `high` picks `high` · used by: kit documentation
- `govkit/docs/ratings-policy.md`: update the tier-selection choice bullet to state the `max(openness, reach)` rule · used by: kit documentation
- `tests/govkit/models.test.mjs`: update the 9-combination `(openness, reach)` matrix for `pickTier` and `pickSlot` (5 rows change: `low/middle -> medium`, `middle/low -> medium`, `low/high -> high`, `high/low -> high`, `high/middle -> high`) · used by: fast unit test suite
- `tests/govkit-slow/hand-packets.test.mjs`: update the `openness: 'high', reach: 'low'` hand-packet assertion from `medium.planner` to `high.planner` · used by: slow integration test suite
- Evidence read: research report (draft `research.report.md`, base `3b583e939`) inventorying all code callers, capabilities, rules, cards, docs, `text-limits.txt`, and fast/slow tests; item `max-rating-picks-tier` on `records` (`capabilities/model-selection.md` is updated by the kit from the item at completion)

## Actions that need a yes
- none: all edits stay within the change branch `change/max-rating-picks-tier` and require no actions on the always-ask list.

## Kit text proof
not applicable: no kit text (`govkit/cards/`, `govkit/rules/`, `govkit/preamble/`, `govkit/records/`, or `govkit/text-limits.txt`) is added or removed.

## Tasks

### 1. Update `pickTier` and its unit and hand-packet tests
Realizes: The ratings pick each role's profile
Write: `govkit/bin/lib/profiles.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`
Read: none
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/profiles.mjs`: `pickTier(ratings)` and its comment implement `max(openness, reach)` (`low` when both are `low`, `medium` when the higher is `middle`, `high` when either is `high`), while unrated work still defaults to `low` and `risk` does not affect tier selection.
- 1.2 `tests/govkit/models.test.mjs`: all 9 `(openness, reach)` combinations assert the `max(openness, reach)` tier (`low/low -> low`; `low/middle`, `middle/low`, `middle/middle -> medium`; any `high -> high`).
- 1.3 `tests/govkit-slow/hand-packets.test.mjs`: the `openness: 'high', reach: 'low'` test expects `high.planner` instead of `medium.planner`.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes with 0 failures.
Where: a worker

### 2. Update docs for the new tier rule
Realizes: The ratings pick each role's profile
Write: `govkit/docs/action-command.md`, `govkit/docs/ratings-policy.md`
Read: none
Verify: observation
Actions: none
- 2.1 `govkit/docs/action-command.md`: the tier description no longer says `high.planner` is only when both are high, and accurately reflects `max(openness, reach)`.
- 2.2 `govkit/docs/ratings-policy.md`: the tier-selection choice bullet accurately describes the `max(openness, reach)` rule.
Proof: `git diff -- govkit/docs/action-command.md govkit/docs/ratings-policy.md` shows the updated `max(openness, reach)` wording with no remaining references to the old `(low+middle -> low / high+high -> high)` formula.
Where: a worker
Profile: low.planner: updates documentation wording
