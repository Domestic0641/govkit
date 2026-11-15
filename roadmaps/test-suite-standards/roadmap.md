# Roadmap - Test suite standards

Status: Proposed — owner direction (2026-11-12); revised 2026-11-15 from the
testing and CI review (revision 2, owner decisions in its section 8), and
corrected on 2026-11-15 after Item 2 to match its delivery.
Companion: the dagster-etl `test-suite-standards` roadmap (at `167720e6e`).

## Outcome and audience

The owner and agents can develop without the tests getting in the way. Every
test has a size, and each size has a time limit that a tool enforces. The
everyday change check fits within 5 minutes. Large tests run in a slow lane,
never in the development loop. The paused tests come back only once each is
fixed to fit the rules or deleted. The Kit then ships one small, platform-neutral test-suite standard that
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
    I1[1. Rules with numbers] --> I2[2. Audit every test]
    I2 --> I3[3. Fix or delete each paused test]
    I3 --> I4[4. Kit test-suite standard]
    D[dagster-etl audit] -.-> I4
```

Rules come first so neither the audit nor the rebuilt tests recreate the
problem. The audit comes before the paused-test decisions because the change
lane must fit its limit first. Item 4 waits for Item 3, because it edits the
integration-check helper whose tests are paused, and for dagster-etl's audit,
which tests the draft rules on a real suite.

The owner decided on 2026-11-15 not to re-enable any paused test until it is
fixed. The earlier Item 0 (run the paused files as a slow lane) and the
manual pre-release run were removed. Until Item 3 lands, no check covers
archiving, integration, the updater or session handoff; the owner accepted
that risk.

Rejected alternative:

- **Shipping the Kit standard now.** Its 10-minute ceiling would immediately
  make dagster-etl's `timeout: 3600` invalid and stop every completion there.

## Items

### Item 1 - test-rules

- **Status:** Done; [test-rules](../../openspec/changes/archive/2026-11-15-test-rules/).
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
- **Dependencies:** None. The plan starts by measuring the unpaused suite
  once on a quiet host, to explain the rise from 175 s to 520 s and set the
  starting limits. It does not run the paused files.
- **Next usable state:** New tests are written to the rules and the checks
  stop violations.

### Item 2 - audit-tests

- **Status:** Done; [audit-tests](../../openspec/changes/archive/2026-11-15-audit-tests/).
- **Outcome:** Each of the 23 unpaused test files is judged against the
  rules and recorded as compliant or fixed, with a short reason. A clone that
  only sets up a test gives way to a cheaper set-up. A clone that is the
  behaviour under test (`integration-check`) keeps a permanent exemption with
  its reason. A helper call is converted in-process only as a local fix for a
  file the audit finds out of rule. When the audit ends, the change-lane limit
  becomes hard, with a 600 s timeout. The 9 paused files belong to Item 3 and
  get no audit row.
- **Dependencies:** Item 1.
- **Next usable state:** The change lane fits 5 minutes.

### Item 3 - fix-paused-tests

- **Status:** Proposed.
- **Outcome:** Each paused file's claims are listed, then the file is rebuilt
  within the rules or deleted, so no protected claim is lost silently. The
  paused files are judged against the rules, as Item 2 did for the unpaused
  ones. Per-test bare remotes, clones and worktrees give way to one Git
  template per session copied per test, because the heavy Git set-up is all in
  these files. The pause mechanism (`scripts/paused-tests.mjs` and
  `OSGK_RUN_HEAVY`) is removed. A paused file runs again only in its fixed form.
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
- **Dependencies:** Item 3 (its helper tests must be fixed first);
  dagster-etl's audit (its Phase 2).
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
- The paused files stay paused, and are not run by hand, until Item 3 fixes
  or deletes each one.
- A change that reduces test cost must not depend on running the costly
  tests.
- Live agent runs and review-round cost are out of scope.
