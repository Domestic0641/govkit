# Proposal: fix-runtime-extension-tests-remove-pause

## Why

Two test files are still paused, so nothing tests the agent action runtime or
the Pi extension. The pause mechanism, and the 300 s lane budget it allowed,
are still in place. This is Item 3c of the `test-suite-standards` roadmap, its
last Item 3 part.

| File | Lines | `test(` declarations | Time alone (2026-11-12) | What it protects |
| --- | --- | --- | --- | --- |
| `tests/agent-action-runtime.test.mjs` | 2,059 | 113 | 144 s | Action routing, inputs, history, results, Bash registration and trust |
| `tests/pi-extension.test.mjs` | 677 | 22 | 19 s | Extension registration, source identity, version and consumer integrity |

Counts are read at `e44abcbbe`; times are from the 2026-11-12 pause record.
Task 0.1 re-measures them.

## Origin and roadmap trace

- Roadmap: `roadmaps/test-suite-standards/roadmap.md`, Item 3c ("Pi
  extension, action runtime; remove the pause"), with the Item 3 "Every part"
  rules, read on this branch's base `e44abcbbe` (`main`). Status there:
  Proposed. Dependency Item 3b (`fix-updater-preflight-handoff-tests`) is Done
  and archived at `e44abcbbe`.
- Owner confirmation: "A" (2026-11-16, planner session `01a1e47e`) to the
  protected-meaning preview, choosing option (a): the about-15 s fast-tier
  limit applies to the whole fast-tier run's wall-clock time, so
  `session-handoff` moves to the integration tier. That approval also covers
  Change Execute once Plan Review finds the plan stable.
- Smallest version: compared with splitting the pause removal into its own
  change. The pause can only go once no file is paused, and the roadmap ties
  it to these two files, so all stays in one change. If the
  `agent-action-runtime` claims inventory proves too long to review as one
  table, Execute stops and returns to the planner.
- Improvement packet scan: no packet is used.
  `features/area-based-test-selection` is decided after this item from its
  measurements and is unrelated to this change; all others are unrelated. No
  packet is written or dispositioned.
- Publication policy: `balanced`, recorded in root `AGENTS.md`.

## What Changes

- Both files are timed once, per test, inside this change.
- Their claims are listed by reading them, with overlapping claims (both
  exercise Governance delivery) listed together; each overlapping claim is
  kept in one place.
- Each file is rebuilt or deleted with the fix its measured time calls for,
  and returned with size `medium` in its current tier list (integration). No
  `TEST_LIMITS` entry is added. If `agent-action-runtime` cannot meet the
  60 s per-file limit, it is split into smaller files, not exempted.
- Any deleted test is recorded in a claims table in the change evidence.
- The pause mechanism is removed: `scripts/paused-tests.mjs`,
  `OSGK_RUN_HEAVY`, the `paused` handling in `scripts/test-rules.mjs`, and
  its uses in `osgk-test` and `scripts/pre-integration-check.mjs`.
- The change-lane budget drops from 300 s to 120 s (timeout 240 s).
- The fast tier (`./osgk-test` without arguments) gets its own lane budget
  of 15 s (timeout 30 s). `session-handoff` moves to the integration tier,
  and any other fast-tier file that keeps the fast lane over 15 s moves too.
- `docs/testing.md` is updated to match.

Time target: about 60 s of summed file time for the two files, with their
lane wall-clock share also reported (design Evidence and Acceptance Plan).
As in Items 3a and 3b, a miss is reported at Human Acceptance, not treated
as a failure.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `repository-test-limits`: paused-file clauses removed; change-lane budget
  120 s with a 240 s timeout; new fast-tier lane budget of 15 s with a 30 s
  timeout.

## Impact

- Test code and `tests/support/`; `scripts/test-rules.mjs`,
  `scripts/test-inventory.mjs`, `scripts/pre-integration-check.mjs`,
  `osgk-test`, `tests/test-rules.test.mjs`; `scripts/paused-tests.mjs`
  deleted. No kit runtime or distributed payload change, unless a rebuild
  finds a real defect (fixed in scope, or captured as an improvement
  proposal).
- `docs/testing.md`.

## Out of scope

Item 4, roadmap writes (Change Complete owns roadmap status), area-based test
selection, and Windows host actions: the Windows-only cases in the two files
stay as they are and are not run here.
