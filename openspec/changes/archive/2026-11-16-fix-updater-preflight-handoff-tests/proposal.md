# Proposal: fix-updater-preflight-handoff-tests

## Why

Three test files have been paused since 2026-11-12 because each took more than
10 s on its own (see `docs/testing.md`, "Paused heavy tests"). While they stay
paused, nothing tests kit install and upgrade, the OpenSpec preflight run
before governed work, or session launch, review dispatch and return to the
planner. Session handoff runs on every lifecycle move. This is Item 3b of the
`test-suite-standards` roadmap.

| File | Tests | Time alone (2026-11-12) | What it protects |
| --- | --- | --- | --- |
| `tests/osgk-updater.test.mjs` | 33 declarations | 32 s | Kit install and upgrade |
| `tests/openspec-preflight.test.mjs` | 36 | 24 s | OpenSpec checks before governed work |
| `tests/session-handoff.test.mjs` | 135 | 13 s (before the 2026-11-16 review-polling change added tests) | Session launch, review dispatch, return to the planner |

Counts and times are from the 2026-11-12 pause record; task 0.1 re-measures
them.

## Origin and roadmap trace

- Roadmap: `roadmaps/test-suite-standards/roadmap.md`, Item 3b ("updater,
  preflight and session handoff"), with the Item 3 "Every part" rules, read on
  this branch's base `78da07fd4` (`main`). Status there: Proposed. Dependency
  Item 3a2 (`run-each-tree-once`) is Done and archived at `78da07fd4`; Item 3a
  (`fix-archive-integration-tests`) is archived and supplies
  `tests/support/git-template.mjs`. Last roadmap review: stable at
  `d22e704e9` (2026-11-16 strategy-review correction).
- Owner confirmation: "Approve" (2026-11-16, planner session `01a1e45a`) to
  the protected-meaning preview, including keeping all three files in one
  change. That approval also covers Change Execute once Plan Review finds the
  plan stable.
- Smallest version: compared with splitting `session-handoff` into its own
  part, which the roadmap allows if 3b's claim list gets too long. It is the
  fastest file (13 s), so all three stay in one change. If its claims
  inventory proves too large to review, Execute stops and returns to the
  planner rather than growing the change.
- Improvement packet scan: no packet is used. `features/area-based-test-selection`
  is relevant to the roadmap but unrelated to this change; all others are
  unrelated. No packet is written or dispositioned.
- Publication policy: `balanced`, recorded in root `AGENTS.md`.

## What Changes

- Each of the three files is timed once, per test, inside this change, to find
  where the time goes (roadmap Boundaries allow the owning part to do so).
- Each file's claims are listed by reading it, before any rebuild.
- Each file is rebuilt or deleted, with the fix its measured time calls for:
  in-process calls for refusal and parsing cases, cheaper Git stand-ins, fewer
  `openspec` or CLI calls, and real Git set-up only where Git is the behaviour
  under test, using `tests/support/git-template.mjs` where it fits.
- Any deleted test is recorded in a claims table in the change evidence.
- Each file is returned: removed from `PAUSED_TEST_FILES`, given size `medium`
  in `TEST_SIZES`, kept in its current tier list. No `TEST_LIMITS` entry is
  added, so each file meets the default medium limits (10 s per test, 60 s per
  file).
- `docs/testing.md` is updated: paused table, coverage-gap paragraph and group
  rows.

Time target: about 40 s of summed file time for the three files. Lane
wall-clock is reported for each entry point with no separate target:
`session-handoff` runs in `./osgk-test` and the other two in
`./osgk-test --integration`, so no single lane measures the three, and the
lane shares are set by Item 3c's new limits. Today they
sum to about 69 s (re-measured in task 0.1). A miss is reported at Human
Acceptance, not treated as a failure.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: `repository-test-limits` already requires every
unpaused file to have a size and meet its limits; this change applies those
requirements to three more files. The pause mechanism stays until Item 3c. A
real kit defect fixed in scope that changes an accepted behaviour contract
returns to planning (Change Update) for a delta.

## Impact

- Test code and `tests/support/` only; no kit runtime or distributed payload
  change, unless a rebuild finds a real defect (fixed in scope, or captured as
  an improvement proposal).
- `scripts/paused-tests.mjs` and `scripts/test-inventory.mjs` lists.
- `docs/testing.md`.

## Out of scope

Item 3c (`pi-extension`, `agent-action-runtime`, removing the pause, the fast
tier limit and moving `session-handoff` to the integration tier), Item 4,
roadmap writes, area-based test selection, and Windows host actions.
