# Roadmap - Test suite standards

Status: Proposed — owner direction (2026-11-12); revised 2026-11-15 from the
testing and CI review (revision 2, owner decisions in its section 8).
Companion: the dagster-etl `test-suite-standards` roadmap (at `167720e6e`).

## Outcome and audience

The owner and agents can develop without the tests getting in the way. Every
test has a size, and each size has a time limit that a tool enforces. The
everyday change check fits within 5 minutes. Large tests run in a slow lane,
never in the development loop, and the protection the paused tests gave comes
back. The Kit then ships one small, platform-neutral test-suite standard that
hosted projects can adopt.

The audience is the project owner and the agents that write and run tests,
here and in hosted projects. This file owns the objective, items, sequence,
dependencies, boundaries and next usable states. The [review record](review.md)
owns provenance, the improvement scan and review state.

## Why this roadmap exists

On 2026-11-12 a full pre-integration check took about 520 s across 52 files;
four files took about 390 s (173–181 s on 2026-11-02; how much of the rise is
growth and how much a busy host is unknown). Many tests build whole temporary
Git repositories per test and run real `git` and `openspec` commands. Any kit,
script or test change selects the full suite, and the Kit's own lifecycle runs
the check at Execute end, in the archive rehearsal and at pre-integration.

The owner paused every file over 10 s the same day (DIRECT, `main`): see
[Paused heavy tests](../../docs/testing.md#paused-heavy-tests). The 9 paused
files cover the archive transaction, archive rehearsal, default-branch
integration, the updater, session handoff and preflight: the Kit's riskiest
operations. OSGK has no CI.

The 2026-11-15 review of dagster-etl and OSGK found the cause was not one bad
file but many reasonable local decisions with no number that could stop them:

- the Kit standard asks for "proportionate" tests and sets no limit;
- defects from running tests in the wrong place were answered with heavier
  whole-world tests;
- reviews and incidents only added tests, and development scaffolding was
  kept as regression tests;
- "run once" became three to six runs across the lifecycle;
- concurrent heavy checks on a shared host, and agents treating long checks
  as normal.

Qualitative proportionality rules already existed and did not prevent this,
so the rules here have numbers and automatic checks.

## Terms

- **Size:** small, medium or large, defined by what a test may do
  (in-process work; temporary folders, Git and subprocesses; new environments
  and whole-world runs), not by lines.
- **Change lane:** small and medium tests; the everyday check a change runs.
- **Slow lane:** large tests; runs on a schedule and before release or risky
  integration, never in a change's own completion check.
- **Slow-lane result record:** commit, pass or fail, duration, machine and
  known-failure list. Platform-neutral: whatever runs the lane writes it, and
  consumers read only the record.
- **Budget and timeout:** the budget is judged on a named reference machine
  and drives the ratchet; the timeout is about twice the budget and is the
  only thing that fails a run on a busy host.

## Sequence

```mermaid
flowchart LR
    I0[0. Restore protection: slow lane] --> I1[1. Rules with numbers]
    I1 --> I2[2. Audit every test]
    I2 --> I3[3. Decide each paused test]
    I1 --> I4[4. Kit test-suite standard]
    D[dagster-etl audit] -.-> I4
    I0 -.-> I4
```

Item 0 comes first because it needs no rules: it runs the paused files as
they are, so protection returns while the rules are written. Rules come
before the audit and the rebuild so neither recreates the problem. The audit
comes before the paused-test decisions because the change lane must fit its
limit first. Item 4 waits for dagster-etl's audit, which tests the draft
rules on a real suite; its own helper tests run in Item 0's slow lane.

Simpler sequences were rejected:

- **Rules first, without Item 0.** Less work, but the archive, integration
  and updater claims would stay unprotected.
- **Shipping the Kit standard now.** Its 10-minute ceiling would immediately
  make dagster-etl's `timeout: 3600` invalid and stop every completion there.

## Items

### Item 0 - restore-protection

- **Status:** Proposed. Can start now.
- **Outcome:**
  - The full suite is measured once on a quiet host.
  - The 9 paused files run as OSGK's slow lane: when `main` has moved, before
    each Kit release, and before integrating any change that touches the
    integration-check helper, archiving, integration, the updater or session
    handoff. Each run writes a slow-lane result record.
- **Dependencies:** None.
- **Boundaries:** The owner chooses the runner. A VPS scheduled job changes
  the VPS and needs the owner's separate approval in this item's plan. One
  heavy run per host at a time.
- **Next usable state:** The paused files run again outside the development
  loop, and a failure is seen.

### Item 1 - test-rules

- **Status:** Proposed.
- **Outcome:**
  - The causes above are recorded in `docs/testing.md` with the reasoning
    for each rule.
  - OSGK's size rules with Node limits (`node --test --test-timeout`),
    starting from the review's defaults (small 1 s, medium 10 s per test and
    60 s per file, large 120 s; change lane at most 5 minutes). The plan may
    adjust them from measurements.
  - Entry rule: hard limits for new and changed tests at once; each existing
    file's limit is its measured time and may only go down; the lane limit
    reports only until Item 2 ends.
  - An automatic check for each mechanical rule.
- **Dependencies:** Item 0 (measurement).
- **Next usable state:** New tests are written to the rules and the checks
  stop violations.

### Item 2 - audit-tests

- **Status:** Proposed.
- **Outcome:** Every test file is judged against the rules and recorded as
  compliant, fixed or paused. Per-test bare remotes, clones and worktrees
  give way to one Git template per session copied per test; helpers are
  called in-process where possible; real `git` and `openspec` calls stay in
  medium tests. When the audit ends, the change-lane limit becomes hard.
- **Dependencies:** Item 1.
- **Next usable state:** The change lane fits 5 minutes.

### Item 3 - decide-paused-tests

- **Status:** Proposed.
- **Outcome:** Each paused file's claims are listed, then the file is rebuilt
  within the rules or deleted, so no protected claim is lost silently. The
  pause mechanism (`scripts/paused-tests.mjs` and `OSGK_RUN_HEAVY`) is
  removed.
- **Dependencies:** Item 2.
- **Next usable state:** No paused tests; large tests live only in the slow
  lane.

### Item 4 - kit-test-standard

- **Status:** Proposed; waits for dagster-etl's audit.
- **Outcome:**
  - A short test-suite contract in
    `.openspec-kit/standards/testing-and-evidence.md`. It replaces the
    existing proportionality prose, and the standard ends shorter than it
    started. It defines sizes, the change and slow lanes, the budget and
    timeout pair, the lowest-supported-runtime rule, large-test disposal and
    the slow-lane result record.
  - The integration-check `timeout` gets a 5-minute default, a 10-minute
    ceiling and a distinct timed-out result. Projects enforce per-test limits
    with their own runner.
  - Change Complete: a large test added by the change is deleted unless the
    plan named it as that route's one allowed large test; the evidence
    records the commit that held it.
  - Conditional parts: a project with no large tests needs no slow lane or
    result record. A project with no release process has no release rule.
    Size limits, the lane timeout and large-test disposal apply to every
    project.
  - Upgrade notes name the migration step for projects declaring a larger
    `timeout`.
- **Dependencies:** Item 1; dagster-etl's audit (its Phase 2). Item 0's slow
  lane runs this change's integration-check helper tests, not its own
  completion check.
- **Boundaries:** Released once. The Kit defines the lane and the record, not
  where the lane runs.
- **Next usable state:** Hosted projects adopt one numeric, tool-enforced
  test standard through the normal upgrade.

## Deferred

Added only when measurements show a need: a budget command, a host lock,
tree-keyed reuse, plan-template fields and review checks. The
[`area-based-test-selection`](../../improvements/features/area-based-test-selection/improvement.md)
improvement is decided after Item 2, leaning towards running the whole
change lane if it fits 5 minutes.

## Boundaries

- The roadmap authorizes no implementation; each item needs its own governed
  change.
- The paused files stay paused until Item 3. Until Item 0 lands, run them by
  hand before a release.
- A change that reduces test cost must not depend on running the costly
  tests.
- Live agent runs and review-round cost are out of scope.
