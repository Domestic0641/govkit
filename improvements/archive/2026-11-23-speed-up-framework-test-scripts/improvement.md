# Faster checker runs for openspec-kit2

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Faster checker runs for openspec-kit2
- **Classification:** feature
- **Likely owner:** project
- **Status:** active

## Observation and desired outcome

The action-framework changes require the openspec-kit2 checkers to pass at
the end of every task group. The checkers are the six `check-*` scripts in
`openspec-kit2/bin/` plus `trace.mjs check`. They also run after the merge
with `main` and after each correction. One full run takes about 9 minutes, so
the end of execution feels long. C4 had 13 task groups, which adds roughly 1
to 2 hours of waiting per change. Later changes add more test groups.

The owner, who runs these changes, wants the checkers to cost much less. Most
of all, the tests themselves should be cheaper: each check should prove the
same things without the current compute cost.

## Current understanding and evidence

Measured on `main` at `1d78dbb70`, on a host with 4 cores. All checks passed.
Per-group times are in [evidence.md](evidence.md).

- **Run time per script, one after another:** `check-actions` 215 s,
  `check-session` 170 s, `check-records` 90 s, `check-interface` 61 s,
  `check-framework` 2 s and `check-server` under 1 s.
- **A few groups take most of the time:**
  - `check-session` group 21 (reviewer-dispatch collects), 77 s. It builds a
    new git repository, worktree and stub Paseo about 16 times, copies K once,
    and waits on real timers: 3 s grace, 2 s stall and 2.5 s timeout limits.
  - `check-records` group 8 (sequence status replay), 72 s.
  - `check-interface` group 7 (send, wait, close), 57 s. It polls with
    `sleep 0.25` loops.
  - `check-actions` groups 7, 14 and 16, 30 to 47 s each.
- **The cost is mostly starting processes and git, not computation.** System
  time (342 s) is higher than user time (283 s). The checks repeatedly start
  `node` and `git` to build fixtures from scratch.
- **Running in parallel helps but has a floor.** Running the four slow
  scripts at once took 296 s instead of about 536 s. The total CPU of about
  625 s on 4 cores gives a floor of about 2.5 minutes for parallel runs alone.
- **These checkers are not part of the pre-integration check.**
  `scripts/pre-integration-check.mjs` skips `openspec-kit2/`. They run because
  each change's `tasks.md` says so. For example, C4's
  (`change-write-and-planning-review`) says "Each group ends with all of them
  reporting no failure".
- Every checker already accepts group numbers, so a subset can be run.

## Exploration, ideas, and options

- **Cheaper fixtures and fake time (preferred).** Build each fixture
  repository, worktree and stub once per group and copy or reset it, instead
  of building it from scratch for each case. Replace real waits and
  `sleep`-polling with the fake clock the checkers already use elsewhere
  (`fakeClock`), or with much shorter limits set through the existing
  `OSGK_*_MS` variables. Call functions in the same process where the check
  does not need to prove the separate command's behaviour. Each group must
  still prove the same claims.
- **A parallel runner.** One command starts all seven checkers at once and
  reports per-group times. It roughly halves a full run and makes the slow
  groups visible.
- **Run only the affected checkers during a change.** After each task group,
  run only the checkers or groups for the area that changed. Run the full set
  before the delivery handoff and after the merge with `main`. A group could
  miss a regression in another script. The full run before delivery limits
  that risk.
- **Reuse a pass on an identical tree.** This is already covered for the
  pre-integration check by `area-based-test-selection`. It is not repeated
  here.

## Recommendation and likely value

The owner approved all three of the following in one change, with the
cheaper groups as the priority:

1. Make the slow groups cheaper, starting with `check-session` 21,
   `check-records` 8, `check-interface` 7 and `check-actions` 7, 14 and 16.
   This lowers the CPU floor itself, so it also makes parallel runs faster.
2. Add a parallel runner with per-group timing.
3. Change the checker convention in future plans: affected checkers after each
   task group, and the full set before delivery and after the merge.

Together these should bring a full run well under the current 9 minutes and
remove most of the repeated full runs within a change. The change's plan
should set a measurable target. For example, a full parallel run under 2
minutes on this host, with no loss of what each group proves.

## Minimum sufficiency

The smallest complete version would be the parallel runner alone. It only
roughly halves the time and cannot get below the CPU floor. Cheaper groups
are kept because they remove the cost itself, and the owner prefers them. The
convention change is kept because it removes most of the repeated runs, which
is the largest cost per change. Reusing a pass is left to
`area-based-test-selection`.

## Related proposals and roadmap fit

- **`area-based-test-selection`:** complementary. It covers the kit's
  pre-integration check (`tests/`), not the openspec-kit2 checkers.
- **Roadmap `action-framework`:** a possible fit, not decided. The work speeds
  up every later item (C5, C6, R2b, C7), and no roadmap item covers it. The
  packet stays standalone. C5 is being planned now and may touch the same
  check files, so the two changes need coordinating when this one is planned.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none

## Boundaries and limitations

- Timings come from one run on one 4-core host while other work was running.
  They show the relative costs, not exact figures.
- The reasons given for `check-records` group 8 and the `check-actions` groups
  have not been examined in detail. A plan should profile them first.
- No check may be weakened to save time. Each group must keep proving the
  same claims.
- This packet authorizes no change, plan or implementation.
