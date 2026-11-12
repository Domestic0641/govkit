# Roadmap - Test suite standards

Status: Proposed — owner direction (2026-11-12), mirroring the dagster-etl
`test-suite-standards` roadmap.

## Outcome and audience

The owner and agents can develop without the tests getting in the way. Every
test follows written rules that say which tests are required, allowed and
forbidden, and how long they may take. A routine check finishes within a
stated time, and each mechanical rule has an automatic check so a forbidden
pattern cannot come back unnoticed.

The audience is the project owner and the agents that write and run tests.
This file owns the objective, items, sequence and boundaries. The
[review record](review.md) owns provenance and review state.

## Why this roadmap exists

On 2026-11-12 a full pre-integration check took about 520 s of test time
across 52 files; four files took about 390 s of it. Many tests build whole
temporary Git repositories and run real `git` and `openspec` commands. Any kit,
script or test change selects the full suite, so the cost recurs on almost
every change and in several workflow steps.

The owner paused every file over 10 s the same day (DIRECT, `main`): see
[Paused heavy tests](../../docs/testing.md#paused-heavy-tests). They stay
paused until Item 3 decides each one.

## Sequence

```mermaid
flowchart LR
    I1[1. Why it happened, and the test rules] --> I2[2. Audit every test]
    I2 --> I3[3. Decide each paused test]
    I3 --> I4[4. Predictable change checks]
```

Rules come first, so the audit and any rebuilt test follow them. The audit
comes before the paused-test decisions because it may pause more files.

## Items

### Item 1 - test-rules

- **Status:** Proposed.
- **Outcome:** A record of why the suite reached this cost, then exact rules
  for which tests are required, allowed and forbidden, size classes, and time
  budgets per test, per file and per routine check, with an automatic check
  for each mechanical rule. This is also the Kit test standard the dagster-etl
  roadmap asks for.
- **Dependencies:** None.
- **Next usable state:** New tests are written to the rules and the checks
  stop violations.

### Item 2 - audit-tests

- **Status:** Proposed.
- **Outcome:** Every test file is judged against the rules and recorded as
  compliant, fixed or paused. The admitted suite meets the routine-check
  budget.
- **Dependencies:** Item 1.

### Item 3 - decide-paused-tests

- **Status:** Proposed.
- **Outcome:** Each paused file is deleted or rebuilt within the rules, after
  listing every claim it proves so no protected claim is lost silently. The
  pause mechanism (`scripts/paused-tests.mjs` and `OSGK_RUN_HEAVY`) is removed.
- **Dependencies:** Item 2.
- **Boundaries:** Until this lands, run the paused files by hand before a
  release.

### Item 4 - predictable-change-checks

- **Status:** Proposed; scope reassessed after Item 3.
- **Outcome:** Plans state their test cost against a limit, run cheap checks
  first and the expensive ones once, and one heavy run per host at a time.
  Absorbs the
  [`area-based-test-selection`](../../improvements/features/area-based-test-selection/improvement.md)
  improvement if still useful.
- **Dependencies:** Item 3.

## Boundaries

- The roadmap authorizes no implementation; each item needs its own governed
  change.
- The paused tests stay paused until Item 3 decides each one.

## Open decisions

- The routine-check time limit and per-file budgets (Item 1). Suggested
  start, as in dagster-etl: routine check at most 5 minutes, no file over 60 s.
