# Proposal: one test run at a time per host

## Why

Test runs from different checkouts on this 4-CPU host overlap. On
2026-11-16 two integration checks for
`fix-cancellation-test-race-and-failure-logging` failed with file timeouts at
load averages of 6.5 to 8, with lanes of about 190 s, while clean runs of the
same tree took 114–122 s. Nothing stops two checkouts running their suites at
once, and a slow run gives no sign that another run is the cause.

## Origin

- **Owner direction:** the owner approved ("approve") the protected planning
  meaning in planner session `01a1e572-3b66-7317-8259-8f77215431a6` on
  2026-11-16, with model choices: planning Opus low, Plan Review and Change
  Review Opus high, Change Execute Sonnet medium.
- **Roadmap trace:** `roadmaps/test-suite-standards/roadmap.md` Item 3e
  ("one test run at a time per host"), at `b6a4ecc3a`. The roadmap is not
  edited by this change.
- **Improvement packets:** 10 active packets scanned.
  `area-based-test-selection` is related but stays deferred; it is unused and
  unchanged. The other 9 are unrelated. None are used or changed.
- **Overlap:** no other active change branch touches `scripts/`, `osgk-test`,
  `docs/testing.md` or the `repository-test-limits` spec.
- **Publication policy:** `balanced`, already recorded in root `AGENTS.md`.

## What changes

- `runTests` in `scripts/test-rules.mjs` holds one host-wide lock,
  `/tmp/host-test.lock`, for the whole run, so `./osgk-test`, the
  pre-integration check and the practice archive are all covered.
- A new `scripts/host-test-lock.mjs` takes the lock through a separate
  holder process (`flock -o`, stdin pipe), so test children never inherit it
  and the lock is released when the run ends or dies.
- A run that already holds the lock sets `OSGK_HOST_TEST_LOCK=held`; nested
  runs see it and do not wait again.
- A busy lock prints one line naming the holder (checkout, branch, start
  time, from `/tmp/host-test.lock.note`) and waits. When the run starts it
  prints `waited N s`; the wait is not counted in lane time.
- Where `flock` is missing (for example Windows), the run prints one warning
  and runs without coordination.
- The 900 s integration-check timeout stays as it is.
- One quiet-host re-measure of the integration lane is recorded as evidence.
  A serialised lane not below about 100 s is reported as a follow-up only.

## Outcome

Test runs from different checkouts on this host no longer overlap, and a
waiting run says what it is waiting for.

## Non-goals

No queue order, queue position, wait estimate or status command; no
coordination across hosts; no control over other load on the host. No change
to budgets, sizes or the 900 s timeout. No decision about CPU-time limits.
No Windows host actions. The lock is a stopgap until roadmap Item 5b.

## Capabilities

### Modified

- `repository-test-limits`: adds the requirement "Test runs on one host do
  not overlap".

## Impact

`scripts/host-test-lock.mjs` (new), `scripts/test-rules.mjs`,
`scripts/test-inventory.mjs`, `tests/host-test-lock.test.mjs` (new, medium),
`docs/testing.md`.
