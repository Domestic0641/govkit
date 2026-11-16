# Roadmap - Test suite standards

Status: Proposed — owner direction (2026-11-12); revised 2026-11-15 from the
testing and CI review (revision 2, owner decisions in its section 8), and
corrected on 2026-11-15 after Item 2 to match its delivery, and on 2026-11-16
to split Item 3 and drop large tests from OSGK, then after a strategy review
to bound each change's total test cost, and later that day to add a host
test lock (Item 3e) and CI as the long-term direction (Item 5).
Companion: the dagster-etl `test-suite-standards` roadmap (at `167720e6e`).

## Outcome and audience

The owner and agents can develop without the tests getting in the way. Every
test has a size, and each size has a time limit that a tool enforces. The
everyday change check fits within 5 minutes, and a change's full test runs
together take at most about 5 minutes when no review fix round is needed.
OSGK has no large tests: every claim is proved by a small or medium test or
deleted openly. The paused tests come back only once each is fixed to fit the
rules or deleted. The Kit then ships one small, platform-neutral test-suite standard that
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
- **Slow lane:** a Kit-standard term (Item 4) for large tests that run on a
  schedule and before release or risky integration, never in a change's own
  completion check. OSGK has no large tests and so no slow lane.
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
    I2 --> I3a[3a. Git template; archive and integration tests]
    I3a --> I3a2[3a2. Run each tree once]
    I3a2 --> I3b[3b. Updater, preflight, session handoff]
    I3b --> I3c[3c. Pi extension, action runtime; remove pause]
    I3c --> I4[4. Kit test-suite standard]
    I3c --> I3e[3e. One test run at a time per host]
    I3e --> I5[5. CI]
    D[dagster-etl audit] -.-> I4
```

Rules come first so neither the audit nor the rebuilt tests recreate the
problem. The audit comes before the paused-test decisions because the change
lane must fit its limit first.

Item 3 is split in three because its 9 files hold about 370 tests in
about 7,700 lines and cover the Kit's riskiest operations; one change would
mean one very large review. 3a comes first because Change Complete itself relies on
archiving and integration, so later parts complete on tested operations, and
because its two slowest files are the template's main users. 3b's files build
the same Git set-up, and session handoff runs on every lifecycle move, so it
does not come back last. 3c holds the two files whose claims overlap and the
hardest rebuild (`agent-action-runtime`), and removes the pause mechanism.
If 3b's claim list proves too long, `session-handoff` may become its own part.

Item 3a2 sits between 3a and 3b. It edits the archive-rehearsal and
integration-check helpers, whose tests 3a brings back, and it cuts a full
run from every later change, including 3b and 3c themselves.

Item 4 waits for Item 3, because it edits the
integration-check helper whose tests are paused, and for dagster-etl's audit,
which tests the draft rules on a real suite.

The owner decided on 2026-11-15 not to re-enable any paused test until it is
fixed. The earlier Item 0 (run the paused files as a slow lane) and the
manual pre-release run were removed. Until the Item 3 part that owns them lands, no check covers
archiving, integration, the updater or session handoff; the owner accepted
that risk.

On 2026-11-16 the owner chose no large tests for OSGK (option (a)) over
adding a slow lane to this roadmap. The problem is tests that run too long,
and splitting them fixes it. Accepted cost: OSGK never exercises its own
slow-lane result record or large-test disposal, which Item 4 defines for
other projects.

Rejected alternatives:

- **Reusing a pass only when the tree id is identical.** Change Complete
  writes its gate record into `evidence.md` before the final gate, so the
  final tree always differs from the practice tree (for example
  `2026-11-15-audit-tests`); exact-id reuse would almost never apply.
- **One change for all of Item 3.** Too large to review safely for the Kit's
  riskiest operations.
- **A slow lane in this roadmap (option (b)).** More to build and run, with no
  claim that needs it.
- **Shipping the Kit standard now.** Its 10-minute ceiling would immediately
  make dagster-etl's `timeout: 3600` invalid and stop every completion there.

Item 3e and Item 5 were added on 2026-11-16. Test runs from different
checkouts on this 4-CPU host overlapped: two integration checks for
`fix-cancellation-test-race-and-failure-logging` failed with file timeouts
at load averages of 6.5 to 8, with lanes of about 190 s, while clean runs of
the same tree took 114–122 s. Item 3e is the smallest stopgap; Item 5 is the
long-term direction. Item 3e does not wait for Item 4 or Item 5.

Rejected for Item 3e:

- **A queue in the test runner** (arrival order, queue position, wait
  estimate, status command): about 150–250 lines of custom code that CI
  later replaces.
- **A single Node lock with periodic status lines:** smaller, but still more
  than the owner needs, which is to see why a run is not moving.
- **`task-spooler` or `pueue`:** a host install on every host, with a
  fallback still needed where it is missing.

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

Item 3 is delivered in three sequenced parts, each its own change.

Every part:

- lists its files' claims by reading them first, and may time its own files
  once inside its change to find where the time goes;
- rebuilds each file within the rules or deletes it, so no protected claim is
  lost silently, and records deleted claims in a table in its change evidence;
- returns each fixed file to the tests in the same change: out of
  `PAUSED_TEST_FILES`, with a size;
- adds no `TEST_LIMITS` entry (the ratchet refuses one), so returning files
  meet the default limits;
- meets its time share, stated both as the sum of its files' times and as
  lane wall-clock time (files run in parallel): about 100 s of file time for
  3a, 40 s for 3b and 60 s for 3c; module load time counts only in the lane
  total;
- chooses each file's fix from where its time goes: calling code in-process
  for refusal and parsing cases, cheaper Git stand-ins, fewer `openspec` or
  CLI calls, and real Git set-up only where it is the behaviour under test;
- fixes a real defect found during a rebuild within its scope, or captures it
  as an improvement;
- updates the paused table, the coverage-gap paragraph and the group rows in
  `docs/testing.md`.

#### Item 3a - shared Git template; archive and integration tests

- **Status:** Proposed.
- **Outcome:** The four files are timed first, and each gets the fix its
  time calls for. One shared Git template in a `tests/support` module, built
  once per file and working when a file runs on its own, replaces per-test
  bare remotes and clones where they are the cost (`default-branch-integration`
  and `branch-cleanup`). `branch-cleanup`, `default-branch-integration`,
  `openspec-archive-transaction` and `openspec-archive-rehearsal` are rebuilt
  or deleted. The rehearsal's AE-7 clone claim moves to
  `integration-check.test.mjs` or is deleted as a duplicate of AE-3.
- **Dependencies:** Item 2.
- **Next usable state:** Archiving and integration are tested again in the
  change lane.

#### Item 3a2 - run each tree once

- **Status:** Done; [run-each-tree-once](../../openspec/changes/archive/2026-11-16-run-each-tree-once/).
- **Outcome:** Change Complete's final gate reuses the practice archive's
  pass instead of running the full check again, only when all of these hold:
  the practice run passed; the integration target is unchanged; the check
  declarations are byte-identical; and the integrated tree differs from the
  practice tree only in this change's archived `evidence.md` and `evidence/`
  paths. Anything else runs the check again. The record says "reused from" the
  practice tree, never "pass" on the integrated one. Reuse is on by default; a
  project can turn it off in its check declaration, for example when its tests
  read change evidence. The practice archive keeps the file listing of the
  tree it checked so the difference can be computed. The testing standard,
  the Change Complete skill and the affected spec change with it.
- **Dependencies:** Item 3a (the rehearsal tests must run again first).
- **Boundaries:** Execute's run and each review fix round still run in full;
  the practice archive is never replaced by Execute's result, because the
  archive move and spec sync change what is tested.
- **Next usable state:** A change without fix rounds runs the full check
  twice (Execute and practice archive), not four times.

#### Item 3b - updater, preflight and session handoff

- **Status:** Done; [fix-updater-preflight-handoff-tests](../../openspec/changes/archive/2026-11-16-fix-updater-preflight-handoff-tests/).
- **Outcome:** `osgk-updater`, `openspec-preflight` and `session-handoff` are
  rebuilt or deleted, using the 3a template where they need Git.
- **Dependencies:** Item 3a2.
- **Next usable state:** Updates, preflight and session handoff are tested
  again in the change lane.

#### Item 3c - Pi extension, action runtime; remove the pause

- **Status:** Done; [fix-runtime-extension-tests-remove-pause](../../openspec/changes/archive/2026-11-16-fix-runtime-extension-tests-remove-pause/).
- **Outcome:** `pi-extension` and `agent-action-runtime` are rebuilt or
  deleted, with their overlapping claims listed together. The pause mechanism
  (`scripts/paused-tests.mjs` and `OSGK_RUN_HEAVY`) is removed, with a
  `repository-test-limits` spec change. The lane budget drops from 300 s to
  120 s (timeout 240 s), and the fast tier gets its own limit of about 15 s;
  files over it, such as `session-handoff`, move to the integration tier.
- **Dependencies:** Item 3b.
- **Next usable state:** No paused tests and no large tests; the whole suite
  runs in the change lane.

#### Item 3e - one test run at a time per host

- **Status:** Proposed. Not a paused-test part: the "Every part" rules
  above do not apply to it.
- **Outcome:** The `osgk-test` entry point runs the tests under `flock` on
  one lock file in the system temp directory, shared by every checkout on
  the host. If the lock is free, the run starts as today. If it is busy, the
  run prints one line naming the run that holds it (checkout, branch, start
  time, from a note the holder writes beside the lock) and then waits. When
  it starts, it reports how long it waited, separately from run time, so
  waiting is never counted against a time limit or mistaken for a hung
  test. Where `flock` is missing, such as on Windows, the run prints one
  warning and runs without coordination. The lane is measured again once
  runs no longer overlap; whether limits move to CPU time is decided from
  those numbers.
- **Dependencies:** None (Item 3c is done).
- **Boundaries:** A stopgap. No queue order, queue position, wait estimate
  or status command, and no coordination across hosts. It is removed or
  kept only as a local fallback when Item 5 lands.
- **Next usable state:** Test runs from different checkouts on this host
  no longer overlap, and a waiting run says what it is waiting for.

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
- **Dependencies:** Item 3c (its helper tests must be fixed first);
  dagster-etl's audit (its Phase 2).
- **Boundaries:** Released once. The Kit defines the lane and the record, not
  where the lane runs.
- **Next usable state:** Hosted projects adopt one numeric, tool-enforced
  test standard through the normal upgrade.

### Item 5 - ci

- **Status:** Proposed; long-term direction, no design yet.
- **Outcome:** OSGK's completion checks run in CI, so the result does not
  depend on which host holds the checkout or what else it is running. The
  repository is on GitHub, so GitHub Actions is the first candidate.
- **Decisions its plan must make:**
  - GitHub-hosted runners or a self-hosted runner on this VPS;
  - how the lifecycle's local checks (end of Execute, practice archive,
    before integration) use a CI result when change branches are not yet
    published, which touches the publication policy;
  - whether Item 3e's lock is deleted or kept as the local fallback.
- **Dependencies:** Item 3e. Independent of Item 4.
- **Boundaries:** This repository's own CI. Item 4's boundary stays: the
  Kit defines the lane and the record, not where the lane runs.
- **Next usable state:** Completion checks give the same result from any
  host.

## Deferred

Added only when measurements show a need: a budget command,
plan-template fields and review checks. The host lock moved to Item 3e on
2026-11-16 once the overlap failures above showed the need. The
[`area-based-test-selection`](../../improvements/features/area-based-test-selection/improvement.md)
improvement is decided after Item 3c, from its measurements, leaning towards
running the whole change lane if it fits 120 s.

## Boundaries

- The roadmap authorizes no implementation; each item needs its own governed
  change.
- Each paused file stays paused, and is not run by hand, until the Item 3
  part that owns it fixes or deletes it; that part may time it inside its
  change.
- A change that reduces test cost must not depend on running the costly
  tests.
- Live agent runs are out of scope. Review rounds count towards the
  per-change cost, but this roadmap does not change how many there are.
- Every review of this roadmap or its changes asks: what does one change
  cost end to end?
